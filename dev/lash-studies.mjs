// Source coordinates belong to the approved isolated lid sheet, except for
// the recessed three-quarter and side lids measured on the bridge study.
const poses = [
  {
    id: 'front', title: 'Front', sheet: 'isolated', female: [1.17, 1.15, -126, 114], male: [1.22, 1.25, -154, 100],
    intro: 'The closed lid makes a shallow dip, with longer lashes through the middle.',
    fold: 'M305 169 C342 143 400 179 486 183 C567 186 649 163 703 139',
    strip: 'M336 174 C408 192 463 201 527 198 Q627 190 705 153',
    roots: 'M315 190 C360 193 404 220 487 219 C600 224 696 170 775 112 C719 173 672 204 616 226 C532 255 461 250 391 227 C363 217 329 205 315 190Z',
    sweep: 'M330 199 C378 215 431 232 499 231 C598 231 678 198 750 136',
    outer: 'M290 125 C330 60 430 32 513 32 Q606 29 705 54',
    envelope: 'M254 201 C300 197 312 174 341 180 C408 202 444 210 495 211 C595 216 696 161 779 100 C792 115 748 178 713 208 C692 222 681 245 640 266 C602 297 545 318 469 315 C376 309 303 272 257 249Z',
    plane: [501, 145, 264, 124, -8], turn: [653, 202, 158, 98, -29], shine: [479, 166, 141, 58, 0],
    rootHalf: 'M301 182 C363 185 420 211 487 215 Q525 217 553 212 Q515 239 481 258 L308 249Z',
    groupHalf: 'M250 201 Q297 201 328 187 L367 206 Q342 229 284 227Z M257 242 Q318 237 362 208 L398 222 Q365 261 279 264Z M331 272 Q382 261 409 223 L460 231 Q431 282 359 289Z',
    group: ['M351 202 Q308 221 270 208', 'M386 215 C361 242 322 254 279 250', 'M429 224 C408 252 382 280 345 280', 'M513 235 C510 262 489 291 462 301'],
    turnMarks: ['M546 232 C551 259 567 280 584 282', 'M584 222 Q605 266 647 259', 'M626 208 Q656 240 693 222', 'M670 186 Q704 199 743 178'],
    fine: ['M406 223 Q385 251 324 264', 'M477 234 Q459 271 420 290', 'M533 233 Q546 266 525 291'],
    points: [[344,204],[500,234],[680,181]], foldAnchor: [501,183],
  },
  {
    id: 'quarter', title: '¾ front', sheet: 'bridge', female: [1.15, 1.17, -38, -151], male: [1.2, 1.26, -66, -186],
    intro: 'The inner lid sits behind the bridge. The visible root line lengthens toward the outer corner.',
    fold: 'M352 454 C370 418 411 436 465 438 C541 436 602 423 655 407',
    strip: 'M366 456 C410 445 442 453 499 449 C560 443 606 431 662 410',
    roots: 'M352 471 C373 455 407 469 453 472 C546 479 638 448 709 400 C674 433 637 469 587 484 C529 503 459 502 408 488 Q372 477 352 471Z',
    sweep: 'M362 474 C412 482 446 487 491 487 C568 483 636 454 688 415',
    context: {
      bridge: 'M138 238 C120 278 99 316 102 344 C113 381 161 412 173 448 C173 480 151 522 127 564',
      brow: 'M222 357 C270 290 385 255 477 250 C564 243 660 257 734 296 C649 269 561 266 487 278 C383 297 303 333 222 357Z',
      hairs: 'M241 347 C277 313 325 286 378 272 M255 349 C301 314 359 289 428 271 M279 330 C339 295 417 272 492 267',
      sink: [242, 404, 153, 117, -26],
    },
    envelope: 'M302 476 C338 469 349 449 379 451 C426 466 477 466 522 462 C604 453 667 420 710 391 Q726 403 716 420 C687 451 654 487 617 507 C569 542 513 555 465 556 C392 548 328 524 306 501Z',
    plane: [513, 408, 234, 95, -11], turn: [609, 466, 154, 87, -17], shine: [499, 432, 141, 43, -11],
    rootHalf: 'M338 447 C394 447 459 462 523 465 Q547 465 565 457 Q536 497 508 508 L337 502Z',
    groupHalf: 'M300 468 C329 472 359 452 378 460 L409 474 Q366 493 314 487Z M313 504 C357 500 386 479 396 475 L445 487 C412 514 374 523 325 520Z M358 533 Q415 523 440 490 L481 489 Q467 527 394 547Z',
    group: ['M373 470 Q351 487 325 479', 'M407 483 Q376 511 328 508', 'M451 490 C427 518 398 535 365 535', 'M505 491 Q499 522 468 541'],
    turnMarks: ['M521 488 Q530 521 559 526', 'M555 482 Q578 512 608 508', 'M598 465 Q630 493 657 472', 'M634 450 Q674 468 704 438'],
    fine: ['M433 486 Q410 518 392 522', 'M481 493 Q459 525 445 530', 'M511 488 Q523 512 511 530'],
    points: [[375,479],[496,487],[659,439]], foldAnchor: [490,437],
  },
  {
    id: 'side', title: 'Side', sheet: 'bridge', female: [1.27, 1.15, -1080, -140], male: [1.32, 1.24, -1145, -171],
    intro: 'Keep the short lid tucked behind the bridge. The lashes overlap into one narrow fan.',
    fold: 'M1165 430 C1190 443 1243 440 1296 432',
    strip: 'M1170 442 C1202 454 1241 449 1280 440',
    roots: 'M1167 464 C1190 480 1254 465 1331 429 C1290 459 1258 480 1218 491 C1198 496 1177 492 1166 480Z',
    sweep: 'M1172 473 C1197 486 1254 470 1316 439',
    context: {
      bridge: 'M1074 230 C1052 270 1030 308 1030 337 C1035 361 1072 380 1071 416 C1070 451 1045 492 1017 544',
      brow: 'M1027 340 C1022 287 1061 254 1127 247 C1236 228 1333 274 1401 325 C1328 289 1221 268 1150 277 C1090 288 1050 311 1027 340Z',
      hairs: 'M1032 329 C1030 298 1057 273 1101 259 M1043 334 C1052 305 1087 275 1139 263 M1063 319 C1104 282 1166 266 1227 273',
      sink: [1150, 408, 107, 110, -17],
    },
    envelope: 'M1098 486 Q1139 482 1166 457 C1204 469 1272 448 1328 419 Q1348 433 1326 452 C1297 488 1264 519 1218 542 C1161 565 1114 550 1088 530Z',
    plane: [1243, 412, 115, 90, -21], turn: [1282, 475, 106, 71, -24], shine: [1216, 427, 70, 47, -5],
    rootHalf: 'M1157 454 C1189 462 1206 464 1248 463 Q1270 459 1284 451 Q1264 485 1228 504 L1152 505Z',
    groupHalf: 'M1107 487 Q1140 492 1172 462 L1201 473 Q1179 503 1111 505Z M1098 525 Q1140 518 1184 481 L1211 485 Q1196 523 1125 538Z M1130 548 Q1158 532 1196 490 L1230 490 Q1218 526 1164 553Z',
    group: ['M1174 477 Q1148 499 1118 491', 'M1192 482 Q1151 517 1117 513', 'M1211 490 C1174 524 1147 535 1115 529'],
    turnMarks: ['M1221 484 Q1205 518 1180 542', 'M1238 480 Q1229 509 1209 531', 'M1257 472 Q1262 492 1278 493'],
    fine: ['M1199 487 Q1182 515 1146 522', 'M1227 485 Q1219 516 1200 532'],
    points: [[1177,479],[1221,481],[1287,453]], foldAnchor: [1224,438],
  },
  {
    id: 'above', title: 'Above', sheet: 'isolated', female: [1.16, 1.1, -104, -875], male: [1.23, 1.19, -141, -979],
    intro: 'From above, the upper plane is broad and the central lashes hang deepest.',
    fold: 'M297 993 C386 1072 462 1081 517 1075 C613 1072 693 1032 743 989',
    strip: 'M322 1020 C397 1079 459 1086 517 1086 C608 1084 676 1049 721 1014',
    roots: 'M295 996 C366 1060 439 1091 506 1095 C607 1104 692 1050 757 989 C704 1075 640 1126 512 1129 C418 1128 343 1074 295 996Z',
    sweep: 'M310 1016 C379 1084 450 1106 511 1107 C612 1108 686 1064 739 1010',
    envelope: 'M256 1043 C281 1027 288 1005 286 983 C343 1015 385 1081 497 1083 C596 1096 679 1043 759 978 Q789 995 785 1051 C753 1083 740 1145 699 1172 C637 1216 580 1219 507 1225 C425 1214 341 1175 288 1136 C270 1110 259 1088 256 1043Z',
    plane: [520, 1029, 282, 119, 0], turn: [531, 1130, 255, 91, 1], shine: [506, 1025, 160, 58, 0],
    rootHalf: 'M278 980 C353 1018 413 1082 485 1089 Q537 1099 575 1094 Q536 1132 480 1140 L281 1074Z',
    groupHalf: 'M261 1045 Q300 1056 333 1030 L370 1056 Q329 1074 272 1068Z M270 1085 Q326 1092 371 1064 L414 1087 Q374 1115 293 1111Z M305 1136 Q367 1131 410 1084 L460 1103 Q416 1155 332 1157Z M366 1176 Q413 1163 461 1108 L493 1110 Q472 1185 386 1195Z',
    group: ['M343 1042 Q310 1062 275 1051', 'M384 1073 C362 1097 319 1106 278 1094', 'M424 1093 C410 1120 360 1147 309 1140', 'M493 1110 C495 1158 481 1192 458 1209'],
    turnMarks: ['M540 1112 C542 1158 555 1191 573 1210', 'M580 1107 C586 1151 618 1181 652 1184', 'M632 1087 Q658 1151 712 1149', 'M687 1055 Q730 1090 761 1058'],
    fine: ['M455 1106 Q441 1144 400 1165', 'M517 1116 Q511 1172 519 1205', 'M559 1109 Q571 1155 598 1185'],
    points: [[366,1067],[515,1112],[702,1049]], foldAnchor: [515,1075],
  },
  {
    id: 'below', title: 'Below', sheet: 'isolated', female: [1.16, 1.14, -110, -1270], male: [1.22, 1.24, -137, -1410],
    intro: 'Seen from underneath, the root line is an arch and the lash tips curl up over it.',
    fold: 'M283 1442 C356 1371 450 1345 520 1347 C614 1345 696 1389 746 1432',
    strip: 'M282 1432 C356 1370 452 1339 520 1340 C620 1339 688 1377 740 1426',
    roots: 'M247 1471 C342 1377 440 1327 518 1325 C609 1326 694 1372 764 1459 C687 1409 608 1366 520 1363 C437 1360 342 1401 247 1471Z',
    sweep: 'M282 1445 C370 1374 453 1347 519 1345 C613 1343 696 1394 741 1439',
    envelope: 'M238 1463 C227 1423 242 1371 283 1340 C325 1301 375 1271 430 1264 C483 1229 530 1228 566 1246 C616 1258 651 1291 686 1314 C717 1344 753 1356 763 1395 C781 1417 783 1446 775 1470 C676 1428 616 1381 517 1374 C427 1376 339 1424 238 1463Z',
    plane: [521, 1405, 275, 100, 0], turn: [522, 1363, 243, 90, 0], shine: [520, 1381, 148, 54, 0],
    rootHalf: 'M233 1454 C299 1379 409 1324 485 1318 Q532 1316 571 1324 Q532 1358 477 1372 L234 1482Z',
    groupHalf: 'M235 1427 Q277 1372 329 1378 L379 1388 Q331 1424 244 1449Z M251 1370 C282 1333 324 1329 368 1353 L410 1374 C357 1394 311 1374 251 1391Z M299 1309 Q343 1274 393 1300 C428 1310 443 1325 459 1343 L409 1366 Q367 1318 308 1328Z M401 1269 C437 1243 492 1247 523 1289 L540 1335 L486 1350 C472 1314 442 1281 401 1269Z',
    group: ['M347 1400 Q282 1382 247 1438', 'M401 1368 C351 1326 306 1333 267 1375', 'M461 1345 C429 1295 365 1282 308 1315', 'M532 1344 C561 1296 528 1252 490 1246'],
    turnMarks: ['M563 1348 Q623 1297 580 1258', 'M607 1360 Q667 1320 637 1285', 'M646 1379 Q709 1342 680 1300', 'M693 1404 Q762 1386 747 1347'],
    fine: ['M431 1356 Q404 1324 357 1320', 'M492 1344 Q482 1299 450 1285', 'M581 1351 Q622 1317 613 1287'],
    points: [[365,1376],[519,1345],[702,1410]], foldAnchor: [518,1347],
  },
]

const lights = [
  {id: 'daylight', title: 'Daylight', background: '#fee7d8', skin: ['#efaf9a', '#ffe2c9', '#cb91a6'],
    fold: '#ca7d70', root: '#663632', fine: '#985c55', context: '#bf8779', glow: '#edb4a1',
    rootsLabel: 'Deep chestnut', fineLabel: 'Soft lash brown', planeLabel: 'Lid peach', turnLabel: 'Violet rose',
    planeCopy: 'Lay peach through the raised lid plane. Soften it into violet rose where the closed lid turns away from the light.'},
  {id: 'side-light', title: 'Side light', background: '#c58d78', skin: ['#e4a17e', '#ffce9b', '#a76073'],
    fold: '#ac6a61', root: '#5b302a', fine: '#92544d', context: '#a87069', glow: '#d19a77',
    rootsLabel: 'Deep umber', fineLabel: 'Copper brown', planeLabel: 'Warm peach', turnLabel: 'Rose shadow',
    planeCopy: 'Glaze warm peach on the near lid. Let the far side fall away into a softer rose shadow.',
    gold: '#ffc290', goldLabel: 'Amber edge'},
  {id: 'rim-light', title: 'Rim light', background: '#573348', skin: ['#87475d', '#e89066', '#5c2c49'],
    fold: '#a86260', root: '#40232d', fine: '#814c60', context: '#9d6676', glow: '#865267',
    rootsLabel: 'Deep plum', fineLabel: 'Muted plum', planeLabel: 'Wine rose', turnLabel: 'Aubergine shadow',
    planeCopy: 'Lay wine rose in the lid and let it sink into aubergine at the turn. Leave a narrow warm edge where the rim light touches it.',
    gold: '#f5ab72', goldLabel: 'Peach rim'},
  {id: 'neon', title: 'Neon', background: '#24204a', skin: ['#785080', '#518ac2', '#713764'],
    fold: '#8b5a9b', root: '#291936', fine: '#695178', context: '#72609e', glow: '#5b477c',
    rootsLabel: 'Black violet', fineLabel: 'Soft violet', planeLabel: 'Violet lid', turnLabel: 'Orchid shadow',
    planeCopy: 'Lay violet through the lid, with cooler blue at screen left and a softer orchid turn at the right.',
    cyan: '#67d2e8', pink: '#ec75b9'},
]

// Shorter, more widely spaced tufts for the Male model. Each entry pairs a
// tapered silhouette with its stroke direction in the approved view.
const maleLashes = [
  {
    group: [
      ['M341 199 Q325 213 301 213 Q329 220 355 207Z', 'M348 204 Q326 215 304 213'],
      ['M383 215 C370 231 350 242 327 244 C356 248 379 236 397 222Z', 'M387 220 Q366 241 330 244'],
      ['M439 230 C433 246 419 259 404 264 C423 266 442 252 450 233Z', 'M445 233 Q435 253 407 263'],
    ],
    turn: [
      ['M509 237 Q504 256 496 269 Q516 261 519 236Z', 'M514 238 Q511 258 499 268'],
      ['M576 222 Q581 239 602 241 Q591 244 566 229Z', 'M574 225 Q585 239 600 241'],
      ['M645 201 Q665 214 688 202 Q677 217 635 209Z', 'M643 205 Q664 214 685 204'],
    ],
    fine: [['M474 236 Q470 251 458 257 Q473 252 478 236Z', 'M476 238 Q471 250 459 257']],
  },
  {
    group: [
      ['M369 470 Q349 484 335 482 Q353 490 382 474Z', 'M375 472 Q354 484 338 482'],
      ['M413 483 Q394 505 371 507 Q396 513 426 486Z', 'M419 485 Q399 502 373 507'],
      ['M461 491 Q453 513 433 519 Q456 520 473 491Z', 'M467 493 Q458 511 436 518'],
    ],
    turn: [
      ['M515 490 Q517 512 535 516 Q517 519 504 492Z', 'M511 491 Q518 509 533 516'],
      ['M571 476 Q584 495 607 492 Q588 503 560 481Z', 'M568 479 Q584 493 605 492'],
      ['M628 451 Q646 463 667 453 Q654 468 618 457Z', 'M625 454 Q645 463 665 454'],
    ],
    fine: [['M486 492 Q482 509 472 515 Q485 513 490 491Z', 'M488 493 Q483 509 473 515']],
  },
  {
    group: [
      ['M1173 475 Q1158 489 1141 489 Q1160 495 1183 478Z', 'M1178 477 Q1161 488 1143 489'],
      ['M1190 484 Q1176 504 1154 509 Q1178 512 1200 486Z', 'M1195 485 Q1178 504 1157 508'],
    ],
    turn: [
      ['M1211 486 Q1200 509 1187 520 Q1209 514 1221 483Z', 'M1217 486 Q1207 508 1190 519'],
      ['M1233 482 Q1231 500 1222 511 Q1239 503 1242 478Z', 'M1238 481 Q1234 500 1224 510'],
    ],
    fine: [['M1248 477 Q1249 490 1258 494 Q1250 492 1243 480Z', 'M1246 479 Q1249 489 1256 494']],
  },
  {
    group: [
      ['M344 1053 Q322 1069 299 1063 Q317 1077 358 1061Z', 'M352 1058 Q327 1069 303 1064'],
      ['M390 1082 Q377 1106 344 1113 Q375 1118 405 1090Z', 'M399 1088 Q380 1107 348 1113'],
      ['M448 1108 Q439 1137 412 1147 Q441 1148 459 1113Z', 'M454 1111 Q445 1137 415 1146'],
    ],
    turn: [
      ['M509 1120 Q503 1157 489 1173 Q512 1160 521 1119Z', 'M516 1122 Q510 1154 492 1171'],
      ['M575 1114 Q576 1146 604 1161 Q576 1157 562 1118Z', 'M571 1116 Q580 1146 601 1159'],
      ['M632 1092 Q643 1121 670 1126 Q646 1131 619 1099Z', 'M628 1097 Q644 1122 668 1126'],
      ['M688 1058 Q709 1075 733 1065 Q715 1083 678 1065Z', 'M686 1063 Q707 1075 731 1066'],
    ],
    fine: [['M543 1120 Q546 1150 554 1163 Q543 1154 538 1121Z', 'M541 1122 Q546 1148 553 1162']],
  },
  {
    group: [
      ['M331 1402 Q310 1390 284 1401 Q307 1382 342 1393Z', 'M337 1398 Q317 1390 287 1400'],
      ['M392 1366 Q371 1346 345 1350 Q361 1335 405 1358Z', 'M400 1362 Q379 1345 348 1350'],
      ['M453 1340 Q445 1317 417 1310 Q447 1305 465 1338Z', 'M461 1338 Q448 1317 420 1311'],
    ],
    turn: [
      ['M513 1331 Q523 1303 505 1285 Q533 1294 524 1332Z', 'M519 1331 Q526 1308 507 1287'],
      ['M570 1337 Q588 1313 580 1296 Q603 1316 582 1340Z', 'M576 1337 Q591 1315 582 1298'],
      ['M636 1361 Q660 1347 661 1328 Q673 1350 647 1368Z', 'M643 1364 Q663 1351 662 1330'],
      ['M693 1394 Q719 1393 729 1378 Q730 1401 705 1401Z', 'M700 1397 Q722 1393 728 1381'],
    ],
    fine: [['M487 1333 Q486 1318 478 1309 Q490 1318 491 1334Z', 'M489 1333 Q486 1318 480 1310']],
  },
]

const full = 'M0 0 H960 V640 H0Z'

export function lashFrame(gender, row) {
  const pose = poses[row]
  const transform = pose[gender.toLowerCase()]
  const [sx, sy, dx, dy] = transform
  const point = (x, y) => [Math.round(x * sx + dx), Math.round(y * sy + dy)]
  const path = d => d.replace(/(\d+) (\d+)/g, (_,x,y) => point(Number(x), Number(y)).join(' '))
  return {pose, transform, point, path}
}

const softGlow = (id, color, opacity) =>
  `<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`

function oval(id, [x,y,rx,ry,angle], frame, opacity = 1) {
  const [cx,cy] = frame.point(x,y)
  const [sx,sy] = frame.transform
  return `<ellipse cx="${cx}" cy="${cy}" rx="${(rx*sx).toFixed(1)}" ry="${(ry*sy).toFixed(1)}" transform="rotate(${angle} ${cx} ${cy})" fill="url(#${id})" opacity="${opacity}"/>`
}

function prepareContext(frame, light) {
  const {pose,path} = frame
  const {context} = pose
  const {background,glow} = light
  const backgroundArt = `<rect width="960" height="640" fill="${background}"/>
    <defs>${softGlow('prepared-lid', glow, '.15')}${softGlow('bridge-sink', glow, '.18')}</defs>
    ${oval('prepared-lid', pose.plane, frame)}`
  if (!context) {
    const outer = pose.outer ? `<path d="${path(pose.outer)}" fill="none" stroke="${light.context}"
      stroke-width="3.5" opacity=".45" stroke-linecap="round"/>` : ''
    return backgroundArt + outer
  }
  return backgroundArt + `
    ${oval('bridge-sink', context.sink, frame)}
    <path d="${path(context.bridge)}" fill="none" stroke="${light.context}" stroke-width="3.2" opacity=".27" stroke-linecap="round"/>
    <path d="${path(context.brow)}" fill="${light.context}" opacity=".16"/>
    <path d="${path(context.hairs)}" fill="none" stroke="${light.context}" stroke-width="1.7" opacity=".38" stroke-linecap="round"/>`
}

function paintMaleLashes(frame, light, art) {
  const {path, pose} = frame
  const lashShade = pose.id === 'below' ? ['1', '0'] : ['0', '1']
  const groups = [...art.group, ...art.turn]
  const paint = (shapes, color) => shapes.map(([shape]) => `<path d="${path(shape)}" fill="${color}"/>`).join('')
  const edge = (shapes, color) => shapes.map(([,mark]) =>
    `<path d="${path(mark)}" stroke="${color}" stroke-width="2.2" opacity=".64" fill="none" stroke-linecap="round"/>`).join('')
  const lit = light.cyan ? edge(art.group, light.cyan) + edge(art.turn.slice(1), light.pink)
    : light.gold ? edge(art.group, light.gold) : ''
  return `<defs><linearGradient id="short-lash-shade" x1="0" x2="0" y1="${lashShade[0]}" y2="${lashShade[1]}">
    <stop stop-color="${light.root}"/><stop offset=".62" stop-color="${light.root}"/>
    <stop offset="1" stop-color="${light.fine}"/>
  </linearGradient></defs>
    ${paint(groups, 'url(#short-lash-shade)')}${paint(art.fine, light.fine)}
    <path d="${path(pose.roots)}" fill="${light.root}"/>${lit}`
}

function makeLashes(gender, row, light) {
  const frame = lashFrame(gender, row)
  const {pose, path, point} = frame
  const maleArt = gender === 'Male' ? maleLashes[row] : undefined
  const groups = (maleArt ? maleArt.group.map(([,mark]) => mark) : pose.group).map(path)
  const outer = (maleArt ? maleArt.turn.map(([,mark]) => mark) : pose.turnMarks).map(path)
  const fine = (maleArt ? maleArt.fine.map(([,mark]) => mark) : pose.fine).map(path)
  const key = `lashes-${gender.toLowerCase()}-${pose.id}-${light.id}`
  const [base, shine, shadow] = light.skin
  const [[innerX,innerY],[centerX,centerY],[outerX,outerY]] = pose.points
  const [cx,cy] = point(...pose.plane)
  const [,shadeY] = point(...pose.turn)
  const crease = path(pose.fold)
  const roots = path(pose.sweep)
  const lidPaint = `<defs>
    ${softGlow('lid-base', base, '.8')}${softGlow('lid-turn', shadow, '.83')}${softGlow('lid-shine', shine, '.76')}
  </defs>
  ${oval('lid-base', pose.plane, frame)}
  ${oval('lid-turn', pose.turn, frame)}
  ${oval('lid-shine', pose.shine, frame)}`
  const foldPaint = `<defs>
    <linearGradient id="fold-pressure"><stop stop-color="${light.fold}" stop-opacity="0"/>
      <stop offset=".19" stop-color="${light.fold}"/><stop offset=".69" stop-color="${light.fold}"/>
      <stop offset="1" stop-color="${light.fold}" stop-opacity="0"/></linearGradient>
    <filter id="lid-glaze" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>
  <path d="${path(pose.strip)}" fill="none" stroke="${shine}" stroke-width="14" stroke-linecap="round" opacity=".63" filter="url(#lid-glaze)"/>
  <path d="${crease}" fill="none" stroke="url(#fold-pressure)" stroke-width="7" stroke-linecap="round"/>`
  const shadowStart = Math.max(27, shadeY - 154)
  const shadowEnd = Math.min(613, shadeY + 153)
  const foldHalf = `M0 ${Math.max(6,cy - 156)} H${cx+34} Q${cx+7} ${cy} ${cx+22} ${Math.min(610,cy+174)} H0Z`
  const reflectionActions = light.cyan ? [
    {title: 'Catch cyan on the left tips', tool: 'pen', size: 'small', color: 'cyan', preset: 'Cyan lash edges',
      mark: groups.slice(0,2), copy: 'Touch cyan to the lit sides of the left groups. Keep violet at the roots and lift before the points become thick.'},
    {title: 'Catch pink on the right tips', tool: 'pen', size: 'small', color: 'pink', preset: 'Pink lash edges',
      mark: outer.slice(-2), copy: 'Touch pink to the right groups and leave dark violet between the two lights.'},
  ] : light.gold ? [
    {title: 'Touch the light-facing edge', tool: 'pen', size: 'small', color: 'gold', preset: light.goldLabel,
      mark: groups.slice(0,2), copy: 'Trace a small light touch along the exposed tips. Keep the root mass deeper and leave gaps between the points.'},
  ] : []
  const stage = (id,title,details) => ({id:key+'-'+id,title,...details})
  return {
    key, subject: 'Lashes', unit: 'Face', gender, view: pose.title, lighting: light.title,
    title: `Closed eyelid and lashes · ${gender} · ${pose.title}`,
    intro: pose.intro + ' Turn the lid first, join the roots, then taper groups and finer hairs.',
    authoredStages: true, preparedBackdrop: prepareContext(frame, light), background: light.background,
    base, shadow: light.fold, light: shine, accent: light.root,
    colorLabels: {base: light.planeLabel, shadow: 'Fold shadow', light: 'Lid light', accent: light.rootsLabel},
    swatches: [
      {id: 'turn', color: shadow, label: light.turnLabel},
      {id: 'fine', color: light.fine, label: light.fineLabel},
      ...(light.gold ? [{id: 'gold', color: light.gold, label: light.goldLabel}] : []),
      ...(light.cyan ? [{id: 'cyan', color: light.cyan, label: 'Cyan lash light'}, {id: 'pink', color: light.pink, label: 'Pink lash light'}] : []),
    ],
    outline: roots, lines: [crease, path(pose.roots)],
    landmarks: [
      ['Inner roots', 168, 483, ...point(innerX,innerY)],
      ['Closed lid fold', 771, Math.min(478,cy-38), ...point(...pose.foldAnchor)],
      ['Middle group', 412, Math.min(584,point(centerX,centerY)[1]+133), ...point(centerX,centerY)],
      ['Outer turn', 853, 442, ...point(outerX,outerY)],
      ...(pose.context ? [['Prepared bridge', 121, 185, ...point(pose.id === 'side' ? 1045 : 134, 379)]] : []),
    ],
    stages: [
      stage('plane', 'Turn the closed lid', {
        zone: full, source: false, previewPaint: lidPaint, mark: path(pose.strip),
        partial: `M${cx} ${shadowStart} Q818 ${shadowStart-16} 890 ${shadeY} Q861 ${shadowEnd} ${cx+31} ${shadowEnd}Z`,
        feather: 29, tool: 'soft', size: 'large', color: 'base', preset: light.planeLabel,
        copy: light.planeCopy, why: 'A soft change in value shows where the closed lid turns.',
        lookFor: 'A continuous lid plane and a cooler, quieter outer turn.',
        avoid: 'A hard spot of shadow. Soften the edge toward the light.',
        halfway: 'The outer turn is placed. Soften it into the wider lid plane.',
        refine: {title: 'Soften the shaded turn', color: 'turn', tool: 'soft', size: 'medium', preset: light.turnLabel,
          mark: roots, copy: 'Feather the darker turn along the lid, leaving its outer edge soft.'},
      }),
      stage('fold', 'Shape the fold and the lit strip', {
        zone: full, source: false, previewPaint: foldPaint, mark: crease, partial: foldHalf,
        feather: 14, tool: 'soft', size: 'small', color: 'shadow', preset: 'Thin crease glaze',
        copy: 'Glaze the narrow fold. Follow its curve and ease pressure where it disappears into the skin.',
        why: 'The crease marks where the lid turns into shadow.',
        lookFor: 'A narrow crease with a strip of light between it and the roots.',
        avoid: 'Joining the fold and roots into one line.',
        halfway: 'The first half of the fold is placed. Continue around the turn and lift into the skin.',
        refine: {title: 'Lighten the strip above the roots', color: 'light', tool: 'soft', size: 'small',
          mark: path(pose.strip), preset: 'Soft lid light', copy: 'Glaze the lit strip without covering the crease.'},
      }),
      stage('roots', 'Connect the lash roots', {
        zone: path(pose.roots), mark: roots, fill: true, feather: 1.7, partial: path(pose.rootHalf),
        tool: 'pen', size: 'small', color: 'accent', preset: 'Connected lash roots',
        copy: 'Join the roots with a small pen. Use a fuller stroke through the middle and lift as the root line turns into the corner.',
        why: 'One connected line holds the separate lash groups against the lid.',
        lookFor: 'A weighted middle and fine corners, with the strip of skin above it still visible.',
        avoid: 'A flat band of equal thickness.',
        halfway: 'The first part of the root line is connected. Follow the curve and taper into the far end.',
      }),
      stage('flicks', 'Taper the groups and fine lashes', {
        zone: full, partial: maleArt ? maleArt.group.map(([shape]) => path(shape)).join(' ') : path(pose.groupHalf),
        feather: 3, mark: groups,
        tool: 'pen', size: 'small', color: 'accent', preset: 'Tapered lash groups',
        copy: maleArt
          ? 'Pull a few compact groups away from the line. Press at the roots and lift early to keep each point short.'
          : 'Pull the larger groups away from the line. Press lightly at the root, then lift while moving to make a point.',
        why: 'The groups follow the angle of the lid, and the smaller hairs soften the edge.',
        lookFor: 'Groups that change direction, fine points, and skin gaps between tips.',
        avoid: 'A row of identical strokes. Vary the length and lift before the ends go blunt.',
        halfway: 'Several broad groups are in place. Turn the remaining groups and add a few finer hairs between them.',
        refine: {title: 'Turn the outer groups', tool: 'pen', size: 'small', color: 'accent', preset: 'Outer lash flicks',
          mark: outer, copy: 'Change the angle as the lashes cross the curve of the lid. Keep the outer tips shorter and leave wedges of skin between the groups.'},
        extraActions: [
          {title: 'Add finer individual lashes', tool: 'pen', size: 'small', color: 'fine', preset: 'Fine single lashes',
            mark: fine, copy: 'Use a lighter touch for the finer individual hairs. Stop each tip before it bridges the skin gap.'},
          ...reflectionActions,
        ],
      }),
    ],
    // The same underpainting and crease are used to composite the supplied lash art.
    paintLayers: [lidPaint, foldPaint],
    ...(maleArt ? {lashPaint: paintMaleLashes(frame, light, maleArt)} : {}),
  }
}

const variants = ['Female', 'Male'].flatMap(gender => poses.flatMap((pose,row) =>
  lights.filter(light => gender !== 'Female' || pose.id !== 'front' || light.id !== 'daylight')
    .map(light => makeLashes(gender,row,light))))

const checkpoints = ['Female', 'Male'].map(gender => {
  const source = variants.find(item => item.key === `lashes-${gender.toLowerCase()}-quarter-daylight`)
  const key = `lashes-${gender.toLowerCase()}-checkpoint`
  return {...source, key, reference: source.key, checkpoint: true, title: `Lashes checkpoint · ${gender}`,
    intro: 'Paint one closed three-quarter lid through the fold, roots, groups and finer hairs. Carry the same painting through each step.',
    stages: source.stages.map(item => ({...item, id: item.id.replace(source.key,key)})),
  }
})
export const lashStudies = [...variants, ...checkpoints]
