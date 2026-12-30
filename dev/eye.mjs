const masterImage = new URL('./eye-reference.webp', import.meta.url).href

// The step illustrations are SVG images, so a painted sample inside one must
// use an embedded URL. The reference is fetched once per lesson load.
async function loadMaster() {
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

const master = await loadMaster()
const svgOpen = '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">'
const svgImage = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`
const stroke = (d, color, width, extra = '') => path(d, 'none',
  `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}`)
const clip = (id, shape) => `<clipPath id="${id}">${path(shape, 'white')}</clipPath>`
const clipped = (id, contents) => `<g clip-path="url(#${id})">${contents}</g>`
const blur = (id, radius) => `<filter id="${id}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${radius}"/></filter>`

function wash(x, y, rx, ry, color, opacity, angle = 0) {
  const id = `wash-${x}-${y}`
  return `<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset=".57" stop-color="${color}" stop-opacity="${opacity * .68}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>` +
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${x} ${y})" fill="url(#${id})"/>`
}

const annotationColor = '#35444b'
const arrowHead = `<marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">${stroke('M1 1L7 4 1 7', annotationColor, 1.5)}</marker>`
const arrow = d => stroke(d, annotationColor, 2.1, 'marker-end="url(#arrow)"')

function label(text, x, y, tx, ty) {
  const side = tx > x ? 1 : -1
  const labelWidth = Math.ceil(text.length * 10.6)
  const labelX = side === 1 ? Math.max(x, labelWidth + 15) : Math.min(x, 945 - labelWidth)
  return stroke(`M${labelX + 9 * side} ${y - 6}L${tx} ${ty}`, annotationColor, 1.5) +
    `<circle cx="${tx}" cy="${ty}" r="3" fill="${annotationColor}" stroke="${paper}" stroke-width="1.1"/>` +
    `<text x="${labelX}" y="${y}" text-anchor="${side === 1 ? 'end' : 'start'}" font-size="19" font-weight="650" fill="${annotationColor}" paint-order="stroke" stroke="${paper}" stroke-width="5" stroke-linejoin="round">${text}</text>`
}

function action(stage, direction, title, copy, tool, size, diameter, pigments, caption) {
  const paint = Array.isArray(pigments)
    ? {sources: pigments.map(swatch), strength: .22}
    : {color: swatch(pigments).color}
  const [curve, point, note] = direction
  const guide = arrow(curve) + label(note, ...point)
  return {
    title, copy, tool, size, diameter, ...paint,
    image: image(stage, {guide}),
    halfway: caption ? {caption, image: image(stage, {halfway: true, guide})} : undefined,
  }
}

function segment(stage, id, title, actions, [why, lookFor, avoid, finishedWhen], repairs = [], views = []) {
  return {
    id, title, start: references[stage - 1], target: references[stage],
    startSurface: surfaces[stage - 1], targetSurface: surfaces[stage],
    actions, why, lookFor, avoid, finishedWhen,
    analysis: [{label: 'Landmarks', image: image(stage, {guide: landmarks})},
      ...views.map(([label, guide]) => ({label, image: image(stage, {guide})}))],
    repairs: repairs.map(([title, copy, mistake]) => ({title, copy, image: image(stage, {mistake})})),
  }
}

const paper = '#fee8d9'
const palette = [
  {id: 'cream', label: 'Warm ivory', color: '#fff4dd', why: 'The lifted lid and the final reflection catch the strongest light.'},
  {id: 'peach', label: 'Base peach', color: '#fbc4af', why: 'A middle peach gives both lid planes a shared starting value.'},
  {id: 'rim', label: 'Coral pink', color: '#e38d77', why: 'The fine lower rim carries a warm coral edge.'},
  {id: 'rose', label: 'Dusty rose', color: '#df9cb2', why: 'The skin behind the outer corner turns into a broad pink shadow.'},
  {id: 'white', label: 'Shell pink', color: '#f7dbd4', why: 'The eye white picks up pink from the lid above it.'},
  {id: 'shade', label: 'Rose mauve', color: '#af768e', why: 'The upper lid casts a cool rose shadow across the iris and white.'},
  {id: 'gold', label: 'Amber gold', color: '#ffbf57', why: 'Light warms the lower point of the iris to gold.'},
  {id: 'iris', label: 'Iris brown', color: '#a04f38', why: 'A warm brown anchors the narrow profile iris.'},
  {id: 'dark', label: 'Deep burgundy', color: '#682b2b', why: 'The pupil and upper lash roots carry the strongest dark accents.'},
  {id: 'lower-lash', label: 'Warm lash brown', color: '#ae6251', why: 'The short lower lashes are lighter than the upper groups.'},
]
const swatch = id => palette.find(color => color.id === id)

const upperLid = 'M362 318C379 283 431 288 478 298C539 311 591 326 633 337'
const lowerLid = 'M633 337C577 413 483 478 390 503'
const opening = upperLid + lowerLid.slice('M633 337'.length) + 'C371 482 355 421 359 358Q359 334 362 318Z'
const crease = 'M324 273C350 182 452 175 631 256'
const rim = 'M337 550C351 522 371 512 390 507C484 480 576 416 633 337'
const iris = 'M365 307Q393 285 426 292C439 353 424 458 390 503C365 484 350 369 365 307Z'
const pupil = 'M390 340C404 342 405 386 393 425C385 413 380 358 390 340Z'
const browContext = 'M151 227 C149 135 225 60 375 45 C532 32 684 63 827 153 L818 166 C667 110 537 104 421 129 C293 159 213 191 150 233Z'
const upperLashHalf = 'M230 287 C254 315 286 312 319 294 C284 280 271 263 265 234 C282 265 306 275 334 276 L358 266 C337 255 326 235 320 208 C337 238 352 249 379 258 C489 248 581 289 663 305 C708 312 749 300 789 274 C753 310 710 339 662 341 C615 333 568 318 528 311 C475 298 419 286 386 296 C365 306 364 319 350 335 C335 354 315 368 292 378 C310 361 322 344 327 327 C294 340 251 328 230 287Z'
const openPaint = fill => path(opening, fill)
const useMaster = () => '<use href="#master"/>'
const softened = id => `filter="url(#${id})"`

function sketch(opacity = 1) {
  return `<g opacity="${opacity}">` + stroke(upperLid, '#8b4d47', 2.7) +
    stroke(lowerLid, '#a46556', 2.4) + stroke(crease, '#bd7b66', 2.1) +
    stroke(rim, '#b47462', 1.4) + stroke(iris, '#ad7555', 1.9) + '</g>'
}

const aboveOpening = 'M0 0H960V347H633C591 326 539 311 478 298C431 288 379 283 362 318L0 311Z'
const defs = [
  master ? `<image id="master" href="${master}" width="960" height="640"/>` : '',
  clip('opening', opening),
  blur('feather', 9), blur('soft', 5), blur('edge', 2),
  `<mask id="brow-context" mask-type="alpha" maskUnits="userSpaceOnUse" width="960" height="640">${path(browContext, 'white', softened('edge'))}</mask>`,
  `<mask id="above-opening" mask-type="alpha" maskUnits="userSpaceOnUse" width="960" height="640">${path(aboveOpening, 'white', softened('feather'))}</mask>`,
  '<linearGradient id="sclera" x1="0" y1=".8" x2=".55" y2="0"><stop stop-color="#fff0db"/><stop offset=".62" stop-color="#f6d8d3"/><stop offset="1" stop-color="#e7b7c6"/></linearGradient>',
  '<linearGradient id="iris-light" x1="0" y1="0" x2=".08" y2="1"><stop stop-color="#843a32"/><stop offset=".5" stop-color="#a75337"/><stop offset=".76" stop-color="#ed9f49"/><stop offset="1" stop-color="#ffdc7e"/></linearGradient>',
  '<linearGradient id="lid-shadow" x1="0" y1="0" x2=".12" y2=".91"><stop stop-color="#935b73" stop-opacity=".83"/><stop offset="1" stop-color="#bc7f98" stop-opacity="0"/></linearGradient>',
  '<linearGradient id="profile-under-light" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#713631"/><stop offset="1" stop-color="#924b3a"/></linearGradient>',
  arrowHead,
].join('')

const baseSkin = wash(486, 306, 405, 268, swatch('peach').color, .90, -16)
const upperPlane = wash(439, 206, 162, 91, swatch('cream').color, .95, 11) +
  stroke(crease, '#de9985', 12, `opacity=".65" ${softened('soft')}`)
const lowerPlane = wash(627, 381, 213, 109, swatch('rose').color, .9, -43)

function block(stage, halfway) {
  const base = stage === 1 && halfway ? `<g mask="url(#above-opening)">${baseSkin}</g>` : baseSkin
  return base + (stage === 2 ? upperPlane + (halfway ? '' : lowerPlane) : '') + openPaint(paper)
}

const preparedBrow = master ? `<g mask="url(#brow-context)">${useMaster()}</g>` : ''
const socketTurn = wash(655, 343, 232, 119, '#e4a6b7', .72, -42) +
  wash(491, 422, 200, 108, '#efb5a7', .44, -27)
const capSheen = stroke('M349 255Q382 222 440 224Q476 227 503 238', '#fbdbc1', 24, softened('soft'))
const capCatchlight = `<ellipse cx="383" cy="328" rx="18" ry="29" transform="rotate(10 383 328)"
  fill="url(#profile-under-light)" ${softened('edge')}/>`
const rimFront = stroke('M349 530Q369 513 395 510Q429 499 449 488', '#fff0d5', 4.3, softened('edge'))
const rimFar = stroke('M451 488Q539 446 601 380', swatch('rim').color, 3.0, softened('edge'))

function underpainting(stage, halfway) {
  const turn = stage === 3 && halfway ? `<g mask="url(#above-opening)">${socketTurn}</g>` : socketTurn
  return block(2, false) + turn
}

const sclera = openPaint('url(#sclera)')
const shadow = 'M354 295C421 267 479 294 551 316Q613 339 650 328L633 378Q570 408 507 376Q438 346 356 365Z'
const nearShadow = 'M352 298C393 281 431 287 476 297L490 355Q428 345 355 366Z'
const floatingShadow = 'M359 352Q422 332 498 362Q577 391 643 356Q589 416 525 407Q425 370 359 394Z'

function eyePaint(stage, halfway, mistake) {
  if (stage < 4) return openPaint(paper)
  if (mistake === 'white') return openPaint('#fff9ed')
  if (stage === 4) return halfway ? openPaint(paper) + clipped('opening', path('M426 281L669 293V510H426Z', 'url(#sclera)')) : sclera
  if (mistake === 'round-iris') return sclera + clipped('opening',
    '<ellipse cx="447" cy="376" rx="72" ry="90" fill="url(#iris-light)"/><ellipse cx="432" cy="361" rx="23" ry="42" fill="#682b2b"/>')
  const blockedIris = stage === 5 && halfway
  const irisPaint = path(iris, blockedIris ? swatch('iris').color : 'url(#iris-light)') +
    (blockedIris ? '' : path(pupil, swatch('dark').color))
  const shading = mistake === 'floating' ? floatingShadow : stage === 6 && halfway ? nearShadow : shadow
  return sclera + clipped('opening', irisPaint + (stage < 6 ? '' : path(shading, 'url(#lid-shadow)', softened('soft'))))
}

const repairs = {
  outline: stroke(rim, '#fff2db', 11),
  mascara: stroke(upperLid, '#4f2529', 24),
  flash: '<ellipse cx="389" cy="327" rx="22" ry="33" fill="#fff4dd"/>',
}

function painting(stage, {halfway, mistake}) {
  if (stage === 0) return ''
  if (stage < 3) return block(stage, halfway)
  if (stage >= 8 && master) {
    const upperOnly = stage === 8 && halfway
    if (upperOnly) return painting(7, {halfway: false}) + preparedBrow + path(upperLashHalf, swatch('dark').color)
    return useMaster() + (stage === 8 ? capSheen : '') +
      (stage === 8 || halfway ? capCatchlight : '') + (repairs[mistake] ?? '')
  }
  return underpainting(stage, halfway) + eyePaint(stage, halfway, mistake) +
    (stage >= 7 ? rimFront + (halfway ? '' : rimFar) : '') + (repairs[mistake] ?? '')
}

const landmarks = label('Brow', 675, 76, 480, 70) + label('Lid fold', 207, 173, 399, 204) +
  label('Upper lid', 701, 257, 534, 311) + label('Outer corner', 735, 372, 632, 337) +
  label('Iris', 214, 412, 391, 415) + label('Eye white', 662, 461, 482, 403) +
  label('Lower rim', 211, 555, 440, 489)
const lighting = arrow('M222 119L321 197') + arrow('M254 102L351 177') +
  label('Soft daylight', 215, 97, 252, 111) + label('Lit lid', 656, 189, 416, 237) +
  label('Shadow touches the lid', 695, 451, 541, 330)
const edges = label('Tapered fold', 202, 163, 410, 203) +
  label('Firm at the lash root', 693, 252, 530, 311) + label('Soft turn into skin', 673, 495, 605, 425)

const lineArt = svgImage(svgOpen + sketch() + '</svg>')
const finalStage = 9

function image(stage, {guide = '', halfway = false, mistake, showSketch = true} = {}) {
  if (stage === finalStage && !guide && !halfway && !mistake) return masterImage
  const showOutline = showSketch && stage < 3
  return svgImage(svgOpen + (stage || guide || preparedBrow ? `<defs>${defs}</defs>` : '') +
    `<rect width="960" height="640" fill="${paper}"/>` +
    painting(stage, {halfway, mistake}) + (stage < 8 ? preparedBrow : '') + (showOutline ? sketch(stage ? .54 : 1) : '') +
    `<g font-family="system-ui,sans-serif">${guide}</g></svg>`)
}

const references = Array.from({length: finalStage + 1}, (_, index) => image(index))
const surfaces = references.map((reference, stage) => stage < 3 ? image(stage, {showSketch: false}) : reference)

export const eye = {
  id: 'eye-profile-daylight',
  background: paper,
  overview: masterImage,
  palette,
  lineArt,
  segments: [
    segment(1, 'eye-base', 'Fill around the opening', [
      action(1, ['M323 232Q433 145 595 232', [228, 183, 367, 188], 'Fill over the lid'],
        'Fill above the eye', 'Lay a band of peach above the opening and around the lid fold. Keep the pointed outer corner clear.',
        'pen', 'large', 80, 'peach', 'The skin above the eye is peach. The lower lid and cheek are still bare paper.'),
      action(1, ['M372 529Q525 521 681 350', [761, 425, 650, 380], 'Join at the corner'],
        'Join around the lower lid', 'Use overlapping strokes below the curve and join them around the pointed corner. Lift as you reach the surrounding paper.',
        'pen', 'large', 65, 'peach'),
    ], ['The eye sits between two pieces of skin that wrap around one opening.',
      'An open wedge framed by one connected field of peach.',
      'Brushing across the pointed outer corner.',
      'You can follow both lid edges without a break.']),

    segment(2, 'eye-lid-planes', 'Block the lid planes', [
      action(2, ['M348 256Q410 213 505 249', [220, 215, 400, 236], 'Keep the mound broad'],
        'Give the upper lid its light', 'Brush ivory over the raised upper lid, between the fold and the lashes. Leave a strip of peach below so the lid can turn down.',
        'soft', 'large', 78, 'cream', 'The raised lid reads as a light plane. The skin under the eye still has its base color.'),
      action(2, ['M466 515Q604 471 684 365', [756, 468, 608, 443], 'Turn under the rim'],
        'Block the lower turn', 'Place dusty rose below the lower lid. Sweep toward the outer corner and leave a thin strip of peach along the rim.',
        'soft', 'medium', 63, 'rose'),
    ], ['The raised upper lid faces the window. The lower plane slopes away beneath the rim.',
      'A wide pale mound over the eye and a muted wedge below.',
      'Giving both lid planes the same brightness.',
      'You can see the fold, upper lid and lower plane from a distance.'], [], [['Light direction', lighting]]),

    segment(3, 'eye-soften-fold', 'Round the skin around the eye', [
      action(3, ['M444 179Q434 202 430 228', [222, 165, 438, 203], 'Cross the fold'],
        'Soften across the fold', 'Use short blending strokes across the fold, working from the front of the eyelid toward the corner. Leave a narrow, quiet seam where the skin overlaps.',
        'blend', 'medium', 69, ['cream', 'peach', 'rose'], 'The fold and upper lid are blended. The lower lid still has its blocked shadow.'),
      action(3, ['M567 451Q585 476 613 483', [719, 501, 584, 473], 'Blend into skin'],
        'Feather the lower shadow out', 'Start inside the dusty rose plane and pull toward the peach. Lift early at the lower edge of the rim to keep its thin turn visible.',
        'blend', 'large', 86, ['rose', 'peach']),
    ], ['The upper and lower lids curve around the eyeball. Soft transitions show that turn.',
      'A narrow seam above a rounded lid and a broad turn below the eye.',
      'Blending through either edge of the eye opening.',
      'The skin turns gradually while the eye opening stays clear.'], [], [['Edge map', edges]]),

    segment(4, 'eye-white', 'Paint the eye white', [
      action(4, ['M581 351Q533 381 471 400', [749, 392, 529, 382], 'Fill the widest part'],
        'Set a shell pink base', 'Fill the broad wedge from the outer corner toward the front. Keep the first passes quiet so the white can sit back under the lids.',
        'pen', 'medium', 43, 'white', 'The broad wedge beside the outer corner has shell pink. The strip at the front is still bare.'),
      action(4, ['M373 353Q405 404 449 427', [225, 421, 410, 407], 'Fill and round the front'],
        'Carry pink into the front', 'Continue to the front boundary. With light pressure, lay shell pink over the middle and leave a warmer sliver under it by the lower rim.',
        'soft', 'medium', 52, 'white'),
    ], ['The eye white is curved and tucked under the lid. Its soft pink preserves room for a bright reflection later.',
      'A pale pink wedge with a soft rise in value through the middle.',
      'Filling with white paint straight from the lightest swatch.',
      'The white reads as a round surface held inside the lid edges.'], [
      ['The eye white looks like paper', 'Restore shell pink over the wedge. Keep the lightest pink inside the opening, and round down near the outer corner.', 'white'],
    ]),

    segment(5, 'eye-iris', 'Place the iris in profile', [
      action(5, ['M397 315Q414 393 395 474', [212, 366, 396, 382], 'Keep this shape narrow'],
        'Block the narrow iris', 'Paint a slim, upright wedge at the front of the opening. Let the upper lid cut across the top and follow the curve in as the iris meets the lower lid.',
        'pen', 'medium', 29, 'iris', 'A narrow brown iris sits at the front. It has no pupil or amber accent yet.'),
      action(5, ['M391 347Q400 376 392 414', [205, 307, 392, 360], 'Stretch the pupil vertically'],
        'Set in the long pupil', 'Place the short, tapered pupil near the front edge in deep burgundy. Leave room beside it for lighter iris color.',
        'pen', 'small', 11, 'dark'),
      action(5, ['M405 423Q408 456 395 484', [210, 497, 401, 460], 'Lift the lower iris'],
        'Warm the lower iris', 'Use a light amber pass from the edge of the pupil toward the lower turn. Stop before it becomes an even stripe around the pupil.',
        'soft', 'small', 26, 'gold'),
    ], ['From the side, a circular iris and pupil appear compressed. Most of the eye white sits behind them.',
      'A slim iris at the front, with a dark vertical pupil and a warmer lower turn.',
      'Centering a round iris in the opening.',
      'You can tell which way the eye faces from its silhouette.'], [
      ['The iris looks front-facing', 'Narrow the iris from its right edge. Keep the thin pupil near the front while leaving more of the white visible toward the corner.', 'round-iris'],
    ]),

    segment(6, 'eye-cast-shadow', 'Cast the upper lid shadow', [
      action(6, ['M365 319Q415 304 471 316', [183, 249, 412, 313], 'Connect across the iris'],
        'Start under the lid at the iris', 'Lay rose mauve just beneath the upper lid. Draw it through the top of the iris and overlap onto the adjacent eye white.',
        'soft', 'small', 32, 'shade', 'The shadow crosses the iris and touches the lid. The white close to the outer corner still has its earlier values.'),
      action(6, ['M475 316Q551 335 617 352', [739, 306, 551, 337], 'Taper to the corner'],
        'Carry the shadow toward the corner', 'Run the soft brush along the underside of the lid toward the corner. Lift to taper the band and keep the lower edge soft.',
        'soft', 'small', 33, 'shade'),
    ], ['The upper lid interrupts daylight from above. Its shadow starts at the lid and eases into the curved surface below.',
      'One connected band across the iris and white, with a soft lower edge.',
      'A bright gap at the lid or a dark band at the lower rim.',
      'The upper lid sits in front and the center of the eye still has light.'], [
      ['The shadow floats below the lid', 'Bring the darkest part up against the lid. Use a short sweep of rose mauve to remove the gap and feather down.', 'floating'],
    ], [['Light direction', lighting]]),

    segment(7, 'eye-rim', 'Show the lower lid thickness', [
      action(7, ['M351 530Q368 514 413 504', [209, 549, 380, 515], 'Catch the shelf of the rim'],
        'Catch light on the front rim', 'Place a thin warm-ivory stroke over the pink shelf just below the iris. Let the rising line follow the eye opening.',
        'pen', 'small', 6, 'cream', 'A small light traces the front of the rim. The outer half still has its darker pink edge.'),
      action(7, ['M433 500Q528 463 586 393', [698, 470, 519, 453], 'Lift before the corner'],
        'Taper along the lower lid', 'Carry the mark toward the outer corner with coral pink and light pressure. Lift before the two lids meet.',
        'pen', 'small', 5, 'rim'),
    ], ['The lower rim is a thin surface with enough thickness to catch light as it turns up.',
      'A small bright run under the iris that gets quieter toward the corner.',
      'Giving the whole eye a continuous bright outline.',
      'The lower lid has thickness and the corner stays subdued.'], [
      ['The rim looks like an outline', 'Break the bright line before the corner. Keep the lightest touch under the iris and let the pink return farther along.', 'outline'],
    ], [['Edge map', edges]]),

    segment(8, 'eye-lashes', 'Shape the upper and lower lashes', [
      action(8, ['M372 288Q307 335 244 297', [167, 256, 289, 311], 'Sweep from the roots'],
        'Sweep the upper groups', 'Start near the front of the upper lid with a small cluster. Sweep each lash out and lift, then use shorter turns toward the far corner.',
        'pen', 'small', 5, 'dark', 'The upper groups and their roots are in place. Add the lighter flicks at the lower edge.'),
      action(8, ['M442 489 Q458 484 468 495', [593, 531, 453, 489], 'Lift the lower tip'],
        'Taper the lower lashes', 'Pick warm lash brown. Start at the lower rim near the iris, pull a short flick down and away, and lift early so the lower tips stay lighter and shorter.',
        'pen', 'small', 4, 'lower-lash'),
    ], ['The lashes follow the lid around the eye. Most of the dark is at the roots, and the tips taper into the surrounding value.',
      'Strong upper groups and short, lighter flicks on the lower edge.',
      'Giving the lower lashes the same thickness and length as the upper ones.',
      'The upper groups connect to the lid and the lower flicks taper into the skin.'], [
      ['The roots read as a heavy band', 'Lift some width from the thickest parts and redraw the tips in tapered clusters.', 'mascara'],
    ]),

    segment(9, 'eye-reflections', 'Finish the light accents', [
      action(9, ['M355 252Q396 217 450 229', [207, 178, 394, 232], 'Brush a broad sheen'],
        'Lift the sheen on the lid', 'Skim a short ivory stroke over the front of the raised lid, then soften the tail. Keep the fold and the lash roots untouched.',
        'soft', 'small', 29, 'cream', 'The upper lid has its soft daylight sheen. The eye still has no catchlight.'),
      action(9, ['M342 308L381 327', [197, 358, 382, 329], 'Place a slim reflection'],
        'Touch in the catchlight', 'Place a short upright ivory dab high on the narrow iris. Keep it slim so the pupil and amber stay visible.',
        'pen', 'small', 6, 'cream'),
    ], ['Skin spreads reflected light into a soft sheen. The moist surface of the eye shows a smaller, sharper reflection called a catchlight.',
      'A soft glow on the eyelid and a small sharp point in the eye.',
      'Making the reflection large enough to hide the pupil.',
      'You can see the profile and lid shapes before you notice the gloss.'], [
      ['The reflection covers the iris', 'Erase back to a small upper dab. Leave amber and the pupil visible around it.', 'flash'],
    ], [['Light direction', lighting]]),
  ],
}
