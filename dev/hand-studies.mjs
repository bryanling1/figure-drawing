const views = {
  palm: {
    label: 'Palm',
    intro: 'Find the heel at the wrist, the thumb mound and the pads below the fingers. Keep the larger shapes connected across the palm.',
    mass: ['Round the heel and thumb mound', 'Curve the shade around the thumb mound and let it dissolve into the heel.'],
    fingers: ['Join the finger pads to the palm', 'Glaze over the pads at the bases of the fingers. Let the fingers narrow as they leave the palm.'],
    joint: ['Taper the palm crease', 'Touch the deepest shade where the thumb mound folds into the palm and lift as the crease opens.'],
  },
  back: {
    label: 'Back',
    intro: 'Follow the shallow ridge from wrist to knuckles. See how the finger lengths and angles fan away from the back of the hand.',
    mass: ['Turn the back of the hand', 'Glaze the side plane between the wrist and large knuckles. Keep the wrist broad before the fingers divide.'],
    fingers: ['Carry the ridge into the knuckles', 'Brush along the low ridges toward the knuckles and lift where the first joints turn.'],
    joint: ['Shape the finger junctions', 'Keep the small accents between neighboring knuckles short. Let each fade into the broader plane.'],
  },
  relaxed: {
    label: 'Relaxed',
    intro: 'Follow the fingers from the wrist plane through their loose bends. Compare which fingertip projects and which one sits farther back.',
    mass: ['Turn the wrist into the hand', 'Glaze the broad side of the hand and keep a gradual change between the wrist and knuckles.'],
    fingers: ['Separate the relaxed bends', 'Follow the uneven bends of the fingers. Soften the stroke as each finger turns under.'],
    joint: ['Set the overlap nearest the thumb', 'Put a short contact accent where a finger slips behind the thumb or adjacent finger. Lift before the edges run together.'],
  },
  fist: {
    label: 'Fist',
    intro: 'See the knuckle row as one mass. Let the thumb wrap visibly over it and keep a clear change of direction at the wrist.',
    mass: ['Round the thumb and heel', 'Lay shade below the thumb mound and carry it around the small turn into the heel.'],
    fingers: ['Step the curled fingers', 'Brush over the rounded finger segments with short strokes and leave the folds between them readable.'],
    joint: ['Set the overlap under the thumb', 'Deepen the small contact under the thumb and taper the shadows between the curled fingers.'],
  },
  pointing: {
    label: 'Pointing',
    intro: 'Contrast the long index finger with the compact fold of the other fingers. Follow the thumb where it crosses in front.',
    mass: ['Turn the thumb mound into the wrist', 'Glaze the rounded thumb mound and carry a narrower turn into the wrist.'],
    fingers: ['Connect the index finger to the knuckle', 'Pull a thin midtone along the projecting index and soften the stroke into the large hand plane.'],
    joint: ['Set the two main overlaps', 'Deepen the shade beneath the base of the index and where the thumb crosses the tucked fingers.'],
  },
}

const light = (label, color, right = false) => right
  ? {label, color, x: 932, y: 67, align: 'end', paths: ['M914 86L808 124', 'M919 113L813 148']}
  : {label, color, x: 28, y: 67, paths: ['M46 86L152 124', 'M41 113L147 148']}

const lights = {
  daylight: {
    label: 'Daylight', background: '#fee7da', base: '#efb19b', shadow: '#c68b7f', accent: '#a86a5c', light: '#ffe1c9',
    colorLabels: {base: 'Peach midtone', shadow: 'Rose-brown shade', accent: 'Warm contact', light: 'Cream light'},
    lightSources: [light('Broad daylight', '#74464a')],
    intro: 'Use quiet warm transitions and reserve the lightest stroke for a small plane facing the source.',
    finish: ['Place the cream accents', 'Cream plane accent', 'Touch cream onto the highest plane. Soften the accent toward the nearest crease.', 'lit', 'light', 25],
  },
  'side-light': {
    label: 'Side light', background: '#af6d7b', base: '#ce8d78', shadow: '#8d4c57', accent: '#623642', light: '#ffd8b2',
    baseWash: ['#e3a68c', '#ce8d78', '#a66263'],
    colorLabels: {base: 'Warm skin midtone', shadow: 'Wine-brown shade', accent: 'Deep wine contact', light: 'Warm side light'},
    lightSources: [light('Warm side light', '#ffe5c9')],
    intro: 'Connect the upward planes through warm light. The tucked and downward planes stay in shade.',
    finish: ['Find the strongest warm light', 'Side-light accent', 'Touch a small warm accent inside the broad light and lift as the plane turns down.', 'lit', 'light', 27],
  },
  'rim-light': {
    label: 'Rim light', background: '#2b1418', base: '#59303b', shadow: '#40202c', accent: '#361b27', light: '#ffc16d',
    baseWash: ['#6d3839', '#59303b', '#472435'],
    colorLabels: {base: 'Dark copper midtone', shadow: 'Garnet shade', accent: 'Deep garnet contact', light: 'Gold rim'},
    swatches: [{id: 'bounce', color: '#a46151', label: 'Copper bounce'}],
    lightSources: [light('Amber backlight', '#ffd284')],
    intro: 'Leave the planes dark and reserve gold for the contours facing the source.',
    finish: ['Break the gold rim at each turn', 'Thin gold rim', 'Place gold just inside the silhouette. Leave small gaps where a finger turns away or crosses behind another.', 'rim', 'light', 15],
  },
  neon: {
    label: 'Neon', background: '#12103c', base: '#71528d', shadow: '#4b306d', accent: '#3c2555', light: '#78e5ff',
    baseWash: ['#42658d', '#71528d', '#844a86'],
    colorLabels: {base: 'Violet midtone', shadow: 'Indigo shade', accent: 'Deep violet contact', light: 'Cyan light'},
    swatches: [{id: 'pink', color: '#fb74bf', label: 'Pink light'}],
    lightSources: [light('Cyan source', '#9ceaff'), light('Pink source', '#ff9bd4', true)],
    intro: 'Let violet join the cyan fingertips and the pink coming across the wrist.',
    finish: ['Wrap pink inward from the wrist', 'Pink finishing glaze', 'Glaze pink along the wrist and around the near edge of the hand. Leave a violet passage before the cyan begins.', 'pink', 'pink', 41],
  },
}

const female = {
  palm: {
    outline: 'M288 110Q259 116 249 106Q239 91 219 75Q204 62 192 55L167 25Q159 16 155 27Q151 44 163 59L182 79Q191 92 162 94Q148 95 134 93Q90 81 62 76Q39 71 40 84Q42 94 66 97L118 115Q139 127 117 126L50 126Q23 126 20 136Q17 148 47 147L119 150Q140 153 114 159L56 174Q30 180 32 190Q35 200 57 194L126 181Q149 177 143 185Q124 199 98 208Q69 218 73 228Q77 235 95 228L147 207Q158 202 179 202Q208 199 234 189Q251 174 272 177L288 180Z',
    mass: 'M181 89Q175 127 208 140Q225 147 245 140 M170 152Q188 179 188 196',
    fingers: 'M137 111Q145 128 132 145 M136 156Q147 168 147 182 M152 184Q165 190 169 200',
    joint: 'M190 97Q179 117 195 128Q208 139 222 141',
    lit: 'M191 89Q216 89 233 113 M191 182Q208 172 224 164 M145 119Q151 129 151 141',
    rim: 'M172 29Q182 47 200 58Q222 75 239 92 M43 84Q62 77 94 87Q121 95 142 96 M23 135Q51 129 89 130 M38 183Q66 177 100 168',
    pink: 'M274 119Q261 141 270 169Q244 167 227 182',
    landmarks: [['Thumb mound', 236, 45, 210, 110], ['Finger pads', 113, 52, 146, 121], ['Palm heel', 241, 213, 220, 172]],
  },
  back: {
    outline: 'M282 24Q249 35 227 39Q198 40 175 50Q148 61 126 69Q104 84 85 90Q62 98 35 120Q25 128 36 131Q46 134 66 120Q85 111 114 104Q99 117 79 129L31 171Q17 184 28 189Q36 193 53 178L96 144Q106 139 116 131Q105 149 91 158L51 203Q36 219 47 225Q56 231 75 210L108 175Q124 154 145 147Q141 158 118 181L83 223Q73 234 83 239Q92 244 110 227L149 184Q172 162 193 155Q188 172 169 191Q154 214 164 221Q174 227 185 207Q196 200 211 180Q227 169 234 149Q244 127 254 109Q262 93 283 92Z',
    mass: 'M260 89Q236 106 230 132Q225 148 209 158',
    fingers: 'M235 53Q203 65 173 84Q153 96 145 115 M205 61Q177 68 141 88Q131 96 121 105 M219 76Q204 91 174 119',
    joint: 'M123 127Q130 119 139 117 M152 149Q162 137 174 132 M188 159Q199 150 206 145',
    lit: 'M234 49Q202 59 175 71 M161 91Q150 100 143 113 M173 116Q165 125 161 136',
    rim: 'M267 27Q233 40 199 44Q182 49 155 58 M123 73Q104 86 86 92Q57 106 34 125 M110 120Q70 152 27 182',
    pink: 'M265 73Q242 100 235 129Q227 154 201 174',
    landmarks: [['Back plane', 200, 24, 207, 78], ['Knuckles', 77, 114, 146, 111], ['Thumb joint', 220, 205, 199, 172]],
  },
  relaxed: {
    outline: 'M283 56Q256 64 234 60L161 47Q151 43 141 47Q128 55 112 59L83 67Q67 79 54 88L31 114Q23 124 33 126Q46 128 61 111L96 93Q84 107 75 120Q62 138 50 163Q41 174 49 178Q58 182 71 162L92 137L99 129Q99 133 92 147Q82 169 83 195Q82 210 89 209Q102 209 105 169Q106 187 110 191Q119 197 123 179Q124 162 134 151L152 134L166 125Q193 131 210 134Q234 137 250 126Q266 115 283 116Z',
    mass: 'M272 101Q245 103 228 117Q209 128 179 119',
    fingers: 'M129 76Q103 86 77 98L49 114 M135 93Q108 101 89 123L62 163 M149 118Q123 136 114 159',
    joint: 'M129 78Q139 83 143 99 M150 81Q160 89 163 97 M103 126Q118 126 130 122',
    lit: 'M142 60Q115 67 87 76Q65 90 45 113 M177 96Q151 102 118 113',
    rim: 'M282 56Q260 62 235 61L156 46Q146 42 136 50L84 67Q62 82 30 120 M97 94Q69 120 49 173 M101 133Q85 162 87 205',
    pink: 'M277 99Q252 103 231 122Q204 132 181 121',
    landmarks: [['Wrist plane', 267, 31, 250, 83], ['Knuckle bend', 109, 36, 111, 82], ['Thumb overlap', 157, 170, 127, 121]],
  },
  fist: {
    outline: 'M287 89Q252 98 237 90Q216 67 185 42Q179 35 169 35Q154 35 124 31Q110 29 103 41Q98 50 79 64Q68 73 78 79Q69 93 79 108Q67 125 82 143Q80 160 94 175Q93 187 102 200Q112 213 137 211Q164 208 185 202Q215 191 236 178Q255 169 286 171Z',
    mass: 'M143 76Q154 85 160 110Q176 144 211 142 M218 126Q233 144 219 164',
    fingers: 'M81 94Q116 88 149 96 M79 125Q119 115 157 125 M89 154Q124 145 162 154 M105 180Q129 168 155 176',
    joint: 'M88 79Q108 82 121 72Q138 66 151 81 M86 110Q116 107 144 107 M94 147Q119 142 146 140',
    lit: 'M103 65Q121 45 144 52 M83 90Q99 85 118 87 M83 122Q99 116 126 118 M97 151Q114 143 136 147',
    rim: 'M164 37Q146 37 121 33Q110 31 103 43Q96 55 78 70 M77 82Q72 99 82 108Q68 123 81 139 M84 147Q83 163 95 173',
    pink: 'M275 107Q247 104 229 126Q249 150 237 170',
    landmarks: [['Thumb wrap', 67, 48, 120, 63], ['Curled fingers', 43, 143, 103, 142], ['Heel', 245, 206, 198, 174]],
  },
  pointing: {
    outline: 'M288 74Q264 80 245 71Q212 60 173 48Q161 44 143 49Q120 55 103 55Q76 56 37 61Q14 62 15 73Q17 86 48 85L125 84Q136 86 139 90Q123 96 112 111Q99 125 115 137Q111 155 128 160Q131 178 147 181Q150 202 168 199Q179 196 198 188Q231 184 252 167Q268 156 288 158Z',
    mass: 'M192 94Q224 79 248 101Q261 122 243 137Q222 150 193 137',
    fingers: 'M33 72Q78 69 119 68Q135 68 151 72',
    joint: 'M138 91Q149 98 154 104 M131 148Q157 133 169 123Q184 121 195 132 M137 161Q159 163 182 154',
    lit: 'M34 68Q63 64 94 64 M150 127Q170 105 190 101 M185 104Q208 91 228 99',
    rim: 'M18 69Q36 60 71 59L123 55Q148 47 169 49Q201 56 225 65 M136 94Q121 102 112 116',
    pink: 'M276 89Q254 82 235 90Q258 106 255 129Q245 151 214 154',
    landmarks: [['Index knuckle', 135, 22, 139, 67], ['Thumb crossing', 87, 163, 153, 125], ['Folded fingers', 178, 219, 160, 173]],
  },
}

const male = {
  palm: {
    outline: 'M298 96Q277 107 267 98Q253 78 237 64Q224 49 212 45Q202 28 184 25Q167 16 157 13Q146 14 150 31Q157 50 176 57L194 78Q178 89 147 87Q111 79 74 74Q44 68 42 82Q41 95 73 98L126 112Q145 121 124 122L53 121Q24 120 19 131Q14 146 40 148L123 151Q137 154 114 159L59 171Q33 175 34 187Q34 201 60 197L127 185Q141 183 146 189L122 202Q88 212 80 223Q72 238 92 237Q122 235 153 218Q176 206 193 208Q228 210 253 194Q275 183 298 181Z',
    mass: 'M193 82Q171 113 194 132Q217 152 251 139 M172 154Q194 177 193 201',
    fingers: 'M138 111Q149 131 139 151 M141 163Q152 178 159 192 M161 185Q175 193 178 205',
    joint: 'M192 79Q184 97 183 113Q189 131 208 135',
    lit: 'M202 78Q232 74 247 109 M195 181Q216 164 238 164 M154 110Q163 126 162 142',
    rim: 'M154 21Q177 32 192 36Q207 52 225 57Q249 77 262 96 M46 83Q62 74 84 80L136 90 M22 132Q47 124 87 125 M39 181Q64 176 107 167',
    pink: 'M282 112Q270 142 278 177Q247 178 233 193',
    landmarks: [['Thumb mound', 234, 36, 216, 107], ['Finger pads', 111, 49, 148, 119], ['Palm heel', 255, 224, 230, 172]],
  },
  back: {
    outline: 'M293 11Q270 12 246 20Q226 29 201 31Q169 40 145 46Q130 52 117 61L85 69Q75 72 61 87L36 109Q28 118 36 122Q46 129 62 111Q81 97 103 92Q91 103 74 113L30 153Q20 161 26 169Q36 179 56 160L100 126Q109 119 123 116Q115 128 105 131L38 194Q26 207 35 215Q43 223 61 207L105 167Q126 147 145 139Q139 151 126 162L79 215Q67 229 75 235Q87 244 109 220L156 172Q178 153 200 147Q201 159 184 174Q164 198 171 216Q177 229 187 211Q200 193 216 191Q220 174 237 161Q251 139 259 112Q265 87 294 78Z',
    mass: 'M265 68Q250 81 247 110Q240 135 216 154',
    fingers: 'M236 46Q210 54 180 79Q156 91 143 111 M211 40Q173 55 142 69Q130 78 115 96 M235 58Q207 81 181 107',
    joint: 'M113 115Q126 109 138 105 M149 135Q160 122 173 118 M198 153Q210 147 218 139',
    lit: 'M236 37Q196 46 164 64 M157 83Q148 92 140 102 M185 107Q171 116 170 127',
    rim: 'M282 13Q260 18 237 26Q208 34 176 40 M138 49Q119 60 87 70Q63 85 36 113 M112 109Q79 132 30 163',
    pink: 'M282 60Q254 80 247 109Q232 147 212 163',
    landmarks: [['Back plane', 201, 21, 209, 67], ['Knuckles', 71, 118, 142, 101], ['Thumb joint', 243, 194, 202, 165]],
  },
  relaxed: {
    fullCell: true,
    outline: 'M677 77Q623 88 592 97Q569 101 540 96Q466 87 399 66Q386 61 366 76Q350 87 322 93L256 109Q240 113 222 132L175 169Q161 178 145 201L122 228Q112 241 128 249Q149 258 174 237L206 208Q235 196 263 176Q284 175 299 177Q278 187 251 198Q226 209 216 225L179 288Q173 299 169 328L157 365Q152 380 169 381Q192 380 208 347L222 314Q239 293 257 270L269 260Q253 291 244 318Q229 350 235 380L235 427Q235 449 249 450Q269 448 278 417Q283 398 283 376L295 342Q293 370 298 390Q300 409 311 410Q330 410 336 377L339 348L353 315L385 282Q406 271 435 253Q455 252 480 261Q550 277 602 246Q640 226 679 227Z',
    mass: 'M609 184Q569 207 532 218Q489 235 440 233Q409 233 382 243',
    fingers: 'M346 133Q303 150 254 158Q234 174 200 192L147 233 M313 191Q263 210 242 237L195 311L173 363 M299 286Q273 333 262 366L254 426',
    joint: 'M382 128Q398 154 413 179 M355 157Q377 176 403 182 M267 259Q303 283 351 268',
    lit: 'M353 95Q321 105 265 123Q244 133 207 164L149 226 M230 226L190 302 M439 178Q405 193 366 205L303 232',
    rim: 'M642 85Q588 106 554 98Q477 87 406 69Q385 59 365 77Q348 88 323 94L254 110Q233 120 217 135L174 170L123 232 M266 179Q229 206 215 228L175 302L161 364 M263 270Q240 318 235 362L237 434',
    pink: 'M638 218Q608 229 575 245Q535 262 489 252L441 244 M598 100Q550 103 500 91Q451 84 409 72',
    landmarks: [['Wrist plane', 642, 52, 586, 141], ['Knuckle bend', 200, 87, 267, 135], ['Thumb overlap', 394, 345, 334, 246]],
  },
  fist: {
    outline: 'M298 69Q269 89 244 77Q222 57 201 32Q190 19 174 24Q157 27 138 27Q123 28 113 39Q90 43 80 48Q65 59 73 82Q69 92 62 101Q57 111 65 122Q74 131 68 146Q66 155 77 165Q86 173 85 187Q82 195 104 208Q118 219 135 213Q167 219 200 205Q216 200 226 191Q257 181 297 178Z',
    mass: 'M158 81Q164 121 183 133Q210 145 234 127 M238 125Q249 145 227 172',
    fingers: 'M73 67Q90 59 111 61 M67 108Q98 101 131 113 M76 145Q109 136 143 146 M93 177Q120 167 153 177',
    joint: 'M106 95Q136 106 153 84 M72 130Q100 139 135 132 M84 165Q112 177 146 163',
    lit: 'M117 76Q133 47 158 43 M69 103Q82 101 105 108 M78 143Q93 139 117 144 M98 176Q116 170 134 174',
    rim: 'M193 28Q181 22 163 27L137 28Q121 28 113 40Q86 44 76 56 M73 84Q63 97 62 108Q61 119 68 126 M70 139Q64 155 80 167',
    pink: 'M279 86Q253 90 241 112Q253 137 239 160Q233 175 219 183',
    landmarks: [['Thumb wrap', 67, 40, 129, 66], ['Curled fingers', 43, 133, 100, 144], ['Heel', 249, 216, 202, 174]],
  },
  pointing: {
    outline: 'M301 77Q273 90 254 80Q232 63 212 56Q187 48 174 43Q158 41 140 47Q119 52 99 47Q87 45 74 50L44 53Q20 54 22 69Q23 82 56 81Q73 77 123 82Q136 81 128 86L117 100Q101 117 113 130L119 136Q106 159 129 170Q126 192 145 198Q154 199 171 202Q198 209 226 199Q243 192 253 188Q270 182 299 185Z',
    mass: 'M188 90Q220 72 244 99Q263 127 249 145Q228 165 206 151',
    fingers: 'M39 66Q56 61 79 62Q102 66 131 63Q148 65 154 71',
    joint: 'M129 86Q142 92 147 100 M125 144Q148 140 164 122Q175 118 185 126 M132 169Q164 173 185 154',
    lit: 'M38 59Q57 57 81 57 M149 127Q159 112 180 102 M186 98Q209 85 228 97',
    rim: 'M24 64Q42 54 75 54Q90 45 108 51Q126 52 148 47Q166 43 179 46Q207 53 228 64 M122 96Q109 113 111 125',
    pink: 'M284 92Q259 89 246 95Q266 124 255 144Q245 166 220 174',
    landmarks: [['Index knuckle', 133, 22, 144, 62], ['Thumb crossing', 88, 160, 151, 122], ['Folded fingers', 174, 224, 163, 176]],
  },
}

const point = (x, y) => [Math.round(480 + (x - 156.5) * 2.2), Math.round(320 + (y - 125.5) * 2.2)]
const path = (data, project = point) =>
  data.replace(/(\d+) (\d+)/g, (_, x, y) => project(Number(x), Number(y)).join(' '))

function study(gender, view, form, lightKey, setup) {
  const key = `hand-${gender.toLowerCase()}-${view}-${lightKey}`
  const {label: lighting, intro, finish, ...palette} = setup
  const coaching = views[view]
  const project = form.fullCell ? (x, y) =>
    [Math.round((x - 2) * 960 / 764), Math.round((y - 2) * 640 / 508)] : point
  const guide = route => path(form[route], project)
  const stroke = (id, title, preset, copy, route, color, diameter, why, lookFor) => ({
    id: `${key}-${id}`, title, preset, copy, why, lookFor, color, diameter,
    tool: 'soft', size: diameter >= 60 ? 'large' : diameter >= 32 ? 'medium' : 'small',
    mark: guide(route), zone: guide(route), zoneWidth: Math.round(diameter * 1.55),
    feather: Math.round(diameter / 5),
    halfway: 'Lay the first shape and soften the transition before continuing to the rest of the passage.',
    finishedWhen: lookFor,
  })
  return {
    ...palette, key, unit: 'Upper body', subject: 'Hands', gender, view: coaching.label, lighting,
    title: `Hands · ${gender} · ${coaching.label}`, intro: `${coaching.intro} ${intro}`,
    outline: guide('outline'), lines: ['mass', 'fingers', 'joint'].map(guide),
    landmarks: form.landmarks.map(([label, x, y, tx, ty]) => [label, ...project(x, y), ...project(tx, ty)]),
    stages: [
      stroke('mass', coaching.mass[0], 'Form shadow glaze', coaching.mass[1], 'mass', 'shadow', 62,
        'The value change connects the smaller forms to the main mass of the hand.', 'A connected hand mass with a readable turn into shadow.'),
      stroke('fingers', coaching.fingers[0], 'Finger midtone glaze', coaching.fingers[1], 'fingers', 'base', 38,
        'The changes in angle and width carry the gesture from the hand into the fingers.', 'Finger planes that connect to the hand and keep their own angles.'),
      stroke('joint', coaching.joint[0], 'Short contact glaze', coaching.joint[1], 'joint', 'accent', 19,
        'The small darks explain where one plane presses against or hides another.', 'Short accents that soften back into the surrounding planes.'),
      stroke('light', 'Connect the small raised planes', 'Broad light glaze',
        lightKey === 'rim-light' ? 'Glaze weak copper inside the raised planes. Leave room for the brighter rim.'
          : lightKey === 'neon' ? 'Pull cyan into the raised planes from the left. Fade into violet before the pink edge.'
            : 'Brush light over the raised planes and soften the edges where each plane turns.',
        'lit', lightKey === 'rim-light' ? 'bounce' : 'light', 39,
        'The shared light direction ties together surfaces that face the same way.', 'A few connected lights that show the hand turning as one form.'),
      stroke('finish', ...finish, 'Keep the strongest light where the form faces or grazes the source.', 'A selective bright accent that follows the contours of this hand.'),
    ],
  }
}

const variants = Object.entries({Female: female, Male: male}).flatMap(([gender, forms]) =>
  Object.keys(views).flatMap(view =>
    Object.entries(lights).map(([lightKey, setup]) => study(gender, view, forms[view], lightKey, setup))))

function checkpoint(source) {
  const key = `hand-${source.gender.toLowerCase()}-checkpoint`
  return {
    ...source, key, reference: source.key, checkpoint: true, title: `Hands checkpoint · ${source.gender}`,
    intro: 'Paint the open palm in daylight on one canvas. Fill the silhouette, round the palm pads, then carry the turns out through the spread fingers.',
    stages: [{
      id: `${key}-block`, title: 'Block the open hand', block: true, preset: 'Peach block-in', tool: 'pen',
      size: 'large', diameter: 94, color: 'base', zone: source.outline, partial: 'M438 0H960V640H438Z',
      mark: path('M276 143Q222 134 159 145 M171 142L46 135 M169 126L59 83 M176 160L44 186 M173 179L88 218 M194 99L164 34'),
      copy: 'Lay a peach base across the palm and thumb. Reduce the brush for the fingers and carry each stroke from the palm toward a tip.',
      why: 'A continuous base joins the fingers and palm before the folds and lights separate their planes.',
      lookFor: 'Peach reaching across the palm and into each finger.',
      halfway: 'The palm is filled. Continue out from the palm into the spread fingers.',
      finishedWhen: 'The full silhouette shares one peach base and the placement guides remain visible.',
    }, ...source.stages.map(stage => ({...stage, id: stage.id.replace(source.key, key)}))],
  }
}

export const handStudies = [...variants, ...variants.filter(({view, lighting}) => view === 'Palm' && lighting === 'Daylight').map(checkpoint)]
