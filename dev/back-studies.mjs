import {limbs} from './limbs.mjs'

const original = limbs.find(({key}) => key === 'upper-back')
const legacyPresets = [
  ['Blade shadow glaze', 86, 'M268 365H455V552H268Z'],
  ['Broad shoulder light', 94, 'M142 49H487V310H142Z'],
  ['Soft spine shade', 42, 'M452 265H525V481H452Z'],
  ['Arm overlap accent', 30, 'M181 351H323V635H181Z'],
  ['Warm ridge light', 32, 'M133 153H433V311H133Z'],
]

export const legacyUpperBack = {
  ...original,
  subject: 'Upper back',
  gender: 'Female',
  view: 'Back',
  lighting: 'Daylight',
  stages: original.stages.map((stage, index) => {
    const [preset, diameter, partial] = legacyPresets[index]
    return {...stage, preset, diameter, partial}
  }),
}

const [blades, neck, spine, folds, ridges] = legacyUpperBack.stages
const checkpointKey = 'upper-back-checkpoint'
const checkpoint = {
  ...legacyUpperBack,
  key: checkpointKey,
  reference: original.key,
  title: 'Upper back checkpoint',
  unit: 'Upper body',
  checkpoint: true,
  intro: 'Paint the back from its outline in one canvas. Build the shoulder span first, then carry the same daylight through the neck, blade planes and arm overlaps.',
  stages: [
    {
      id: 'block', title: 'Block the shoulder span', block: true,
      zone: original.outline, partial: 'M114 39H846V384H114Z',
      mark: 'M475 110L481 228 M259 281Q481 235 694 293 M375 351Q484 331 598 352',
      note: 'Connect the torso and upper arms in one base',
      preset: 'Peach block-in', tool: 'pen', size: 'large', diameter: 100, color: 'base',
      copy: 'Fill the neck and sweep outward across both shoulders in peach. Continue below the shoulder blades and into the arms, using a smaller size near the outline.',
      why: 'A connected base establishes the shoulder span before you divide the mass with value.',
      lookFor: 'Continuous peach from the nape to the broadest point of each shoulder.',
      avoid: 'Leaving a white seam between the trunk and the arms. Paint across the creases while blocking in.',
      halfway: 'The neck and shoulder span are filled. Carry the same peach through the lower silhouette.',
      finishedWhen: 'The silhouette is filled and the outline still reads.',
    },
    {...neck, title: 'Carry daylight out from the nape',
      copy: 'Sweep cream diagonally from the nape toward the left shoulder, then put a thinner glaze on the right slope. Leave a broad peach bridge between the light and the future blade shadows.'},
    {...blades, title: 'Set the two turning blade planes',
      copy: 'Glaze both blade shadows directly into your shoulder block-in. Keep the stronger turn on the right and brush a little leftover base across each lower transition.'},
    {...spine, title: 'Tie the back together at the spine',
      copy: 'Run a broken rose glaze down the space you left between the blade shadows. Lighten pressure near both ends so the groove joins your earlier paint.'},
    {...folds, title: 'Separate the arms at their overlaps',
      copy: 'Use the contact preset where each arm begins to turn in front of the back. Check that your new marks are stronger than the blade shadows and soften them down each arm.'},
    {...ridges, title: 'Balance the last ridge lights',
      copy: 'Compare the light on your existing shoulder slopes. Add just a few cream touches where they turn toward the daylight and taper the weaker echo on the right.'},
  ].map(stage => ({...stage, id: `${checkpointKey}-${stage.id}`})),
}

// Coordinates are measured in each atlas cell. The WebP crops trim two source
// pixels at the top and left before scaling by 2.5 and adding the matte.
const position = (x, y) => [87 + 2.5 * x, 7 + 2.5 * y]
const onCanvas = source => source.replace(/(\d+) (\d+)/g, (_, x, y) => position(+x, +y).join(' '))

const female = {
  back: {
    outline: 'M134 19 Q161 16 187 19 C184 44 190 56 204 64 Q224 76 251 80 C276 86 291 110 285 146 Q279 181 268 234 Q160 247 49 234 L37 182 C23 139 25 104 45 90 Q55 82 75 78 Q109 72 125 56 Q136 42 134 19Z',
    blades: ['M104 182 Q126 177 139 138', 'M181 137 Q190 183 212 181 Q229 182 248 154'],
    shoulders: ['M137 49 Q121 78 80 87 Q57 91 45 107', 'M191 52 Q208 77 249 85'],
    spine: ['M157 114 Q159 140 158 163', 'M158 163 Q159 193 159 223'],
    overlap: ['M59 144 Q77 165 87 213', 'M259 143 Q242 168 232 213'],
    edge: ['M134 33 Q132 61 102 73 Q86 80 65 83 Q39 89 33 113', 'M187 34 Q189 60 214 72 Q230 80 250 83 Q271 88 280 111'],
    landmarks: [['Nape', 102, 34, 137, 51], ['Blade plane', 294, 101, 214, 167], ['Spine groove', 63, 225, 158, 211]],
    body: 'Keep the shoulder span broad and the space between the blades open.',
    grouping: 'The two blade turns sit on either side of an almost vertical groove.',
    center: 'Let the shallow groove grow just below the blade level and fade into the lower crop.',
    contact: 'Set each arm back into its crease. The right crease angles inward more quickly near the bottom.',
    plane: 'Carry the nape diagonally into the broad shoulder tops.',
    compression: 'The left and right shapes can echo each other with small differences in length.',
  },
  quarter: {
    outline: 'M134 15 Q160 12 188 17 C183 45 187 54 211 61 Q233 63 251 74 Q276 86 277 124 Q277 145 265 178 Q253 214 253 234 Q153 250 77 235 Q72 203 60 174 C44 138 45 112 60 95 Q70 83 92 73 Q132 54 134 15Z',
    blades: ['M68 126 Q72 153 88 170', 'M145 125 Q142 156 164 177 Q184 175 208 158'],
    shoulders: ['M134 48 Q119 79 78 98 Q62 108 60 124', 'M155 93 Q185 75 222 73'],
    spine: ['M134 82 Q122 112 124 152', 'M124 151 Q125 189 138 226'],
    overlap: ['M62 151 Q77 179 101 222', 'M214 143 Q198 172 197 222'],
    edge: ['M135 32 Q129 63 99 77 Q55 92 51 118', 'M186 30 Q180 59 228 65 Q264 68 273 102'],
    landmarks: [['Far shoulder', 50, 55, 71, 103], ['Near blade', 292, 94, 180, 155], ['Shifted spine', 75, 226, 134, 209]],
    body: 'The screen-right shoulder and blade take up more room as the back turns.',
    grouping: 'Give the near blade a wide curved turn and tuck the far blade into a narrow wedge.',
    center: 'Follow the groove left of center. Let it drift right as it descends.',
    contact: 'The near arm falls beside a steep right crease. Let the far arm overlap narrow the left side.',
    plane: 'Follow the nape into the narrow far shoulder and let the near blade ridge run longer.',
    compression: 'The far shoulder has the shorter light even when its edge is bright.',
  },
  side: {
    outline: 'M141 14 Q166 10 192 14 C195 60 221 69 231 108 C241 145 225 178 213 210 Q207 227 205 235 Q153 243 105 234 Q103 198 97 157 Q83 123 94 96 Q102 75 129 64 Q155 56 141 14Z',
    blades: ['M199 110 Q215 134 197 161', 'M197 160 Q184 182 171 187'],
    shoulders: ['M150 49 Q143 65 114 77 Q98 87 98 102', 'M110 83 Q147 64 174 81'],
    spine: ['M201 81 Q219 109 219 132', 'M218 133 Q214 165 201 190'],
    overlap: ['M159 129 Q170 154 166 178', 'M166 177 Q164 204 157 225'],
    edge: ['M145 28 Q156 59 124 68 Q97 78 92 105', 'M194 32 Q199 59 218 84 Q232 111 230 134'],
    landmarks: [['Near shoulder cap', 45, 104, 108, 99], ['Blade turn', 278, 117, 205, 127], ['Arm overlap', 70, 207, 163, 188]],
    body: 'One shoulder dominates the profile. The upper back turns behind it on the right.',
    grouping: 'Curve the blade turn behind the shoulder cap so it reads as one narrow plane in profile.',
    center: 'Let a soft value change describe the far spine-side turn close to the right outline.',
    contact: 'Place the arm crease inside the profile and lose its lower end into the arm.',
    plane: 'Curve the light over the near cap. Keep the thin plane on the right distinct.',
    compression: 'A very thin far light is enough to describe the edge of the back.',
  },
  above: {
    outline: 'M126 18 Q159 13 192 18 C190 44 194 54 214 63 Q224 68 242 64 C270 64 291 79 296 103 C304 137 282 158 267 187 Q256 212 252 230 Q159 248 63 229 Q52 197 39 174 C22 150 14 124 21 99 Q29 72 58 66 Q73 63 96 66 C119 59 129 52 126 18Z',
    blades: ['M65 127 Q99 137 109 170 Q117 183 132 153', 'M181 151 Q192 180 211 168 Q234 145 250 135'],
    shoulders: ['M127 47 Q112 69 80 74 Q53 75 33 97', 'M193 50 Q206 72 245 73 Q272 79 284 100'],
    spine: ['M156 105 Q158 123 158 151', 'M158 151 Q158 189 157 219'],
    overlap: ['M60 150 Q79 169 92 205', 'M264 146 Q244 166 224 209'],
    edge: ['M128 33 Q129 63 91 70 Q54 60 28 96', 'M192 31 Q192 61 228 69 Q268 57 288 94'],
    landmarks: [['Shoulder top', 57, 43, 68, 74], ['Blade turn', 289, 131, 210, 165], ['Short rib plane', 77, 227, 148, 211]],
    body: 'The shoulder tops are exposed and the torso shortens as it recedes beneath them.',
    grouping: 'Blend the blade shadows upward toward the flattened shoulder tops and stop early below them.',
    center: 'Keep the center groove short. The visible back runs out quickly below the blades.',
    contact: 'Curve both arm shadows inward so the rib plane narrows away beneath the shoulder span.',
    plane: 'Let both shoulder tops open into wide, shallow light shapes from the high view.',
    compression: 'Carry the highlight across the broad top arc, letting it disappear down the sides.',
  },
  below: {
    outline: 'M131 17 Q157 12 185 16 C182 40 188 45 211 53 Q233 59 252 63 Q286 73 293 108 Q298 130 285 164 Q278 201 279 232 Q159 245 38 232 Q38 191 26 164 C14 117 19 85 44 70 Q59 62 79 58 Q120 50 128 38 Q133 28 131 17Z',
    blades: ['M64 113 Q83 139 104 134 Q126 130 137 109', 'M178 104 Q190 137 212 138 Q236 132 255 117'],
    shoulders: ['M129 37 Q120 54 80 63 Q42 71 28 103', 'M185 38 Q201 57 244 65 Q273 73 284 99'],
    spine: ['M160 90 Q161 120 160 151', 'M160 151 Q160 197 159 222'],
    overlap: ['M53 111 Q75 147 84 208', 'M263 116 Q244 146 230 207'],
    edge: ['M132 25 Q133 46 104 53 Q71 58 54 65 Q33 73 25 101', 'M184 25 Q182 46 215 55 Q254 59 273 77 Q288 90 291 110'],
    landmarks: [['Short nape slope', 77, 34, 131, 43], ['Blade underside', 288, 101, 212, 130], ['Near arm crease', 57, 218, 82, 192]],
    body: 'The arm folds extend toward the viewer and the nape-to-shoulder slopes look shorter.',
    grouping: 'Give the blade undersides enough width to read above the long arm overlaps.',
    center: 'Let the groove travel down between the two large lower planes and fade in the low crop.',
    contact: 'Start the arm creases high and taper them down. Their length helps sell the low view.',
    plane: 'Use shorter lights above the blade troughs and leave room for the broad lower planes.',
    compression: 'Place the edge light near the upper contour and let it break before the hanging arms.',
  },
}

const male = {
  back: {
    outline: 'M128 18 Q158 15 184 18 C181 44 185 56 205 66 Q230 77 252 81 C286 90 304 125 292 170 Q298 202 297 236 L235 238 L234 207 L228 239 Q156 248 85 239 L78 207 L74 238 L19 236 Q16 194 24 168 C13 132 23 101 45 89 Q59 82 78 79 Q113 65 124 54 Q132 39 128 18Z',
    blades: ['M61 133 Q83 159 99 170 Q118 169 131 136', 'M183 136 Q196 170 212 172 Q235 157 253 138'],
    shoulders: ['M130 47 Q116 74 77 87 Q48 96 35 115', 'M187 49 Q203 74 245 86 Q271 94 283 114'],
    spine: ['M157 112 Q157 136 157 164', 'M157 164 L157 220'],
    overlap: ['M52 143 Q67 168 78 217', 'M259 142 Q244 164 237 218'],
    edge: ['M130 33 Q132 57 104 69 Q77 80 58 83 Q31 93 23 120', 'M184 33 Q185 56 212 69 Q230 79 251 84 Q280 91 292 121'],
    landmarks: [['Trapezius slope', 68, 38, 120, 62], ['Blade ridge', 278, 110, 209, 115], ['Spine groove', 95, 233, 156, 206]],
    body: 'The deltoids sit outside a wide trapezius and the blade ridges form two separate wedges.',
    grouping: 'Use a turning wedge beneath each blade ridge and keep the trapezius connected across the upper back.',
    center: 'Follow the narrow groove between two long muscle masses. Quiet the groove close to the nape.',
    contact: 'Set the darkest underarm accents where each upper arm peels away from the torso.',
    plane: 'Sweep down the trapezius, then open the light over each rounded deltoid cap.',
    compression: 'The caps are wide but the strongest edge light should still be selective.',
  },
  quarter: {
    outline: 'M119 10 Q150 7 182 10 C176 45 179 45 202 56 L227 63 C271 67 295 110 280 155 L273 172 Q277 195 274 232 Q150 246 54 233 Q39 195 39 161 C29 142 26 116 38 98 Q50 80 72 72 Q120 49 119 10Z',
    blades: ['M48 128 Q55 150 76 171', 'M117 125 Q121 162 144 177 Q173 163 190 144'],
    shoulders: ['M119 51 Q103 77 64 94 Q51 101 44 119', 'M131 110 Q166 82 218 81 Q241 81 254 91'],
    spine: ['M115 70 Q104 99 100 132', 'M100 132 Q98 174 112 224'],
    overlap: ['M40 149 Q51 177 78 224', 'M199 137 Q183 166 188 218'],
    edge: ['M119 25 Q117 54 93 64 Q79 74 60 82 Q39 93 34 117', 'M179 25 Q175 45 202 56 Q228 62 246 68 Q277 83 283 113'],
    landmarks: [['Far shoulder', 48, 53, 58, 96], ['Near blade ridge', 293, 85, 176, 99], ['Shifted spine', 66, 234, 103, 193]],
    body: 'The near deltoid and blade open into a wide screen-right mass. The far blade is compressed.',
    grouping: 'Turn the wide blade below its long ridge and squeeze the smaller wedge into the space left of the groove.',
    center: 'Place the groove well to the left of the image midpoint. Bow it gently right near its lower end.',
    contact: 'Keep the near overlap tight beside the round deltoid and let the far overlap tuck behind the torso.',
    plane: 'Follow the shallow diagonal of the near blade ridge into the shoulder cap.',
    compression: 'Let the arc curve around the near cap and keep the far bright wedge compact.',
  },
  side: {
    outline: 'M130 11 Q160 8 194 12 Q197 40 211 61 Q244 102 244 131 Q244 147 234 170 Q226 204 221 235 Q157 245 90 234 Q88 203 90 165 C75 138 77 112 88 92 Q101 73 120 66 Q152 54 130 11Z',
    blades: ['M173 93 Q204 101 218 123', 'M219 124 Q219 151 198 169'],
    shoulders: ['M147 54 Q128 70 105 79 Q90 90 86 108', 'M108 79 Q137 67 164 76 Q187 81 203 90'],
    spine: ['M209 63 Q227 90 233 115', 'M233 115 Q236 141 227 161'],
    overlap: ['M167 135 Q176 151 174 183', 'M174 182 Q172 205 165 228'],
    edge: ['M134 27 Q150 56 120 68 Q87 79 82 112', 'M195 26 Q202 57 218 75 Q239 104 241 130'],
    landmarks: [['Deltoid cap', 54, 107, 114, 99], ['Blade ridge', 279, 98, 198, 104], ['Arm seam', 70, 216, 173, 181]],
    body: 'The near deltoid fills the left of the profile. The blade and ribs wrap behind it toward the right.',
    grouping: 'Anchor the blade shadow to the screen-right edge of the shoulder cap and curve it toward the arm.',
    center: 'Suggest the spine-side turn close to the right contour, leaving the upper arm mass broad.',
    contact: 'Place the crease where the upper arm overlaps the back. Taper its curvature as it descends.',
    plane: 'Round the deltoid with a cap of light and carry less of that light onto the narrow ridge behind it.',
    compression: 'The opposite edge has room for only a narrow band beside the spine-side turn.',
  },
  above: {
    outline: 'M121 17 Q156 13 192 18 C190 47 196 55 215 65 Q228 67 242 65 C273 64 295 82 298 108 Q303 132 288 153 Q284 176 269 204 Q264 220 258 232 Q158 247 60 233 Q43 200 28 158 Q8 130 16 101 Q24 73 59 66 Q78 64 96 67 C120 58 126 45 121 17Z',
    blades: ['M50 122 Q69 134 101 145 Q116 147 131 170', 'M177 170 Q200 161 213 142 Q230 137 259 118'],
    shoulders: ['M124 46 Q112 73 76 80 Q46 81 29 98', 'M193 49 Q211 72 242 75 Q265 79 280 94'],
    spine: ['M158 110 L157 147', 'M157 147 Q158 187 156 219'],
    overlap: ['M47 142 Q66 172 86 217', 'M270 143 Q245 176 225 216'],
    edge: ['M123 31 Q126 58 93 68 Q64 62 43 71 Q24 80 18 103', 'M193 31 Q190 58 222 69 Q269 55 288 88'],
    landmarks: [['Exposed shoulder top', 56, 42, 63, 77], ['Blade ridge', 284, 127, 223, 132], ['Short rib plane', 94, 227, 158, 206]],
    body: 'The shoulder tops open almost as one shelf and the torso narrows quickly past the blades.',
    grouping: 'Lay each wedge across a wide shoulder span. Bring its lower turn in before the short rib plane.',
    center: 'Keep the groove short beneath the blade ridges to preserve the high view.',
    contact: 'Curve the arm overlaps inward steeply. Their convergence helps the torso recede.',
    plane: 'Use shallow arcs across the exposed shoulder tops, then soften toward each blade ridge.',
    compression: 'Let the caps carry the widest light and lose it down the narrowing sides.',
  },
  below: {
    outline: 'M129 16 Q157 13 185 16 C182 39 192 45 214 54 Q232 60 253 64 C289 75 305 103 300 133 L298 157 Q306 190 303 232 L245 239 L242 190 L232 236 Q157 247 79 235 L73 190 L66 238 L13 233 Q9 198 16 156 C8 122 15 96 39 77 Q54 66 75 62 Q105 55 122 43 Q133 32 129 16Z',
    blades: ['M56 105 Q77 123 99 124 Q118 121 130 99', 'M182 97 Q196 124 214 125 Q241 123 260 109'],
    shoulders: ['M129 39 Q111 58 76 65 Q43 75 25 97', 'M185 39 Q205 56 244 66 Q275 72 288 95'],
    spine: ['M156 94 L156 152', 'M156 152 Q157 186 156 224'],
    overlap: ['M47 115 Q68 147 73 212', 'M266 114 Q247 145 239 214'],
    edge: ['M130 29 Q129 47 102 54 Q74 61 54 69 Q25 78 17 105', 'M184 30 Q185 48 214 55 Q246 60 269 72 Q296 89 299 114'],
    landmarks: [['Short trapezius slope', 80, 32, 129, 42], ['Blade underside', 286, 99, 213, 123], ['Projected arm fold', 46, 223, 71, 189]],
    body: 'The upper arms project below the high blade wedges and the short trapezius slopes.',
    grouping: 'Give volume to the undersides of the blade wedges above the long arm overlaps.',
    center: 'Keep the long center groove soft through the foreground trunk and break it near the nape.',
    contact: 'Let the long folds near the arms carry the sharpest contrasts at the top and soften down the arms.',
    plane: 'Keep the lights high and shallow. Use the generous lower shapes to describe the low viewpoint.',
    compression: 'Turn the light over the short upper peaks and keep the longer arms in the quieter value family.',
  },
}

const upperLeft = (label, color) => [{
  label, color, x: 50, y: 83,
  paths: ['M65 106L198 154', 'M62 143L179 186'],
}]
const fromRight = (label, color) => ({
  label, color, x: 910, y: 83, align: 'end',
  paths: ['M898 107L771 157', 'M899 142L789 190'],
})

const lights = {
  daylight: {
    label: 'Daylight', background: '#fbe7d9',
    base: '#f3baa2', shadow: '#d08e88', light: '#ffdec4', accent: '#a7615a',
    colorLabels: {base: 'Peach base', shadow: 'Warm rose turn', light: 'Daylight cream', accent: 'Warm overlap'},
    lightSources: upperLeft('Broad daylight', '#545059'),
    intro: 'Use gentle warm lights and connected rose shadows in diffuse daylight.',
    shadow: ['Glaze the broad blade shadows', 'Soft rose glaze',
      'Sweep warm rose under each blade and feather it into the peach between the blades.',
      'A broad source leaves a wide transition near the edge of each form.',
      'The lit blade planes stay open above the shadows.', 'blades'],
    plane: ['Open the shoulder planes', 'Daylight shoulder wash',
      'Lay cream across the left-facing slopes. Ease pressure as you carry it to the right.',
      'The broad source lifts the nape and shoulder planes together.',
      'Broad cream fades into peach across each shoulder.', 'shoulders', 'light'],
    finish: ['Place a short ridge light', 'Daylight ridge touch',
      'Skim a few cream marks just inside the ridge. Let the light break where the surface turns away.',
      'A few selected touches reveal the highest planes in daylight.',
      'Most of the shoulder keeps its softer light.', 'edge', 'light'],
  },
  'side-light': {
    label: 'Side light', background: '#b3757e',
    base: '#d79783', shadow: '#905365', light: '#ffe0bd', accent: '#672f43',
    baseWash: ['#e7ac91', '#d79783', '#ab6d74'],
    colorLabels: {base: 'Warm skin base', shadow: 'Wine shadow', light: 'Warm side light', accent: 'Deep wine overlap'},
    lightSources: upperLeft('Strong side light', '#fff4de'),
    intro: 'Group the lit left planes against a unified wine-colored shadow on the right.',
    shadow: ['Group the side-light shadow', 'Wine shadow mass',
      'Glaze wine over the rightward blade turn. Widen this connected patch where the form faces away from the light.',
      'A strong source from the left separates the right side into one shadow family.',
      'The shadow side stays connected where the blade meets the arm.', 'rightBlade'],
    plane: ['Carry the left light over the shoulder', 'Broad warm side light',
      'Put pale warm light on the left-facing shoulder. Let the inner edge turn softly down into the blade, then keep the right-hand light quiet.',
      'The side light strikes the shoulder first and drops in value around its curved face.',
      'The left plane stays clearly brighter than the right.', 'shoulders', 'light'],
    finish: ['Trim the strongest edge on the left', 'Left ridge highlight',
      'Place a short touch of cream above the brightest shoulder plane and taper toward the nape.',
      'The source grazes the upward turns that face left.',
      'The small highlight reinforces the same light family as the shoulder.', 'leftEdge', 'light'],
  },
  'rim-light': {
    label: 'Rim light', background: '#2e1718',
    base: '#592c30', shadow: '#3d2025', light: '#ffc463', accent: '#2c161f',
    baseWash: ['#613337', '#592c30', '#46242a'],
    colorLabels: {base: 'Warm dark midtone', shadow: 'Garnet shade', light: 'Gold rim', accent: 'Deep overlap'},
    swatches: [{id: 'bounce', color: '#96574a', label: 'Muted copper bounce'}],
    lightSources: [
      ...upperLeft('Warm light from behind', '#ffd189'),
      fromRight('Far rim', '#ffc873'),
    ],
    intro: 'Build a dark interior and reserve gold for the silhouette facing the backlight.',
    shadow: ['Keep the central back in shadow', 'Garnet body glaze',
      'Lower the blade turns with garnet. Keep the surrounding skin in the same dark range before adding reflected warmth.',
      'The strongest source comes from behind. Light reaches the silhouette before it reaches the interior.',
      'You can find the blades within a compressed group of dark values.', 'blades'],
    plane: ['Turn muted copper in from the rim', 'Copper bounce wash',
      'Glaze a little muted copper just inside the shoulder slopes. Pull the warmth into the shadows and let it die close to the center.',
      'A narrow soft transition connects the strong rim to the shadowed body.',
      'The shoulder slopes are readable below where the gold rim will sit.', 'shoulders', 'bounce'],
    finish: ['Lay the broken gold rim', 'Gold silhouette light',
      'Run gold along the upper silhouette on each side. Press lightly at first, swell over the exposed shoulder and lift before the arm folds.',
      'Backlight grazes the skin at the outermost turns. It thins as the surface turns out of the beam.',
      'The central back stays dark beneath a pair of narrow, broken lights.', 'edge', 'light'],
  },
  neon: {
    label: 'Neon', background: '#151441',
    base: '#57467e', shadow: '#382b63', light: '#75d8f7', accent: '#27214d',
    baseWash: ['#485982', '#57467e', '#644372'],
    colorLabels: {base: 'Violet base', shadow: 'Indigo turn', light: 'Cyan light', accent: 'Deep violet overlap'},
    swatches: [{id: 'pink', color: '#fd75b9', label: 'Pink light'}],
    lightSources: [...upperLeft('Cyan from left', '#80edff'), fromRight('Pink from right', '#ffa3e4')],
    intro: 'Keep cyan on the left, pink on the right and a violet bridge between their pools of light.',
    shadow: ['Set the violet shadow family', 'Indigo form glaze',
      'Lay blue-violet below the blade turns and let it merge into the violet base. Leave a quieter middle between the future lights.',
      'The forms still turn in value under two saturated sources.',
      'The shadow reads as one violet family, with clear space for both colored lights.', 'blades'],
    plane: ['Wrap cyan onto the left plane', 'Cyan shoulder wash',
      'Glaze cyan from the left shoulder toward the nape. Feather it into blue-violet before you reach the center.',
      'The left source lights the facing plane and loses saturation as it turns away.',
      'The left shoulder is cool and the center keeps enough violet for a transition.', 'leftShoulder', 'light'],
    finish: ['Set pink against the cyan', 'Pink shoulder light',
      'Sweep pink in from the right-hand edge and fade it into violet across the shoulder. Keep the strongest pink close to that outer contour.',
      'Two distinct color families describe opposite turning planes while violet joins them.',
      'The pink and cyan edges are distinct and the middle still reads as part of one torso.', 'rightLight', 'pink'],
  },
}

const viewNames = {back: 'Back', quarter: '¾ back', side: 'Side', above: 'Above', below: 'Below'}

function strokePass(id, [title, preset, copy, why, lookFor], curves, coaching, brush) {
  const documentPaths = curves.map(onCanvas)
  const {zoneWidth, feather, ...action} = brush
  return {
    ...action, id, title, preset, why, lookFor, zoneWidth, feather,
    copy: `${copy} ${coaching}`,
    mark: documentPaths.join(' '),
    zone: documentPaths.join(' '),
    partial: documentPaths.length > 1 ? documentPaths[0] : undefined,
    halfway: documentPaths.length > 1 ? 'Begin with the first marked curve and check how it meets the surrounding paint.'
      : 'Lay the first half of the stroke, then taper pressure as you finish the turn.',
  }
}

function study(gender, view, form, lightKey, illumination) {
  const key = `upper-back-${gender.toLowerCase()}-${view}-${lightKey}`
  const {label: lighting, intro, shadow, plane, finish, ...palette} = illumination
  const curves = {
    ...form,
    rightBlade: view === 'side' ? form.blades : [form.blades[1]],
    leftShoulder: [form.shoulders[0]],
    leftEdge: [form.edge[0]],
    rightLight: [form.edge[1], form.shoulders[1]],
  }
  const brush = (color, diameter, zoneWidth, feather) =>
    ({tool: 'soft', size: diameter > 75 ? 'large' : diameter > 40 ? 'medium' : 'small', color, diameter, zoneWidth, feather})
  const stages = [
    {...strokePass('blade-turn', shadow, curves[shadow[5]], form.grouping, brush('shadow', 86, 131, 16)),
      note: 'Start with the turning blade planes',
      finishedWhen: 'The turning planes are readable with room left for the light pass.',
      avoid: 'If a dark outline starts to form, pull the midtone across its lower edge to widen the transition.'},
    {...strokePass('shoulder-plane', plane, curves[plane[5]], form.plane,
      brush(plane[6], 90, 114, 14)),
      note: 'Follow the shoulder slope and cap',
      finishedWhen: 'The nape and shoulders feel connected through a continuous change in value.'},
    {...strokePass('center-turn', [
      'Suggest the spine-side turn', 'Quiet center glaze',
      'Touch the shade just inside the spine-side turn and brush outward with light pressure.',
      'The shallow turn connects the larger masses around the spine.',
      'The center reads as a soft change in plane.',
    ], form.spine, form.center, brush('shadow', 39, 69, 13)),
      note: 'Use a soft edge through the center',
      finishedWhen: 'You can follow the torso through the center without stopping at a sharp line.',
      avoid: 'If a straight seam divides the torso, soften across it and lose one end into the midtone.'},
    {...strokePass('arm-contact', [
      'Deepen the arm overlaps', 'Tapered overlap shade',
      'Set a narrow accent where the upper arm crosses in front of the back. Lift gradually as you leave the contact.',
      'A short, deep value locates the overlap and separates it from the wider blade shadow.',
      'The arm folds are narrower and deeper than their surrounding turns.',
    ], form.overlap, form.contact, brush('accent', 31, 53, 7)),
      note: 'Deepen the narrow overlap', compare: true,
      finishedWhen: 'The arms project clearly from the turning body mass.'},
    {...strokePass('light-accents', finish, curves[finish[5]], form.compression,
      lightKey === 'neon' ? brush(finish[6], 55, 128, 13)
        : lightKey === 'rim-light' ? brush(finish[6], 22, 52, 6) : brush(finish[6], 29, 62, 8)),
      note: 'Break the strongest lights around the form',
      finishedWhen: 'The strongest lights sit on the highest visible turns and support the pose.',
      halfway: 'Keep the first light narrow at the contour, then judge how much of it to carry around the turn.'},
  ].map(stage => ({...stage, id: `${key}-${stage.id}`}))

  if (lightKey === 'neon') {
    stages.at(-1).extraActions = [{
      title: 'Restore the cyan edge', preset: 'Cyan rim touch', color: 'light', tool: 'soft', size: 'small', diameter: 23,
      mark: onCanvas(form.edge[0]),
      copy: 'Touch cyan back onto the brightest sections of the left contour. Let the rest of the cyan pool keep its softer inner edge.',
    }]
  }

  return {
    ...palette, key, subject: 'Upper back', view: viewNames[view], gender, lighting,
    title: `Upper back · ${gender} · ${viewNames[view]}`,
    intro: `${form.body} ${intro}`,
    outline: onCanvas(form.outline),
    lines: [...form.blades, ...form.spine, ...form.overlap].map(onCanvas),
    landmarks: form.landmarks.map(([label, x, y, tx, ty]) => [label, ...position(x, y), ...position(tx, ty)]),
    stages,
  }
}

const variants = [['Female', female], ['Male', male]].flatMap(([gender, forms]) =>
  Object.entries(forms).flatMap(([view, form]) => Object.entries(lights)
    .filter(([light]) => !(gender === 'Female' && view === 'back' && light === 'daylight'))
    .map(([light, illumination]) => study(gender, view, form, light, illumination))))

const maleCheckpointKey = 'upper-back-male-checkpoint'
const maleDaylight = variants.find(({key}) => key === 'upper-back-male-back-daylight')
const maleCheckpoint = {
  ...maleDaylight,
  key: maleCheckpointKey,
  reference: maleDaylight.key,
  title: 'Upper back checkpoint · Male',
  unit: 'Upper body',
  checkpoint: true,
  intro: 'Paint the broad back and upper arms in one canvas. Establish their connected silhouette, then carry daylight through the trapezius, blade wedges and deltoids.',
  stages: [
    {
      ...checkpoint.stages[0], id: `${maleCheckpointKey}-block`,
      zone: maleDaylight.outline,
      mark: onCanvas('M158 44 L158 213 M53 118 Q156 84 263 117 M55 162 L51 208 M259 165 L265 210'),
      copy: 'Lay peach across the trapezius and both shoulder caps. Continue into the upper arms, keeping each arm attached to the back at its high overlap.',
      lookFor: 'A broad, connected silhouette with both deltoid caps filled.',
      halfway: 'The trapezius and shoulder caps are blocked. Carry the peach through the lower back and arms.',
    },
    ...[1, 0, 2, 3, 4].map(index => ({
      ...maleDaylight.stages[index],
      id: maleDaylight.stages[index].id.replace(maleDaylight.key, maleCheckpointKey),
    })),
  ],
}

export const backStudies = [...variants, checkpoint, maleCheckpoint]
