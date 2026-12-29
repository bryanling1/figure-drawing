const paper = '#fde9da'
const masterImage = new URL('./nose-reference.webp', import.meta.url).href

// SVGs used as <img> cannot load external resources. Embed the cached WebP
// once per SVG wherever a teaching overlay needs the original paint.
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

// All construction paths and diagrams use the approved crop's 960 × 640 viewBox.
const bridge = 'M486 27 C470 124 423 189 356 254 C290 317 221 344 214 393 C211 400 212 407 213 414'
const underside = 'C222 467 281 492 323 521 C346 537 354 552 362 573'
const contour = bridge + underside
const wingLine = 'M595 362 C630 460 620 508 524 532'
const nostril = 'M353 472 C368 452 448 462 475 496 C448 496 408 464 353 472Z'
const footprint = contour +
  ' C430 609 573 575 665 498 C748 428 753 310 713 236 C674 165 748 131 719 76 C695 30 616 9 548 4 Q509 3 486 27Z'
const upperHalf = 'M0 0H960V316 C747 305 615 291 501 296 C377 302 255 308 0 342Z'
const lowerHalf = 'M0 342 C255 308 377 302 501 296 C615 291 747 305 960 316V640H0Z'

function path(data, fill, extra = '') {
  return `<path d="${data}" fill="${fill}" ${extra}/>`
}

function line(data, color, width, extra = '') {
  return path(data, 'none', `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}`)
}

function spot(cx, cy, rx, ry, color, opacity, rotation = 0) {
  const id = `wash-${cx}-${cy}`
  return `<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset=".52" stop-color="${color}" stop-opacity="${opacity * .64}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})" transform="rotate(${rotation} ${cx} ${cy})"/>`
}

const blur = (id, radius) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${radius}"/></filter>`
const contourPencil = '<linearGradient id="contour-pencil" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c9755c" stop-opacity=".2"/><stop offset=".22" stop-color="#bd6451"/><stop offset=".91" stop-color="#a65a54"/><stop offset="1" stop-color="#c9755c" stop-opacity=".2"/></linearGradient>'
const art = (extra = '') => `<use href="#master" ${extra}/>`
const profile = content => `<g mask="url(#painted-profile)">${content}</g>`
const blockProfile = content => profile(`<g mask="url(#block-edge)">${content}</g>`)
const upper = content => `<g clip-path="url(#upper)">${content}</g>`
const lower = content => `<g clip-path="url(#lower)">${content}</g>`

const definitions = [
  master ? `<image id="master" href="${master}" width="960" height="640"/>` : '',
  '<linearGradient id="profile-fade"><stop offset=".43" stop-color="#fff"/><stop offset=".72" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>',
  `<mask id="painted-profile" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="640">${path(footprint, 'url(#profile-fade)')}</mask>`,
  '<linearGradient id="vertical-fade" x2="0" y2="1"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".16" stop-color="#fff"/><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>',
  '<mask id="block-edge" mask-type="alpha"><rect width="960" height="640" fill="url(#vertical-fade)"/></mask>',
  `<clipPath id="upper">${path(upperHalf, 'white')}</clipPath>`,
  `<clipPath id="lower">${path(lowerHalf, 'white')}</clipPath>`,
  blur('edge-soft', 4),
  blur('broad-soft', 8),
  blur('wash-soft', 12),
  blur('form-soft', 2),
  blur('finish-soft', 5),
  '<linearGradient id="blocked-bridge" x1="0" y1="0" x2="1" y2=".27"><stop stop-color="#dfaba9"/><stop offset="1" stop-color="#dfaba9" stop-opacity="0"/></linearGradient>',
  contourPencil,
  '<linearGradient id="floating-shadow" x1="0" y1="0" x2=".77" y2="1"><stop stop-color="#b06e83"/><stop offset="1" stop-color="#b06e83" stop-opacity="0"/></linearGradient>',
  '<marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1L7 4 1 7" fill="none" stroke="#394950" stroke-width="1.25" stroke-linecap="round"/></marker>',
].join('')

function sketch(faint = false) {
  return `<g opacity="${faint ? .46 : .91}">` +
    line(contour, 'url(#contour-pencil)', 2.3) +
    line(wingLine, '#b47c89', 1.8, 'stroke-dasharray="23 7 14 7" opacity=".65"') +
    line(nostril, '#a65a54', 1.55) + '</g>'
}

const base = '<rect width="960" height="640" fill="#f4c4ae"/>'
const broadLight = spot(377, 243, 76, 229, '#fff1da', .78, 38)
const broadSide = spot(531, 230, 121, 251, '#dfa2a4', .72, 25)
const upperBlock = path('M547 33 C558 154 468 220 435 291 Q448 322 490 314 C508 245 583 210 626 123 Q669 64 620 33Z', 'url(#blocked-bridge)', 'opacity=".88"')
const lowerBlock = path('M490 314 Q486 365 537 384 Q572 398 582 443 Q607 503 530 536 Q451 568 360 565 Q336 532 303 514 Q242 475 221 438 Q282 478 329 450 Q380 417 407 374 Q444 316 490 314Z', '#cb8ea1', 'opacity=".67"')

function blockIn(stage, halfway, mistake) {
  let painted = stage === 1 && halfway ? upper(base) : base
  if (stage >= 2) painted += broadLight + (stage === 2 && halfway ? '' : broadSide)
  if (stage === 3) painted += upperBlock + (halfway ? '' : lowerBlock)
  if (mistake === 'slab') painted += path('M543 25L588 58 605 215 555 392 581 485 484 547 362 567 315 520 253 478 213 418 228 360 388 237Z', '#b77b93', 'opacity=".87"')
  return painted
}

// Covering a local passage preserves the surrounding brushwork. Each action
// lifts only its own veil, exposing the paint already present in the master.
const lift = {
  castNear: path('M238 432 Q286 449 348 484 Q367 505 368 532 Q318 520 276 488 Q248 468 238 432Z', '#f2b5aa', 'filter="url(#broad-soft)" opacity=".82"'),
  castTail: spot(426, 546, 100, 31, '#eeb6ad', .83, -8),
  nostrilNear: line('M353 473 Q377 463 407 470', '#eda9a1', 36, 'filter="url(#broad-soft)"'),
  nostrilFar: line('M400 470 Q441 472 475 495', '#e0a0a9', 37, 'filter="url(#broad-soft)"'),
  tipTint: spot(293, 421, 72, 40, '#f7c4b3', .85, -21),
  wingTint: spot(493, 428, 73, 56, '#eab8b0', .62, 15),
  underBounce: spot(396, 511, 43, 24, '#d6919e', .36, 8),
  wingBounce: spot(486, 508, 49, 24, '#ca8caa', .35, -24),
  bridgeSheen: line('M526 0 C490 138 444 203 367 278 Q304 334 239 384', '#f6d1bf', 50, 'filter="url(#wash-soft)"'),
  tipSheen: line('M329 345 Q308 365 279 377', '#f8c9b5', 36, 'filter="url(#broad-soft)"'),
}

const finishZones = {
  tip: 'M213 393 Q207 417 230 447',
  base: 'M312 515 Q350 539 359 566',
}

function softenFinish(curve) {
  return `<mask id="finish" mask-type="alpha">${line(curve, '#fff', 17, 'filter="url(#edge-soft)"')}</mask>` +
    art('filter="url(#finish-soft)" mask="url(#finish)"')
}

function covered(stage, halfway, featureStage, first, second) {
  if (stage < featureStage) return first + second
  return stage === featureStage && halfway ? second : ''
}

function heldPassages(stage, halfway, floatingCast) {
  const cast = floatingCast ? lift.castNear + lift.castTail : covered(stage, halfway, 5, lift.castNear, lift.castTail)
  return profile(cast +
    covered(stage, halfway, 6, lift.nostrilNear, lift.nostrilFar) +
    covered(stage, halfway, 7, lift.tipTint, lift.wingTint) +
    covered(stage, halfway, 8, lift.underBounce, lift.wingBounce) +
    covered(stage, halfway, 9, lift.bridgeSheen, lift.tipSheen))
}

const repairs = {
  float: path('M389 518 Q438 498 483 526 Q516 543 533 556 Q465 569 410 554 Q385 541 389 518Z', 'url(#floating-shadow)', 'filter="url(#edge-soft)"'),
  blur: spot(313, 481, 68, 30, '#f4c4ae', .9, 34),
  ridge: line('M529 118 Q488 212 405 303', '#ad7484', 8, 'opacity=".85"'),
  hole: path('M344 473 C371 443 450 455 483 494 Q487 522 418 496 Q364 503 344 473Z', '#813d3a'),
  rouge: path('M226 395 Q296 369 358 404 Q455 402 540 425 L547 468 Q447 474 353 446 Q292 451 242 446Z', '#de8079', 'filter="url(#edge-soft)" opacity=".78"'),
  ring: line('M290 480 Q355 517 402 536 Q455 545 518 517', '#ffe1c6', 7),
  stripe: line('M502 86 Q448 235 336 326 Q281 361 243 405', '#fff5de', 10, 'opacity=".93"'),
  ink: line(contour, '#723b39', 7) + line(wingLine, '#723b39', 6),
}

function blockFallback() {
  return blockProfile(base + broadLight + broadSide +
    spot(510, 407, 122, 155, '#db9cb0', .74, -21) +
    spot(365, 499, 133, 45, '#d48692', .64, 24))
}

function painting(stage, halfway, mistake, showSketch) {
  if (stage === 0) return showSketch ? sketch() : ''
  if (stage < 4) return blockProfile(blockIn(stage, halfway, mistake)) + (showSketch ? sketch(true) : '')

  const finishedSurface = master ? art(stage === 4 ? 'filter="url(#form-soft)"' : '') : blockFallback()
  const softSurface = finishedSurface + (master && (stage < 10 || halfway)
    ? softenFinish((stage < 10 ? finishZones.tip + ' ' : '') + finishZones.base)
    : '') + heldPassages(stage, halfway, mistake === 'float')
  if (stage === 4 && halfway) return upper(softSurface) + lower(blockProfile(blockIn(3, false)) + (showSketch ? sketch(true) : ''))

  return softSurface + (repairs[mistake] ? profile(repairs[mistake]) : '')
}

const arrow = data => line(data, '#394950', 2.05, 'marker-end="url(#arrow)" opacity=".94"')

function label(caption, x, y, tx, ty) {
  const from = tx > x ? x + 13 : x - 13
  return line(`M${from} ${y - 5}L${tx} ${ty}`, '#394950', 1.45, 'opacity=".85"') +
    `<circle cx="${tx}" cy="${ty}" r="3.1" fill="#394950" stroke="#fff8e9" stroke-width="1.1"/>` +
    `<text x="${x}" y="${y}" text-anchor="${tx > x ? 'end' : 'start'}" font-size="19" font-weight="650" fill="#34464c" paint-order="stroke" stroke="#fff8e9" stroke-width="5" stroke-linejoin="round">${caption}</text>`
}

const labels = label('Bridge', 323, 172, 408, 199) +
  label('Tip', 161, 406, 235, 404) +
  label('Nostril', 240, 551, 395, 475) +
  label('Wing', 664, 465, 547, 465)

const edgeMap = line('M246 353 Q195 393 221 439', '#394950', 2.6) +
  label('Firm contour', 155, 364, 225, 379) +
  line('M519 230 Q484 294 452 321', '#394950', 2.6, 'stroke-dasharray="9 5"') +
  label('Soft turn', 627, 247, 501, 268) +
  line('M704 294 Q727 359 700 425', '#394950', 2.6, 'stroke-dasharray="2 8"') +
  label('Lost edge', 812, 346, 714, 352)

const lightMap = arrow('M208 209L272 270') + arrow('M244 168L316 234') +
  label('Soft daylight', 185, 146, 240, 166) +
  label('Facing the light', 210, 323, 321, 314) +
  label('Turns away', 683, 344, 577, 360)

const points = {
  '1a': ['M510 100 Q447 237 380 289', [341, 215, 461, 195], 'Fill the bridge'],
  '1b': ['M238 400 Q324 432 543 451', [214, 508, 328, 436], 'Join the tip and wing'],
  '2a': ['M469 149 Q409 239 349 290', [316, 220, 412, 235], 'Keep light broad'],
  '2b': ['M578 156 Q529 228 525 303', [677, 234, 535, 232], 'Glaze the side'],
  '3a': ['M544 144 Q492 223 473 290', [355, 263, 482, 260], 'Block the turn'],
  '3b': ['M251 462 Q357 548 522 512', [593, 563, 486, 526], 'Join the underside'],
  '4a': ['M524 176 Q485 237 462 290', [350, 267, 462, 290], 'Lift here'],
  '4b': ['M495 320 Q449 369 386 416', [633, 376, 449, 366], 'Round the lower turn'],
  '5a': ['M257 450 Q285 478 338 504', [181, 484, 285, 478], 'Anchor here'],
  '5b': ['M348 516 Q431 559 505 535', [602, 574, 464, 545], 'Soften the tail'],
  '6a': ['M353 472 Q377 459 402 467', [228, 530, 367, 469], 'Darkest here'],
  '6b': ['M405 468 Q449 471 474 495', [577, 498, 459, 484], 'Taper it out'],
  '7a': ['M251 403 Q284 439 330 430', [177, 466, 272, 420], 'Glaze the tip'],
  '7b': ['M464 395 Q518 410 549 445', [676, 440, 526, 424], 'Tint the wing'],
  '8a': ['M368 503 Q399 516 426 512', [257, 557, 398, 511], 'Light below'],
  '8b': ['M456 524 Q494 519 520 504', [630, 536, 493, 516], 'Keep it dim'],
  '9a': ['M478 138 Q423 232 348 291', [274, 250, 386, 253], 'Cream along the slope'],
  '9b': ['M324 350 Q301 372 279 377', [190, 330, 306, 361], 'Brightest here'],
  '10a': ['M213 394 Q213 420 227 443', [149, 408, 214, 420], 'Taper the contour'],
  '10b': ['M315 517 Q348 538 358 562', [457, 590, 351, 546], 'Lift early'],
}

function technique(key) {
  const [curve, coordinates, caption] = points[key] ?? []
  return curve ? arrow(curve) + label(caption, ...coordinates) : ''
}

const svgOpen = '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">'
const svgImage = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
const lineArt = svgImage(svgOpen + '<defs>' + contourPencil + '</defs>' + sketch() + '</svg>')

export function noseArt(stage, {overlay, halfway = false, mistake, showSketch = true} = {}) {
  const guide = overlay === 'labels' ? labels :
    overlay === 'edges' ? edgeMap :
    overlay === 'light' ? lightMap : technique(overlay)
  // The first stages use a matching paper tone. The master carries its own
  // paper and can sit directly under later masks and the annotation layer.
  return svgOpen + '<defs>' + (stage === 0 && !overlay ? contourPencil : definitions) + '</defs>' +
    '<rect width="960" height="640" fill="' + paper + '"/>' +
    '<g font-family="system-ui,sans-serif">' + painting(stage, halfway, mistake, showSketch) + guide + '</g></svg>'
}

export function noseImage(stage, options) {
  if (stage === 10 && !Object.values(options ?? {}).some(Boolean)) return masterImage
  return svgImage(noseArt(stage, options))
}

const references = Array.from({length: 11}, (_, stage) => noseImage(stage))
const surfaces = references.map((reference, stage) => stage < 4 ? noseImage(stage, {showSketch: false}) : reference)
const palette = [
  {id: 'peach', label: 'Base peach', color: '#f4c4ae', why: 'A mid-value peach leaves room for light and shadow.'},
  {id: 'light', label: 'Warm cream', color: '#fff1da', why: 'Daylight is strongest along the bridge and tip.'},
  {id: 'bounce', label: 'Muted apricot', color: '#efb5a9', why: 'Warm light bouncing into shadow picks up the color of nearby skin.'},
  {id: 'rose', label: 'Warm rose', color: '#de8e87', why: 'A glaze warms the front of the tip and wing.'},
  {id: 'side', label: 'Dusty rose', color: '#dfaba9', why: 'The side of the bridge faces away from the strongest light.'},
  {id: 'form', label: 'Mauve rose', color: '#cb8ea1', why: 'The underside turns farther from the daylight.'},
  {id: 'cast', label: 'Muted mauve', color: '#b77486', why: 'The projecting tip blocks light from reaching the nose base.'},
  {id: 'dark', label: 'Red brown', color: '#a65349', why: 'The nostril receives the least light.'},
]

function color(id) {
  return palette.find(swatch => swatch.id === id)
}

function halfwayArtwork(stage, key, caption) {
  return {image: noseImage(stage, {halfway: true, overlay: key}), caption}
}

function paintAction(stage, key, title, copy, tool, size, diameter, pigmentId, halfwayCaption) {
  return {
    title, copy, tool, size, diameter, color: color(pigmentId).color,
    image: noseImage(stage === 4 ? 3 : stage, {overlay: key}),
    halfway: halfwayCaption ? halfwayArtwork(stage, key, halfwayCaption) : undefined,
  }
}

function mixAction(key, title, copy, size, diameter, strength, ids, halfwayCaption) {
  return {
    title, copy, tool: 'blend', size, diameter, strength, sources: ids.map(color),
    image: noseImage(3, {overlay: key}),
    halfway: halfwayCaption ? halfwayArtwork(4, key, halfwayCaption) : undefined,
  }
}

function repair(stage, id, title, copy) {
  return {title, copy, image: noseImage(stage, {mistake: id})}
}

function segment(stage, id, title, actions, why, lookFor, avoid, finishedWhen, repairs = []) {
  const analysis = [{label: 'Landmarks', image: noseImage(stage - 1, {overlay: 'labels'})}]
  if (stage === 2 || stage === 5 || stage === 9) analysis.push({label: 'Light direction', image: noseImage(stage, {overlay: 'light'})})
  if (stage === 4) analysis.push({label: 'Edge map', image: noseImage(stage - 1, {overlay: 'edges'})})
  return {
    id, title, start: references[stage - 1], target: references[stage],
    startSurface: surfaces[stage - 1], targetSurface: surfaces[stage],
    actions, why, lookFor, avoid, finishedWhen, analysis, repairs,
  }
}

const stages = [
  segment(1, 'base', 'Lay in the base', [
    paintAction(1, '1a', 'Fill the bridge', 'Use overlapping peach strokes down the sloping bridge. Start in the middle and use lighter pressure near the silhouette.',
      'pen', 'large', 52, 'peach', 'The upper bridge is filled. The tip and wing are still just an outline.'),
    paintAction(1, '1b', 'Join the tip and wing', 'Follow the curve around the tip, then fill toward the wing. Keep the outside contour smooth as you tuck paint into the underside.',
      'pen', 'medium', 29, 'peach'),
  ], 'A single middle value establishes the shape and gives later light and shadow a common starting point.',
  'One continuous peach shape from the bridge to the tip and wing.',
  'Small gaps between patches of paint.',
  'The bridge and tip connect, and the outline is easy to follow.'),

  segment(2, 'ambient', 'Lay in broad color', [
    paintAction(2, '2a', 'Glaze the lit side', 'Feather two light passes of cream along the side of the bridge facing the light. Start a brush-width inside the outline.',
      'soft', 'large', 113, 'light', 'Only the lit bridge has a cream glaze. The side, tip and underside are still flat peach.'),
    paintAction(2, '2b', 'Turn the side toward rose', 'Start farther right and sweep down toward the attachment. Keep the dusty rose thin enough for the peach to show through.',
      'soft', 'large', 104, 'side'),
  ], 'A glaze is a thin coat that lets the color underneath show. Broad color shifts set the lighting before the smaller shadows.',
  'Cream and dusty rose remain visible through the peach.',
  'Building either color to a solid patch.',
  'You can see a pale bridge and a rosier side from a distance.'),

  segment(3, 'form-shadow', 'Block the form shadows', [
    paintAction(3, '3a', 'Block the bridge turn', 'Use adjoining strokes to draw the shadow side as one curved shape. Narrow it as it approaches the tip.',
      'pen', 'large', 52, 'side', 'Only the upper turn is blocked. The lower bridge, tip, underside and wing keep their earlier color.'),
    paintAction(3, '3b', 'Connect the underside', 'Use the firm mauve-rose preset along the lower turn and underside. Begin below the tip, then carry the shape under the wing.',
      'pen', 'medium', 32, 'form'),
  ], 'A form shadow starts where the surface turns away from the light. The tip interrupts the bridge shadow before it joins the underside.',
  'A light-facing tip with a clear darker shape beneath.',
  'A single flat band across the bridge and tip.',
  'The planes read as three broad shapes even with sharp joins.',
  [repair(3, 'slab', 'The shadow covers the tip', 'Erase the block over the projecting tip to recover its peach. Rejoin the shadow along the lower edge only.')]),

  segment(4, 'soften', 'Soften the shadows', [
    mixAction('4a', 'Soften the upper bridge', 'Make two or three light overlapping passes across the upper bridge shadow. Lift halfway down at the marker.',
      'large', 120, .25, ['light', 'side'], 'The upper bridge is soft. The lower turn, tip and underside still have their sharp starting shapes.'),
    mixAction('4b', 'Round the lower bridge', 'Use short strokes across the lower turn toward the tip. Ease off before you reach the shadow underneath and keep the nostril clear.',
      'small', 50, .20, ['peach', 'form']),
  ], 'A gradual value change shows the bridge turning away from the light.',
  'The tip projects forward and the bridge reads as one round form.',
  'Dragging the underside or the nostril dark upward into the tip.',
  'The bridge looks rounded and the underside still has a clear boundary.',
  [
    repair(4, 'blur', 'The underside fades away', 'Restore its shape with the firm mauve-rose brush. Use Fine Blend just along the upper transition and lift early.'),
    repair(4, 'ridge', 'A stripe cuts across the bridge', 'Work across the join in short strokes that pick up both colors. Stop as soon as the edge becomes gradual.'),
  ]),

  segment(5, 'cast-shadow', 'Place the cast shadow', [
    paintAction(5, '5a', 'Anchor the shadow under the tip', 'Use muted mauve to draw a short curved shadow where the tip blocks daylight. Keep the first few strokes close to the form.',
      'pen', 'medium', 24, 'cast', 'The shadow starts under the projecting tip. The tail toward the face is still missing.'),
    paintAction(5, '5b', 'Let the tail taper down and right', 'Continue from the attached end in one or two light sweeps. Lift along the way so the tail softens into the face.',
      'soft', 'small', 43, 'cast'),
  ], 'The tip interrupts rays arriving from above left. The cast shadow is sharpest close to the tip and softens as the gap to the surface grows.',
  'A sharper attached start and a softer tail down and right.',
  'Leaving a bright gap between the tip and the start of the shadow.',
  'The shadow gives the tip depth without reading as a line across the skin.',
  [repair(5, 'float', 'A bright gap splits the shadow', 'Connect the shadow beneath the tip with the firm mauve preset. Keep the far end soft.')]),

  segment(6, 'contact', 'Deepen the contact darks', [
    paintAction(6, '6a', 'Darken inside the nostril', 'Place red brown under the upper rim of the nostril. Follow its short curve, starting closest to the tip.',
      'pen', 'small', 12, 'dark', 'The near end of the nostril is deepened. The far end is still faint.'),
    paintAction(6, '6b', 'Taper the nostril crease', 'Carry the red brown along the narrow end beneath the wing. Press lightly and lift as the curve turns down.',
      'pen', 'small', 8, 'dark'),
  ], 'Contact darks form where closely spaced surfaces block light. Keeping them narrow makes the wing sit inside the larger form.',
  'The nostril has the deepest value. The crease is softer and smaller.',
  'Filling the entire base with red brown.',
  'The opening reads clearly and the wing still feels rounded.',
  [repair(6, 'hole', 'The nostril becomes a flat hole', 'Erase a sliver from its lower edge. Leave the darkest color tucked under the upper edge and taper it out.')]),

  segment(7, 'warmth', 'Glaze warmth into the skin', [
    paintAction(7, '7a', 'Warm the tip', 'Glaze warm rose around the lower half of the bulb with one light curved pass. Leave the light-facing top pale.',
      'soft', 'medium', 68, 'rose', 'The tip has a transparent rose tint. The wing and bridge are still as they were.'),
    paintAction(7, '7b', 'Echo the warmth on the wing', 'Make one smaller pass around the curve of the wing. Keep the nostril and wing crease clear.',
      'soft', 'small', 46, 'rose'),
  ], 'A small amount of rose makes the skin feel alive. The pale lit planes hold the lighting together.',
  'Peach still shows through, especially near the highlight.',
  'Joining the warm accents into a stripe.',
  'Tip and wing look related, with a quieter change of color between them.',
  [repair(7, 'rouge', 'The tint reads as a band', 'Erase through the center of the band. Add warmth in two smaller passes that follow the tip and wing separately.')]),

  segment(8, 'reflected-light', 'Add reflected light', [
    paintAction(8, '8a', 'Lift the underside gently', 'With light pressure, skim muted apricot along the turn below the nostril. Leave the deep center of the opening intact.',
      'soft', 'small', 29, 'bounce', 'A little reflected light lifts the skin below the nostril. The wing still has its original shadow.'),
    paintAction(8, '8b', 'Catch the lower wing', 'Add one softer, shorter pass just under the wing. Let it end well before the outer edge.',
      'soft', 'small', 24, 'bounce'),
  ], 'Light bouncing up from nearby skin can warm the shadow. The effect stays weaker than the direct light on the tip.',
  'A subtle warm lift inside the shadow family.',
  'Outlining the underside with a bright rim.',
  'You can still group the underside as one shadow when you squint.',
  [repair(8, 'ring', 'The bounce reads as a bright rim', 'Use the eraser to break the rim. Reapply muted apricot inside the shadow in two light touches.')]),

  segment(9, 'highlight', 'Place the highlights', [
    paintAction(9, '9a', 'Brush the bridge sheen', 'Glaze cream along the light-facing slope, just inside the colored contour. Leave a little peach where the tip rounds forward.',
      'soft', 'small', 28, 'light', 'A narrow glow follows the bridge. The tip and wing have no new highlights yet.'),
    paintAction(9, '9b', 'Give the tip the brightest touch', 'Add a short cream stroke across the upper tip, just inside the light edge. Lift to leave a pointed end.',
      'soft', 'small', 25, 'light'),
  ], 'A small bright spot brings the rounded tip forward. A weaker sheen along the bridge makes the two forms distinct.',
  'A bright small tip and a longer, quieter bridge sheen.',
  'Drawing one bright stripe from bridge to tip.',
  'The eye lands first on the light-facing tip.',
  [repair(9, 'stripe', 'The highlight looks like a stripe', 'Erase a short gap between the bridge and tip. Reapply a softer cream touch at each end.')]),

  segment(10, 'accents', 'Finish with small accents', [
    paintAction(10, '10a', 'Sharpen the turn at the tip', 'Trace the short turn where the tip curls under. Start lightly, press at the bend and lift into the existing colored edge.',
      'pen', 'small', 5, 'dark', 'The tip contour is crisp at its turn. The base contour is still soft.'),
    paintAction(10, '10b', 'Taper the base contour', 'Follow the short inward curl below the nostril with a fine stroke. Lift early so the end fades into the paper.',
      'pen', 'small', 4, 'dark'),
  ], 'Selective sharp edges give the painting focus. Tapered marks follow the curves already established by the larger shapes.',
  'A few crisp marks around the tip and nostril, with soft transitions elsewhere.',
  'Tracing the entire perimeter in a dark line.',
  'The accents stay small enough that the big planes are still what you see first.',
  [repair(10, 'ink', 'A heavy line flattens the silhouette', 'Ease the heavy line back toward the local skin color. Keep the short accents at the tip and the inward curl.')]),
]

export const nose = {
  id: 'nose-profile-daylight',
  background: paper,
  palette,
  segments: stages,
  lineArt,
  overview: masterImage,
}
