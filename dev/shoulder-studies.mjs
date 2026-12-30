import {limbs} from './limbs.mjs'

const original = limbs.find(({key}) => key === 'shoulder')

const viewNames = {front: 'Front', quarter: '¾ front', side: 'Side', above: 'Above', below: 'Below'}
const viewCoaching = {
  front: {
    pose: 'The cap faces the viewer almost squarely. Its outer contour drops into an upright arm.',
    turn: 'Carry the cap turn around its lower-right edge in a round arc.',
    arm: 'Aim the arm stroke almost straight down from the broad cap.',
    bridge: 'Follow the upper chest slope into the cap and soften it as the two planes meet.',
    contact: 'Make the inside fold narrow and let its lower end dissolve into the upper arm.',
    finish: 'Place the accent over the broad upper arc of the cap.',
  },
  quarter: {
    pose: 'The near cap turns across the chest at an angle. Its underside runs diagonally into the arm.',
    turn: 'Start on the inside edge of the cap and sweep the shadow diagonally down toward the arm.',
    arm: 'Follow the angle of the near arm down and to the left.',
    bridge: 'Carry the chest slope into the broad near cap without sharpening the join.',
    contact: 'Set the tightest overlap below the near cap where the chest disappears behind the arm.',
    finish: 'Curve the bright patch around the top of the near cap and let it fade sideways.',
  },
  side: {
    pose: 'Look for one dominant shoulder cap between the forward chest and the back slope.',
    turn: 'Wrap the crescent around the visible cap and keep its outer side rounded.',
    arm: 'Draw the stroke down from the one visible cap in the direction the arm hangs.',
    bridge: 'Use the short visible slope between the base of the neck and the top of the cap.',
    contact: 'Keep the overlap just within the profile where the hanging arm crosses the rib cage.',
    finish: 'Keep this light compact as it reaches the side of the cap and turns out of view.',
  },
  above: {
    pose: 'The top of the shoulder opens into a flatter, wider arc. The arm recedes under it.',
    turn: 'Narrow the cap shadow where it drops away under the broad, exposed top.',
    arm: 'Shorten the stroke as the upper arm recedes and taper it into the lower crop.',
    bridge: 'Carry the upper plane across the exposed shoulder top along a shallow arc.',
    contact: 'Tuck the short crease under the cap and soften it down the receding arm.',
    finish: 'Open the light over the exposed top and lose it quickly as the side recedes.',
  },
  below: {
    pose: 'The upper arm projects toward the viewer and the fold arcs high across it.',
    turn: 'Widen the underside of the cap to make room for the low viewpoint.',
    arm: 'Start under the cap and carry the upper arm plane down toward the viewer.',
    bridge: 'Keep the slope close to the contour above the large underside plane.',
    contact: 'Place the darkest touch high in the exposed fold and soften it into the projected arm.',
    finish: 'Keep the bright turn high on the cap, leaving room for the larger underside below.',
  },
}

const modelCoaching = {
  Female: {
    intro: 'Use gradual turns between the caps and the upper arms, taking the widths from this model.',
    turn: 'Let the cap transition soften early into the upper arm.',
    arm: 'Keep the arm midtone narrow enough to follow the outer taper.',
  },
  Male: {
    intro: 'Use the broad span of this model and let the cap taper more firmly into the upper arm.',
    turn: 'On this stylized model, blend across the shallow deltoid plane breaks so they share one rounded cap.',
    arm: 'Leave the widest part of the cap visible above the arm stroke.',
  },
}

const fromLeft = (label, color) => ({
  label, color, x: 28, y: 79,
  paths: ['M44 97L177 151', 'M42 137L163 187'],
})
const fromRight = (label, color) => ({
  label, color, x: 932, y: 79, align: 'end',
  paths: ['M916 97L783 151', 'M918 137L797 187'],
})

const lights = {
  daylight: {
    label: 'Daylight', background: '#fae5d7',
    base: '#edb29f', shadow: '#c68e87', light: '#ffe9d7', accent: '#9c5b58',
    colorLabels: {base: 'Peach midtone', shadow: 'Warm rose shade', light: 'Daylight cream', accent: 'Rose-brown contact'},
    lightSources: [fromLeft('Diffuse daylight', '#58424a')],
    intro: 'Use diffuse daylight to find a wide midtone between the light and the underside.',
    turn: ['Round the cap with warm shade', 'Warm rose cap glaze',
      'Brush warm rose around the lower turn and feather it into the peach surface.',
      'A wide transition describes a rounded cap under diffuse light.', 'turn', 'shadow'],
    arm: ['Carry the midtone into the arm', 'Peach arm glaze',
      'Pull peach from the cap down the long plane of the upper arm, bridging the shaded turn.',
      'The midtone joins the cap and arm as one continuous form.', 'arm', 'base'],
    bridge: ['Connect the collarbone and cap planes', 'Soft cream plane',
      'Glaze cream over the slope toward the cap. Leave the inside edge soft and keep the central chest quieter.',
      'The diffuse source lights planes that face up together.', 'bridge', 'light'],
    finish: ['Set the compact cap highlight', 'Cream cap accent',
      'Skim a short cream touch over the high point. Fade its lower edge into the broader plane.',
      'A small light inside the broad light shows where the cap faces the source most directly.', 'lit', 'light'],
  },
  'side-light': {
    label: 'Side light', background: '#ad6d7a',
    base: '#cb8b78', shadow: '#814b51', light: '#ffd9b1', accent: '#542f40',
    baseWash: ['#e4a68a', '#cb8b78', '#955c5f'],
    colorLabels: {base: 'Warm skin midtone', shadow: 'Wine-brown shadow', light: 'Warm side light', accent: 'Deep wine contact'},
    lightSources: [fromLeft('Strong side light', '#ffe6c7')],
    intro: 'Group the planes facing left in warm light and carry a connected shadow around the turn.',
    turn: ['Join the large shadow shapes', 'Wine-brown shadow glaze',
      'Lay a broad shade on the right-facing turn of the cap. Continue along that turn toward the upper arm.',
      'A single side source separates the turning planes into two large value families.', 'shade', 'shadow'],
    arm: ['Carry the side light down the arm', 'Side-lit arm midtone',
      'Pull the midtone down the left-facing arm plane and soften it where the arm turns away.',
      'The same light direction carries from the round cap onto the longer arm.', 'armLit', 'base'],
    bridge: ['Set the warm plane facing the light', 'Warm side-plane wash',
      'Set cream on the left-facing slope. Soften across the turn so the plane loses light toward the right.',
      'The incoming side light catches the upward-facing slope before it falls across the chest.', 'bridgeLit', 'light'],
    finish: ['Find the brightest strike of side light', 'Small warm edge',
      'Lay a short warm stroke within the broad light. Lift as the cap turns away.',
      'The strongest light stays with the surface facing the source.', 'lit', 'light'],
  },
  'rim-light': {
    label: 'Rim light', background: '#351e22',
    base: '#59333a', shadow: '#392127', light: '#ffbc69', accent: '#291722',
    baseWash: ['#69383b', '#59333a', '#432731'],
    colorLabels: {base: 'Dark skin midtone', shadow: 'Garnet form shade', light: 'Gold rim', accent: 'Deep garnet contact'},
    swatches: [{id: 'bounce', color: '#a45f51', label: 'Copper bounce'}],
    lightSources: [fromLeft('Warm backlight', '#ffd68e')],
    intro: 'Keep the interior values close together. Reserve gold for the exposed silhouette.',
    turn: ['Shape the cap in the dark range', 'Garnet cap glaze',
      'Glaze garnet through the cap turn. Let it taper into the interior midtone before it reaches the outer contour.',
      'The cap still has volume when most of the light stays behind it.', 'turn', 'shadow'],
    arm: ['Connect the shadowed arm to the cap', 'Dark skin arm glaze',
      'Drag the dark midtone down the arm and blend it back into the cap turn.',
      'Keeping the interior values close gives the eventual rim its contrast.', 'arm', 'base'],
    bridge: ['Feather bounced warmth into the skin', 'Copper bounce wash',
      'Put a soft copper glaze just inside the upper slope. Keep space at the outside for the gold.',
      'A weak bounce connects the rim to the dark interior.', 'bridge', 'bounce'],
    finish: ['Lay the broken gold rim', 'Thin gold rim',
      'Run a narrow gold stroke just inside the upper-left edge. Let it widen over the cap and lift when the contour turns away.',
      'Backlight grazes the edge where the cap turns out of sight.', 'edge', 'light'],
  },
  neon: {
    label: 'Neon', background: '#0d143a',
    base: '#59477c', shadow: '#3a2b67', light: '#7de4f5', accent: '#2a234e',
    baseWash: ['#465982', '#59477c', '#6e4779'],
    colorLabels: {base: 'Violet skin midtone', shadow: 'Indigo form shade', light: 'Cyan light', accent: 'Deep violet contact'},
    swatches: [{id: 'pink', color: '#fc74c0', label: 'Pink light'}],
    lightSources: [fromLeft('Cyan source', '#89eeff'), fromRight('Pink source', '#ff9bd4')],
    intro: 'Keep the cyan and pink lights distinct and join their inward edges through violet.',
    turn: ['Turn the cap through indigo', 'Indigo cap glaze',
      'Glaze indigo around the lower cap, leaving violet open between the incoming lights.',
      'A coherent shadow family lets both saturated lights describe the same form.', 'turn', 'shadow'],
    arm: ['Carry violet down the arm', 'Violet arm midtone',
      'Pull a veil of violet down the upper arm. Blend up into the cap and preserve room for a color shift at each facing edge.',
      'The shared violet links the upper arm to the cap across the colored lights.', 'arm', 'base'],
    bridge: ['Wrap cyan into the left shoulder', 'Cyan plane wash',
      'Pull cyan inward from the left along the upward plane and feather into violet before the center.',
      'Cyan is strongest on planes facing the source and fades as they turn away.', 'bridgeLit', 'light'],
    finish: ['Wrap pink into the opposite turn', 'Pink cap glaze',
      'Glaze pink in from the right and keep it brightest near the edge. Fade it into the violet already on the form.',
      'A violet bridge separates the colored pools and preserves the round turn.', 'pink', 'pink'],
  },
}

const stageGuidance = {
  turn: {
    note: 'Wrap the lower cap',
    lookFor: 'A curved change in value with room for the cap light above it.',
    avoid: 'If the planes start to read as stripes, glaze the midtone across their edges and open the transition.',
    finishedWhen: 'The cap turns under and tapers into the upper arm.',
    halfway: 'Lay the middle of the curve first, then soften its ends into the surrounding paint.',
  },
  arm: {
    note: 'Continue along the arm',
    lookFor: 'A longer plane growing out of the curved cap.',
    avoid: 'If the paint stops at a seam, run a little of the arm midtone up into the cap before extending it down.',
    finishedWhen: 'You can follow the cap into the upper arm through a smooth value change.',
    halfway: 'Connect the midtone to the cap first, then lengthen it down the arm.',
  },
  bridge: {
    note: 'Connect the upward planes',
    lookFor: 'A passage of lighter paint following the slope into the cap.',
    avoid: 'If the slope looks like a thin line, widen one end and soften its edge into the adjoining plane.',
    finishedWhen: 'The slope and cap read together while the chest sits behind them.',
    halfway: 'Establish the light on the first slope and soften it into the adjoining plane.',
  },
  contact: {
    note: 'Taper the deepest crease',
    lookFor: 'A short deep accent within the broader turning shadow.',
    avoid: 'If the crease looks like an outline, soften its lower end with the adjacent midtone.',
    finishedWhen: 'The shoulder and arm project in front of the chest.',
    halfway: 'Put down the darkest point where the forms meet, then taper the stroke.',
    compare: true,
  },
  finish: {
    note: 'Keep the strongest light selective',
    lookFor: 'A bright passage that fades where the surface turns out of the light.',
    avoid: 'If the accent looks isolated, soften one end into the larger light family.',
    finishedWhen: 'The strongest light follows the form and leaves the underlying planes readable.',
    halfway: 'Place the strongest portion first. Reduce pressure to leave it gradually.',
  },
}

const contactPass = ['Deepen the arm-to-chest overlap', 'Tapered contact glaze',
  'Touch the darkest shade into the fold where the chest meets the arm. Taper as the fold opens.',
  'A small concentrated dark describes contact inside the wider turning shade.', 'contact', 'accent']

function brush(diameter, zoneWidth, feather) {
  return {tool: 'soft', size: diameter > 74 ? 'large' : diameter > 40 ? 'medium' : 'small',
    diameter, zoneWidth, feather}
}

function strokePass(key, stage, definition, form, coaching, settings) {
  const [title, preset, copy, why, route, color] = definition
  const paths = form[route].map(form.path)
  return {
    ...stageGuidance[stage], ...settings, id: `${key}-${stage}`, title, preset, why, color,
    copy: `${copy} ${coaching}`,
    mark: paths.join(' '), zone: paths.join(' '),
    partial: paths.length > 1 ? paths[0] : undefined,
  }
}

function study(gender, view, form, lightKey, illumination) {
  const key = `shoulder-${gender.toLowerCase()}-${view}-${lightKey}`
  const {label: lighting, intro, turn, arm, bridge, finish, ...palette} = illumination
  const coaching = viewCoaching[view]
  const model = modelCoaching[gender]
  const stages = [
    strokePass(key, 'turn', turn, form, `${coaching.turn} ${model.turn}`, brush(77, 128, 16)),
    strokePass(key, 'arm', arm, form, `${coaching.arm} ${model.arm}`, brush(83, 127, 16)),
    strokePass(key, 'bridge', bridge, form, coaching.bridge, brush(65, 104, 13)),
    strokePass(key, 'contact', contactPass, form, coaching.contact, brush(27, 51, 7)),
    strokePass(key, 'finish', finish, form, coaching.finish,
      lightKey === 'rim-light' ? brush(20, 46, 6) : lightKey === 'neon' ? brush(64, 112, 13) : brush(32, 66, 10)),
  ]
  if (lightKey === 'neon') {
    stages.at(-1).extraActions = [{
      title: 'Restore a cyan edge touch', preset: 'Cyan edge touch', color: 'light', tool: 'soft',
      diameter: 23, size: 'small', mark: form.lit.map(form.path).join(' '),
      copy: 'Place a short cyan touch inside the left contour. Preserve its soft turn into the violet.',
    }]
    stages.at(-1).zone += ' ' + form.lit.map(form.path).join(' ')
  }
  return {
    ...palette, key, subject: 'Shoulders', gender, lighting, view: viewNames[view],
    title: `Shoulders · ${gender} · ${viewNames[view]}`,
    intro: `${coaching.pose} ${model.intro} ${intro}`,
    outline: form.path(form.outline),
    lines: form.lines.map(form.path),
    landmarks: form.landmarks.map(([label, x, y, tx, ty]) => [label, ...form.point(x, y), ...form.point(tx, ty)]),
    stages,
  }
}

function checkpoint(source, gender, {mark, partial, intro, copy}) {
  const key = `shoulder-${gender.toLowerCase()}-checkpoint`
  return {
    ...source, key, reference: source.key, unit: 'Upper body', checkpoint: true,
    title: `Shoulders checkpoint · ${gender}`, intro,
    stages: [{
      id: `${key}-block`, title: 'Block in the shoulder mass', block: true,
      zone: source.outline, partial, mark, preset: 'Peach block-in', tool: 'pen', size: 'large',
      diameter: 100, color: 'base', copy,
      why: 'A continuous block-in connects the cap to the upper arm and chest before the value changes.',
      note: 'Fill the connected silhouette',
      lookFor: 'One base color reaching from the shoulder caps into the chest and arms.',
      avoid: 'If a strip of paper splits the parts, lower the brush size and fill the opening before shading.',
      halfway: 'The shoulders are blocked. Carry the peach down through the remaining silhouette.',
      finishedWhen: 'Peach fills the silhouette and the major plane guides remain readable.',
    }, ...source.stages.map(stage => ({...stage, id: `${key}-${stage.id.replace(source.key + '-', '')}`}))],
  }
}

// The atlases keep each view in register across all four lights. Coordinates
// are measured from the cell origin and map to the trim and matte of the WebPs.
const point = (x, y) => [80 + (x - 2) * 80 / 31, (y - 1) * 80 / 31]
const path = source => source.replace(/(\d+) (\d+)/g, (_, x, y) =>
  point(Number(x), Number(y)).map(value => Math.round(value)).join(' '))

function form({outline, turn, arm, bridge, bridgeLit, contact, edge, lit, pink, landmarks}) {
  return {
    point, path, outline, landmarks, lines: [bridge, turn, contact],
    turn: [turn], shade: [turn, contact], arm: [arm], armLit: [arm],
    bridge: [bridge], bridgeLit: [bridgeLit],
    contact: [contact], edge: [edge], lit: [lit], pink: [pink],
  }
}

const female = {
  front: form({
    outline: 'M264 1 C229 24 205 36 187 34 C151 28 117 47 98 71 C74 101 86 145 95 180 Q98 207 100 249 L208 249 Q208 210 209 184 C213 156 236 144 248 125 C274 94 296 46 282 1Z',
    turn: 'M218 125 Q215 157 190 178 Q172 190 158 192',
    arm: 'M128 180 Q131 215 132 239',
    bridge: 'M253 13 Q218 37 182 40 Q145 37 114 68',
    bridgeLit: 'M171 41 Q131 40 107 75',
    contact: 'M221 145 Q209 171 209 189 Q208 210 208 224',
    edge: 'M89 131 Q77 92 106 62 Q134 32 176 34 Q218 32 249 11',
    lit: 'M111 84 Q124 70 141 62',
    pink: 'M241 20 Q212 36 194 42 Q226 58 228 94',
    landmarks: [['Cap', 48, 126, 118, 117], ['Chest slope', 274, 83, 219, 40], ['Arm fold', 260, 213, 209, 191]],
  }),
  quarter: form({
    outline: 'M261 1 Q212 32 190 29 C154 24 116 42 93 69 C67 99 70 129 80 157 Q75 194 70 249 L182 249 Q191 209 197 174 C200 148 223 132 237 111 Q282 72 280 1Z',
    turn: 'M225 118 Q212 143 181 160 Q151 179 137 194',
    arm: 'M114 170 Q109 200 105 235',
    bridge: 'M250 14 Q222 30 182 34 Q132 34 105 67',
    bridgeLit: 'M172 39 Q132 37 101 77',
    contact: 'M213 137 Q198 151 194 173 L188 205',
    edge: 'M77 122 Q72 87 102 59 Q140 23 184 29 Q211 27 248 9',
    lit: 'M110 83 Q127 65 145 58',
    pink: 'M245 19 Q204 32 185 39 Q226 49 234 82',
    landmarks: [['Near cap', 38, 113, 106, 101], ['Diagonal turn', 278, 119, 204, 146], ['Arm fold', 248, 216, 192, 189]],
  }),
  side: form({
    outline: 'M256 1 Q218 21 190 24 C146 26 115 42 96 72 C74 107 81 140 91 170 Q89 216 93 249 L188 249 Q191 213 192 177 Q191 149 215 127 C249 97 284 49 273 1Z',
    turn: 'M226 107 Q203 138 171 158 Q154 171 141 174',
    arm: 'M123 164 Q124 205 125 239',
    bridge: 'M246 12 Q225 27 188 32 Q139 33 108 65',
    bridgeLit: 'M175 34 Q135 36 104 75',
    contact: 'M208 132 Q194 146 192 168 L191 208',
    edge: 'M85 131 Q78 92 104 60 Q134 28 184 25 Q217 24 246 9',
    lit: 'M110 80 Q129 63 144 55',
    pink: 'M239 18 Q199 35 183 37 Q223 52 232 87',
    landmarks: [['Profile cap', 44, 100, 105, 104], ['Neck slope', 270, 67, 217, 32], ['Arm fold', 240, 202, 191, 175]],
  }),
  above: form({
    outline: 'M258 1 Q231 22 192 30 C156 31 110 44 87 64 C62 86 62 119 78 150 Q84 177 84 249 L172 249 Q177 207 181 180 Q184 160 203 144 Q225 129 244 101 Q284 51 277 1Z',
    turn: 'M226 117 Q210 138 175 156 Q146 174 130 176',
    arm: 'M108 165 Q112 192 114 231',
    bridge: 'M246 15 Q224 34 182 38 Q124 43 91 76',
    bridgeLit: 'M176 40 Q117 44 82 84',
    contact: 'M199 148 Q182 161 179 186 L176 212',
    edge: 'M70 126 Q58 87 89 62 Q125 33 187 30 Q225 26 249 8',
    lit: 'M102 78 Q124 61 148 57',
    pink: 'M240 18 Q212 34 177 41 Q221 46 237 80',
    landmarks: [['Exposed top', 41, 106, 112, 89], ['Shallow slope', 276, 67, 223, 37], ['Short fold', 218, 211, 180, 178]],
  }),
  below: form({
    outline: 'M259 1 Q233 18 201 28 C161 17 126 31 101 53 C78 71 67 97 72 145 Q62 186 60 249 L180 249 Q182 198 190 158 Q196 133 209 128 Q227 123 246 109 Q287 64 281 1Z',
    turn: 'M209 117 Q181 120 160 134 Q141 149 116 154',
    arm: 'M114 158 Q102 190 99 232',
    bridge: 'M246 13 Q226 32 198 34 Q144 22 101 61',
    bridgeLit: 'M174 32 Q127 30 94 69',
    contact: 'M211 126 Q194 134 190 159 Q183 187 182 213',
    edge: 'M73 129 Q67 93 96 62 Q133 20 181 28 Q215 36 248 10',
    lit: 'M107 66 Q126 50 148 47',
    pink: 'M240 18 Q212 31 188 35 Q220 51 233 82',
    landmarks: [['Upper cap', 45, 98, 108, 84], ['Deep fold', 267, 147, 208, 130], ['Projected arm', 33, 219, 108, 209]],
  }),
}

const male = {
  front: form({
    outline: 'M250 1 C219 26 200 26 173 30 C143 34 102 43 84 73 C63 102 65 136 83 164 Q78 209 86 249 L181 249 C189 214 187 169 182 145 C200 128 206 105 204 83 Q225 67 265 64 L276 52 L269 1Z',
    turn: 'M196 105 Q188 135 162 153 Q139 169 126 192',
    arm: 'M145 183 Q135 219 133 239',
    bridge: 'M253 13 Q224 34 194 40 Q167 34 139 51',
    bridgeLit: 'M164 48 Q133 45 99 78',
    contact: 'M184 148 Q182 171 184 196 L183 221',
    edge: 'M74 127 Q64 92 93 64 Q122 37 155 34 Q206 29 241 8',
    lit: 'M99 88 Q112 64 135 55',
    pink: 'M247 16 Q220 32 170 39 Q198 54 199 89',
    landmarks: [['Deltoid cap', 38, 99, 113, 101], ['Clavicle', 270, 83, 224, 48], ['Arm fold', 233, 197, 184, 177]],
  }),
  quarter: form({
    outline: 'M251 1 Q216 27 180 29 C144 29 103 43 78 70 C58 94 60 119 68 140 Q53 182 62 249 L155 249 Q172 205 179 139 C201 122 219 97 213 73 Q225 68 270 72 L277 51 L270 1Z',
    turn: 'M207 99 Q197 126 169 145 Q136 166 109 192',
    arm: 'M104 173 Q92 207 88 239',
    bridge: 'M252 15 Q226 41 177 40 Q149 34 115 56',
    bridgeLit: 'M162 47 Q121 47 91 75',
    contact: 'M183 140 Q178 159 173 190 L168 220',
    edge: 'M66 124 Q57 89 87 65 Q115 41 151 34 Q211 28 245 8',
    lit: 'M91 90 Q109 64 138 53',
    pink: 'M248 15 Q221 34 166 42 Q204 47 209 81',
    landmarks: [['Near cap', 29, 101, 112, 102], ['Clavicle', 270, 87, 225, 52], ['Arm fold', 232, 191, 177, 162]],
  }),
  side: form({
    outline: 'M245 1 Q214 21 181 21 Q159 20 150 29 C111 36 86 57 75 91 C67 119 76 147 87 171 Q87 208 95 249 L178 249 Q193 197 193 137 C210 119 222 98 217 76 Q233 61 268 59 L272 46 L267 1Z',
    turn: 'M210 106 Q200 128 179 148 Q157 170 140 193',
    arm: 'M117 170 Q117 203 124 236',
    bridge: 'M244 12 Q214 30 177 31 Q160 31 126 52',
    bridgeLit: 'M158 40 Q119 44 95 76',
    contact: 'M195 139 Q190 164 191 183 Q190 203 187 217',
    edge: 'M77 124 Q68 95 98 62 Q126 34 154 29 Q175 23 201 22 Q225 17 247 4',
    lit: 'M98 88 Q113 65 140 52',
    pink: 'M244 16 Q224 30 171 33 Q208 48 212 82',
    landmarks: [['Profile cap', 34, 97, 113, 103], ['Clavicle', 271, 77, 221, 44], ['Arm fold', 240, 196, 190, 169]],
  }),
  above: form({
    outline: 'M256 1 Q225 24 188 25 Q161 27 131 36 C87 47 57 71 57 108 Q55 126 69 155 C69 188 77 215 80 249 L164 249 Q177 205 182 155 C211 137 226 115 222 91 Q228 75 270 77 L278 61 L273 1Z',
    turn: 'M213 116 Q197 141 168 155 Q131 178 114 204',
    arm: 'M111 185 Q111 208 116 237',
    bridge: 'M250 13 Q215 38 178 42 Q155 38 133 54',
    bridgeLit: 'M165 52 Q125 48 83 88',
    contact: 'M185 155 Q180 179 177 198 L170 223',
    edge: 'M61 128 Q48 93 81 65 Q123 32 183 25 Q219 27 247 7',
    lit: 'M78 97 Q105 73 134 61',
    pink: 'M246 16 Q217 37 165 45 Q205 55 219 85',
    landmarks: [['Exposed cap top', 42, 104, 106, 113], ['Clavicle', 270, 96, 231, 58], ['Short fold', 230, 195, 179, 166]],
  }),
  below: form({
    outline: 'M257 1 Q228 21 195 27 Q153 15 112 39 C74 59 55 94 62 140 Q65 149 62 161 C55 179 47 216 48 249 L149 249 Q164 201 178 163 Q185 143 186 120 Q206 95 218 79 Q234 64 270 69 L277 54 L269 1Z',
    turn: 'M209 92 Q190 110 161 118 Q126 133 100 149',
    arm: 'M114 136 Q99 176 92 232',
    bridge: 'M247 13 Q213 38 183 37 Q156 29 122 56',
    bridgeLit: 'M174 38 Q131 33 90 69',
    contact: 'M171 116 Q185 121 183 135 Q180 147 176 158',
    edge: 'M61 122 Q54 88 85 59 Q128 21 176 27 Q217 35 248 8',
    lit: 'M85 79 Q107 58 138 46',
    pink: 'M249 15 Q214 37 181 36 Q213 47 218 71',
    landmarks: [['Upper cap', 37, 88, 101, 88], ['High fold', 261, 143, 187, 123], ['Projected arm', 32, 215, 95, 209]],
  }),
}

const variants = Object.entries({Female: female, Male: male}).flatMap(([gender, forms]) =>
  Object.entries(forms).flatMap(([view, geometry]) => Object.entries(lights)
    .filter(([lighting]) => !(gender === 'Male' && view === 'quarter' && lighting === 'daylight'))
    .map(([light, illumination]) => study(gender, view, geometry, light, illumination))))

const maleQuarter = study('Male', 'quarter', male.quarter, 'daylight', lights.daylight)
export const legacyShoulder = {
  ...maleQuarter, key: original.key, title: original.title,
  // The original chest-plane pass precedes the arm wedge.
  stages: [0, 2, 1, 3, 4].map((stage, progressIndex) => ({
    ...maleQuarter.stages[stage], id: original.stages[progressIndex].id,
    repair: original.stages[progressIndex].repair,
  })),
}

const femaleDaylight = variants.find(({key}) => key === 'shoulder-female-front-daylight')
const maleDaylight = variants.find(({key}) => key === 'shoulder-male-front-daylight')
const checkpoints = [
  checkpoint(femaleDaylight, 'Female', {
    mark: path('M114 81Q174 45 234 27 M109 107Q153 93 207 110 M118 155Q147 189 147 237'),
    partial: 'M0 0H960V351H0Z',
    intro: 'Paint the front-view cap, chest slope and upright arm on one canvas. Connect the silhouette in peach, then carry a soft daylight transition through the cap into the longer arm.',
    copy: 'Fill the cap and chest slope together in peach. Carry the same base into the upright arm, using a smaller brush along the silhouette.',
  }),
  checkpoint(maleDaylight, 'Male', {
    mark: path('M154 50Q188 48 246 30 M103 95Q139 79 193 95 M120 139Q140 180 135 234'),
    partial: 'M0 0H960V351H0Z',
    intro: 'Paint the front-view shoulder and upper arm on one canvas. Build the cap as a connected dome, using the stylized plane breaks to turn its surface gradually into shadow.',
    copy: 'Block peach into the chest slope and across the entire cap. Continue down the upper arm with the same peach, crossing the interior guides as you fill.',
  }),
]

export const shoulderStudies = [...variants, ...checkpoints]
