import {neonCatchlight, neonCatchlightPass, neonIrisPass, neonIrisSwatches, neonReflectionReserve} from './eye-neon-iris.mjs'

// Curves were measured in the isolated 313 × 251 atlas cells. The Side
// viewport compresses the visible span to the proportions of the approved profile.
const views = [
  {id: 'front', title: 'Front', width: 750, browCrop: [292, 15, 433, 103],
    opening: 'A broad upper arc and a round lower bowl frame the centered iris.',
    iris: 'Tuck the round iris behind the upper lid and keep the amber low.'},
  {id: 'quarter', title: '¾ front', width: 755, browCrop: [292, 322, 413, 103],
    opening: 'Keep the white wide on the far side of the iris and narrow by the inner corner.',
    iris: 'Keep the iris narrow and close to the inner corner, with the amber glowing underneath.'},
  {id: 'side', title: 'Side', width: 570, browCrop: [364, 634, 272, 91],
    opening: 'Build a narrow front edge against the bridge and pull the white into a short outer point.',
    iris: 'Place the iris as a thin sliver at the bridge. Keep a narrow streak of amber low in the sliver.'},
  {id: 'above', title: 'Above', width: 750, browCrop: [279, 949, 454, 99],
    opening: 'Compress the opening beneath the upper lid and leave a shallow crescent of white.',
    iris: 'Let the upper lid hide the top of the iris. Keep only the visible lower amber crescent.'},
  {id: 'below', title: 'Below', width: 750, browCrop: [287, 1227, 444, 126],
    opening: 'Arc up to the raised iris and keep a broader strip of white underneath.',
    iris: 'Tuck the flatter amber oval high into the arch, leaving visible white beneath it.'},
]

const browContours = [
  'M290 121 C303 67 386 28 483 20 C575 14 673 43 721 105 C665 67 597 50 525 49 C422 50 342 92 290 121Z',
  'M288 426 C301 367 385 333 473 326 C563 322 643 352 707 411 C637 369 576 355 497 355 C415 358 344 386 288 426Z',
  'M365 695 C376 658 413 637 454 636 C513 634 573 667 633 718 C570 680 515 662 467 660 C427 660 393 673 365 695Z',
  'M277 1046 C299 987 407 951 501 951 C600 948 675 983 735 1042 C676 1002 609 983 535 984 C431 983 348 1016 277 1046Z',
  'M282 1348 C311 1286 408 1237 493 1230 C584 1225 670 1263 734 1329 C677 1285 606 1257 532 1254 C431 1252 340 1303 282 1348Z',
]

// Opening, iris, lid seam, lid fold and lower rim. Lash strokes are directed
// from their measured roots toward the tips.
const female = [
  {y: 45, brow: [148, 78, 664, 105], dot: [158, 117, 10, 10],
    opening: 'M62 147 C86 124 118 104 157 103 C198 102 227 119 251 146 C229 175 195 197 159 196 C121 197 85 175 62 147Z',
    iris: 'M110 116 C136 99 180 98 204 115 C219 151 190 188 160 191 C131 193 103 168 108 137Q108 126 110 116Z',
    seam: 'M61 147 C88 121 121 103 157 103 C197 102 229 118 251 146',
    fold: 'M72 98 C118 60 192 57 239 97',
    rim: 'M63 149 C96 185 122 195 158 196 C195 197 225 176 250 149',
    pupil: 'M149 116 C140 123 140 143 147 153 Q158 167 167 153 C174 142 174 123 166 115Z',
    upper: ['M91 119 Q61 123 43 87','M77 135 Q44 144 20 108','M68 145 Q36 160 12 132','M223 121 Q253 119 274 89','M239 136 Q268 142 299 113'],
    lower: ['M96 174 Q78 173 68 184','M120 188 Q104 190 94 202','M143 195 Q133 197 125 207','M206 187 Q220 188 229 198']},
  {y: 83, brow: [141, 73, 666, 103], dot: [110, 103, 9, 10],
    opening: 'M61 141 C75 113 103 93 130 90 C169 87 220 109 240 130 C218 161 167 189 126 185 C94 185 72 167 61 141Z',
    iris: 'M86 109 C109 91 140 88 157 92 C180 121 159 169 132 180 C113 188 92 172 85 150 Q79 129 86 109Z',
    seam: 'M62 140 C82 110 110 92 138 90 C179 89 215 106 240 130',
    fold: 'M74 87 C116 46 182 33 234 74',
    rim: 'M61 141 C77 173 95 185 126 186 C170 185 216 162 241 131',
    pupil: 'M107 101 C99 109 100 131 107 141 C115 154 128 129 129 115 Q127 103 116 99Z',
    upper: ['M91 105 Q67 103 47 74','M75 118 Q43 123 21 95','M65 134 Q36 141 13 119','M216 106 Q244 106 270 76','M227 120 Q260 132 294 95'],
    lower: ['M89 169 Q74 164 62 176','M108 180 Q96 177 82 191','M136 186 Q127 188 120 199','M192 168 Q207 169 216 181']},
  {y: 77, brow: [266, 60, 439, 99], dot: [84, 95, 5, 11],
    opening: 'M75 112 C79 87 94 75 111 76 C158 82 192 98 223 121 C199 149 147 172 100 179 Q80 165 75 112Z',
    iris: 'M77 82 Q91 74 111 77 C118 97 116 132 109 158 Q104 179 97 178 C79 172 71 130 77 82Z',
    seam: 'M75 111 C79 86 92 75 111 76 C153 79 192 99 223 121',
    fold: 'M69 69 C109 22 176 36 232 72',
    rim: 'M92 182 C138 171 190 154 223 122',
    pupil: 'M83 91 C79 99 79 129 84 141 Q91 154 94 135 C99 115 93 95 90 90Z',
    upper: ['M85 84 Q60 76 44 51','M78 100 Q48 103 24 78','M74 111 Q39 123 20 111','M202 104 Q236 110 264 86','M217 119 Q252 133 288 114'],
    lower: ['M95 177 Q77 179 64 186','M105 177 Q93 183 83 195','M138 170 Q154 170 164 179','M175 156 Q192 155 202 164']},
  {y: 134, brow: [143, 69, 674, 113], dot: [158, 108, 8.5, 6.5],
    opening: 'M66 111 C96 92 123 92 157 97 C194 98 220 94 249 113 C231 138 195 160 158 160 C124 160 91 143 66 111Z',
    iris: 'M106 105 C137 96 176 97 211 105 C212 138 185 158 159 158 C132 160 108 141 106 105Z',
    seam: 'M67 108 C96 99 119 97 157 98 C198 99 220 94 248 109',
    fold: 'M67 60 C111 20 194 18 252 60',
    rim: 'M68 114 C96 143 126 161 159 161 C194 159 225 139 249 115',
    pupil: 'M145 108 C142 119 145 133 156 136 C172 139 177 122 170 112 Q162 105 145 108Z',
    upper: ['M88 96 Q59 89 39 65','M76 104 Q43 109 20 83','M220 98 Q250 89 272 65','M239 109 Q270 112 293 89'],
    lower: ['M98 141 Q81 135 69 145','M120 153 Q101 154 92 166','M146 159 Q134 162 125 172','M204 151 Q219 154 229 164']},
  {y: 163, brow: [145, 64, 670, 114], dot: [158, 58, 9.5, 8.5],
    opening: 'M56 121 C86 90 111 38 157 37 C194 35 229 83 256 123 Q234 147 204 137 C177 128 142 126 111 136 Q79 143 56 121Z',
    iris: 'M111 57 C137 35 176 33 195 50 C212 66 207 93 194 106 C179 122 145 127 123 111 C107 100 105 80 111 57Z',
    seam: 'M57 122 C91 91 118 38 156 38 C197 36 230 88 255 123',
    fold: 'M73 54 C113 19 146 17 158 18 C192 18 216 29 244 55',
    rim: 'M58 123 Q81 144 111 136 C143 128 173 127 205 136 Q236 146 255 124',
    pupil: 'M150 55 Q158 46 166 55 C178 67 172 86 160 91 C146 93 139 69 150 55Z',
    upper: ['M88 70 Q63 71 45 51','M73 86 Q43 94 25 72','M62 105 Q36 120 14 96','M224 73 Q247 74 268 53','M240 98 Q264 106 294 82'],
    lower: ['M83 137 Q68 140 58 151','M107 137 Q89 144 82 159','M126 134 Q107 139 102 155','M211 138 Q227 142 237 158']},
]

const male = [
  {y: 34, brow: [141, 81, 678, 116], dot: [158, 123, 10, 9.5],
    opening: 'M57 150 C81 128 115 111 156 108 C195 108 228 121 256 149 C234 177 198 198 158 198 C115 198 82 175 57 150Z',
    iris: 'M112 123 C138 107 181 105 205 121 C218 153 187 190 161 193 C128 195 106 170 110 140Z',
    seam: 'M56 150 C92 123 122 109 156 108 C197 107 229 126 255 149',
    fold: 'M76 110 C119 85 192 81 242 111',
    rim: 'M58 152 C85 181 123 199 159 199 C195 199 230 179 254 152',
    pupil: 'M149 122 C142 127 142 148 148 157 Q158 168 169 154 C176 142 172 125 166 121Z',
    upper: ['M90 124 Q67 118 56 98','M77 135 Q48 142 23 112','M63 147 Q39 162 15 139','M228 126 Q258 125 275 103','M245 141 Q272 149 298 123'],
    lower: ['M92 179 Q75 175 65 188','M118 192 Q104 193 96 205','M145 198 Q133 201 124 209','M202 190 Q217 190 230 201']},
  {y: 70, brow: [143, 73, 670, 115], dot: [113, 111, 9, 9.5],
    opening: 'M59 146 C82 118 111 101 139 100 C179 99 216 114 246 128 C225 156 176 181 124 183 C95 184 73 168 59 146Z',
    iris: 'M86 116 C108 99 140 98 155 101 C180 125 158 167 133 178 C110 187 89 172 84 150 Q80 135 86 116Z',
    seam: 'M59 146 C87 116 111 100 141 100 C179 99 217 115 246 127',
    fold: 'M75 95 C118 71 177 69 240 88',
    rim: 'M60 148 C82 176 101 185 124 184 C174 181 221 158 246 129',
    pupil: 'M110 107 C101 116 102 132 106 143 Q117 151 124 133 Q129 111 117 106Z',
    upper: ['M88 114 Q64 109 53 81','M73 126 Q44 128 24 102','M61 141 Q38 149 16 123','M219 112 Q245 110 268 86','M233 125 Q270 132 295 114'],
    lower: ['M88 171 Q77 166 65 176','M105 181 Q92 179 81 191','M128 184 Q115 186 108 196','M191 169 Q205 170 215 180']},
  {y: 65, brow: [270, 54, 444, 110], dot: [71, 98, 5, 9],
    opening: 'M62 113 C66 89 78 78 97 78 C145 83 194 95 234 106 C210 136 139 160 83 168 Q62 144 62 113Z',
    iris: 'M65 89 Q79 77 94 79 C101 106 98 143 90 159 Q85 171 80 167 C66 166 59 121 65 89Z',
    seam: 'M63 112 C67 91 80 78 95 78 C142 82 195 95 235 104',
    fold: 'M67 69 C106 47 171 57 248 90',
    rim: 'M81 173 C128 163 204 141 235 105',
    pupil: 'M70 92 Q62 103 67 127 C71 141 78 142 80 126 C83 106 78 98 76 92Z',
    upper: ['M71 87 Q60 76 49 55','M67 101 Q43 103 27 77','M62 110 Q41 121 20 109','M210 100 Q240 103 276 99'],
    lower: ['M82 167 Q67 168 58 177','M92 168 Q80 176 75 190','M128 158 Q138 159 147 169','M163 147 Q176 150 181 158']},
  {y: 109, brow: [141, 100, 676, 120], dot: [156, 110, 8, 6.4],
    opening: 'M63 109 C96 102 126 111 156 111 C191 111 224 103 251 100 C232 127 195 149 158 151 C122 153 88 140 63 109Z',
    iris: 'M108 110 C140 111 173 115 206 108 C205 137 184 148 159 150 C132 151 111 139 108 110Z',
    seam: 'M65 107 C98 102 127 110 157 111 C191 111 223 105 249 100',
    fold: 'M64 65 C122 78 186 77 254 65',
    rim: 'M64 111 C91 144 127 152 159 152 C193 149 227 128 249 102',
    pupil: 'M147 111 Q145 125 154 134 C167 138 176 122 166 112 Q158 109 147 111Z',
    upper: ['M88 100 Q56 88 30 61','M72 109 Q40 114 19 89','M221 98 Q250 92 276 68','M242 102 Q274 102 296 83'],
    lower: ['M91 132 Q80 132 71 141','M116 146 Q101 145 88 156','M141 152 Q130 154 123 161','M193 145 Q207 147 215 155']},
  {y: 153, brow: [136, 79, 678, 119], dot: [158, 53, 9.2, 8],
    opening: 'M53 112 C80 95 105 44 154 39 C196 38 230 81 261 111 C235 130 202 139 160 140 C121 141 81 131 53 112Z',
    iris: 'M118 53 C136 39 176 36 194 50 C210 75 193 108 165 113 C136 117 111 98 113 76 Q113 63 118 53Z',
    seam: 'M53 111 C83 93 113 42 155 39 C194 37 231 81 262 112',
    fold: 'M77 47 Q152 17 240 48',
    rim: 'M53 114 C85 134 124 141 160 141 C198 140 234 132 261 113',
    pupil: 'M150 51 Q157 45 166 52 C177 63 170 83 160 85 C148 88 142 63 150 51Z',
    upper: ['M87 64 Q67 66 51 50','M71 78 Q44 82 24 67','M59 97 Q32 109 14 88','M223 69 Q250 74 272 58','M244 91 Q266 96 293 79'],
    lower: ['M83 129 Q69 131 61 142','M105 135 Q92 140 86 148','M128 139 Q115 142 110 152','M209 137 Q229 140 237 151']},
]

const lights = [
  {id: 'daylight', title: 'Daylight', background: '#fce7da',
    shade: ['#f3b7a8', '#fae6d1', '#edbbb6'], whites: ['#c19aaf', '#f4d7d3', '#fff0dc'],
    accents: ['#72332d', '#b66e61', '#d48b76', '#fff0d8', '#d77b41', '#762e26'],
    names: ['Deep chestnut', 'Soft lash brown', 'Cinnamon peach', 'Warm ivory', 'Iris amber', 'Pupil umber'],
    lid: 'Glaze crease rose above the upper lid, then soften it into the peach around the eye.',
    rim: 'Let the cinnamon-peach edge thin out as it reaches either corner.',
    catchlight: 'Set one warm ivory reflection.'},
  {id: 'side-light', title: 'Side light', background: '#bf7783',
    shade: ['#e59e87', '#ffd19b', '#97586e'], whites: ['#b17d95', '#efc0aa', '#ffe9c5'],
    accents: ['#5a291f', '#ac6660', '#e6a078', '#fff1ce', '#d18339', '#6f2c22'],
    names: ['Brown umber', 'Copper lash', 'Amber peach', 'Amber ivory', 'Iris amber', 'Pupil umber'],
    lid: 'Build the lit plane with warm peach at the near corner. Fade the rose fold into the cooler far side.',
    rim: 'Keep the near edge warm and leave the far edge softer.',
    edge: ['#fdd19b', 'Amber edge', 'Brush a small amber accent on the edge of the near lashes. Leave the far tips in the shade.'],
    catchlight: 'Place one warm ivory reflection on the lit side of the iris.'},
  {id: 'rim-light', title: 'Rim light', background: '#34172d',
    shade: ['#8d4552', '#f39a4a', '#5b263e'], whites: ['#805570', '#c58d9d', '#ffd5a3'],
    accents: ['#411e25', '#a35a57', '#e38f62', '#fff0ba', '#dc8a39', '#632520'],
    names: ['Deep burgundy', 'Soft plum lash', 'Copper rim', 'Pale gold', 'Iris amber', 'Pupil umber'],
    lid: 'Turn the lid in warm plum. Reserve a quiet dark plane below the narrow orange fold.',
    rim: 'Keep the copper glint tight to the lower edge and soften its ends.',
    edge: ['#ffb45e', 'Gold lash edge', 'Touch gold to the exposed edges of the lash tips with light pressure. Keep the roots burgundy.'],
    catchlight: 'Place one pale gold reflection high on the iris.'},
  {id: 'neon', title: 'Neon', background: '#101942',
    shade: ['#6653a0', '#46addc', '#95458e'], whites: ['#71619f', '#a18cc6', '#a9e3f0'],
    accents: ['#2e193c', '#695680', '#736bb9', '#d9effe', '#cd793e', '#58293a'],
    names: ['Black violet', 'Soft violet lash', 'Blue-violet rim', 'Icy white', 'Iris amber', 'Wine pupil'],
    lid: 'Lay violet over the lid. Let cyan light the nearer side and keep pink toward the farther turn.',
    rim: 'Give the lower edge a blue-violet pass, lighter near the cyan source.',
    edge: ['#55d8f0', 'Cyan lash edge', 'Touch cyan to the near tips and use a short pink accent on the opposite edge. Leave violet between the two.'],
    catchlight: 'Place one icy reflection high on the iris.'},
]

export function eyeGridFrame(gender, row) {
  const view = views[row]
  const source = (gender === 'Female' ? female : male)[row]
  const scaleX = view.width / 313
  const scaleY = 2.32
  const left = (960 - view.width) / 2
  const point = (x,y) => [Math.round(left + x * scaleX), Math.round(source.y + y * scaleY)]
  const path = d => d.replace(/(\d+) (\d+)/g, (_,x,y) => point(Number(x), Number(y)).join(' '))
  return {view, source, scaleX, scaleY, left, point, path, browContour: browContours[row]}
}

const glow = (id, color, opacity) => `<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`

const neonEdgePaths = [
  ['M113 126 C114 150 125 176 143 184', 'M202 126 C201 150 189 175 174 184',
    'Tuck the iris under the upper lid and keep its round lower edge.'],
  ['M87 113 C89 144 97 164 113 175', 'M157 111 C159 138 147 162 133 175',
    'Fit the tilted iris close to the inner corner.'],
  ['M77 101 Q74 140 91 170', 'M109 103 Q111 143 102 169',
    'Keep the iris as a narrow sliver against the bridge.'],
  ['M112 109 Q115 138 142 151', 'M204 109 Q198 137 177 151',
    'Leave only the lower crescent visible beneath the lid.'],
  ['M115 64 Q110 91 134 108', 'M197 64 Q204 92 176 108',
    'Set the flatter iris oval high under the lid and leave the white visible below.'],
]

function makeEye(gender, row, light) {
  const {view, source, point, path, scaleX, scaleY, browContour} = eyeGridFrame(gender, row)
  const key = `eye-${gender.toLowerCase()}-${view.id}-${light.id}`
  const [accent, lower, rim, reflection, amber, pupil] = light.accents
  const [accentLabel, lowerLabel, rimLabel, reflectionLabel, amberLabel, pupilLabel] = light.names
  const [base, near, far] = light.shade
  const [darkWhite, midWhite, lightWhite] = light.whites
  const [rawX, rawY, radiusX, radiusY] = source.dot
  const [dx, dy] = point(rawX, rawY)
  const rx = Math.round(radiusX * scaleX) + 4
  const ry = Math.round(radiusY * scaleY) + 4
  const [bx, by, bw, bh] = source.brow
  const frameRim = path(source.rim)
  const upperFold = path(source.fold)
  const opening = path(source.opening)
  const iris = path(source.iris)
  const [irisX, irisY, irisWidth] = [[158, 185, 40], [124, 173, 32], [86, 166, 12], [158, 148, 41], [158, 105, 40]][row]
  const bottom = irisY - (gender === 'Male' && row >= 2 ? 6 : 0)
  const halfArc = Math.round(irisWidth / 2)
  const irisArc = path(`M${irisX - irisWidth} ${bottom - 25} Q${irisX - halfArc} ${bottom + 6} ${irisX} ${bottom} Q${irisX + halfArc} ${bottom} ${irisX + irisWidth} ${bottom - 24}`)
  const pupilLength = [43, 41, 55, 22, 21][row]
  const pupilMark = `M${dx} ${dy + Math.round(ry * .73)} Q${dx + 8} ${dy + ry + 10} ${dx + 3} ${dy + ry + pupilLength}`
  const neon = light.id === 'neon'
  const reflectionReserve = neon && neonReflectionReserve(key)
  const [cyanEdge, pinkEdge, irisShape] = neonEdgePaths[row]
  const [cyan, pink] = neon && gender === 'Male' && row === 2
    ? ['M64 105 Q64 141 77 158', 'M96 101 Q96 139 86 158']
    : [cyanEdge, pinkEdge]
  const violetIris = neon && neonIrisPass({
    shape: irisShape, sweep: irisArc, pupil: pupilMark, cyan: path(cyan), pink: path(pink), undertone: irisArc,
    partial: path(`M${irisX - halfArc} 0 L${irisX + halfArc} 0 L${irisX + halfArc} 245 L${irisX - halfArc} 245Z`),
  })
  const full = 'M0 0 H960 V640 H0Z'
  const skinPaint = `<defs>
    ${glow('base', base, '.79')}${glow('near', near, '.87')}${glow('far', far, '.74')}
    <linearGradient id="fold"><stop stop-color="${rim}" stop-opacity="0"/><stop offset=".32" stop-color="${rim}"/><stop offset=".66" stop-color="${rim}"/><stop offset="1" stop-color="${rim}" stop-opacity="0"/></linearGradient>
    <filter id="crease-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="1.5"/></filter>
  </defs>
  <ellipse cx="480" cy="${dy + 12}" rx="384" ry="191" fill="url(#base)"/>
  <ellipse cx="345" cy="${dy - 31}" rx="275" ry="193" fill="url(#near)"/>
  <ellipse cx="610" cy="${dy + 18}" rx="272" ry="183" fill="url(#far)"/>
  <path d="${upperFold}" fill="none" stroke="url(#fold)" stroke-width="8" stroke-linecap="round" filter="url(#crease-soft)"/>`
  const whitePaint = `<defs>
    <linearGradient id="white" x1=".64" y1="0" x2=".29" y2=".99">
      <stop stop-color="${darkWhite}"/><stop offset=".48" stop-color="${midWhite}"/><stop offset="1" stop-color="${lightWhite}"/>
    </linearGradient>
  </defs><path d="${opening}" fill="url(#white)"/>`
  const rimPaint = `<defs><linearGradient id="rim">
    <stop stop-color="${rim}" stop-opacity="0"/><stop offset=".24" stop-color="${rim}"/>
    <stop offset=".78" stop-color="${rim}"/><stop offset="1" stop-color="${rim}" stop-opacity="0"/>
  </linearGradient></defs>
  <path d="${frameRim}" fill="none" stroke="url(#rim)" stroke-width="7" stroke-linecap="round"/>`
  const shade = pupil
  const capDefs = `<defs>
    <filter id="reserve" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="2.5"/></filter>
    <linearGradient id="cap" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${accent}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
    <clipPath id="iris-reserve"><path d="${iris}"/></clipPath>
  </defs>`
  const cap = `<ellipse cx="${dx}" cy="${dy}" rx="${rx}" ry="${ry}" fill="url(#cap)" filter="url(#reserve)"/>`
  const [browX, browY, browWidth, browHeight] = view.browCrop
  const detail = browContour.replace(/(\d+) (\d+)/g, (_, x, y) => {
    const px = Math.round(bx - 5 + (+x - browX) * (bw + 10) / browWidth)
    const py = Math.round(by - 7 + (+y - browY) * (bh + 14) / browHeight)
    return `${px} ${py}`
  })
  const lowerY = Math.min(616, point(155, row === 4 ? 151 : row === 3 ? 177 : 214)[1])
  const lashBandStart = point(20, row === 0 ? 65 : row === 1 ? 48 : row === 2 ? 40 : row === 3 ? 48 : 35)[1]
  const lashBandEnd = point(20, row === 0 ? 153 : row === 1 ? 142 : row === 2 ? 125 : row === 3 ? 119 : 116)[1]
  const guides = {
    upper: source.upper.map(path), lower: source.lower.map(path),
  }
  const stage = (id,title,properties) => ({id:key+'-'+id,title,...properties})
  const lamp = light.id === 'neon'
    ? [{label: 'Cyan', color: '#8bedff', x: 100, y: 229, paths: ['M95 247L160 267']},
       {label: 'Pink', color: '#ffa6df', x: 857, y: 229, align: 'end', paths: ['M862 247L799 271']}]
    : [{label: light.title, color: light.id === 'daylight' ? '#554245' : '#fff3d7', x: 92, y: 228,
      paths: ['M86 246L150 283', 'M110 223L175 255']}]
  return {
    key, title: `Eye · ${gender} · ${view.title}`, subject: 'Eye', unit: 'Face', gender, view: view.title, lighting: light.title,
    intro: `${view.opening} Build the lid, white and iris, then taper the lashes and place one reflection.`,
    authoredStages: true, preparedDetail: detail, background: light.background, lightSources: lamp,
    outline: opening, lines: [upperFold, iris, path(source.pupil), path(source.seam), frameRim],
    landmarks: [
      ['Lid fold', 818, Math.round(dy - 128), ...point(182, row === 0 ? 84 : row === 1 ? 65 : row === 2 ? 51 : row === 3 ? 60 : 36)],
      ['Iris', 168, Math.min(dy + 222, 580), dx, Math.min(dy + 66, lowerY - 50)],
      ['Lower lid', 808, Math.min(lowerY + 52, 612), ...point(209, row === 0 ? 180 : row === 1 ? 162 : row === 2 ? 137 : row === 3 ? 141 : 129)],
      ['Prepared brow', 154, Math.max(36, by - 15), bx + Math.round(bw * .4), by + 30],
    ],
    base, shadow: rim, light: neon ? neonCatchlight : reflection, accent,
    colorLabels: {base: 'Lid midtone', shadow: rimLabel, light: neon ? 'Icy cyan' : reflectionLabel, accent: accentLabel},
    swatches: [
      {id: 'white', label: 'Shaded eye white', color: midWhite},
      ...(neon ? neonIrisSwatches : [{id: 'amber', label: amberLabel, color: amber}, {id: 'pupil', label: pupilLabel, color: pupil}]),
      {id: 'lower', label: lowerLabel, color: lower},
      ...(light.edge ? [{id: 'edge', label: light.edge[1], color: light.edge[0]}] : []),
      ...(light.id === 'neon' ? [{id: 'pink-edge', label: 'Pink lash edge', color: '#f47bb7'}] : []),
    ],
    stages: [
      stage('lid', 'Set the lid and socket', {
        zone: full, source: false, previewPaint: skinPaint, mark: upperFold,
        partial: `M112 ${dy - 146} Q335 ${dy - 192} 538 ${dy - 151} Q535 ${dy - 28} 468 ${dy + 24} Q257 ${dy + 53} 112 ${dy + 15}Z`,
        feather: 19, tool: 'soft', size: 'large', color: 'base', preset: 'Lid midtone',
        copy: 'Place lid midtone around the eye. Leave a softer band of skin between the fold and the lash roots.',
        why: 'The raised lid turns into a narrower shadow at the fold.',
        lookFor: 'A broad lid with a thin, soft turn above it.',
        avoid: 'Painting one hard ring around the entire eye.',
        halfway: 'The near side of the lid is placed. Carry the turning plane across the fold.',
        refine: {title: 'Turn the lid fold', color: 'shadow', tool: 'soft', size: 'small', mark: upperFold, copy: light.lid},
      }),
      stage('white', 'Shade the white of the eye', {
        zone: opening, source: false, previewPaint: whitePaint, mark: path(source.seam),
        partial: `M460 ${dy - 156} H930 V${lowerY + 32} H456 Q484 ${dy + 4} 460 ${dy - 156}Z`,
        feather: 11, tool: 'soft', size: 'medium', color: 'white', preset: 'Shaded eye white',
        copy: `${view.opening} Keep the narrow edge under the upper lid darker than the area below.`,
        why: 'The curved white falls into shadow where it turns behind the lid.',
        lookFor: 'A softly shaded upper edge and a lighter lower turn.',
        avoid: 'Filling the opening with a solid white swatch.',
        halfway: 'The wider right side is in place. Carry the softer color into the left corner.',
      }),
      stage('iris', 'Build the iris and pupil', {
        zone: iris, previewPaint: neon ? neonReflectionReserve(key, iris) : `${capDefs}<g clip-path="url(#iris-reserve)">${cap}</g>`, mark: irisArc,
        partial: `M100 ${dy + 55} Q436 ${dy + 79} 845 ${dy + 42} L850 ${lowerY + 18} H100Z`,
        feather: 2, tool: 'soft', size: 'medium', color: 'amber', preset: 'Amber iris glaze', copy: view.iris,
        why: 'The upper lid shades the top of the iris while the lower part catches warm light.',
        lookFor: 'A dark upper iris and a clear amber arc below the pupil.',
        avoid: 'Painting the hidden part of the iris over the lid.',
        halfway: 'The lower amber is placed. Deepen the upper iris and set the pupil.',
        refine: {title: 'Set the pupil', tool: 'pen', size: 'small', color: 'pupil', preset: 'Dark pupil',
          mark: pupilMark,
          copy: 'Place the dark pupil inside the iris. Leave amber visible below it and save the reflection for the end.'},
        ...violetIris,
      }),
      stage('rim', 'Turn the lower lid', {
        zone: full, source: false, previewPaint: rimPaint, mark: frameRim,
        partial: `M90 ${dy + 18} H494 V${lowerY + 24} H90Z`, feather: 10, tool: 'pen', size: 'small',
        color: 'shadow', preset: 'Thin lower rim', copy: `Follow the lower lid with a thin curved stroke. ${light.rim}`,
        why: 'A thin edge shows the lower lid turning up to meet the eye.',
        lookFor: 'A narrow rim that follows the lower opening and softens at its ends.',
        avoid: 'Making the rim as bold as the upper lash line.',
        halfway: 'The left half of the lower edge is in. Follow the curve into the right corner.',
      }),
      stage('lashes', 'Shape the upper and lower lashes', {
        zone: full, previewPaint: neon ? reflectionReserve : capDefs + cap, mark: path(source.seam),
        partial: `M100 ${lashBandStart} H862 V${lashBandEnd} Q647 ${lashBandEnd - 3} 491 ${lashBandEnd - 7} Q249 ${lashBandEnd + 11} 100 ${lashBandEnd - 2}Z`,
        feather: 10, tool: 'pen', size: 'medium', color: 'accent', preset: 'Joined upper roots',
        copy: 'Connect the upper lash roots with a dark curved stroke. Lift as the root line reaches the corners.',
        why: 'Connected roots set the edge of the lid, and tapered tips keep the lashes from looking like an outline.',
        lookFor: 'Fuller groups above and thinner, shorter flicks below.',
        avoid: 'Making the lower lashes as dark and long as the upper clusters.',
        halfway: 'The upper groups sit against the lid. Add the lighter, shorter flicks below.',
        refine: {title: 'Flick the upper tips', tool: 'pen', size: 'small', color: 'accent', preset: 'Upper lash flicks',
          mark: guides.upper, copy: 'Pull each flick away from the root and ease pressure into the pointed tip. Leave small gaps between groups.'},
        extraActions: [
          {title: 'Taper the lower lashes', tool: 'pen', size: 'small', color: 'lower', preset: 'Short lower flicks',
            mark: guides.lower, copy: `Pick ${lowerLabel.toLowerCase()}. Pull short strokes down and out from the lower rim. Lift early to keep the points fine.`},
          ...(light.edge ? [{title: 'Catch the lit lash edges', tool: 'pen', size: 'small', color: 'edge', preset: 'Lit tips',
            mark: guides.upper.slice(0, 2), copy: light.id === 'neon' ? 'Touch cyan to the near tips with a small pen. Keep the dark roots visible.' : light.edge[2]}] : []),
          ...(light.id === 'neon' ? [{title: 'Touch the far tips with pink', tool: 'pen', size: 'small', color: 'pink-edge',
            mark: guides.upper.slice(-2), copy: 'Add a thin pink touch to the far tips and lift as you move. Leave violet between the colored groups.'}] : []),
        ],
      }),
      stage('reflection', 'Place the catchlight', {
        zone: `M${dx-rx-5} ${dy-ry-5} H${dx+rx+5} V${dy+ry+5} H${dx-rx-5}Z`,
        partial: `M${dx-5} ${dy-8} Q${dx+8} ${dy-9} ${dx+8} ${dy} Q${dx+6} ${dy+7} ${dx-6} ${dy+8}Z`,
        mark: `M${dx-5} ${dy+2} Q${dx} ${dy-5} ${dx+5} ${dy+1}`,
        feather: 2, tool: 'pen', size: 'small', color: 'light', preset: 'Small catchlight',
        copy: `${light.catchlight} Leave the lower amber glow soft.`,
        why: 'A crisp small reflection sits on the wet surface in front of the iris.',
        lookFor: 'One sharp reflection and a softer glow underneath.',
        avoid: 'Adding several equally bright dots around the iris.',
        halfway: 'A small touch sets the location. Widen it into the shape of the reflection.',
        ...(neon ? neonCatchlightPass('Place one icy cyan reflection high on the violet iris. Keep both edge glazes soft.') : {}),
      }),
    ],
  }
}

const variants = ['Female', 'Male'].flatMap(gender => views.flatMap((view, row) =>
  lights.filter(light => gender !== 'Female' || row !== 0 || light.id !== 'daylight')
    .map(light => makeEye(gender, row, light))))

const checkpoints = ['Female', 'Male'].map(gender => {
  const source = variants.find(item => item.key === `eye-${gender.toLowerCase()}-quarter-daylight`)
  const key = `eye-${gender.toLowerCase()}-checkpoint`
  return {...source, key, reference: source.key, checkpoint: true, title: `Eyes checkpoint · ${gender}`,
    intro: 'Paint one three-quarter eye over the prepared brow. Carry the same painting from the lid and iris through the lash strokes and the final catchlight.',
    stages: source.stages.map(item => ({...item, id: item.id.replace(source.key, key)})),
  }
})

export const eyeStudies = [...variants, ...checkpoints]
