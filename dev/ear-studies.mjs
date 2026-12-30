// Curves measured on the approved five-view ear sheet. All marks are in
// sheet coordinates and share the same framing as the painted shapes.
const views = [
  {
    id: 'front', title: 'Front', center: [212, 392], scale: 1.17,
    outline: 'M204 220 C212 201 230 199 240 216 C255 240 239 278 239 309 C238 345 251 374 238 426 C229 462 214 491 211 525 C209 552 199 585 181 580 C170 576 179 550 184 528 C197 478 204 423 207 374 C213 309 210 259 204 220Z',
    head: 'M121 97 C171 141 194 199 197 270 C201 330 192 383 187 434 C182 502 174 599 145 650 Q125 687 90 717',
    attachment: 'M167 115 C208 171 209 244 212 302 C217 383 205 448 190 512 Q182 548 179 573',
    secondary: 'M79 385 C121 362 151 372 170 345 Q186 324 188 291 M74 560 C106 520 136 515 161 488 Q172 474 181 449',
    shadowEdge: 'M244 247 C247 291 240 332 244 373 C246 434 214 493 211 533 Q206 569 185 582',
    rim: 'M211 216 C221 204 232 206 238 225 C242 245 234 276 234 306 C232 345 246 379 233 423 C223 460 208 491 206 524',
    litRim: 'M229 209 C211 207 210 225 211 247 Q215 285 214 332',
    turn: 'M234 246 C222 270 217 313 214 352 C213 401 201 463 194 489',
    shade: 'M237 233 C231 275 225 313 224 343 C223 391 234 413 217 457 C208 482 196 500 188 529 C199 486 204 421 207 374 C210 319 215 267 237 233Z',
    facing: 'M211 223 C222 203 238 209 239 228 C230 254 217 285 213 327 C215 284 212 245 211 223Z',
    contact: 'M237 233 C226 267 218 309 214 346 C211 391 207 431 200 456',
    lobeMark: 'M191 526 Q193 551 185 569', lobe: [190, 547, 18, 44],
    points: [[230,229], [222,354], [190,550]],
    labels: ['Visible rim', 'Narrow turn', 'Lobe'],
    intro: 'Seen from the front, only a slim strip projects past the head. Its upper rim ends in a small lobe.',
    block: 'Fill the slim strip beside the head with one connected shape. Keep the widest end toward the upper cap.',
    form: 'Place the narrow shadow inside the strip. Leave a thin light-facing plane along the top and outer edge.',
    contactCopy: 'Pull the darker seam down from the top cap along the inside turn. Lift as the seam merges with the lower fold.',
    contactTitle: 'Join the narrow inner seam',
  },
  {
    id: 'quarter', title: '¾ front', center: [517, 386], scale: 1.1,
    outline: 'M436 284 C445 237 486 186 523 178 C562 166 590 192 601 239 C619 312 591 408 560 472 C545 499 524 516 513 540 C495 572 476 591 446 589 C418 586 418 552 426 527 C434 500 448 480 451 460 C448 448 452 437 464 424 C481 403 481 387 474 367 C462 342 461 317 466 296 C457 297 446 288 436 284Z',
    head: 'M463 104 C498 122 518 147 532 177 M459 224 C440 252 434 280 428 319 C426 350 404 371 350 382 M431 447 C432 504 429 572 401 630 Q379 677 333 713',
    attachment: 'M473 244 C450 271 442 301 438 330 Q430 356 405 376 M436 474 C423 532 428 583 409 615',
    secondary: 'M337 552 C368 517 409 508 423 465 M421 587 Q428 637 416 686',
    shadowEdge: 'M601 236 C618 320 586 427 547 488 C511 534 501 573 473 586 Q451 598 431 585',
    rim: 'M450 260 C477 213 513 183 548 181 C582 181 602 225 602 275 C606 333 583 399 559 456 C537 500 520 510 505 539 Q474 595 444 582',
    litRim: 'M451 258 C476 212 513 178 548 181 C562 182 576 191 585 209',
    turn: 'M549 214 C578 234 588 280 582 334 C573 400 543 436 513 449 C485 453 464 460 448 484',
    shade: 'M477 302 C489 261 517 222 545 212 C569 204 583 226 591 260 C603 315 574 407 536 435 C514 456 485 451 465 470 Q449 490 445 472 C443 455 454 435 466 420 C484 396 474 377 469 360 C463 343 470 318 477 302Z',
    facing: 'M487 304 C513 317 535 327 547 349 C569 391 544 425 519 439 C547 437 564 410 571 376 C584 326 566 278 552 249 C543 234 529 243 528 261 C526 281 506 289 487 285Z',
    contact: 'M482 306 C501 317 527 313 543 336 C556 356 555 376 546 396',
    upperContact: 'M477 302 C487 262 522 219 547 213 C573 207 590 234 593 262',
    lowerContact: 'M475 378 C484 399 469 418 458 434 Q443 456 447 476',
    lobeMark: 'M459 572 Q476 561 493 529', lobe: [457, 541, 36, 51],
    points: [[555,190], [549,345], [464,549]],
    labels: ['Outer rim', 'Inner Y', 'Lobe'],
    intro: 'The ear opens at a three-quarter angle. Its inner Y is visible, squeezed closer to the rim than in the Side view.',
    block: 'Set the slanted silhouette and hang the lobe below it. Leave less width through the upper hollow than you would in Side.',
    form: 'Shade the narrow hollow and bring the inner Y toward the outside edge. Leave a pale branch between the upper and lower bowls.',
    contactCopy: 'Curve the shadow under the short arm of the Y. Keep the lower bowl wider than the thin top hollow.',
    contactTitle: 'Deepen the overlap under the Y',
  },
  {
    id: 'side', title: 'Side', center: [881, 394], scale: 1.02,
    outline: 'M725 306 C740 238 817 165 888 153 C949 140 997 175 1025 228 C1057 291 1046 359 1016 420 C982 484 932 518 886 561 C854 591 830 633 790 645 C747 657 715 635 720 597 C721 569 739 544 749 531 C736 513 748 483 767 465 C788 441 795 419 785 395 C768 361 763 337 776 314 Q746 315 725 306Z',
    head: 'M685 396 C717 376 744 385 758 343 Q768 318 773 285 M718 454 C717 509 695 524 678 542 Q664 580 662 655 M752 585 C743 650 712 686 666 715',
    attachment: 'M759 309 C750 352 779 370 788 401 C797 422 784 448 762 472 M750 525 Q727 568 722 598',
    secondary: 'M656 557 Q687 525 707 511',
    shadowEdge: 'M1024 227 C1068 310 1039 403 985 472 C953 514 901 548 868 584 C834 631 783 663 744 648',
    rim: 'M745 271 C779 211 837 165 891 157 C947 148 994 177 1020 232 C1049 294 1039 357 1011 417 C979 480 925 519 882 558 C845 593 815 638 774 642',
    litRim: 'M744 275 C779 211 837 163 893 156 C922 151 951 156 971 170',
    turn: 'M902 219 C943 237 964 284 972 334 C982 389 949 437 913 467 C881 495 846 488 808 503',
    shade: 'M793 316 C799 272 840 223 879 203 C922 183 963 198 986 242 C1012 287 1012 344 985 403 C963 449 919 488 878 501 C844 516 813 520 781 533 Q744 549 746 516 C747 487 771 466 782 447 C804 416 793 391 784 369 Q780 339 793 316Z',
    facing: 'M798 299 C827 311 854 315 879 301 C906 285 901 261 886 235 C903 218 934 229 946 261 C971 308 983 365 960 410 C932 456 907 481 860 491 C829 497 810 499 780 519 C802 493 826 487 865 481 C900 475 924 442 924 409 C920 371 892 345 858 334 Q829 325 798 317Z',
    contact: 'M796 312 C829 329 875 325 903 354 C923 375 931 408 912 437',
    upperContact: 'M796 313 C801 270 843 217 888 200 C931 182 962 200 984 237',
    lowerContact: 'M790 396 C799 424 784 449 764 472 Q745 497 749 520',
    lobeMark: 'M755 619 Q786 629 836 582', lobe: [774, 586, 65, 51],
    points: [[942,164], [950,352], [776,604]],
    labels: ['Outer rim', 'Inner Y', 'Lobe'],
    intro: 'From the side, the full rim opens around the hollow. The short arm of the inner Y sits above the broad lower bowl.',
    block: 'Block the entire ear silhouette in one shape. Keep the upper cap broad and let the lobe turn toward the head.',
    form: 'Lay rose into the large upper hollow and through the lower bowl. Lift a wide inner Y in the light midtone.',
    contactCopy: 'Deepen the line under the fork and let it soften into the wide lower bowl.',
    contactTitle: 'Deepen the overlaps under the fork',
  },
  {
    id: 'quarter-rear', title: '¾ rear', center: [1247, 378], scale: 1.1,
    outline: 'M1171 267 C1175 222 1213 165 1251 159 C1292 150 1314 181 1327 222 C1347 273 1349 321 1341 365 C1333 419 1307 464 1282 499 C1265 520 1260 548 1237 572 C1216 595 1184 599 1168 578 C1152 556 1159 520 1172 496 C1196 456 1203 422 1190 371 C1178 332 1167 302 1171 267Z',
    head: 'M1327 107 Q1289 128 1268 158 M1320 188 C1346 227 1380 246 1391 269 M1262 524 C1252 585 1246 639 1208 670 Q1182 696 1145 714',
    attachment: 'M1294 179 C1318 199 1323 219 1331 248 C1351 307 1343 371 1322 422 C1301 467 1279 490 1269 530 Q1259 558 1234 581',
    secondary: 'M1105 543 C1130 511 1159 485 1175 450 M1385 533 C1331 551 1296 593 1276 637 Q1264 663 1263 693 M1116 385 Q1167 379 1169 316',
    shadowEdge: 'M1327 224 C1353 294 1348 360 1322 423 C1302 475 1275 491 1261 538 Q1244 583 1208 592',
    rim: 'M1187 319 C1176 283 1178 254 1193 224 C1212 184 1242 159 1273 163 Q1307 165 1318 207',
    turn: 'M1319 243 C1338 295 1334 355 1310 412 C1293 456 1270 484 1256 507',
    shade: 'M1320 219 C1339 251 1350 309 1338 365 C1327 419 1309 461 1281 500 C1268 517 1261 551 1240 571 C1224 587 1202 591 1186 583 C1191 565 1233 540 1245 507 C1260 462 1275 428 1280 386 C1288 341 1283 299 1295 258 Q1300 231 1320 219Z',
    facing: 'M1183 320 C1173 280 1179 249 1192 224 C1212 184 1246 166 1272 169 C1302 173 1315 203 1315 221 C1296 196 1273 191 1249 205 C1222 222 1202 254 1201 288 C1200 327 1220 373 1218 412 Q1201 374 1183 320Z',
    contact: 'M1321 216 C1342 273 1350 323 1336 379 C1325 430 1297 469 1279 499 Q1263 523 1257 544',
    lobeMark: 'M1179 548 Q1192 581 1228 559', lobe: [1202, 545, 39, 42],
    points: [[1251,169], [1337,357], [1196,557]],
    labels: ['Rolled edge', 'Head attachment', 'Lobe'],
    intro: 'From three-quarter rear, the ear reads as a soft back plane with a rolled outer edge and a seam against the head.',
    block: 'Fill the back-facing silhouette and its low rounded lobe. Keep the left edge bowed and narrower through its turn.',
    form: 'Glaze the surface into a darker turn at the head. Leave one broad back plane and a narrow rolled edge on the upper left.',
    contactCopy: 'Follow the contact where the ear joins the head. Use firmer pressure in the middle and soften it where the lobe lifts away.',
    contactTitle: 'Seat the ear at its attachment',
  },
  {
    id: 'rear', title: 'Rear', center: [1548, 386], scale: 1.17,
    outline: 'M1589 199 C1578 186 1563 186 1548 195 C1515 215 1502 268 1500 325 C1496 378 1511 431 1532 481 C1545 511 1540 547 1554 568 C1565 585 1584 588 1591 570 C1596 542 1588 509 1594 478 C1594 443 1580 415 1580 367 C1574 312 1580 251 1589 199Z',
    head: 'M1649 100 Q1615 134 1599 176 C1584 218 1578 277 1577 335 C1576 387 1587 438 1592 490 C1592 565 1592 626 1626 706',
    attachment: 'M1589 197 C1580 244 1575 294 1578 345 C1578 393 1592 440 1593 478 C1590 514 1592 550 1590 570',
    secondary: 'M1629 674 C1614 633 1607 594 1602 561 C1597 528 1597 506 1591 481 Q1616 506 1677 543',
    shadowEdge: 'M1589 201 C1582 270 1575 327 1581 379 C1586 426 1594 450 1595 483 Q1590 531 1594 572',
    rim: 'M1587 199 C1566 179 1539 202 1521 238 C1504 270 1501 303 1503 335 Q1502 381 1516 425',
    turn: 'M1569 229 C1550 272 1544 329 1552 381 C1557 430 1578 463 1577 505',
    shade: 'M1586 200 C1580 254 1574 312 1579 359 C1581 410 1591 447 1593 481 Q1588 544 1590 569 C1582 589 1568 580 1564 565 C1572 523 1557 490 1546 448 C1531 400 1529 345 1543 292 Q1560 228 1586 200Z',
    facing: 'M1583 197 C1559 187 1539 205 1523 238 C1504 271 1501 320 1507 358 C1512 388 1517 406 1527 423 C1512 357 1520 303 1534 272 C1547 238 1560 213 1583 197Z',
    contact: 'M1587 201 C1580 258 1574 308 1579 357 C1580 411 1590 453 1592 480 Q1588 535 1591 560',
    lobeMark: 'M1559 539 Q1563 564 1576 570', lobe: [1568, 547, 23, 38],
    points: [[1538,219], [1580,387], [1570,552]],
    labels: ['Outside roll', 'Head attachment', 'Lobe'],
    intro: 'From the rear, the ear is a narrow shape to the left of the head. The dark attachment runs along its right edge.',
    block: 'Keep the ear narrow and the right edge close to the head. Let the silhouette swell higher up and pinch gently above the lobe.',
    form: 'Glaze down the visible back plane. Keep the top left brighter and ease into shadow toward the head.',
    contactCopy: 'Narrow the dark line against the head. Keep it strong through the middle, then soften it above the lobe.',
    contactTitle: 'Join the narrow rear attachment',
  },
]

const lights = [
  {
    id: 'daylight', title: 'Daylight', background: '#fce7dc',
    colors: ['#f6c3ad', '#e8a0a2', '#fff1d9', '#bf6c5e', '#d2a0b7', '#fbd8bd', '#ce827e'],
    names: ['Soft peach','Warm rose','Peach cream','Warm coral','Lilac rose','Light peach','Deep rose'],
    finish: 'Lift peach cream at the top and use a warm coral edge only where the rim turns away.',
  },
  {
    id: 'side-light', title: 'Side light', background: '#463039',
    colors: ['#bf7e70','#825161','#ffcf9f','#6c3d4b','#392635','#e6a580','#78464e'],
    names: ['Ochre rose','Plum rose','Apricot light','Dark rose','Deep plum','Warm apricot','Wine shadow'],
    finish: 'Glaze warm apricot toward the light-facing left edge. Keep the right side and the attachment deeper.',
  },
  {
    id: 'rim-light', title: 'Rim light', background: '#2d2135',
    colors: ['#84566d','#513951','#ffd299','#68424f','#20172d','#a67885','#674156'],
    names: ['Muted rose','Violet rose','Amber rim','Deep mulberry','Deep violet','Muted peach','Plum shadow'],
    finish: 'Stroke amber along the far left roll and lift quickly as it turns into shadow. Keep the wide planes subdued.',
  },
  {
    id: 'neon', title: 'Neon', background: '#281f3c',
    colors: ['#90597f','#563d78','#a8eff5','#452b68','#211733','#ad80ad','#513565'],
    names: ['Violet rose','Blue-violet','Icy cyan','Deep violet','Deep aubergine','Soft lavender','Violet crease'],
    cyan: '#70dce9', pink: '#ec75b9',
    finish: 'Lay an icy cyan touch on the left-facing roll. Keep it thin as it bends away into violet.',
  },
]

const dimensions = 'width="960" height="640"'
const canvas = 'M0 0L960 0 960 640 0 640Z'
const pathTag = (path, props) => `<path d="${path}" ${props}/>`
const stroke = (path, color, width, props = '') => pathTag(path,
  `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${props}`)
const fill = (path, color, props = '') => pathTag(path,`fill="${color}" ${props}`)
const blur = (name, deviation) => `<filter id="${name}" filterUnits="userSpaceOnUse" x="0" y="0" ${dimensions}><feGaussianBlur stdDeviation="${deviation}"/></filter>`
const gradient = (name, stops, direction = '') => `<linearGradient id="${name}" ${direction}>${stops.map(([offset,color,opacity = 1]) =>
  `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')}</linearGradient>`
const glow = (name, color, alpha) => `<radialGradient id="${name}"><stop stop-color="${color}" stop-opacity="${alpha}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`
const ellipse = ([x,y,rx,ry], name) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${name})"/>`

function frame(view, gender) {
  const [cx, cy] = view.center
  const male = gender === 'Male'
  const scaleX = view.scale * (male ? 1.075 : 1)
  const scaleY = view.scale * (male ? 1.04 : 1)
  const shear = male ? (view.id === 'rear' ? .037 : -.038) : 0
  const point = (x,y) => [
    Math.round(480 + (x - cx) * scaleX + (y - cy) * shear),
    Math.round(320 + (y - cy) * scaleY),
  ]
  return {
    point,
    path: coordinates => coordinates.replace(/(-?\d+) (-?\d+)/g, (_,x,y) => point(+x,+y).join(' ')),
    lobe: [...point(...view.lobe), Math.round(view.lobe[2]*scaleX*(male ? .87 : 1)), Math.round(view.lobe[3]*scaleY)],
  }
}

function makeEar(view, light, gender) {
  const key = `ear-${gender.toLowerCase()}-${view.id}-${light.id}`
  const {path, lobe, point} = frame(view,gender)
  const [base,shadow,lightColor,accent,cast,ridge,pocket] = light.colors
  const [baseName,shadowName,lightName,accentName,castName,ridgeName,pocketName] = light.names
  const outline = path(view.outline)
  const rim = path(view.rim)
  const litRim = view.litRim ? path(view.litRim) : rim
  const shadowEdge = path(view.shadowEdge)
  const turn = path(view.turn)
  const contact = path(view.contact)
  const lobeMark = path(view.lobeMark)
  const hasBowl = Boolean(view.upperContact)
  const narrow = view.id === 'front' || view.id === 'rear'
  const rearFacing = view.id.endsWith('rear')
  const contour = rearFacing ? 'head attachment' : 'outer rim'
  const top = point(...view.points[0])[1]
  const middle = point(...view.points[1])[1]
  const stage = (id,title,details) => ({id:key+'-'+id,title,zone:canvas,source:false,...details})
  const preparedBackdrop = `<defs>${blur('head-wash',22)}
    <mask id="head-surround">${fill(canvas,'white')}${fill(outline,'black')}</mask></defs>
    ${fill(canvas,light.background)}
    ${stroke(path(view.head),base,36,'opacity=".14" filter="url(#head-wash)"')}
    ${stroke(path(view.head),base,3.2,'opacity=".34"')}
    ${stroke(path(view.attachment),base,3.5,'opacity=".32" mask="url(#head-surround)"')}
    ${stroke(path(view.secondary),base,2.2,'opacity=".22"')}`
  const blockPaint = `<defs>${gradient('ear-base',[[0,ridge],[.34,base],[.89,shadow]],'x1="0" x2="1" y1=".2" y2=".77"')}</defs>
    ${fill(outline,'url(#ear-base)')}`
  // Keep the shadow outside the paint silhouette at every step.
  const outside = `<mask id="outside-ear">${fill(canvas,'white')}${fill(outline,'black')}</mask>`
  const castPaint = `<defs>${blur('cast-broad', narrow ? 9 : 19)}${blur('cast-close', narrow ? 3 : 6)}${outside}</defs>
    <g mask="url(#outside-ear)">
      ${stroke(shadowEdge,cast,narrow ? 26 : 51,'opacity=".69" filter="url(#cast-broad)" transform="translate(11 10)"')}
      ${stroke(shadowEdge,cast,narrow ? 11 : 19,'opacity=".58" filter="url(#cast-close)" transform="translate(4 6)"')}
    </g>`
  const formPaint = `<defs>${blur('form-edge',narrow ? 3 : 7)}
    <clipPath id="form-ear">${fill(outline,'white')}</clipPath>
    ${gradient('ear-recess',[[0,pocket,.8],[.43,shadow,.91],[1,shadow,.35]],'x1=".14" x2=".82" y1="0" y2=".85"')}
    ${gradient('ear-raised',[[0,ridge,.91],[.68,ridge,.66],[1,base,.2]],'x1="0" x2=".85" y1=".2" y2="1"')}
    </defs><g clip-path="url(#form-ear)">
      ${fill(path(view.shade),'url(#ear-recess)','filter="url(#form-edge)"')}
      ${fill(path(view.facing),'url(#ear-raised)','filter="url(#form-edge)"')}
    </g>`
  const contactPaint = `<defs>${blur('contact-soft',narrow ? 3 : 5)}
    ${gradient('seam',[[0,pocket,0],[.26,pocket,.84],[.72,accent,.78],[1,accent,0]],'x1="0" x2=".3" y1="0" y2="1"')}
    <clipPath id="contact-ear">${fill(outline,'white')}</clipPath>
    </defs><g clip-path="url(#contact-ear)">
      ${stroke(contact,pocket,narrow ? 9 : 14,'opacity=".52" filter="url(#contact-soft)"')}
      ${stroke(contact,'url(#seam)',narrow ? 3.5 : 5)}
      ${hasBowl ? stroke(path(view.upperContact),'url(#seam)',5.1) + stroke(path(view.lowerContact),pocket,7,'opacity=".58" filter="url(#contact-soft)"') : ''}
    </g>`
  const rimLight = `<defs>${blur('rim-glow',4.8)}
    ${gradient('rim-light',[[0,lightColor,0],[.17,lightColor,.96],[.57,lightColor,.72],[1,lightColor,0]],'x1="0" x2="1" y1=".2" y2=".6"')}
    <clipPath id="rim-ear">${fill(outline,'white')}</clipPath></defs>
    <g clip-path="url(#rim-ear)">
      ${stroke(litRim,'url(#rim-light)',narrow ? 12 : 27,'opacity=".68" filter="url(#rim-glow)"')}
      ${stroke(litRim,'url(#rim-light)',narrow ? 2.9 : 4.6)}
    </g>`
  const neonPaint = light.cyan ? `<defs>${blur('neon-bloom',5)}
    ${gradient('cyan-reflect',[[0,light.cyan,0],[.22,light.cyan,.92],[.57,light.cyan,.85],[1,light.cyan,0]],'x1="0" x2=".13" y1="0" y2="1"')}
    ${gradient('pink-reflect',[[0,light.pink,0],[.34,light.pink,.87],[.73,light.pink,.77],[1,light.pink,0]],'x1="0" x2=".15" y1="0" y2="1"')}
    </defs>${stroke(litRim,'url(#cyan-reflect)',narrow ? 4 : 6)}
    ${stroke(shadowEdge,'url(#pink-reflect)',narrow ? 3 : 4.6)}
    ${stroke(shadowEdge,'url(#pink-reflect)',narrow ? 11 : 18,'opacity=".49" filter="url(#neon-bloom)"')}` : ''
  const finishPaint = `${rimLight}<defs>${glow('lobe-glow',ridge,'.87')}
    ${gradient('turn-edge',[[0,accent,0],[.26,accent,.58],[.69,accent,.78],[1,accent,.1]],'x1="0" x2=".6" y1="0" y2="1"')}
    <clipPath id="lobe-edge">${fill(outline,'white')}</clipPath></defs>
    <g clip-path="url(#lobe-edge)">
      ${ellipse(lobe,'lobe-glow')}
      ${stroke(outline,'url(#turn-edge)',narrow ? 2.2 : 3.4,'opacity=".83"')}
    </g>${neonPaint}`
  const painted = [blockPaint,castPaint,formPaint,contactPaint,finishPaint]
  const half = y => `M0 0L960 0 960 ${y} Q570 ${y+19} 324 ${y-8} L0 ${y+5}Z`
  const neonActions = light.cyan ? [
    {title:'Reflect cyan on the left roll', tool:'pen', color:'cyan', size:'small', preset:'Cyan edge',
      mark:litRim, copy:'Catch cyan along the exposed left turn. Keep a little of the violet midtone between the cyan and pink.'},
    {title:'Reflect pink at the right turn', tool:'pen', color:'pink', size:'small', preset:'Pink edge',
      mark:shadowEdge, copy:'Use pink only on the right-facing edge. Lift before joining the darker shadow against the head.'},
  ] : []
  return {
    key, title: `Ear · ${gender} · ${view.title}`, intro: view.intro,
    subject:'Ear', unit:'Face', gender, view:view.title, lighting:light.title,
    background:light.background, base, shadow, light:lightColor, accent,
    colorLabels:{base:baseName,shadow:shadowName,light:lightName,accent:accentName},
    swatches:[
      {id:'cast', color:cast, label:castName},
      {id:'ridge', color:ridge, label:ridgeName},
      {id:'pocket', color:pocket, label:pocketName},
      ...(light.cyan ? [{id:'cyan', color:light.cyan, label:'Cyan edge'},{id:'pink', color:light.pink, label:'Pink edge'}] : []),
    ],
    authoredStages:true, preparedBackdrop,
    outline, lines:[rim,turn,contact,...(hasBowl ? [path(view.upperContact),path(view.lowerContact)] : [])],
    landmarks:view.points.map((location,index) => [view.labels[index],index===1 ? 784 : 174,point(...location)[1]+(index===0?-29:17),...point(...location)]),
    stages:[
      stage('mass','Block the ear shape',{
        previewPaint:blockPaint, mark:rim, partial:half(top+146), feather:24,
        tool:'soft', size:'large', color:'base', preset:baseName,
        copy:view.block, why:'A connected silhouette fixes the proportions before the smaller turns.',
        lookFor:'A clear top, an attached middle, and one rounded lobe.',
        avoid:'Splitting the silhouette into separate color patches.',
        finishedWhen:'The whole shape is filled and the silhouette still follows the guide.',
        halfway:'The upper shape is placed. Carry the base color through the lower turn and into the lobe.',
      }),
      stage('shadow','Place the cast shadow',{
        previewPaint:castPaint, mark:shadowEdge, partial:half(middle+5), feather:18,
        tool:'soft', size:'large', color:'cast', preset:castName,
        copy:`Follow outside the ${contour} with ${castName.toLowerCase()}. Keep the shadow closest to the edge and let it fade into the prepared head.`,
        why:'The ear blocks light and casts a shadow where it lifts away from the head.',
        lookFor:'A curved edge that fades outward and under the lobe.',
        avoid:'Painting an equally dark strip all the way around.',
        finishedWhen:'The ear and head separate, with a soft shadow connecting them.',
        halfway:'The top of the shadow is in place. Carry it down the turn with lighter pressure.',
      }),
      stage('form',hasBowl ? 'Turn the hollow and inner Y' : 'Turn the visible ear plane',{
        previewPaint:formPaint, mark:turn, partial:half(middle-15), feather:13,
        tool:'soft', size:'medium', color:'shadow', preset:shadowName,
        copy:view.form, why:hasBowl ? 'The raised Y catches light while the hollows fall away.' : 'A light-to-dark turn gives the visible surface a rounded form.',
        lookFor:hasBowl ? 'Two recessed bowls with a soft raised fork between them.' : 'A soft broad turn with a narrow ledge toward the light.',
        avoid:hasBowl ? 'Cutting the Y into thin lines.' : 'Breaking the visible plane into little patches.',
        finishedWhen:'The major light and shadow planes follow the ear’s turn.',
        halfway:'The upper turn is placed. Let the glaze follow the lower shape, then add the light-facing plane.',
        refine:{title:hasBowl ? 'Lift the inner Y' : 'Glaze the lighter plane',color:'ridge',tool:'soft',size:'small',
          preset:ridgeName, mark:hasBowl ? [turn,contact] : rim,
          copy:hasBowl ? 'Lay the lighter color in a broad stroke along the raised stem and a shorter stroke along its branch.' :
          'Lay a thin soft glaze beside the darker turn and feather the edges into the base.'},
      }),
      stage('contact',view.contactTitle,{
        previewPaint:contactPaint, mark:contact, partial:half(middle-18), feather:12,
        tool:'soft', size:'small', color:'pocket', preset:pocketName,
        copy:view.contactCopy, why:hasBowl ? 'Overlapping cartilage makes a deeper local shadow.' : 'The tight shadow shows where the shape turns into its attachment.',
        lookFor:'A short, darker contact that softens into the adjoining form.',
        avoid:'Running a heavy stroke along the entire edge.',
        finishedWhen:'The contact has a narrow dark edge and a soft falloff.',
        halfway:'The first part of the contact shadow is placed. Soften the rest as it turns toward the lobe.',
        ...(hasBowl ? {refine:{title:'Shade the upper cup and small lower fold',tool:'soft',size:'small',color:'pocket',
          preset:pocketName,mark:[path(view.upperContact),path(view.lowerContact)],
          copy:'Shade under the rolled edge at the top, then touch the short fold above the lobe. Keep the centers open.'}} : {}),
      }),
      stage('finish','Light the rim and round the lobe',{
        previewPaint:finishPaint, mark:litRim, halfwayPaint:rimLight,
        tool:'soft', size:'small', color:'light', preset:lightName,
        copy:light.finish, why:'The higher turn catches a narrow light. The lobe catches a wider, softer one.',
        lookFor:'A broken rim accent and a rounded lobe, with the same shadow direction.',
        avoid:'Drawing a continuous bright border around the shape.',
        finishedWhen:'The lit edge tapers away and the lobe turns smoothly into the shadow.',
        halfway:'The rim has its first light. Taper the dark turn and soften the lobe.',
        refine:{title:'Taper the far edge',tool:'pen',size:'small',color:'accent',preset:accentName,
          mark:shadowEdge,copy:'Weight the edge briefly where it turns away. Lift before it meets the lobe.'},
        extraActions:[
          {title:'Round the lobe with a soft glaze',tool:'soft',size:'medium',color:'ridge',preset:ridgeName,
            mark:lobeMark,copy:'Sweep the lighter midtone over the rounded pad and fade it into the lower edge.'},
          ...neonActions,
        ],
      }),
    ],
    painted,
  }
}

const models = ['Female', 'Male']
const variants = models.flatMap(gender => views.flatMap(view => lights
  .filter(light => gender !== 'Female' || view.id !== 'side' || light.id !== 'daylight')
  .map(light => makeEar(view,light,gender))))
const checkpoints = models.map(gender => {
  const target = variants.find(item => item.key === `ear-${gender.toLowerCase()}-quarter-rear-daylight`)
  const key = `ear-${gender.toLowerCase()}-checkpoint`
  return {...target,key,reference:target.key,checkpoint:true,title:`Ear checkpoint · ${gender}`,
    intro:'Paint the same three-quarter rear ear through five passes. Keep the back plane broad and check how the narrow attachment holds it against the head.',
    stages:target.stages.map(step => ({...step,id:step.id.replace(target.key,key)}))}
})
export const earStudies = [...variants,...checkpoints]
