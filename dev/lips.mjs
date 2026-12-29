const masterImage = new URL('./lips-reference.webp', import.meta.url).href
const paper = '#fee8d9'

const palette = [
  {id: 'peach', label: 'Base peach', color: '#fac2af', why: 'A middle value connects the skin around the mouth.'},
  {id: 'cream', label: 'Warm ivory', color: '#fff4dc', why: 'The lower lip and skin above the upper lip catch daylight.'},
  {id: 'dusty', label: 'Dusty rose', color: '#e0a0ae', why: 'This quiet color is useful where the skin curves away from the light.'},
  {id: 'upper', label: 'Muted coral', color: '#d76f75', why: 'The upper lip deepens as it slopes toward the mouth seam.'},
  {id: 'lower', label: 'Soft salmon', color: '#f79b9d', why: 'The round lower lip has a broad face that catches more light.'},
  {id: 'rose', label: 'Warm rose', color: '#e9858c', why: 'A thin pass of rose enriches the coral and salmon planes.'},
  {id: 'cast', label: 'Rose mauve', color: '#c47a91', why: 'The lower lip blocks daylight from reaching the skin just beneath it.'},
  {id: 'deep', label: 'Deep red brown', color: '#963e3a', why: 'The lips touch along a narrow seam that receives very little light.'},
]

const swatch = id => palette.find(pigment => pigment.id === id)

async function readMaster() {
  if (typeof document === 'undefined') return ''
  try {
    const response = await fetch(masterImage)
    if (!response.ok) return ''
    const blob = await response.blob()
    return await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
  } catch {
    return ''
  }
}

const master = await readMaster()
const width = 960
const height = 640
const frame = '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">'
const rect = fill => `<rect width="${width}" height="${height}" fill="${fill}"/>`
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`
const line = (d, color, weight, extra = '') => path(d, 'none',
  `stroke="${color}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round" ${extra}`)
const clip = (id, content) => `<g clip-path="url(#${id})">${content}</g>`
const mask = (id, content) => `<mask id="${id}" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}">${content}</mask>`
const art = (extra = '') => `<use href="#master" ${extra}/>`
const skin = content => `<g mask="url(#skin)">${content}</g>`
const blur = (id, radius) => `<filter id="${id}" x="-80%" y="-120%" width="260%" height="340%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${radius}"/></filter>`
const soften = id => `filter="url(#${id})"`
const svgImage = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)

function spot(cx, cy, rx, ry, color, opacity, rotation = 0) {
  const id = `wash-${cx}-${cy}`
  return `<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset=".48" stop-color="${color}" stop-opacity="${opacity * .76}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})" transform="rotate(${rotation} ${cx} ${cy})"/>`
}

// The contours share the coordinate space of the packaged reference.
const contour = 'M327 34C292 128 231 173 175 193C127 218 154 293 222 323C188 353 181 416 225 453C265 486 289 507 307 563'
const upperEdge = 'M151 233C168 197 208 214 229 214C267 180 309 165 354 181C464 214 603 314 707 238'
const join = 'M222 323C246 299 264 318 309 298C447 235 540 305 646 266Q680 254 707 238'
const lowerEdge = 'M227 455C277 500 381 474 471 419C560 364 637 286 707 238'
const upperLip = 'M222 323C154 293 127 218 175 210C194 209 210 219 229 214C267 180 309 165 354 181C464 214 603 314 707 238Q680 254 646 266C540 305 447 235 309 298C264 318 246 299 222 323Z'
const lowerLip = join + 'C637 286 560 364 471 419C381 474 277 500 227 455C181 416 188 353 222 323Z'
const divider = 'M0 323H222' + join.slice('M222 323'.length) + 'Q773 217 960 226'
const pencil = 'stroke-opacity=".78"'
const lineArtParts = line(contour, '#b67668', 2.05, pencil) +
  line(upperEdge, '#b87873', 1.55, pencil) + line(join, '#a55d58', 1.85, pencil) +
  line(lowerEdge, '#b37e73', 1.55, pencil)
const lineArt = svgImage(frame + lineArtParts + '</svg>')

const footprint = 'M342 15C348 61 304 152 225 190C185 201 158 220 158 243C159 279 205 305 229 319C206 347 193 379 202 412C223 466 279 472 303 535C322 607 430 557 507 521C668 440 794 307 820 225C835 164 785 115 688 111C555 96 470 70 400 34Z'
const definitions = [
  master ? `<image id="master" href="${master}" width="${width}" height="${height}"/>` : '',
  mask('skin', path(footprint, 'white', soften('wash'))),
  `<clipPath id="above-mouth">${path(divider + 'V0H0Z', 'white')}</clipPath>`,
  `<clipPath id="below-mouth">${path(divider + 'V640H0Z', 'white')}</clipPath>`,
  blur('edge', 3.4), blur('wash', 15), blur('finish', 4.1),
  '<filter id="subdued" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".58"/></filter>',
  mask('unblended-lower', path('M188 325C342 311 573 266 738 247C707 366 519 530 321 570Q243 563 183 449Z',
    'white', soften('wash'))),
  '<marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1L7 4 1 7" fill="none" stroke="#43525b" stroke-width="1.3" stroke-linecap="round"/></marker>',
].join('')

const broadLight = spot(277, 163, 157, 87, swatch('cream').color, .92, -42)
const broadShadow = spot(492, 443, 330, 133, swatch('dusty').color, .92, -34)
const base = rect(swatch('peach').color)
const upperBlock = path(upperLip, swatch('upper').color)
const lowerBlock = path(lowerLip, swatch('lower').color)

function block(stage, halfway) {
  if (stage === 1 && halfway) return skin(clip('above-mouth', base))
  let blocks = base
  if (stage >= 2) blocks += broadLight + (stage === 2 && halfway ? '' : broadShadow)
  if (stage >= 3) blocks += upperBlock + (stage === 3 && halfway ? '' : lowerBlock)
  return skin(blocks)
}

const corner = 'M626 269Q678 258 706 240'
const bend = 'M225 320C247 298 268 313 285 310Q303 306 316 299'
const veil = {
  nearSeam: line(bend, '#d7686c', 14, soften('edge')),
  farSeam: line('M309 301C423 244 533 298 627 274Q674 266 706 241', '#d47780', 16, soften('edge')),
  nearCast: spot(332, 500, 84, 37, '#f1b3ad', .95, 1),
  farCast: spot(541, 438, 217, 98, '#f5c9c3', .82, -42),
  upperLight: line('M319 84Q298 137 235 181Q207 192 181 200Q153 206 149 232M174 213Q195 200 229 212Q271 174 320 174Q347 177 384 191', '#fbd7c0', 15, soften('edge')),
  lowerLight: line('M227 381Q244 363 264 375Q299 359 365 343', '#f79e9f', 35, soften('edge')),
}

const tintMask = (id, cx, cy, rx, ry, angle) => mask(id, spot(cx, cy, rx, ry, '#fff', .86, angle))
const upperTint = tintMask('warm-upper', 338, 246, 173, 57, 7) + art('filter="url(#subdued)" mask="url(#warm-upper)"')
const lowerTint = tintMask('warm-lower', 360, 415, 168, 55, -22) + art('filter="url(#subdued)" mask="url(#warm-lower)"')

function hold(stage, halfway, featureStage, first, second) {
  if (stage < featureStage) return first + second
  return stage === featureStage && halfway ? second : ''
}

function finishMask(curve) {
  return mask('finish-zones', line(curve, '#fff', 15, soften('edge'))) +
    art('filter="url(#finish)" mask="url(#finish-zones)"')
}

const mistakes = {
  detached: line('M326 541Q414 533 496 470', '#bf7b91', 27, soften('edge')),
  'same-value': path(lowerLip, swatch('upper').color),
  smear: line('M234 316Q326 328 422 286L564 290', '#c26771', 39, soften('wash')),
  uniform: line(join, '#903e40', 15),
  band: line('M198 309C288 331 359 285 471 295Q560 309 647 271', '#bd535f', 46, soften('edge')),
  gloss: line('M224 380Q287 364 361 342Q439 328 524 317', '#fff1d7', 14),
  outline: line(upperEdge + ' ' + lowerEdge, '#974d51', 5.6),
}

function painting(stage, halfway, mistake, showSketch) {
  if (stage === 0) return showSketch ? lineArtParts : ''
  const sketch = showSketch ? '<g opacity=".55">' + lineArtParts + '</g>' : ''
  if (stage <= 3) return block(stage, halfway) + skin(mistakes[mistake] ?? '') + sketch

  const cast = mistake === 'detached' ? veil.nearCast + veil.farCast : hold(stage, halfway, 6, veil.nearCast, veil.farCast)
  const softness = stage < 9 ? finishMask(bend + ' ' + corner) : halfway ? finishMask(corner) : ''
  const surface = (master ? art() + softness + hold(stage, halfway, 7, upperTint, lowerTint) : block(3, false)) +
    skin(hold(stage, halfway, 5, veil.nearSeam, veil.farSeam) + cast +
    hold(stage, halfway, 8, veil.upperLight, veil.lowerLight) + (mistakes[mistake] ?? ''))
  return stage === 4 && halfway
    ? surface + clip('below-mouth', '<g mask="url(#unblended-lower)">' + block(3, false) + sketch + '</g>')
    : surface
}

const arrow = curve => line(curve, '#43525b', 2.1, 'marker-end="url(#arrow)"')

function label(caption, x, y, tx, ty) {
  const before = tx > x
  const textWidth = Math.ceil(caption.length * 10.6)
  const labelX = before ? Math.max(x, textWidth + 15) : Math.min(x, 945 - textWidth)
  const leader = line(`M${before ? labelX + 11 : labelX - 11} ${y - 6}L${tx} ${ty}`, '#43525b', 1.5, 'opacity=".85"')
  return leader + `<circle cx="${tx}" cy="${ty}" r="3.1" fill="#43525b" stroke="#fff8e9" stroke-width="1.1"/>` +
    `<text x="${labelX}" y="${y}" text-anchor="${before ? 'end' : 'start'}" font-size="19" font-weight="650" fill="#34464c" paint-order="stroke" stroke="#fff8e9" stroke-width="5" stroke-linejoin="round">${caption}</text>`
}

const landmarks = label('Upper lip', 196, 160, 294, 244) +
  label('Lower lip', 150, 426, 295, 418) + label('Mouth seam', 524, 169, 458, 274) +
  label('Corner', 803, 277, 686, 248)
const lightMap = arrow('M106 109L177 177') + arrow('M142 83L216 149') +
  label('Soft daylight', 141, 70, 152, 100) + label('Skin in shadow', 630, 515, 396, 504)
const edges = line(bend, '#43525b', 2.4) +
  label('Firm bend', 151, 324, 263, 310) + line('M264 477Q348 502 462 430', '#43525b', 2.4, 'stroke-dasharray="9 6"') +
  label('Soft turn', 553, 493, 416, 451) + line('M576 466Q710 389 773 306', '#43525b', 2.4, 'stroke-dasharray="2 8"') +
  label('Lost edge', 849, 365, 741, 345)
const points = {
  '1a': ['M234 245Q393 107 619 147', 'Fill the upper skin', 511, 105, 428, 145],
  '1b': ['M227 404Q369 584 538 454', 'Connect the base', 559, 535, 467, 497],
  '2a': ['M324 98Q271 160 207 192', 'Glaze the rim', 168, 132, 265, 156],
  '2b': ['M365 487Q461 507 617 383', 'Glaze the turning skin', 645, 460, 540, 439],
  '3a': ['M198 255Q290 200 458 247', 'Block the upper wedge', 490, 179, 341, 223],
  '3b': ['M224 405Q367 438 522 332', 'Keep this plane lighter', 557, 453, 414, 392],
  '4a': ['M292 213L294 168M351 219L370 180', 'Cross the upper turn', 461, 158, 353, 192],
  '4b': ['M311 460L318 510M393 441L416 477', 'Round the lower edge', 542, 518, 412, 467],
  '5a': [bend, 'Start at the bend', 171, 314, 272, 310],
  '5b': ['M319 298C433 241 552 302 687 247', 'Taper to the corner', 760, 197, 684, 246],
  '6a': ['M272 478Q323 496 391 472', 'Attach here', 172, 477, 307, 485],
  '6b': ['M331 501Q397 518 493 457', 'Soften down and back', 593, 518, 455, 480],
  '7a': ['M218 266Q296 222 401 247', 'Glaze inside the lip', 463, 195, 315, 244],
  '7b': ['M244 423Q348 445 438 390', 'Warm the lower turn', 557, 413, 413, 409],
  '8a': ['M170 211Q198 192 229 209Q270 178 319 171', 'Catch the rim', 140, 155, 238, 201],
  '8b': ['M231 375Q276 375 324 355', 'Catch the rounded plane', 478, 435, 291, 370],
  '9a': [bend, 'Sharpen the bend', 198, 298, 274, 309],
  '9b': [corner, 'Set the corner', 763, 275, 685, 249],
}

function guide(key) {
  if (key === 'labels') return landmarks
  if (key === 'light') return lightMap
  if (key === 'edges') return edges
  const [curve, ...annotation] = points[key] ?? []
  return curve ? arrow(curve) + label(...annotation) : ''
}

function lipsImage(stage, {halfway = false, overlay, mistake, showSketch = true} = {}) {
  if (stage === 9 && !halfway && !overlay && !mistake) return masterImage
  const defs = stage || overlay ? '<defs>' + definitions + '</defs>' : ''
  return svgImage(frame + defs + rect(paper) + '<g font-family="system-ui,sans-serif">' +
    painting(stage, halfway, mistake, showSketch) + guide(overlay) + '</g></svg>')
}

const references = Array.from({length: 10}, (_, stage) => lipsImage(stage))
const surfaces = references.map((reference, stage) => stage < 4 ? lipsImage(stage, {showSketch: false}) : reference)

function action(stage, key, title, copy, tool, size, diameter, pigment, halfway) {
  return {
    title, copy, tool, size, diameter, color: swatch(pigment).color,
    image: lipsImage(stage, {overlay: key}),
    ...(halfway && {halfway: {image: lipsImage(stage, {overlay: key, halfway: true}), caption: halfway}}),
  }
}

function blend(key, title, copy, size, diameter, strength, pigments, halfway) {
  return {
    title, copy, tool: 'blend', size, diameter, strength, sources: pigments.map(swatch),
    image: lipsImage(3, {overlay: key}),
    ...(halfway && {halfway: {image: lipsImage(4, {overlay: key, halfway: true}), caption: halfway}}),
  }
}

function repair(stage, mistake, title, copy) {
  return {title, copy, image: lipsImage(stage, {mistake})}
}

function segment(stage, id, title, actions, why, lookFor, avoid, finishedWhen, repairs = []) {
  const analysis = [{label: 'Landmarks', image: lipsImage(stage - 1, {overlay: 'labels'})}]
  if ([2, 6, 8].includes(stage)) analysis.push({label: 'Light direction', image: lipsImage(stage, {overlay: 'light'})})
  if (stage === 4 || stage === 9) analysis.push({label: 'Edge map', image: lipsImage(stage, {overlay: 'edges'})})
  return {
    id: 'lips-' + id, title, start: references[stage - 1], target: references[stage],
    startSurface: surfaces[stage - 1], targetSurface: surfaces[stage], actions,
    why, lookFor, avoid, finishedWhen, analysis, repairs,
  }
}

const stages = [
  segment(1, 'peach-base', 'Lay in the skin base', [
    action(1, '1a', 'Fill above the mouth', 'Lay broad peach strokes from the edge above the upper lip back toward the cheek. Stop level with the mouth opening.',
      'pen', 'large', 54, 'peach', 'Peach fills the area above the mouth. The lower lip and the skin beneath it are still in outline.'),
    action(1, '1b', 'Connect the lower area', 'Follow the silhouette past the lips and the chin. Ease the peach into the paper on the cheek side with light pressure.',
      'pen', 'large', 52, 'peach'),
  ], 'One middle value gives the lips and surrounding skin a common starting point.',
  'One connected patch of peach with room for the lips to project.',
  'Cutting out white gaps around the lip shapes.',
  'The skin shape reads clearly with the main landmarks still easy to find.'),

  segment(2, 'ambient-glaze', 'Lay in broad skin color', [
    action(2, '2a', 'Lighten the forward planes', 'Use a soft ivory pass down the skin just above the upper lip. Keep the stroke inside the silhouette and lift before the mouth opening.',
      'soft', 'large', 112, 'cream', 'The skin above the opening has caught the light. The lower skin still has its base peach.'),
    action(2, '2b', 'Glaze the lower skin', 'Use a broad, light pass of dusty rose where the skin recedes below the lower lip. Sweep into the base color before the edge of the painting.',
      'soft', 'large', 105, 'dusty'),
  ], 'The large changes in the skin set up the daylight before the mouth gets dark.',
  'Cream on the forward upper skin and a quieter turn beneath the mouth.',
  'Painting the skin glaze as a narrow rim around the lips.',
  'The skin turns gently when seen at a distance.'),

  segment(3, 'lip-planes', 'Block both lips', [
    action(3, '3a', 'Block the upper lip', 'Fill the angled upper lip with muted coral. Keep the mass broad near the projecting end and taper it toward the far corner.',
      'pen', 'medium', 30, 'upper', 'The upper lip is blocked in muted coral. The lower lip still has its peach base.'),
    action(3, '3b', 'Block the lower lip', 'Fill the fuller lower lip with salmon. Keep the curved lower edge and close the join against the upper lip.',
      'pen', 'medium', 34, 'lower'),
  ], 'The upper lip faces more toward the mouth opening. The lower lip rolls outward where the daylight can reach it.',
  'A darker upper wedge and a lighter, fuller lower shape.',
  'Giving both lips the same value.',
  'The two lip shapes are distinct before you draw the seam.',
  [repair(3, 'same-value', 'The lips merge into one shape', 'Restore salmon on the lower lip and leave the upper lip coral. Keep the value change clear at the join.')]),

  segment(4, 'rounding', 'Round the lip planes', [
    blend('4a', 'Blend the upper turn', 'Use short passes from the upper lip into the lighter edge above it. Lift early near the projecting crest and near the corner.',
      'medium', 66, .22, ['cream', 'upper'], 'The upper lip turns softly into the skin above. The lower lip has its firmer starting edges.'),
    blend('4b', 'Turn the lower lip under', 'Sweep across the lower edge in short strokes. Keep the forward part of the lower lip broad and let its underside turn into the skin.',
      'medium', 62, .24, ['lower', 'dusty']),
  ], 'A rounded form changes value gradually. A controlled blend keeps the larger value difference between the two lips.',
  'A broad light plane on the lower lip and a softer turn near its bottom.',
  'Dragging the coral upper color across the lower lip.',
  'Both lips turn into the surrounding skin while their shapes still read.',
  [repair(4, 'smear', 'The lip join smears', 'Restore the two lip colors at the join. Use smaller strokes across the outside turns and leave the seam area clear.')]),

  segment(5, 'mouth-seam', 'Place the mouth seam', [
    action(5, '5a', 'Place the close contact', 'With deep red brown, follow the small bend where the lips meet near the projecting end. Keep the mark inside the join.',
      'pen', 'small', 9, 'deep', 'The front bend has a short dark mark. The part of the seam leading to the corner is still soft.'),
    action(5, '5b', 'Taper toward the corner', 'Extend the seam toward the corner with a few short connected strokes. Vary the pressure so the mark narrows and fades.',
      'pen', 'small', 7, 'deep'),
  ], 'The lips block light from the contact line. A changing width shows that the forms press together unevenly.',
  'One connected seam with a dark bend and a fine ending at the corner.',
  'Drawing a thick line of equal width from end to end.',
  'The seam explains where the lips meet and the lower lip still feels full.',
  [repair(5, 'uniform', 'The seam reads as a stripe', 'Restore a little of the adjacent lip color along the wide stretch. Keep the deeper mark at the small bend and taper away from it.')]),

  segment(6, 'cast-shadow', 'Attach the cast shadow', [
    action(6, '6a', 'Anchor shadow under the lower lip', 'Place a short rose mauve mark where the lower lip projects farthest over the skin. Let the mark touch the turn beneath the lip.',
      'pen', 'small', 21, 'cast', 'The shadow touches the lower lip near the projection. Its soft end across the skin is still missing.'),
    action(6, '6b', 'Soften into the skin', 'Feather rose mauve down and back from the attached mark. Use light pressure as the shadow spreads into the skin.',
      'soft', 'small', 47, 'cast'),
  ], 'The lower lip interrupts daylight arriving from above. The cast shadow spreads as it falls across the skin beneath it.',
  'A close, darker start beneath the projection and a soft end farther away.',
  'Leaving a light gap under the lower lip.',
  'The lower lip projects over the skin and the shadow reads as part of the large form.',
  [repair(6, 'detached', 'The shadow floats', 'Join the dark directly to the projecting lower lip. Use a light touch to soften only the far end.')]),

  segment(7, 'lip-warmth', 'Glaze color into the lips', [
    action(7, '7a', 'Warm the upper lip', 'Skim warm rose over the body of the upper lip. Leave the darkest part of the seam intact and ease off toward the corner.',
      'soft', 'medium', 67, 'rose', 'The upper lip has a thin rose glaze. The lower lip still has its earlier color.'),
    action(7, '7b', 'Warm the lower turn', 'Pass once through the middle of the lower lip, below its light-facing ridge. Use a lighter touch so the salmon still shows.',
      'soft', 'small', 50, 'rose'),
  ], 'A thin glaze gives the lips richer color while retaining the values that describe their shape.',
  'Small differences in warmth inside both lip shapes.',
  'Carrying a band of solid rose across the seam.',
  'The lower lip is still lighter than the upper lip when you squint.',
  [repair(7, 'band', 'Rose crosses the mouth in one band', 'Lift the tint from the join. Reapply two light touches within the individual lip shapes.')]),

  segment(8, 'daylight-accents', 'Add the daylight accents', [
    action(8, '8a', 'Catch the upper rim', 'Lay a restrained ivory touch on the skin just above the projecting upper lip. Stop as the rim turns away toward the corner.',
      'soft', 'small', 28, 'cream', 'A short ivory touch catches the upper rim. The light on the lower lip has yet to be added.'),
    action(8, '8b', 'Light the lower lip', 'Place two small ivory dabs on the front of the lower lip, then taper one slim stroke back along the curve.',
      'soft', 'small', 36, 'cream'),
  ], 'Daylight catches the skin above the upper lip and the outward curve of the lower lip in different places.',
  'A slim lit crest above and a broken group of small reflections on the lower lip.',
  'Running a bright stripe all the way along either lip.',
  'The lower lip has distinct, compact reflections and the upper crest fades into the skin.',
  [repair(8, 'gloss', 'The lip reads as a stripe of gloss', 'Lift the ends and break the center once. Use softer ivory touches within the light plane.')]),

  segment(9, 'edge-finish', 'Finish the edges', [
    action(9, '9a', 'Sharpen the projecting bend', 'At the front of the mouth, reinforce one short bend of the seam with a small tapered stroke. Lift as the two lips separate.',
      'pen', 'small', 4, 'deep', 'The projected bend is crisp. The corner and its edge are still soft.'),
    action(9, '9b', 'Set the corner', 'Place one small rose-mauve accent at the lifted end of the seam. Ease it into the corner and keep the nearby boundaries soft.',
      'pen', 'small', 4, 'cast'),
  ], 'A few firm edges focus the eye on the mouth opening. The quieter edges let the surrounding skin recede.',
  'A crisp point near the projection and a quieter ending at the corner.',
  'Tracing the two lips with hard lines.',
  'The mouth still reads in broad light and shadow shapes, with only a few crisp touches.',
  [repair(9, 'outline', 'A dark outline flattens the lips', 'Lift the continuous outline. Keep the dark at the seam and leave the lower lip boundary soft.')]),
]

export const lips = {
  id: 'lips-profile-daylight',
  background: paper,
  palette,
  segments: stages,
  lineArt,
  overview: masterImage,
}
