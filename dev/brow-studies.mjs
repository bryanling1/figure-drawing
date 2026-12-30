import {browBackdrop, browGeometry} from './brow-geometry.mjs'

const views = [
  {id: 'front', label: 'Front', pose: 'Build the full, even sweep over a gently rounded ridge.',
    mass: 'Keep the widest part just before the arch.'},
  {id: 'quarter', label: '¾ front', pose: 'Wrap the inner hairs around the bridge and place the crest closer to them.',
    mass: 'Turn sooner at the crest, then pull a long falling taper.'},
  {id: 'side', label: 'Side', pose: 'Set the brow against the bridge in exact profile. The whole sweep looks about half its front-view width.',
    mass: 'Place the high point close to the bridge and keep the visible tail short.'},
  {id: 'above', label: 'Above', pose: 'Look down across the top plane. The low inner hairs climb diagonally toward a high point at the temple.',
    mass: 'Follow the continuous rising diagonal all the way to the high outer point.'},
  {id: 'below', label: 'Below', pose: 'Look up under the ridge. The highest point sits near the inner hairs and the tail falls away.',
    mass: 'Round the early crest and follow the downward sweep to the low outer point.'},
]

const lights = [
  {
    id: 'daylight', lighting: 'Daylight', background: '#fee7d8', ridgeColors: ['#e7b29e', '#f9d2bb', '#b57768'], colors: ['#8f4c43', '#bc7b68', '#ad6653', '#723c35'],
    labels: ['Chestnut', 'Soft rose brown', 'Warm chestnut', 'Deep chestnut'],
    intro: 'Diffuse daylight leaves a narrow warm ribbon over the brown mass.',
    ridge: 'Glaze a narrow warm ribbon along the upper turn. Keep it softer as the hairs descend toward the tip.',
    tail: 'Pull a deep chestnut accent under the turning arch. Gradually lift as the hair tapers to a single point.',
  },
  {
    id: 'side-light', lighting: 'Side light', background: '#c79179', ridgeColors: ['#ae775b', '#f5c088', '#80503e'], colors: ['#773f32', '#b17650', '#e2a167', '#552c27'],
    labels: ['Brown umber', 'Copper brown', 'Amber light', 'Deep umber'],
    intro: 'Low amber light catches the upright hairs and falls away into an umber tail.',
    ridge: 'Glaze amber above the left rise and along the crest. Let the amber diminish across the right half.',
    tail: 'Pull deep umber through the unlit lower edge and into the tip. Let the dark end merge into the earlier block.',
    sources: [{label: 'Amber from the left', color: '#573327', x: 98, y: 94, paths: ['M92 110L143 168', 'M75 139L128 189']}],
  },
  {
    id: 'rim-light', lighting: 'Rim light', background: '#573247', ridgeColors: ['#341f35', '#b67571', '#27162c'], colors: ['#49262a', '#97594d', '#ecac81', '#30161e'],
    labels: ['Plum brown', 'Copper rose', 'Peach rim', 'Deep plum'],
    intro: 'Peach light grazes the narrow top edge above the unlit plum body.',
    ridge: 'Glaze a thin peach rim where the top turns toward the backlight. Lessen pressure over the arch to keep the rim narrow.',
    tail: 'Deepen the lower arch with deep plum and taper the tip. Preserve the thin peach rim above it.',
    sources: [{label: 'Peach rim from behind', color: '#ffcd9e', x: 180, y: 85, paths: ['M123 112L190 174', 'M159 101L226 163']}],
  },
  {
    id: 'neon', lighting: 'Neon', background: '#24204a', ridgeColors: ['#43315b', '#6f428b', '#100e2d'], colors: ['#45305c', '#a04b99', '#dc65c6', '#1d1635'],
    labels: ['Violet brown', 'Magenta violet', 'Pink light', 'Deep indigo'],
    intro: 'Pink picks up the rising hairs, cyan touches the far tip, and a violet gap separates the lights.',
    ridge: 'Glaze pink along the upper left rise and fade it into the violet at the crest. Leave room for cyan on the far slope.',
    tail: 'Use deep indigo along the lower edge. Ease pressure under the arch and leave the upper edge for a thin cyan accent.',
    sources: [
      {label: 'Pink', color: '#ffabea', x: 93, y: 105, paths: ['M90 125L155 183', 'M70 149L136 204']},
      {label: 'Cyan', color: '#89edff', x: 868, y: 105, align: 'end', paths: ['M865 125L810 180', 'M883 149L829 205']},
    ],
  },
]

function makeStudy(gender, view, light) {
  const key = ['brow', gender.toLowerCase(), view.id, light.id].join('-')
  const geometry = browGeometry(view.id, gender)
  const {art, path, point} = geometry
  const [accent, base, highlight, shadow] = light.colors
  const [accentLabel, baseLabel, lightLabel, shadowLabel] = light.labels
  const colorLabels = {accent: accentLabel, base: baseLabel, light: lightLabel, shadow: shadowLabel}
  const keyFor = part => key + '-' + part
  const [[headX, headY], [peakX, peakY], [tailX, tailY]] = art.points
  const span = tailX - headX
  const headReach = Math.round(headX + span * .35)
  const ridgeReach = Math.round(headX + span * (light.id === 'neon' ? .68 : .81))
  const markEnd = Math.round(headX + span * .49)
  const browHeight = Math.max(headY, peakY, tailY) - Math.min(headY, peakY, tailY)
  const capTop = Math.min(headY, peakY, tailY) - 45
  const capBottom = Math.min(1536, Math.max(headY, peakY, tailY) + 48)
  const activePass = end => path(`M165 ${capTop} L${end} ${capTop} Q${end + 20} ${capTop + 36} ${end + 20} ${capTop + 65} L${end - 8} ${capBottom} L165 ${capBottom}Z`)
  const tailPass = start => path(`M${start} ${capTop} L943 ${capTop} L943 ${capBottom} L${start + 8} ${capBottom}Z`)
  const landmarks = [
    ['Inner head', ...point(155, headY + 42), ...point(headX, headY)],
    [view.id === 'above' ? 'High outer turn' : 'Upper arch', ...point(peakX + 43, peakY - 46), ...point(peakX, peakY)],
    ['Tapered tail', ...point(Math.min(tailX + 65, 938), tailY + 37), ...point(tailX, tailY)],
  ]
  const cyanMark = view.id === 'above'
    ? `M${Math.round(tailX - span*.31)} ${peakY + 5} Q${Math.round(tailX - span*.12)} ${tailY + 20} ${tailX - 8} ${tailY + 5}`
    : `M${Math.round(tailX - span*.32)} ${Math.round(tailY - browHeight*.43)} Q${Math.round(tailX - span*.16)} ${Math.round(tailY - browHeight*.24)} ${tailX - 8} ${tailY - 5}`

  const stages = [
    {
      id: keyFor('mass'), title: 'Block the brow sweep', zone: path(art.mass), mark: path(art.sweep),
      fill: true, feather: 1.6, partial: activePass(markEnd),
      preset: accentLabel + ' sweep', color: 'accent', size: 'large',
      copy: `Lay ${accentLabel.toLowerCase()} in one connected sweep just above the prepared ridge. ${view.mass}`,
      why: 'The silhouette sets the tilt and direction before the loose hairs break its edge.',
      lookFor: 'A broad middle and a pointed end that follow the particular angle of the ridge.',
      avoid: 'An evenly wide band. Lessen pressure where the brow turns into the tail.',
      halfway: 'The inner sweep is placed. Carry the mass through the turn and narrow it toward the point.',
    },
    {
      id: keyFor('head'), title: 'Lift the inner hairs',
      zone: activePass(headReach), partial: activePass(headX + Math.round(span*.10)),
      mark: art.hairs.map(path), feather: 17,
      preset: baseLabel + ' flicks', tool: 'pen', color: 'base', size: 'small',
      copy: `Set the small pen to ${baseLabel.toLowerCase()}. Start low at the bridge and flick upwards. Lean the longer strokes along the main sweep as they join the mass.`,
      why: 'The change in the hair direction shows how the brow wraps around the bridge.',
      lookFor: 'A few separate tips at the head that gradually merge into the broad sweep.',
      avoid: 'A set of equally spaced parallel hairs. Start the next flick slightly farther along the bridge.',
      halfway: 'The first upright tips are placed. Pull the next hairs diagonally into the mass.',
    },
    {
      id: keyFor('ridge'), title: light.id === 'rim-light' ? 'Catch the peach rim' : light.id === 'neon' ? 'Glaze the pink rise' : 'Warm the upper turn',
      zone: activePass(ridgeReach), partial: activePass(markEnd),
      mark: path(light.id === 'neon' ? art.pink : art.top), feather: 28,
      preset: lightLabel + ' glaze', color: 'light', size: 'small', copy: light.ridge,
      why: 'A light pass on the upper hairs explains where the sweep turns under the light.',
      lookFor: 'One light band on top and a darker lower edge over the faint skin fold.',
      avoid: 'Wrapping the light around the entire brow. Let it fade on the side that turns away.',
      halfway: 'The upper light starts near the head. Follow the sweep and ease off before the tip.',
    },
    {
      id: keyFor('tail'), title: 'Taper the dark tail',
      zone: tailPass(ridgeReach - 53), partial: activePass(Math.min(tailX - 48, ridgeReach + 64)),
      mark: path(art.tail), feather: 13,
      preset: shadowLabel + ' taper', tool: 'pen', color: 'shadow', size: 'small', copy: light.tail,
      why: 'The darker underside gives the turn weight and the fine point gives it direction.',
      lookFor: 'A connected lower arch and a sharp tip that follows the angle of the ridge.',
      avoid: 'Stopping with the pen pressed down. Lift while following the last curve.',
      halfway: 'The lower arch is darker. Carry the accent toward the narrow point, lifting along the way.',
      ...(light.id === 'neon' ? {extraActions: [{
        title: 'Catch cyan on the far slope', tool: 'soft', size: 'small', color: 'cyan', preset: 'Thin cyan light',
        mark: path(cyanMark),
        copy: 'Pull a thin touch of cyan on the upper far slope. Leave violet between this touch and the pink.',
      }]} : {}),
    },
  ]
  return {
    key, gender, title: `Brow · ${gender} · ${view.label}`, subject: 'Brow', unit: 'Face', view: view.label, lighting: light.lighting,
    intro: `${view.pose} ${light.intro}`, authoredStages: true,
    background: light.background, preparedBackdrop: browBackdrop(geometry, [light.background, ...light.ridgeColors]),
    accent, base, light: highlight, shadow, colorLabels, lightSources: light.sources,
    swatches: light.id === 'neon' ? [{id: 'cyan', label: 'Cyan light', color: '#64ccef'}] : [],
    outline: path(art.mass), lines: [...art.hairs, art.top].map(path), landmarks, stages,
  }
}

const variants = ['Female', 'Male'].flatMap(gender =>
  views.flatMap(view => lights
    .filter(light => gender !== 'Female' || view.id !== 'front' || light.id !== 'daylight')
    .map(light => makeStudy(gender, view, light))))

function checkpoint(gender) {
  const source = variants.find(study => study.key === `brow-${gender.toLowerCase()}-quarter-daylight`)
  const key = `brow-${gender.toLowerCase()}-checkpoint`
  return {
    ...source, key, reference: source.key, checkpoint: true, title: `Brows checkpoint · ${gender}`,
    intro: 'Paint one three-quarter brow from the chestnut shape through the loose hairs, upper turn and tapered tail. Carry the same painting through all four steps.',
    stages: source.stages.map(stage => ({...stage, id: stage.id.replace(source.key, key)})),
  }
}

export const browStudies = [...variants, ...['Female', 'Male'].map(checkpoint)]
