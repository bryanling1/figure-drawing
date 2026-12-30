// Guides use crop-local coordinates, aligned to each padded 960 × 640 reference.
const tiles = {
  'overcast-portrait': [418, 640, 160, '#fddecf', 'Female'],
  'hard-sun-portrait': [418, 640, 160, '#fedbca', 'Female'],
  'dappled-portrait': [418, 640, 160, '#fedaca', 'Female'],
  'underlit-portrait': [349, 766, 97, '#171538', 'Male'],
  'moonlit-portrait': [349, 766, 97, '#171739', 'Male'],
  'dual-neon-portrait': [349, 766, 97, '#161538', 'Male'],
  'daylight-walk': [487, 550, 205, '#fddacc', 'Female'],
  'rim-light-suit': [487, 550, 205, '#673e5f', 'Male'],
  'neon-runner': [487, 550, 205, '#17173d', 'Female'],
}

const swatch = (id, color, label) => ({id, color, label})
const skin = swatch('skin', '#e2a7a1', 'Rose skin')
const brown = swatch('hair', '#56343c', 'Chestnut plum')
const cloth = swatch('cloth', '#554d87', 'Muted blue violet')
const darkHair = swatch('hair', '#242135', 'Midnight violet')
const coolCloth = swatch('cloth', '#7979a8', 'Lavender fabric')
const gold = '#ffc186'
const blue = '#86d6ff'
const pink = '#ff8cce'

function pass(id, title, zone, mark, brush, copy, why, lookFor, avoid, halfway, options = {}) {
  const [color, size, tool = 'soft'] = brush
  return {id, title, zone, mark, color, size, tool, copy, why, lookFor, avoid, halfway, ...options}
}

function blockAction(title, color, size, mark, copy) {
  return {title, color, size, mark, copy, tool: 'soft'}
}

function study(key, title, lighting, intro, colors, form, stages, checkpoint = false) {
  const [height, width, inset, background, gender] = tiles[key]
  const x = value => Math.round(inset + +value * width / 418)
  const y = value => Math.round(+value * 640 / height)
  const path = source => source?.replace(/(-?\d+) (-?\d+)/g, (_, px, py) => `${x(px)} ${y(py)}`)
  const [base, shadow, light, accent, swatches] = colors
  const unit = checkpoint ? 'Full characters' : 'Advanced lighting'
  return {
    key, title, intro, lighting, unit, checkpoint, background, gender, view: form.view ?? 'Three-quarter',
    subject: form.subject ?? 'Portrait', base: base.color, shadow: shadow.color, light: light.color, accent: accent.color,
    colorLabels: {base: base.label, shadow: shadow.label, light: light.label, accent: accent.label},
    swatches, outline: path(form.outline), lines: form.lines.map(path),
    landmarks: form.landmarks.map(([label, sx, sy, tx, ty]) => [label, x(sx), y(sy), x(tx), y(ty)]),
    lightSources: form.lights.map(([label, color, tx, ty, align, ...paths]) =>
      ({label, color, x: x(tx), y: y(ty), align, paths: paths.map(path)})),
    baseShapes: form.shapes?.map(([shape, color]) => ({path: path(shape), color})),
    stages: stages.map(item => ({...item, id: `${key}-${item.id}`,
      zone: path(item.zone), mark: path(item.mark), partial: path(item.partial),
      extraActions: item.extraActions?.map(action => ({...action, mark: path(action.mark)}))})),
  }
}

function bob({face, hair, neck, looks, landmarks, lights, left = 20, right = 416, shades = []}) {
  const shoulders = `M${left} 418 Q${left} 328 88 321 C130 330 164 321 179 292 Q236 313 288 291 C285 324 311 350 360 361 Q407 366 ${right} 418Z`
  return {
    outline: `${hair} ${neck} ${shoulders}`, lines: [face, neck, ...looks],
    landmarks, lights, shapes: [[hair, 'hair'], [face, 'base'], [neck, 'base'], [shoulders, 'cloth'], ...shades],
  }
}

const overcastForm = bob({
  hair: 'M47 236 C46 213 56 210 54 186 Q64 160 65 139 C85 79 142 12 194 9 Q220 6 229 23 C275 11 310 64 336 107 Q374 163 372 190 Q362 209 363 224 Q353 254 334 254 C314 281 275 288 245 270 Q197 286 164 292 C129 293 95 277 68 266 Q49 259 47 236Z',
  face: 'M133 169 C156 137 177 124 180 94 Q185 70 204 65 Q221 68 234 82 C248 103 267 125 287 139 Q309 138 314 165 C314 185 296 202 282 193 Q271 232 227 253 Q205 262 185 249 C155 233 138 214 133 169Z',
  neck: 'M183 240 Q208 264 231 252 Q263 237 278 215 L282 294 Q237 305 179 284 Q190 264 183 240Z',
  looks: ['M139 157 Q158 143 182 153 M218 141 Q238 122 263 130', 'M190 204 Q207 215 234 202', 'M229 24 C189 14 148 72 144 122'],
  landmarks: [['Diffuse cheek', 333, 149, 257, 181], ['Under jaw', 310, 284, 241, 249], ['Hair plane', 61, 55, 143, 67]],
  lights: [['Wide sky', '#f4d7e7', 17, 57, 'start', 'M20 77L90 116', 'M27 110L97 149', 'M40 141L108 181']],
});

const sunForm = bob({
  hair: 'M43 194 C58 142 69 90 113 53 Q156 10 196 10 Q222 8 234 23 C277 16 317 59 341 118 C355 146 363 164 355 169 Q381 207 356 242 Q338 257 317 253 C293 273 253 275 226 263 Q165 290 119 285 C66 289 39 233 43 194Z',
  face: 'M129 182 Q156 164 169 143 C183 112 187 85 209 78 Q225 73 239 97 C254 129 266 139 286 149 Q310 151 309 178 C309 195 293 207 282 199 Q274 237 239 258 Q211 277 190 264 C160 250 138 214 129 182Z',
  neck: 'M180 246 Q204 278 229 269 Q256 254 271 238 L273 290 Q234 300 172 280 Q184 266 180 246Z',
  left: 19, right: 408,
  looks: ['M143 174 Q162 157 188 171 M230 161 Q250 145 275 151', 'M206 230 Q222 238 241 225', 'M234 24 C198 14 147 52 116 112', 'M162 170 Q190 154 209 107'],
  landmarks: [['Shadow edge', 110, 120, 187, 139], ['Nose light', 335, 202, 208, 191], ['Collar shadow', 294, 333, 267, 317]],
  lights: [['High, direct sun', '#ffcd96', 13, 35, 'start', 'M44 42L95 87', 'M70 37L121 82']],
});

const dappleForm = bob({
  hair: 'M48 213 Q45 194 60 181 Q47 171 69 139 C86 89 116 41 156 20 Q214 -6 231 23 C276 10 312 56 336 104 Q364 144 359 168 Q386 206 359 236 Q344 254 326 247 C309 274 272 285 245 274 Q209 290 166 292 C114 288 70 271 48 245Q39 228 48 213Z',
  face: 'M133 156 C155 128 175 102 179 80 Q186 58 208 64 C233 68 239 94 253 112 Q267 131 283 139 Q307 133 315 160 C322 180 305 200 285 194 Q275 225 241 249 Q213 265 188 247 C154 230 141 198 133 156Z',
  neck: 'M175 241 Q207 263 234 253 Q260 234 277 214 L283 292 Q224 307 173 284 Q182 262 175 241Z',
  left: 18,
  looks: ['M138 155 Q159 138 180 151 M216 138 Q241 119 263 126', 'M187 209 Q210 216 233 202', 'M230 24 C196 14 159 35 127 84', 'M252 91 Q266 92 273 107'],
  landmarks: [['Forehead patch', 337, 54, 218, 81], ['Cheek patch', 338, 168, 261, 175], ['Cloth patches', 319, 310, 325, 377]],
  lights: [['Filtered sun', '#ffcf96', 19, 39, 'start', 'M42 48L105 104', 'M70 34L128 85', 'M98 26L153 75']],
});

const peach = swatch('base', '#dda698', 'Warm peach')
const rose = swatch('shadow', '#a86e77', 'Rose shadow')
const cream = swatch('light', '#ffdfbc', 'Peach cream')
const wine = swatch('accent', '#603240', 'Wine brown')
const upperColors = [peach, rose, cream, wine, [brown, cloth, skin]]

const overcast = study('overcast-portrait', 'Overcast portrait', 'Overcast sky',
  'Keep the transitions broad and the contrast gentle under light arriving from a wide sky.', [
    swatch('base', '#cea2ac', 'Cool rose'), swatch('shadow', '#a0788b', 'Dusty mauve'),
    swatch('light', '#efd3d5', 'Cloud light'), swatch('accent', '#553846', 'Plum accent'), [brown, cloth],
  ], overcastForm, [
    pass('values', 'Lay the cool value masses', 'M130 153 C158 143 172 117 180 94 Q190 67 207 65 Q242 72 285 138 Q314 140 315 161 C320 178 299 202 282 194 C270 234 244 247 229 254 L282 294 Q227 306 178 286 L184 245 C155 233 138 214 130 153Z',
      'M196 100 Q169 146 153 177 M253 159 Q250 203 218 235', ['base', 'large'],
      'Lay cool rose over the forehead and both cheeks. Leave the broadest light near the forehead and center of the nearer cheek.',
      'A wide sky fills the smaller turning planes with light from many directions.',
      'Broad middle values connect the forehead, nose and cheek.',
      'Jumping from cream straight to plum. Join the wide areas with cool rose first.',
      'The forehead and far cheek share a base value. Carry that value through the near cheek.'),
    pass('turn', 'Glaze the soft turns', 'M135 166 Q154 155 168 160 C160 196 176 211 194 226 C214 242 243 220 271 198 L285 192 L280 294 Q242 298 180 284 L185 245 Q148 223 135 166Z',
      'M149 181 Q160 223 189 238 M274 228 Q248 255 224 258', ['shadow', 'large'],
      'Glaze dusty mauve close to the far cheek edge and beneath the jaw. Feather the edges outward and keep the nose side very soft.',
      'The farthest turns still receive some sky light.',
      'A narrow soft cheek turn and a broader edge under the jaw.',
      'Drawing a hard dividing line across the cheeks. Feather the value into the base.',
      'The far cheek has a small turn. Glaze the wider area under the jaw.'),
    pass('lights', 'Spread the cloud light', 'M183 85 Q199 58 220 71 C241 85 245 105 262 118 Q264 130 243 137 L218 158 Q221 193 202 207 Q175 204 175 183 Q182 164 174 137Z M221 173 C248 154 279 156 287 179 C283 217 248 243 220 248 Q208 232 221 204Z',
      'M207 85 Q223 98 232 124 M241 182 Q267 179 264 201', ['light', 'large'],
      'Glaze cloud light broadly over the forehead and nearer cheek. Soften the brighter bridge turn with one light pass.',
      'A wide source makes light areas spacious with gradual edges.',
      'The bridge is visible within a broad glow on the front planes.',
      'Adding a tiny white point to the cheek. Make its light broad and low in contrast.',
      'The forehead has a diffuse glow. Spread the same softness through the cheek.'),
    pass('contact', 'Keep only a few firm contacts', 'M133 152 Q160 143 183 151 L185 167 L138 173Z M213 135 Q235 117 264 124 L268 145 L219 150Z M192 195 Q215 205 237 199 L237 219 L194 224Z M283 141 Q306 136 316 163 L312 189 L281 192Z',
      'M140 159 Q160 146 181 154 M219 142 Q241 124 265 130 M192 208 Q212 216 234 203', ['accent', 'small', 'pen'],
      'Use plum for the top lid contacts and small mouth seam. Fade the nearby skin back into broad cool rose.',
      'The darkest contacts are where light is blocked, such as under the upper lids.',
      'Clear eyelids with soft skin transitions around them.',
      'Sharpening the edges of the diffuse lights. Keep the small pen inside each feature.',
      'The eye contacts are placed. Add a shorter mouth seam and a quiet ear accent.'),
  ]);

const directSun = study('hard-sun-portrait', 'Direct sun portrait', 'Hard sunlight',
  'Place the sharp border cast by the fringe and contrast it with broader turns on the same face.', upperColors, sunForm, [
    pass('planes', 'Block the sunlit skin', 'M129 181 C154 167 176 140 186 111 Q193 80 214 78 Q231 78 245 109 C258 133 267 141 286 149 Q306 147 309 170 Q311 196 282 199 Q274 237 239 258 Q211 277 190 264 C160 250 138 214 129 181Z',
      'M232 102 Q250 118 260 142 M234 176 Q253 199 245 231', ['base', 'large'],
      'Lay an even warm peach over the open forehead, nose and nearer cheek. Reserve a continuous lit plane before adding the fringe shadow.',
      'Hard sun separates large lit and shadow families.',
      'The right side of the forehead connects through the nose into the cheek.',
      'Starting with spots of white. Set the large skin value first.',
      'The forehead is lit. Carry the same peach across the nose and cheek.'),
    pass('cast', 'Cut the edge cast by the fringe', 'M129 178 C162 165 175 142 185 106 Q190 89 205 82 Q221 79 226 95 C204 110 211 144 190 170 Q174 194 143 210 L129 195Z M272 155 Q297 145 308 159 L309 178 Q297 206 281 198Z',
      'M210 93 C199 119 201 142 184 167 Q174 186 144 201', ['shadow', 'medium', 'pen'],
      'Paint rose shadow beneath the hanging fringe. Use a firm edge from high on the forehead to the far cheek and soften the shadow inside the shape.',
      'A small, strong source gives the fringe a readable cast edge.',
      'A sharp diagonal transition with one consistent value family inside the shadow.',
      'Blurring the border before the fringe path is clear. Soften within the shadow first.',
      'The forehead shadow reaches the brow. Extend it into the far cheek in one clear cut.', {feather: 3}),
    pass('reflect', 'Light the nose and shoulder planes', 'M206 170 Q224 172 240 182 Q232 194 223 208 Q212 213 197 203 Q190 197 205 183Z M45 325 C72 313 99 323 126 328 Q159 332 183 357 Q140 344 107 344 Q79 332 50 345Z M133 57 Q188 -3 218 14 L229 31 C198 13 161 55 154 78 L115 105Z',
      'M204 195 Q209 180 214 184 L232 190 M48 333 Q102 320 162 347 M131 80 Q166 29 213 18', ['light', 'medium'],
      'Set a compact cream plane on the nose. Add longer warm lights to the hair crown and left shoulder where they face the same sun.',
      'Each form catches the direct light in a different-sized plane.',
      'A small firm nose light beside longer shoulder and crown sweeps.',
      'Shading these highlights like soft light. Keep their sun-facing edges clear.',
      'The nose light is set. Echo the same light on the larger crown and shoulder.'),
    pass('below', 'Finish the connected shadow family', 'M173 249 Q203 275 232 268 Q255 254 271 241 L272 290 Q224 299 169 283Z M158 321 Q223 354 284 323 Q320 343 383 354 L393 374 Q342 365 326 371 Q300 413 257 395 Q211 367 181 350Z',
      'M181 263 Q218 288 266 250 M179 331 Q238 369 289 340 Q321 362 347 359', ['accent', 'large'],
      'Deepen the neck beneath the chin and group the angular shadows under the collar fold. Preserve the separate peach shoulder lights.',
      'Cast shadows under clothing folds show the same clear edges as the one cast by the hair.',
      'A unified neck shadow and a crisp collar turn.',
      'Breaking the shadow into unrelated patches. Link adjacent collar turns first.',
      'The neck belongs to one shadow group. Join the dark masses below the collar.'),
  ]);

const dapple = study('dappled-portrait', 'Dappled light portrait', 'Dappled sunlight',
  'Paint filtered sun as irregular patches that bend with the face and cloth.', upperColors, dappleForm, [
    pass('ambient', 'Establish the ambient portrait', 'M131 155 C155 132 175 99 181 78 Q204 50 228 77 C249 105 255 124 284 139 Q308 132 318 163 Q320 189 285 194 C281 226 262 240 233 254 Q208 265 175 244 Q155 222 131 155Z M172 284 Q214 298 284 291 L302 336 Q250 368 186 343 L141 322Z',
      'M192 94 Q206 146 220 179 Q229 211 219 236 M175 318 Q223 352 269 325', ['base', 'large'],
      'Set warm peach across the face and subdued blue violet on the collar. Hold the lights back while the large forms turn in ambient light.',
      'Leaf shadows sit over a portrait that still has its own form and values.',
      'A readable face and collar even before the sun patches are added.',
      'Painting pale holes into an unmodeled base. Set the broad plane changes first.',
      'The skin turns are in place. Keep the collar and shoulder light quiet.'),
    pass('face-pattern', 'Fit the sun patches to the face', 'M191 78 Q207 59 222 74 L237 96 Q219 96 202 91Z M199 113 Q220 93 218 112 Q210 120 199 113Z M192 156 Q209 146 235 151 Q229 173 215 170Z M247 169 Q269 153 279 174 Q283 185 267 190Z M237 193 Q258 181 262 200 Q255 209 239 205Z M214 227 Q224 208 248 221 Q255 238 234 249 Q214 248 214 227Z',
      'M205 79 Q217 80 225 90 M209 158 Q218 158 229 156 M256 174 Q270 170 273 181 M222 236 Q231 228 240 225', ['light', 'small'],
      'Use peach cream in a few irregular patches across the forehead, cheek and chin. Press and lift along the curve of each plane.',
      'The gaps between leaves make uneven shapes that wrap around facial planes.',
      'Patches differ in width and direction, with warm ambient skin between them.',
      'Spacing the patches like a pattern of dots. Change each shape and leave varied gaps.',
      'The forehead and bridge catch light. Place wider patches on the cheek and chin.', {feather: 4}),
    pass('cloth-pattern', 'Carry the light across cloth and neck', 'M251 281 Q265 252 274 263 Q280 287 272 295Z M60 329 Q80 313 110 329 Q128 344 111 348 Q89 340 60 329Z M131 355 Q151 341 165 360 Q179 371 161 375Z M180 381 Q204 366 220 391 Q222 407 200 400Z M230 318 Q248 304 263 317 Q270 339 254 340Z M279 372 Q301 370 309 385 L300 394 Q283 390 279 372Z M312 361 Q331 360 342 371 L338 383 Q318 380 312 361Z M370 379 Q388 370 390 388 L379 392Z',
      'M262 285 Q269 267 272 267 M138 356 Q154 357 163 368 M189 383 Q203 389 210 394 M318 366 Q330 366 338 373', ['light', 'medium'],
      'Lift the sun patch on the neck with peach cream. Pull warmer, wider patches across the shoulder and follow the collar folds with shorter ones.',
      'A single filtered source can cross skin and cloth while each material retains its own middle value.',
      'Warm light patches over both skin and blue cloth.',
      'Washing every patch to the same cream. Let the blue cloth show through the softer marks.',
      'The neck and left shoulder catch the pattern. Carry smaller shapes over the collar and right side.', {feather: 5}),
    pass('contacts', 'Restore selected ambient accents', 'M136 144 Q157 132 181 149 L183 163 L137 174Z M213 130 Q238 116 268 123 L268 143 L213 154Z M180 202 Q205 195 237 200 L236 218 L185 226Z M288 148 Q305 144 311 165 Q309 185 286 190Z',
      'M139 155 Q159 139 182 151 M217 138 Q240 119 264 127 M187 210 Q212 216 232 203', ['accent', 'small', 'pen'],
      'Connect the upper lash roots and the short mouth seam in wine brown. Let the nearby sun patches keep their soft outer fades.',
      'A few clear feature edges keep the pattern from taking over the expression.',
      'The eyes read through the light pattern and the skin still glows.',
      'Outlining the patches to give the face clarity. Use short feature contacts for that clarity.',
      'The upper eyelids read through the pattern. Taper the mouth seam and ear contact.'),
  ]);

function bust({silhouette, hair, face, neck, shoulders, cues, landmarks, lights}) {
  return {outline: silhouette, lines: cues, landmarks, lights,
    shapes: [[shoulders, 'cloth'], [neck, 'base'], [hair, 'hair'], [face, 'base']]}
}

const nightColors = (base, shadow, light, accent, extra = []) =>
  [base, shadow, light, accent, [darkHair, coolCloth, ...extra]]

const underlitForm = bust({
  silhouette: 'M95 103 Q111 80 110 62 Q121 67 144 38 C161 15 206 -9 232 2 Q253 6 265 28 C287 30 313 55 326 86 Q315 83 319 101 Q329 125 313 143 Q306 162 290 164 Q286 193 277 209 Q271 237 276 254 Q289 263 298 277 Q346 290 396 316 L418 349 L0 349 L0 324 Q21 289 62 282 Q118 269 147 252 Q168 248 168 222 Q169 204 158 192 Q142 183 134 169 Q109 161 104 145 Q119 140 112 114Z',
  hair: 'M95 103 Q111 80 110 62 Q121 67 144 38 C161 15 206 -9 232 2 Q253 6 265 28 C287 30 313 55 326 86 Q315 83 319 101 Q329 125 313 143 Q306 162 290 164 L283 192 L158 202 Q133 181 134 169 Q109 161 104 145 Q119 140 112 114Z',
  face: 'M150 112 C164 97 173 90 190 84 L209 54 Q222 72 228 49 Q243 45 252 57 Q269 79 278 110 Q298 114 304 138 Q311 158 290 169 C281 186 254 187 226 194 Q195 191 175 181 Q161 176 151 169 C136 169 128 145 136 136 Q146 133 150 112Z',
  neck: 'M166 171 Q191 195 224 194 Q264 185 280 173 Q270 216 271 249 Q275 268 298 280 C274 315 170 315 144 256 Q168 249 168 225Z',
  shoulders: 'M0 324 Q21 289 62 282 Q118 269 147 252 C177 281 203 297 232 297 Q270 291 294 270 Q346 290 396 316 L418 349 L0 349Z',
  cues: ['M150 112 C164 97 173 90 190 84 L209 54 Q222 72 228 49 Q243 45 252 57 Q269 79 278 110',
    'M162 102 Q177 83 200 93 M234 91 Q251 80 273 94', 'M206 101 Q205 109 213 117 Q220 123 231 111',
    'M197 143 Q222 132 247 141', 'M151 152 Q167 182 191 184 Q231 191 269 179 Q286 171 292 149',
    'M147 252 C177 281 203 297 232 297 Q270 291 294 270'],
  landmarks: [['Lit jaw edge', 31, 171, 173, 177], ['Upper planes', 360, 120, 252, 101], ['Lit shoulder', 363, 270, 313, 293]],
  lights: [['Warm light below', gold, 29, 289, 'start', 'M65 270L126 220', 'M34 256L119 196'], ['Warm edge', gold, 394, 223, 'end', 'M384 238L289 185']],
});

const moonForm = bust({
  silhouette: 'M94 117 Q109 101 112 90 Q94 88 101 79 Q119 76 125 58 Q113 55 120 47 Q145 32 152 21 C173 5 215 -6 241 3 Q274 5 274 30 C296 30 315 59 317 86 Q332 109 317 122 Q317 148 291 157 Q282 176 266 183 Q252 224 262 239 Q271 248 286 246 C325 264 356 265 394 281 Q414 291 418 303 L418 349 L0 349 L0 344 Q15 307 44 299 Q100 286 139 254 Q155 233 153 188 Q141 181 136 167 Q130 159 121 150 C111 140 106 138 94 117Z',
  hair: 'M94 117 Q109 101 112 90 Q94 88 101 79 Q119 76 125 58 Q113 55 120 47 Q145 32 152 21 C173 5 215 -6 241 3 Q274 5 274 30 C296 30 315 59 317 86 Q332 109 317 122 Q317 148 291 157 L269 209 L142 191 Q130 170 121 150 C111 140 106 138 94 117Z',
  face: 'M144 112 Q162 109 172 91 Q186 86 199 65 Q212 87 224 75 L236 51 Q262 53 278 80 Q291 105 289 130 Q296 148 284 165 Q269 189 243 194 C206 192 190 187 160 174 Q144 160 140 153 C128 153 120 139 130 126 Q138 121 144 112Z',
  neck: 'M149 157 Q180 183 217 190 L251 193 Q260 187 266 182 Q252 228 262 239 Q271 248 287 252 C257 277 209 300 173 295 Q138 290 133 267 Q150 249 153 236Z',
  shoulders: 'M0 344 Q15 307 44 299 Q100 286 139 254 Q154 294 195 294 Q237 289 286 246 C325 264 356 265 394 281 Q414 291 418 303 L418 349 L0 349Z',
  cues: ['M145 109 Q164 110 174 91 Q186 86 199 65 Q212 87 224 75 L236 51 Q262 53 278 80 Q292 104 289 130',
    'M183 94 Q208 78 229 92 M246 98 Q263 95 279 106', 'M225 143 Q245 135 268 146',
    'M128 92 C145 63 196 39 230 22 Q265 11 269 33', 'M139 122 Q121 133 133 148 Q140 154 149 155',
    'M154 153 Q159 171 181 179 Q219 194 243 194 Q268 189 282 172',
    'M139 254 Q154 294 195 294 Q237 289 286 246'],
  landmarks: [['Moonlit edge', 56, 112, 141, 101], ['Face shadow', 360, 157, 244, 158], ['Bloom on shoulder', 364, 222, 328, 269]],
  lights: [['Blue moon behind', blue, 16, 42, 'start', 'M29 61L117 89', 'M58 38L145 61'], ['Shoulder rim', blue, 399, 220, 'end', 'M388 233L344 269']],
});

const neonForm = bust({
  silhouette: 'M91 112 Q109 108 118 94 Q99 93 92 83 Q114 87 125 58 Q109 63 105 51 Q125 52 145 31 C170 8 195 2 229 12 C244 2 279 1 289 23 Q304 29 294 47 C309 51 328 77 331 102 Q342 119 326 127 Q321 149 301 161 Q286 184 271 195 Q260 212 246 208 Q247 230 248 242 Q257 256 278 249 Q316 263 355 267 Q410 271 418 323 L418 349 L0 349 C16 319 50 305 100 283 Q122 276 137 263 Q147 229 144 194 Q136 177 135 165 Q109 159 111 141 Q93 134 91 112Z',
  hair: 'M91 112 Q109 108 118 94 Q99 93 92 83 Q114 87 125 58 Q109 63 105 51 Q125 52 145 31 C170 8 195 2 229 12 C244 2 279 1 289 23 Q304 29 294 47 C309 51 328 77 331 102 Q342 119 326 127 Q321 149 301 161 L284 183 L143 197 Q136 177 135 165 Q109 159 111 141 Q93 134 91 112Z',
  face: 'M140 113 Q157 104 176 96 Q191 101 206 78 Q218 75 225 97 Q229 66 247 46 C262 54 273 74 277 83 Q293 91 296 112 C295 148 284 170 271 195 Q260 215 240 206 Q202 198 179 183 Q166 176 158 158 C138 160 124 146 133 126 Q134 117 140 113Z',
  neck: 'M147 145 C174 178 205 198 246 208 Q252 229 248 242 Q257 256 277 256 Q254 286 182 298 Q145 296 125 271 C145 260 145 237 145 218Z',
  shoulders: 'M0 349 C16 319 50 305 100 283 Q122 276 137 263 Q154 296 195 294 Q242 280 278 249 Q316 263 355 267 Q410 271 418 323 L418 349Z',
  cues: ['M151 116 Q165 123 177 99 Q191 101 206 78 Q218 75 225 97 Q229 66 247 46 C262 54 273 74 277 83',
    'M203 96 Q225 89 247 108 M266 112 Q282 107 295 121', 'M230 157 Q252 151 269 164',
    'M132 137 Q133 120 150 119 Q163 121 169 136', 'M158 156 Q164 173 179 183 Q208 198 241 207',
    'M114 80 C148 35 196 38 226 23', 'M137 263 Q154 296 195 294 Q242 280 278 249'],
  landmarks: [['Cyan contact', 66, 181, 155, 179], ['Pink edge', 353, 169, 277, 173], ['Overlap in cloth', 323, 250, 262, 284]],
  lights: [['Cyan', '#72d8fb', 19, 93, 'start', 'M20 115L109 124', 'M25 146L110 155'],
    ['Pink', pink, 397, 74, 'end', 'M393 92L324 113', 'M394 123L317 147']],
});

const underlit = study('underlit-portrait', 'Warm light from below', 'Warm underlight',
  'Place amber along the underside of the jaw, shoulders and rim while the upper-facing planes stay muted.',
  nightColors(swatch('base', '#bf817c', 'Muted warm skin'), swatch('shadow', '#945a62', 'Brick shadow'),
    swatch('light', '#ffba7b', 'Amber light'), swatch('accent', '#432837', 'Warm dark')),
  underlitForm, [
    pass('planes', 'Keep the upper planes muted', 'M150 110 C170 101 181 79 204 62 Q215 70 225 51 Q246 42 260 67 Q269 81 278 110 Q303 119 305 145 Q309 162 289 169 Q280 182 241 186 L177 181 Q164 178 151 169 Q133 164 135 143Z',
      'M190 97 Q216 86 245 96 M154 129 Q175 130 192 125', ['base', 'large'],
      'Brush muted warm skin over the forehead, upper cheeks and bridge. Let brick rose sit over the planes that face upward.',
      'Low light reaches the upward-facing parts of the head less directly.',
      'A restrained upper face ready for brighter accents underneath.',
      'Brightening the forehead as if the source were above. Set the low-light value family first.',
      'The forehead is muted. Connect its value through the high cheek and bridge.'),
    pass('jaw', 'Light the jaw from underneath', 'M145 135 Q150 132 159 144 Q166 171 186 174 Q223 192 269 175 Q282 165 291 133 Q303 134 304 150 Q299 169 285 173 L278 184 Q222 204 172 183 Q155 175 145 157Z',
      'M151 148 Q162 178 190 180 M197 186 Q244 196 275 176 Q288 159 293 146', ['light', 'medium'],
      'Lay amber under the cheek edges, through the jaw and around both ear rims. Keep the central chin turn warmer and wider.',
      'The turned underside of the jaw faces the source below.',
      'One connected amber turn with bright accents near the ear edges.',
      'Shading the whole jaw as for light from above. Look for the underside facing the low source.',
      'The left ear and jaw catch amber. Connect the turn across the chin.', {feather: 5}),
    pass('shoulders', 'Echo the amber on shoulders', 'M0 315 Q22 287 64 280 Q120 269 147 251 L158 259 Q116 287 105 305 Q49 298 0 327Z M268 205 L277 179 Q268 238 281 253 Q297 266 314 278 Q359 288 416 331 Q369 321 326 308 Q299 287 281 279 Q259 258 268 205Z',
      'M15 315 Q77 284 138 262 M273 203 Q267 249 290 265 Q344 290 398 316', ['light', 'medium'],
      'Pull amber from the neck edges to the outward shoulder planes. Widen it over a raised fold and thin it where the turn faces away.',
      'The low source reaches the outer edges of the neck and exposed cloth folds.',
      'Two warm shoulders with a quieter chest between them.',
      'Tracing the full shirt silhouette. Break the light where a fold turns into shadow.',
      'The left shoulder picks up amber. Taper the right shoulder light into the sleeve.'),
    pass('rim', 'Use fine warm contacts where light grazes', 'M102 132 Q105 84 126 66 Q143 49 151 32 Q188 -1 229 0 L198 16 C158 35 141 58 136 99 Q128 153 145 167 L153 189 Q119 177 112 148Z M264 27 Q297 36 328 87 L322 136 L310 161 L298 162 Q320 115 305 78Z',
      'M115 137 Q123 57 193 16 M273 35 Q317 62 317 121', ['light', 'small', 'pen'],
      'Add a few thin amber strokes on the grazing edges of the hair. Let short dark gaps interrupt each sequence as it rounds the head.',
      'A thin edge reads as glancing light against the dark central hair mass.',
      'Several tapered accents with darkness between them.',
      'Adding an uninterrupted orange outline. Keep the pen strokes short.',
      'The main rim shows the light direction. Add a smaller broken trace on the other side.'),
  ]);

const moon = study('moonlit-portrait', 'Moonlit portrait', 'Blue moonlight',
  'Separate a sharp blue-white rim from its soft bloom in the dark air.',
  nightColors(swatch('base', '#b48c9e', 'Lavender skin'), swatch('shadow', '#76566f', 'Indigo rose'),
    swatch('light', '#addefb', 'Moon blue'), swatch('accent', '#3c2d4d', 'Midnight accent')),
  moonForm, [
    pass('masses', 'Set the cool portrait masses', 'M131 116 Q168 107 197 64 Q214 93 233 49 Q271 53 290 108 Q301 148 284 167 Q271 188 245 195 Q254 225 262 241 Q281 250 286 254 Q236 296 174 296 Q144 295 132 268 Q153 243 152 184 Q130 164 131 116Z',
      'M247 84 Q255 112 245 157 M165 173 Q173 225 184 269', ['base', 'large'],
      'Brush lavender skin across the upper face and neck. Glaze indigo rose beneath the jaw, keeping the front face between those values.',
      'The silhouette is strongly backlit and the facial planes receive subdued reflected light.',
      'A readable face kept below the brightness of the eventual rim.',
      'Putting a white light on the middle of the forehead. Keep the strongest brightness at the perimeter.',
      'The face has a broad value. Turn the throat into a darker lavender shadow.', {feather: 13}),
    pass('bloom', 'Soften blue into the night air', 'M67 106 C69 69 121 12 183 1 L244 0 Q291 2 337 76 Q340 117 314 150 Q301 209 332 227 Q365 236 410 258 L417 313 Q376 298 316 290 Q261 264 258 230 Q269 184 301 134 Q323 89 277 46 Q256 7 218 12 Q137 15 104 103Z M0 312 C35 274 94 258 135 237 Q149 219 141 186 L155 185 Q173 224 155 255 C128 292 63 302 0 343Z',
      'M77 99 C108 40 168 17 225 10 M293 196 Q280 245 350 262', ['light', 'large'],
      'Place a low-opacity blue glaze in the background just beyond the waving hair and exposed shoulders. Feather out into the indigo.',
      'Scattered light surrounds the bright edge and falls off quickly into the air.',
      'A gentle blue halo close to the silhouette and deep indigo farther out.',
      'Using the same sharpness as the rim. Keep the bloom soft and place it before the rim.',
      'Blue fades out from the hair. Add a wider, softer glow behind the shoulders.', {feather: 14}),
    pass('edge', 'Cut a thin, bright rim', 'M96 118 Q103 98 111 85 Q118 64 125 51 C150 20 209 -8 245 2 Q270 7 278 29 C307 35 326 81 321 118 L309 135 Q317 79 284 44 L270 37 Q263 5 231 11 C181 12 146 47 125 86 Q118 109 108 123Z M137 153 Q158 168 155 218 Q152 254 142 269 L129 265 Q149 238 146 194 Q146 180 137 153Z',
      'M105 113 C131 50 181 13 235 7 Q265 5 269 29 M277 33 Q321 71 315 114 M146 166 Q161 226 139 260',
      ['light', 'small', 'pen'],
      'Use the small pen for blue-white along the top locks and exposed neck side. Break the edge at overlaps and taper into dark hair.',
      'The sharp rim marks the surface, while the soft glow remains outside it.',
      'A fine bright boundary surrounded by a much broader haze.',
      'Making the rim a band of the same width. Vary its thickness and break it under overlaps.',
      'The crown catches a solid rim in places. Add separate thin lengths on the side of the head and neck.', {feather: 3}),
    pass('fabric', 'Finish light on fabric folds', 'M0 338 Q30 302 62 294 Q109 282 138 254 L143 269 Q119 291 93 307 L64 312 Q32 315 0 349Z M265 245 Q330 267 386 275 Q413 286 417 305 L411 323 Q388 304 350 299 Q319 287 277 286 L248 273Z',
      'M23 326 Q55 303 103 294 M269 254 Q327 271 369 280 M318 287 Q373 282 400 296', ['light', 'medium'],
      'Use short blue-white passes along the raised folds at the shoulder. Let the nearest broad fold soften into lavender.',
      'Fabric catches a wider strip of light than the fine edges of the hair.',
      'Clear shoulder planes under the bright rim and a quiet chest.',
      'Making the entire shirt as bright as the rims. Keep the finish near the upper folds.',
      'The left shoulder catches moonlight. Turn the brighter shoulder on the right into the chest.'),
  ]);

const dual = study('dual-neon-portrait', 'Dual neon portrait', 'Split cyan and magenta',
  'Put cyan and pink on opposite edges, with a distinct violet middle that leaves room for both.',
  nightColors(swatch('base', '#a378a5', 'Violet skin'), swatch('shadow', '#63426f', 'Blue plum'),
    swatch('light', '#8adff7', 'Cyan'), swatch('accent', '#35213d', 'Dark plum'),
    [swatch('pink', '#f982bf', 'Neon pink')]),
  neonForm, [
    pass('middle', 'Lay a quiet violet middle', 'M139 113 Q163 104 184 89 L216 81 Q227 92 228 76 L245 48 Q267 50 282 86 Q311 102 291 145 Q285 176 269 198 Q258 217 239 205 Q218 198 183 183 L156 158 Q133 158 130 138Z M148 158 C178 183 211 201 244 207 Q243 250 262 256 Q235 289 170 297 Q146 295 129 271 Q147 245 148 158Z',
      'M185 117 Q222 123 241 153 Q246 177 239 194 M173 173 Q176 237 191 274', ['base', 'large'],
      'Use violet skin on the central cheeks and throat, with blue plum under the jaw. Leave a wide middle where both lights can lose strength.',
      'Separating the lit edges from a quieter middle keeps both color directions readable.',
      'Violet stays visible through the main face and neck planes.',
      'Mixing both neon colors into the entire face. Establish the shared middle first.',
      'The face has its violet base. Carry darker violet into the throat.'),
    pass('cyan', 'Turn the left contours in cyan', 'M95 117 Q91 85 126 49 C150 18 197 5 220 13 Q194 19 165 41 Q136 58 130 89 Q122 132 148 149 L156 176 Q163 225 149 269 Q129 286 109 288 Q64 302 0 349 L0 332 Q41 299 103 279 Q124 269 136 258 Q148 229 147 180 Q138 160 120 147Z',
      'M101 106 Q124 50 186 24 M135 136 Q148 164 150 215 M137 266 Q96 294 35 322',
      ['light', 'medium'],
      'Paint cyan on the left-facing hair, ear edge and neck. Widen the light where it spreads over the raised left shoulder.',
      'Cyan reaches every left-facing edge while the turned front receives less of it.',
      'A connected cool side with different edge widths on hair, skin and cloth.',
      'Spreading cyan through the violet middle. Turn the edge with a narrow glaze.',
      'The hair and neck catch cyan. Carry a broader pass outward over the shoulder.'),
    pass('pink', 'Turn the right contours in pink', 'M215 12 Q254 -5 279 10 Q303 20 300 50 C337 65 344 105 329 135 L317 153 C323 104 296 82 283 66 Q293 34 273 22 Q247 12 215 15Z M266 137 Q290 132 296 144 Q285 185 272 202 L251 221 Q243 247 275 251 Q320 266 370 272 Q402 276 418 301 L418 335 Q408 298 361 289 Q328 281 291 280 Q271 284 255 294 L229 291 Q250 263 242 237 L245 212 Q262 188 266 137Z',
      'M236 11 Q295 0 295 49 Q324 65 329 118 M283 143 Q272 183 253 212 Q240 254 269 258 M276 264 Q350 271 393 287',
      ['pink', 'medium'],
      'Glaze neon pink on the rising fringe, nose-side jaw edge and far shoulder. Leave the cheek center the quieter violet.',
      'The right source is strongest on contours that face it and falls off toward the middle.',
      'A pink far edge clearly distinct from the cyan near edge.',
      'Using a hard pink border across the whole cheek. Soften it inward after the bright edge is placed.',
      'Pink catches the fringe and jaw edge. Carry it into the far shoulder folds.'),
    pass('contacts', 'Finish the dark feature contacts', 'M191 91 Q218 84 250 105 L252 116 Q220 110 193 113Z M257 107 Q289 104 300 116 L297 131 L258 126Z M223 153 Q252 145 275 161 L272 178 L226 174Z M149 169 Q177 182 199 190 Q208 205 239 211 L245 224 Q198 220 167 198Z',
      'M202 98 Q226 90 246 107 M267 113 Q282 111 294 122 M231 157 Q251 154 269 164',
      ['accent', 'small', 'pen'],
      'Place short dark plum accents beneath the upper lashes and along the mouth seam. Keep the near ear and lit contour open.',
      'Small dark contacts maintain clear features between competing colored lights.',
      'Readable eyes and mouth with quiet violet spaces around them.',
      'Darkening the whole face to make the rims brighter. Keep the middle tonal plane intact.',
      'The eye contacts are in place. Taper the mouth seam and keep the lit jaw edge clean.'),
  ]);

function figure({subject, view, outline, lines, shapes, landmarks, lights}) {
  return {subject, view, outline, lines, shapes, landmarks, lights}
}

const walkingHair = 'M169 60 Q168 48 178 39 Q178 27 192 20 Q204 5 218 11 Q236 14 243 33 Q257 39 254 58 Q251 72 231 74 L203 76 Q180 78 169 60Z'
const walkingHead = 'M194 42 Q204 35 207 25 Q219 21 229 37 Q237 46 235 58 Q232 69 221 73 L233 87 Q221 100 202 90 L203 73 Q193 65 192 55Z'
const walkingTop = 'M173 126 Q180 105 195 88 Q204 77 217 84 Q227 87 232 83 Q248 89 254 100 Q263 118 261 138 L253 151 Q234 164 212 155 L195 142 L191 134 L179 135Z'
const walkingSkirt = 'M209 148 Q231 153 252 151 Q253 180 262 216 C268 239 270 259 279 278 Q284 300 296 328 Q297 347 309 363 Q290 377 270 374 Q252 385 222 386 Q215 397 200 396 Q180 395 167 383 Q146 388 122 376 Q98 371 98 353 Q112 346 100 340 Q82 334 83 315 Q101 291 115 284 C161 258 166 237 179 208 Q193 180 209 148Z'
const walkingLimbs = 'M178 126 L193 134 Q186 163 173 180 Q159 200 155 218 Q156 226 145 238 Q138 246 134 237 Q133 227 140 221 Q149 194 160 167Z M249 139 L259 136 Q268 164 278 177 Q296 200 301 212 Q311 220 309 231 Q305 237 299 229 L293 225 L291 217 Q278 201 267 190 Q252 168 249 139Z M152 354 Q178 358 185 373 Q165 396 151 421 L133 414 Q143 384 152 354Z M247 364 Q264 356 275 368 Q285 397 296 423 L274 429 Q265 406 247 364Z'
const walkingBoots = 'M133 401 Q145 412 155 413 L143 446 Q141 453 159 464 Q160 472 145 470 Q128 468 123 455 L117 446 L110 441 Q105 437 120 421Z M274 421 Q287 415 296 413 L315 437 Q325 450 340 452 Q348 461 331 467 L301 470 Q283 474 280 454Z'

const walkForm = figure({
  subject: 'Walking figure', view: 'Three-quarter',
  outline: [walkingHair, walkingHead, walkingLimbs, walkingTop, walkingSkirt, walkingBoots].join(' '),
  lines: [walkingHead, 'M178 127 Q184 117 195 121 M250 111 Q245 127 249 139', 'M205 155 Q215 158 225 156 Q241 151 251 158',
    'M234 162 Q247 239 219 291 Q204 332 166 360 M218 162 C198 235 204 283 121 331',
    'M175 365 Q210 379 233 370 Q255 365 272 375', 'M137 412 L153 421 M277 429 L300 420'],
  shapes: [[walkingLimbs, 'skin'], [walkingHair, 'hair'], [walkingHead, 'skin'], [walkingTop, 'shirt'], [walkingSkirt, 'base'], [walkingBoots, 'boot']],
  landmarks: [['Leading step', 362, 454, 313, 452], ['Swinging arm', 82, 181, 166, 173], ['Waist pivot', 325, 154, 233, 154],
    ['Skirt swing', 82, 276, 144, 303], ['Shoulder light', 294, 99, 238, 98]],
  lights: [['High daylight', '#ffe9d3', 27, 52, 'start', 'M49 65L162 115', 'M32 86L143 133']],
});

const walk = study('daylight-walk', 'Daylight walk', 'Soft daylight', 'Paint a walking figure as one study, carrying daylight from the hair through the shirt, skirt and boots.', [
  swatch('base', '#c46b69', 'Coral fabric'), swatch('shadow', '#905256', 'Cloth shadow'),
  swatch('light', '#ffe2cd', 'Warm daylight'), swatch('accent', '#633a38', 'Deep chestnut'),
  [skin, brown, swatch('shirt', '#e5c9c6', 'Warm ivory shirt'), swatch('boot', '#8a543b', 'Leather brown')],
], walkForm, [
  pass('block', 'Block the walking silhouette', [walkingHair, walkingLimbs, walkingTop, walkingSkirt, walkingBoots].join(' '),
    'M222 166 C212 240 197 288 121 331 M234 169 Q254 251 208 342', ['base', 'large'],
    'Lay coral fabric from the narrow waist into the swinging skirt. Keep the hem wide and leave its opening at each shin.',
    'The separate material masses and open spaces establish the walk at a glance.',
    'A short torso above a wide pink skirt, with clean openings between both steps.',
    'Refining the face while the stride is still unclear. Compare the feet and hand heights first.',
    'The skirt swing is established. Fill the shirt, exposed skin, hair and boots as separate masses.', {extraActions: [
      blockAction('Fill the warm ivory shirt', 'shirt', 'medium', 'M191 107 Q218 91 239 105 M194 128 Q221 144 247 126',
        'Cover the shirt from the lit shoulder to the narrow belt line. Lift where each sleeve ends.'),
      blockAction('Place the exposed skin', 'skin', 'small', 'M203 42 Q216 51 230 45 M185 133 Q174 177 146 218 M254 143 Q274 181 299 219 M160 379 L140 416 M268 378 L285 418',
        'Place peach in the face, arms and shins. Leave a clear opening between each arm and the skirt.'),
      blockAction('Sweep in the chestnut bob', 'hair', 'small', 'M175 56 Q198 16 213 18 Q244 21 249 55',
        'Sweep dark chestnut around the face and leave the forehead open below the part.'),
      blockAction('Set the leather boots', 'boot', 'small', 'M130 419 L137 448 Q143 461 152 463 M283 429 Q295 449 327 458',
        'Place leather brown in both boot silhouettes and follow the different directions of their soles.'),
    ]}),
  pass('skin', 'Paint the swing of the arms', walkingLimbs,
    'M185 129 Q177 168 153 207 L143 229 M251 142 Q266 180 298 217 M159 372 L141 409 M269 371 L286 416', ['skin', 'small'],
    'Use rose skin through the shoulders, arms and exposed shins. Taper the forearms and leave a small warm gap between fingers and skirt.',
    'The opposite arm swings help show how the figure balances its stride.',
    'The hands hang at different angles and the legs emerge from the hem cleanly.',
    'Pulling two parallel tubes for the arms. Follow each bend through elbow and wrist.',
    'The far arm swings back. Turn the nearer forearm toward the hand.'),
  pass('shirt', 'Turn the shirt at the waist', walkingTop,
    'M188 101 Q201 118 216 146 M249 104 Q259 134 234 150 M175 127 Q184 116 194 126', ['shirt', 'medium'],
    'Glaze warm ivory over the shoulder and chest. Carry a few subdued rose folds diagonally into the belt.',
    'Compression at the waist sends the folds toward the belt and connects the upper body to the step.',
    'A broad shirt light and a few smaller turns gathered at the waist.',
    'Painting equal white strokes into every fold. Keep the shoulder the broadest light.',
    'The lit shoulder is set. Pull two quieter folds into the waist.'),
  pass('folds', 'Sweep the skirt folds through the stride', walkingSkirt,
    'M222 161 C207 239 196 290 111 330 M237 167 C260 269 199 310 159 354 M250 180 Q263 275 255 329 Q245 366 216 386', ['shadow', 'large'],
    'Lay coral shadow into the long skirt folds. Start where the fabric gathers at the belt, then widen the folds toward the parted hem.',
    'The gathered cloth hangs from the waist and fans outward as the figure steps.',
    'Longer dark folds open into the swinging side of the hem.',
    'Making straight lines from belt to boots. Follow the outward swing and ease up near each tip.',
    'The folds are narrow at the waist. Widen their turns through the lower skirt.'),
  pass('head', 'Place the head and bob', `${walkingHair} ${walkingHead}`,
    'M172 57 Q181 42 199 25 Q214 2 230 27 Q249 39 248 58 M202 50 Q214 40 227 43 M208 60 Q216 63 223 57', ['hair', 'small'],
    'Sweep chestnut plum around the warm face and keep the crown in two large groups. Place the eye and mouth with short accents that follow the turn.',
    'At full-body scale, the head reads through shape and a few compact features.',
    'A visible face turn inside the darker bob.',
    'Overworking small features before the hair shape reads. Keep the accents short.',
    'The bob frames the head. Set the small facial contacts inside the light.'),
  pass('boots', 'Set the boots against the ground', walkingBoots,
    'M124 425 Q136 428 144 446 Q142 458 155 464 M282 428 L297 427 Q310 449 335 455', ['boot', 'small'],
    'Fill the boots with leather brown. Sharpen the heel under the leading foot and glaze a lighter turn along each instep.',
    'The heel and toe angles clarify which foot is reaching and how the other follows.',
    'Two distinct shoe angles, with a small dark contact beneath each heel.',
    'Rounding both shoes into matching shapes. Follow their separate sole directions.',
    'The following boot is turned. Shape the forward heel and sole.'),
  pass('daylight', 'Connect the last daylight accents',
    'M177 109 Q180 92 198 84 L218 85 Q200 100 193 122 L177 135Z M179 146 Q177 176 154 208 L144 218 L150 198Z M85 310 Q139 276 164 243 L183 206 L175 250 Q147 289 106 322Z M106 334 C145 307 176 301 196 282 Q176 316 121 350Z M117 432 L131 411 L140 413 L128 442Z M274 412 Q292 401 297 424 L280 432Z',
    'M189 94 Q191 115 179 128 M173 160 Q159 191 148 211 M169 251 Q143 283 98 308 M135 417 L121 433', ['light', 'small'],
    'Place warm daylight on the upper shoulder, exposed arm, outward skirt turns and boot edges. Use the broadest lights on the fabric and shorter strokes over skin and leather.',
    'The same daylight links materials while the different highlight widths show their surfaces.',
    'A connected light direction through the figure with the stride still clear.',
    'Making all accents equally bright. Keep the strongest glints on the shoulder and the outer skirt turns.',
    'The shoulder and arm share a light. Echo it across the skirt and boots.'),
], true);

const suitHair = 'M183 34 Q176 17 193 9 Q211 0 227 7 Q239 11 238 25 Q235 34 230 34 L207 42 L190 41Z'
const suitHead = 'M188 34 Q194 24 207 24 Q213 13 228 18 L233 28 Q229 34 234 42 L229 45 Q230 52 220 58 L206 60 L204 73 L189 64 L195 50 Q185 46 188 34Z'
const jacket = 'M190 49 Q186 59 172 66 L149 74 Q142 84 139 106 L128 149 Q123 164 141 183 L146 202 L137 218 L153 229 Q171 233 188 197 L242 192 Q245 209 254 205 Q263 206 263 192 L257 155 Q254 124 253 95 Q256 82 247 76 L222 64 L206 56 L195 58Z'
const suitShirt = 'M191 62 L207 69 L223 65 Q227 99 227 125 L233 167 Q207 174 193 165 L186 99Z'
const suitTrousers = 'M168 195 Q174 173 193 172 L227 166 L253 171 Q258 190 256 213 L259 279 Q264 304 258 312 Q232 341 207 371 Q195 384 185 398 L168 388 Q186 350 209 314 Q230 293 226 280 L211 238 Q203 284 201 326 Q205 375 207 412 L209 435 L182 439 Q169 400 167 349 L168 284 Q171 243 168 195Z'
const suitShoes = 'M164 383 L178 397 Q172 416 171 431 Q168 447 177 458 Q174 466 165 460 Q152 448 153 430 L150 408 L143 401Z M183 435 Q197 438 207 431 L218 447 Q220 457 235 465 Q247 477 232 478 Q206 477 188 472 Q180 461 183 435Z'

const suitForm = figure({
  subject: 'Standing figure', view: 'Three-quarter',
  outline: [suitHair, suitHead, jacket, suitTrousers, suitShoes].join(' '),
  lines: [suitHead, 'M191 62 L207 71 L222 65 L233 166 L193 165Z',
    'M191 71 L178 91 L192 104 L171 115 L202 163 M222 70 L237 93 L230 105 L242 113 L233 163',
    'M145 97 Q148 132 134 152 Q146 170 176 188 L165 201 M247 104 Q252 142 249 153 L258 192',
    'M199 174 Q212 178 234 170 M211 227 Q223 281 235 292 L198 350 M191 244 Q184 353 195 430',
    'M185 443 Q208 447 219 464 M155 411 Q170 420 170 449'],
  shapes: [[suitTrousers, 'base'], [jacket, 'base'], [suitShirt, 'shirt'], [suitShoes, 'shoe'], [suitHead, 'skin'], [suitHair, 'hair']],
  landmarks: [['Shoulder rim', 73, 82, 147, 85], ['Front lapel', 325, 108, 222, 105],
    ['Bent knee', 315, 277, 244, 304], ['Shoe edge', 280, 448, 207, 459]],
  lights: [['Gold from behind', gold, 30, 147, 'start', 'M51 128L138 101', 'M52 164L135 154', 'M73 305L168 294']],
});

const suit = study('rim-light-suit', 'Golden rim on a suit', 'Golden backlight',
  'Keep the suit in deep blue planes and let a selective gold edge describe the standing pose.', [
    swatch('base', '#34324d', 'Deep slate'), swatch('shadow', '#262437', 'Suit shadow'),
    swatch('light', '#ffc183', 'Gold rim'), swatch('accent', '#6e5f83', 'Slate bounce'),
    [skin, darkHair, swatch('shirt', '#d9c7cf', 'Lavender shirt'), swatch('shoe', '#201e2d', 'Black leather')],
  ], suitForm, [
    pass('block', 'Block the standing pose', [suitHair, suitHead, jacket, suitTrousers, suitShoes].join(' '),
      'M167 76 Q153 98 145 151 L169 182 M219 80 Q244 106 246 169 M191 188 Q182 305 196 432 M241 190 L250 302 Q221 341 182 389', ['base', 'large'],
    'Set deep slate through the jacket and both trousers. Keep the bent leg separate where it passes behind the straight leg.',
      'The straight weight-bearing leg and bent leg establish how the figure stands.',
      'A clear split between legs and a narrow, pale shirt shape inside the jacket.',
      'Correcting the stance with isolated small strokes. Compare the shoulders, hips and feet from a distance.',
    'The jacket and bent legs are blocked. Add the shirt, exposed skin, dark hair and shoes.', {extraActions: [
      blockAction('Open the lavender shirt', 'shirt', 'small', 'M207 77 Q211 111 214 161',
        'Fill the pale collar and central shirt opening. Leave the two slate lapels visibly separate.'),
      blockAction('Place the exposed skin', 'skin', 'small', 'M209 35 Q221 40 225 48 M196 50 L198 63 M172 191 L175 199',
        'Brush muted peach into the head and neck, then add the small hand edge near the jacket pocket.'),
      blockAction('Set the midnight hair', 'hair', 'small', 'M187 26 Q201 8 224 13',
        'Fill the short hair with midnight violet and preserve the exposed forehead and ear.'),
      blockAction('Place the black leather shoes', 'shoe', 'small', 'M153 405 Q166 425 168 449 M190 442 Q202 457 228 470',
        'Block each shoe in black leather. Keep the longer forward sole and steep tucked shoe at separate angles.'),
    ]}),
    pass('jacket', 'Turn the jacket and lapels', jacket,
      'M158 89 Q149 134 144 155 Q151 176 171 183 M178 101 Q191 126 196 156 M238 102 Q240 135 246 160', ['accent', 'medium'],
      'Use slate bounce to separate the lapels and round the bent sleeve. Keep the inside of the pocket and the far jacket side deeper.',
      'Different cloth planes catch a small amount of reflected light before the rim arrives.',
      'A readable hinge at the elbow and a dark lapel edge beside the shirt.',
      'Turning the whole jacket into one light tone. Pick only the largest upward-facing planes.',
      'One sleeve turns at the elbow. Separate the lapels from the chest plane.'),
    pass('legs', 'Separate straight and bent cloth folds', suitTrousers,
      'M195 195 Q184 295 193 385 L197 427 M224 222 Q246 273 243 300 Q221 325 199 350', ['shadow', 'large'],
      'Group narrow vertical shadows down the straight trouser leg. Turn the shadow diagonally across the tucked knee and calf.',
      'The fold direction shows where the cloth is hanging and where the bent knee pulls it.',
      'A longer vertical group in front and a separate diagonal group behind.',
      'Copying the same folds to each leg. Follow the different axis of the tucked leg.',
      'The straight leg hangs cleanly. Turn the shadow over the bent knee.'),
    pass('shirt', 'Fit the collar and tie inside the jacket', suitShirt,
      'M191 65 L203 77 L208 72 L216 78 L222 67 M211 80 Q216 113 220 158', ['shirt', 'small', 'pen'],
      'Use lavender shirt inside the narrow chest opening. Set a deep slate tie through the center and preserve the light collar points.',
      'The pale shirt fits the torso turn and separates its dark lapels.',
      'Two clear collar points above a slim tie.',
      'Letting the shirt spread through the lapels. Follow the closed jacket opening.',
      'The collar points are placed. Pull the short tie through the opening.'),
    pass('head', 'Keep the head quiet inside the light', `${suitHair} ${suitHead}`,
      'M199 35 Q209 26 224 29 M219 38 L230 39 M218 49 Q223 51 228 48 M186 25 Q201 11 221 11', ['skin', 'small'],
      'Turn the skin from warm peach at the ear toward a muted far cheek. Keep the brow, nose and mouth accents compact at this scale.',
      'The face describes the turn while the stronger light stays on the outer edge.',
      'A legible profile with broad skin values and small contacts.',
      'Making the face as bright as the rim. Leave the front planes subdued.',
      'The peach profile is placed. Add a short brow and mouth accent.'),
    pass('boot', 'Place polished shoe turns', suitShoes,
      'M154 401 Q168 413 164 438 Q172 446 173 454 M192 441 L203 451 Q209 463 233 472', ['shoe', 'small'],
      'Paint black leather over the two shoe masses. Leave a small reflected turn across the forward instep and a firm edge under its sole.',
      'Polished leather reflects in compact turns while the fabric above turns slowly.',
      'A thin instep turn and two dark soles at separate angles.',
      'Giving leather the same broad highlights as the cloth. Use smaller concentrated passes.',
      'The rear shoe follows the tucked leg. Sharpen the tip of the weight-bearing shoe.'),
    pass('rim', 'Light the exposed gold edges',
      'M180 30 Q177 16 191 8 Q211 0 230 8 Q208 7 196 19 L190 40Z M186 53 L172 69 L149 79 Q147 111 133 148 L135 162 L130 166 Q121 151 137 116 L139 84 Q146 71 169 65Z M165 216 L176 210 Q171 269 174 317 L173 366 L182 416 L183 439 L175 425 Q162 383 164 340Z M215 323 L236 291 L244 300 Q225 327 202 347Z M145 395 L162 381 L168 392 L150 413Z M183 434 L196 442 Q185 456 203 468 L230 472 L222 478 L187 474 Q179 457 183 434Z',
      'M187 23 Q205 4 222 10 M178 62 Q155 73 146 82 Q142 113 131 149 M171 224 Q163 323 179 416 M149 398 L163 389 M189 446 Q189 466 218 472', ['light', 'small'],
      'Place a fine gold rim on the exposed crown, shoulder, outer trouser crease and leather. Leave short gaps where the form turns away from the source.',
      'Only the grazing planes catch the strong source behind the figure.',
      'A selective gold edge with large, dark interior planes.',
      'Tracing both sides of the figure in gold. Follow the left source and the exposed bend on the tucked leg.',
      'The crown and shoulder pick up gold. Add separate glints on the lower cloth and leather.'),
], true);

const runnerHair = 'M175 53 Q165 44 184 37 Q170 30 187 25 Q191 17 217 25 Q232 18 247 14 Q269 9 271 21 Q286 29 272 43 L244 55 Q238 77 210 73 Q190 73 181 64 Q174 61 175 53Z'
const runnerHead = 'M239 43 Q248 34 249 26 Q258 24 267 33 Q271 44 277 49 L272 54 Q274 67 264 69 L260 83 L243 79 L244 74 Q237 68 239 60 Q231 52 239 43Z'
const hoodie = 'M205 76 Q213 63 238 68 Q255 71 265 83 L276 101 Q284 109 284 130 L295 126 L298 119 Q292 112 299 103 Q310 96 315 110 Q320 119 314 130 L308 148 Q297 184 273 175 L261 168 Q259 207 247 211 L198 212 Q188 233 176 215 Q159 206 168 181 L174 171 Q161 178 151 164 Q134 152 145 126 L157 100 Q169 89 207 84 Z'
const runnerHands = 'M170 158 Q177 149 191 160 Q203 168 195 176 Q185 177 182 173 Q171 172 170 158Z M297 119 Q292 110 297 104 Q307 97 312 105 Q321 112 315 120 Q308 128 301 128Z'
const runnerPants = 'M189 205 Q215 196 247 205 Q257 216 265 237 Q285 269 291 290 Q296 317 304 345 L318 383 Q322 395 310 402 L299 406 Q313 414 310 419 L278 426 Q266 425 263 405 Q259 372 253 351 Q249 324 252 305 Q234 294 219 273 L211 266 Q206 286 195 304 Q182 312 162 315 L121 332 L106 326 Q99 321 105 314 Q105 305 115 295 Q133 282 158 281 L172 276 Q177 261 178 243 Q177 220 189 205Z'
const runnerShoes = 'M108 308 Q93 306 83 301 Q70 296 66 317 Q60 336 62 349 Q60 361 69 369 Q78 375 83 360 Q88 345 101 341 L111 334 Q106 325 108 308Z M289 406 L303 404 Q314 408 318 417 Q327 427 335 425 Q350 419 359 421 Q371 426 359 439 Q354 444 332 455 Q307 464 295 470 Q287 474 285 461 Q287 446 288 437 L286 427Z'

const runnerForm = figure({
  subject: 'Running figure', view: 'Profile',
  outline: [runnerHair, runnerHead, hoodie, runnerHands, runnerPants, runnerShoes].join(' '),
  lines: [runnerHead, 'M175 59 Q202 54 240 30 M184 42 Q207 36 231 26',
    'M205 77 Q221 73 250 84 Q270 99 258 111 M172 108 Q196 105 213 122 L193 155 L177 162',
    'M276 112 Q291 134 281 152 M273 162 Q291 176 303 145 M209 161 Q213 187 197 202',
    'M195 212 Q204 227 217 233 Q234 262 263 294 Q276 326 279 377 L291 415',
    'M206 251 Q203 282 181 302 Q164 300 127 315 L110 327', 'M70 336 Q85 342 103 328 M292 435 Q323 442 355 428'],
  shapes: [[runnerPants, 'pants'], [runnerShoes, 'shoe'], [hoodie, 'base'], [runnerHands, 'skin'], [runnerHead, 'skin'], [runnerHair, 'hair']],
  landmarks: [['Forward arm', 361, 126, 303, 134], ['Hip turn', 110, 233, 209, 215],
    ['Back heel', 21, 334, 73, 330], ['Lead knee', 379, 301, 277, 302], ['Hood seam', 124, 92, 226, 81]],
  lights: [['Cyan from behind', '#69cdf8', 10, 152, 'start', 'M18 165L133 151', 'M17 206L148 197'],
    ['Pink from front', pink, 399, 61, 'end', 'M390 80L302 99', 'M392 205L304 194']],
});

const runner = study('neon-runner', 'Neon runner', 'Cyan and pink rim',
  'Keep the running pose clear while cyan traces the trailing side and pink catches the forward edge.', [
    swatch('base', '#8d72bc', 'Hoodie violet'), swatch('shadow', '#554776', 'Violet shadow'),
    swatch('light', '#83dcf8', 'Cyan rim'), swatch('accent', '#272f59', 'Dark indigo'),
    [skin, brown, swatch('pants', '#315883', 'Denim blue'), swatch('shoe', '#cec5e8', 'Lilac sole'), swatch('pink', '#fa91cc', 'Pink rim')],
  ], runnerForm, [
    pass('block', 'Block the running silhouette', [runnerHair, runnerHead, hoodie, runnerPants, runnerShoes].join(' '),
      'M210 80 Q247 79 257 104 Q227 128 226 159 Q222 188 226 203 M174 106 Q159 125 155 153 M268 128 Q279 152 298 143', ['base', 'large'],
    'Lay violet over the tilted hoodie from the hood to the hem and through both bent sleeves. Preserve the spaces under the elbows.',
      'The forward lean and angular openings carry the run before any highlight is visible.',
      'A tilted trunk, one driving knee, one trailing foot and separate hand shapes.',
      'Rounding off the gaps under the elbows. Preserve the bent angles of the pose.',
    'The upper silhouette leans forward. Fill the two bent legs and add the shoes, face, hands and hair.', {extraActions: [
      blockAction('Block the denim stride', 'pants', 'medium', 'M222 216 Q251 260 274 289 Q278 340 300 405 M195 217 Q182 281 168 294 L111 317',
        'Lay denim blue through the leading thigh and calf. Follow the separate turn through the trailing knee and leave the space between the legs open.'),
      blockAction('Place the pale sneakers', 'shoe', 'small', 'M77 308 Q67 325 74 357 M296 426 Q311 445 352 430',
        'Fill each sneaker with lilac. Keep the trailing sole steep and the forward sole extended.'),
      blockAction('Place the face and fists', 'skin', 'small', 'M248 42 Q264 44 268 60 M177 163 L189 168 M301 109 L311 116',
        'Use muted peach for the profile and both compact fists. Lift before crossing the sleeve cuffs.'),
      blockAction('Sweep back the chestnut hair', 'hair', 'small', 'M264 23 Q230 30 202 44 Q190 53 181 52',
        'Sweep chestnut from the forehead backward in one broad group. Preserve the open profile.'),
    ]}),
    pass('hoodie', 'Turn the hood and bent sleeves', hoodie,
      'M208 76 Q236 73 257 91 M168 105 Q187 118 195 141 L182 155 M280 124 Q274 146 288 155 M176 187 Q188 204 224 205', ['shadow', 'medium'],
      'Brush violet shadow beneath the hood and under the closer elbow. Follow the far sleeve into its curl and keep the chest lighter.',
      'The bunching sleeves mark the elbows as the arms swing in different directions.',
      'Soft hood folds and two readable sleeve bends.',
      'Glazing parallel folds across both sleeves. Aim them into their own elbow pivots.',
      'The near sleeve bends at the elbow. Fold the far sleeve back toward the raised fist.'),
    pass('denim', 'Align denim planes with the stride', runnerPants,
      'M209 220 Q224 252 261 289 Q271 307 269 341 Q279 380 291 408 M197 248 Q198 275 178 294 Q146 303 111 319', ['pants', 'medium'],
      'Use denim blue along the forward thigh, then turn the brush down the shin. Carry a wider blue plane across the trailing calf.',
      'The denim folds turn with the knees and support the long diagonal of the pose.',
      'A clear bent front knee and a darker break under the trailing calf.',
      'Placing straight highlights from hip to ankle. Change direction where the knee bends.',
      'The thigh and front knee read. Turn the rear knee into a lower, wider calf plane.'),
    pass('head', 'Set the head and hand accents', `${runnerHead} ${runnerHair} ${runnerHands}`,
      'M247 44 Q257 40 266 44 L272 50 M258 58 L270 56 M173 163 L187 166 M300 109 Q306 110 310 116', ['skin', 'small'],
      'Glaze muted peach along the nose and jaw, then pick out the knuckles. Keep the windblown hair in a broad dark chestnut group.',
      'A few small skin accents make the profile and clenched hands readable at full-body scale.',
      'One clear nose, compact fists and dark hair sweeping backward.',
      'Introducing fine lines on every finger. Group the knuckles and keep the wrist firmly attached.',
      'The profile is visible. Keep the two fists compact as you place their small lights.'),
    pass('shoes', 'Turn the two sneaker shapes', runnerShoes,
      'M75 308 Q66 330 72 349 M79 354 Q84 343 100 335 M293 430 Q315 449 351 431 M290 461 Q325 450 354 439', ['shoe', 'small'],
      'Use lilac to shape the raised trailing sneaker and extended forward sole. Shade the inner curve and leave the thicker sole planes pale.',
      'The shoe angles show the different direction of the leading and trailing steps.',
      'A steep rear shoe and a flatter forward shoe with a clean pale sole.',
      'Repeating one shoe angle. Compare the diagonals before adding laces.',
      'The trailing shoe tilts up. Open the pale sole of the forward foot.'),
    pass('cyan', 'Add cyan on the trailing side',
      'M172 50 Q178 32 208 25 L227 19 Q218 29 195 36 Q179 45 178 55Z M177 55 Q198 63 217 62 L218 75 Q193 75 182 65Z M143 130 L153 103 Q175 87 203 87 L204 96 Q172 102 160 114 L151 147Z M159 143 Q168 151 174 166 L172 179 Q155 169 149 157Z M168 184 Q165 207 183 220 L188 231 Q166 224 162 208Z M177 253 Q182 231 181 212 L193 207 Q191 246 188 267 Q187 285 162 295 L122 310 L104 313 L113 300 Q134 286 160 284 L171 276Z M68 315 Q67 302 82 301 L95 305 L84 313Z',
      'M180 47 Q182 35 217 26 M150 136 Q150 106 187 97 M168 188 Q162 207 179 217 M187 223 Q189 264 169 283 Q131 291 109 309',
      ['light', 'small'],
      'Place cyan on the trailing hair and left shoulder. Carry it around the back elbow, down the exposed rear calf, and onto the raised sneaker.',
      'A shared cool edge links the trailing forms from head to foot.',
      'Connected light direction with separate short accents.',
      'Adding cyan to every rear edge. Keep the hidden folds in violet shadow.',
      'The shoulder and hair catch cyan. Echo it along the trailing calf and shoe.', {feather: 5}),
    pass('pink', 'Finish the pink light on the leading edges',
      'M223 23 Q245 7 265 15 Q280 24 272 33 L262 28 Q245 20 223 29Z M266 35 Q269 44 277 49 L272 56 L262 52Z M275 107 Q292 115 298 104 Q310 94 317 108 L316 129 Q306 171 286 177 L275 169 Q296 164 304 128Z M249 211 Q263 223 275 253 L292 289 Q300 317 304 346 L320 388 L317 402 L306 401 Q292 356 290 332 L280 293 Q262 253 247 229Z M337 424 Q352 416 362 424 Q369 430 355 437 L337 434Z',
      'M231 23 Q261 7 273 25 M299 111 Q318 104 310 131 Q302 161 284 170 M252 217 Q270 248 287 291 Q294 338 313 391 M341 429 L357 426',
      ['pink', 'small'],
      'Place pink on the raised fist and front knee. Add small echoes at the forehead, shoe and a few leading folds, leaving the blue and violet middle intact.',
      'The front light separates leading edges from the cool trailing side.',
      'Two distinct rim directions and a clear running gesture even at small size.',
      'Merging the rims through the middle. Use pink only on edges exposed to the forward light.',
      'The forehead and fist have pale pink turns. Add a longer thread down the forward knee and shin.', {feather: 5}),
], true);

export const studio = [overcast, directSun, dapple, underlit, moon, dual, walk, suit, runner]
