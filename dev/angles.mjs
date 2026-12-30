import {neonCatchlight, neonCatchlightPass, neonIrisPass, neonIrisSwatches, neonReflectionReserve} from './eye-neon-iris.mjs'

// Eye shapes follow the bright edition. The darker editions sit lower in the crop.
const quarterOpening = 'M319 476 C323 412 326 354 350 326 C387 289 451 276 503 291 C569 307 635 330 687 338 C641 405 558 451 478 472 C407 490 352 491 318 510Q320 486 319 476Z'
const quarterIris = 'M349 324 C382 295 449 280 501 292 C526 366 469 474 397 480 C343 487 318 398 349 324Z'
const quarterLid = 'M333 319 C372 273 431 269 504 282 C578 294 640 324 704 319'
const quarterFold = 'M300 278 C335 216 407 196 467 202 C540 205 601 227 670 252'
const quarterBrowContext = 'M104 226 C133 89 280 40 421 23 C615 -1 808 69 902 151 Q887 170 854 159 C689 105 553 86 443 105 C287 126 182 179 123 242Z'
const upperRoots = 'M349 315 C387 284 451 278 505 290 Q621 322 721 319'
const upperFlicks = ['M370 284 Q345 261 329 211', 'M343 297 Q285 285 254 235', 'M314 320 Q244 333 198 287', 'M702 321 Q811 311 877 253']
const lowerFlicks = ['M455 478 Q481 472 501 482', 'M391 492 Q358 502 328 523']

const eyeLighting = {
  sun: {
    shift: 0, skin: ['#fbd1a5', '#efb89d', '#bd88b0'], fold: '#dc8a78',
    white: ['#b680a1', '#f5d6cc', '#fff0d8'], dot: [387, 326], irisShade: '#60292a',
    lower: {color: '#ab665c', label: 'Soft lash brown'},
    socket: 'Glaze rose violet over the far lid and cheek. Keep warm peach visible on the raised near lid.',
    reflection: 'Touch in one warm ivory oval on the upper near side of the pupil.',
  },
  rim: {
    shift: 21, skin: ['#d88b4a', '#9b4759', '#703054'], fold: '#9a5066',
    white: ['#714762', '#bd8590', '#f3b880'], dot: [387, 345], irisShade: '#53272a',
    lower: {color: '#873d52', label: 'Soft burgundy'},
    socket: 'Turn the socket in plum. Leave the near lid warmer and let the outside corner recede into wine.',
    reflection: 'Place one pale gold oval on the upper near side of the pupil.',
    rim: ['gold', 'gold'],
  },
  neon: {
    shift: 24, skin: ['#2d7a9b', '#b74b86', '#61417e'], fold: '#814875',
    white: ['#645077', '#a38db8', '#bce5ef'], dot: [389, 349], irisShade: '#462637',
    lower: {color: '#545487', label: 'Blue-violet lash'},
    socket: 'Lay violet around the lid. Keep the near side cool and add a softer orchid turn above the fold.',
    reflection: 'Place one blue-white oval on the upper near side of the pupil.',
    rim: ['cyan', 'cyan'],
  },
}

function quarterEye(light) {
  const setup = eyeLighting[light]
  const {shift, skin, fold, white, dot, irisShade} = setup
  const pathAt = d => d.replace(/(\d+) (\d+)/g, (_, x, y) => `${x} ${+y + shift}`)
  const opening = pathAt(quarterOpening)
  const iris = pathAt(quarterIris)
  const lidFold = pathAt(quarterFold)
  const [dotX, dotY] = dot
  const neon = light === 'neon'
  const reflectionReserve = neon && neonReflectionReserve('quarter-eye-neon')
  const violetIris = neon && neonIrisPass({
    shape: 'Fit the tilted iris close to the inner corner.',
    sweep: 'M343 367 Q339 435 389 483 Q455 496 485 419',
    pupil: 'M412 356 Q399 390 408 423',
    cyan: 'M347 365 Q337 419 369 476',
    pink: 'M496 348 Q505 414 452 477',
    undertone: 'M375 480 Q403 502 447 474',
    partial: 'M367 305 H462 V505 H368Z',
  })
  const socketPaint = `<defs>
    <radialGradient id="warm"><stop stop-color="${skin[0]}" stop-opacity=".94"/><stop offset="1" stop-color="${skin[0]}" stop-opacity="0"/></radialGradient>
    <radialGradient id="lid"><stop stop-color="${skin[1]}" stop-opacity=".9"/><stop offset="1" stop-color="${skin[1]}" stop-opacity="0"/></radialGradient>
    <radialGradient id="turn"><stop stop-color="${skin[2]}" stop-opacity=".92"/><stop offset="1" stop-color="${skin[2]}" stop-opacity="0"/></radialGradient>
    <linearGradient id="fold"><stop stop-color="${fold}" stop-opacity="0"/><stop offset=".31" stop-color="${fold}"/><stop offset=".64" stop-color="${fold}"/><stop offset="1" stop-color="${fold}" stop-opacity="0"/></linearGradient>
  </defs>
  <ellipse cx="496" cy="271" rx="428" ry="265" fill="url(#lid)"/>
  <ellipse cx="357" cy="292" rx="219" ry="261" fill="url(#warm)" transform="rotate(24 357 292)"/>
  <ellipse cx="674" cy="375" rx="339" ry="191" fill="url(#turn)" transform="rotate(-33 674 375)"/>
  <path d="${lidFold}" fill="none" stroke="url(#fold)" stroke-width="9" stroke-linecap="round"/>`
  const whitePaint = `<defs>
    <linearGradient id="white" x1=".65" y1="0" x2=".32" y2=".97">
      <stop stop-color="${white[0]}"/><stop offset=".53" stop-color="${white[1]}"/><stop offset="1" stop-color="${white[2]}"/>
    </linearGradient>
  </defs><path d="${opening}" fill="url(#white)"/>`
  const reserveCatchlight = `<defs><filter id="catchlight-reserve" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
    <ellipse cx="${dotX}" cy="${dotY}" rx="20" ry="25" transform="rotate(29 ${dotX} ${dotY})" fill="${irisShade}" filter="url(#catchlight-reserve)"/>`
  const notes = [
    'Turn the socket under the light', 'Shade the white of the eye', 'Build the amber iris',
    'Shape the upper and lower lashes', 'Place the catchlight',
  ]
  const stages = [
    {
      id: 'eye-socket', zone: 'M0 0 H960 V640 H0Z', source: false, previewPaint: socketPaint,
      mark: lidFold, partial: pathAt('M203 155 Q387 139 495 184 Q508 228 477 284 Q327 329 219 288Z'),
      feather: 18, size: 'large', color: 'shadow', preset: 'Soft lid turn', copy: setup.socket,
      why: 'The crease turns the raised lid into the shaded far socket.',
      lookFor: 'A soft fold with a wider lit lid underneath.',
      avoid: 'One equally dark ring. Let the fold fade into the far corner.',
      finishedWhen: 'The lid stands out clearly over the soft socket.',
      halfway: 'The near side of the fold is placed. Soften the wash toward the narrow corner.',
    },
    {
      id: 'eye-globe', zone: opening, source: false, previewPaint: whitePaint,
      mark: pathAt('M653 347 Q578 391 483 437 Q394 473 342 491'),
      partial: pathAt('M437 270 L718 277 L718 519 L442 512 Q459 420 442 347Z'),
      feather: 10, color: 'shell', preset: 'Shaded eye white',
      copy: 'Paint the visible white in the opening. Keep the upper edge muted and soften down into the brighter lower curve.',
      why: 'The upper lid shades the round white and the far corner narrows as the eye turns.',
      lookFor: 'A darker upper band and a lighter lower curve.',
      avoid: 'Pure white all the way to the corners. Preserve the shaded upper edge.',
      finishedWhen: 'The eye white rounds clearly into the narrow corner.',
      halfway: 'The larger wedge is shaded. Continue the lighter color around the near side of the opening.',
    },
    {
      id: 'eye-iris', zone: iris, previewPaint: neon ? neonReflectionReserve('quarter-eye-neon', iris) : reserveCatchlight,
      mark: pathAt('M355 369 Q355 440 398 468 Q448 471 478 417'),
      partial: pathAt('M325 387 Q420 406 514 373 L525 499 H315Z'),
      feather: 2, color: 'amber', preset: 'Amber iris glaze',
      copy: 'Paint amber into a tilted iris, with the upper part tucked under the lid and a wide lit crescent below.',
      why: 'The lid interrupts the upper edge and casts shade into the iris.',
      lookFor: 'Dark values beneath the lid and a warm crescent underneath.',
      avoid: 'A complete circle. The upper lid cuts across the iris at this angle.',
      finishedWhen: 'The iris follows the tilted opening and still has a clear amber crescent.',
      halfway: 'The lower amber is in place. Deepen the upper iris and set the leaning pupil.',
      refine: {title: 'Place the pupil', color: 'accent', tool: 'pen', size: 'small', preset: 'Dark pupil',
        mark: pathAt('M413 315 Q405 355 403 398'), copy: 'Set the dark tilted oval above the amber crescent. Leave the reflection for the final pass.'},
      ...violetIris,
    },
    {
      id: 'eye-lashes', zone: 'M0 0 H960 V640 H0Z',
      previewPaint: neon ? reflectionReserve : reserveCatchlight,
      mark: pathAt(upperRoots), partial: pathAt('M184 274 Q241 199 324 201 C358 239 390 241 421 241 C516 242 651 302 775 279 L902 230 Q864 318 735 344 C658 354 573 309 506 299 C455 285 400 297 363 323 Q307 385 233 432 L227 396 Q253 347 211 330Z'),
      feather: 3, tool: 'pen', size: 'medium', color: 'accent', preset: 'Joined upper roots',
      copy: 'Connect the upper lash roots with a tapered dark sweep. Narrow the line as it turns into the far corner.',
      why: 'The upper roots hold the dark edge, and the shorter lower lashes keep the eye from feeling outlined.',
      lookFor: 'A connected upper edge with separate tip groups and much shorter lower flicks.',
      avoid: 'Making lower lashes as long or as dark as the upper groups.',
      finishedWhen: 'The tapered upper groups frame the iris and the lighter lower flicks follow the lower lid.',
      halfway: 'The upper roots and tips are in place. Add the short lower flicks next.',
      refine: {title: 'Flick the upper tips', color: 'accent', tool: 'pen', size: 'small', preset: 'Upper lash flicks',
        mark: upperFlicks.map(pathAt), copy: 'Start at the dark roots and flick outward. Lift as you follow the curve so each tip ends in a point.'},
      extraActions: [{
        title: 'Taper the lower lashes', color: 'lower-lash', tool: 'pen', size: 'small', preset: 'Short lower flicks',
        mark: lowerFlicks.map(pathAt),
        copy: `With ${setup.lower.label.toLowerCase()}, place two short flicks below the lower rim. Follow the slant along the lid and lift before the points turn heavy.`,
      }, ...(setup.rim ? [{
        title: `Catch ${setup.rim[1]} on the near tips`, color: setup.rim[0], tool: 'pen', size: 'small',
        preset: 'Lit tip edges', mark: [upperFlicks[1], upperFlicks[2], lowerFlicks[1]].map(pathAt),
        copy: `Trace a thin touch of ${setup.rim[1]} on the exposed edges. Lift into each point and keep the roots dark.`,
      }] : [])],
    },
    {
      id: 'eye-reflections', zone: `M${dotX - 20} ${dotY - 24} H${dotX + 20} V${dotY + 24} H${dotX - 20}Z`,
      partial: `M${dotX - 13} ${dotY - 21} Q${dotX + 2} ${dotY - 20} ${dotX + 4} ${dotY - 4} Q${dotX + 1} ${dotY + 10} ${dotX - 15} ${dotY + 8}Z`,
      mark: `M${dotX - 6} ${dotY + 8} L${dotX + 4} ${dotY - 8}`,
      feather: 2, tool: 'pen', size: 'small', color: 'light', preset: 'One small catchlight', copy: setup.reflection,
      why: 'The small crisp reflection reads on the wet surface above the pupil.',
      lookFor: 'One lit oval with amber still visible around the pupil.',
      avoid: 'Additional competing dots. Keep the broad amber glow soft.',
      finishedWhen: 'The eye has one clear upper reflection and a quieter glow below.',
      halfway: 'A small touch marks the reflection. Complete the oval with a short pass.',
      ...(neon ? neonCatchlightPass('Place one icy cyan oval on the upper near side of the violet iris.') : {}),
    },
  ]
  return {
    title: 'Three-quarter eye', outline: opening, authoredStages: true, preparedDetail: quarterBrowContext,
    lines: [lidFold, iris, pathAt(quarterLid), pathAt('M411 314 Q386 341 391 378 Q394 399 408 411 Q435 389 437 352 Q437 323 421 314Z')],
    landmarks: [
      ['Brow', 99, 80, 299, 93],
      ['Lid fold', 622, 183 + shift, 508, 208 + shift],
      ['Iris', 191, 417 + shift, 405, 411 + shift],
      ['Far corner', 914, 364 + shift, 690, 337 + shift],
      ['Lower rim', 631, 555 + shift, 451, 478 + shift],
    ],
    swatches: [{id: 'lower-lash', ...setup.lower}, ...(neon ? neonIrisSwatches : [])],
    lightColor: neon ? neonCatchlight : undefined,
    stages: stages.map((stage,index) => ({title:notes[index],...stage})),
  }
}

const nose = {
  title: 'Three-quarter nose',
  outline: 'M452 0 L758 0 C778 86 671 169 623 247 C584 314 671 346 656 413 C636 490 575 577 474 611 C404 635 346 614 321 587 C346 536 280 518 237 491 C191 465 169 425 191 380 C234 310 349 265 402 171 Q435 104 452 0Z',
  lines: [
    'M478 19 C455 144 400 217 328 280 C275 327 190 373 194 418 C197 474 251 498 293 525 Q329 546 324 578',
    'M700 87 C642 141 585 210 573 276 C564 309 586 345 586 389',
    'M585 391 Q598 476 516 510 Q468 530 425 521',
    'M330 475 Q372 457 453 502',
  ],
  landmarks: [
    ['Bridge', 301, 95, 459, 108],
    ['Tip', 80, 419, 218, 407],
    ['Visible nostril', 187, 528, 360, 477],
    ['Side plane', 786, 257, 586, 291],
  ],
  stages: {
    side: {
      id: 'nose-side',
      zone: 'M520 4 Q638 2 768 1 C778 68 702 170 644 228 C592 277 594 320 623 382 C659 460 581 533 510 568 C456 595 389 610 333 579 L344 536 C419 547 489 525 523 490 C567 444 550 387 531 345 C483 246 500 105 520 4Z',
      mark: 'M641 153 C593 208 563 268 569 323 Q602 419 549 476',
      note: 'Let the right plane recede', size: 'large', feather: 19,
      halfway: 'The side plane is blocked in. Join it to the shade below the wing.',
    },
    tip: {
      id: 'nose-tip',
      zone: 'M248 347 C312 300 366 294 423 328 C480 357 539 406 517 470 C505 517 448 544 407 541 C367 542 332 516 294 509 C238 488 196 454 195 413 C196 389 216 367 248 347Z',
      mark: 'M253 399 Q292 364 344 365 Q391 367 432 393', note: 'Wrap color across the tip',
      size: 'large', feather: 13,
      halfway: 'The forward curve is in place. Soften it toward the visible wing.',
    },
    nostril: {
      id: 'nose-nostril',
      zone: 'M313 474 C328 443 381 451 414 468 Q451 482 467 513 Q444 527 407 511 C373 495 347 510 313 489Z',
      mark: 'M336 478 Q373 465 447 499', note: 'Taper the visible opening',
      tool: 'pen', size: 'small', color: 'accent', feather: 6,
      halfway: 'The opening is placed. Ease off the pressure toward its narrow end.',
    },
    edge: {
      id: 'nose-edge',
      zone: 'M456 0 H540 C506 158 459 232 363 316 C296 369 209 400 231 454 Q247 488 320 527 C348 555 352 594 329 620 L303 600 C326 551 283 533 245 512 C175 475 155 434 174 390 C185 358 210 332 275 288 C382 214 428 108 456 0Z',
      mark: 'M476 38 C449 154 410 218 321 295 C255 351 195 380 198 419 Q200 475 291 519',
      note: 'Follow the light-facing turn', size: 'small', feather: 9,
      halfway: 'The bridge edge is in place. Wrap the light around the tip and let it thin underneath.',
    },
    specular: {
      id: 'nose-specular',
      zone: 'M236 380 Q257 354 298 338 L320 355 Q294 387 250 401Z',
      mark: 'M252 382 Q274 368 297 353', note: 'Keep the tip reflection short',
      tool: 'pen', size: 'small', feather: 6,
      halfway: 'The small tip reflection is in place. Lift the brush to taper its upper end.',
    },
  },
};

const lips = {
  title: 'Lips at near profile', view: 'Near profile',
  outline: 'M277 23 C208 112 117 157 108 231 C100 274 128 307 177 334 C116 408 177 464 219 490 C259 528 277 562 271 602 C346 624 470 580 555 527 C692 446 781 359 861 253 C922 173 865 114 778 112 C663 109 500 61 421 34 C365 17 324 11 277 23Z',
  lines: [
    'M182 331 C115 294 103 222 159 197 Q183 184 213 199 C285 131 335 152 420 180 C539 223 643 280 756 234',
    'M182 331 Q225 329 252 318 C341 276 385 265 495 272 C609 278 692 289 756 234',
    'M182 331 C147 362 148 415 180 451 C228 510 296 511 385 475 C503 426 654 324 756 234',
    'M228 188 Q276 152 304 149',
  ],
  landmarks: [
    ['Near bow', 72, 123, 213, 202],
    ['Far corner', 818, 186, 744, 245],
    ['Seam', 478, 331, 440, 270],
    ['Lower roll', 103, 466, 253, 439],
  ],
  stages: {
    upper: {
      id: 'lips-upper',
      zone: 'M148 209 C181 181 204 194 220 186 C263 144 297 146 329 151 C439 158 519 229 653 244 C693 251 737 240 767 227 L773 250 C716 285 648 301 567 295 C479 296 396 275 334 300 C249 335 203 349 159 306 C125 276 128 233 148 209Z',
      mark: 'M258 241 C334 197 401 228 481 251 Q588 280 665 270',
      note: 'Compress the plane at the far end', size: 'large', feather: 9,
      halfway: 'The broad near lobe is placed. Carry less paint as the plane tapers into the far corner.',
    },
    lower: {
      id: 'lips-lower',
      zone: 'M188 328 C259 330 302 287 385 283 C506 262 609 311 715 266 L745 266 Q668 363 552 442 C453 517 334 576 270 582 Q258 535 219 497 C155 467 137 422 152 380 Q163 345 188 328Z',
      mark: 'M197 393 C258 425 322 417 404 385 Q497 356 560 325',
      note: 'Round the forward lower roll', size: 'large', feather: 14,
      halfway: 'The near roll has volume. Fold the lower edge into the cooler shadow underneath.',
    },
    seam: {
      id: 'lips-seam',
      zone: 'M153 269 Q207 321 245 302 C327 277 367 253 474 253 C580 251 679 278 750 224 L787 227 C732 291 649 310 570 309 C476 304 400 285 322 314 Q266 342 218 352 Q169 323 153 269Z',
      mark: 'M191 309 Q224 339 271 315 C384 263 471 279 578 283 Q686 295 736 263',
      note: 'Release pressure toward the far corner', tool: 'pen', size: 'small', color: 'accent',
      halfway: 'The near overlap and shallow center arc are in place. Taper into the far corner.',
    },
    edge: {
      id: 'lips-edge',
      zone: 'M273 34 L325 37 C293 107 258 155 218 213 C167 192 136 219 139 261 Q145 302 197 328 L194 350 C141 373 168 446 204 473 C245 514 280 548 287 600 L249 609 C250 545 207 511 171 482 C126 445 122 381 156 335 C112 295 95 244 118 205 Q143 174 183 165 C210 140 242 99 273 34Z M207 188 C236 152 268 131 320 135 C449 139 546 220 641 233 Q605 249 561 241 C478 216 377 166 320 177 Q269 168 216 222Z',
      mark: 'M296 60 Q244 150 184 186 C114 208 120 278 179 331 M181 350 C142 406 159 458 224 498',
      note: 'Catch the most exposed edges', size: 'small', feather: 10,
      halfway: 'The upper turn catches light. Add a shorter stroke where the lower roll faces the source.',
    },
    gloss: {
      id: 'lips-gloss',
      zone: 'M170 347 Q211 339 236 363 L233 423 Q196 445 172 426Z M230 359 Q285 348 360 327 L377 359 Q296 398 243 434Z',
      mark: 'M205 380 L201 387 M256 390 Q290 376 332 360', note: 'Use two different highlight shapes',
      tool: 'pen', size: 'small', feather: 6,
      halfway: 'The near gloss mark is placed. Add a shorter tapered reflection along the lip.',
    },
  },
};

function pass(geometry, title, color, copy, why, lookFor, avoid, finishedWhen, extra) {
  return {title, ...geometry, color, copy, why, lookFor, avoid, finishedWhen, ...extra};
}

const sunlightNose = [
  pass(nose.stages.side, 'Turn the cool side plane', 'shadow',
    'Place lilac to the right of the bridge. Feather it down around the wing into the base of the nose.',
    'The outer plane rolls away from the warm light coming from above and left.',
    'A broad lilac turn that fades outward.',
    'Use a wide soft brush to blur parallel stripes along the bridge.',
    'The profile lifts forward even before the tip is painted.'),
  pass(nose.stages.tip, 'Round the peach tip', 'base',
    'Lay warm peach across the tip and blend short arcs toward the wing. Leave a warm band on the left.',
    'A curved tip catches the light and then turns into the visible wing.',
    'The highest value occupies the bulge and fades toward the right.',
    'Pull peach into the sides if the tip starts to read as a round sticker.',
    'The bridge, tip and wing join as continuous forms.'),
  pass(nose.stages.nostril, 'Set the visible nostril', 'accent',
    'Place a tapered red-brown curve beneath the wing with a small pen. Leave the lower edge soft.',
    'The turn hides the far nostril and shows a low sliver of the near opening.',
    'A crescent tucked under the wing.',
    'Narrow a round hole by brushing wing color across its lower edge.',
    'The nostril recedes under the flesh.'),
  pass(nose.stages.edge, 'Carry warm light down the bridge', 'light',
    'Sweep cream along the light-facing side and narrow the stroke as it turns under the tip.',
    'Upper-left light runs along the bridge and brightens the forward turn.',
    'A narrow bridge light that opens slightly at the tip.',
    'Brush peach over any bright stripe reaching the shaded underside.',
    'The tip projects from a connected, gently lit bridge.'),
  pass(nose.stages.specular, 'Finish with a short tip reflection', 'light',
    'Lay in one short ivory touch following the slope of the top of the tip.',
    'The forward curve catches a small, concentrated reflection.',
    'A tiny accent pointing along the form.',
    'Shorten the mark if it grows into the bridge light.',
    'The tip has a clear high point inside the broader peach plane.'),
];

const rimNose = [
  pass(nose.stages.side, 'Set the aubergine side plane', 'shadow',
    'Mass the right plane in aubergine. Blend a muted purple reflection along the cheek-facing turn.',
    'Light from the back left grazes the edge and leaves most of the nose in shade.',
    'A quiet, broad violet plane furthest from the source.',
    'Glaze over bright patches on the far wing to restore the shadow family.',
    'The wide shaded side reads before the golden rim is painted.'),
  pass(nose.stages.tip, 'Build the reflected warmth', 'base',
    'Brush rose brown around the tip. Add soft amber in a small area just inside its left edge.',
    'Warm light spills inward at the sharpest turn of the tip.',
    'A soft band of warm color fading into the broad shadow.',
    'Quiet orange that reaches the right edge of the wing.',
    'The tip stays mostly dark and its near turn is visibly warmer.'),
  pass(nose.stages.nostril, 'Tuck the nostril into shadow', 'accent',
    'Pen a short burgundy crescent below the visible wing. Let its thinnest end merge into plum.',
    'The nostril receives very little of the grazing light.',
    'A single tapered opening sitting within the shadow mass.',
    'Soften the lower edge if the crescent reads as an outline around the wing.',
    'The nostril reads quietly against the gold path.'),
  pass(nose.stages.edge, 'Lay the golden bridge edge', 'gold',
    'Pull a narrow gold stroke down the bridge and around the tip. Let it thin under the curve toward the lip.',
    'The light grazes the projecting edge and is strongest around the nose tip.',
    'A crisp core inside soft amber spill.',
    'Lift your brush under the tip as the rim disappears into shade.',
    'The gold follows the forward edge while the broad right plane stays dark.'),
  pass(nose.stages.specular, 'Set the pale tip glint', 'light',
    'Use a small pen to place one pale gold slash just inside the edge at the tip.',
    'The small glossy mark turns in the same direction as the nearby contour.',
    'A short concentrated light separate from the longer gold edge.',
    'Trim the glint if the two lights merge into a solid bright patch.',
    'A small gap of warm half-tone separates the glint from the rim.'),
];

const neonNose = [
  pass(nose.stages.side, 'Keep a violet turning plane', 'shadow',
    'Brush violet over the right plane and feather it into navy along the far edge.',
    'The side rolls away from both direct sources, carrying softer bounced color.',
    'A long muted curve through the side plane.',
    'Quiet any pure pink that spills through the whole shadow.',
    'The shadow remains darker than the cyan and pink accents.'),
  pass(nose.stages.tip, 'Blend the two color pools', 'base',
    'Sweep muted magenta above the tip and brush blue violet below it. Use a soft pass to join them through purple.',
    'The upper bridge picks up more pink while the tip turns toward cyan.',
    'A gradual violet meeting area around the tip.',
    'Brush a transparent violet over a hard color join.',
    'The color changes still describe a single rounded form.'),
  pass(nose.stages.nostril, 'Place the dark violet nostril', 'accent',
    'Set the visible opening with a narrow black-violet pen stroke. Loss of pressure at the tip makes the far end recede.',
    'The opening is tucked well behind the two illuminated edges.',
    'A quiet tapered crescent against the violet skin.',
    'Keep both rim colors away from the dark opening.',
    'The underside reads with a single small shadow accent.'),
  pass(nose.stages.edge, 'Separate the pink bridge and cyan tip', 'cyan',
    'Trace cyan around the tip and ease off where the form tucks under. Keep a soft cyan spill just inside that curve.',
    'The low blue source reaches the projecting part of the nose. The rising bridge catches the upper pink source.',
    'Cyan low and pink above with a narrow violet overlap.',
    'Glaze violet between the two strokes if they turn into a uniform bright outline.',
    'The change in light color helps show the change in plane.',
    {mark: 'M277 341 C180 395 168 441 247 492 Q328 536 326 577',
      note: 'Wrap cyan around the lower curve',
      halfway: 'The cyan tip is set. Add pink along the rising bridge.',
      refine: {title: 'Glaze the bridge pink', color: 'pink', size: 'small',
        mark: 'M470 35 C436 154 387 229 300 302',
        copy: 'Brush pink down the upper bridge and soften it into violet before the cyan turn.'}}),
  pass(nose.stages.specular, 'Place a blue-white glint', 'light',
    'Lay one short icy mark on the forward tip. Taper it upward along the slope of the nose.',
    'A compact glossy reflection belongs to the cyan source hitting the lower turn.',
    'One compact icy accent inside the cyan spill.',
    'Reduce any extra white marks so the bridge keeps its saturated pink.',
    'The tip glint reads without spreading past the turn.'),
];

const sunlightLips = [
  pass(lips.stages.upper, 'Block the upper lip in coral', 'upper',
    'Brush warm coral across the upper lip. Let its right end narrow under the pale skin and cool slightly at the seam.',
    'The upper plane slopes toward the mouth opening as it turns from the light.',
    'A broad near lobe narrowing to a far corner.',
    'Soften the upper boundary if the lip starts to look outlined.',
    'The near bow leads into a single upper plane.'),
  pass(lips.stages.lower, 'Round the lower lip into lilac shade', 'base',
    'Paint peach pink into the lower roll and blend into a lilac turn underneath. Keep the fullest value near the left.',
    'The lower lip rolls toward the light, then blocks light from reaching the plane beneath it.',
    'A warm roll above the cooler underside.',
    'Soften a hard shelf of color below the curved edge.',
    'The lower plane looks full and narrow at the far end.'),
  pass(lips.stages.seam, 'Shape the tapered opening', 'accent',
    'Use deep warm red to draw the near overlap. Follow the shallow curve toward the pointed far corner.',
    'The lip forms overlap most clearly near the turned forward edge.',
    'A stretched S with a shallow bend at the near lobe.',
    'Feather an equally dark line into coral near the corners.',
    'The upper and lower lip separate with varied pressure along the seam.',
    {mark: 'M188 288 Q225 323 271 298 C384 246 472 264 579 268 Q682 276 735 228'}),
  pass(lips.stages.edge, 'Catch sunlight on the near bow', 'light',
    'Brush a cream wedge above the small bow. Carry a thinner warm light onto the left side of the lower roll.',
    'The bow and the forward lower lip face upper-left light.',
    'A brighter near bow and a quiet far edge.',
    'Glaze the far contour back into peach if the whole edge gets bright.',
    'The forward turn catches light while the mouth stays soft at its edges.'),
  pass(lips.stages.gloss, 'Place two warm gloss marks', 'light',
    'Use a small pen for a cream oval on the near lower lip, then lift into a shorter streak along its slope.',
    'The moist roll reflects the light in small shapes that follow its curve.',
    'A small oval and a thinner tapered accent.',
    'Reduce extra marks that make the surface look speckled.',
    'The two reflections follow the lower roll and leave the seam clear.'),
];

const rimLips = [
  pass(lips.stages.upper, 'Set the upper lip in wine shadow', 'upper',
    'Cover the upper lip with dark wine. Leave a soft warm transition beside the bow and keep the far end deep.',
    'A light grazing from the left reaches the forward edge first.',
    'A broad dark upper lip with subtle warm spill near the bow.',
    'Pull wine back over gold that spreads across the whole upper lip.',
    'The upper plane keeps volume even at a low value.'),
  pass(lips.stages.lower, 'Turn the roll away from gold', 'base',
    'Brush muted rose inside the lower roll. Cool it into aubergine toward the right and under the lip.',
    'The near roll faces the gold source as the lower and far planes turn away.',
    'A warm rise fading into a much wider dark plane.',
    'Feather the dark-to-warm transition if the near roll looks cut out.',
    'The turned lip reads as a full mass against the dark background.'),
  pass(lips.stages.seam, 'Keep a deep, tapered seam', 'accent',
    'Trace the seam in deep burgundy with a small pen. Give the near overlap a little extra weight before tapering right.',
    'The lips shade the crease where they meet.',
    'A joined near seam with a narrow far tip.',
    'Thin a heavy outline along the full seam using muted rose.',
    'The dark opening remains legible between the warm planes.'),
  pass(lips.stages.edge, 'Trace the left-facing gold edge', 'gold',
    'Paint a warm halo with a soft brush. Place narrow gold along the near bow and the crest of the lower roll.',
    'The two protruding edges catch the source as it grazes from the left.',
    'Thin gold at the brightest turns, with a broader dim halo around it.',
    'Break the rim where the contours dip into the seam and underside.',
    'The lit edges suggest the source and the far corner stays in shadow.'),
  pass(lips.stages.gloss, 'Glaze the lower lip with pale gold', 'light',
    'Set one short gold-white oval near the roundest part. Add a smaller taper following the slope of the lip.',
    'Gloss reflects the same backlight in a tight area on the lower roll.',
    'A bright oval within the localized warm spill.',
    'Let the slash fade into the lip before it reaches the shaded half.',
    'Both marks fit inside the warm near roll.'),
];

const neonLips = [
  pass(lips.stages.upper, 'Build a magenta upper plane', 'upper',
    'Brush wine magenta across the upper lip and bring pink into the plane above its crest. Lower the value as you approach the seam.',
    'The overhead pink source skims over the bow while the lower-facing lip stays in shadow.',
    'A soft pink glow above a deeper lip plane.',
    'Glaze over pink in the mouth opening with dark wine.',
    'The top plane turns clearly into the shaded seam.'),
  pass(lips.stages.lower, 'Round the lip through pink and violet', 'base',
    'Use muted orchid across the lower roll and violet underneath. Lay a little blue violet at the near corner.',
    'The forward roll picks up color from both sources as the lower flank falls into shade.',
    'A soft color turn around the front and a cool underside.',
    'Soften a sharp boundary between the pink roll and cool near turn.',
    'The lower lip remains legible before the bright cyan contour.'),
  pass(lips.stages.seam, 'Define the wine-colored opening', 'accent',
    'Use a small pen to carry deep violet along the seam. Strengthen the near overlap and taper through the far corner.',
    'The narrow opening keeps its dark value between two luminous planes.',
    'A smooth seam with a little weight under the near bow.',
    'Brush magenta back into any part that turns into a thick straight stripe.',
    'The seam follows the turn and keeps both lip volumes separate.'),
  pass(lips.stages.edge, 'Separate the cyan and pink edges', 'cyan',
    'Paint a small cyan rim on the near bow and lower roll, then soften the spill inward with a small brush.',
    'The near left surface catches cyan while the upper-facing crest picks up pink.',
    'A cyan hook at the left and a pink streak along the crest.',
    'Leave a violet transition wherever the two colors touch.',
    'Each edge color describes its own light direction.',
    {mark: 'M172 199 C102 228 135 301 181 341 M183 350 C137 406 162 462 216 498',
      note: 'Use cyan on the two near curves',
      halfway: 'The lower and upper hooks are cyan. Add pink along the top crest.',
      refine: {title: 'Place the pink crest', color: 'pink', size: 'small',
        mark: 'M229 200 C290 142 375 172 472 202 Q554 238 636 244',
        copy: 'Brush a narrow pink accent along the upper crest and fade it into the far end.'}}),
  pass(lips.stages.gloss, 'Add two colored gloss accents', 'light',
    'Place a small cool white oval near the cyan rim. Use pale pink for a narrow streak a little farther along the roll.',
    'The curved glossy surface reflects each source on a different part of the lower lip.',
    'A cool short oval and a warm thin streak.',
    'Lift extra white marks so each reflection keeps its color.',
    'The two small lights sit inside the larger color pools.',
    {mark: 'M212 389 L206 406',
      halfway: 'The cool oval is in place. Place the tapered pink reflection beside it.',
      refine: {title: 'Place the pink gloss streak', color: 'gloss', tool: 'pen', size: 'small',
        mark: 'M257 404 Q295 385 336 373', copy: 'Taper a pale pink streak toward the far corner.'}}),
];

const lighting = {
  sun: {
    lighting: 'Sunlight', background: '#ffdec6',
    base: '#ea9f8b', shadow: '#b27c9f', light: '#fff0c9', accent: '#733131',
    colorLabels: {base: 'Warm peach', shadow: 'Rose violet', light: 'Ivory light', accent: 'Red brown'},
    swatches: [
      {id: 'shell', color: '#c8a4af', label: 'Shell gray'},
      {id: 'amber', color: '#cd772b', label: 'Iris amber'},
      {id: 'upper', color: '#dc6f78', label: 'Upper coral'},
    ],
  },
  rim: {
    lighting: 'Golden rim light', background: '#321b2e',
    base: '#873b4f', shadow: '#543052', light: '#fff0b2', accent: '#381620',
    colorLabels: {base: 'Rose brown', shadow: 'Aubergine shadow', light: 'Pale gold', accent: 'Deep burgundy'},
    swatches: [
      {id: 'shell', color: '#a37789', label: 'Dusty gray rose'},
      {id: 'amber', color: '#cf6a2b', label: 'Iris amber'},
      {id: 'gold', color: '#ffc14f', label: 'Golden rim'},
      {id: 'upper', color: '#722840', label: 'Wine shadow'},
    ],
  },
  neon: {
    lighting: 'Cyan and pink neon', background: '#0e183f',
    base: '#88447d', shadow: '#4d326b', light: '#d8efff', accent: '#2e1739',
    colorLabels: {base: 'Muted orchid', shadow: 'Purple shadow', light: 'Icy light', accent: 'Black violet'},
    swatches: [
      {id: 'shell', color: '#9383b4', label: 'Shell violet'},
      {id: 'amber', color: '#c97c3c', label: 'Iris amber'},
      {id: 'cyan', color: '#46e5ff', label: 'Cyan rim'},
      {id: 'pink', color: '#ff74aa', label: 'Pink rim'},
      {id: 'upper', color: '#a83d77', label: 'Wine magenta'},
      {id: 'gloss', color: '#ffacd5', label: 'Pale pink gloss'},
    ],
  },
};

function study(feature, light, geometry, intro, passes) {
  const {title, view, outline, lines, landmarks, authoredStages, preparedDetail, lightColor} = geometry;
  const {swatches, ...colors} = lighting[light];
  const usedColors = new Set(passes.flatMap(({color, refine, extraActions}) =>
    [color, refine?.color, ...(extraActions ?? []).map(action => action.color)]));
  return {
    ...colors, key: `quarter-${feature}-${light}`, title, view, intro, outline, lines, landmarks, authoredStages, preparedDetail,
    ...(lightColor ? {light: lightColor, colorLabels: {...colors.colorLabels, light: 'Icy cyan'}} : {}),
    swatches: [...swatches, ...(geometry.swatches ?? [])].filter(({id}) => usedColors.has(id)),
    stages: passes.map(step => ({...step, id: `quarter-${step.id}`})),
  };
}

function eyeStudy(light) {
  const geometry = quarterEye(light)
  const irisColor = light === 'neon' ? 'violet' : 'amber'
  return study('eye', light, geometry, `Turn the lids, build the tilted ${irisColor} iris, then taper the upper and lower lashes before placing the catchlight.`, geometry.stages)
}

export const angles = [
  eyeStudy('sun'),
  study('nose', 'sun', nose, 'Find the raised bridge and warm tip by turning the right-side plane into lilac shadow.', sunlightNose),
  study('lips', 'sun', lips, 'Round the near lobe and let warm daylight pick out the bow and lower lip.', sunlightLips),
  eyeStudy('rim'),
  study('nose', 'rim', nose, 'Keep the broad side plane dark so a thin gold edge can carry the curve of the bridge and tip.', rimNose),
  study('lips', 'rim', lips, 'Turn wine-colored planes into shadow and let gold graze the two forward lip edges.', rimLips),
  eyeStudy('neon'),
  study('nose', 'neon', nose, 'Follow the pink bridge down into a violet transition and turn the tip into cyan light.', neonNose),
  study('lips', 'neon', lips, 'Use cyan on the near bow and roll, then carry the pink upper light across the turn.', neonLips),
];
