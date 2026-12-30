import {legacyBrowBackdrop} from './brow-geometry.mjs'
import {legacyShortHair} from './hair-studies.mjs'

// Paths and landmarks use sheet coordinates, mapped to padded 960 × 640 artwork.
const skin = {
  base: '#edb4a4', shadow: '#ca8086', light: '#ffe6cb', accent: '#854c53',
  colorLabels: {base: 'Peach base', shadow: 'Muted rose', light: 'Peach cream', accent: 'Deep mauve'},
}

const chestnut = {
  base: '#794337', shadow: '#4f2b2a', light: '#d89263', accent: '#3a2225',
  colorLabels: {base: 'Chestnut', shadow: 'Wine brown', light: 'Copper', accent: 'Deep plum'},
}

const warmSkin = {id: 'skin', color: '#efb09d', label: 'Warm peach'}
const coolSkin = {id: 'skin-shadow', color: '#cb818a', label: 'Rose shadow'}
const warmHair = {id: 'hair', color: '#865143', label: 'Warm brown'}
const deepHair = {id: 'hair-shadow', color: '#4b2c32', label: 'Wine brown'}

const crops = {
  forehead: [1152, 0, 19],
  'ear-rim': [384, 348, 47], 'chestnut-lock': [768, 346, 33],
  'paired-locks': [1152, 348, 47], 'wavy-hair': [384, 660, 1],
  'combined-face': [768, 700, 36], 'full-head': [1152, 660, 1],
}

function stage(id, title, shape, action, feedback) {
  const {zone, mark, partial, feather, fill, source, previewPaint, halfwayPaint} = shape
  const {copy, tool = 'soft', size = 'medium', color, preset, refine, extraActions} = action
  const {why, lookFor, avoid, finishedWhen, halfway, repair} = feedback
  return {id, title, zone, mark, partial, feather, fill, source, previewPaint, halfwayPaint, copy, tool, size, color, preset, refine, extraActions,
    why, lookFor, avoid, finishedWhen, halfway, repair}
}

function study(unit, key, title, intro, art, stages, checkpoint = false) {
  const crop = crops[key]
  const x = value => crop ? Math.round(144 + (+value - crop[0]) * 1.75) : value
  const y = value => crop ? Math.round(crop[2] + (+value - crop[1]) * 1.75) : value
  const path = source => crop ? source?.replace(/(-?\d+) (-?\d+)/g, (_, sx, sy) => `${x(sx)} ${y(sy)}`) : source
  return {
    key, title, intro, unit, checkpoint, subject: title, view: 'Detail', lighting: 'Soft daylight',
    background: '#fee8d9', ...skin, ...art,
    outline: path(art.outline), lines: art.lines.map(path),
    landmarks: art.landmarks.map(([name, lx, ly, tx, ty]) => [name, x(lx), y(ly), x(tx), y(ty)]),
    baseShapes: art.baseShapes?.map(shape => ({...shape, path: path(shape.path)})),
    stages: stages.map(item => ({...item, id: `${key}-${item.id}`,
      zone: path(item.zone), mark: path(item.mark), partial: path(item.partial),
      refine: item.refine && {...item.refine, mark: path(item.refine.mark)}})),
  }
}

const browMass = 'M235 351 C260 299 296 265 351 238 C405 210 465 193 529 192 C632 187 723 225 797 295 C736 253 675 238 609 237 C546 235 484 249 412 272 C329 298 270 326 235 351Z'

const lashCrease = 'M250 306 C279 275 319 307 395 312 C509 326 620 291 676 268'
const lashRoots = 'M260 319 C310 323 361 352 436 353 C525 355 645 312 710 268 C683 302 640 333 594 350 C542 374 486 388 439 384 C368 383 310 347 260 319Z'
const lashSweep = 'M275 327 C322 337 371 366 435 366 C522 368 631 332 699 279'
const lidPlane = `<defs>
  <radialGradient id="lash-peach">
    <stop stop-color="#f9cbb7"/><stop offset=".62" stop-color="#f7c4b1" stop-opacity=".76"/>
    <stop offset="1" stop-color="#f5bdac" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="lash-violet">
    <stop stop-color="#c589a9" stop-opacity=".88"/><stop offset=".48" stop-color="#d79bae" stop-opacity=".67"/>
    <stop offset="1" stop-color="#edb4b6" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="lash-peach-light">
    <stop stop-color="#ffe4cb" stop-opacity=".83"/><stop offset="1" stop-color="#ffe4cb" stop-opacity="0"/>
  </radialGradient>
</defs>
<ellipse cx="475" cy="269" rx="286" ry="137" fill="url(#lash-peach)" transform="rotate(-10 475 269)"/>
<ellipse cx="631" cy="326" rx="184" ry="117" fill="url(#lash-violet)" transform="rotate(-26 631 326)"/>
<ellipse cx="456" cy="288" rx="175" ry="92" fill="url(#lash-peach-light)"/>`
const lidStrip = `<defs><filter id="lash-strip-edge" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640">
  <feGaussianBlur stdDeviation="5"/>
</filter></defs>
<path d="M310 318 C356 332 406 338 451 336 C514 332 573 317 622 300"
  fill="none" stroke="#ffe0c4" stroke-width="13" stroke-linecap="round" opacity=".67" filter="url(#lash-strip-edge)"/>`

const cheekboneSweep = 'M423 285 C463 258 512 240 571 236 C602 232 636 228 658 213'
const cheekLowerTurn = 'M442 400 C498 403 555 395 603 370 C630 355 651 333 664 306'
const cheekField = 'M408 232 C465 208 533 183 602 181 C688 176 742 212 742 273 C743 335 688 394 642 428 C586 467 534 485 471 478 C433 472 425 445 435 402 C437 374 408 347 391 317 C375 288 385 249 408 232Z'
// The reverse winding keeps the surrounding profile visible behind the open cheek.
const cheekContext = 'M0 0H960V640H0Z M408 232 C385 249 375 288 391 317 C408 347 437 374 435 402 C425 445 433 472 471 478 C534 485 586 467 642 428 C688 394 743 335 742 273 C742 212 688 176 602 181 C533 183 465 208 408 232Z'

function cheekGlaze(id, color, opacity, cx, cy, rx, ry, rotation) {
  return `<defs><radialGradient id="${id}">
    <stop stop-color="${color}" stop-opacity="${opacity}"/>
    <stop offset=".46" stop-color="${color}" stop-opacity="${opacity * .71}"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/>
  </radialGradient></defs><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"
    transform="rotate(${rotation} ${cx} ${cy})" fill="url(#${id})"/>`
}

const cheekCanvas = `<rect width="960" height="640" fill="#fee7d8"/>` +
  cheekGlaze('cheek-prepared-base', '#fad2c0', .92, 550, 320, 250, 180, -15)
const cheekShadow = cheekGlaze('cheek-lower-turn', '#f3beb3', .76, 569, 346, 168, 97, -23)
const cheekLight = cheekGlaze('cheek-light', '#fdd4c0', .94, 508, 268, 112, 61, -24)

const frontChinTurn = 'M331 321 C368 349 401 370 432 382 C471 398 511 395 550 380 C590 361 628 339 655 318'
const frontChinLight = 'M418 327 Q484 348 554 326'
const frontChinHollow = 'M424 243 C459 255 509 256 545 243'
const frontChinHollowPaint = `<defs><radialGradient id="front-chin-hollow">
  <stop stop-color="#d99395" stop-opacity=".86"/>
  <stop offset=".52" stop-color="#d99395" stop-opacity=".58"/>
  <stop offset="1" stop-color="#d99395" stop-opacity="0"/>
</radialGradient></defs>
<ellipse cx="484" cy="250" rx="70" ry="16" fill="url(#front-chin-hollow)"/>`
const frontChinField = 'M317 272 C350 243 389 232 432 232 C474 235 519 235 560 230 C604 231 648 242 671 269 C694 309 669 356 651 391 C627 436 572 467 529 478 C479 491 429 477 388 450 C350 426 322 384 306 348 Q286 302 317 272Z'
const frontChinContext = 'M0 0H960V640H0Z M317 272 Q286 302 306 348 C322 384 350 426 388 450 C429 477 479 491 529 478 C572 467 627 436 651 391 C669 356 694 309 671 269 C648 242 604 231 560 230 C519 235 474 235 432 232 C389 232 350 243 317 272Z'
const frontChinCanvas = `<defs><radialGradient id="front-chin-skin">
  <stop stop-color="#fbd5c3" stop-opacity=".88"/>
  <stop offset=".63" stop-color="#fbd5c3" stop-opacity=".78"/>
  <stop offset=".84" stop-color="#fbd5c3" stop-opacity=".42"/>
  <stop offset="1" stop-color="#fbd5c3" stop-opacity="0"/>
</radialGradient></defs>
<rect width="960" height="640" fill="#fce7d8"/>
<ellipse cx="487" cy="339" rx="279" ry="199" fill="url(#front-chin-skin)"/>`
const frontChinGlow = `<defs><radialGradient id="front-chin-light">
  <stop stop-color="#fee0ca" stop-opacity=".94"/>
  <stop offset=".54" stop-color="#fedfc9" stop-opacity=".68"/>
  <stop offset="1" stop-color="#fedfc9" stop-opacity="0"/>
</radialGradient></defs>
<ellipse cx="490" cy="326" rx="163" ry="76" fill="url(#front-chin-light)"/>`


export const portrait = [
  study('Face', 'brow', 'Brow', 'Build a single chestnut sweep with a lifted head and a fine, tapered tail.', {
    subject: 'Brow', gender: 'Female', view: 'Front', lighting: 'Daylight', background: '#fee7d8', authoredStages: true,
    preparedBackdrop: legacyBrowBackdrop,
    accent: '#91504a', shadow: '#743936', light: '#a55e54', base: '#c78777',
    colorLabels: {accent: 'Chestnut', shadow: 'Deep chestnut', light: 'Warm chestnut', base: 'Soft rose brown'},
    outline: browMass,
    lines: [
      'M205 372 C194 345 197 309 212 285',
      'M215 366 C217 319 244 273 281 244',
      'M223 361 C242 309 287 263 326 242',
      'M246 340 C291 296 349 258 418 238',
      'M388 239 C442 213 494 204 545 204 C581 205 616 211 650 222',
    ],
    landmarks: [['Inner head', 155, 407, 217, 354], ['Upper arch', 557, 146, 542, 194], ['Tapered tail', 820, 320, 785, 286]],
  }, [
    stage('mass', 'Block the chestnut sweep', {
      zone: browMass, feather: 1.6, fill: true,
      mark: 'M247 337 C324 274 418 225 524 214 C633 202 721 239 785 286',
      partial: 'M226 358 C290 284 421 206 525 188 Q562 188 575 199 Q549 203 542 225 Q535 244 502 254 C398 281 301 312 226 358Z',
    }, {copy: 'Lay chestnut inside the outline. Start just to the right of the loose hairs and pull through the arch. Use the side of the brush through the broad middle, then lift slowly toward the point.', color: 'accent', size: 'large', preset: 'Chestnut sweep'}, {
      why: 'One connected shape gives the brow its lift and taper.',
      lookFor: 'A broad middle and a tail that narrows to a point.',
      avoid: 'A band of even width. Begin lifting as the arch turns down.',
      halfway: 'The broad left sweep is in place. Carry it over the arch and narrow it toward the tip.',
    }),
    stage('head', 'Lift the inner hairs', {
      zone: 'M180 388 C168 324 193 273 245 242 C280 221 320 215 359 216 C360 241 348 274 310 314 C275 359 218 397 180 388Z',
      mark: [
        'M205 369 C197 345 197 311 211 289',
        'M215 361 C217 320 243 273 276 249',
        'M225 353 C246 304 285 265 321 244',
      ],
      partial: 'M179 386 C178 322 192 271 226 262 Q258 265 252 291 C231 323 226 359 222 385Z', feather: 10,
    }, {copy: 'With the small pen and soft rose brown, start near the low inner edge. Flick almost straight up for the first hair, then lean each following hair farther toward the arch. Leave slivers of peach between the tips.', tool: 'pen', size: 'small', color: 'base', preset: 'Inner hair flicks'}, {
      why: 'Changing the angle joins the upright inner hairs to the sideways sweep.',
      lookFor: 'A few distinct tips with small gaps that close where the hairs meet the mass.',
      avoid: 'A row of identical hairs. Vary the length and the direction of each flick.',
      halfway: 'The upright hairs are in place. Angle the longer flicks into the chestnut sweep.',
    }),
    stage('ridge', 'Warm the upper turn', {
      zone: 'M209 381 C250 271 365 211 474 184 C534 170 612 178 660 199 C672 226 677 250 666 269 C555 244 425 277 341 323 Q274 369 209 381Z',
      mark: 'M299 282 C361 233 445 207 527 202 C572 199 613 208 648 220',
      partial: 'M207 379 C253 273 373 204 485 182 Q514 187 510 216 Q508 244 479 264 C405 280 314 326 207 379Z', feather: 17,
    }, {copy: 'Glaze warm chestnut along the upper turn with a small soft brush. Follow the hair from the rising left sweep over the arch. Ease off as the arch turns into the tail.', color: 'light', size: 'small', preset: 'Warm arch glaze'}, {
      why: 'A warm ribbon across the top makes the arch turn and keeps the brown mass from looking flat.',
      lookFor: 'A slim warm sweep over the crest with deeper chestnut still visible underneath.',
      avoid: 'A bright rim around the brow. Keep the warmth along the upper turn.',
      halfway: 'The warm pass follows the rising side. Carry it over the crest and let it fade.',
    }),
    stage('tail', 'Taper the dark tail', {
      zone: 'M526 219 C631 194 720 225 813 293 L819 315 C742 284 671 260 603 253 Q551 249 531 243Z',
      mark: 'M551 235 C638 219 719 240 790 291',
      partial: 'M526 217 C592 198 649 199 708 222 Q728 238 710 264 C637 248 572 259 528 249Z', feather: 9,
    }, {copy: 'Pick up deep chestnut with the small pen. Pull a narrow accent along the lower arch and down into the tail. Lift as you move so the last stretch ends in a fine point.', tool: 'pen', color: 'shadow', size: 'small', preset: 'Tapered tail'}, {
      why: 'A dark pull through the lower arch gives the tail a clear direction.',
      lookFor: 'A dark lower arch and a tail that thins all the way to the tip.',
      avoid: 'Stopping with the pen pressed down. Lift gradually on the last pull.',
      halfway: 'The lower arch has a clear dark edge. Carry the stroke into the fine tail.',
    }),
  ]),
  study('Face', 'lashes', 'Closed eyelid and lashes', 'Turn the closed lid, join the lash roots, and paint tapered groups with a few finer hairs between them.', {
    subject: 'Lashes', gender: 'Female', view: 'Front', lighting: 'Daylight', authoredStages: true,
    background: '#fee7d8', base: '#f4bda7', light: '#ffe0c4', shadow: '#ce877c', accent: '#653433',
    colorLabels: {base: 'Lid peach', shadow: 'Muted coral rose', light: 'Pale peach', accent: 'Deep chestnut'},
    swatches: [
      {id: 'outer-shadow', color: '#c28ba6', label: 'Violet rose'},
      {id: 'fine-lash', color: '#985954', label: 'Soft lash brown'},
    ],
    preparedDetail: 'M219 248 C246 172 372 132 483 135 C575 134 668 146 731 182 Q747 193 731 194 C635 161 566 152 485 155 C375 160 290 186 231 249Z',
    outline: 'M257 319 C310 323 361 352 436 353 C525 355 645 312 710 268 Q744 244 770 217',
    lines: [
      lashCrease,
      'M256 319 C310 347 368 383 439 384 C486 388 542 374 594 350 C640 333 683 302 710 268',
    ],
    landmarks: [
      ['Lid fold', 329, 243, 402, 312],
      ['Inner roots', 185, 425, 300, 341],
      ['Deep center', 410, 478, 445, 372],
      ['Lift at the outer corner', 804, 389, 663, 309],
    ],
  }, [
    stage('plane', 'Turn the lid into shadow', {
      zone: 'M0 0 H960 V640 H0Z', source: false, previewPaint: lidPlane,
      mark: 'M735 253 C697 304 642 350 577 378',
      partial: 'M542 224 C594 190 703 188 759 226 C806 261 797 328 744 356 C689 383 607 364 554 331 C515 314 498 258 542 224Z',
      feather: 31,
    }, {
      copy: 'Brush violet rose around the outer corner. Feather it down and toward the peach, leaving the center of the lid lighter.',
      color: 'outer-shadow', size: 'large', preset: 'Violet rose turn',
      refine: {
        title: 'Lay in the peach lid', color: 'base', tool: 'soft', size: 'large', preset: 'Lid peach',
        mark: 'M289 249 C358 208 450 191 552 202',
        copy: 'Lay a broad peach pass through the middle of the lid. Let the outer rose show through on the right.',
      },
    }, {
      why: 'The lid curves away from the light at the outside corner.',
      lookFor: 'A smooth change from peach to violet, with the darkest color toward the outer turn.',
      avoid: 'A hard-edged violet patch. Feather it into the warmer middle.',
      halfway: 'Violet rose sits at the outside corner. Feather it down into the skin beneath the roots.',
    }),
    stage('fold', 'Shape the fold and the lit lid', {
      zone: 'M239 307 C277 269 318 294 374 300 C476 321 599 292 673 261 Q690 265 675 281 C596 316 487 333 388 321 C319 315 278 289 245 315Z',
      mark: lashCrease,
      partial: 'M229 284 C294 269 378 282 448 295 Q465 315 449 328 C380 337 308 304 239 321Z',
      feather: 3, previewPaint: lidStrip,
    }, {
      copy: 'Glaze a thin muted coral rose crease in a shallow dip. Let it taper where the lid turns toward the outer corner.',
      color: 'shadow', size: 'small', preset: 'Muted crease glaze',
      refine: {
        title: 'Lighten the strip below the crease', color: 'light', tool: 'soft', size: 'small', preset: 'Pale lid strip',
        mark: 'M307 315 C356 327 405 337 451 335 C514 331 574 317 623 299',
        copy: 'Lay a little pale peach under the fold. Leave the strip widest through the middle and taper it at both ends.',
      },
    }, {
      why: 'The fold turns into shadow above the lighter part of the closed lid.',
      lookFor: 'A narrow coral fold and a wider peach strip beneath it.',
      avoid: 'Joining the fold to the lash roots. Leave a band of skin between them.',
      halfway: 'The crease is placed over the inner half. Follow its curve and lift into the outer turn.',
    }),
    stage('roots', 'Connect the lash roots', {
      zone: lashRoots, mark: lashSweep, fill: true, feather: 1.8,
      partial: 'M245 310 C313 310 382 346 433 350 Q464 351 485 351 Q468 354 457 364 Q445 380 415 385 C348 377 295 351 242 324Z',
    }, {
      copy: 'Join the roots in deep chestnut with a small pen. Widen the stroke through the low center, then ease pressure as it rises toward the outer corner.',
      color: 'accent', tool: 'pen', size: 'small', preset: 'Joined lash roots',
    }, {
      why: 'The closed lid carries one connected root line that supports the lash groups.',
      lookFor: 'A low, heavier middle with finer ends. Keep the skin strip above it open.',
      avoid: 'A flat, evenly thick band. Follow the dip and rise of the lid.',
      halfway: 'The inner roots reach the low middle. Continue the line upward and taper it at the corner.',
    }),
    stage('flicks', 'Taper the groups and fine lashes', {
      zone: 'M0 0 H960 V640 H0Z',
      mark: [
        'M287 332 C268 341 241 345 218 341',
        'M314 350 C296 371 265 385 231 386',
        'M365 370 C351 394 330 414 303 421',
        'M470 376 C462 404 447 428 426 439',
      ],
      partial: 'M210 339 Q241 338 268 316 Q286 314 298 331 Q268 351 221 346Z M215 384 C243 379 270 372 293 347 Q314 343 326 352 C310 374 289 393 250 392 Q230 392 215 384Z M287 421 C313 419 339 399 352 369 Q370 361 387 372 C372 398 344 423 315 425Z M416 443 C447 421 450 389 456 372 Q467 371 483 373 C478 404 459 437 416 443Z',
      feather: 3,
    }, {
      copy: 'Pull a few chestnut groups out of the root line. Press near the base, then ease pressure as you move. The left groups fan left and the longest middle group curves downward.',
      tool: 'pen', color: 'accent', size: 'small', preset: 'Tapered lash groups',
      refine: {
        title: 'Turn the outer groups', color: 'accent', tool: 'pen', size: 'small', preset: 'Outer lash flicks',
        mark: ['M551 364 C563 389 579 399 600 398', 'M589 353 C607 372 623 381 642 376', 'M644 320 C667 335 693 326 708 315'],
        copy: 'Turn the strokes gradually to the right as the lid rises. Use shorter strokes at the corner and keep a wedge of bare skin between each group.',
      },
      extraActions: [{
        title: 'Add a few finer hairs', color: 'fine-lash', tool: 'pen', size: 'small', preset: 'Fine single lashes',
        mark: ['M331 362 Q307 394 273 404', 'M392 376 Q385 406 360 421', 'M490 376 Q490 405 515 418'],
        copy: 'Flick a few single hairs with soft lash brown and lighter pressure. Let each one taper before it fills the gap around the next group.',
      }],
    }, {
      why: 'Grouped roots carry the silhouette and a few finer hairs soften its edge.',
      lookFor: 'Longer central groups, shorter outer flicks, and open skin gaps between the tips.',
      avoid: 'A row of evenly spaced marks or blunt tips. Change direction across the lid and lift while moving.',
      finishedWhen: 'The roots are connected, and the groups and finer hairs taper without closing all the gaps.',
      halfway: 'Several broad groups are placed. Turn the outer groups to the right, then add a few finer hairs while leaving the skin gaps open.',
    }),
  ]),
  study('Face', 'cheek', 'Cheek in profile', 'Build the lower turn, glaze warm rose over the cheekbone, then lift and soften the light-facing plane. Use the prepared profile to place each pass.', {
    subject: 'Cheek', view: 'Side', gender: 'Female', lighting: 'Daylight',
    background: '#fee7d8', authoredStages: true, composeFinal: true,
    preparedBackdrop: cheekCanvas, preparedDetail: cheekContext, preparedDetailOpacity: .43,
    base: '#fbd0bf', shadow: '#f3beb3', light: '#fdd4c0', accent: '#f8b6ad',
    colorLabels: {base: 'Warm peach', shadow: 'Muted rose', light: 'Pale peach', accent: 'Warm rose'},
    outline: cheekboneSweep,
    lines: [cheekLowerTurn],
    landmarks: [
      ['Cheekbone', 753, 184, 595, 232],
      ['Light-facing cheek', 250, 298, 451, 296],
      ['Lower turn', 758, 380, 618, 366],
      ['Prepared eye', 230, 156, 414, 160],
    ],
  }, [
    stage('shadow', 'Shade under the cheekbone', {
      zone: cheekField, source: false, previewPaint: cheekShadow,
      mark: 'M655 308 C623 341 583 358 520 370',
      partial: 'M570 218 C646 202 725 240 749 301 C734 381 656 410 581 411 C566 364 550 276 570 218Z',
      feather: 22,
    }, {copy: 'Sweep muted rose along the lower cheek. Start under the back of the cheekbone, then ease pressure as you move forward. Stay above the jaw.', color: 'shadow', size: 'large', preset: 'Soft lower turn'}, {
      why: 'The cheekbone faces the light while the plane underneath turns away.',
      lookFor: 'A soft diagonal band that is slightly darker toward the back and fades toward the mouth.',
      avoid: 'Drawing a dark line along the jaw. Keep the shadow wide and inside the cheek.',
      finishedWhen: 'The lower plane has a soft turn and the upper cheek still has room for light.',
      halfway: 'The back of the lower turn is placed. Carry the rose forward with a lighter touch.',
    }),
    stage('blush', 'Add warmth', {
      zone: 'M455 248 C476 207 535 187 600 180 C677 175 734 200 734 253 C734 303 694 330 651 343 C599 361 553 355 510 335 C480 321 432 291 455 248Z',
      mark: 'M657 231 C601 252 547 260 485 283',
      partial: 'M547 168 C636 164 717 191 742 264 Q734 329 666 344 C621 348 564 332 540 304 Q524 233 547 168Z',
      feather: 24,
    }, {copy: 'Glaze warm rose below and behind the eye. Sweep it diagonally toward the nose and lift gradually so the color fades into the skin.', color: 'accent', size: 'large', preset: 'Warm cheek glaze'}, {
      why: 'The warm glaze follows the broad cheekbone plane and softens into the lower turn.',
      lookFor: 'An elongated rose glaze with the strongest color behind the eye.',
      avoid: 'Painting a round blush spot. Continue the edge along the curve of the cheekbone.',
      finishedWhen: 'The warm rose spreads across the cheek and blends softly into the first pass.',
      halfway: 'The rose is strongest behind the eye. Blend its front edge toward the nose.',
    }),
    stage('turn', 'Light the top of the cheek', {
      zone: 'M402 254 C440 220 503 202 561 197 C603 199 627 224 610 261 C595 305 552 335 494 349 C452 359 416 342 400 308 Q389 277 402 254Z',
      source: false, previewPaint: cheekLight,
      mark: 'M430 288 C462 266 500 253 554 239',
      partial: 'M401 223 C429 208 469 201 495 207 Q523 239 514 290 C494 324 441 342 402 328Z',
      feather: 17,
    }, {copy: 'Glaze pale peach over the upper cheekbone, starting on the forward cheek beside the nose. Soften the pass into the rose below and behind it.', color: 'light', size: 'large', preset: 'Pale cheek light'}, {
      why: 'The top of the cheekbone faces the light while the rose wraps around its turn.',
      lookFor: 'A broad peach light across the upper cheek that fades into the warm middle.',
      avoid: 'Making a bright stripe beside the nose. Keep the light soft and wide.',
      finishedWhen: 'The upper plane reads lighter and the warmth still shows farther back.',
      halfway: 'The front of the upper cheek catches light. Widen it along the cheekbone and let it fade into the rose.',
    }),
    stage('accents', 'Soften the lower edge', {
      zone: 'M427 342 C463 333 508 340 539 349 C582 359 620 343 666 318 C697 306 725 310 724 335 C706 384 660 415 625 438 C568 473 525 486 474 481 C435 478 421 452 431 409 C434 382 418 367 427 342Z',
      mark: 'M643 343 C601 380 532 395 467 395',
      partial: 'M598 301 C657 286 704 274 740 284 C736 346 707 395 658 428 Q595 462 548 439 Q548 366 598 301Z',
      feather: 12,
    }, {copy: 'Float warm peach across the lower boundary where the rose rolls into the shadow. Use less pressure on the return pass so the two colors meet without a line.', color: 'base', size: 'large', preset: 'Soft peach transition'}, {
      why: 'An even transition keeps the cheekbone raised without making the edge look drawn.',
      lookFor: 'A broad cheekbone light, a warm middle and a muted turn underneath.',
      avoid: 'Flattening the whole cheek to one color. Soften the meeting edge and keep the three values.',
      finishedWhen: 'The cheek reads as one round form and the prepared eye, nose and mouth remain quiet landmarks.',
      halfway: 'The back edge of the glaze is softer. Continue until it melts into the lower cheek toward the front.',
    }),
  ]),
  study('Hair', 'forehead', 'Hairline and roots', 'Paint the roots around the part, soften their shadow on the skin and taper the hairline at the temples.', {
    subject: 'Hairline', view: 'Front', swatches: [warmHair, deepHair],
    outline: 'M1167 247 C1160 177 1191 106 1248 68 Q1329 25 1372 47 Q1390 56 1396 65 C1468 56 1522 173 1513 233 Q1514 289 1486 301 Q1343 323 1184 291Z',
    lines: ['M1179 267 C1180 197 1260 123 1358 153 Q1368 132 1393 151 C1430 146 1491 194 1500 257', 'M1184 163 C1230 108 1328 95 1359 149', 'M1233 83 Q1332 47 1368 145', 'M1398 75 Q1413 109 1382 145', 'M1401 141 Q1469 134 1505 208'],
    landmarks: [['Part', 1386, 32, 1369, 149], ['Left temple', 1191, 313, 1191, 236], ['Forehead light', 1379, 267, 1350, 187]],
    baseShapes: [{path: 'M1167 247 C1160 177 1191 106 1248 68 Q1329 25 1372 47 Q1390 56 1396 65 C1468 56 1522 173 1513 233 L1503 268 C1497 205 1446 145 1390 151 Q1377 141 1362 154 C1296 132 1190 182 1178 270Z', color: 'hair'}],
  }, [
    stage('turn', 'Round the forehead plane', {
      zone: 'M1186 238 C1210 174 1306 134 1362 149 C1415 135 1484 171 1501 231 L1510 288 Q1438 310 1345 306 Q1241 311 1181 277Z',
      mark: 'M1230 218 Q1336 154 1444 211', feather: 17,
    }, {copy: 'Brush peach cream in a broad arc above the center of the forehead. Soften toward both temples.', size: 'large', color: 'light'}, {
      why: 'A broad light shows the forehead curving from the middle into the temples.',
      lookFor: 'A pale center with an even turn on both sides.',
      avoid: 'A sharply bounded oval of light. Use a softer, wider brush at the edges.',
      halfway: 'The left side turns into the light. Join it to a softer turn at the right temple.',
    }),
    stage('contact', 'Shade beneath the hairline', {
      zone: 'M1177 267 C1180 197 1260 123 1358 153 Q1368 132 1393 151 C1430 146 1491 194 1500 257 L1488 261 Q1470 202 1411 182 Q1381 167 1361 177 C1283 157 1210 203 1191 275Z',
      mark: 'M1191 251 C1215 194 1278 148 1342 158 M1385 158 Q1467 154 1494 242',
    }, {copy: 'Lay muted rose just inside the line of roots. Soften it into the forehead and leave the center opening lighter.', size: 'small', color: 'shadow'}, {
      why: 'The roots cast a narrow shadow that places them in front of the skin.',
      lookFor: 'A soft cast shadow tucked close to the roots at both temples.',
      avoid: 'A uniform outline on the skin. Let the shadow widen at the temples and narrow near the part.',
      halfway: 'The left hairline casts a small shadow. Match the soft edge on the right.',
    }),
    stage('masses', 'Group the roots around the part', {
      zone: 'M1167 258 C1161 174 1192 110 1250 64 Q1340 23 1374 48 Q1393 55 1398 66 C1473 57 1530 182 1511 248 L1501 248 C1494 189 1433 147 1393 152 Q1370 143 1362 156 C1285 140 1197 193 1180 275Z',
      mark: 'M1360 149 Q1296 88 1214 152 M1374 149 Q1424 95 1484 155 M1381 136 Q1397 87 1379 59',
      partial: 'M1160 33 L1366 33 L1366 280 L1160 280Z',
    }, {copy: 'Pull broad brown strokes out from the part along the left and right root groups. Keep the dark gap where two curves meet.', color: 'hair', size: 'large'}, {
      why: 'The shared origin joins separate sections into a plausible direction of growth.',
      lookFor: 'Wide curved groups opening on both sides of the part.',
      avoid: 'A flat block across the forehead. Leave a small peach notch between the two sides.',
      halfway: 'The left root group has direction. Turn the right group outward from the same part.',
    }),
    stage('breaks', 'Break the edge at the temples', {
      zone: 'M1166 252 C1166 178 1194 155 1222 135 Q1242 129 1256 134 C1204 174 1185 219 1186 265Z M1396 136 C1451 127 1491 158 1512 211 L1514 274 Q1498 208 1464 188 Q1439 162 1396 145Z',
      mark: 'M1211 158 C1192 177 1180 209 1177 238 M1470 168 Q1502 199 1508 239', feather: 4,
    }, {copy: 'Use a small pen and wine brown at each temple. Pull a few tapered lengths away from the dominant group and soften the ends into the peach.', tool: 'pen', size: 'small', color: 'hair-shadow'}, {
      why: 'A few broken edges at the temples help the roots blend into the head.',
      lookFor: 'A clear center part with softer ends on both sides.',
      avoid: 'Outlining each lock. Concentrate fine strokes at the boundary.',
      halfway: 'The left boundary has a few tapered breaks. Add a smaller group on the right.',
    }),
  ]),
  study('Face', 'chin', 'Chin · Front', 'Shade beneath the chin, lighten its broad front and place a small shadow in the shallow dip above it.', {
    subject: 'Chin', view: 'Front', lighting: 'Daylight', background: '#fce7d8',
    authoredStages: true, composeFinal: true, preparedBackdrop: frontChinCanvas, previewFromBackdrop: true,
    preparedDetail: frontChinContext, preparedDetailOpacity: .57, preparedDetailFeather: 17, preparedDetailFadeTop: [233, 297],
    base: '#f6c5b5', shadow: '#c9879d', light: '#fee0ca', accent: '#be7b71',
    colorLabels: {base: 'Warm peach', shadow: 'Muted mauve', light: 'Pale peach', accent: 'Warm edge rose'},
    swatches: [{id: 'hollow-shadow', color: '#d99395', label: 'Soft rose shadow'}],
    outline: frontChinTurn,
    lines: [frontChinLight, frontChinHollow],
    landmarks: [
      ['Shallow dip', 223, 224, 482, 250],
      ['Lit front plane', 780, 314, 488, 324],
      ['Turning edge', 779, 396, 554, 372],
      ['Underside shadow', 200, 452, 482, 427],
    ],
  }, [
    stage('throat', 'Shade beneath the chin', {
      zone: 'M300 293 C353 330 405 370 458 379 C488 386 526 383 561 370 C606 353 649 327 680 291 L670 363 C648 428 588 465 529 481 C475 497 425 474 386 446 C346 418 320 379 304 347Z',
      mark: 'M333 348 C383 395 442 430 491 432 C539 429 599 399 642 348',
      partial: 'M281 288H485 Q531 411 489 513H295Z', feather: 17,
    }, {copy: 'Brush muted mauve just beneath the curved bottom of the chin. Keep the strongest shade close to the turn and use lighter pressure as it fades toward the throat.', size: 'large', color: 'shadow', preset: 'Soft underside shadow',
      refine: {title: 'Taper the overlap', tool: 'soft', size: 'small', color: 'accent', preset: 'Warm chin contact',
        mark: frontChinTurn, copy: 'Lay a little warm rose where the chin turns over the shadow. Soften along the center and ease the color outward.'}}, {
      why: 'The chin projects over the throat and blocks light directly underneath.',
      lookFor: 'A broad shaded underside attached to the chin, with a soft lower edge.',
      avoid: 'Making a flat stripe or extending the darkest color far down the throat.',
      finishedWhen: 'The underside follows the chin and fades gently below it.',
      halfway: 'The underside shade is placed on the left. Connect it across the center and fade it toward the right.',
    }),
    stage('chin-light', 'Light the front of the chin', {
      zone: frontChinField, source: false, previewPaint: frontChinGlow,
      mark: 'M362 311 C411 329 450 341 490 341 Q560 340 619 309',
      partial: 'M296 251H495 Q526 347 491 405H296Z', feather: 22,
    }, {copy: 'Glaze pale peach across the front of the chin. Start in the middle and spread the light outward, leaving space before the shaded underside.', size: 'large', color: 'light', preset: 'Broad chin light'}, {
      why: 'The front of the chin faces the light before it rolls under.',
      lookFor: 'A broad, rounded light in the center that fades toward both sides.',
      avoid: 'Running a bright line along the jaw boundary.',
      finishedWhen: 'The lit plane sits above the shadow and both sides turn away gradually.',
      halfway: 'The front starts to catch light. Carry the glaze across the remaining half and lift on its outer edge.',
    }),
    stage('lower-lip', 'Shade the shallow dip above the chin', {
      zone: 'M405 226H565V277H405Z', source: false, previewPaint: frontChinHollowPaint,
      mark: frontChinHollow,
      partial: 'M396 225H488 Q505 248 489 278H396Z', feather: 7,
    }, {copy: 'Sweep a little soft rose across the middle just above the chin’s light. Keep the pass short and lift at both ends.', size: 'medium', color: 'hollow-shadow', preset: 'Short rose shadow'}, {
      why: 'The skin dips inward before it reaches the rounded front of the chin.',
      lookFor: 'A muted rose patch with a soft edge and pale peach below it.',
      avoid: 'Spreading the small shadow into the broad chin light.',
      finishedWhen: 'The shallow dip reads as a small shadow above the larger chin form.',
      halfway: 'One half of the dip is shaded. Carry the rose across the center and lift into the skin.',
    }),
    stage('edges', 'Refine the chin’s turning edge', {
      zone: 'M296 291 C354 323 410 353 466 364 C518 375 574 351 614 326 C643 310 665 298 686 280 C684 330 639 374 587 401 C546 423 499 436 452 425 C384 410 332 366 296 291Z',
      mark: 'M337 328 C379 356 435 381 487 386 C542 384 605 352 649 324',
      halfwayPaint: `<defs><filter id="chin-half-turn"><feGaussianBlur stdDeviation="7"/></filter></defs>
        <path d="M489 376 C545 373 608 341 643 321" fill="none" stroke="#f6c5b5" stroke-width="15"
          stroke-linecap="round" opacity=".53" filter="url(#chin-half-turn)"/>`,
      feather: 15,
    }, {copy: 'Glaze warm peach where the front of the chin rolls into its underside. Let the glaze taper toward both sides and keep the light broad above it.', size: 'medium', color: 'base', preset: 'Warm chin transition',
      refine: {title: 'Taper the fine contact edge', tool: 'pen', size: 'small', color: 'accent', preset: 'Fine warm chin contact',
        mark: frontChinTurn, copy: 'Place a thin warm line where the lower contour overlaps the shadow. Keep it fine and lift at both ends.'}}, {
      why: 'A soft value change connects the light-facing chin to the darker underside.',
      lookFor: 'A soft turn with a fine contact immediately above the underside shadow.',
      avoid: 'Drawing one hard line around the entire jaw.',
      finishedWhen: 'The chin stays bright at the front and turns smoothly into shadow below.',
      halfway: 'The turn is softened on one side. Blend across the middle, then add the small tapered contact.',
    }),
  ]),
  study('Face', 'ear-rim', 'Ear rim and inner bowl', 'Wrap a pale rim around the ear, then use short rose accents to show the folds inside it.', {
    subject: 'Ear', view: 'Oblique',
    outline: 'M482 447 C491 399 519 357 569 358 C617 350 652 395 646 462 C645 503 606 545 577 571 Q522 636 500 616 Q484 611 491 567 Q498 524 514 511 C508 487 503 474 482 447Z',
    lines: ['M491 441 C507 390 538 361 568 360 C625 356 655 428 638 477 C631 520 580 554 547 597 Q512 636 494 605',
      'M533 437 C520 411 544 384 572 385 C610 388 625 425 622 456 C623 499 589 530 550 554',
      'M531 436 C548 451 571 452 580 477 Q597 515 558 526 Q524 526 504 556',
    ],
    landmarks: [['Outer rim', 470, 370, 543, 368], ['Inner bowl', 654, 442, 592, 441], ['Small fold', 473, 522, 521, 519], ['Lobe', 595, 608, 520, 609]],
  }, [
    stage('bowl', 'Fill the shallow bowl', {
      zone: 'M529 424 C533 394 552 381 576 385 C608 393 622 420 622 456 C622 494 595 526 556 550 Q539 553 534 538 Q576 517 584 491 Q585 461 551 450Z',
      mark: 'M541 408 Q576 377 602 417 Q621 460 594 505',
    }, {copy: 'Brush a muted rose wash across the bowl, following the high curve first. Soften the middle as the wash descends.', color: 'shadow', size: 'large'}, {
      why: 'A broad shallow shadow sets the bowl behind the raised rim.',
      lookFor: 'The bowl stays darkest near its upper curve and warmer toward the lobe.',
      avoid: 'A flat fill from top to bottom. Lift near the middle so more peach shows through.',
      halfway: 'The upper bowl has its rose turn. Blend down through the lower bowl.',
    }),
    stage('rim', 'Light the rim and lobe', {
      zone: 'M485 450 C499 386 530 360 570 358 C620 356 650 407 646 453 C645 515 590 548 556 586 Q526 627 504 616 Q487 609 492 572 L507 559 C521 569 542 559 559 544 C606 510 631 467 619 423 C605 367 547 370 519 415Z',
      mark: 'M506 411 Q535 355 586 372 M614 395 Q664 469 603 529 M543 578 Q516 613 500 595',
    }, {copy: 'Brush peach cream along the top-facing rim, then use a shorter soft pass on the lobe. Leave the outside contour warm.', color: 'light'}, {
      why: 'The raised rim catches light along its bend and the lobe takes a broader glow.',
      lookFor: 'A bright top rim, a quieter side turn, and a softly lit lobe.',
      avoid: 'One bright ring. Break the light across the side facing away.',
      halfway: 'The upper rim catches light. Give the bottom lobe its own softer pass.',
    }),
    stage('inner-fold', 'Round the inner fold', {
      zone: 'M534 422 Q551 400 565 411 C580 418 567 437 591 441 C610 460 600 490 581 510 Q558 537 526 543 L512 537 C540 516 555 517 566 489 C563 463 539 454 530 440Z',
      mark: 'M552 428 Q585 445 589 475 Q591 508 550 524',
    }, {copy: 'Use peach base on a small soft brush to lift the S-shaped fold inside the bowl. Let its lower end widen before it joins the lobe.', color: 'base', size: 'small'}, {
      why: 'The raised fold divides the open bowl from the deeper pocket beside it.',
      lookFor: 'A single soft S turn with space on each side.',
      avoid: 'Closing the pale fold into a circle. Let its lower end taper into the lobe.',
      halfway: 'The top of the S is visible. Widen it through the lower turn.',
    }),
    stage('contacts', 'Deepen the two pocket edges', {
      zone: 'M526 422 C541 449 568 446 582 475 Q590 490 582 503 L574 495 Q573 471 548 458 Q526 447 526 422Z M503 554 Q511 532 518 515 Q510 488 522 485 Q537 480 539 498 Q535 515 522 531 L510 555Z',
      mark: 'M532 439 Q543 453 558 459 M527 489 Q517 494 522 511 Q520 526 508 542',
      partial: 'M500 479 L552 479 L552 564 L500 564Z', feather: 3,
    }, {copy: 'Use a small brush and deep mauve where the upper fold turns in. Taper a shorter, darker contact into the little hook beneath it.', color: 'accent', size: 'small'}, {
      why: 'The deepest shadows sit under the overlapping cartilage.',
      lookFor: 'Two compact contacts surrounded by warmer rose.',
      avoid: 'Filling the entire inner ear with dark. Keep the lit fold and the bowl visible between the accents.',
      halfway: 'The little hook sits forward of its pocket. Add a softer contact at the upper fold.',
    }),
  ]),
  study('Hair', 'chestnut-lock', 'Chestnut S-lock', 'Paint the changing width of an S-shaped lock, with a broad copper light at its outward turn.', {
    ...chestnut, subject: 'Single lock',
    outline: 'M997 353 L1077 353 C1118 425 1097 474 1037 494 C977 516 918 516 893 553 C877 583 901 608 928 622 Q951 641 914 673 C935 645 914 632 880 616 C827 593 806 560 819 514 C833 468 901 442 951 417 Q991 395 997 353Z',
    lines: ['M1023 355 C1010 427 881 427 834 507 Q793 571 882 615', 'M1066 355 C1105 488 890 433 846 526 Q817 584 884 612', 'M1094 419 C1102 505 912 486 889 561 Q874 594 926 626'],
    landmarks: [['Root bend', 959, 368, 1000, 407], ['Copper turn', 811, 435, 888, 467], ['Taper', 969, 628, 918, 628]],
  }, [
    stage('ribbon', 'Block the S ribbon', {
      zone: 'M997 353 L1077 353 C1118 425 1097 474 1037 494 C977 516 918 516 893 553 C877 583 901 608 928 622 Q951 641 914 673 C935 645 914 632 880 616 C827 593 806 560 819 514 C833 468 901 442 951 417 Q991 395 997 353Z',
      mark: 'M1038 365 C1028 442 911 441 871 492 C820 553 866 604 906 621', feather: 5,
    }, {copy: 'Fill the lock with chestnut in one wide flowing pass. Narrow through the lower turn and lift at the pointed end.', color: 'base', size: 'large'}, {
      why: 'The changing width makes the lock feel like a soft ribbon twisting in space.',
      lookFor: 'A wide upper sweep and a single clear narrowing tip.',
      avoid: 'A tube of even width. Widen the middle as the lock moves left.',
      halfway: 'The upper sweep has a continuous shape. Pull it through the lower bend.',
    }),
    stage('turn', 'Shade the turn underneath', {
      zone: 'M1066 353 Q1099 374 1097 422 C1084 493 957 501 916 531 C885 553 877 579 897 600 Q863 590 864 561 C862 524 895 495 950 482 C1033 461 1071 428 1066 353Z',
      mark: 'M1083 382 C1088 456 1033 473 971 493 C926 505 895 525 882 556',
    }, {copy: 'Brush wine brown along the underside of the wide sweep. Follow the curve until it narrows inside the lower bend.', color: 'shadow', size: 'large'}, {
      why: 'The underside faces away from the light and wraps the lock through the turn.',
      lookFor: 'A continuous dark curve that narrows near the lower bend.',
      avoid: 'A dark edge around both sides. Concentrate the shadow along the inside turn.',
      halfway: 'The upper shadow shows the twist. Carry a shorter pass into the lower turn.',
    }),
    stage('copper', 'Place the broad copper light', {
      zone: 'M816 563 C805 524 830 490 867 464 C913 432 965 427 1024 408 Q997 440 949 450 C887 464 845 497 824 543Z',
      mark: 'M826 529 C847 487 897 461 954 444 Q995 431 1010 422',
    }, {copy: 'Lay copper across the outward shoulder of the S. Taper the stroke toward the upper right and soften it into the chestnut on the left bend.', color: 'light'}, {
      why: 'The outward turn faces the light most directly, so the widest highlight sits there.',
      lookFor: 'One copper band that narrows into the surrounding brown.',
      avoid: 'Painting several evenly bright stripes. Keep the broadest light in the middle turn.',
      halfway: 'Copper catches the left curve. Taper it into the longer sweep above.',
    }),
    stage('tip', 'Finish the narrow tip', {
      zone: 'M844 552 Q852 586 889 607 C929 620 952 641 915 674 Q941 645 899 629 C868 618 851 603 840 578Z',
      mark: 'M855 574 Q868 603 899 616 Q941 638 919 665', feather: 3,
    }, {copy: 'Use a small copper stroke along the outer turn of the foot of the S. Lift through the final hook and preserve chestnut beside it.', color: 'light', size: 'small'}, {
      why: 'A small taper carries the shape to its end without competing with the broad highlight above.',
      lookFor: 'A clean fine end and a darker inner edge through the hook.',
      avoid: 'Running a bright line around the whole tip. Keep the light on the outer turn.',
      halfway: 'The lower turn catches a faint light. Lift into the narrow tip.',
    }),
  ]),
  study('Hair', 'paired-locks', 'Paired dark locks', 'Keep the opening between two dark ribbons while turning each one into a cool band of light.', {
    subject: 'Paired locks', base: '#534254', shadow: '#3c3041', light: '#96a8c0', accent: '#292335',
    colorLabels: {base: 'Smoky plum', shadow: 'Violet shade', light: 'Blue pearl', accent: 'Deep violet'},
    outline: 'M1193 603 C1190 496 1258 441 1312 421 C1392 397 1439 387 1476 349 C1462 436 1440 469 1370 487 C1295 506 1211 528 1193 603Z M1272 630 C1272 569 1311 524 1371 504 C1414 488 1443 467 1458 426 C1453 498 1422 522 1365 551 C1328 568 1283 579 1272 630Z',
    lines: ['M1201 561 C1232 464 1307 450 1385 422 Q1445 401 1467 375', 'M1279 600 C1300 553 1339 549 1373 534 Q1421 511 1449 465'],
    landmarks: [['Wide shoulder', 1187, 442, 1297, 449], ['Opening', 1372, 600, 1329, 506], ['Lower sweep', 1482, 540, 1409, 505]],
  }, [
    stage('main', 'Shape the larger ribbon', {
      zone: 'M1193 603 C1190 496 1258 441 1312 421 C1392 397 1439 387 1476 349 C1462 436 1440 469 1370 487 C1295 506 1211 528 1193 603Z',
      mark: 'M1465 368 C1407 421 1326 419 1253 484 Q1206 522 1196 580',
    }, {copy: 'Lay a broad smoky plum sweep from the pointed upper end down through the wide shoulder. Reduce pressure toward the narrow left tip.', color: 'base', size: 'large'}, {
      why: 'The broad shoulder and tapered ends tell which way the ribbon bends.',
      lookFor: 'A single rising shoulder and a clear pointed tip at either end.',
      avoid: 'Leaving a blunt left tip. Draw it out with a narrow brush.',
      halfway: 'The wide shoulder is blocked. Ease pressure into the left tip.',
    }),
    stage('second', 'Keep a clear gap', {
      zone: 'M1272 630 C1272 569 1311 524 1371 504 C1414 488 1443 467 1458 426 C1453 498 1422 522 1365 551 C1328 568 1283 579 1272 630Z',
      mark: 'M1450 462 C1428 506 1387 521 1349 539 Q1295 559 1275 609',
    }, {copy: 'Lay a narrower violet ribbon below the first. Follow the opening from the upper right into a wide peach crescent near the left tips.', color: 'shadow'}, {
      why: 'The opening shows that the two tips move independently.',
      lookFor: 'A continuous peach gap that widens toward the lower left.',
      avoid: 'Bridging the ribbons with a loose dark stroke. Follow the lower curve from its own tip.',
      halfway: 'The upper part of the second ribbon follows the opening. Preserve the widening gap as you taper.',
    }),
    stage('cool-light', 'Turn the ribbons with pearl blue', {
      zone: 'M1204 541 C1245 459 1303 421 1393 400 L1392 424 C1309 438 1254 480 1204 549Z M1292 571 C1318 535 1360 516 1397 507 L1391 526 Q1339 541 1292 582Z',
      mark: 'M1236 489 C1279 447 1322 436 1364 425 M1313 555 Q1344 536 1372 527',
    }, {copy: 'Sweep blue pearl along the lit shoulder of the wide lock. Add a shorter, quieter pass above the center of the thin ribbon.', color: 'light', size: 'small'}, {
      why: 'The lights share a direction and the larger shoulder catches the longer band.',
      lookFor: 'Two tapered light bands with the sharper and brighter one on the larger lock.',
      avoid: 'Matching the lights in width and brightness. Use a lighter touch on the small lock.',
      halfway: 'The broad shoulder has its cool light. Add the smaller echo below.',
    }),
    stage('edges', 'Strengthen the underside accents', {
      zone: 'M1208 540 C1257 486 1317 489 1372 470 Q1426 453 1450 426 Q1439 465 1376 485 C1302 508 1241 519 1208 552Z M1280 593 C1315 550 1370 543 1420 511 Q1384 551 1334 569 Q1294 585 1280 609Z',
      mark: 'M1238 522 Q1281 497 1336 486 M1300 580 Q1331 561 1360 551', feather: 4,
    }, {copy: 'Deepen the undersides with short deep-violet curves. Follow the two directions and keep the pale gap clean at both tips.', tool: 'pen', size: 'small', color: 'accent'}, {
      why: 'The firm underside clarifies where each ribbon curls away from the light.',
      lookFor: 'Dark accents against the gap and soft transitions toward the upper lights.',
      avoid: 'Extending each accent into a full border. Lift it before each tip.',
      halfway: 'The wide underside is defined. Add a shorter accent to the second ribbon.',
    }),
  ]),
  legacyShortHair,
  study('Hair', 'wavy-hair', 'Long wavy hair', 'Carry chestnut waves down from the crown and vary the size of the copper turns.', {
    ...chestnut, subject: 'Wavy hair', view: 'Back',
    outline: 'M437 863 C439 842 462 824 487 806 Q497 796 486 778 C475 758 492 741 506 707 C526 665 565 653 596 667 C640 685 637 728 654 751 C683 794 670 799 666 822 C645 850 700 860 709 888 C724 915 691 937 677 952 Q649 976 672 979 Q656 1005 624 984 Q643 1000 606 1004 Q575 1014 557 999 Q514 1006 495 981 Q490 1000 469 972 C447 957 451 945 462 949 Q486 949 479 924 C465 908 443 903 448 880Z',
    lines: ['M558 671 C515 709 550 777 502 822 C453 868 487 888 501 919 Q513 948 484 970', 'M580 673 C623 716 548 805 582 848 C602 882 640 898 610 953 Q593 987 575 994', 'M614 695 C639 738 615 815 638 839 C668 866 698 883 680 918 Q660 943 644 953'],
    landmarks: [['Crown flow', 474, 689, 551, 688], ['Inner wave', 465, 914, 519, 869], ['Outer wave', 697, 827, 635, 842], ['Curled ends', 686, 998, 621, 969]],
  }, [
    stage('mass', 'Group the crown and lengths', {
      zone: 'M447 860 C443 844 479 822 488 805 C507 778 477 763 507 707 C528 669 559 656 586 665 C631 669 635 727 649 750 Q677 796 664 830 C654 847 690 862 702 874 L704 918 Q664 977 638 980 Q589 1008 541 993 Q501 982 488 951 C497 927 476 925 462 910 Q443 895 447 860Z',
      mark: 'M566 677 C530 715 561 773 514 822 C481 852 500 903 528 930 M603 677 C643 715 608 805 641 840 Q695 879 677 904',
    }, {copy: 'Lay wide chestnut groups down from the crown. Turn left at shoulder height, then let the right group open into the wider lower waves.', size: 'large', color: 'base'}, {
      why: 'Long connected groups describe the weight of the hair and where the waves change direction.',
      lookFor: 'A narrow crown opening into a wide lower shape.',
      avoid: 'Building one small curl at a time. Establish the long sweeps first.',
      halfway: 'The left length curves down from the crown. Carry the right mass into the wide lower waves.',
    }),
    stage('shadow', 'Separate the deep folds', {
      zone: 'M551 667 Q592 678 588 730 C584 782 550 806 565 843 C573 867 605 888 609 926 Q615 973 568 1005 L551 989 Q588 960 578 927 C577 898 546 881 534 852 C515 809 557 770 556 721Z M625 725 Q660 772 659 820 C657 862 697 871 695 914 Q672 957 641 967 L634 952 C671 913 682 895 652 868 C618 846 628 778 625 725Z',
      mark: 'M568 711 C576 777 532 808 552 855 C568 893 612 918 584 974 M640 782 C634 843 660 855 683 887',
    }, {copy: 'Glaze wine brown inside the two longest turns. Follow the middle fold into its curl and let the far-right fold soften above the edge.', color: 'shadow', size: 'large'}, {
      why: 'The inside waves receive less light and separate neighboring groups.',
      lookFor: 'Two dark folds with a chestnut ribbon left open between them.',
      avoid: 'Parallel straight lines. Let each shadow follow the bend of its own wave.',
      halfway: 'The inner fold turns into a curl. Add a quieter outer fold on the right.',
    }),
    stage('light', 'Link the copper highlights', {
      zone: 'M494 783 Q499 739 520 704 Q540 671 571 668 Q543 687 533 723 Q523 768 503 797Z M463 853 Q499 825 508 804 L524 814 C509 845 501 865 513 888 Q529 904 534 925 C500 906 480 881 482 860Z M589 814 Q612 842 640 855 Q670 876 677 901 C650 885 632 877 607 869 Q587 849 589 814Z',
      mark: 'M506 769 Q512 708 547 683 M509 816 Q481 860 507 891 M601 839 Q627 861 656 876',
    }, {copy: 'Glaze copper over the upper-left crown and pick out two outward wave turns. Make the lit pass broad at the crest and narrower at its ends.', color: 'light'}, {
      why: 'Broad lights mark the waves facing the same light without flattening the intervening shadows.',
      lookFor: 'Separate copper turns connected by the underlying chestnut.',
      avoid: 'Striping the full length. Leave a dark interval between successive lights.',
      halfway: 'Copper turns over the crown. Place two smaller sweeps on the lower waves.',
    }),
    stage('tips', 'Taper the last curls', {
      zone: 'M448 916 Q488 914 489 949 C473 965 507 987 519 987 L523 997 Q480 1000 461 969 Q441 956 450 944 Q474 957 475 942Z M550 960 Q567 992 594 987 Q614 969 616 957 Q638 969 668 974 Q662 1002 626 991 Q627 1006 588 1007 Q554 1006 534 986Z',
      mark: 'M463 948 Q475 972 498 982 M551 977 Q574 1003 600 992 M628 967 Q643 990 660 979',
      feather: 4,
    }, {copy: 'Pull short chestnut tips around the lower silhouette. Use small pressure changes so the curled ends narrow at different heights.', color: 'base', size: 'small'}, {
      why: 'Different end heights keep the curl groups distinct and give the length a natural edge.',
      lookFor: 'Several staggered, narrow curl tips and a quiet outline between them.',
      avoid: 'Making every end the same hook. Let one end curl back sharply and others trail away.',
      halfway: 'The left curls show uneven ends. Taper the middle and right curls at different heights.',
    }),
  ]),
  study('Portrait checkpoints', 'combined-face', 'Combined face', 'Build the face as a continuous painting. Start in large planes, then fit the eyes, nose and mouth into those values.', {
    subject: 'Face', view: 'Front',
    swatches: [{id: 'amber', color: '#ba774c', label: 'Amber'}, {id: 'lid', color: '#623335', label: 'Wine brown'}],
    outline: 'M815 718 Q957 702 1104 719 C1106 814 1082 899 1040 929 Q1033 967 1039 1017 L882 1017 Q886 968 882 932 C840 893 814 818 815 718Z',
    lines: ['M815 740 C815 854 840 908 882 932 Q937 982 961 981 Q986 980 1040 929 C1083 895 1101 818 1104 739',
      'M832 738 Q882 718 927 751 M990 753 Q1043 717 1090 739',
      'M824 768 Q869 746 921 785 Q908 810 881 801 Q853 798 824 768Z M994 790 Q1030 747 1095 769 Q1077 793 1037 802 Q1008 811 994 790Z',
      'M875 768 Q861 783 876 799 Q894 810 906 791 Q911 780 901 766 M1010 773 Q1001 785 1015 799 Q1032 809 1046 792 Q1053 778 1043 767',
      'M947 790 Q934 833 939 859 Q942 868 951 872 M966 872 Q979 862 975 849',
      'M915 901 Q944 910 960 904 Q983 911 1002 902',
    ],
    landmarks: [['Brow axis', 798, 729, 874, 736], ['Near eye', 797, 816, 887, 787], ['Nose tip', 1031, 853, 958, 855], ['Mouth seam', 909, 941, 955, 906], ['Chin', 1058, 981, 960, 975]],
  }, [
    stage('planes', 'Block face and neck planes', {
      zone: 'M817 746 Q852 728 880 735 Q954 762 1031 735 Q1081 725 1101 746 C1094 861 1089 896 1040 930 Q1032 974 1039 1016 L880 1017 Q884 962 879 931 C830 894 819 818 817 746Z',
      mark: 'M835 764 C842 857 881 911 950 955 M1084 765 C1082 856 1043 920 972 958',
    }, {copy: 'Use a broad peach brush across the cheeks and forehead. Narrow the face toward the chin and carry muted rose beneath the jaw into the neck.', color: 'base', size: 'large'}, {
      why: 'The outer sweep and the neck shadow establish the whole head before small features.',
      lookFor: 'A tapered face with a continuous cast shadow under the chin.',
      avoid: 'Dividing the face into isolated feature patches. Join the first value masses across the face.',
      halfway: 'The face shape is blocked. Carry a broader, darker pass into the upper neck.',
    }),
    stage('sockets', 'Set the brow and socket rhythm', {
      zone: 'M823 734 Q862 718 895 732 Q922 738 940 772 Q924 799 900 796 C884 770 847 769 818 779Z M983 774 Q998 735 1034 727 Q1074 721 1097 739 L1097 781 Q1048 766 1014 797Z',
      mark: 'M836 738 Q885 725 926 752 M994 752 Q1046 721 1080 737',
    }, {copy: 'Brush a muted rose band through both sockets and soften it around the bridge. Sketch the chestnut brows just above the centers of the eyelids.', color: 'shadow'}, {
      why: 'The brows and sockets establish a shared horizontal rhythm across the bridge.',
      lookFor: 'Two matching socket turns with a pale bridge between them.',
      avoid: 'A single dark bar across the center. Keep the bridge lighter.',
      halfway: 'The left socket and brow are placed. Match their height with the right side.',
    }),
    stage('eyes', 'Build the eyes together', {
      zone: 'M819 759 Q842 773 852 758 Q891 744 921 782 Q933 795 922 805 Q875 817 850 792Z M991 786 Q1020 746 1063 757 Q1080 769 1099 762 Q1089 789 1058 803 Q1027 818 991 800Z',
      mark: 'M831 772 Q879 745 918 784 M996 788 Q1035 744 1089 773',
      partial: 'M810 746 L958 746 L958 815 L810 815Z',
    }, {copy: 'Fill each iris with amber and leave a pale wedge at the inner corners. Add wine brown under both upper lids and on the connected roots.', color: 'amber',
      refine: {title: 'Join the upper lashes', mark: 'M833 772 Q879 747 917 781 M998 787 Q1034 746 1091 771', copy: 'Connect the dark roots from the inner corners out, then taper the tips away from the center.', tool: 'pen', size: 'small', color: 'lid'},
    }, {
      why: 'Working on both eyes together makes their value and placement easier to compare.',
      lookFor: 'Amber beneath connected lids and pale wedges visible beside both irises.',
      avoid: 'Finishing every lash on the first eye before placing the second. Match the two main arcs first.',
      halfway: 'The left iris and lid are set. Place the right iris at the same height, then join its roots.',
    }),
    stage('nose-cheek', 'Turn the nose into both cheeks', {
      zone: 'M841 814 C879 795 913 804 930 828 Q940 802 948 790 Q964 782 972 805 Q976 826 987 829 C1014 797 1062 801 1086 827 C1094 854 1061 895 1012 893 Q976 900 957 875 Q922 891 891 881 Q844 873 841 814Z',
      mark: 'M956 805 Q948 832 954 856 M882 829 Q915 841 930 850 M981 850 Q1015 823 1058 830', feather: 16,
    }, {copy: 'Glaze peach cream down the bridge and stop with a short light on the nose tip. Give both cheeks a broader rose-peach turn.', color: 'light', size: 'large'}, {
      why: 'The small nose light and wide cheek glazes describe differently sized forms within the same light.',
      lookFor: 'A narrow bridge and two connected warm cheek planes.',
      avoid: 'Tracing the bridge down both sides. Let the light disappear gently into each cheek.',
      halfway: 'The narrow tip light is placed. Soften both cheek turns around it.',
    }),
    stage('mouth', 'Place the mouth over the chin', {
      zone: 'M906 900 Q931 898 945 890 Q958 891 965 895 Q983 887 1008 900 C1003 927 977 939 956 938 Q918 932 906 900Z',
      mark: 'M917 903 Q940 910 957 904 Q983 910 1000 902',
    }, {copy: 'Brush a soft rose shape for the two lips. Use the small pen to connect the corners through the center dip, leaving the lower lip visibly lighter.', color: 'shadow', size: 'small',
      refine: {title: 'Taper the mouth seam', mark: 'M918 904 Q941 910 957 905 Q978 910 999 903', copy: 'Use a light touch at both corners and place the firmest mark just beside the center dip.', color: 'lid', size: 'small', tool: 'pen'},
    }, {
      why: 'A clear short seam separates the lips without closing the pale lower turn.',
      lookFor: 'A soft oval of coral around one narrow seam.',
      avoid: 'Connecting the lip shadow to the jaw shadow. Leave a lit chin plane between them.',
      halfway: 'The lip shapes are present. Give the center seam a narrow, tapered edge.',
    }),
    stage('balance', 'Balance the smallest accents', {
      zone: 'M881 774 Q886 772 889 777 Q889 781 884 782 Q880 780 881 774Z M1019 775 Q1023 772 1027 776 Q1029 780 1024 783 Q1020 782 1019 775Z M954 842 Q960 841 962 849 Q963 856 958 859 Q952 856 953 849Z M942 914 Q958 918 974 912 L975 917 Q957 922 942 919Z',
      mark: 'M885 775 L886 779 M1023 775 L1024 780 M957 845 L958 854 M946 916 Q959 919 970 915', feather: 1.7,
    }, {copy: 'Place tiny warm-cream lights on the irises, nose and lower lip. Keep the eye lights the clearest and soften the lower ones.', color: 'light', size: 'small', tool: 'pen'}, {
      why: 'Different edge strengths let the eyes lead while the other highlights explain the light.',
      lookFor: 'Clear eye reflections and quieter glints on the nose and lip.',
      avoid: 'Making all the highlights equally sharp. Soften the lower lip first if the eye loses focus.',
      halfway: 'Both irises have their glints. Add smaller lights on the nose and lower lip.',
    }),
  ], true),
  study('Portrait checkpoints', 'full-head', 'Full head with a chestnut bob', 'Paint the head as one continuous study. Carry the same light through the face, hair and neck before adding accents.', {
    subject: 'Full head', view: 'Three-quarter',
    swatches: [warmHair, deepHair, {id: 'copper', color: '#cd8c67', label: 'Copper'}, {id: 'amber', color: '#bb784c', label: 'Amber'}],
    outline: 'M1180 810 C1183 786 1204 755 1226 728 C1241 701 1281 660 1321 666 Q1344 660 1363 669 C1420 661 1457 715 1477 762 Q1500 804 1518 836 Q1528 879 1486 917 Q1466 932 1424 937 Q1435 970 1450 999 Q1378 1026 1316 1008 Q1355 982 1345 943 C1316 959 1282 965 1255 957 Q1200 964 1184 917 Q1171 898 1187 871 C1174 855 1178 829 1180 810Z',
    lines: ['M1242 799 C1254 778 1261 745 1278 727 Q1296 716 1310 723 C1351 733 1368 779 1407 793 Q1438 767 1451 802 C1451 832 1436 854 1417 859 Q1401 907 1333 930 Q1314 939 1302 930 C1270 913 1255 878 1253 845',
      'M1242 823 Q1267 807 1283 839 Q1274 851 1260 845 Q1248 842 1242 823 M1305 819 Q1326 780 1374 786 Q1356 813 1321 819Z',
      'M1257 823 Q1249 833 1263 844 Q1274 844 1277 834 M1327 800 Q1320 813 1335 816 Q1353 812 1352 795',
      'M1241 809 Q1254 797 1269 807 M1296 787 Q1323 762 1353 768 M1411 819 Q1413 792 1431 796 Q1445 804 1435 824 Q1431 831 1422 834',
      'M1295 821 Q1287 838 1275 853 Q1271 862 1283 865 L1294 869 M1281 858 Q1288 858 1292 862',
      'M1293 884 Q1306 892 1328 880',
      'M1309 723 C1309 685 1341 664 1360 670 M1310 720 Q1277 682 1234 744 Q1199 800 1185 835',
      'M1357 689 C1398 719 1452 758 1474 807 C1498 853 1484 893 1453 922',
    ],
    landmarks: [['Off-center part', 1274, 682, 1308, 720], ['Near eye', 1364, 755, 1342, 806], ['Ear overlap', 1504, 780, 1417, 796], ['Lit cheek', 1334, 847, 1381, 832], ['Jaw turn', 1255, 932, 1306, 924]],
    baseShapes: [{path: 'M1180 810 C1183 786 1204 755 1226 728 C1241 701 1281 660 1321 666 Q1344 660 1363 669 C1420 661 1457 715 1477 762 Q1500 804 1518 836 Q1528 879 1486 917 Q1466 932 1424 937 Q1406 915 1417 859 C1446 855 1467 805 1440 790 Q1427 778 1407 793 C1367 780 1348 735 1310 723 Q1291 718 1278 727 C1259 743 1254 780 1242 799 Q1256 837 1253 845 C1255 878 1270 913 1302 930 Q1316 942 1340 930 L1345 943 C1316 959 1282 965 1255 957 Q1200 964 1184 917 Q1171 898 1187 871 C1174 855 1178 829 1180 810Z', color: 'hair'}],
  }, [
    stage('masses', 'Block the head and bob together', {
      zone: 'M1180 810 C1183 786 1204 755 1226 728 C1241 701 1281 660 1321 666 Q1344 660 1363 669 C1420 661 1457 715 1477 762 Q1500 804 1518 836 Q1528 879 1486 917 Q1466 932 1424 937 Q1435 970 1450 999 Q1378 1026 1316 1008 Q1355 982 1345 943 C1316 959 1282 965 1255 957 Q1200 964 1184 917 Q1171 898 1187 871 C1174 855 1178 829 1180 810Z',
      mark: 'M1307 716 C1254 694 1232 758 1201 826 Q1184 868 1204 910 M1310 718 C1372 695 1415 748 1467 795 Q1510 854 1478 910',
    }, {copy: 'Sweep warm brown around the peach head shape, leaving an off-center part and a wider length on the right. Mark the neck with a simple peach plane.', color: 'hair', size: 'large'}, {
      why: 'A single silhouette establishes the tilt and the balance of the haircut around the face.',
      lookFor: 'A clear diagonal tilt and a clean peach opening between the two sides of the bob.',
      avoid: 'Closing in the jaw with hair before it has room to turn into the neck.',
      halfway: 'The fringe side frames the cheek. Connect the crown to the wider far sweep.',
    }),
    stage('shadow', 'Connect the cast shadows', {
      zone: 'M1203 828 Q1230 789 1252 775 L1255 820 C1254 868 1269 904 1307 931 Q1326 943 1347 929 Q1327 953 1267 945 C1228 944 1197 901 1203 828Z M1409 794 Q1451 764 1472 815 C1505 872 1472 919 1425 931 Q1415 963 1373 976 L1346 952 L1340 925 C1391 901 1404 885 1417 859 C1443 847 1451 821 1445 804 Q1430 782 1409 806Z',
      mark: 'M1247 821 Q1236 876 1280 928 M1452 814 Q1488 887 1427 923 M1340 934 Q1379 925 1403 895',
    }, {copy: 'Lay wine brown behind the near cheek and behind the ear. Glaze a softer rose under the jaw so the throat turns back under the head.', size: 'large', color: 'hair-shadow',
      refine: {title: 'Soften the throat', mark: 'M1344 940 Q1378 931 1403 908', copy: 'Use the rose shadow at low pressure and feather it down the throat.', color: 'shadow', size: 'medium'},
    }, {
      why: 'The inner hair and neck shadows put the nearer cheek and ear forward.',
      lookFor: 'A deep inner bob with a gentler shadow beneath the jaw.',
      avoid: 'Painting through the outside edge of the ear. Keep its lit rim free.',
      halfway: 'The inner shape beside the cheek recedes. Carry the cast shadow around the ear and under the jaw.',
    }),
    stage('planes', 'Turn the skin in one light', {
      zone: 'M1247 797 Q1258 747 1281 729 Q1303 716 1324 732 C1358 750 1369 777 1409 793 Q1432 781 1445 801 C1454 825 1436 850 1414 858 Q1400 905 1336 929 Q1314 937 1299 926 C1270 909 1254 873 1253 844Z',
      mark: 'M1291 752 Q1335 753 1364 781 M1383 824 Q1373 862 1330 890 M1293 831 Q1279 845 1277 856',
      feather: 15,
    }, {copy: 'Lay a wide peach-cream wash on the forehead and near cheek. Let the nose take a narrow light and leave rose where the face turns toward the ear.', size: 'large', color: 'light'}, {
      why: 'The forehead and cheek share a light direction while the narrower nose turns more quickly.',
      lookFor: 'A broad lit cheek, a small nose light, and warm color before the ear.',
      avoid: 'A separate round light on each feature. Join the forehead and cheek through softer peach.',
      halfway: 'The forehead receives the light. Carry a softer turn through the cheek and nose.',
    }),
    stage('eyes', 'Place the face accents', {
      zone: 'M1237 803 Q1264 801 1288 834 Q1285 859 1260 856 Q1242 842 1237 803Z M1292 783 Q1330 757 1373 774 Q1383 796 1355 813 Q1322 829 1297 822Z M1270 856 Q1286 854 1300 868 L1295 877 L1271 872Z M1284 879 Q1308 878 1334 873 L1331 901 Q1305 913 1288 900Z',
      mark: 'M1245 822 Q1268 814 1282 840 M1306 818 Q1332 787 1370 785 M1290 891 Q1307 891 1328 880',
      partial: 'M1288 758 L1384 758 L1384 836 L1288 836Z',
    }, {copy: 'Set both irises in amber and connect the upper edges in deep mauve. Taper the short nose and mouth accents as they turn into the narrow side of the face.', size: 'small', color: 'accent', tool: 'pen',
      refine: {title: 'Warm the iris bases', mark: 'M1264 838 L1270 842 M1338 805 Q1345 806 1352 801', copy: 'Use a short amber glaze under each upper lid, strongest on the wider eye.', size: 'small', color: 'amber'},
    }, {
      why: 'The near eye has room for a broader arc, while the far eye and mouth compress with the turn.',
      lookFor: 'A wider near eye and a compact set of accents on the far side.',
      avoid: 'Making both eyes the same width. Keep the brow and nose turns in view while placing the far eye.',
      halfway: 'The wider eye is placed. Add the compact far eye and the small mouth and nose contacts.',
    }),
    stage('copper', 'Sweep light through the hair', {
      zone: 'M1183 830 Q1190 781 1230 728 C1257 686 1300 660 1320 673 Q1304 687 1298 705 C1268 707 1248 762 1215 805Z M1310 720 Q1318 667 1369 671 Q1420 670 1453 733 C1409 692 1388 722 1360 739Z M1448 771 Q1510 802 1518 843 C1523 882 1488 918 1453 926 Q1480 887 1475 855Z',
      mark: 'M1198 802 Q1238 726 1278 691 M1322 709 Q1373 680 1417 711 M1493 832 Q1508 875 1466 912',
    }, {copy: 'Brush copper over the lifted fringe and crown. Use a distinctly shorter stroke as the right edge curves around the ear.', color: 'copper', size: 'medium'}, {
      why: 'The broadest copper planes face the light and help connect the bob to the face.',
      lookFor: 'A continuous warm sweep around the part with shorter lights on the outer turn.',
      avoid: 'Bright stripes from root to tip. Break the light where the lock turns back.',
      halfway: 'The lifted fringe catches copper. Add shorter passes over the crown and outer bend.',
    }),
    stage('finish', 'Keep the finish close to the focal eye', {
      zone: 'M1248 819 L1281 819 L1284 850 L1250 855Z M1317 785 L1362 785 L1364 817 L1320 824Z M1406 786 Q1436 776 1451 801 Q1454 827 1420 851 L1409 849Z M1286 889 L1329 879 L1331 904 L1286 909Z',
      mark: 'M1339 799 L1342 802 M1265 834 L1267 836 M1414 803 Q1429 785 1439 799 M1297 897 Q1311 896 1320 889',
      partial: 'M1309 781 L1370 781 L1370 827 L1309 827Z', feather: 4,
    }, {copy: 'Place the strongest cream glint in the wider eye. Use smaller peach lights on the far eye, ear rim and lower lip, then soften any edge that draws the gaze away.', color: 'light', size: 'small', tool: 'pen'}, {
      why: 'A few different edge strengths guide the eye through the finished head.',
      lookFor: 'A crisp eye glint and softer nearby turns on skin and hair.',
      avoid: 'Matching the shine on every feature. Lower the lip and ear accents first.',
      halfway: 'The focal eye has its glint. Place quieter accents on the far eye, ear and lip.',
    }),
  ], true),
]
