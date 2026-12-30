import {features} from './features.mjs'

const original = features.find(({key}) => key === 'collarbone')
const originalPresets = [
  ['Warm neck glaze', 98],
  ['Peach shoulder wash', 94],
  ['Pale bone light', 33],
  ['Tapered hollow shade', 29],
  ['Cream transition blend', 62],
]

export const legacyNeck = {
  ...original,
  subject: 'Neck', gender: 'Female', view: 'Front', lighting: 'Daylight',
  stages: original.stages.map((stage, index) => {
    const [preset, diameter] = originalPresets[index]
    return {...stage, preset, diameter}
  }),
}

const viewNames = {front: 'Front', quarter: '¾ front', side: 'Side', above: 'Above', below: 'Below'}

const leftSource = (label, color) => ({
  label, color, x: 42, y: 88, paths: ['M65 111L219 168', 'M57 147L201 201'],
})
const rightSource = (label, color) => ({
  label, color, x: 918, y: 88, align: 'end', paths: ['M895 111L741 168', 'M903 147L759 201'],
})

const lights = {
  daylight: {
    label: 'Daylight', background: '#feddce',
    base: '#f3c1ad', shadow: '#cb8c85', light: '#ffead0', accent: '#a76260',
    colorLabels: {base: 'Peach base', shadow: 'Warm rose', light: 'Daylight cream', accent: 'Hollow rose'},
    lightSources: [leftSource('Broad daylight', '#59505a')],
    intro: 'Use a broad cream light with a soft rose transition beneath the jaw.',
    shade: {title: 'Turn the neck beneath the jaw', preset: 'Broad warm rose',
      copy: 'Lay rose beneath the jaw and down the turning side of the neck. Lift pressure as the shadow slopes toward the throat.',
      why: 'The jaw casts a soft shadow across the upper neck and the neck turns out of the light to either side.',
      lookFor: 'A soft upper shadow and a mostly open peach throat.',
      curves: 'turn', color: 'shadow', diameter: 87, zoneWidth: 130},
    wash: {title: 'Connect the neck to the shoulders', preset: 'Cream shoulder wash',
      copy: 'Glaze cream over the upward-facing shoulder slopes and feather it into the peach down the chest.',
      why: 'The broad source reaches the upper shoulder plane and falls off as the chest turns forward.',
      lookFor: 'A connected light that gets quieter as it travels down the chest.',
      curves: 'shoulders', color: 'light', diameter: 87, zoneWidth: 121},
    finish: {title: 'Break cream over the bone ridges', preset: 'Cream ridge touch',
      copy: 'Touch cream along the highest parts of the collarbone. Taper and lift where the ridge turns into the shoulder.',
      why: 'The bone makes a shallow raised shelf that catches a little more light than the surrounding skin.',
      lookFor: 'Short, pale ridge accents with soft transitions into the shoulder and throat.',
      curves: 'ridges', color: 'light', diameter: 28, zoneWidth: 63},
  },
  'side-light': {
    label: 'Side light', background: '#bd787b',
    base: '#cd9285', shadow: '#8b5267', light: '#ffe0bc', accent: '#603442',
    baseWash: ['#e8af93', '#cf9485', '#ad6f77'],
    colorLabels: {base: 'Warm peach base', shadow: 'Wine shadow', light: 'Warm side light', accent: 'Deep wine'},
    lightSources: [leftSource('Side light', '#fff0dc')],
    intro: 'Group the warm left planes against the deeper shadow on the right.',
    shade: {title: 'Group the unlit side of the neck', preset: 'Wine form glaze',
      copy: 'Join the shadow beneath the jaw to the right-facing neck plane. Feather across the turn and keep the left plane open.',
      why: 'With a source at one side, the plane that turns away belongs to the same value family as the upper cast shadow.',
      lookFor: 'One connected shadow with a soft inner turn.',
      curves: 'rightTurn', color: 'shadow', diameter: 102, zoneWidth: 144},
    wash: {title: 'Carry warm light onto the left shoulder', preset: 'Warm side wash',
      copy: 'Sweep pale peach from the lit side of the neck over the left shoulder and feather toward the chest.',
      why: 'The facing shoulder catches the same source as the lit neck. A shared light value connects them.',
      lookFor: 'A wide light on the left and a quieter transition into the chest.',
      curves: 'leftShoulder', color: 'light', diameter: 82, zoneWidth: 123},
    finish: {title: 'Light the ridge facing the source', preset: 'Warm ridge touch',
      copy: 'Touch the highest stretch of the left collarbone with cream. Lift as the ridge dips toward the sternum.',
      why: 'A short brighter edge makes the raised bone readable within the broad side light.',
      lookFor: 'One dominant ridge on the lit side.',
      curves: 'leftRidge', color: 'light', diameter: 27, zoneWidth: 59},
  },
  'rim-light': {
    label: 'Rim light', background: '#2a1515',
    base: '#68404b', shadow: '#462a3c', light: '#ffcb82', accent: '#342131',
    baseWash: ['#6d414b', '#68404b', '#523241'],
    colorLabels: {base: 'Warm dark base', shadow: 'Muted plum', light: 'Gold rim', accent: 'Deep plum'},
    swatches: [{id: 'bounce', color: '#995c55', label: 'Copper bounce'}],
    lightSources: [leftSource('Warm backlight', '#ffdb99'), rightSource('Far rim', '#ffc88b')],
    intro: 'Hold the main planes in shadow and reserve gold for the contours facing the backlight.',
    shade: {title: 'Group the interior in plum', preset: 'Plum form glaze',
      copy: 'Brush muted plum under the jaw and around the turning sides. Keep the throat in the same dark range.',
      why: 'Backlight reaches the exposed contours first and leaves the large planes in shadow.',
      lookFor: 'A neck that reads as one dark form with a soft turn.',
      curves: 'turn', color: 'shadow', diameter: 87, zoneWidth: 134},
    wash: {title: 'Bring copper in from the contour', preset: 'Copper bounce wash',
      copy: 'Brush muted copper just inside the outer shoulder slope. Ease pressure quickly as the stroke turns toward the throat.',
      why: 'A narrow bridge of warmth connects the rim to the shoulder plane.',
      lookFor: 'A muted glow close to the border and deep midtones through the center.',
      curves: 'shoulders', color: 'bounce', diameter: 65, zoneWidth: 112},
    finish: {title: 'Place a broken gold rim', preset: 'Gold rim touch',
      copy: 'Stroke gold just inside the exposed contour. Widen it briefly over the shoulder cap and lift where it turns toward the jaw.',
      why: 'The light grazes a narrow slice of skin as the silhouette turns away.',
      lookFor: 'A thin, broken gold edge with a warmth that softens into the dark skin.',
      curves: 'edges', color: 'light', diameter: 20, zoneWidth: 49},
  },
  neon: {
    label: 'Neon', background: '#141845',
    base: '#584577', shadow: '#342956', light: '#79ddf9', accent: '#2b204c',
    baseWash: ['#485d83', '#584577', '#674575'],
    colorLabels: {base: 'Violet base', shadow: 'Indigo shadow', light: 'Cyan light', accent: 'Deep violet'},
    swatches: [{id: 'pink', color: '#fe83c5', label: 'Pink light'}],
    lightSources: [leftSource('Cyan from left', '#85efff'), rightSource('Pink from right', '#ffa6db')],
    intro: 'Separate the cyan and pink pools of light with violet through the turning forms.',
    shade: {title: 'Set the violet shadow bridge', preset: 'Indigo form glaze',
      copy: 'Lay indigo beneath the jaw and sweep toward the center. Leave muted violet where the two colored lights will fade together.',
      why: 'The throat and chest still turn in value between the two saturated sources.',
      lookFor: 'A soft shadow under the jaw and a clear middle value between the outer planes.',
      curves: 'turn', color: 'shadow', diameter: 88, zoneWidth: 135},
    wash: {title: 'Wrap cyan onto the left plane', preset: 'Cyan shoulder wash',
      copy: 'Glaze cyan in from the left neck edge and shoulder. Brush through blue-violet as the light loses strength across the form.',
      why: 'The plane nearest the source catches the strongest cyan. The light loses saturation as the form turns.',
      lookFor: 'A soft cyan pool connected to the shoulder, with violet still visible at its inner edge.',
      curves: 'leftLight', color: 'light', diameter: 69, zoneWidth: 111},
    finish: {title: 'Carry pink across the right turn', preset: 'Pink edge and spill',
      copy: 'Sweep pink across the right outer plane. Leave a narrow saturated edge and taper the spill toward the violet in the middle.',
      why: 'The right source describes the opposite turn by lighting a separate plane.',
      lookFor: 'Distinct cyan and pink, connected by a quieter violet center.',
      curves: 'rightLight', color: 'pink', diameter: 49, zoneWidth: 108},
  },
}

const coaching = {
  front: {
    pose: 'Follow the throat into the hollow between the collarbones, then carry the neck into both shoulders.',
    shade: 'Leave room between the two side turns for the broad front of the neck.',
    wash: 'Sweep down and outward from the two sides of the neck.',
    tendon: 'Slope the two inside turns toward the hollow and soften their top ends.',
    hollow: 'Keep the dip centered between the inner bone ends. Feather its lower edge into the chest.',
    finish: 'Break the marks around the center and let the left and right lengths differ slightly.',
  },
  quarter: {
    pose: 'The near shoulder and collarbone have more room as the neck turns. The far side tucks in close to the throat.',
    shade: 'Tuck the far turn into the short side beneath the jaw and widen the shadow on the broad plane.',
    wash: 'The near shoulder has the longer sweep. Stop the far stroke early as it meets the turned cylinder.',
    tendon: 'Follow the longer diagonal across the near side to the offset hollow. Leave the short far-side turn quiet.',
    hollow: 'Place the dip below the end of the near tendon, away from the midpoint of the shoulder span.',
    finish: 'Give the near curve more room to run. Taper the far mark into the turn.',
  },
  side: {
    pose: 'A narrow throat turns into the chest ahead of one dominant shoulder. The far collarbone is largely hidden.',
    shade: 'Follow the jaw down into the throat and let the turning shadow get broader behind the neck.',
    wash: 'Round the visible shoulder cap and soften its fall into the upper chest.',
    tendon: 'Use one long diagonal from behind the jaw toward the shallow dip where neck meets chest.',
    hollow: 'Keep the small pocket near the front of the chest. Fade the shade beside the narrow collarbone span.',
    finish: 'Keep the accent short where the visible collarbone recedes around the shoulder.',
  },
  above: {
    pose: 'From above, the jaw crowds the visible throat. Both upper shoulder planes spread out as the chest recedes.',
    shade: 'Tuck the upper shadow close beneath the jaw to keep the visible neck short.',
    wash: 'Use low, broad arcs over the exposed shoulder tops. Lose the light down the receding chest.',
    tendon: 'Keep both turns short where they converge into the small hollow under the jaw.',
    hollow: 'Keep the dip close to the jaw and draw the lower fade down the receding chest.',
    finish: 'Following the shallow shoulder arcs helps retain the view from above.',
  },
  below: {
    pose: 'The lifted chin opens the front of the neck. The collarbones sit below it, where the shoulders turn into the foreground.',
    shade: 'Keep a clear shadow directly under the lifted jaw. Ease the lower edge slowly along the long neck plane.',
    wash: 'Carry light onto the projecting shoulders and leave room for the tall throat above them.',
    tendon: 'Run the diagonal farther down the visible throat and soften it before the chest.',
    hollow: 'Shade close to the collarbone ends and feather down into the chest nearest the viewer.',
    finish: 'Use short highlights so the long planes beneath the jaw keep their depth.',
  },
}

const modelCoaching = {
  Female: {
    tendon: 'Keep the tendon edges shallow so the front of the throat remains broad and soft.',
    hollow: 'Use a small amount of the accent. The dip is shallow on this model.',
  },
  Male: {
    tendon: 'Widen the glaze beside the firmer tendon and leave the small forward throat plane in the midtone.',
    hollow: 'Set a short firm accent at the inner bone ends and soften it against the wider chest.',
  },
}

const tendon = {
  title: 'Turn the planes along the tendons', preset: 'Soft tendon glaze',
  copy: 'Brush a translucent shade beside the tendon marks. Narrow it toward the collarbones and soften across the outer edge.',
  why: 'The tendon is a change of plane where it stands up from the surrounding neck, with a softer transition into the throat.',
  lookFor: 'A soft diagonal turn that narrows into the hollow.',
  avoid: 'If the tendon reads as a line laid on top, feather across its outer edge with your midtone.',
  curves: 'tendons', color: 'shadow', diameter: 37, zoneWidth: 66,
}

const hollow = {
  title: 'Set the hollow and bone undersides', preset: 'Tapered hollow shade',
  copy: 'Place a small accent at the hollow above the sternum. Pull a softer taper along the shadow directly beneath the collarbone.',
  why: 'The space between the raised bone ends recedes, and the bone rolls into a softer shadow underneath.',
  lookFor: 'A deeper overlap at the inner ends and a softer fade beneath the bones.',
  avoid: 'If the hollow looks incised, sweep over its lower edge with a little of your base color.',
  curves: 'hollow', color: 'accent', diameter: 27, zoneWidth: 55,
}

function neckPass(key, suffix, operation, guides, tips, complete) {
  const {curves, diameter, ...instructions} = operation
  const marks = guides[curves]
  return {
    ...instructions, id: `${key}-${suffix}`, tool: 'soft', diameter,
    size: diameter >= 80 ? 'large' : diameter >= 49 ? 'medium' : 'small',
    feather: diameter >= 60 ? 13 : 8,
    copy: `${instructions.copy} ${tips}`,
    mark: marks.join(' '), zone: marks.join(' '), partial: marks.length > 1 ? marks[0] : undefined,
    halfway: marks.length > 1
      ? 'Place the first mark and soften its edge before moving to the next one.'
      : 'Start in the middle of the marked area. Taper pressure as you finish the turn.',
    finishedWhen: complete,
  }
}

function study(gender, view, form, lightKey, illumination) {
  const key = `neck-${gender.toLowerCase()}-${view}-${lightKey}`
  const {label: lighting, intro, shade, wash, finish, ...palette} = illumination
  const pose = coaching[view]
  const model = modelCoaching[gender]
  const {outline, turn, shoulders, tendons, hollow: pocket, ridges, edges, landmarks} = form
  const guides = {
    turn, shoulders, tendons, hollow: pocket, ridges, edges,
    rightTurn: [turn[0], turn.at(-1)], leftShoulder: [shoulders[0]], leftRidge: [ridges[0]],
    leftLight: [edges[0], shoulders[0]], rightLight: [edges.at(-1), shoulders.at(-1)],
  }
  const paths = Object.fromEntries(Object.entries(guides).map(([name, marks]) => [name, marks.map(onCanvas)]))
  const tendonTip = ({
    'side-light': 'Keep the shaded side in the wine family and soften the tendon where it disappears into that shadow.',
    'rim-light': 'Stay within plum values through the throat so the later rim carries the contrast.',
    neon: 'Keep this turn in violet where the two colored lights will meet.',
  })[lightKey] ?? model.tendon
  const stages = [
    neckPass(key, 'neck-turn', shade, paths, pose.shade, 'The neck turns under the jaw with its main shadow connected.'),
    neckPass(key, 'shoulder-plane', wash, paths, pose.wash, 'The neck and chest join through the shoulder slopes.'),
    neckPass(key, 'tendon-plane', tendon, paths, `${pose.tendon} ${tendonTip}`, 'The tendon turns describe the pose and soften into the throat.'),
    {...neckPass(key, 'collarbone-hollow', hollow, paths, `${pose.hollow} ${model.hollow}`,
      'The inner ends separate, and their underside shadows fade into the chest.'), compare: true},
    neckPass(key, 'light-accent', finish, paths, pose.finish, 'The brightest accents land on the planes that face the source.'),
  ]
  if (lightKey === 'neon') {
    stages.at(-1).extraActions = [{
      title: 'Refresh a short cyan edge', preset: 'Cyan rim touch', color: 'light', tool: 'soft', size: 'small', diameter: 23,
      mark: paths.edges[0],
      copy: 'Touch cyan along the strongest stretch of the left silhouette. Let it fade into the broader pool of cyan.',
    }]
  }
  return {
    ...palette, key, subject: 'Neck', view: viewNames[view], gender, lighting,
    title: `Neck · ${gender} · ${viewNames[view]}`,
    intro: `${pose.pose} ${intro}`,
    outline: onCanvas(outline),
    lines: [...tendons, ...pocket.slice(0, 1), ...ridges].map(onCanvas),
    landmarks: landmarks.map(([name, labelX, labelY, targetX, targetY]) =>
      [name, ...position(labelX, labelY), ...position(targetX, targetY)]),
    stages,
  }
}

function checkpoint(spec, key, blockMark, partial) {
  return {
    ...spec, key, reference: spec.key,
    title: `Neck checkpoint · ${spec.gender}`, unit: 'Upper body', checkpoint: true,
    intro: 'Paint the neck and shoulders on one canvas. Build the silhouette, then carry daylight through the turns beneath the jaw and around the collarbones.',
    stages: [{
      id: `${key}-block`, title: 'Block the neck and both shoulders', block: true,
      zone: spec.outline, partial, mark: blockMark,
      preset: 'Peach block-in', tool: 'pen', size: 'large', diameter: 100, color: 'base',
      copy: 'Fill the neck with peach and sweep down and outward across both shoulders. Continue through the upper chest and use a smaller brush where the outline tightens.',
      why: 'A continuous base lets the neck, shoulders and chest read as one mass before the separate planes are rendered.',
      lookFor: 'Continuous peach around the places where neck meets shoulder and chest.',
      avoid: 'Paint across the collarbone guides so the chest stays connected under the shallow ridges.',
      halfway: 'The neck is blocked in. Carry the same peach out onto both shoulders and through the chest.',
      finishedWhen: 'Peach fills the outline from the neck to both shoulders and the chest.',
    }, ...spec.stages.map((stage, index) => ({...stage, id: `${key}-${index + 1}`}))],
  }
}

// Measurements are in the atlas cell's 313 × 251 coordinate space. The
// exported references remove a two-pixel gutter and retain the drawing's aspect.
const position = (x, y) => [77 + (x - 2) * 2.6, (y - 2) * (640 / 246)]
const onCanvas = source => source.replace(/(\d+) (\d+)/g, (_, x, y) => position(+x, +y).join(' '))

const female = {
  front: {
    outline: 'M94 25 Q157 7 227 25 C216 65 216 84 224 103 Q241 130 303 152 Q287 187 240 204 Q158 232 73 205 Q24 188 9 154 C58 134 92 117 99 94 Q106 67 94 25Z',
    turn: ['M108 50 Q152 102 208 49', 'M128 89 Q142 118 153 143', 'M207 74 Q202 115 181 150'],
    shoulders: ['M103 98 Q87 126 41 146', 'M218 99 Q239 127 276 143'],
    tendons: ['M105 64 Q119 136 150 172', 'M212 62 Q199 129 166 175'],
    hollow: ['M151 176 Q159 184 169 176', 'M56 165 Q99 170 137 187', 'M179 187 Q220 170 263 166'],
    ridges: ['M30 153 Q64 160 107 164 Q130 164 146 180', 'M173 180 Q188 162 210 163 Q242 161 281 153'],
    edges: ['M98 47 Q116 110 36 143', 'M224 47 Q205 109 282 143'],
    landmarks: [['Jaw shadow', 31, 61, 155, 88], ['Neck tendon', 284, 119, 194, 119], ['Sternal hollow', 126, 220, 160, 181]],
  },
  quarter: {
    outline: 'M83 22 Q146 4 220 14 C213 60 224 95 246 115 Q268 134 306 151 Q288 187 235 205 Q149 234 64 207 Q23 188 13 171 C36 144 94 132 108 103 Q116 90 106 64 Q94 58 83 22Z',
    turn: ['M107 65 Q149 57 206 25', 'M116 77 Q134 106 141 135', 'M203 60 Q191 101 165 148'],
    shoulders: ['M112 101 Q91 130 44 149', 'M222 89 Q243 124 275 139'],
    tendons: ['M109 76 Q125 124 132 175', 'M195 53 Q178 111 151 178'],
    hollow: ['M134 179 Q142 188 154 179', 'M52 166 Q93 171 123 191', 'M166 192 Q218 176 268 171'],
    ridges: ['M30 151 Q61 161 100 166 Q119 167 132 182', 'M158 182 Q174 163 195 163 Q230 162 280 153'],
    edges: ['M108 73 Q129 120 34 151', 'M218 33 Q214 106 287 142'],
    landmarks: [['Short far slope', 31, 104, 79, 132], ['Near tendon', 284, 89, 187, 95], ['Offset hollow', 107, 222, 145, 182]],
  },
  side: {
    outline: 'M77 33 Q151 2 226 3 C215 45 245 114 282 175 Q298 193 293 210 Q230 237 142 235 Q102 234 65 224 Q89 196 96 184 Q105 168 127 160 C154 144 150 119 135 81 Q127 58 110 58 C85 60 70 59 77 33Z',
    turn: ['M91 54 Q142 55 191 20', 'M143 94 Q154 117 149 138', 'M230 59 Q240 108 264 145'],
    shoulders: ['M142 143 Q124 165 107 174', 'M173 174 Q219 153 266 166'],
    tendons: ['M184 38 Q179 86 152 153 Q145 167 126 180'],
    hollow: ['M111 178 Q115 184 125 182', 'M129 195 Q173 182 236 178'],
    ridges: ['M102 178 Q111 167 116 172', 'M124 187 Q148 174 186 171 Q214 163 252 165'],
    edges: ['M78 46 Q73 58 104 58 Q128 53 137 89 Q158 140 132 158', 'M225 25 Q225 80 264 147 Q278 172 289 186'],
    landmarks: [['Throat turn', 44, 112, 145, 118], ['Near tendon', 287, 106, 170, 106], ['Visible collarbone', 150, 224, 187, 173]],
  },
  above: {
    outline: 'M91 18 Q156 3 229 18 Q218 46 224 58 Q240 74 305 94 Q294 127 250 148 Q212 175 157 191 Q102 177 60 153 Q22 129 8 95 C51 75 90 68 96 50 Q97 39 91 18Z',
    turn: ['M103 52 Q162 117 215 52', 'M116 81 Q138 110 149 136', 'M207 74 Q192 112 170 139'],
    shoulders: ['M97 56 Q79 77 37 91', 'M221 54 Q239 75 276 88'],
    tendons: ['M98 54 Q120 115 150 151', 'M222 49 Q201 110 166 153'],
    hollow: ['M151 153 Q160 163 168 154', 'M51 129 Q98 144 138 159', 'M179 160 Q226 141 267 121'],
    ridges: ['M23 108 Q59 127 103 136 Q126 139 147 155', 'M173 154 Q192 138 215 136 Q256 128 289 108'],
    edges: ['M96 36 Q102 67 32 87', 'M225 33 Q217 65 282 87'],
    landmarks: [['Exposed shoulder', 31, 54, 60, 86], ['Short throat', 276, 117, 170, 111], ['Sternal hollow', 117, 196, 158, 155]],
  },
  below: {
    outline: 'M87 18 Q159 2 232 17 C236 39 229 52 222 65 C219 88 221 116 231 135 Q249 157 304 175 Q287 203 237 218 Q161 241 75 220 Q29 204 12 177 C50 164 77 151 88 134 Q103 108 100 65 Q83 49 87 18Z',
    turn: ['M97 54 Q156 6 220 58', 'M113 89 Q126 116 134 142', 'M215 73 Q205 118 177 168'],
    shoulders: ['M100 108 Q92 151 40 167', 'M223 111 Q238 152 277 168'],
    tendons: ['M101 67 Q124 133 152 176', 'M221 65 Q203 131 168 181'],
    hollow: ['M151 180 Q161 190 172 181', 'M56 175 Q105 174 140 188', 'M182 190 Q227 178 261 177'],
    ridges: ['M29 173 Q66 160 104 165 Q130 167 145 185', 'M178 184 Q193 169 213 167 Q246 163 281 171'],
    edges: ['M91 40 Q102 57 101 74 Q100 144 42 165', 'M229 40 Q217 63 220 88 Q218 144 278 165'],
    landmarks: [['Lifted jaw', 40, 61, 96, 51], ['Long throat plane', 283, 111, 173, 115], ['Sternal hollow', 105, 226, 160, 185]],
  },
}

const male = {
  front: {
    outline: 'M94 27 Q154 5 225 23 C215 57 215 83 228 101 Q256 123 305 146 Q287 178 237 203 Q163 230 78 205 Q27 188 8 145 C45 124 93 101 97 82 Q101 62 94 27Z',
    turn: ['M102 47 Q157 90 216 45', 'M119 92 Q138 110 151 145', 'M209 68 Q202 115 181 153'],
    shoulders: ['M102 93 Q82 117 37 138', 'M221 90 Q245 117 283 135'],
    tendons: ['M102 51 Q123 111 152 174', 'M214 52 Q192 118 165 176'],
    hollow: ['M151 178 Q160 187 169 177', 'M50 162 Q96 173 140 191', 'M179 190 Q220 174 267 163'],
    ridges: ['M25 149 Q69 163 114 164 Q136 164 151 180', 'M171 180 Q185 164 207 162 Q252 158 287 149'],
    edges: ['M98 46 Q106 82 91 97 Q61 121 29 135', 'M221 44 Q209 84 233 105 Q252 122 289 138'],
    landmarks: [['Jaw shadow', 39, 61, 138, 68], ['Throat plane', 274, 102, 160, 100], ['Sternal hollow', 100, 225, 161, 183]],
  },
  quarter: {
    outline: 'M80 20 Q145 1 221 8 C213 38 215 62 233 78 Q257 101 306 132 Q294 169 236 202 Q157 236 77 211 Q27 190 13 152 C48 132 101 108 107 85 Q110 73 104 57 Q88 57 80 20Z',
    turn: ['M105 57 Q159 53 204 24', 'M112 69 Q125 94 135 128', 'M207 53 Q197 96 172 140'],
    shoulders: ['M109 95 Q86 122 36 144', 'M221 75 Q242 105 280 129'],
    tendons: ['M108 62 Q124 111 132 167', 'M200 32 Q181 106 145 179'],
    hollow: ['M132 176 Q141 187 152 178', 'M49 161 Q92 171 123 188', 'M169 185 Q216 169 272 157'],
    ridges: ['M30 147 Q63 156 104 161 Q123 164 132 178', 'M154 179 Q172 163 192 162 Q237 159 292 142'],
    edges: ['M105 59 Q117 88 95 105 Q71 126 25 143', 'M218 26 Q209 68 237 88 Q259 107 291 129'],
    landmarks: [['Near jaw', 26, 72, 103, 57], ['Firm neck tendon', 282, 99, 174, 110], ['Offset hollow', 95, 229, 143, 182]],
  },
  side: {
    outline: 'M71 27 Q142 3 226 2 C217 46 245 93 270 126 Q299 165 305 189 Q291 222 234 230 Q153 244 62 228 Q86 202 94 187 Q98 169 111 164 Q135 155 135 136 C137 108 129 95 121 88 Q117 85 120 77 C124 58 110 54 94 55 Q65 59 71 27Z',
    turn: ['M78 52 Q120 54 177 26', 'M124 88 Q137 111 140 134', 'M228 58 Q246 105 264 127'],
    shoulders: ['M132 141 Q123 162 105 176', 'M208 155 Q245 143 278 156'],
    tendons: ['M198 29 Q185 83 155 137 Q142 161 126 176'],
    hollow: ['M107 177 Q113 186 124 181', 'M129 195 Q174 180 244 170'],
    ridges: ['M97 183 Q101 170 113 168', 'M122 184 Q150 176 183 172 Q213 160 259 160'],
    edges: ['M73 44 Q72 59 105 56 Q122 55 121 82 Q136 99 135 133 Q137 151 120 161', 'M226 21 Q225 62 253 102 Q275 134 296 169'],
    landmarks: [['Throat step', 32, 82, 122, 87], ['Near tendon', 283, 98, 172, 106], ['Visible collarbone', 142, 224, 186, 173]],
  },
  above: {
    outline: 'M90 16 Q156 2 230 15 Q217 42 228 45 Q255 68 306 91 Q289 124 243 150 Q199 174 159 185 Q110 176 65 149 Q22 128 8 90 C41 70 80 54 94 39 Q97 29 90 16Z',
    turn: ['M108 57 Q159 120 212 59', 'M120 86 Q141 114 151 134', 'M205 78 Q190 113 169 137'],
    shoulders: ['M94 49 Q77 71 31 90', 'M226 47 Q247 64 281 84'],
    tendons: ['M99 45 Q123 108 152 152', 'M222 42 Q199 105 168 152'],
    hollow: ['M151 154 Q158 165 170 153', 'M44 127 Q93 146 136 159', 'M182 159 Q225 145 270 121'],
    ridges: ['M24 108 Q68 130 112 139 Q134 142 150 156', 'M170 157 Q189 141 212 138 Q252 128 287 107'],
    edges: ['M94 28 Q100 54 32 81', 'M226 26 Q216 50 286 84'],
    landmarks: [['Exposed shoulder', 32, 55, 64, 78], ['Short neck plane', 280, 112, 159, 103], ['Sternal hollow', 107, 212, 159, 159]],
  },
  below: {
    outline: 'M87 16 Q158 2 234 15 C239 37 234 49 225 64 Q220 101 236 118 Q256 139 304 166 Q289 199 237 217 Q163 241 75 221 Q24 202 10 166 Q62 136 80 120 Q99 104 97 63 Q83 49 87 16Z',
    turn: ['M96 54 Q157 4 223 54', 'M118 88 Q133 117 148 151', 'M212 70 Q202 106 175 159'],
    shoulders: ['M99 98 Q90 133 37 159', 'M226 98 Q241 136 282 157'],
    tendons: ['M99 70 Q120 122 152 179', 'M222 65 Q198 126 168 181'],
    hollow: ['M152 181 Q161 192 171 181', 'M48 174 Q100 176 140 192', 'M181 193 Q223 177 273 173'],
    ridges: ['M27 166 Q65 164 108 167 Q131 171 149 188', 'M174 186 Q191 171 211 167 Q249 164 285 163'],
    edges: ['M90 38 Q88 48 98 63 Q103 110 77 127 Q58 143 28 159', 'M231 39 Q231 54 223 67 Q219 108 242 128 Q262 145 290 159'],
    landmarks: [['Lifted jaw', 40, 64, 99, 53], ['Forward throat plane', 277, 86, 159, 69], ['Sternal hollow', 100, 227, 161, 184]],
  },
}

const variants = [['Female', female], ['Male', male]].flatMap(([gender, forms]) =>
  Object.entries(forms).flatMap(([view, form]) => Object.entries(lights)
    .filter(([light]) => !(gender === 'Female' && view === 'front' && light === 'daylight'))
    .map(([light, illumination]) => study(gender, view, form, light, illumination))))

const maleDaylight = variants.find(({key}) => key === 'neck-male-front-daylight')

export const neckStudies = [
  ...variants,
  checkpoint(legacyNeck, 'neck-checkpoint',
    'M474 96L474 477 M98 352Q337 280 475 369 Q620 279 840 351 M179 423Q471 517 781 425',
    'M286 54H673V240H286Z'),
  checkpoint(maleDaylight, 'neck-male-checkpoint',
    onCanvas('M158 34L158 196 M34 143Q88 119 154 145 Q210 116 279 141 M54 170Q157 213 258 169'),
    onCanvas('M89 25 L229 25 L229 98 L89 98Z')),
]
