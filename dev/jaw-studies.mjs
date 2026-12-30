const full = 'M0 0H960V640H0Z'
const fill = (d, color, attrs = '') => `<path d="${d}" fill="${color}" ${attrs}/>`
const stroke = (d, color, width, attrs = '') => `<path d="${d}" fill="none" stroke="${color}"
  stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`
const stops = values => values.map(([offset, color, opacity = 1]) =>
  `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')
const linear = (id, from, to, values) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse"
  x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}">${stops(values)}</linearGradient>`
const glow = (id, colors) => `<radialGradient id="${id}">${stops(colors)}</radialGradient>`
const blur = (id, radius) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640">
  <feGaussianBlur stdDeviation="${radius}"/></filter>`
const clip = (id, d) => `<clipPath id="${id}">${fill(d, 'white')}</clipPath>`
const ellipse = (area, id) => `<ellipse cx="${area[0]}" cy="${area[1]}" rx="${area[2]}" ry="${area[3]}"
  transform="rotate(${area[4]} ${area[0]} ${area[1]})" fill="url(#${id})"/>`

// The far jaw is still visible in three-quarter view. The chin sits about a
// third of the way along the visible span; the near jaw runs farther back.
const femaleQuarter = {
  id: 'quarter', view: '¾ front',
  edge: 'M169 167 C183 256 237 337 299 384 C319 399 339 405 360 400 C444 386 563 326 625 281 C660 256 678 209 693 163',
  cap: 'C557 99 329 108 169 167Z',
  neck: 'M357 400 C442 388 563 326 625 281 C660 256 678 209 693 163 C687 234 681 303 700 378 Q712 436 769 500 C708 553 496 570 404 522 C397 484 409 428 357 400Z',
  neckLine: 'M358 401 C409 426 399 489 410 517 M693 178 C678 282 683 392 731 459',
  shadow: 'M357 400 C442 388 563 326 625 281 C660 256 678 209 693 163 C680 254 620 346 555 411 Q489 480 413 501 C402 454 404 419 357 400Z',
  shadowMark: 'M371 419 C457 414 575 356 640 276',
  frontMark: 'M247 297 Q304 355 354 362 C430 355 524 315 600 257',
  neckMark: 'M662 308 Q631 400 563 486',
  neckGlow: [608, 412, 111, 55, -56],
  turnMark: ['M305 388 Q329 407 360 400', 'M592 303 Q654 266 674 217'],
  litEdge: 'M307 386 C332 401 348 397 378 392 Q407 385 437 374',
  farEdge: 'M583 307 Q644 273 667 227',
  plane: 'M206 200 C306 163 430 154 542 152 Q615 148 691 169 C666 238 638 268 589 297 C510 344 432 371 355 391 Q321 398 291 372 C246 334 221 270 206 200Z',
  glow: [406, 285, 260, 91, -18],
  top: [[500, 144], [480, 319]],
  shadowRamp: [[470, 288], [541, 480]],
  anchors: [[350, 399], [631, 278], [513, 402]],
  intro: 'The far jaw narrows toward the chin. The near jaw makes a longer sweep toward the corner.',
  shade: 'Start just below the chin and widen the rose along the long near jaw. Ease the lower edge down into the neck.',
  neckCopy: 'Brush warm peach from beneath the corner down toward the center. Lift before reaching the lower edge.',
  front: 'Glaze the short far plane first. Carry the light across the chin into the longer near side.',
  contact: 'Place the stronger touch at the back corner and a smaller one where the chin rolls under.',
}

const femaleFront = {
  id: 'front', view: 'Front',
  edge: 'M192 166 C209 245 244 285 290 318 C340 356 424 421 479 426 C527 426 612 362 669 319 C717 282 750 234 765 166',
  cap: 'C608 105 353 101 192 166Z',
  neck: 'M290 318 C340 356 424 421 479 426 C527 426 612 362 669 319 C656 371 653 430 675 473 Q699 511 735 523 C618 578 343 573 222 523 C279 498 311 456 290 318Z',
  neckLine: 'M290 319 Q310 410 283 469 M669 321 Q651 408 675 472',
  shadow: 'M290 318 C340 356 424 421 479 426 C527 426 612 362 669 319 C637 410 548 470 482 497 C424 488 341 434 290 318Z',
  shadowMark: 'M321 361 C365 408 431 452 480 456 Q555 447 636 364',
  frontMark: 'M305 299 C367 342 430 389 479 389 Q531 386 653 301',
  neckMark: 'M484 447 Q510 471 516 505', neckGlow: [497, 477, 139, 54, 4],
  turnMark: ['M272 304 C297 326 327 349 358 369', 'M604 369 C632 350 655 331 678 312'],
  litEdge: 'M315 331 Q370 377 430 405', farEdge: 'M531 408 Q595 374 650 334',
  plane: 'M242 194 Q479 117 715 192 C695 279 597 361 479 416 C370 389 278 295 242 194Z',
  glow: [475, 322, 228, 122, 0], top: [[478, 139], [478, 320]],
  shadowRamp: [[480, 349], [480, 491]], anchors: [[478, 426], [668, 319], [487, 452]],
  intro: 'The full jaw is visible. The corners sit on either side of the rounded chin.',
  shade: 'Lay a connected sweep beneath the jaw from each side toward the chin. Leave the lower edge soft.',
  neckCopy: 'Glaze warm peach down from the middle of the throat and let it dissolve between the two sides.',
  front: 'Glaze pale color through the center of the jaw and follow its rising curve outward on both sides.',
  contact: 'Add small accents where each side starts to turn inward. Taper both before they reach the chin.',
}

const femaleSide = {
  id: 'side', view: 'Side',
  edge: 'M214 171 C215 231 227 279 226 326 C223 366 230 389 256 397 C285 404 341 389 384 377 C471 352 540 323 598 283 C649 247 664 203 678 159',
  cap: 'C540 103 342 97 214 171Z',
  neck: 'M310 396 Q346 389 384 377 C471 352 540 323 598 283 C649 247 664 203 678 159 C655 277 655 395 735 501 C669 553 468 566 367 523 C362 467 360 423 310 396Z',
  neckLine: 'M310 396 Q356 413 367 501 M678 175 C654 291 662 398 716 468',
  shadow: 'M308 396 Q346 389 384 377 C471 352 540 323 598 283 C649 247 664 203 678 159 C648 271 597 357 538 408 C481 455 420 477 369 505 C363 452 351 421 308 396Z',
  shadowMark: 'M329 407 C427 392 518 361 609 282',
  frontMark: 'M245 342 Q272 378 328 369 C429 350 516 315 572 278',
  neckMark: 'M643 318 Q595 417 520 474', neckGlow: [588, 403, 110, 52, -60],
  turnMark: ['M231 372 Q247 401 286 397', 'M573 299 Q630 269 651 223'],
  litEdge: 'M239 376 Q267 404 348 384', farEdge: 'M556 312 Q622 271 644 238',
  plane: 'M216 197 C366 151 517 142 666 165 C653 242 614 272 568 299 C481 350 386 369 318 390 C253 407 233 381 232 330 Q223 258 216 197Z',
  glow: [363, 321, 235, 94, -18], top: [[488, 139], [478, 311]],
  shadowRamp: [[455, 303], [534, 480]], anchors: [[267, 397], [614, 271], [496, 403]],
  intro: 'In profile, the tip sits at the front end of one long jaw. The neck tucks in behind the tip.',
  shade: 'Begin behind the tip and broaden the shadow under the long jaw. Let it taper down and away from the corner.',
  neckCopy: 'Pull a soft peach glaze diagonally toward the throat, starting below the back corner.',
  front: 'Glaze from the small forward chin along the long upper plane, easing pressure as the jaw climbs toward the back.',
  contact: 'Turn a short soft accent around the tip, then place a second small accent high at the corner.',
}

const femaleAbove = {
  id: 'above', view: 'Above',
  edge: 'M222 245 C244 305 267 333 310 361 C365 400 441 452 479 451 C521 451 591 399 650 359 C691 331 716 297 738 244',
  cap: 'C610 210 357 209 222 245Z',
  neck: 'M310 361 C365 400 441 452 479 451 C521 451 591 399 650 359 C649 413 664 447 677 470 C628 507 537 517 479 516 C405 517 323 506 281 470 C299 447 312 411 310 361Z',
  neckLine: 'M310 362 Q313 403 286 429 M650 360 Q649 401 674 432',
  shadow: 'M310 361 C365 400 441 452 479 451 C521 451 591 399 650 359 C630 421 540 490 480 489 C423 489 331 422 310 361Z',
  shadowMark: 'M338 392 C390 434 442 466 479 468 Q530 468 623 392',
  frontMark: 'M323 348 C372 382 433 419 479 417 Q525 418 637 346',
  neckMark: 'M382 451 Q473 487 574 451', neckGlow: [478, 462, 112, 23, 0],
  turnMark: ['M304 356 Q343 384 375 406', 'M588 406 Q628 378 660 351'],
  litEdge: 'M337 376 Q385 412 436 437', farEdge: 'M526 436 Q573 411 625 376',
  plane: 'M253 245 Q481 208 707 243 C675 320 614 368 546 417 Q480 462 411 416 C334 367 277 325 253 245Z',
  glow: [479, 366, 184, 84, 0], top: [[480, 239], [480, 384]],
  shadowRamp: [[479, 404], [480, 488]], anchors: [[479, 451], [650, 358], [485, 466]],
  intro: 'Seen from above, the jaw points toward the viewer and covers most of the neck.',
  shade: 'Follow the foreshortened jaw with a narrow shadow. Keep most of the shaded area tucked under the curve.',
  neckCopy: 'Use a shallow, sideways glaze on the small strip of neck below the shadow.',
  front: 'Keep the upper light short and broad. Follow the way both sides converge toward the chin.',
  contact: 'Use a light touch near each outer bend. Let the converging edges stay soft near the chin.',
}

const femaleBelow = {
  id: 'below', view: 'Below',
  edge: 'M225 171 C202 225 202 307 232 345 C258 376 275 370 307 352 C364 320 426 301 478 301 C532 301 597 322 652 352 C683 369 702 370 726 345 C758 310 757 226 736 171',
  cap: 'C609 104 353 108 225 171Z',
  neck: 'M247 359 C271 375 283 366 307 352 C364 320 426 301 478 301 C532 301 597 322 652 352 C680 366 692 373 715 359 C674 416 675 487 713 529 Q483 575 249 528 C285 481 283 407 247 359Z',
  neckLine: 'M248 359 C285 414 280 468 264 503 M715 358 C678 414 680 470 696 502',
  shadow: 'M247 359 C271 375 283 366 307 352 C364 320 426 301 478 301 C532 301 597 322 652 352 C680 366 692 373 715 359 L690 422 C618 429 570 392 478 391 C386 392 335 431 272 421Z',
  shadowMark: 'M271 389 C338 372 399 340 477 340 Q562 342 692 388',
  frontMark: 'M288 319 C348 280 417 260 479 262 Q563 261 671 319',
  neckMark: 'M370 429 Q472 404 584 430', neckGlow: [483, 440, 165, 51, 0],
  turnMark: ['M266 366 Q295 359 337 336', 'M621 336 Q662 358 691 366'],
  litEdge: 'M328 338 Q396 308 456 302', farEdge: 'M512 303 Q578 314 633 342',
  plane: 'M221 208 C334 159 592 158 741 207 C749 273 727 329 692 351 C614 321 547 286 478 286 C405 286 332 321 264 352 C228 324 216 268 221 208Z',
  glow: [479, 248, 214, 88, 0], top: [[479, 152], [479, 298]],
  shadowRamp: [[480, 301], [480, 435]], anchors: [[479, 301], [703, 362], [483, 363]],
  intro: 'Looking up reveals the underside between the corners. The chin makes a shallow rise in the middle.',
  shade: 'Fill the broad underside below the shallow rise. Bring the shade around both side turns and soften it toward the throat.',
  neckCopy: 'Sweep a broad soft pass below the underside. Leave the shadow closest to the jaw intact.',
  front: 'Light the rounded upper plane along the shallow rise. Let it fade into the sides.',
  contact: 'Use short accents where the sides roll into the underside. Leave the middle broadly shaded.',
}

const maleFront = {
  ...femaleFront,
  edge: 'M159 162 C174 230 182 275 212 305 L381 408 C407 427 443 429 478 429 C522 429 552 426 577 410 L748 305 C779 280 787 230 801 162',
  cap: 'C615 95 351 95 159 162Z',
  neck: 'M212 305 L381 408 C407 427 443 429 478 429 C522 429 552 426 577 410 L748 305 C726 387 724 452 758 508 C637 565 326 566 200 508 C232 452 232 393 212 305Z',
  neckLine: 'M213 306 C227 362 232 438 214 479 M748 307 C730 380 722 439 745 479',
  shadow: 'M212 305 L381 408 C407 427 443 429 478 429 C522 429 552 426 577 410 L748 305 C715 403 624 483 536 506 Q478 527 421 506 C326 479 242 394 212 305Z',
  shadowMark: 'M249 353 L399 446 Q479 480 562 447 L713 352',
  frontMark: 'M241 293 L396 381 Q478 400 565 379 L715 294',
  neckMark: 'M465 444 Q491 464 506 491', neckGlow: [488, 459, 144, 49, 4],
  turnMark: ['M189 278 Q199 296 212 305 L252 329', 'M705 332 L748 305 Q764 291 772 275'],
  litEdge: 'M270 337 L379 402 Q398 414 419 416', farEdge: 'M544 416 Q564 411 579 401 L688 337',
  plane: 'M189 199 Q479 119 771 198 L746 289 L565 400 Q477 424 394 400 L214 292Z',
  anchors: [[478, 429], [748, 305], [483, 461]],
  shade: 'Lay broad connected shadows under the flatter sides. Widen the join beneath the square chin.',
  front: 'Brush a flatter patch through the chin and connect it to the two lit planes that angle toward the corners.',
  contact: 'Touch each corner with the tapered pen. Lift as the marks pass onto the long diagonals.',
}

const maleQuarter = {
  ...femaleQuarter,
  edge: 'M163 159 C176 232 198 292 232 329 L296 394 Q310 411 335 414 L369 413 L637 335 Q655 329 660 308 L698 155',
  cap: 'C559 95 336 94 163 159Z',
  neck: 'M369 413 L637 335 Q655 329 660 308 L698 155 C690 260 689 353 717 420 Q738 474 772 510 C677 557 513 561 418 523 C412 482 417 440 369 413Z',
  neckLine: 'M369 413 C413 440 414 475 420 505 M698 168 C690 267 691 392 742 473',
  shadow: 'M369 413 L637 335 Q655 329 660 308 L698 155 C692 286 658 368 575 423 Q499 479 418 500 C413 456 414 439 369 413Z',
  shadowMark: 'M393 431 L545 391 Q638 372 677 282',
  frontMark: 'M249 313 L309 372 Q328 390 371 386 L620 312',
  neckMark: 'M662 338 L571 476', neckGlow: [611, 412, 102, 49, -60],
  turnMark: ['M293 391 Q310 411 335 414 L371 412', 'M607 344 L637 335 Q655 329 660 308 L667 281'],
  litEdge: 'M305 400 Q324 412 367 407 L462 379', farEdge: 'M554 356 L635 331 Q651 325 657 305',
  plane: 'M179 188 C311 143 503 136 685 160 L647 300 Q642 318 623 320 L368 398 Q331 402 309 384 L233 312Z',
  anchors: [[344, 414], [647, 331], [525, 423]],
  shade: 'Start just under the flat chin and open the shadow along the long diagonal to the corner.',
  front: 'Lay a small light on the short far plane and a longer, flatter pass along the near plane.',
  contact: 'Set the corner with one short tapered contact and use a quieter mark near the chin.',
}

const maleSide = {
  ...femaleSide,
  edge: 'M204 168 C205 228 220 280 216 325 Q207 374 229 395 Q245 410 271 409 L310 409 L613 332 Q633 327 640 305 L682 153',
  cap: 'C556 92 337 98 204 168Z',
  neck: 'M310 409 L613 332 Q633 327 640 305 L682 153 C684 260 682 377 713 442 Q735 491 767 517 C663 564 474 558 363 515 C360 462 355 427 310 409Z',
  neckLine: 'M310 409 Q356 426 363 506 M683 167 C681 301 684 412 733 481',
  shadow: 'M310 409 L613 332 Q633 327 640 305 L682 153 C679 268 652 357 557 415 Q463 482 363 503 C356 453 352 431 310 409Z',
  shadowMark: 'M332 427 L531 377 Q619 356 656 281',
  frontMark: 'M236 341 Q250 385 307 387 L558 319 Q598 307 615 288',
  neckMark: 'M650 339 L565 477', neckGlow: [597, 415, 108, 52, -61],
  turnMark: ['M218 373 Q228 409 278 409', 'M578 341 L613 332 Q633 327 640 305 L650 274'],
  litEdge: 'M231 391 Q249 409 275 404 L306 404 L358 392', farEdge: 'M536 346 L612 326 Q628 322 636 301',
  plane: 'M218 199 Q448 127 673 158 L630 291 Q622 316 604 320 L309 395 Q246 413 231 375Z',
  anchors: [[262, 409], [624, 329], [514, 414]],
  shade: 'Lay a wide shadow below the long, straighter jaw. Make it deepest near the corner, then soften into the throat.',
  front: 'Lay a flat wash along the straight upper plane. Keep a short separate light near the squarer tip.',
  contact: 'Set a small firm mark at the corner where the long edge changes direction. Use a thinner touch at the tip.',
}

const maleAbove = {
  ...femaleAbove,
  edge: 'M204 238 C223 296 244 329 280 355 L407 444 Q431 463 479 463 Q526 463 552 443 L679 354 C718 325 739 291 758 238',
  cap: 'C606 201 353 199 204 238Z',
  neck: 'M280 355 L407 444 Q431 463 479 463 Q526 463 552 443 L679 354 C672 413 685 447 702 477 Q489 558 257 477 C275 446 289 408 280 355Z',
  neckLine: 'M280 355 Q291 402 266 434 M679 355 Q666 401 693 434',
  shadow: 'M280 355 L407 444 Q431 463 479 463 Q526 463 552 443 L679 354 C665 422 565 491 514 499 Q479 508 439 499 C378 485 302 430 280 355Z',
  shadowMark: 'M308 395 L416 463 Q481 493 543 463 L653 393',
  frontMark: 'M305 347 L423 421 Q480 432 539 420 L652 348',
  neckMark: 'M370 460 Q479 496 586 460', neckGlow: [480, 469, 126, 23, 0],
  turnMark: ['M258 336 Q270 348 280 355 L329 389', 'M629 389 L679 354 Q694 343 703 330'],
  litEdge: 'M331 389 L407 443 Q419 452 438 453', farEdge: 'M522 453 Q540 450 552 441 L626 390',
  plane: 'M231 238 Q481 189 729 238 L673 338 L544 430 Q480 468 417 429 L285 339Z',
  anchors: [[479, 463], [680, 354], [484, 473]],
  shade: 'Set a short band below the flattened chin. Angle its sides outward toward the corners.',
  front: 'Glaze the shortened flat front of the jaw. Keep its break from the two angled sides visible.',
  contact: 'Touch the two side turns with the tapered pen. Keep the shorter chin edge quieter.',
}

const maleBelow = {
  ...femaleBelow,
  edge: 'M196 171 C177 229 178 308 200 347 Q224 383 265 368 L375 321 Q405 306 479 306 Q552 305 585 322 L695 368 Q734 384 759 347 C784 305 782 227 764 171',
  cap: 'C616 99 350 103 196 171Z',
  neck: 'M213 366 Q237 379 265 368 L375 321 Q405 306 479 306 Q552 305 585 322 L695 368 Q725 381 747 366 C716 423 715 485 744 533 Q480 576 220 531 C250 485 246 419 213 366Z',
  neckLine: 'M213 366 Q251 430 236 506 M747 366 Q711 429 727 506',
  shadow: 'M213 366 Q237 379 265 368 L375 321 Q405 306 479 306 Q552 305 585 322 L695 368 Q725 381 747 366 L723 432 C627 430 572 395 479 395 C378 396 325 432 238 433Z',
  shadowMark: 'M242 393 L374 358 Q479 326 587 361 L718 393',
  frontMark: 'M261 317 L375 277 Q416 262 479 262 Q548 261 586 279 L701 318',
  neckMark: 'M358 446 Q480 414 600 445', neckGlow: [480, 454, 166, 52, 0],
  turnMark: ['M225 374 Q241 375 265 368 L325 342', 'M635 343 L695 368 Q720 377 737 373'],
  litEdge: 'M308 347 L375 321 Q409 307 445 308', farEdge: 'M516 308 Q558 308 585 323 L652 350',
  plane: 'M196 199 Q480 107 766 199 Q767 307 733 354 L589 305 Q479 274 369 305 L231 354 Q196 309 196 199Z',
  anchors: [[479, 306], [725, 375], [483, 366]],
  shade: 'Block the broad underside below the shallow center. Keep the straighter outer breaks and soften the rear edge.',
  front: 'Lay a flatter wash just above the center. Keep the side planes distinct as they angle outward.',
  contact: 'Place a small firm accent near each outer break. Leave the wide center open.',
}

const lights = [
  {id: 'daylight', title: 'Daylight', background: '#fee9da', base: '#f7c6b0', mid: '#ed9d92', shade: '#cc8790',
    light: '#fff1d8', accent: '#b95f50', reflected: '#fbd8be',
    names: ['Warm peach', 'Dusty rose', 'Pale peach', 'Warm rose edge', 'Soft reflected peach']},
  {id: 'side-light', title: 'Side light', background: '#493238', base: '#c08a7e', mid: '#a36b72', shade: '#805467',
    light: '#fac191', accent: '#925d65', reflected: '#d7a087',
    names: ['Muted peach', 'Plum rose', 'Warm apricot', 'Warm edge rose', 'Reflected apricot']},
  {id: 'rim-light', title: 'Rim light', background: '#302538', base: '#805d6f', mid: '#85566a', shade: '#573e59',
    light: '#ae7f7c', accent: '#b07873', reflected: '#ffc88a',
    names: ['Muted rose', 'Deep plum', 'Quiet warm light', 'Soft edge rose', 'Amber rim']},
  {id: 'neon', title: 'Neon', background: '#26203b', base: '#816993', mid: '#815b88', shade: '#514166',
    light: '#a2a2bd', accent: '#a56992', reflected: '#82dce8', pink: '#e982b5',
    names: ['Violet rose', 'Deep indigo', 'Cool violet glaze', 'Orchid edge', 'Cyan edge light']},
]

const progressSteps = ['underplane', 'neck', 'cheek', 'contact', 'context']

function createJaw(pose, light, gender, key, reference) {
  const flat = gender === 'Male'
  const side = light.id === 'side-light'
  const rim = light.id === 'rim-light'
  const neon = light.id === 'neon'
  const softThroat = flat && pose.id === 'front' && light.id === 'daylight'
  const [baseName, shadeName, lightName, edgeName, reflectedName] = light.names
  const neckColor = softThroat ? light.reflected : light.base
  const [chin, corner, underside] = pose.anchors
  const face = pose.edge + pose.cap
  const clipFace = clip('jaw-face', face)
  const clipNeck = clip('jaw-neck', pose.neck)
  const upper = linear('jaw-upper', ...pose.top, [[0, 'white', 0], [.34, 'white', .10], [.7, 'white', .65], [1, 'white']])
  const upperMask = `${upper}<mask id="jaw-fade-upper">${fill(full, 'url(#jaw-upper)')}</mask>`
  const bottomFrom = [480, pose.id === 'above' ? 389 : 310]
  const bottomTo = [480, pose.id === 'above' ? 504 : 529]
  const bottom = linear('jaw-bottom', bottomFrom, bottomTo,
    [[0, 'white'], [.43, 'white', .84], [.75, 'white', .25], [1, 'white', 0]])
  const bottomMask = `${bottom}<mask id="jaw-fade-bottom">${fill(full, 'url(#jaw-bottom)')}</mask>`
  const prepared = `<defs>${upperMask}${bottomMask}
    ${linear('jaw-skin', [405, 210], [472, 434], [[0, light.base, .52], [.7, light.base, .8], [1, light.base, .98]])}
    ${linear('jaw-neck-base', [418, 345], [570, 480], [[0, light.mid, .43], [.60, light.base, .48], [1, light.base, .27]])}
  </defs>${fill(full, light.background)}
  <g mask="url(#jaw-fade-upper)"><g mask="url(#jaw-fade-bottom)">${fill(pose.neck, 'url(#jaw-neck-base)')}
    ${stroke(pose.neckLine, light.accent, 2.5, 'opacity=".23"')}
  </g></g>${fill(face, 'url(#jaw-skin)', 'mask="url(#jaw-fade-upper)"')}`

  const shadePaint = `<defs>${clipNeck}${bottomMask}${upperMask}${blur('jaw-lower-blend', flat ? 7 : 13)}
    ${linear('jaw-undercast', ...pose.shadowRamp,
      [[0, light.shade, .97], [.41, light.shade, .88], [.72, light.shade, .62], [1, light.shade, .04]])}
  </defs><g clip-path="url(#jaw-neck)" mask="url(#jaw-fade-bottom)"><g mask="url(#jaw-fade-upper)">
    ${fill(pose.shadow, 'url(#jaw-undercast)', 'filter="url(#jaw-lower-blend)"')}
  </g></g>`
  const [neckX, neckY, neckLength, neckWidth, neckAngle] = pose.neckGlow
  const neckOpacity = pose.id === 'above' ? .89 : light.id === 'daylight' ? .68 : .47
  const neckPlane = `<defs>${clipNeck}${bottomMask}${upperMask}
    ${glow('jaw-neck-light', [[0, neckColor, neckOpacity], [.48, neckColor, neckOpacity * .72], [1, neckColor, 0]])}
  </defs><g clip-path="url(#jaw-neck)" mask="url(#jaw-fade-bottom)"><g mask="url(#jaw-fade-upper)">
    ${ellipse([neckX, neckY, neckLength + 18, neckWidth + 27, neckAngle], 'jaw-neck-light')}
  </g></g>`
  const frontStops = [[0, light.light, rim ? .38 : .9], [.42, light.light, rim ? .29 : .68], [1, light.light, 0]]
  const sideStops = [[0, light.light, .80], [.3, light.light, .69], [.64, light.light, .30], [1, light.light, 0]]
  const upperPaint = `<defs>${upperMask}${clipFace}${glow('jaw-pale-glaze', frontStops)}
    ${linear('jaw-lit-wide', [chin[0] - 140, chin[1] - 78], [chin[0] + 218, chin[1] + 18], sideStops)}
    ${linear('jaw-lit-flat', [453, 283], [480, 432], [[0, light.light, 0], [.51, light.light, rim ? .25 : .42], [1, light.light, rim ? .43 : .72]])}
    ${blur('jaw-plane-edge', flat ? 9 : 21)}
  </defs><g mask="url(#jaw-fade-upper)" clip-path="url(#jaw-face)">
    ${side ? fill(pose.plane, 'url(#jaw-lit-wide)', 'filter="url(#jaw-plane-edge)"') :
      flat ? fill(pose.plane, 'url(#jaw-lit-flat)', 'filter="url(#jaw-plane-edge)"') : ellipse(pose.glow, 'jaw-pale-glaze')}
  </g>`
  const tapered = (id, color, d, width, soft) => `<defs>
    <linearGradient id="${id}" x1="0" y1=".2" x2="1" y2=".5">
      ${stops([[0, color, 0], [.24, color, .77], [.69, color, .83], [1, color, 0]])}</linearGradient>
    ${blur(id + '-soft', soft)}
  </defs>${stroke(d, `url(#${id})`, width + soft * 2, `filter="url(#${id}-soft)" opacity=".50"`)}
    ${stroke(d, `url(#${id})`, width)}`
  const contact = [pose.turnMark].flat().map((mark, index) =>
    tapered(`jaw-contact-${index}`, light.accent, mark, flat ? 3.9 : 2.7, flat ? 3 : 5)).join('')
  const reflected = tapered('jaw-reflect', light.reflected, pose.litEdge, rim || neon ? 3.5 : 7, rim || neon ? 4 : 6)
  const pink = neon ? tapered('jaw-pink', light.pink, pose.farEdge, 3.1, 4) : ''
  const finish = reflected + pink
  const swatches = [{id: 'reflected', color: light.reflected, label: reflectedName},
    ...(neon ? [{id: 'pink', color: light.pink, label: 'Pink reflected edge'}] : [])]
  const limit = x => `M0 0H${x} Q${x + 53} 334 ${x + 21} 640H0Z`
  const reflectionCut = pose.id === 'quarter' || pose.id === 'side' ? chin[0] + 10 : chin[0] - 112
  const stage = (index, title, fields) => ({
    id: key + '-' + progressSteps[index], title, zone: full, source: false, feather: 12, tool: 'soft', ...fields,
  })
  const finishCopy = rim ? 'Touch a narrow amber line to the exposed turn. Lift at both ends so the rim stays short.' :
    neon ? 'Glaze cyan along the light-facing turn. Lift before the line reaches the far edge.' :
      'Put a short return of warm peach on the chin-side turn. Let it dissolve into the plane above.'
  return {
    key, reference, title: `Jaw · ${pose.view}`, subject: 'Jaw', unit: 'Face', view: pose.view, gender,
    lighting: light.title, intro: `${pose.intro} ${flat ?
      'This model’s flatter planes meet at a firmer corner.' : 'This model’s jaw turns through a soft, continuous curve.'}`,
    background: light.background, authoredStages: true, preparedBackdrop: prepared,
    base: light.base, shadow: light.shade, light: light.light, accent: light.accent,
    colorLabels: {base: baseName, shadow: shadeName, light: lightName, accent: edgeName}, swatches,
    outline: pose.edge, lines: [pose.frontMark],
    landmarks: [
      ['Chin turn', 118, chin[1] + 53, ...chin],
      ['Jaw corner', 835, corner[1] - 24, ...corner],
      ['Underside', 782, underside[1] + 63, ...underside],
    ],
    stages: [
      stage(0, 'Shade the underside of the jaw', {
        previewPaint: shadePaint, mark: pose.shadowMark, partial: limit(chin[0] + 47),
        size: 'large', color: 'shadow', preset: shadeName,
        copy: pose.shade + (flat ? ' Keep the bend at the corner clear and soften the shadow lower down.' : ''),
        why: 'The jaw blocks light from reaching the skin immediately under it.',
        lookFor: 'One attached shadow that is strongest near the turn.',
        avoid: 'Drawing a narrow dark outline along the whole jaw.',
        finishedWhen: 'The jaw projects above a broader, softer shadow.',
        halfway: 'The first stretch of shade is placed. Carry it along the rest of the turn and lift into the neck.',
      }),
      stage(1, 'Soften the upper neck plane', {
        previewPaint: neckPlane, mark: pose.neckMark, partial: limit(neckX - 20),
        size: 'large', color: softThroat ? 'reflected' : 'base', preset: softThroat ? reflectedName : baseName, copy: pose.neckCopy,
        why: 'The skin just below the jaw rolls away as it joins the neck.',
        lookFor: 'A quiet shift in value beneath the stronger jaw shadow.',
        avoid: 'Making a bright stripe or carrying the neck detail too far down.',
        finishedWhen: 'The shadow stays attached to the jaw and fades toward the neck.',
        halfway: 'The warm neck tone begins to turn. Finish the soft pass beneath the jaw.',
      }),
      stage(2, 'Light the plane above the jaw', {
        previewPaint: upperPaint, mark: pose.frontMark, partial: limit(chin[0] + 42), compare: true,
        size: 'large', color: 'light', preset: lightName,
        copy: pose.front + (side ? ' Spread the warm light on the left and leave the far plane in plum.' :
          rim ? ' Keep the broad plane quiet so the narrow rim can show later.' :
            neon ? ' Use a cool violet glaze and leave room for the two colored reflections.' : ''),
        why: 'The face of the jaw catches light before it tips toward its underside.',
        lookFor: flat ? 'A flat lit plane ending in a clear turn.' : 'A broad wash that rounds gently into the chin.',
        avoid: 'Squeezing the light into a bright line right on the edge.',
        finishedWhen: 'The upper plane reads clearly above the darker underside.',
        halfway: 'The first part of the upper plane is lit. Continue the glaze along the jaw.',
      }),
      stage(3, flat ? 'Define the flatter jaw corner' : 'Set the short turning accents', {
        previewPaint: contact, mark: pose.turnMark, partial: limit(chin[0] + 44),
        size: 'small', tool: flat ? 'pen' : 'soft', color: 'accent', preset: edgeName,
        copy: pose.contact,
        why: 'A short edge accent shows where the jaw changes direction most clearly.',
        lookFor: flat ? 'A firm corner with the long edge quieter.' : 'A tapered edge that disappears into the soft turn.',
        avoid: 'Outlining both sides from end to end.',
        finishedWhen: 'The short accents clarify the turn without flattening the wash.',
        halfway: 'One turning accent is in place. Finish the other with a lighter touch.',
      }),
      stage(4, rim ? 'Add the narrow amber rim' : neon ? 'Add the colored edge reflections' : 'Add a small reflected light', {
        previewPaint: finish, mark: pose.litEdge, partial: limit(reflectionCut), feather: 5,
        size: 'small', color: 'reflected', preset: reflectedName, copy: finishCopy,
        why: 'A little reflected light picks up the turn and helps it read as a rounded form.',
        lookFor: 'A small bright edge beside a much broader plane.',
        avoid: 'Carrying the edge light along the entire jaw.',
        finishedWhen: 'The chin and corner stay clear and the light tapers into the surrounding skin.',
        halfway: 'The first short reflection is placed. Taper the remaining edge into the skin.',
        ...(neon ? {extraActions: [{title: 'Reflect pink on the far turn', tool: 'soft', size: 'small',
          color: 'pink', preset: 'Pink reflected edge', mark: pose.farEdge,
          copy: 'Glaze a separate pink accent on the far turn. Leave some violet between the two lights.'}]} : {}),
      }),
    ],
    painted: [shadePaint, neckPlane, upperPaint, contact, finish],
  }
}

export const jawPilot = createJaw(femaleQuarter, lights[0], 'Female', 'jaw', 'jaw-female-quarter-daylight')
const models = [
  ['Female', [femaleFront, femaleQuarter, femaleSide, femaleAbove, femaleBelow]],
  ['Male', [maleFront, maleQuarter, maleSide, maleAbove, maleBelow]],
]
export const jawStudies = models.flatMap(([gender, poses]) => {
  const prefix = `jaw-${gender.toLowerCase()}`
  const lessons = poses.flatMap(pose => lights
    .filter(light => pose !== femaleQuarter || light.id !== 'daylight')
    .map(light => createJaw(pose, light, gender, `${prefix}-${pose.id}-${light.id}`)))
  const key = prefix + '-checkpoint'
  const reference = prefix + '-quarter-daylight'
  const checkpoint = createJaw(poses[1], lights[0], gender, key, reference)
  return [...lessons, {...checkpoint, checkpoint: true, title: 'Jaw checkpoint',
    intro: 'Paint the turn from chin to corner, then connect the broad upper plane, underside and small edge touches.'}]
})
