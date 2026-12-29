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
  brow: [0, 0, 19], lashes: [384, 0, 19], cheek: [768, 0, 19], forehead: [1152, 0, 19],
  chin: [0, 348, 47], 'ear-rim': [384, 348, 47], 'chestnut-lock': [768, 346, 33],
  'paired-locks': [1152, 348, 47], 'short-hair': [0, 660, 1], 'wavy-hair': [384, 660, 1],
  'combined-face': [768, 700, 36], 'full-head': [1152, 660, 1],
}

function stage(id, title, shape, action, feedback) {
  const {zone, mark, partial, feather} = shape
  const {copy, tool = 'soft', size = 'medium', color, refine} = action
  const {why, lookFor, avoid, finishedWhen, halfway, repair} = feedback
  return {id, title, zone, mark, partial, feather, copy, tool, size, color, refine,
    why, lookFor, avoid, finishedWhen, halfway, repair}
}

function study(unit, key, title, intro, art, stages, checkpoint = false) {
  const [left, top, padding] = crops[key]
  const x = value => Math.round(144 + (+value - left) * 1.75)
  const y = value => Math.round(padding + (+value - top) * 1.75)
  const path = source => source?.replace(/(-?\d+) (-?\d+)/g, (_, sx, sy) => `${x(sx)} ${y(sy)}`)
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

export const portrait = [
  study('Face', 'brow', 'Brow', 'Build a single chestnut sweep with a lifted head and a fine, tapered tail.', {
    subject: 'Brow', colorLabels: {...skin.colorLabels, accent: 'Chestnut'}, accent: '#763d37',
    outline: 'M28 212 C42 132 130 94 209 98 C281 93 335 124 375 160 C313 127 266 118 218 125 C124 137 58 170 28 212Z',
    lines: ['M32 205 C47 150 141 110 219 111 Q308 108 370 156', 'M50 182 C77 144 134 120 171 113'],
    landmarks: [['Brow head', 15, 243, 44, 184], ['Arch', 210, 75, 220, 101], ['Tail', 366, 198, 368, 154]],
  }, [
    stage('mass', 'Block the chestnut sweep', {
      zone: 'M54 181 C89 127 169 99 227 99 C283 97 334 123 374 158 C326 132 275 119 219 125 C149 132 95 156 54 181Z',
      mark: 'M66 168 C138 116 258 87 350 143', partial: 'M48 93 L222 93 L222 186 L48 186Z',
    }, {copy: 'Sweep chestnut from the broad inner third through the arch. Ease pressure after the crest and finish the narrow tail.', color: 'accent'}, {
      why: 'A connected mass establishes the brow shape before individual marks break its edge.',
      lookFor: 'The sweep thickens before the arch and narrows continuously past it.',
      avoid: 'A uniform band. Pull the tail out of the arch with progressively less pressure.',
      halfway: 'The inner sweep is placed. Carry the chestnut over the crest into the tail.',
    }),
    stage('head', 'Lift the inner hairs', {
      zone: 'M27 212 C24 174 53 140 91 126 L115 123 C83 141 54 169 40 204Z',
      mark: 'M33 202 Q35 175 55 156 M44 195 Q57 156 92 135', feather: 3,
    }, {copy: 'Use a small pen in chestnut. Start at the low inner edge and flick up, aiming each new root more toward the arch.', tool: 'pen', size: 'small', color: 'accent'}, {
      why: 'The direction changes as upright inner hairs merge into the sideways sweep.',
      lookFor: 'Pale gaps remain between the upright tips and close near the arch.',
      avoid: 'Parallel strokes of equal length. Start the next flick a little farther toward the arch.',
      halfway: 'The first upright hairs are visible. Aim the remaining ones diagonally into the mass.',
    }),
    stage('ridge', 'Warm the top ridge', {
      zone: 'M46 182 C95 128 149 102 221 97 C268 98 307 109 332 129 C268 111 202 112 151 128 C103 143 71 162 46 182Z',
      mark: 'M94 146 Q156 108 227 105 Q266 105 307 119',
    }, {copy: 'Glaze warm rose over the upper side of the mass. Break the pass where the ridge bends into the tail.', color: 'shadow', size: 'small'}, {
      why: 'A warmer ridge shows the direction of the group and keeps the upper edge from looking cut out.',
      lookFor: 'A narrow warm turn near the arch and darker color underneath.',
      avoid: 'A pale contour around the entire brow. Confine the warmth to the top sweep.',
      halfway: 'Warm color is visible over the inner sweep. Taper the glaze over the arch.',
    }),
    stage('tail', 'Taper the lowest accents', {
      zone: 'M82 168 C150 136 218 120 270 122 Q326 126 374 159 C327 134 278 128 230 132 C166 138 112 156 82 174Z',
      mark: 'M110 159 C169 137 223 124 266 127 M300 129 Q338 137 369 155', feather: 3,
    }, {copy: 'Trace a narrow chestnut edge through the lower arch. Lift before the tip and soften a few breaks toward the inner hairs.', tool: 'pen', color: 'accent', size: 'small'}, {
      why: 'A thin darker lower edge anchors the sweep and gives the tail a clear direction.',
      lookFor: 'The arch holds its shape and the tail ends in a sharp point.',
      avoid: 'Tracing the underside back to the head. Let the first upright hairs interrupt the edge.',
      halfway: 'The lower arch has a clear edge. Pull out the fine tail.',
    }),
  ]),
  study('Face', 'lashes', 'Closed eyelid and lashes', 'Turn a closed lid in peach and violet, then connect the curved roots and flick out the lashes.', {
    subject: 'Lashes', light: '#ffe7d2', accent: '#562f31',
    colorLabels: {...skin.colorLabels, accent: 'Deep chestnut'},
    swatches: [{id: 'outer-shadow', color: '#ba829c', label: 'Violet rose'}],
    outline: 'M423 181 C411 140 448 93 508 78 C581 58 673 78 749 99 C728 179 681 241 578 256 C517 262 442 244 423 181Z',
    lines: ['M434 129 C486 69 586 52 697 85', 'M445 163 C468 143 515 184 601 164 Q677 153 722 124', 'M451 173 C546 208 639 194 717 136'],
    landmarks: [['Lid fold', 491, 106, 489, 160], ['Lash roots', 570, 271, 570, 200], ['Outer turn', 745, 225, 700, 179]],
  }, [
    stage('plane', 'Turn the lid into its outer shadow', {
      zone: 'M562 146 C622 142 692 116 749 96 C730 161 688 224 625 247 Q584 255 568 237 Q623 202 562 146Z',
      mark: 'M708 149 C702 191 663 221 613 234',
    }, {copy: 'Glaze violet rose around the right corner. Feather the edge toward the pale middle and under the lash roots.', color: 'outer-shadow', size: 'large'}, {
      why: 'The rounded lid turns away from light at the outside corner.',
      lookFor: 'A broad violet turn with the center still lighter.',
      avoid: 'A violet spot with a sharp inner edge. Use a lighter pass of peach at the transition.',
      halfway: 'The outer violet is placed. Feather it beneath the right half of the lash line.',
    }),
    stage('fold', 'Shape the crease and lid light', {
      zone: 'M435 145 C464 136 512 162 557 160 C621 160 685 132 724 112 L721 145 C648 189 544 213 448 180Z',
      mark: 'M444 160 C480 145 515 182 587 167 Q659 155 711 130',
    }, {copy: 'Glaze muted rose in a shallow dip above the roots. Leave the peach strip underneath widest in the middle.', color: 'shadow', size: 'small'}, {
      why: 'The crease and the roots describe two different edges of the same curved lid.',
      lookFor: 'A thin crease running above a broad lit strip.',
      avoid: 'Joining the fold to the roots across the center. Reopen the peach strip with a light glaze.',
      halfway: 'The fold is visible over the inner half. Extend its arc toward the outside corner.',
    }),
    stage('roots', 'Connect the lash roots', {
      zone: 'M421 185 Q439 184 458 168 C543 201 625 199 715 136 L738 114 Q691 178 649 196 C572 224 501 206 421 188Z',
      mark: 'M444 184 C525 209 630 208 718 135', feather: 4,
    }, {copy: 'Use deep chestnut and a small pen to join the roots in one slow arc. Ease off toward the rise at the outer end.', color: 'accent', tool: 'pen', size: 'small'}, {
      why: 'The connected roots support the tips and give the closed eyelid its silhouette.',
      lookFor: 'A continuous arc with its heaviest part low in the center.',
      avoid: 'Painting a flat shelf. Follow the rising curve toward the right.',
      halfway: 'The left half reads as a continuous root line. Pull the right half toward the lifted corner.',
    }),
    stage('flicks', 'Flick the lashes from the arc', {
      zone: 'M428 190 C473 177 559 199 602 191 Q659 187 713 161 C685 201 632 236 569 243 Q486 246 428 216Z',
      mark: 'M483 190 Q461 208 435 210 M548 202 Q538 224 509 233 M580 204 Q573 229 550 239 M642 189 Q659 207 678 190',
      partial: 'M421 181 L564 181 L564 250 L421 250Z', feather: 3,
    }, {copy: 'Pull short chestnut flicks from the underside of the arc. Let the longest center lashes bend down and the outside group turn back up.', tool: 'pen', size: 'small', color: 'accent'}, {
      why: 'Changing the direction and length makes the lashes follow the round surface.',
      lookFor: 'Grouped roots and clear points with gaps between them.',
      avoid: 'Even spacing or blunt tips. Vary the length and lift while moving.',
      halfway: 'The inner and middle points are grouped. Turn the outside tips upward.',
    }),
  ]),
  study('Face', 'cheek', 'Cheek in profile', 'Glaze rose behind the lit nose and blend it into a warm cheek and rounded jaw.', {
    subject: 'Cheek', view: 'Profile',
    outline: 'M849 49 Q856 86 864 103 C862 130 834 158 820 176 C816 194 854 196 858 211 C853 226 858 237 871 241 Q858 255 883 269 C887 299 877 323 901 326 C953 328 1028 278 1073 232 C1109 189 1119 99 1093 59 Q1027 16 935 16 Q881 19 849 49Z',
    lines: ['M896 68 C927 49 967 56 1005 52 Q973 82 925 103', 'M848 190 Q858 184 873 194', 'M859 227 Q871 240 918 237', 'M901 325 Q983 318 1062 245'],
    landmarks: [['Cheekbone', 1138, 108, 1014, 129], ['Nose light', 810, 133, 840, 159], ['Jaw turn', 1069, 309, 999, 277]],
  }, [
    stage('shadow', 'Join the cheek to the jaw shadow', {
      zone: 'M986 220 Q1033 215 1101 175 C1085 269 1043 308 1007 334 L972 334 Q992 304 959 309 C987 282 1002 254 986 220Z',
      mark: 'M1083 233 C1054 272 1017 296 984 308',
    }, {copy: 'Sweep muted rose just behind the jaw. Blend its upper edge into the rear cheek while the underside of the chin stays pale.', color: 'shadow', size: 'large'}, {
      why: 'A cooler turn behind the jaw moves the neck back from the lit face.',
      lookFor: 'The neck recedes behind one continuous cheek-to-chin curve.',
      avoid: 'A narrow dark border along the jaw. Broaden the rose into the neck.',
      halfway: 'The shadow is strongest at the rear jaw. Carry it toward the softer chin turn.',
    }),
    stage('blush', 'Glaze the cheekbone', {
      zone: 'M928 115 C975 78 1052 64 1093 93 C1120 135 1080 202 1041 225 C1003 255 935 255 914 211 C897 169 902 139 928 115Z',
      mark: 'M1049 111 C1026 135 980 157 942 166', feather: 19,
    }, {copy: 'Glaze diluted rose below and behind the eye. Use a broad soft pass, moving diagonally down toward the nose before lifting.', color: 'shadow', size: 'large'}, {
      why: 'Color spreads across the broad plane under the eye before fading as the cheek turns forward.',
      lookFor: 'A broad warm bloom with the strongest pink behind the eye.',
      avoid: 'An isolated blush circle. Extend the edges diagonally along the cheekbone.',
      halfway: 'The upper blush is visible. Fade its front edge toward the nose.',
    }),
    stage('turn', 'Light the front-facing planes', {
      zone: 'M864 112 Q868 127 895 121 C930 112 960 134 949 179 C938 219 921 257 930 302 Q905 337 888 314 L883 270 Q862 251 870 242 Q847 229 859 210 Q838 186 823 184 Q842 157 864 112Z',
      mark: 'M871 126 Q859 153 835 174 M913 194 Q926 228 903 271', feather: 12,
    }, {copy: 'Place peach cream on the nose ridge and soften a wider veil from beside the nostril through the forward cheek.', color: 'light', size: 'large'}, {
      why: 'A narrow nose light and a diffuse cheek light distinguish the front-facing planes.',
      lookFor: 'The nose remains the clearest light and the cheek fades gently into the glaze.',
      avoid: 'A sharp stripe next to the nose. Use the broadest pass on the cheek.',
      halfway: 'The light catches the nose. Widen and soften it as it reaches the cheek.',
    }),
    stage('accents', 'Place the nearby features', {
      zone: 'M845 183 Q862 178 873 194 Q862 204 845 193Z M850 225 Q877 220 922 233 Q918 256 889 270 Q866 274 860 253Z M886 54 Q946 48 1007 49 L1007 69 Q976 60 935 102 Q911 115 894 100Z',
      mark: 'M900 66 Q941 53 983 61 M848 190 Q863 186 872 194 M864 238 Q892 243 916 236',
      partial: 'M822 168 L931 168 L931 279 L822 279Z', feather: 4,
    }, {copy: 'Use a small pen for the short nostril and mouth seam. Set a deeper mauve edge where the iris tucks under the upper lid.', tool: 'pen', size: 'small', color: 'accent'}, {
      why: 'A few compact anchors clarify the contour and keep the cheek from needing a drawn border.',
      lookFor: 'Distinct facial accents surrounding an uninterrupted cheek glaze.',
      avoid: 'Extending the nostril into the blush. End it beneath the nose wing.',
      halfway: 'The nostril and lips locate the front of the cheek. Restore the clear upper lid above it.',
    }),
  ]),
  study('Face', 'forehead', 'Forehead and hairline', 'Set the roots around a soft peach forehead and show the light passing across its rounded plane.', {
    subject: 'Forehead', view: 'Front', swatches: [warmHair, deepHair],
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
  study('Face', 'chin', 'Chin and lower face', 'Round the chin below the lower lip and widen the jaw shadow into the throat.', {
    subject: 'Chin', view: 'Front', swatches: [{id: 'lip', color: '#dc8584', label: 'Coral rose'}],
    outline: 'M23 371 Q188 350 369 371 C362 430 341 461 308 484 C296 524 294 578 308 627 Q200 647 90 624 C104 584 104 526 91 492 C55 465 35 439 23 371Z',
    lines: ['M26 381 C39 448 52 464 91 492 C140 527 177 548 203 542 C229 542 276 514 308 484 Q357 443 367 384', 'M118 408 Q147 415 171 407 Q197 415 211 407 Q246 415 275 407', 'M151 446 Q197 459 242 441'],
    landmarks: [['Lip seam', 64, 394, 168, 409], ['Chin plane', 192, 477, 193, 517], ['Throat shadow', 321, 562, 251, 549]],
  }, [
    stage('throat', 'Widen the throat shadow', {
      zone: 'M92 492 C133 521 173 543 199 542 C226 541 278 514 308 484 Q294 532 298 578 C257 599 224 613 193 606 C153 603 123 573 99 551Z',
      mark: 'M111 511 Q165 569 200 568 Q252 563 289 514',
    }, {copy: 'Brush a wide rose wedge under the jaw. Keep its top edge close to the chin and fade toward the bottom of the throat.', size: 'large', color: 'shadow'}, {
      why: 'The jaw casts its strongest shadow immediately below the overlapping edge.',
      lookFor: 'A broad rose wedge with a softer point down the throat.',
      avoid: 'A dark stripe of equal width. Open the wedge beneath the center of the chin.',
      halfway: 'The jaw underside is shaded on the left. Join it to the right turn.',
    }),
    stage('chin-light', 'Round the chin in light', {
      zone: 'M85 439 Q121 456 185 450 Q245 449 306 427 Q323 455 304 482 C260 522 222 540 193 538 C153 532 114 513 90 488 Q76 469 85 439Z',
      mark: 'M127 483 Q195 516 265 477', feather: 13,
    }, {copy: 'Glaze peach cream in a shallow upward curve across the front of the chin. Blend outward before it meets the jaw edge.', size: 'large', color: 'light'}, {
      why: 'The chin projects into light and rolls away toward the darker jaw underside.',
      lookFor: 'A broad pale plane and a narrow peach transition at the edge.',
      avoid: 'A stripe that follows the outline all the way around. Keep the glaze on the front plane.',
      halfway: 'The pale plane is visible in the middle. Feather it toward both sides.',
    }),
    stage('lower-lip', 'Set the lip and its small shadow', {
      zone: 'M113 401 C147 396 167 375 185 381 Q197 388 212 381 C231 378 254 403 278 403 Q277 420 245 447 Q196 478 151 452 Q126 438 113 401Z',
      mark: 'M129 412 Q193 432 263 414 M154 446 Q195 460 238 445',
    }, {copy: 'Glaze coral rose across the lips with a softer center. Add a diluted pass just under the lower lip and leave peach between that shadow and the chin light.', size: 'medium', color: 'lip'}, {
      why: 'The lower lip projects above its shadow, and the pale gap gives it space above the chin.',
      lookFor: 'A muted shadow under the lip with a distinct pale chin below.',
      avoid: 'Dragging the lip shadow through the chin light. Keep the shadow in a short band.',
      halfway: 'The coral lower lip is placed. Soften the small shadow underneath.',
    }),
    stage('edges', 'Taper the seam and jaw contacts', {
      zone: 'M113 400 Q146 409 173 399 Q193 401 211 400 Q252 409 278 400 L280 415 Q247 420 212 411 Q197 420 170 411 Q149 420 113 416Z M88 486 C143 524 182 546 201 539 Q253 530 310 480 L313 492 Q254 544 200 550 Q146 543 86 501Z',
      mark: 'M116 408 Q150 413 173 407 Q196 413 213 406 Q246 414 273 407 M100 497 Q147 531 179 539', feather: 3,
    }, {copy: 'Use a small pen to connect the mouth corners through the soft center dip. Add warm accents where the jaw edge overlaps the neck.', size: 'small', tool: 'pen', color: 'accent'}, {
      why: 'Firm contacts under the lip and jaw clarify the two overlaps.',
      lookFor: 'A thin mouth seam and a jaw edge that eases near the lit chin.',
      avoid: 'Darkening the entire jaw. Keep the edge warm and use less pressure near its midpoint.',
      halfway: 'The mouth seam is clear. Taper the separate contacts under the jaw.',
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
  study('Hair', 'short-hair', 'Short swept hair', 'Group the crown and side sections of a short haircut, then taper the fringe around the forehead.', {
    ...chestnut, subject: 'Short hair', view: 'Three-quarter',
    base: '#634045', shadow: '#462c38', light: '#ce937e', accent: '#352431',
    colorLabels: {base: 'Umber plum', shadow: 'Wine brown', light: 'Copper peach', accent: 'Dark plum'},
    swatches: [warmSkin, coolSkin],
    outline: 'M60 787 C78 799 71 764 70 752 Q58 748 61 728 Q74 748 99 719 Q93 712 95 683 Q108 708 158 679 C200 662 236 661 257 699 Q289 686 307 729 Q330 775 340 751 Q336 776 320 775 Q339 805 303 833 C302 864 293 876 273 886 Q261 942 281 991 L144 1000 Q157 969 146 927 C126 908 123 883 111 857 Q88 854 83 821 Q70 822 60 787Z',
    lines: ['M114 824 C126 815 152 799 171 763 Q193 744 213 760 C235 751 242 773 247 794 Q248 814 261 827', 'M120 854 C131 914 145 945 183 957 C214 960 252 923 269 887', 'M93 756 Q146 688 214 711 Q229 726 222 751', 'M230 752 Q253 698 302 746', 'M259 795 Q279 836 303 833'],
    landmarks: [['Crown', 178, 692, 231, 713], ['Fringe', 60, 871, 166, 791], ['Side section', 341, 858, 270, 809]],
    baseShapes: [{path: 'M112 820 Q153 806 173 765 Q192 742 212 760 Q240 747 247 794 Q250 816 263 828 Q278 845 266 861 Q278 818 294 829 Q308 843 295 866 Q285 884 271 886 Q261 943 280 997 L144 1001 Q155 960 146 927 C127 904 121 882 112 860Z', color: 'skin'}],
  }, [
    stage('crown', 'Block the crown', {
      zone: 'M64 732 Q74 746 97 719 Q93 708 95 683 Q113 706 158 680 Q227 648 257 699 Q298 688 323 756 Q293 741 263 753 Q225 780 212 758 C172 741 121 777 82 788 Q59 785 64 732Z',
      mark: 'M222 751 C235 691 175 684 124 714 M225 746 Q267 690 303 736',
    }, {copy: 'Lay umber plum in two broad groups over the crown. Follow the larger sweep left and a tighter curve back around the right side.', size: 'large', color: 'base'}, {
      why: 'The crown gives both groups a shared origin and establishes the roundness of the head.',
      lookFor: 'One dominant sweep over the crown with a smaller turn behind it.',
      avoid: 'Equal arcs on both sides. Let the front sweep carry across more of the head.',
      halfway: 'The broad sweep is in place. Wrap a smaller group over the far side.',
    }),
    stage('fringe', 'Divide the fringe from the side', {
      zone: 'M65 777 C113 771 168 715 209 729 Q228 741 211 762 Q185 742 171 776 C153 800 130 826 112 851 Q75 851 70 808Z M220 753 Q291 715 322 765 Q341 811 303 839 Q283 820 264 858 L261 823 Q244 816 244 794 Q239 768 220 753Z',
      mark: 'M208 750 C182 745 157 771 139 809 M249 756 Q260 803 297 818',
    }, {copy: 'Lay wine brown into the side masses. Pull two tapered fringe shapes down over the left forehead and keep the far section tight against the ear.', color: 'shadow'}, {
      why: 'The fringe falls forward while the shorter side hugs the head around the ear.',
      lookFor: 'Tapered fringe ends and a more compact mass above the ear.',
      avoid: 'Repeating one fringe shape. Change how far each lock falls into the forehead.',
      halfway: 'The fringe turns into the forehead. Fit the tighter side section above the ear.',
    }),
    stage('light', 'Follow the lifted copper planes', {
      zone: 'M82 734 C108 693 182 670 223 690 L233 711 C179 684 126 718 99 749Z M95 772 Q149 717 197 718 Q161 736 139 765 L112 789Z M232 722 Q276 706 304 742 L312 768 Q281 744 237 749Z',
      mark: 'M103 733 Q165 682 219 699 M116 770 Q145 739 180 730 M245 729 Q274 716 298 746',
    }, {copy: 'Glaze copper peach across the lifted center of the main sweep. Use small broken passes on the fringe and far side.', color: 'light'}, {
      why: 'The raised sections catch short lights that follow the round head.',
      lookFor: 'A broad crown light and two quieter curves as the hair turns away.',
      avoid: 'Painting continuous light bars over every lock. Let dark gaps divide the main planes.',
      halfway: 'The crown catches the largest light. Add two smaller broken passes.',
    }),
    stage('overlaps', 'Sharpen selected overlaps', {
      zone: 'M173 720 Q226 715 230 748 Q249 726 272 733 L293 757 Q262 744 229 771 Q194 750 172 770Z M104 804 Q139 787 161 776 Q149 821 120 847 L105 864Z M250 795 Q273 813 295 808 L302 831 Q281 831 269 856Z',
      mark: 'M182 732 Q209 724 227 750 Q245 736 265 735 M127 812 Q116 837 110 846 M263 819 Q275 825 292 822', feather: 3,
    }, {copy: 'With a small dark plum pen, strengthen the joins behind the crown, under the fringe, and above the ear. Taper each mark.', size: 'small', tool: 'pen', color: 'accent'}, {
      why: 'Short dark contacts make the previously painted groups overlap clearly.',
      lookFor: 'A few deep accents with room for copper between them.',
      avoid: 'Tracing the edge of every lock. Stop as soon as each overlap reads.',
      halfway: 'The crown overlap is clear. Add one contact at the fringe and one above the ear.',
    }),
  ]),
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
