import {materials} from './materials.mjs'
import {portrait} from './portrait.mjs'
import {studio} from './studio.mjs'

function assignment(source, key, title, intro, brief, passes, finishedWhen) {
  const [first, ...extraActions] = passes
  return {
    ...source,
    key,
    title,
    intro,
    reference: source.key,
    checkpoint: false,
    gender: undefined,
    brief,
    finishTitle: `${title} complete`,
    stages: [{
      ...first, id: `${key}-paint`, title, finishedWhen, extraActions,
    }],
  }
}

const paint = (preset, title, copy) => {
  const {color, tool, size, diameter, strength} = preset
  return {color, tool, size, diameter, strength, title, copy}
}

const sunlight = studio.find(({key}) => key === 'hard-sun-portrait')
const pendant = materials.find(({key}) => key === 'glass-pendant')
const bob = portrait.find(({key}) => key === 'full-head')

export const independentAssignments = [
  assignment({...sunlight, lightSources: sunlight.lightSources.map(source => ({...source, color: '#944c34'}))},
    'lighting-assignment', 'Direct sun portrait assignment',
    'Paint a face in high direct sun. Work from the outline and make the light readable at thumbnail size.', {
      showLight: true,
      alt: 'Unpainted portrait outline with sunlight arrows entering from the upper left',
      prompt: 'Imagine bright midday sun above and to the screen left. Decide which forms cast shadows onto other forms. Keep the shadow family connected as you carry the light across the face, hair and shirt.',
    }, [
      paint(sunlight.stages[0], 'Block the skin midtone', 'Lay the warm peach as an even base so the light and shade can be compared against it.'),
      paint(sunlight.stages[1], 'Check the cast edges', 'Compare the edge of the fringe shadow with the gradual turn of the cheek. Sharpen the edge nearest the fringe.'),
    ], 'The face reads under one high source, with clear cast shadows and quieter turning planes.'),
  assignment(pendant, 'materials-assignment', 'Glass and gold assignment',
    'Paint the different surfaces of a cut glass pendant and its narrow gold setting.', {
      alt: 'Unpainted outline of a faceted teardrop pendant and its chain',
      prompt: 'Paint a cool glass jewel in a warm gold setting. Choose where a pale flash crosses a facet, where blue deepens and where light shines through the glass. Give the metal its own edge treatment.',
    }, [
      paint(pendant.stages[0], 'Check the facet boundaries', 'Look for straight joins between the blue planes. Keep the value inside each plane simple.'),
      paint(pendant.stages[1], 'Check the transmitted light', 'Let one plane change gently into mint. Keep that transition inside the cut face.'),
      paint(pendant.stages.at(-1), 'Check the gold setting', 'Keep the warm rim slender and let small prongs interrupt it.'),
    ], 'The glass has a readable cut and a sense of depth. A slim warm setting holds the stone.'),
  assignment(bob, 'portrait-assignment', 'Portrait focal point assignment',
    'Paint a three-quarter head and use your strongest contrasts and crispest edges to bring attention to the nearer eye.', {
      showLight: true,
      alt: 'Unpainted outline of a three-quarter head and bob with soft daylight from the upper left',
      prompt: 'Use soft daylight to connect the cheek, neck and chestnut hair. Make the nearer eye the focal point using a few selected edges and contrasts. Decide which hair and skin details to keep broad.',
    }, [
      paint(bob.stages[0], 'Check the silhouette', 'Compare the whole head and surrounding hair at thumbnail size. The tilt should stay clear when the small details disappear.'),
      paint(bob.stages[2], 'Check the large lights', 'Group the forehead and cheek light. Give the throat enough shade to turn under the jaw.'),
      paint(bob.stages.at(-1), 'Check the focal eye', 'Keep a firm upper lid and a compact reflection on the wider eye. Soften competing highlights on the mouth and hair.'),
    ], 'The near eye draws attention first and the rest of the portrait reads as connected planes.'),
]

const skin = {
  base: '#f3b49b', shadow: '#d58f83', light: '#ffe0c2', accent: '#ab6862',
  colorLabels: {base: 'Peach midtone', shadow: 'Rose shadow', light: 'Warm cream', accent: 'Deep rose'},
}
const cloth = [
  {id: 'cloth', color: '#75658b', label: 'Violet cloth'},
  {id: 'cloth-shadow', color: '#514363', label: 'Violet seam shadow'},
  {id: 'cloth-light', color: '#a499ae', label: 'Soft violet highlight'},
]

function pass(id, title, zone, mark, [color, size, tool = 'soft'], copy, why, lookFor, halfway, options = {}) {
  return {id, title, zone, mark, color, size, tool, copy, why, lookFor, halfway, ...options}
}

function integrated(key, title, subject, view, intro, form, stages) {
  return {
    ...skin, ...form,
    key, title, subject, view, intro, checkpoint: true, lighting: 'Soft daylight', background: '#feece2',
    unit: key === 'combined-leg' ? 'Lower body' : 'Upper body',
    stages: stages.map(stage => ({...stage, id: `${key}-${stage.id}`})),
  }
}

const torsoSkin = 'M446 23 Q446 46 437 52 Q400 73 373 83 C343 84 324 96 314 126 Q307 151 314 185 C316 201 330 215 363 223 Q373 256 384 286 Q390 307 385 333 Q383 345 385 373 Q384 389 369 432 Q399 450 481 453 Q551 452 594 432 Q582 402 579 382 Q582 357 574 329 Q567 306 579 277 Q589 250 598 224 Q628 220 648 187 Q655 158 650 130 Q637 89 601 84 Q568 75 535 58 Q521 49 521 22 Q484 17 446 23Z'
const torsoCloth = 'M369 430 Q402 450 481 453 Q551 452 594 430 Q600 451 603 471 Q614 513 616 550 L615 563 Q590 585 486 581 L482 558 L477 580 Q402 587 349 567 Q343 564 346 548 Q346 508 361 461Z'
const torsoOutline = `${torsoSkin} ${torsoCloth}`

const torso = integrated('combined-torso', 'Combined torso', 'Torso', 'Front',
  'Build one continuous torso study from the collarbones through the rib cage, waist and pelvis. Follow the same daylight across the shoulders, skin and cloth.', {
    outline: torsoOutline, gender: 'Male', swatches: cloth, baseShapes: [{path: torsoCloth, color: 'cloth'}],
    lines: [
      'M374 84 Q424 86 463 92 Q477 93 485 99 Q501 89 535 88 L598 84',
      'M359 167 C368 201 395 214 438 208 Q474 206 482 184 Q486 171 485 145 M486 174 Q487 201 528 208 C567 214 600 198 609 165',
      'M485 202 Q483 254 484 295 L483 364 M369 207 Q383 240 412 253 M597 205 Q580 245 554 258',
      'M382 379 Q402 386 420 425 M576 383 Q557 385 539 420 M477 362 Q483 355 490 362',
      'M363 451 Q391 476 483 476 Q571 471 601 450 M483 475 Q486 521 482 555 M349 551 Q406 576 478 566 M487 566 Q561 573 614 550',
    ],
    landmarks: [['Collarbone', 368, 59, 431, 89], ['Sternum', 578, 112, 486, 115],
      ['Rib turn', 330, 260, 389, 255], ['Waist', 619, 326, 572, 318], ['Hip crest', 328, 406, 401, 396]],
    lightSources: [{label: 'Broad daylight', color: '#39454c', x: 88, y: 70, paths: ['M103 88L250 148', 'M120 124L274 177']}],
  }, [
    pass('block', 'Block the rib cage and pelvis', torsoOutline, 'M449 122 Q481 190 482 269 L482 425',
      ['base', 'large'], 'Block the shoulder span and chest, then join the tapering waist to the widening pelvis in peach. Fill the shorts in violet.',
      'These large shapes set the proportions that the smaller forms will follow.',
      'A wide upper torso, a narrow waist and a clear cloth boundary.',
      'The upper torso is blocked. Carry peach through the waist and fill the shorts.',
      {block: true, partial: 'M303 12H660V285H303Z',
        extraActions: [{title: 'Fill the shorts', copy: 'Brush violet across the hips. Follow the shallow curve of the waistband and leave the leg opening between the hems.',
        color: 'cloth', tool: 'soft', size: 'large', mark: 'M371 479 Q473 500 595 477'}]}),
    pass('chest', 'Join the collarbones to the chest', 'M312 120 Q333 86 376 82 L439 55 L445 22 L521 23 Q522 52 538 59 Q572 80 604 85 Q642 94 650 132 Q652 173 634 191 Q614 205 600 184 Q568 220 523 211 Q494 207 483 188 Q471 211 433 212 Q383 219 359 184 Q340 206 317 188Z',
      'M376 87 Q434 89 470 94 L483 101 M491 99 Q531 85 596 85 M366 171 Q392 203 440 202 M500 199 Q550 225 598 184',
      ['light', 'medium'], 'Carry cream across the two shallow collarbone ridges, then widen the light on the chest. Leave a narrow turn where the planes meet at the sternum.',
      'The collarbones bridge the shoulders and meet above the chest, which rounds more gradually.',
      'Two rounded chest planes under one continuous band of light.',
      'The collarbone band connects. Round the second chest plane and shade the undersides.',
      {extraActions: [{title: 'Wrap the lower chest', copy: 'Use rose to turn both lower edges. Feather the shadow where each pectoral meets the rib cage.',
        color: 'shadow', tool: 'soft', size: 'medium', mark: 'M364 182 Q397 222 464 202 M499 201 Q549 224 596 184'}]}),
    pass('ribs', 'Turn the ribs into the waist', 'M359 199 Q381 215 406 225 Q399 253 435 274 Q422 305 429 330 Q421 351 420 371 L394 392 L379 385 Q386 353 383 331 Q391 308 380 275Z M602 199 Q585 220 560 224 Q563 250 536 274 Q551 307 539 330 Q547 358 550 371 L572 393 L583 377 Q581 349 575 329 Q568 311 580 276Z',
      'M372 218 Q392 255 414 282 Q420 311 409 355 M591 216 Q570 250 550 281 Q539 314 554 352',
      ['shadow', 'large'], 'Glaze from just below each armpit down the outer ribs. Let the bands narrow and soften where the waist pinches inward.',
      'The side planes link the projecting chest to the sloping waist on each side.',
      'The darkest side turn stays high and light flows down the center.',
      'One side turns in at the waist. Match the narrowing on the other side.'),
    pass('abdomen', 'Stack the abdomen planes', 'M400 217 Q438 211 477 199 L485 207 L495 203 Q522 218 567 219 Q551 245 547 271 Q535 293 544 329 Q539 344 518 352 L484 374 L451 344 Q430 335 425 309 Q423 284 411 265Z',
      'M426 226 Q455 249 477 228 M492 233 Q516 248 543 228 M436 266 Q457 282 478 270 M490 267 Q522 286 540 270 M446 304 Q462 319 479 306 M491 307 Q512 320 527 307',
      ['shadow', 'medium'], 'Set shallow bends beneath the upper and middle abdominal planes. Leave a softer interval on each side of the centerline and taper the marks as they descend.',
      'The abdomen is one long volume with a few small turns across its face.',
      'Broad peach bridges between short rose folds, with the clearest turns near the ribs.',
      'The upper turns are placed. Use less contrast as the forms descend.',
      {extraActions: [{title: 'Open the front planes', copy: 'Glaze peach cream toward the tops of selected planes, just enough to distinguish them from the bends below.',
        color: 'light', tool: 'soft', size: 'small', mark: 'M435 220 L457 222 M508 222 L531 221 M444 260 L464 262'}]}),
    pass('pelvis', 'Connect the waist to the hip crests', 'M384 347 Q421 357 432 401 Q459 426 483 429 Q517 408 528 373 Q550 355 579 352 Q575 377 586 409 L594 431 Q553 453 480 452 Q407 448 368 431 Q378 397 384 347Z',
      'M389 380 Q412 392 425 434 M568 380 Q546 393 532 437',
      ['shadow', 'medium'], 'Angle muted rose down and inward from each hip crest. Keep the broad front plane softer and follow the light into the top of the waistband.',
      'The inward sloping side turns give the pelvis a different direction from the rib cage.',
      'A pelvis that widens below the waist, with two diagonal turns above the cloth.',
      'The left hip edge is placed. Turn the other one inward toward the waistband.'),
    pass('shorts', 'Wrap the shorts around the pelvis', torsoCloth,
      'M367 447 Q408 474 485 472 Q556 472 599 450 M393 492 Q440 505 475 549 M573 492 Q536 504 493 545',
      ['cloth-shadow', 'medium'], 'Darken the underside of the waistband and gather a few broad folds toward the center. Follow the same hip arc with a softer violet above the seam.',
      'Cloth wraps over the pelvis and folds where its width travels inward.',
      'A continuous waistband and two legs with distinct openings.',
      'The waistband wraps across the hips. Feed the fold shadows toward the center.',
      {extraActions: [{title: 'Lift the band edge', copy: 'Skim pale violet along the upper rim and ease away as the band turns down the sides.',
        color: 'cloth-light', tool: 'soft', size: 'small', mark: 'M382 445 Q481 472 583 443'}]}),
    pass('accents', 'Finish the shallow contacts', 'M392 180 Q405 176 416 184 L416 195 L387 197Z M552 180 Q566 178 576 187 L572 197 L548 197Z M473 356 L493 356 L491 371 L473 372Z M475 94 L495 94 L493 107 L475 107Z',
      'M481 99 L486 101 M400 190 Q407 194 412 189 M555 189 Q561 194 566 189 M479 361 Q485 356 490 361',
      ['accent', 'small'], 'Add a small contact in the collarbone hollow, over the navel and at each chest accent. Feather their outer edges and keep the large torso turns dominant.',
      'Short accents locate the surface landmarks without dividing the large forms.',
      'A few small contacts that support one connected torso in daylight.',
      'The chest contacts follow the broad planes. Place the shorter navel accent.', {feather: 4}),
  ])

const armOutline = 'M437 132 C424 106 422 78 437 52 C452 27 480 17 502 21 Q524 25 541 47 Q554 59 548 76 Q541 94 518 114 C524 148 526 182 516 224 Q510 240 515 257 Q517 269 508 282 C504 325 492 351 478 378 Q461 410 453 449 C451 455 458 470 459 490 L460 515 C459 530 466 544 466 558 Q466 572 461 574 Q455 576 454 563 Q452 544 447 534 Q446 553 449 574 Q450 593 442 595 Q435 596 434 584 L431 542 Q426 557 430 579 Q433 601 425 603 Q417 605 417 592 L412 538 Q407 551 407 567 L411 586 Q414 596 407 595 Q400 593 397 579 Q390 559 394 535 Q389 544 383 547 Q376 548 376 542 Q383 529 383 518 Q383 504 396 485 L410 459 Q410 440 418 425 Q428 394 429 366 C425 322 434 292 447 263 Q456 246 450 229 C436 205 432 170 437 132Z'

const arm = integrated('combined-arm', 'Combined arm', 'Arm', 'Back and side',
  'Connect the shoulder, upper arm, forearm and open hand in one painting. Change the plane direction at each joint while keeping the light consistent.', {
    outline: armOutline,
    lines: [
      'M435 123 Q442 150 455 146 Q469 140 485 116 Q502 95 511 66',
      'M518 116 Q520 145 512 180 Q502 205 499 235 M440 152 Q440 196 454 224',
      'M453 242 Q465 242 473 227 M491 259 Q501 243 513 251',
      'M445 280 Q442 303 440 333 Q438 354 429 390 M486 275 Q466 319 453 376 Q447 406 430 435',
      'M413 448 Q425 450 452 439 M414 463 Q403 491 398 513 M431 468 Q428 497 422 515 M441 474 Q445 497 446 517',
      'M395 520 Q398 529 394 537 M409 535 L412 534 M422 541 L432 537 M440 535 L448 531',
    ],
    landmarks: [['Deltoid', 587, 52, 501, 74], ['Upper arm', 378, 167, 472, 171],
      ['Elbow', 580, 247, 504, 254], ['Forearm ridge', 360, 333, 446, 338],
      ['Wrist', 550, 434, 451, 447], ['Knuckle row', 537, 515, 436, 526]],
    lightSources: [{label: 'Broad daylight', color: '#39454c', x: 134, y: 72, paths: ['M153 91L359 121', 'M167 131L367 165']}],
  }, [
    pass('block', 'Block the shoulder-to-hand silhouette', armOutline,
      'M484 49 Q451 104 469 155 Q479 191 478 233 Q473 291 453 343 Q436 398 431 452 Q419 478 418 517',
      ['base', 'large'], 'Block in peach down the arm. Keep the shoulder cap broad, let the forearm widen below the elbow, then taper gradually into the wrist and hand.',
      'The alternating widths carry the arm gesture through the joints.',
      'A continuous silhouette with a clear wrist and separate fingertips.',
      'The arm is blocked to the wrist. Fill the back of the hand and the fingers.',
      {block: true, partial: 'M360 8H563V455H360Z',
        extraActions: [{title: 'Define the open fingers', copy: 'Carry peach into each finger with a smaller brush. Keep the gaps and the shorter thumb angle visible.',
        color: 'base', tool: 'pen', size: 'small', mark: 'M407 502 L398 567 M423 503 L423 587 M439 507 L442 580 M449 515 L460 563 M395 503 L379 539'}]}),
    pass('shoulder', 'Set the shoulder cap over the upper arm', 'M428 86 Q435 42 468 26 Q502 9 530 35 Q556 51 548 76 Q539 95 520 115 Q515 123 514 137 Q486 123 463 149 Q446 158 433 132Z',
      'M441 99 Q442 55 489 33 M505 60 Q490 103 460 137',
      ['light', 'medium'], 'Sweep cream over the upper left of the deltoid. Soften the light across its arc and place a thin rose turn where it wraps over the upper arm.',
      'The cap turns in two directions and narrows into its attachment halfway down the upper arm.',
      'A broad curved light with a gentler taper below it.',
      'The shoulder light is turning. Taper the rose edge into the upper arm.',
      {extraActions: [{title: 'Taper the lower attachment', copy: 'Glaze rose from the outer shoulder into a shallow point and soften the end into the surrounding peach.',
        color: 'shadow', tool: 'soft', size: 'medium', mark: 'M518 64 Q496 110 458 143'}]}),
    pass('upper', 'Carry the upper arm into the elbow', 'M449 143 Q475 114 514 122 Q529 169 518 210 Q513 232 514 251 L505 263 Q477 254 453 262 L453 231 Q439 197 435 169Z',
      'M501 128 Q514 169 493 207 Q484 231 488 245 M457 159 Q455 195 464 225',
      ['shadow', 'medium'], 'Glaze a long rose plane along the screen-right side of the upper arm and taper it near the elbow. Keep the broad central peach plane continuous.',
      'The upper arm has a long turn that gradually compresses near the joint.',
      'A connected light and a long shadow with a soft lower taper.',
      'The main turning plane is in. Narrow the shadow as it approaches the elbow.'),
    pass('hinge', 'Change direction around the elbow', 'M452 222 Q475 229 489 223 Q504 227 514 239 L517 258 Q516 273 508 290 Q489 288 471 273 Q461 279 442 283 Q445 265 452 248Z',
      'M454 239 Q461 253 448 273 M499 244 Q514 253 504 274',
      ['shadow', 'small'], 'Set a short soft rose edge behind the elbow and carry a little cream diagonally over the exposed ridge into the forearm.',
      'The hinge shifts the direction of the planes between upper and lower arm.',
      'A small hinge with an oblique light leading into the forearm.',
      'The elbow turn is placed. Pull the cream edge into the forearm.',
      {extraActions: [{title: 'Lift the exposed ridge', copy: 'Taper a small cream stroke across the ridge where the elbow angles into the lighter forearm.',
        color: 'light', tool: 'soft', size: 'small', mark: 'M471 226 Q461 250 447 276'}]}),
    pass('forearm', 'Taper the forearm toward the wrist', 'M445 270 Q459 250 476 260 Q487 279 511 277 Q503 327 482 368 Q459 411 451 438 L452 458 Q431 470 408 459 L414 434 Q429 387 428 355 Q426 315 445 270Z',
      'M455 281 Q441 308 439 349 Q437 375 426 404 M489 291 Q470 348 456 380 Q445 403 438 435',
      ['light', 'medium'], 'Draw cream along the length of the forearm, widening just below the elbow and tapering before the wrist. Keep its opposite turn in warm rose.',
      'The long forearm forms interleave, then converge into the narrow wrist.',
      'An angled light that gradually tapers from elbow to hand.',
      'The forearm ridge is lit. Narrow it into the wrist and glaze the opposite edge.',
      {extraActions: [{title: 'Turn the far edge', copy: 'Follow the screen-right contour with a soft rose glaze that narrows into the wrist.',
        color: 'shadow', tool: 'soft', size: 'medium', mark: 'M502 292 Q493 345 470 389 Q452 429 452 447'}]}),
    pass('hand', 'Connect the wrist to the hand and fingers', 'M412 439 Q432 452 452 439 Q452 459 457 478 L460 515 Q460 534 453 542 Q444 537 435 543 L429 552 L417 554 L411 542 Q401 541 393 534 Q385 551 377 545 Q384 520 387 502 Q400 475 412 439Z',
      'M425 455 Q417 486 402 517 M432 476 Q431 509 423 530 M443 487 Q444 506 444 528',
      ['light', 'small'], 'Continue the wrist light into the back of the hand in three narrow groups. Keep the thumb mass separate and let the light break at the knuckles.',
      'The bony ridges spread toward the fingers and explain the widening hand.',
      'A clean wrist connection and a staggered row of light knuckles.',
      'The back-of-hand planes are set. Carry shorter lights onto the finger bases.'),
    pass('fingers', 'Place small finger and wrist accents', 'M435 441 L455 439 L458 463 L436 469Z M374 509 L398 510 L400 549 L375 552Z M389 527 L462 518 L469 605 L410 609 L392 593Z',
      'M444 453 L452 445 M399 524 Q397 533 393 537 M412 539 L416 545 M430 539 L434 545 M448 533 L452 541',
      ['accent', 'small', 'pen'], 'Place a few narrow rose contacts where fingers separate and at the wrist turn. Soften a few cream touches into the rounded fingertips.',
      'The deepest accents locate overlaps while the palm and finger planes stay rounded.',
      'Distinct finger lengths and gaps, with enough value continuity to keep the hand attached.',
      'The finger gaps read. Add two short lights on the rounded tips.', {feather: 4}),
  ])

const legSkin = 'M435 35 Q453 17 489 12 Q533 5 547 13 L554 34 Q563 85 543 148 Q544 183 524 224 Q510 255 501 288 Q494 309 501 333 Q512 379 504 398 Q500 414 488 433 Q481 454 477 476 Q464 512 468 529 Q475 540 470 551 Q470 559 477 574 Q483 585 472 592 Q466 595 448 596 Q433 600 425 610 Q414 618 398 620 Q391 621 385 617 Q378 621 372 617 Q364 620 360 616 Q350 617 350 611 Q347 607 355 600 Q368 590 384 583 Q403 570 417 546 Q416 538 423 524 Q435 493 432 459 Q430 432 427 410 C425 386 427 367 433 345 Q439 326 434 314 Q430 299 432 284 Q435 273 430 260 Q420 233 424 188 Q426 161 432 140 Q419 113 429 80Z'
const legCloth = 'M431 51 Q498 24 552 24 L567 48 C582 74 582 108 565 135 Q552 149 545 165 Q531 145 507 137 Q457 116 433 143 Q418 121 428 76Z'
const legOutline = `${legSkin} ${legCloth}`

const leg = integrated('combined-leg', 'Combined leg', 'Leg', 'Three-quarter',
  'Paint one weight-bearing leg from hip to toes. Link the thigh, kneecap, shin and heel under the same daylight, then use the foot shadow to set the stance.', {
    outline: legOutline, swatches: [...cloth, {id: 'ground', color: '#c39ca4', label: 'Dusty ground shadow'}],
    baseShapes: [{path: legCloth, color: 'cloth'}],
    lines: [
      'M429 68 Q497 41 565 44 M432 130 Q459 107 501 120 Q535 130 550 150 M532 46 Q544 79 531 126',
      'M459 136 Q433 183 440 231 Q447 245 444 269 M508 142 Q491 202 465 254 Q474 271 470 289',
      'M436 269 Q444 260 459 273 Q478 288 465 312 M439 317 Q452 323 469 318',
      'M470 321 Q481 352 476 382 Q469 407 464 435 M438 339 Q433 374 439 428 Q445 469 431 517',
      'M427 531 Q438 535 447 528 M467 539 Q458 544 462 552 M456 549 Q446 569 430 587',
      'M419 575 Q409 590 392 597 M398 585 Q385 592 375 603 M385 591 Q370 597 363 608',
    ],
    landmarks: [['Hip', 641, 89, 556, 91], ['Thigh', 346, 181, 457, 183],
      ['Kneecap', 349, 286, 449, 285], ['Calf', 585, 360, 493, 363],
      ['Ankle', 555, 530, 453, 533], ['Ball of the foot', 286, 579, 395, 596]],
    lightSources: [{label: 'Broad daylight', color: '#39454c', x: 134, y: 71, paths: ['M151 90L360 135', 'M160 130L359 175']}],
  }, [
    pass('block', 'Block the thigh, shin and foot', legOutline, 'M488 107 Q474 193 459 282 Q467 335 455 417 Q451 478 445 525 Q436 557 389 601',
      ['base', 'large'], 'Brush one peach mass from hip to toes. Keep the thigh broad, the knees and ankles narrow, and the foot spread low against the ground.',
      'The alternating widths and the low foot establish a weight-bearing stance.',
      'A large thigh, a lean shin and a foot planted at an oblique angle.',
      'The thigh and shin connect. Fill the foot and block the shorts.',
      {block: true, partial: 'M409 134Q460 107 513 137L550 160V531H409Z',
        extraActions: [{title: 'Fill the hip cloth', copy: 'Brush violet inside the outer hip and let the short leg opening curve over the top of the thigh.',
        color: 'cloth', tool: 'soft', size: 'large', mark: 'M447 82 Q482 57 550 70'}]}),
    pass('hip', 'Wrap the fabric around the hip', legCloth,
      'M433 64 Q487 41 552 36 M532 45 Q547 88 533 123 M435 129 Q466 110 505 122 Q530 129 547 150',
      ['cloth-shadow', 'medium'], 'Turn the violet hip to shadow on the back and place a narrow shadow beneath the curved hem. Keep the forward hip plane broader and brighter.',
      'The cloth follows the rounded upper volume and shows where the thigh emerges.',
      'The waistband and hem curve around the same hip at different heights.',
      'The waist turns into shade. Connect the hem around the thigh.',
      {extraActions: [{title: 'Glaze the forward folds', copy: 'Softly lift a few uneven arcs in pale violet, letting their far ends disappear into the shadow.',
        color: 'cloth-light', tool: 'soft', size: 'small', mark: 'M444 104 Q468 81 515 81 M450 116 Q480 99 510 103'}]}),
    pass('thigh', 'Turn the thigh toward the knee', 'M433 140 Q459 114 507 134 Q538 143 546 160 Q538 208 512 258 Q503 272 501 294 L471 306 L432 285 Q437 275 429 254 Q419 219 426 181Z',
      'M513 148 Q505 191 484 219 Q467 242 467 267 M450 146 Q433 174 438 217',
      ['shadow', 'large'], 'Glaze a long rose turn on the outer thigh. Angle the inside edge toward the kneecap and keep the near front plane lighter.',
      'The broad thigh narrows and changes plane before reaching the kneecap.',
      'One large, tilted thigh volume with a quiet lower taper.',
      'The upper turn is placed. Aim the lower stroke into the knee.',
      {extraActions: [{title: 'Open the long light', copy: 'Add broad cream to the nearer thigh plane. Ease off before the turn into the knee.',
        color: 'light', tool: 'soft', size: 'medium', mark: 'M459 140 Q444 175 446 212 M492 155 Q480 190 465 219'}]}),
    pass('knee', 'Fit the kneecap into the hinge', 'M436 245 Q449 253 466 254 Q486 252 507 252 L501 283 Q494 311 499 332 L470 347 L433 344 Q436 326 434 317 Q427 297 433 281Z',
      'M437 285 Q447 270 458 278 M466 284 Q472 300 455 314 M482 303 Q472 323 464 331',
      ['shadow', 'small'], 'Place rose around the lower and outer edges of the kneecap. Leave cream on its upper plane and taper the shadow down into the start of the shin.',
      'The small projecting kneecap signals where the thigh changes direction into the leg below.',
      'One small lit plane framed by a darker outer turn and a soft lower transition.',
      'The kneecap turns. Connect its lower shade to the shin.',
      {extraActions: [{title: 'Lift the upper knee plane', copy: 'Add a short cream sweep across the diagonal of the lit face.',
        color: 'light', tool: 'soft', size: 'small', mark: 'M438 281 Q448 269 460 278'}]}),
    pass('calf', 'Separate the shin ridge from the calf', 'M434 326 Q469 309 493 327 Q504 342 509 374 Q510 403 489 431 Q480 460 472 487 Q463 516 469 529 L454 545 L419 540 Q420 529 431 497 Q434 467 431 444 Q420 391 431 353Z',
      'M435 352 Q430 383 438 426 Q444 464 434 509 M486 337 Q508 373 496 406 Q479 443 470 481',
      ['light', 'medium'], 'Lay a narrow light along the shin and round the calf separately in rose. Stagger the two turns so the calf reaches its broadest width well below the knee.',
      'The shin ridge is straight while the calf pulls outward and tapers toward the ankle.',
      'One long shin light beside a softer and wider calf turn.',
      'The shin reads. Sweep a separate arc around the calf and taper it inward.',
      {extraActions: [{title: 'Round the calf', copy: 'Set rose along the back of the calf. Narrow the shadow in one pass down to the ankle.',
        color: 'shadow', tool: 'soft', size: 'medium', mark: 'M488 338 Q514 382 490 425 Q476 452 470 491'}]}),
    pass('foot', 'Turn the ankle into the planted foot', 'M420 516 Q440 523 469 516 Q467 539 472 550 Q469 557 476 572 Q488 590 468 594 Q439 597 425 611 Q401 623 382 618 Q368 619 350 615 Q344 610 357 599 Q387 582 410 555Z',
      'M429 534 Q427 550 410 568 Q397 583 374 596 M466 551 Q452 562 449 578 Q443 588 424 601',
      ['light', 'medium'], 'Carry the shin light diagonally over the instep toward the big toe. Turn the heel separately and soften its color before it meets the sole.',
      'The foot redirects the leg into a low wedge that carries the standing weight.',
      'An ankle with a clear turn to the instep, plus a distinct heel and toe group.',
      'The ankle connects to the instep. Round the heel and group the toes.',
      {extraActions: [{title: 'Turn the heel', copy: 'Brush rose in a short arc beneath the outer ankle and round it down around the heel.',
        color: 'shadow', tool: 'soft', size: 'medium', mark: 'M463 543 Q456 558 467 572 Q476 587 457 591'}]}),
    pass('contact', 'Set the toe and ground contacts', 'M347 601 Q363 591 380 593 L406 603 L430 596 L469 580 Q508 568 560 584 Q565 593 539 597 Q490 598 463 607 Q415 625 386 624 Q356 624 347 616Z',
      'M396 616 Q436 603 464 594 Q503 584 533 589',
      ['ground', 'medium'], 'Glaze dusty rose close to the sole and heel. Let the shadow fall softly to the screen right and keep its strongest contact near the planted foot.',
      'The ground shadow locates the weight and shares the same light direction as the leg.',
      'A distinct heel contact and a softer shadow that fades to the right.',
      'The foot meets the ground. Add a few small accents between the toes.',
      {extraActions: [{title: 'Separate a few toes', copy: 'Place short deep rose touches between the nearest toes, then let the tiny edges soften into the foot.',
        color: 'accent', tool: 'pen', size: 'small', mark: 'M360 612 L365 612 M373 613 L377 615 M386 613 L390 616'}]}),
  ])

export const checkpoints = [torso, arm, leg]
