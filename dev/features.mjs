// Paths follow the approved 960 × 640 reference crops.
const eyeOpening = 'M284 372 C334 326 399 275 494 274 C578 267 644 303 711 353 C673 426 590 472 503 474 C410 479 337 447 284 372Z'
const frontIris = 'M399 294 C432 280 460 274 499 274 C540 273 576 283 606 297 C636 365 588 460 510 466 C428 474 366 397 396 306Z'
const frontBrowContext = 'M141 216 C162 135 281 75 420 56 C598 30 772 85 858 183 C862 209 824 183 793 166 C704 117 613 109 532 123 C399 134 257 170 151 223Z'
const lidFold = 'M305 269 C356 224 421 201 482 201 C572 196 658 227 725 285'
const eyeSkinLayer = `<defs>
  <radialGradient id="lid-rose">
    <stop stop-color="#eea49f"/><stop offset=".43" stop-color="#f3b2a7" stop-opacity=".62"/>
    <stop offset="1" stop-color="#f4baae" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="lid-peach">
    <stop stop-color="#fff0d9"/><stop offset=".57" stop-color="#fde6d1" stop-opacity=".7"/>
    <stop offset="1" stop-color="#fbe2ce" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="crease-rose">
    <stop stop-color="#d9897c" stop-opacity="0"/><stop offset=".25" stop-color="#e29282"/>
    <stop offset=".68" stop-color="#dd9082"/><stop offset="1" stop-color="#d9897c" stop-opacity="0"/>
  </linearGradient>
  <filter id="crease-edge" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="1.4"/></filter>
</defs>
<ellipse cx="505" cy="254" rx="368" ry="181" fill="url(#lid-rose)" opacity=".83"/>
<ellipse cx="332" cy="287" rx="154" ry="157" fill="url(#lid-rose)" opacity=".26"/>
<ellipse cx="674" cy="298" rx="162" ry="177" fill="url(#lid-rose)" opacity=".30"/>
<ellipse cx="483" cy="204" rx="203" ry="145" fill="url(#lid-peach)"/>
<ellipse cx="482" cy="407" rx="236" ry="137" fill="url(#lid-peach)" opacity=".53"/>
<path d="${lidFold}" fill="none" stroke="url(#crease-rose)" stroke-width="10" stroke-linecap="round" filter="url(#crease-edge)"/>`

const scleraLayer = `<defs>
  <linearGradient id="sclera" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="#b9889f"/><stop offset=".27" stop-color="#d7aabb"/>
    <stop offset=".69" stop-color="#f2d7d2"/><stop offset="1" stop-color="#fff0de"/>
  </linearGradient>
</defs><path d="${eyeOpening}" fill="url(#sclera)"/>`

const lowerRim = 'M294 386 C344 442 421 474 503 476 C582 475 652 446 699 392'
const lowerRimLayer = `<defs>
  <linearGradient id="lower-rim-color">
    <stop stop-color="#d89b85" stop-opacity="0"/><stop offset=".18" stop-color="#d2917d"/>
    <stop offset=".56" stop-color="#c88370"/><stop offset=".83" stop-color="#d48878"/>
    <stop offset="1" stop-color="#d29281" stop-opacity="0"/>
  </linearGradient>
  <filter id="lower-rim-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="10"/></filter>
  <mask id="rim-skin" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="640">
    <rect width="960" height="640" fill="#fff"/><path d="${eyeOpening}" fill="#000"/>
  </mask>
</defs>
<g mask="url(#rim-skin)" fill="none" stroke-linecap="round">
  <path d="M328 432 C380 478 441 493 503 493 C569 491 628 475 669 435"
    stroke="#eaab9f" stroke-width="32" opacity=".65" filter="url(#lower-rim-soft)"/>
  <path d="${lowerRim}" stroke="url(#lower-rim-color)" stroke-width="8"/>
</g>`

const reflectionReserve = `<defs>
  <linearGradient id="pupil-under-light" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="#6c292a"/><stop offset=".33" stop-color="#732a29"/>
    <stop offset=".87" stop-color="#6c2524"/><stop offset="1" stop-color="#6b2623"/>
  </linearGradient>
  <filter id="reflection-edge" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="2"/></filter>
</defs><ellipse cx="494" cy="304" rx="25" ry="25" fill="url(#pupil-under-light)" filter="url(#reflection-edge)"/>`

const earOuter = 'M354 182 C385 125 437 78 491 70 C550 55 602 79 631 130 C667 195 652 275 631 325 C604 393 550 438 498 485 C468 511 454 541 422 555 C394 569 363 571 345 551 Q325 532 335 498'
const earShape = earOuter + ' C338 482 343 459 357 444 C346 435 349 418 360 401 C380 376 405 349 400 328 C398 307 380 285 380 260 C379 234 389 205 388 181 Q365 178 354 182Z'
const earBlock = `<defs>
  <linearGradient id="ear-peach" x1=".18" y1="0" x2=".88" y2=".76">
    <stop stop-color="#ffead0"/><stop offset=".50" stop-color="#f9cdb7"/>
    <stop offset="1" stop-color="#f7bcae"/>
  </linearGradient>
  <linearGradient id="ear-rose" x1=".1" y1="0" x2=".92" y2=".92">
    <stop stop-color="#dd9298"/><stop offset=".5" stop-color="#edaaac"/><stop offset="1" stop-color="#f7bcad"/>
  </linearGradient>
  <linearGradient id="ear-bowl-rose" x1=".1" y1=".13" x2=".74" y2=".83">
    <stop stop-color="#de9292"/><stop offset=".59" stop-color="#eea6a4"/><stop offset="1" stop-color="#f5baa9"/>
  </linearGradient>
  <radialGradient id="ear-lobe-glow">
    <stop stop-color="#ffe0c6"/><stop offset="1" stop-color="#ffe0c6" stop-opacity="0"/>
  </radialGradient>
  <filter id="ear-shape-edge" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="ear-hollow-edge" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="5"/></filter>
</defs>
<path d="${earShape}" fill="url(#ear-peach)" filter="url(#ear-shape-edge)"/>
<path d="M407 228 C409 178 444 127 486 113 C537 96 584 122 604 164 C627 219 613 284 586 326 C554 375 522 407 490 419 C515 388 546 343 552 302 C561 258 548 211 526 179 C503 156 475 173 476 190 Q449 213 407 228Z"
  fill="url(#ear-rose)" filter="url(#ear-hollow-edge)"/>
<path d="M407 223 C450 226 498 244 518 272 C542 303 535 349 504 377 C473 405 433 399 397 413 C379 421 367 439 354 441 C340 422 360 391 377 372 C406 343 404 323 392 295 Q385 257 407 223Z"
  fill="url(#ear-bowl-rose)" filter="url(#ear-hollow-edge)"/>
<ellipse cx="396" cy="506" rx="59" ry="59" fill="url(#ear-lobe-glow)"/>`
const frontNoseLeftWing = 'M328 307 C312 335 290 368 284 393 C278 424 289 450 312 463 Q331 477 362 482'
const frontNoseRightWing = 'M616 294 C636 330 657 366 663 394 C669 426 654 451 629 463 Q608 476 583 480'
const frontNoseLeftOpening = 'M354 441 C377 423 416 440 439 471'
const frontNoseRightOpening = 'M598 442 C576 424 536 440 513 471'
const frontNoseBridge = '<defs>' + [
  ['warm', '#f8c6b6'], ['rose', '#f8beb5'], ['peach', '#fbddca'],
].map(([name,color]) => `<radialGradient id="front-nose-${name}">
  <stop stop-color="${color}"/><stop offset=".51" stop-color="${color}" stop-opacity=".72"/>
  <stop offset="1" stop-color="${color}" stop-opacity="0"/>
</radialGradient>`).join('') + `</defs>
<ellipse cx="387" cy="224" rx="91" ry="200" transform="rotate(23 387 224)" fill="url(#front-nose-warm)"/>
<ellipse cx="558" cy="224" rx="97" ry="213" transform="rotate(-23 558 224)" fill="url(#front-nose-rose)"/>
<ellipse cx="473" cy="214" rx="62" ry="192" fill="url(#front-nose-peach)"/>`
// The reversed contours protect the two specular lights and nostril openings
// as the large planes are built. The soft underpainting stays visible underneath.
const frontNoseBridgeHole = 'M441 19 C432 113 438 215 449 274 Q463 303 491 280 C509 221 512 104 502 19Z'
const frontNoseTipHole = 'M448 296 C432 316 432 347 441 365 Q470 396 495 370 C509 350 502 320 488 300 Q467 284 448 296Z'
const frontNoseLeftHole = 'M337 417 C327 433 327 455 349 468 C370 471 385 464 409 478 Q441 498 457 486 C468 463 439 435 415 421 Q370 396 337 417Z'
const frontNoseRightHole = 'M603 414 C576 399 548 410 520 430 C500 446 488 469 496 486 Q509 498 532 483 C550 467 574 464 603 467 Q630 454 621 428Z'
const frontNoseTipGlow = `<defs><radialGradient id="front-nose-tip-repair">
  <stop stop-color="#fcddca"/><stop offset=".45" stop-color="#fcddca"/>
  <stop offset="1" stop-color="#fcddca" stop-opacity="0"/>
</radialGradient></defs>
<ellipse cx="471" cy="332" rx="69" ry="81" fill="url(#front-nose-tip-repair)"/>`
const frontNoseTip = (halfway = false) => `<defs>
  <radialGradient id="front-nose-bulb">
    <stop stop-color="#fcd6c2"/><stop offset=".52" stop-color="#fbc5b6"/>
    <stop offset="1" stop-color="#fbc5b6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="front-nose-wing-color">
    <stop stop-color="${halfway ? '#fbc8b8' : '#f4b3aa'}"/><stop offset=".55" stop-color="#f7bcaf" stop-opacity=".86"/>
    <stop offset="1" stop-color="#f7bcaf" stop-opacity="0"/>
  </radialGradient>
</defs>
<ellipse cx="${halfway ? 453 : 472}" cy="388" rx="${halfway ? 118 : 155}" ry="73" fill="url(#front-nose-bulb)"/>
<ellipse cx="352" cy="402" rx="75" ry="45" fill="url(#front-nose-wing-color)"/>
${halfway ? '' : '<ellipse cx="597" cy="402" rx="76" ry="45" fill="url(#front-nose-wing-color)"/>'}`
const frontNoseUndertone = `<defs>
  <linearGradient id="front-nose-under-color" gradientUnits="userSpaceOnUse" x1="442" y1="397" x2="453" y2="519">
    <stop stop-color="#f5b5aa"/><stop offset=".32" stop-color="#eea5a1"/>
    <stop offset=".60" stop-color="#e99da3"/><stop offset=".80" stop-color="#e39da9"/>
    <stop offset="1" stop-color="#e4a6b8"/>
  </linearGradient>
  <filter id="front-nose-under-soft" x="-20%" y="-20%" width="140%" height="140%">
    <feGaussianBlur stdDeviation="9"/>
  </filter>
  <mask id="front-nose-under-plumes">
    <path d="M324 429 C342 401 373 398 427 422 C454 431 482 432 521 418
      C557 396 605 396 623 420 C640 447 626 473 599 484 C561 500 530 515 484 508
      C446 507 416 501 383 490 C344 478 320 457 324 429Z"
      fill="white" filter="url(#front-nose-under-soft)"/>
  </mask>
</defs>
<path d="M291 394H659V510H291Z" fill="url(#front-nose-under-color)" mask="url(#front-nose-under-plumes)"/>`
const frontNoseHalfShadow = `<defs>
  <radialGradient id="front-nose-shadow-half">
    <stop stop-color="#eb9da4"/><stop offset=".43" stop-color="#eea5a7" stop-opacity=".93"/>
    <stop offset="1" stop-color="#eea5a7" stop-opacity="0"/>
  </radialGradient>
</defs>
<ellipse cx="405" cy="464" rx="120" ry="61" transform="rotate(16 405 464)" fill="url(#front-nose-shadow-half)"/>`

const frontLipBow = 'M136 284 C191 289 226 244 276 213 C306 193 341 177 366 182 C395 186 416 201 432 203 C453 201 478 179 512 181 C566 182 614 223 659 251 C691 273 719 283 744 282'
const frontLipSeam = 'M138 287 C190 318 255 295 304 287 C359 279 387 293 428 300 C468 305 514 279 558 284 C621 286 682 315 724 296 Q735 289 743 284'
const frontLipLowerTurn = 'M138 287 C178 318 223 376 275 411 C328 449 376 464 435 465 C496 466 549 448 595 423 C652 393 697 335 744 283'
const frontLipUpperShape = frontLipBow + ' Q736 286 723 294 C681 310 616 286 558 283 C513 279 467 302 428 300 C386 295 362 280 304 286 C252 294 190 312 136 284Z'
const frontLipLowerShape = frontLipSeam + ' C697 335 652 393 595 423 C549 448 496 466 435 465 C376 464 328 449 275 411 C223 376 178 318 138 287Z'
const frontLipLowerBase = 'M138 287 C190 305 255 284 304 279 C355 273 387 284 428 292 C468 298 514 271 558 276 C621 278 682 306 724 291 Q735 285 743 284 C697 335 652 393 595 423 C549 448 496 466 435 465 C376 464 328 449 275 411 C223 376 178 318 138 287Z'
const frontLipUpperPaint = `<defs>
  <linearGradient id="front-lip-rose" gradientUnits="userSpaceOnUse" x1="437" y1="175" x2="438" y2="302">
    <stop stop-color="#fcbab2"/><stop offset=".42" stop-color="#f59b9e"/><stop offset="1" stop-color="#e47880"/>
  </linearGradient>
  <filter id="front-lip-upper-edge" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="3.7"/></filter>
</defs>
<path d="${frontLipUpperShape}" fill="url(#front-lip-rose)" filter="url(#front-lip-upper-edge)"/>`
const frontLipLowerPaint = `<defs>
  <linearGradient id="front-lip-coral" gradientUnits="userSpaceOnUse" x1="437" y1="285" x2="437" y2="467">
    <stop stop-color="#ed858e"/><stop offset=".32" stop-color="#fda49f"/><stop offset=".60" stop-color="#fba3a2"/>
    <stop offset="1" stop-color="#f59da1"/>
  </linearGradient>
  <radialGradient id="front-lip-volume"><stop stop-color="#ffb2a8" stop-opacity=".74"/>
    <stop offset=".61" stop-color="#ffb2a8" stop-opacity=".42"/><stop offset="1" stop-color="#ffb2a8" stop-opacity="0"/>
  </radialGradient>
  <clipPath id="front-lip-lower-shape"><path d="${frontLipLowerShape}"/></clipPath>
  <filter id="front-lip-lower-edge" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="3.7"/></filter>
</defs>
<path d="${frontLipLowerBase}" fill="url(#front-lip-coral)" filter="url(#front-lip-lower-edge)"/>
<ellipse cx="424" cy="353" rx="215" ry="85" fill="url(#front-lip-volume)" clip-path="url(#front-lip-lower-shape)"/>`


export const features = [
  {
    key: 'front-eye',
    title: 'Front eye',
    subject: 'Eye', view: 'Front', gender: 'Female', lighting: 'Daylight',
    intro: 'Set the lid in peach and rose, shade the white of the eye, then build the amber iris and finish with one clean catchlight.',
    authoredStages: true,
    preparedDetail: frontBrowContext,
    background: '#fce7da',
    base: '#f4c3b1',
    shadow: '#d9897c',
    light: '#fff0d8',
    accent: '#672a28',
    colorLabels: {base: 'Lid peach', shadow: 'Crease rose', light: 'Warm ivory', accent: 'Dark chestnut'},
    swatches: [
      {id: 'sclera', color: '#f9e5d9', label: 'Soft ivory'},
      {id: 'lilac', color: '#cca2b4', label: 'Lilac shadow'},
      {id: 'amber', color: '#ca713d', label: 'Amber'},
      {id: 'iris-light', color: '#fcd184', label: 'Gold ochre'},
      {id: 'pupil', color: '#702b25', label: 'Pupil umber'},
      {id: 'rim', color: '#d48c79', label: 'Cinnamon peach'},
      {id: 'lower-lash', color: '#bd7567', label: 'Soft lash brown'},
    ],
    outline: eyeOpening,
    lines: [
      lidFold,
      frontIris,
      'M480 310 C466 324 461 354 471 374 C478 389 489 396 502 396 C527 395 540 367 536 337 C534 319 525 305 514 300 C503 293 489 297 480 310Z',
      'M239 401 C287 358 328 319 382 292 C429 267 467 258 499 258 C568 254 631 283 682 312 C743 347 788 357 832 336',
      'M302 391 C349 446 419 476 504 478 C586 475 661 448 699 396',
    ],
    landmarks: [
      ['Brow arch', 331, 33, 467, 76],
      ['Lid fold', 766, 211, 652, 242],
      ['Lash roots', 165, 400, 312, 350],
      ['Lower rim', 800, 497, 642, 443],
      ['Amber iris', 346, 530, 480, 443],
      ['Pupil', 575, 530, 505, 353],
    ],
    stages: [
      {
        id: 'eye-lid-socket', title: 'Set the lid and socket',
        zone: 'M0 0 H960 V640 H0Z',
        source: false,
        previewPaint: eyeSkinLayer,
        mark: 'M320 252 C386 224 450 218 508 219 Q615 219 688 260',
        partial: 'M130 153 C260 122 388 137 475 157 Q513 203 470 252 C383 287 260 314 146 302Z',
        feather: 19, color: 'base', size: 'large', preset: 'Lid peach',
        copy: 'Brush lid peach around the eye. Keep the band between the fold and the lash roots lighter than the outer corners.',
        why: 'The crease marks where the lid turns back into the socket.',
        lookFor: 'A thin rose arc over a wider strip of lit peach.',
        avoid: 'A thick rose band that fills the lid. Soften the top edge into the skin.',
        finishedWhen: 'The curved fold and the lit lid read as two separate forms.',
        halfway: 'The fold is established on the left. Carry the rose arc around the right turn.',
        refine: {
          title: 'Turn the lid fold', mark: lidFold,
          copy: 'Sweep crease rose along the fold above the upper lid. Feather it upward into the surrounding peach.',
          color: 'shadow', size: 'small', preset: 'Soft rose fold',
        },
      },
      {
        id: 'eye-white', title: 'Shade the white of the eye',
        zone: eyeOpening, source: false, previewPaint: scleraLayer,
        mark: 'M308 369 C359 319 425 290 491 287 C566 280 641 311 687 350',
        partial: 'M270 265 C340 241 452 240 511 267 Q494 310 496 355 Q500 421 517 486 L269 489Z',
        feather: 11, color: 'sclera', size: 'medium', preset: 'Soft ivory base',
        copy: 'Fill the opening with soft ivory from corner to corner. Keep the lower curve lighter.',
        why: 'The white curves away from the lid and catches more light along its lower edge.',
        lookFor: 'Two connected corners and the palest ivory near the bottom.',
        avoid: 'Pure white all the way across. Leave room for the shadow beneath the upper lid.',
        finishedWhen: 'The opening is filled and rounds from lilac to warm ivory.',
        halfway: 'The left half has a soft lilac turn. Carry the ivory and the upper shadow into the right corner.',
        refine: {
          title: 'Shade under the lid', color: 'lilac', size: 'medium', preset: 'Lilac lid shadow',
          mark: ['M311 360 Q346 329 384 312', 'M613 315 Q661 331 691 354'],
          copy: 'Glaze lilac just below the lash roots. Keep the center light near the lower edge and soften the shadow into it.',
        },
      },
      {
        id: 'eye-iris', title: 'Build the amber iris and pupil',
        zone: frontIris, previewPaint: reflectionReserve,
        mark: 'M405 358 C413 416 455 452 506 451 C555 450 591 413 602 366',
        partial: 'M391 369 Q454 392 506 395 Q569 392 609 366 L618 479 H383Z',
        feather: 2, color: 'amber', size: 'medium', preset: 'Amber iris glaze',
        copy: 'Fit amber inside the iris, from the cut-off top to the round lower rim. Deepen it under the upper lid so the lower bowl stays warm.',
        why: 'The lash line overlaps the iris and casts a shadow over its top.',
        lookFor: 'An iris tucked under the lid, with a dark rim and a bright lower bowl.',
        avoid: 'A full circle visible above the lid. Let the upper lash line cut it off.',
        finishedWhen: 'The warm arc stays open below the pupil.',
        halfway: 'The lower amber bowl is in place. Deepen the upper iris and place the pupil above the glow.',
        refine: {
          title: 'Glow the lower iris', mark: 'M439 429 Q479 454 522 449 Q552 445 572 425',
          copy: 'Glaze gold ochre in the lower bowl. Leave the thin reddish rim visible, especially at the sides.',
          color: 'iris-light', size: 'small', preset: 'Lower iris glow',
        },
        extraActions: [{
          title: 'Set the pupil', mark: 'M502 309 Q498 346 502 384',
          copy: 'Place the dark oval over the upper iris. Ease the bottom into the amber and leave the catchlight for the final step.',
          tool: 'pen', size: 'medium', color: 'pupil', preset: 'Pupil umber',
        }],
      },
      {
        id: 'eye-rim', title: 'Warm the lower rim',
        zone: 'M272 375 C328 431 394 466 481 472 C585 483 665 430 713 365 Q739 363 748 394 C703 456 617 519 519 527 C413 532 315 484 262 417Z',
        source: false, previewPaint: lowerRimLayer, mark: lowerRim,
        partial: 'M266 361 C346 383 457 426 516 450 Q527 478 510 526 L260 526Z',
        feather: 7, color: 'rim', size: 'small', preset: 'Cinnamon lower rim',
        copy: 'Pull a slim cinnamon-peach arc under the eye. Keep it clear below the iris, then feather a little crease rose downward into the skin.',
        why: 'The warm ledge shows the thickness of the lower lid against the white of the eye.',
        lookFor: 'A narrow contact edge and a softer pink turn below it.',
        avoid: 'An evenly dark ring. Let the lower edge thin out into both corners.',
        finishedWhen: 'The rim holds the eyeball without cutting across the lower iris.',
        halfway: 'The left rim and the middle sit against the eye. Extend the thin warm edge toward the right corner.',
        refine: {
          title: 'Soften the lower turn', mark: 'M332 438 C387 471 449 492 503 493 C571 491 639 469 676 434',
          copy: 'Feather crease rose underneath the rim while leaving the ivory edge clean.',
          color: 'shadow', size: 'medium', preset: 'Soft lower turn',
        },
      },
      {
        id: 'eye-brow-lashes', title: 'Shape the lash clusters',
        zone: 'M0 0 H960 V640 H0Z', previewPaint: reflectionReserve,
        mark: 'M292 350 C357 291 424 258 497 258 C586 257 646 287 720 335',
        partial: 'M280 357 C335 294 409 243 495 240 C569 235 640 263 700 300 Q718 314 726 331 Q699 325 681 316 C627 290 564 273 502 277 C417 275 340 323 280 357Z',
        feather: 2, tool: 'pen', color: 'accent', size: 'medium', preset: 'Joined lash roots',
        copy: 'Connect the dark upper roots in one continuous sweep above the iris. Narrow the line as it curves into the corners.',
        why: 'Joined lash roots make the upper lid feel continuous and give the pointed clusters a base.',
        lookFor: 'A connected upper sweep with a few pointed groups at each corner.',
        avoid: 'Evenly spaced lash tips. Pull the outside clusters in the direction the lid turns.',
        finishedWhen: 'Small gaps separate the tapered lash clusters and the roots still read as one curve.',
        halfway: 'The upper lash roots are joined. Pull the pointed groups away from the roots.',
        refine: {
          title: 'Flick the corner lashes', tool: 'pen', size: 'small', color: 'accent', preset: 'Tapered lash tips',
          mark: ['M292 351 Q224 373 177 338', 'M306 326 Q252 326 212 288', 'M696 317 Q744 307 751 262', 'M747 348 Q793 359 840 332'],
          copy: 'Flick outward from the wet upper roots and lift at each point. Leave small gaps between the clusters.',
        },
        extraActions: [{
          title: 'Taper the lower lashes', tool: 'pen', size: 'small', color: 'lower-lash', preset: 'Short lower flicks',
          mark: ['M378 456 Q355 463 339 487', 'M426 469 Q410 474 394 486', 'M585 467 Q600 478 608 491', 'M636 449 Q651 452 665 475'],
          copy: 'Use soft lash brown at the lower rim. Pull a few short flicks down and outward, lifting sooner than you did on the upper lashes.',
        }],
      },
      {
        id: 'eye-reflections', title: 'Place the catchlight',
        zone: 'M494 278 C508 278 519 289 519 304 C519 319 508 330 494 330 C479 330 468 320 468 304 C468 290 479 278 494 278Z',
        mark: 'M482 298 Q491 292 501 301',
        partial: 'M494 290 C502 290 508 296 508 304 C508 312 502 318 494 318 C486 318 480 312 480 304 C480 296 486 290 494 290Z',
        feather: 2, color: 'light', tool: 'pen', size: 'small', preset: 'Warm ivory catchlight',
        copy: 'Place one warm ivory dot just above and left of the pupil center. Keep the larger glow at the bottom soft and amber.',
        why: 'A single crisp light makes the wet surface read in front of the iris.',
        lookFor: 'A clean warm ivory dot with softer amber beneath it.',
        avoid: 'Adding more bright dots. This light source makes one clear reflection.',
        finishedWhen: 'The catchlight reads at a glance and the pupil still holds its shape.',
        halfway: 'A small ivory touch sets the position. Widen it into one clean round catchlight.',
      },
    ],
  },
  {
    key: 'front-nose',
    title: 'Front nose',
    intro: 'Lay in the bridge, connect the rounded tip to the wings beside it, then turn under into a soft shadow. Finish with the nostrils and two small lights.',
    subject: 'Nose', view: 'Front', lighting: 'Daylight',
    background: '#fce7d8',
    authoredStages: true,
    base: '#fbc8b8',
    shadow: '#e4a2b3',
    light: '#fff2dc',
    accent: '#ad4e42',
    colorLabels: {base: 'Warm peach', shadow: 'Cool lilac rose', light: 'Ivory', accent: 'Brick rose'},
    swatches: [
      {id: 'bridge', color: '#f8c3b8', label: 'Pale rose'},
      {id: 'plane', color: '#fcddca', label: 'Pale peach'},
      {id: 'wings', color: '#edaaa4', label: 'Warm wing rose'},
      {id: 'turn', color: '#eb9da4', label: 'Rosy underside'},
    ],
    outline: frontNoseLeftWing,
    lines: [
      frontNoseRightWing,
      'M410 132 C405 206 387 250 352 305',
      'M533 132 C539 208 563 260 598 310',
      'M436 381 C457 392 486 396 515 382',
      frontNoseLeftOpening,
      frontNoseRightOpening,
    ],
    landmarks: [
      ['Bridge', 245, 142, 474, 180],
      ['Side plane', 727, 265, 586, 278],
      ['Rounded tip', 205, 345, 474, 352],
      ['Wing', 739, 386, 639, 412],
      ['Nostril', 722, 482, 577, 437],
      ['Underside', 488, 608, 481, 520],
    ],
    stages: [
      {
        id: 'nose-bridge', title: 'Lay in the bridge and side planes',
        zone: 'M296 44H652V389H296Z', source: false, previewPaint: frontNoseBridge,
        mark: ['M410 132 C405 206 387 250 352 305', 'M533 132 C539 208 563 260 598 310'],
        partial: 'M294 35 C357 28 430 33 459 77 C467 141 445 226 444 288 Q438 368 306 389Z',
        feather: 17, tool: 'soft', size: 'large', color: 'bridge', preset: 'Soft rose side planes',
        copy: 'Glaze pale rose down each side of the bridge. Start lightly and widen the stroke as it approaches the lower nose.',
        why: 'The bridge rises into the light. The skin turns away on both sides.',
        lookFor: 'Soft rose on either side of a lighter center. The upper edges melt into the skin.',
        avoid: 'Drawing a hard outline around the bridge. Feather the rose away from the center.',
        finishedWhen: 'Both sides turn softly and leave a wide, pale strip in the middle.',
        halfway: 'The left side is laid in. Mirror its soft turn on the right, then glaze the pale center.',
        refine: {
          title: 'Keep the center pale', color: 'plane', tool: 'soft', size: 'medium', preset: 'Broad bridge glaze',
          mark: 'M470 143 Q472 207 472 283',
          copy: 'Glaze pale peach down the middle. Keep it wide and soft, with room for the thinner ivory light you will add at the end.',
        },
      },
      {
        id: 'nose-tip-wings', title: 'Join the rounded tip to the wings',
        zone: 'M0 0H960V364 C713 363 689 392 647 403 C598 410 546 397 512 407 Q474 421 434 407 C388 392 340 408 289 404 C226 398 185 363 0 364Z' +
          frontNoseBridgeHole + frontNoseTipHole,
        previewPaint: frontNoseTip(false) + frontNoseTipGlow,
        mark: 'M377 362 C427 327 487 323 532 351 Q561 369 589 379',
        halfwayPaint: frontNoseTip(true),
        feather: 5, tool: 'soft', size: 'large', color: 'base', preset: 'Round peach tip',
        copy: 'Glaze warm peach across the tip. Let it overlap into both wings, the small rounded forms on either side.',
        why: 'One connected midtone gives the tip and wings a shared surface.',
        lookFor: 'A soft tip that projects forward and two smaller wings that turn away.',
        avoid: 'Painting the tip and wings as separate circles. Overlap the peach passes.',
        finishedWhen: 'The rounded tip joins both wings through soft peach.',
        halfway: 'The peach connects the tip to the left wing. Carry the same color onto the right.',
        refine: {
          title: 'Warm the turn on each wing', color: 'wings', tool: 'soft', size: 'medium', preset: 'Warm wing glaze',
          mark: ['M296 392 Q300 421 329 433', 'M654 391 Q650 422 620 432'],
          copy: 'Brush warm rose into each side where the wing turns down. Keep the warm peach clear across the tip.',
        },
      },
      {
        id: 'nose-underside', title: 'Turn the underside into shadow',
        zone: 'M0 411 C133 408 217 392 288 415 C330 450 368 418 417 410 Q473 417 511 407 C558 412 610 443 658 412 Q789 391 960 411V640H0Z' +
          frontNoseLeftHole + frontNoseRightHole,
        previewPaint: frontNoseUndertone,
        mark: 'M309 449 C353 483 416 478 467 495 C516 502 582 480 631 451',
        halfwayPaint: frontNoseHalfShadow,
        feather: 11, tool: 'soft', size: 'large', color: 'turn', preset: 'Rosy underside',
        copy: 'Lay a soft rose band under the tip and both wings. Leave a slightly darker turn where each wing meets the shadow and keep the tip itself lighter.',
        why: 'The nose turns away from the light underneath. The shadow connects its three rounded forms.',
        lookFor: 'One continuous shadow with a warm upper edge and cooler color underneath.',
        avoid: 'Leaving a pale gap between the wings and the shadow.',
        finishedWhen: 'The shadow hugs the underside and fades gradually into the skin.',
        halfway: 'The rose turn sits below the left wing and tip. Continue it to the right, then soften it with lilac rose.',
        refine: {
          title: 'Fade the base with lilac rose', color: 'shadow', tool: 'soft', size: 'large', preset: 'Cool shadow fade',
          mark: 'M352 485 C418 521 464 537 516 526 Q572 508 605 481',
          copy: 'Glaze lilac rose low in the shadow. Ease pressure as you move downward so it disappears into the skin.',
        },
      },
      {
        id: 'nose-openings', title: 'Taper the two nostrils',
        zone: 'M331 417 C370 399 424 412 450 452 Q477 493 447 496 C424 491 400 466 367 473 Q333 475 326 449 Q322 431 331 417Z M498 455 C526 417 579 402 612 416 Q634 431 620 453 C606 474 577 467 550 478 Q513 504 495 493 Q481 484 498 455Z',
        mark: [frontNoseLeftOpening, frontNoseRightOpening],
        partial: 'M305 393H478V513H305Z',
        feather: 8, tool: 'pen', size: 'small', color: 'accent', preset: 'Tapered brick rose',
        copy: 'With a small pen, start near the outside of each wing. Press gently through the rounded end, then pull inward and lift to a fine point.',
        why: 'The openings sit back under the wings. Their inner tips taper toward the center.',
        lookFor: 'Two shallow curves that leave a clear space between their inward points.',
        avoid: 'Making round dots or connecting the two openings.',
        finishedWhen: 'Both curves taper inward and their upper edges sit tucked under the wings.',
        halfway: 'The left opening is tapered. Repeat the pressure change on the right.',
      },
      {
        id: 'nose-highlight', title: 'Place the bridge light and the tip glint',
        zone: frontNoseBridgeHole + frontNoseTipHole,
        mark: 'M469 99 C473 150 474 209 471 258',
        partial: 'M433 25H514V291H433Z',
        feather: 7, tool: 'soft', size: 'small', color: 'light', preset: 'Soft ivory bridge light',
        copy: 'Pull a thin ivory light down the bridge. Use a light touch and taper as you approach the tip.',
        why: 'The bridge catches a narrow light. The rounded tip catches a small, separate glint.',
        lookFor: 'A faint vertical light and a shorter bright drop separated by warm peach.',
        avoid: 'Joining the two lights into one continuous stripe.',
        finishedWhen: 'The tip glint is the brightest mark and the bridge light fades above it.',
        halfway: 'The bridge has its thin light. Add the short, brighter tip glint and keep a small gap between them.',
        refine: {
          title: 'Place the small tip glint', color: 'light', tool: 'pen', size: 'small', preset: 'Ivory tip glint',
          mark: 'M472 325 Q462 339 470 352',
          copy: 'Press lightly to make one small ivory drop on the rounded tip. Lift before it elongates toward the bridge.',
        },
      },
    ],
  },
  {
    key: 'front-lips',
    title: 'Front lips',
    intro: 'Paint the rose upper lip and round the coral lower lip. Join them with a tapered seam, then add the soft shadow and small cream lights.',
    subject: 'Lips', view: 'Front', lighting: 'Daylight',
    background: '#fce7d8',
    authoredStages: true,
    base: '#fba1a1',
    shadow: '#df9eb2',
    light: '#fff2dc',
    accent: '#ae393b',
    colorLabels: {base: 'Soft coral', shadow: 'Lilac rose', light: 'Warm ivory', accent: 'Deep brick rose'},
    swatches: [
      {id: 'upper', color: '#f29a9d', label: 'Soft rose'},
      {id: 'upper-turn', color: '#e47880', label: 'Muted dark rose'},
      {id: 'bloom', color: '#ffb2a8', label: 'Pale coral'},
      {id: 'lower-turn', color: '#d98187', label: 'Warm lower edge'},
    ],
    outline: frontLipBow,
    lines: [frontLipSeam, frontLipLowerTurn],
    landmarks: [
      ['Cupid’s bow', 382, 105, 431, 203],
      ['Mouth seam', 849, 244, 661, 298],
      ['Full lower lip', 849, 377, 552, 386],
      ['Cast shadow', 422, 577, 435, 495],
    ],
    stages: [
      {
        id: 'lips-upper-plane', title: 'Block the upper lip',
        zone: frontLipUpperShape, source: false, previewPaint: frontLipUpperPaint,
        mark: ['M186 274 C245 246 295 209 346 207 Q379 206 410 229', 'M453 228 C489 204 515 201 550 213 Q610 238 671 272'],
        partial: 'M110 147 C219 145 342 145 432 156 Q454 225 434 330H106Z',
        feather: 10, size: 'large', color: 'upper', preset: 'Soft rose block-in',
        copy: 'Lay soft rose over the upper lip. Follow the two rounded peaks and the small dip between them. Let the color narrow toward the corners.',
        why: 'The edge of the upper lip rises in two peaks before dipping at the center.',
        lookFor: 'Two gently rounded peaks with a shallow dip between them.',
        avoid: 'Cutting a sharp V at the center. Round the bend as you turn into the second peak.',
        finishedWhen: 'Both peaks belong to one connected rose shape.',
        halfway: 'The first peak and center dip are placed. Join the second peak and taper the color toward the far corner.',
        refine: {
          title: 'Shade the upper lip near the seam', color: 'upper-turn', tool: 'soft', size: 'medium', preset: 'Soft upper-lip shade',
          mark: 'M197 284 C251 288 292 262 342 263 C388 262 415 287 437 286 Q484 273 529 264 C583 254 618 272 670 283',
          copy: 'Glaze muted dark rose low on the upper lip, just above where the lips meet. Soften it upward into the lighter rose.',
        },
      },
      {
        id: 'lips-lower-plane', title: 'Round the lower lip',
        zone: frontLipLowerShape, source: false, previewPaint: frontLipLowerPaint,
        mark: 'M177 322 C260 370 348 416 438 421 Q584 413 704 332',
        partial: 'M110 272 C207 259 346 267 447 278 C462 339 441 437 458 481H114Z',
        feather: 14, tool: 'soft', size: 'large', color: 'base', preset: 'Soft coral lower plane',
        copy: 'Fill the lower lip with soft coral. Carry the color from the left corner around the wide lower curve and back into the right corner.',
        why: 'The lower lip bulges forward most strongly in its middle.',
        lookFor: 'One rounded form, with the widest part under the middle of the seam.',
        avoid: 'Flattening the lower lip into a stripe. Follow its curved bowl.',
        finishedWhen: 'The lower lip has a full center and small, quieter corners.',
        halfway: 'The coral under the left half is in place. Fill the right side and soften the edges before adding the pale glow.',
        refine: {
          title: 'Lift a broad glow through the middle', color: 'bloom', tool: 'soft', size: 'large', preset: 'Diffuse pale coral',
          mark: 'M248 351 C327 369 377 375 437 375 Q542 371 607 347',
          copy: 'Glaze pale coral through the middle. Keep the glow broad and soft before the small ivory reflections are added later.',
        },
      },
      {
        id: 'lips-seam', title: 'Taper the mouth seam',
        zone: 'M112 269 C179 285 245 275 300 269 C359 261 394 276 431 283 C475 279 521 262 564 270 C629 269 689 293 744 264 L763 294 C725 330 632 325 564 309 C515 302 469 326 430 324 C388 324 350 302 306 307 C239 314 173 330 118 301Z',
        mark: frontLipSeam,
        partial: 'M109 255H445 Q465 290 448 334H109Z',
        feather: 6, tool: 'pen', size: 'small', color: 'accent', preset: 'Tapered brick rose',
        copy: 'Follow the shallow rises and the small dip in the middle. Press a little more through the fuller parts and lift into the fine corners.',
        why: 'The seam shows where the lips meet and how the surface turns at each corner.',
        lookFor: 'A narrow join with a soft center dip and tapered ends.',
        avoid: 'Making a thick band of even width. Ease the pressure as the seam turns out.',
        finishedWhen: 'Both lips meet along one softly varying line.',
        halfway: 'The first corner and middle dip are set. Follow the shallow rise into the other corner.',
        repair: {
          title: 'The seam looks heavy',
          copy: 'Glaze rose into the broadest stretches. Keep a little depth at the middle dip and lift to finer points at the corners.',
        },
      },
      {
        id: 'lips-cast', title: 'Seat the lip with a soft shadow',
        zone: 'M168 358 C239 388 299 408 350 413 Q433 424 513 411 C575 407 646 381 702 352 C695 432 625 495 561 520 C488 553 407 553 338 531 C257 506 193 451 168 358Z',
        mark: 'M247 435 C304 476 364 494 433 496 C497 495 567 475 630 426',
        partial: 'M173 356 H433 Q466 461 445 553 H173Z',
        feather: 12, tool: 'soft', size: 'large', color: 'shadow', preset: 'Soft lilac cast shadow',
        copy: 'Brush lilac rose underneath the lower lip. Keep it closest to the lip and fade it as you move down into skin.',
        why: 'The rounded lower lip projects forward and casts a shadow beneath it.',
        lookFor: 'A quiet lilac shadow following the curve, with a soft outside edge.',
        avoid: 'Leaving a pale gap below the lip. Let the shadow sit right under its turn.',
        finishedWhen: 'The lip feels lifted and the shadow fades into the skin.',
        halfway: 'The left half sits against the lip. Carry the shadow across the middle and soften the far end.',
        refine: {
          title: 'Warm the lip’s lower turn', tool: 'soft', size: 'small', color: 'lower-turn', preset: 'Warm lower roll',
          mark: 'M282 422 C340 454 388 464 435 465 Q523 466 601 423',
          copy: 'Glaze a little warm rose on the lower edge of the lip. Keep this warmer than the shadow underneath and ease off at both ends.',
        },
      },
      {
        id: 'lips-gleam', title: 'Place the small ivory lights',
        zone: 'M169 256 C238 220 301 157 357 161 C387 163 410 184 431 188 C466 172 494 156 528 167 Q568 175 596 205 L582 226 C547 198 509 200 482 207 Q433 230 405 217 Q352 180 297 218 L179 277Z M299 329 C342 322 383 334 417 343 Q476 351 544 330 C541 350 495 371 450 376 Q375 392 307 354Z',
        mark: ['M233 240 Q302 184 349 182 Q388 179 429 201', 'M434 204 Q480 176 516 182 Q548 185 567 196'],
        partial: 'M151 146H605V274H151Z',
        feather: 6, tool: 'soft', size: 'small', color: 'light', preset: 'Soft ivory bow edge',
        copy: 'Brush a thin ivory light along the bow. Let it follow the peaks and narrow as each edge turns away.',
        why: 'The bow catches a thin edge light and the fuller lower lip reflects several small patches.',
        lookFor: 'A light bow with a few separate reflections below the seam.',
        avoid: 'Joining all the gloss into one stripe. Leave coral between the small shapes.',
        finishedWhen: 'The light picks out the bow and the lower curve without hiding either shape.',
        halfway: 'The thin bow light is placed. Put the separated gleams on the lower lip next.',
        refine: {
          title: 'Place the lower-lip gleams', tool: 'pen', size: 'small', color: 'light', preset: 'Broken ivory reflections',
          mark: ['M321 339 L360 353', 'M376 355 Q391 357 404 362', 'M452 361 C477 359 508 351 530 343'],
          copy: 'Place one short gleam, lift to leave a gap, then place the next. Taper the longer reflection at the right without joining it to the others.',
        },
      },
    ],
  },
  {
    key: 'ear',
    title: 'Ear',
    subject: 'Ear', view: 'Side', gender: 'Female', lighting: 'Daylight',
    intro: 'Block the peach outer rim and the pink hollow. Raise the soft inner Y between them, then round off the lobe.',
    background: '#fce7dc',
    authoredStages: true,
    base: '#f6c3ad',
    shadow: '#e8a0a2',
    light: '#fff1d9',
    accent: '#bf6c5e',
    colorLabels: {base: 'Soft peach', shadow: 'Warm rose', light: 'Peach cream', accent: 'Warm coral'},
    swatches: [
      {id: 'cast', color: '#d2a0b7', label: 'Lilac rose'},
      {id: 'ridge', color: '#fbd8bd', label: 'Light peach'},
      {id: 'pocket', color: '#ce827e', label: 'Deep rose'},
    ],
    outline: earOuter,
    lines: [
      'M409 222 C411 173 446 123 487 112 C548 93 603 143 612 205 C624 275 592 345 550 391',
      'M406 221 C436 228 473 232 500 251 C534 274 543 321 521 357 C504 386 472 401 436 404 C404 407 376 428 350 451',
      'M523 157 C548 177 559 204 570 239 C587 292 572 346 532 385 C500 413 463 423 431 445',
      'M391 311 C411 339 387 365 369 385 C358 399 353 415 354 431',
    ],
    landmarks: [
      ['Outer rim', 318, 105, 447, 88],
      ['Upper hollow', 719, 143, 504, 151],
      ['Inner Y', 725, 280, 555, 274],
      ['Lower bowl', 320, 329, 480, 324],
      ['Lobe', 255, 554, 390, 528],
    ],
    stages: [
      {
        id: 'ear-bowl', title: 'Block the rim and hollow',
        zone: earShape, source: false, previewPaint: earBlock,
        mark: 'M368 156 C409 102 463 75 515 79 C590 79 629 140 635 214 C642 294 594 379 536 429 C479 478 459 536 409 550',
        halfwayPaint: `<defs><linearGradient id="ear-block-first" x1=".30" y1=".04" x2=".46" y2=".71">
          <stop stop-color="#ffead0"/><stop offset=".63" stop-color="#f9cdb7"/><stop offset="1" stop-color="#f9cdb7" stop-opacity="0"/>
        </linearGradient></defs><path d="${earShape}" fill="url(#ear-block-first)"/>`,
        feather: 23, size: 'large', color: 'base', preset: 'Soft peach block-in',
        copy: 'Lay soft peach inside the ear outline. Keep one connected shape from the broad outer rim to the rounded lobe.',
        why: 'The peach mass establishes the raised outside shape before you paint the folds inside.',
        lookFor: 'One broad ear shape with a soft front edge, a curved rim, and a rounded bottom.',
        avoid: 'Painting the rim as a narrow outline. Keep the peach broad enough for the hollow to sit within it.',
        finishedWhen: 'Both rose hollows sit inside one continuous peach shape.',
        halfway: 'The upper half is blocked in peach. Carry it down through the lobe, then place rose in both hollows.',
        refine: {
          title: 'Place the warmer hollows', color: 'shadow', tool: 'soft', size: 'large', preset: 'Warm rose hollows',
          mark: ['M459 158 Q489 134 529 151', 'M435 258 Q497 276 507 314 Q507 359 454 381'],
          copy: 'Lay warm rose in the shallow upper cup and the wider hollow below. Leave a pale bridge between them and a peach border around them.',
        },
      },
      {
        id: 'ear-cast', title: 'Seat the ear with a soft shadow',
        zone: 'M615 111 C672 143 705 221 699 302 C696 408 612 488 552 538 C503 579 441 608 391 615 C319 626 280 585 295 535 Q323 516 338 539 C356 577 407 580 450 545 C475 516 492 483 526 452 C620 378 663 301 657 214 C656 179 644 142 615 111Z',
        mark: 'M660 218 C667 300 621 384 564 437 C506 491 476 542 434 565 Q402 582 363 573',
        partial: 'M616 125 Q690 157 709 220 V355 Q679 378 625 383 L607 300Z',
        feather: 9, size: 'large', color: 'cast', preset: 'Soft lilac shadow',
        copy: 'Brush lilac rose just behind the right edge. Follow the curve down and fade the shadow just under the lobe.',
        why: 'The cast shadow gives the ear depth against the surrounding skin.',
        lookFor: 'A soft violet strip hugging the right and lower edges, fading into peach.',
        avoid: 'An even shadow around the whole ear. Keep it strongest on the right.',
        finishedWhen: 'The outer edge feels forward and the shadow melts into the surrounding skin.',
        halfway: 'The shadow hugs the right side. Carry it around the lower turn and under the lobe with lighter pressure.',
      },
      {
        id: 'ear-ridge', title: 'Raise the soft inner Y',
        zone: 'M398 193 C436 203 479 217 503 201 Q531 183 503 149 C505 132 529 135 546 158 C569 185 583 243 585 284 C591 329 565 375 527 403 C487 431 452 421 418 437 C387 449 373 466 343 472 L339 450 C375 414 411 401 444 396 C492 389 522 360 525 322 C525 280 494 244 438 235 Q408 229 400 222Z',
        mark: 'M525 160 C555 191 575 247 572 285 C574 331 550 371 517 395 Q486 419 442 428',
        partial: 'M492 128 C528 125 558 151 575 200 C588 226 587 250 584 267 Q561 274 531 258 C528 213 514 181 493 157Z',
        feather: 8, size: 'medium', color: 'ridge', preset: 'Light peach ridge',
        copy: 'Lay light peach down the raised inner ridge. Its upper branch curves up into the top hollow, and its stem bends downward toward the lobe.',
        why: 'The raised strip splits near the top like a soft Y and separates the two rose hollows.',
        lookFor: 'A rounded inner Y, with two short arms joining a wider stem.',
        avoid: 'Drawing a literal Y as thin lines. Use peach planes and soften them into the rose.',
        finishedWhen: 'The lighter inner ridge rises clearly between the two recessed areas.',
        halfway: 'The first arm curves upward into the hollow. Broaden the stem downward and add the short arm that turns left.',
        refine: {
          title: 'Join the short arm of the Y', tool: 'soft', size: 'small', color: 'ridge', preset: 'Soft fork',
          mark: 'M409 208 C440 218 471 216 501 228 Q523 239 537 260',
          copy: 'Lay a shorter peach band across the top of the lower hollow. Join it softly into the longer raised strip.',
        },
      },
      {
        id: 'ear-pocket', title: 'Deepen the overlaps in the hollow',
        zone: 'M400 199 C407 152 454 110 496 106 C547 96 588 121 606 166 C632 223 617 288 590 347 C569 397 535 434 489 479 C469 502 451 530 414 546 C375 563 338 549 332 520 C328 498 336 469 355 446 C336 423 351 391 374 369 C397 343 400 329 388 299 C377 270 378 239 400 199Z',
        mark: 'M413 225 C448 233 487 244 508 269 Q529 293 528 319',
        partial: 'M385 200 C427 207 491 199 522 243 C533 264 537 284 514 297 C482 280 465 263 426 255 Q402 253 387 245Z',
        feather: 9, tool: 'pen', size: 'small', color: 'pocket', preset: 'Deep rose overlap',
        copy: 'Place a short deep-rose accent under the left arm of the inner Y. Feather it into the bowl so the darkest part stays close to the fold.',
        why: 'The raised fold blocks light at its upper lip and in the smaller pocket below.',
        lookFor: 'A deep edge just beneath the fold and a softer pink lower bowl.',
        avoid: 'Filling the hollow with the darkest rose. Reserve it for the places where the folds meet.',
        finishedWhen: 'The upper cup, overlap, and small bottom hook read clearly, with soft rose through the centers.',
        halfway: 'The overlap has a deep edge. Glaze the smaller pocket below and shade the inside of the upper cup.',
        refine: {
          title: 'Turn the lower pocket', tool: 'soft', size: 'small', color: 'shadow', preset: 'Warm lower pocket',
          mark: 'M397 311 C418 326 413 347 389 373 Q361 398 356 429',
          copy: 'Glaze warm rose through the small hook above the lobe. Keep it soft where it joins the wider hollow.',
        },
        extraActions: [{
          title: 'Shade the inside of the upper cup', tool: 'soft', size: 'small', color: 'pocket', preset: 'Soft cup edge',
          mark: 'M414 210 C427 154 471 112 512 113 C542 110 566 126 581 146',
          copy: 'Brush a narrow deep-rose arc just inside the upper rim. Ease off as it turns down toward the outer side, keeping the middle of the cup soft.',
        }],
      },
      {
        id: 'ear-rim-lobe', title: 'Finish the rim and round lobe',
        zone: 'M314 191 Q370 75 474 51 Q578 27 633 113 C678 181 673 258 646 332 C624 403 566 453 505 503 C462 563 418 591 371 582 Q312 576 309 521 Q318 470 367 431 C414 398 458 420 504 382 C595 305 612 214 580 151 C550 100 498 99 454 126 C411 151 399 185 391 218Z',
        mark: 'M368 163 C409 107 466 74 515 77 C549 76 577 90 595 107',
        halfwayPaint: `<defs>
          <linearGradient id="ear-rim-first" x1="0" y1=".30" x2="1" y2=".55">
            <stop stop-color="#fff2d9" stop-opacity="0"/><stop offset=".25" stop-color="#fff2d9" stop-opacity=".78"/>
            <stop offset=".70" stop-color="#fff2d9" stop-opacity=".82"/><stop offset="1" stop-color="#fff2d9" stop-opacity="0"/>
          </linearGradient>
          <filter id="soft-ear-cream"><feGaussianBlur stdDeviation="3"/></filter>
        </defs><path d="M368 162 C409 107 466 77 515 79 C554 80 575 91 594 110" fill="none"
          stroke="url(#ear-rim-first)" stroke-width="13" stroke-linecap="round" filter="url(#soft-ear-cream)"/>`,
        feather: 7, color: 'light', size: 'small', preset: 'Peach cream rim',
        copy: 'Glaze peach cream along the upper left rim, where it faces the light. Soften the pass into peach before it reaches the darker outer turn.',
        why: 'The rim catches a narrow light and the softer lobe catches a broader one.',
        lookFor: 'A wide light on the high rim, a thin warm far edge, and a softly rounded lobe.',
        avoid: 'Tracing a white border all around the ear. Taper each light or edge into the adjoining color.',
        finishedWhen: 'The rim wraps around the hollow and the lobe feels soft and round.',
        halfway: 'The upper rim catches the light. Finish the warmer far edge and soften the lobe below.',
        refine: {
          title: 'Taper the warm outer edge', tool: 'pen', size: 'small', color: 'accent', preset: 'Warm coral edge',
          mark: 'M586 93 C646 133 666 207 643 285 C620 369 555 430 492 485 Q447 543 409 560',
          copy: 'Use warm coral sparingly where the outer edge overlaps the cast shadow. Ease pressure at each end so the edge stays tapered.',
        },
        extraActions: [{
          title: 'Round the lobe with soft peach', tool: 'soft', size: 'medium', color: 'base', preset: 'Soft lobe light',
          mark: 'M352 500 Q368 460 420 446',
          copy: 'Sweep soft peach up through the lobe. Let the light broaden across the rounded pad and fade before the lower edge.',
        }],
      },
    ],
  },
  {
    key: 'collarbone',
    title: 'Collarbone',
    intro: 'Sweep the neck into both shoulders, then give the two pale ridges room to turn around a shallow center dip.',
    background: '#fee9da',
    base: '#f8c7b4',
    shadow: '#eab0a8',
    light: '#fff0d4',
    accent: '#d68373',
    outline: 'M300 56 Q473 67 653 52 C647 97 645 144 645 172 C644 256 771 307 908 342 Q920 395 856 442 C742 509 629 545 493 548 C356 546 210 513 128 460 Q70 419 18 357 C110 329 191 292 253 249 C309 204 313 148 300 56Z',
    lines: [
      'M302 58 C307 99 309 137 311 170 C309 241 194 299 27 350',
      'M653 58 C645 101 640 148 644 176 C649 241 771 307 902 344',
      'M336 185 C361 262 385 337 437 412 Q458 449 475 449 M615 189 C593 266 566 344 529 425',
      'M76 356 C178 369 273 384 336 385 Q396 384 439 444',
      'M525 438 C552 406 568 393 613 389 C705 384 816 361 867 346',
    ],
    landmarks: [
      ['Neck turn', 185, 172, 358, 255],
      ['Center dip', 458, 537, 455, 444],
      ['Lit ridge', 144, 453, 302, 408],
      ['Shoulder turn', 843, 228, 694, 247],
    ],
    stages: [
      {
        id: 'collar-neck-cylinder', title: 'Turn the neck',
        zone: 'M304 60 Q446 64 651 52 C645 114 638 157 651 202 C660 236 665 277 635 314 C599 354 557 395 521 438 Q484 468 440 455 C394 430 367 380 338 322 C318 271 300 232 309 183 Q311 125 304 60Z',
        mark: 'M613 105 C595 204 557 307 520 400 M347 127 Q388 213 457 251',
        partial: 'M288 47 H660 V256 H288Z',
        note: 'Carry the rose shadow down the neck',
        copy: 'Lay a diffuse rose shadow across the upper neck. Carry a narrower warm shadow down the right side and soften it toward the center.',
        why: 'The jaw shades the top and the neck turns away farther to the right.',
        lookFor: 'A soft upper shadow and a tapering right plane.',
        avoid: 'A straight divide down the neck. Use a gradual transition into peach.',
        finishedWhen: 'The neck narrows toward the chest through broad changes in value.',
        halfway: 'The upper shadow is placed. Continue the warmer slope down the right side.',
        size: 'large', color: 'shadow',
      },
      {
        id: 'collar-shoulder-planes', title: 'Join the shoulders to the neck',
        zone: 'M22 346 C124 309 225 283 288 223 Q315 189 311 157 C349 221 352 299 397 367 Q417 408 408 432 C320 427 237 415 167 404 Q70 404 22 357Z M636 155 Q644 217 696 249 C773 294 863 322 915 348 Q893 382 836 395 C723 415 627 432 529 447 Q532 406 557 357 C595 298 617 225 636 155Z',
        mark: 'M302 204 C277 260 189 301 99 337 M653 208 C692 271 780 311 856 335',
        partial: 'M16 152 H408 V444 H16Z',
        note: 'Sweep the shoulder slopes out from the neck',
        copy: 'Glaze pale peach out across the left slope. Use warmer rose-peach on the right and join both strokes to the sides of the neck.',
        why: 'The neck spreads into two sloped shoulder planes with different exposure to the light.',
        lookFor: 'A soft incline on both sides, with more rose on the right.',
        avoid: 'A point at the neck join. Carry broad strokes through the transition.',
        finishedWhen: 'The neck and shoulders read as one connected form.',
        halfway: 'The pale slope is connected. Paint the warmer slope to the right.',
        size: 'large', color: 'base',
      },
      {
        id: 'collar-ridges', title: 'Paint the two bone ridges',
        zone: 'M52 348 C142 356 234 371 336 378 C396 376 421 402 453 455 Q413 438 379 427 C300 425 169 395 59 384Z M516 455 C545 414 561 391 611 376 C719 359 800 354 899 333 L899 365 C795 387 714 395 622 415 Q568 427 516 455Z',
        mark: 'M84 372 C180 385 262 402 334 402 Q385 404 415 429 M545 430 Q581 402 620 402 C723 389 796 372 856 357',
        partial: 'M34 341 H464 V458 H34Z',
        note: 'Set two cream ridges with room between them',
        copy: 'Layer a pale cream sweep along the top-facing side of each collarbone. Let the strokes taper toward the outer shoulder and break at the center.',
        why: 'The raised collarbones catch light on their upper-facing ridges.',
        lookFor: 'Two separate tapered strokes with the space between them visible.',
        avoid: 'Joining the lights across the dip. Restore the warm center if the ridge strokes touch.',
        finishedWhen: 'The two ridges sit at matching heights and retain their separate turns.',
        halfway: 'The left ridge is in place. Add the right ridge with a similarly tapered inner tip.',
        size: 'small', color: 'light',
      },
      {
        id: 'collar-notch', title: 'Set the center dip and shelf shadows',
        zone: 'M54 387 C174 397 289 415 352 419 C399 427 428 434 457 445 Q430 406 413 354 C437 387 449 417 478 447 Q505 430 534 387 Q523 425 509 455 C547 434 591 423 638 415 C739 391 829 384 881 361 Q849 412 786 438 C685 477 602 475 534 500 Q471 515 433 496 C361 496 246 462 171 460 Q95 440 54 387Z',
        mark: 'M422 378 Q444 434 475 445 M151 414 Q311 440 372 449 M584 455 Q687 412 778 406',
        partial: 'M401 346 H550 V511 H401Z',
        note: 'Shade the dip and the undersides of the shelves',
        copy: 'Set a shallow rose dip where the neck narrows into the chest. Brush soft shadows beneath each cream ridge and blend down.',
        why: 'The dip recedes between the ends, and the raised bone turns away from light below each ridge.',
        lookFor: 'A small central hollow and two wider fades below the ridges.',
        avoid: 'A sharp V. Soften the bottom of the dip with a little peach.',
        finishedWhen: 'The center feels shallow and both ridge shadows taper into the chest.',
        halfway: 'The center dip is placed. Blend the broad fades beneath the ridges.',
        size: 'small', color: 'accent',
        repair: {
          title: 'The dip looks cut into the skin',
          copy: 'Glaze peach over the point of the dip. Keep a little rose between the inner ends and blur it into the chest.',
        },
      },
      {
        id: 'collar-finish', title: 'Feather the lights into the chest',
        zone: 'M257 322 Q338 339 404 367 L442 425 Q394 395 331 384 Q284 374 252 359Z M536 391 C556 356 581 329 606 322 L593 369 Q559 400 532 436Z M146 442 C244 447 333 468 417 488 Q482 507 545 496 Q683 460 775 444 L811 481 C710 545 604 561 480 558 C343 556 237 520 149 483Z',
        mark: 'M325 361 Q394 371 421 408 M588 359 Q552 391 541 421 M302 492 Q458 535 618 503',
        partial: 'M237 311 H615 V438 H237Z',
        note: 'Soften the inner lights and the area below',
        copy: 'Feather pale peach into the ridges at their inner turns. Sweep a broad pale glaze into the upper chest below the rose shadows.',
        why: 'Soft transitions join the shallow bony relief to the wider skin planes.',
        lookFor: 'Short lights near the inner turns and a quiet fade down the chest.',
        avoid: 'Sharpening every edge. Preserve the clear ridge in short stretches and soften the rest.',
        finishedWhen: 'The ridges stay visible and the chest falls away into a broad peach fade.',
        halfway: 'The inner lights are softened. Blend the fade across the upper chest.',
        tool: 'blend', size: 'medium', color: 'light',
      },
    ],
  },
]
