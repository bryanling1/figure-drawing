// Shapes use local coordinates so the light treatment follows each painted part.
const PASSES = new Set(['form','cast','bounce','light','shine','detail','bloom'])
const HAIR = /hair|bang|fringe|braid|curl|coil|lock|whorl|sideburn|beard|mustache|strand|puff/i
const LIMB = /arm|knee|leg|calf|shin|wrist|forearm|thigh|finger|foot|ankle|elbow|quad|tibia|glute|hand|thumb|toe/i

export function paintPlane(ctx, part, phase, variant, topicId, color) {
  if (!PASSES.has(phase)) return false
  const {material, name, bounds} = part
  const [x, y, w, h] = bounds
  if (!(w > 0 && h > 0)) return false
  const category = part.focus ? 'landmark'
    : /iris/.test(name) ? 'iris'
    : /nose/.test(name) ? 'nose'
    : /helix|\bear\b/.test(name) ? 'ear'
    : /lip|mouth/.test(name) && material === 'lip' ? 'lip'
    : /sclera|eye white|tooth|teeth/.test(name) ? 'white'
    : material === 'hair' || HAIR.test(name) && material === 'dark' ? 'hair'
    : material === 'cloth' && !/^(cube|cylinder)$/.test(name) ? 'cloth'
    : material === 'skin' && LIMB.test(name) ? 'limb'
    : material === 'skin' && /face|cheek|torso|rib|neck|chest|abdomen|pelvis|back/.test(name) ? 'skin'
    : material === 'metal' ? 'metal'
    : null
  if (!category) return false

  const lightOnRight = variant === 1
  const mirror = lightOnRight !== (category === 'ear' && variant === 2)
  ctx.save()
  ctx.translate(mirror ? x + w : x, y)
  ctx.scale((mirror ? -1 : 1) * w / 100, h / 100)
  ctx.fillStyle = ctx.strokeStyle = color
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  function shape(data) { ctx.fill(new Path2D(data)) }
  function stroke(data, width = 1.3, alpha = 1) {
    ctx.save()
    ctx.lineWidth = width
    ctx.globalAlpha = alpha
    ctx.stroke(new Path2D(data))
    ctx.restore()
  }
  function dot(cx, cy, rx, ry = rx, tilt = 0) {
    ctx.beginPath()
    ctx.ellipse(cx, cy, rx, ry, tilt, 0, Math.PI * 2)
    ctx.fill()
  }
  function halo(cx, cy, rx, ry, strength = 'd8') {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(rx, ry)
    const tint = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    tint.addColorStop(0, color + strength)
    tint.addColorStop(.42, color + '65')
    tint.addColorStop(1, color + '00')
    ctx.fillStyle = tint
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
  }

  function interiorNear(aimX, aimY) {
    const contour = new Path2D(part.shape)
    const matrix = ctx.getTransform()
    const scaleX = (mirror ? -1 : 1) * w / 100, scaleY = h / 100
    const ox = mirror ? x + w : x
    // Test points in canvas coordinates while keeping the path in artwork coordinates.
    const a = matrix.a / scaleX, b = matrix.b / scaleX
    const c = matrix.c / scaleY, d = matrix.d / scaleY
    ctx.save()
    ctx.setTransform(a,b,c,d,matrix.e-a*ox-c*y,matrix.f-b*ox-d*y)
    let bestX = aimX, bestY = aimY, best = Infinity
    for (let py = 14; py <= 86; py += 9) {
      for (let px = 14; px <= 86; px += 9) {
        const distance = Math.hypot(px-aimX,py-aimY)
        const canvasX = matrix.a*px + matrix.c*py + matrix.e
        const canvasY = matrix.b*px + matrix.d*py + matrix.f
        if (distance >= best || !ctx.isPointInPath(contour,canvasX,canvasY)) continue
        best = distance
        bestX = px
        bestY = py
      }
    }
    ctx.restore()
    return [bestX,bestY]
  }
  const render = {
    landmark() {
      const shine = phase === 'shine' || phase === 'bloom'
      const [cx,cy] = interiorNear(shine ? 34 : phase === 'bounce' ? 62 : 50, shine ? 40 : 54)
      if (phase === 'form') shape('M'+cx+' -8Q'+(cx-14)+' 38 '+cx+' '+cy+'Q'+(cx+19)+' 77 '+(cx-5)+' 109H109V-9Z')
      else if (phase === 'cast') {
        ctx.translate(cx,cy)
        shape('M-32 -7Q-12 2 7 -4L35 -16Q19 7 -9 14Q-21 16 -32 -7Z')
      } else if (phase === 'bounce') halo(cx,cy,26,31,'aa')
      else if (phase === 'light') halo(cx,cy,35,45,'c0')
      else if (phase === 'shine') dot(cx,cy,Math.min(9,380/w),Math.min(4,200/h),-.12)
      else if (phase === 'bloom') halo(cx,cy,38,32,'84')
      else {
        ctx.translate(cx,cy)
        stroke('M-9 4Q-4 -2 0 -5M2 7L8 2', 1.5, .72)
      }
    },
    iris() {
      if (phase === 'form') shape('M-12 8Q45 37 114 13V-8H-12Z M-5 43Q19 46 26 85L8 105H-6Z')
      else if (phase === 'cast') shape('M-5 3Q49 34 109 7V-8H-5Z')
      else if (phase === 'bounce') halo(55, 76, 43, 34, 'd0')
      else if (phase === 'light') halo(53, 65, 43, 28, 'e0')
      else if (phase === 'shine') { dot(32, 31, 15, 9, -.3); dot(69, 68, 5, 4) }
      else if (phase === 'bloom') halo(32, 31, 39, 34)
      else {
        for (let j = 0; j < 13; j++) {
          const theta = Math.PI * (j / 12)
          const outerX = 50 + 42 * Math.cos(theta), outerY = 45 + 44 * Math.sin(theta)
          const innerX = 50 + (19 + j % 3 * 3) * Math.cos(theta), innerY = 45 + 28 * Math.sin(theta)
          stroke('M'+innerX+' '+innerY+'L'+outerX+' '+outerY, .8, .54)
        }
        dot(50, 47, 13, 24)
      }
    },
    nose() {
      const front = variant === 0
      const bridge = front ? 47 : variant === 1 ? 53 : 49
      if (phase === 'form') shape('M'+(bridge+9)+' -10Q'+(bridge+2)+' 42 73 76Q89 93 62 105H116V-10Z')
      else if (phase === 'cast') shape('M15 83Q29 73 41 82Q52 89 63 81Q80 74 92 87L88 106H11Z')
      else if (phase === 'bounce') halo(77, 85, 23, 14, 'a4')
      else if (phase === 'light') { halo(bridge-5, 48, 23, 42, 'c0'); halo(51, 77, 28, 17) }
      else if (phase === 'shine') { dot(49, 76, 12, 3, -.08); dot(bridge-4, 40, 2.4, 10, -.14) }
      else if (phase === 'bloom') halo(49, 76, 34, 23, '9c')
      else stroke('M23 84Q33 78 41 84M58 84Q68 77 78 81', 2.7, .78)
    },
    ear() {
      if (phase === 'form') shape('M45 22C91 5 103 32 79 57Q62 73 57 95Q49 82 54 66Q30 58 45 22Z')
      else if (phase === 'cast') shape('M51 43Q73 30 79 45Q73 54 64 61Q51 67 53 74Q37 64 51 56Z')
      else if (phase === 'bounce') halo(54, 79, 27, 30, 'b5')
      else if (phase === 'light') halo(34, 29, 29, 38)
      else if (phase === 'shine') stroke('M22 24Q30 12 48 13M29 35Q24 42 25 49', 1.9, .8)
      else if (phase === 'bloom') halo(34, 17, 27, 28, 'a5')
      else stroke('M69 37Q78 42 68 51Q54 57 54 64M50 75Q47 83 52 88', 1.3, .7)
    },
    lip() {
      const upper = /upper/.test(name)
      if (phase === 'form') shape(upper ? 'M-8 8Q47 52 106 14V108H-8Z' : 'M-8 64Q52 88 106 58V109H-8Z')
      else if (phase === 'cast') shape(upper ? 'M-6 62Q58 85 108 59L110 107H-5Z' : 'M-6 -5H109V23Q62 47 -6 30Z')
      else if (phase === 'bounce') halo(43, 72, 45, 23, 'a9')
      else if (phase === 'light') halo(46, upper ? 30 : 62, 43, 28)
      else if (phase === 'shine') stroke(upper ? 'M23 35Q29 25 42 33M49 36L61 37' : 'M24 64Q38 74 61 69M67 66L72 64', 2.1, .91)
      else if (phase === 'bloom') halo(42, 58, 31, 25, '90')
      else stroke('M35 54l3 12m10 -6l1 10m11 -12l-2 11m13 -16l-4 11', .85, .62)
    },
    white() {
      if (phase === 'form' || phase === 'cast') shape('M-5 -5H105V23Q84 36 50 33Q19 33 -5 64Z')
      else if (phase === 'bounce' || phase === 'light') halo(45,54,50,46,'9a')
      else if (phase === 'shine') stroke('M29 48Q43 36 62 44', 2.4, .74)
      else if (phase === 'bloom') halo(43,45,36,29, '80')
      else if (/tooth|teeth/.test(name)) stroke('M30 45L33 61M55 47L56 63M74 44L72 56', .8, .45)
      else stroke('M13 58Q27 65 37 62', 1.2, .5)
    },
    hair() {
      const curl = /curl|coil|wave|braid/.test(name) || [121,122,123,124,125,126].includes(topicId)
      const crown = /mass|crown|bang|fringe|hairline/.test(name)
      const arc = curl ? 'M22 28C56 15 75 33 44 42C20 48 23 69 52 66' : 'M17 43Q39 25 68 38Q83 43 95 57'
      if (phase === 'form') shape(curl
        ? 'M63 -7C16 20 80 25 59 43C29 66 61 63 68 106H111V-7Z'
        : 'M65 -7Q45 22 68 44Q84 62 60 109H111V-7Z')
      else if (phase === 'cast') shape(crown
        ? 'M-8 59Q13 59 23 51Q35 67 45 57Q64 80 81 60Q90 69 108 61V109H-8Z'
        : 'M29 -6Q64 23 42 36Q29 42 28 60Q41 54 51 51Q84 34 52 -6Z')
      else if (phase === 'bounce') halo(72, 71, 34, 26, 'bc')
      else if (phase === 'light') {
        halo(36, 37, 44, 28, '85')
        stroke(arc, 5, .45)
      } else if (phase === 'shine') {
        stroke(arc, 3.4, .83)
        stroke(curl ? 'M29 32Q44 25 58 31M34 57q12 7 20 5' : 'M24 46Q44 34 61 41M67 43Q74 44 79 49', 1.1, .63)
      } else if (phase === 'bloom') halo(38, 37, 46, 30, 'b0')
      else {
        stroke(curl ? 'M26 17Q46 8 70 24M28 46Q47 37 63 41M39 79Q51 89 68 79'
          : 'M28 11Q19 26 28 38M33 9Q32 25 41 32M54 48Q63 61 56 84M72 59Q77 67 69 91', 1.15, .54)
      }
    },
    cloth() {
      const slant = /cuff|belt|sleeve/.test(name)
      if (phase === 'form') shape(slant
        ? 'M-8 51Q19 79 68 67Q89 65 110 46V111H-8Z'
        : 'M66 -8Q83 23 54 52Q45 63 61 111H110V-8Z')
      else if (phase === 'cast') shape(slant
        ? 'M-8 42Q48 56 107 33L108 53Q56 76 -9 62Z'
        : 'M38 -9Q58 29 37 48Q20 62 24 91Q28 69 45 57Q66 40 53 -9Z')
      else if (phase === 'bounce') halo(76, 68, 33, 34, '9c')
      else if (phase === 'light') { halo(34, 40, 37, 50, 'c8'); stroke('M24 20Q43 40 29 63', 3.5, .36) }
      else if (phase === 'shine') stroke(slant ? 'M19 43Q42 49 63 41' : 'M32 27Q38 38 35 48M33 53L30 59', 1.4, .52)
      else if (phase === 'bloom') halo(34, 34, 38, 42, '75')
      else {
        ctx.save()
        ctx.setLineDash([1.4, 1.7])
        stroke(slant ? 'M13 78Q61 89 87 61' : 'M29 18Q46 53 28 84', 1, .69)
        ctx.restore()
      }
    },
    limb() {
      const joint = /knee|finger|thumb|elbow|ankle|wrist|hand|toe/.test(name)
      const sideways = w > h * 1.4
      if (phase === 'form') shape(sideways
        ? 'M-10 66Q25 47 60 62Q88 59 112 38V112H-10Z'
        : 'M69 -8Q54 20 66 43Q71 66 54 106H113V-8Z')
      else if (phase === 'cast') shape(joint
        ? 'M0 49Q46 74 103 48L107 64Q56 89 0 66Z'
        : 'M68 -9Q88 17 75 36Q60 32 55 26Q68 23 58 -9Z')
      else if (phase === 'bounce') halo(76, 74, 32, 32, '9d')
      else if (phase === 'light') halo(35, 38, 34, 49, 'c8')
      else if (phase === 'shine') stroke(sideways ? 'M23 37Q39 31 54 34' : 'M34 20Q31 33 34 43', 1.45, .73)
      else if (phase === 'bloom') halo(33, 33, 32, 45, '90')
      else stroke(joint ? 'M42 62Q55 67 67 63M46 70Q54 74 62 70' : 'M61 59Q62 65 59 69', 1.15, .54)
    },
    skin() {
      const face = /face|cheek/.test(name)
      if (phase === 'form') shape(face
        ? 'M75 -9Q64 16 68 32Q83 47 70 58Q60 68 64 76Q65 90 42 104H113V-9Z'
        : 'M70 -9Q58 10 68 30Q79 46 67 60Q59 75 67 110H116V-9Z')
      else if (phase === 'cast') shape(face
        ? 'M2 16Q25 30 50 22Q71 22 101 11L109 28Q74 38 59 33Q47 27 30 34Q16 40 -2 28Z'
        : 'M9 19Q42 38 89 22L88 34Q49 53 13 39Z')
      else if (phase === 'bounce') halo(73, 76, 37, 35, '96')
      else if (phase === 'light') { halo(28, face ? 51 : 35, 34, 38); if (face) halo(49, 32, 28, 24, 'a8') }
      else if (phase === 'shine') stroke(face ? 'M28 55Q34 51 41 52' : 'M22 34Q30 30 42 31', 1.45, .64)
      else if (phase === 'bloom') halo(33, 46, 38, 33, '83')
      else if (face) {
        dot(31, 57, .62, .52)
        dot(35, 55, .52, .53)
        dot(40, 59, .61, .48)
        stroke('M69 58Q74 61 77 67', .8, .5)
      } else stroke('M30 60Q40 63 47 63M66 56Q74 59 81 59', 1.15, .5)
    },
    metal() {
      const glass = /glass/.test(name)
      if (phase === 'form') shape(glass ? 'M-5 0H14L26 100H-5Z M72 0H104V100H81Z' : 'M-5 48Q26 68 106 45V110H-5Z')
      else if (phase === 'cast') shape('M-5 76Q52 93 107 71L107 84Q49 106 -5 89Z')
      else if (phase === 'bounce') halo(63, 75, 47, 20, 'bc')
      else if (phase === 'light') { halo(36, 34, 39, 41); stroke('M25 19Q23 39 29 57', 5, .38) }
      else if (phase === 'shine') stroke(glass
        ? 'M25 21L29 52M30 58L31 65M64 13L73 16'
        : 'M25 29Q32 19 47 23M21 34L20 41', 2.3, .93)
      else if (phase === 'bloom') halo(34, 27, 44, 35)
      else stroke('M57 72Q71 68 78 65M60 78L70 74', 1, .6)
    }
  }
  render[category]()
  ctx.restore()
  return true
}
