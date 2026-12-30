// Chin landmarks measured on the approved angle sheet, framed around the chin and throat.
const poses = [
  {
    id:'front', view:'Front', center:[239,301], scale:1.16,
    face:'M29 145 Q231 110 447 145 C446 225 413 280 371 311 C326 344 274 378 239 379 C202 379 146 345 108 314 C64 280 37 226 29 145Z',
    jaw:'M32 164 C39 232 70 281 108 313 C155 350 205 380 239 380 C274 380 324 347 370 313 C410 281 438 233 445 167',
    turn:'M123 325 C168 355 209 378 239 378 C272 378 312 352 352 327',
    neck:'M107 308 C145 337 207 376 239 376 C274 374 336 344 371 308 C356 373 354 463 382 523 Q245 548 96 523 C121 466 125 389 107 308Z',
    neckEdge:'M109 316 C122 375 127 440 109 501 M370 314 C355 377 355 442 371 499',
    underside:'M111 314 C153 345 208 379 239 379 C274 377 329 344 369 311 C353 380 313 429 259 443 C203 450 153 414 122 374 Q113 353 111 314Z',
    hollow:[239,270,45,15,0],
    hollowMark:'M199 268 Q239 276 279 268',
    undersideMark:'M124 341 C159 374 199 406 241 410 Q305 409 355 344',
    lightMark:'M151 326 C185 338 208 344 239 344 Q278 344 322 324',
    edgeLight:'M133 327 C155 344 184 359 207 369',
    pinkEdge:'M270 372 Q313 353 346 327',
    lightPlane:[239,330,116,70,0], sidePlane:[191,327,105,76,-13],
    anchor:[[239,330],[237,269],[238,378]],
    intro:'Seen from the front, the chin rounds evenly on both sides. Its underside spreads into the throat shadow.',
    undersideCopy:'Follow the curve under the chin. Keep the shadow deepest just under the edge and fade it down the throat.',
    lightCopy:'Lay a broad peach light across the front plane and soften it toward either side.',
    contactCopy:'Glaze a short shadow above the center of the chin’s light. Keep the larger light clear.',
  },
  {
    id:'quarter', view:'¾ front', center:[676,306], scale:1.18,
    face:'M491 150 C587 114 739 112 820 132 Q856 157 851 211 C848 255 829 278 785 305 C734 334 664 366 625 372 C593 377 578 368 559 338 C526 294 492 228 491 150Z',
    jaw:'M494 168 C497 243 527 293 558 338 C579 373 598 378 624 372 C671 365 746 330 797 301 C830 281 842 259 850 227',
    turn:'M553 331 C578 368 595 378 625 372 C661 367 701 350 749 325',
    neck:'M615 370 C695 350 760 316 805 289 Q842 266 850 237 C848 285 839 353 842 416 Q848 478 881 525 C798 554 645 555 574 519 C609 498 624 445 615 370Z',
    neckEdge:'M615 372 C625 427 620 466 586 506 M850 235 C839 302 836 353 842 413 C845 462 855 485 869 501',
    underside:'M615 369 C690 352 763 314 809 285 Q838 263 850 235 C842 301 828 358 789 406 C740 458 669 457 633 406Z',
    hollow:[617,270,35,14,-6],
    hollowMark:'M587 270 Q617 277 646 264',
    undersideMark:'M628 392 C664 412 708 405 754 374 Q796 345 822 303',
    lightMark:'M568 326 C590 344 612 340 637 330 Q674 316 707 302',
    edgeLight:'M554 330 C574 358 594 371 620 372',
    pinkEdge:'M641 366 Q697 350 751 325',
    lightPlane:[620,330,112,67,-21], sidePlane:[588,320,99,70,-14],
    anchor:[[622,327],[615,269],[617,373]],
    intro:'In three-quarter view, the chin sits left of the longer jaw sweep. That sweep opens into a diagonal shadow.',
    undersideCopy:'Start below the offset chin and carry the shadow along the longer jaw. Let it soften as the throat turns away.',
    lightCopy:'Glaze the forward chin first. Follow the longer plane toward the visible jaw with a lighter touch.',
    contactCopy:'Place the small shadow above the part of the chin that projects farthest. Keep it separate from the long jaw turn.',
  },
  {
    id:'side', view:'Side', center:[1095,297], scale:1.21,
    face:'M952 146 Q1104 93 1230 132 C1252 140 1267 179 1253 210 C1240 250 1216 273 1184 296 C1119 341 1050 365 997 369 C970 370 956 351 958 326 C965 294 951 270 947 236 Q942 192 952 146Z',
    jaw:'M949 263 Q968 283 958 321 C954 350 971 370 997 369 C1052 367 1128 339 1184 297 Q1235 263 1250 211',
    turn:'M960 321 C958 351 970 366 994 367 C1032 368 1081 357 1118 338',
    neck:'M995 365 C1058 357 1122 333 1182 295 Q1235 260 1251 211 C1269 259 1270 369 1250 450 Q1234 511 1118 539 Q1138 489 1120 438 C1107 399 1104 358 1077 356 C1054 355 1024 367 995 365Z',
    neckEdge:'M1076 356 C1101 354 1108 390 1122 443 Q1140 487 1123 531',
    underside:'M1011 364 C1078 353 1134 329 1183 295 C1220 269 1241 242 1250 216 C1258 287 1239 354 1191 410 C1155 453 1120 452 1104 401 Q1093 357 1075 358Z',
    hollow:[971,280,21,16,12],
    hollowMark:'M956 278 Q969 283 986 280',
    undersideMark:'M1089 371 C1144 368 1193 331 1231 276',
    lightMark:'M971 331 C1008 347 1049 337 1085 321',
    edgeLight:'M962 317 C960 342 973 362 995 366 Q1018 368 1036 361',
    pinkEdge:'M1045 361 Q1083 353 1124 337',
    lightPlane:[1023,330,92,60,-21], sidePlane:[998,329,89,65,-22],
    anchor:[[1003,331],[971,280],[1004,367]],
    intro:'The side view shows a projecting chin and one long sweep back toward the throat.',
    undersideCopy:'Fit the shadow behind the projecting chin, then carry it up under the slanted jaw. Let it melt back into the neck.',
    lightCopy:'Lay a pale peach plane on the forward chin. Broaden it just above the tip, then taper as the jaw slopes back.',
    contactCopy:'Use a short pass at the inward bend above the tip. Fade it before it reaches the chin’s light.',
  },
  {
    id:'above', view:'Above', center:[1495,299], scale:1.20,
    face:'M1299 145 Q1495 115 1695 145 C1700 230 1669 283 1622 321 C1583 355 1531 398 1499 402 C1463 403 1415 367 1371 326 C1325 284 1306 235 1299 145Z',
    jaw:'M1301 174 C1307 245 1333 293 1374 329 C1420 370 1466 402 1497 403 C1530 403 1580 364 1625 323 C1668 286 1690 237 1694 175',
    turn:'M1385 338 C1427 373 1467 400 1497 402 C1527 402 1566 372 1609 338',
    neck:'M1363 316 C1403 352 1462 398 1498 400 C1532 397 1594 349 1629 315 Q1617 365 1630 416 C1561 449 1434 454 1362 416 Q1371 360 1363 316Z',
    neckEdge:'M1364 322 Q1374 354 1364 390 M1628 321 Q1620 352 1628 390',
    underside:'M1372 325 C1420 368 1466 402 1497 402 C1532 403 1580 361 1625 324 C1615 371 1578 404 1542 419 C1507 436 1473 428 1443 411 Q1397 385 1372 325Z',
    hollow:[1497,341,43,13,0],
    hollowMark:'M1459 339 Q1497 346 1535 339',
    undersideMark:'M1390 354 C1431 389 1467 416 1496 417 Q1541 416 1605 354',
    lightMark:'M1446 365 Q1497 386 1551 362',
    edgeLight:'M1393 344 Q1444 387 1477 397',
    pinkEdge:'M1519 397 Q1560 381 1597 345',
    lightPlane:[1497,367,94,48,0], sidePlane:[1462,363,83,52,-10],
    anchor:[[1497,368],[1497,341],[1498,402]],
    intro:'From above, the front of the chin looks shorter and the throat shadow is tucked under its edge.',
    undersideCopy:'Place a narrow attached shadow just below the shorter contour. Leave most of the neck quiet.',
    lightCopy:'Keep the light compact on the shortened front plane. Blend it sideways without lengthening it down the throat.',
    contactCopy:'Fit a narrow shadow just above the compact front light. Keep the stroke short so the light still shows.',
  },
  {
    id:'below', view:'Below', center:[1924,293], scale:1.12,
    face:'M1765 207 C1801 148 1864 123 1927 121 C1999 119 2064 152 2091 205 C2119 258 2133 315 2100 350 C2073 379 2052 361 2024 343 C1992 321 1960 308 1927 309 C1890 307 1863 318 1825 342 C1797 362 1768 377 1748 349 C1720 312 1738 251 1765 207Z',
    jaw:'M1755 224 C1737 262 1725 319 1749 347 C1773 378 1797 361 1827 341 C1858 321 1893 306 1926 309 C1964 306 1998 325 2024 344 C2052 365 2074 379 2100 349 C2129 313 2117 258 2103 222',
    turn:'M1774 354 C1819 344 1867 309 1927 309 C1983 309 2032 347 2074 355',
    neck:'M1758 350 C1788 376 1832 329 1872 318 C1917 302 1941 302 1985 320 C2028 335 2060 377 2093 350 C2065 391 2054 440 2067 521 Q1911 556 1790 525 C1799 474 1796 400 1758 350Z',
    neckEdge:'M1761 352 C1795 390 1802 454 1791 518 M2094 352 C2063 392 2058 464 2067 516',
    underside:'M1772 353 C1817 345 1870 306 1925 309 C1985 307 2029 345 2075 353 C2055 409 2010 457 1944 467 C1876 480 1806 439 1785 385Z',
    hollow:[1927,204,45,15,0],
    hollowMark:'M1886 201 Q1927 210 1968 201',
    undersideMark:'M1802 362 C1848 337 1888 326 1925 326 C1968 327 2014 341 2049 369',
    lightMark:'M1846 270 C1874 247 1900 238 1926 242 Q1971 240 2007 272',
    edgeLight:'M1799 333 C1838 305 1872 294 1904 292',
    pinkEdge:'M1953 292 C1996 303 2028 317 2056 337',
    lightPlane:[1928,256,125,68,0], sidePlane:[1886,264,115,78,-17],
    anchor:[[1925,254],[1927,201],[1927,311]],
    intro:'From below, a shallow curved boundary separates the rounded front of the chin from the broad underside.',
    undersideCopy:'Lay a broad shade under the shallow curve. Soften toward the throat and leave the rounded front plane above it visible.',
    lightCopy:'Glaze a small, rounded light on the front of the chin above the curve. Keep it broad enough to read beside the shaded underside.',
    contactCopy:'Place the small shadow high on the front plane where the skin dips inward. Leave space between it and the underside shade.',
  },
]

const lights = [
  {id:'daylight', title:'Daylight', background:'#fce7d8', skin:'#f7cdbb', turn:'#e6a19a', shadow:'#c9879d',
    light:'#ffe1c8', hollowShade:'#d99395', edge:'#bd7e75', names:['Warm peach','Muted mauve','Pale peach','Soft rose shadow','Warm chin edge']},
  {id:'side-light', title:'Side light', background:'#493238', skin:'#cb9284', turn:'#a97477', shadow:'#825165',
    light:'#edb58d', hollowShade:'#704352', edge:'#9c626a', names:['Warm rose peach','Plum rose','Lit apricot','Soft wine rose','Warm turned edge']},
  {id:'rim-light', title:'Rim light', background:'#302538', skin:'#936b79', turn:'#805568', shadow:'#583d59',
    light:'#bb8a82', hollowShade:'#452b43', edge:'#b77b72', rim:'#ffc483',
    names:['Muted rose','Deep plum','Quiet warm light','Plum rose','Soft edge rose']},
  {id:'neon', title:'Neon', background:'#26203b', skin:'#927096', turn:'#795889', shadow:'#523963',
    light:'#8fb0c4', hollowShade:'#442d54', edge:'#935b85', rim:'#80dbe8', pink:'#e982b6',
    names:['Violet rose','Deep violet','Cool blue glaze','Violet rose shade','Muted orchid']},
]

const full='M0 0H960V640H0Z'
const fill=(path,color,attrs='')=>`<path d="${path}" fill="${color}" ${attrs}/>`
const stroke=(path,color,width,attrs='')=>`<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${attrs}/>`
const stops=items=>items.map(([offset,color,opacity=1])=>`<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')
const linear=(id,items,direction)=>`<linearGradient id="${id}" ${direction}>${stops(items)}</linearGradient>`
const radial=(id,items)=>`<radialGradient id="${id}">${stops(items)}</radialGradient>`
const blur=(id,sigma)=>`<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="${sigma}"/></filter>`

function createChin(pose,light) {
  const key=`chin-${pose.id}-${light.id}`
  const [cx,cy]=pose.center
  const {scale}=pose
  const point=(x,y)=>[Math.round(480+(x-cx)*scale),Math.round(315+(y-cy)*scale)]
  const path=coordinates=>coordinates.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>point(+x,+y).join(' '))
  const ellipse=([x,y,rx,ry,rotation],id)=>{
    const [px,py]=point(x,y)
    return `<ellipse cx="${px}" cy="${py}" rx="${Math.round(rx*scale)}" ry="${Math.round(ry*scale)}"
      transform="rotate(${rotation} ${px} ${py})" fill="url(#${id})"/>`
  }
  const [baseName,shadowName,lightName,castName,edgeName]=light.names
  const [lit,cast,edge]=pose.anchor.map(location=>point(...location))
  const chinShape=path(pose.face), neckShape=path(pose.neck)
  const side=light.id==='side-light', rim=light.id==='rim-light', neon=light.id==='neon'
  const sideAngle=pose.id==='quarter'||pose.id==='side'
  const [rearX]=point(pose.id==='side'?1258:855,cy)
  const softRight=sideAngle ? `<defs>${linear('chin-right',[[0,'white'],[.30,'white',.92],[1,'white',0]],
    `gradientUnits="userSpaceOnUse" x1="${rearX-96}" x2="${rearX+21}" y1="0" y2="0"`)}
    <mask id="chin-right-mask">${fill(full,'url(#chin-right)')}</mask></defs>` : ''
  const fadeRight=body=>sideAngle?`<g mask="url(#chin-right-mask)">${body}</g>`:body
  const prepared=`${fill(full,light.background)}${softRight}<defs>
    ${linear('chin-face-base',[[0,light.skin,0],[.36,light.skin,.41],[.78,light.skin,.63],[1,light.skin,.76]],'x1="0" x2=".2" y1="0" y2="1"')}
    ${linear('chin-neck-base',[[0,light.turn,.60],[.5,light.skin,.35],[1,light.skin,0]],'x1="0" x2=".14" y1="0" y2="1"')}
    ${linear('chin-jaw-context',[[0,light.edge,0],[.25,light.edge,.26],[.70,light.edge,.43],[1,light.edge,0]],'x1="0" x2=".02" y1="0" y2="1"')}
    ${linear('chin-neck-line',[[0,light.edge,.34],[.62,light.edge,.18],[1,light.edge,0]],'x1="0" x2=".14" y1="0" y2="1"')}
    ${linear('chin-upper-fade',[[0,'white',0],[1,'white']],
      `gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${cast[1]-78}" y2="${cast[1]+25}"`)}
    <mask id="chin-upper-fade-mask">${fill(full,'url(#chin-upper-fade)')}</mask>
    ${blur('chin-face-soft',5)}
  </defs>${fadeRight(
    fill(neckShape,'url(#chin-neck-base)','filter="url(#chin-face-soft)"')+
    stroke(path(pose.neckEdge),'url(#chin-neck-line)',2.7)+
    `<g mask="url(#chin-upper-fade-mask)">${fill(chinShape,'url(#chin-face-base)','filter="url(#chin-face-soft)"')+
      stroke(path(pose.jaw),'url(#chin-jaw-context)',3.2)}</g>`
  )}`
  const underside=`${softRight}<defs>
    ${linear('chin-under',[[0,light.shadow,.94],[.34,light.shadow,.95],[.70,light.shadow,.73],[1,light.shadow,0]],'x1=".33" x2=".54" y1="0" y2="1"')}
    ${blur('chin-under-edge',pose.id==='below'?12:8.2)}
    <clipPath id="chin-neck-mask">${fill(neckShape,'white')}</clipPath>
  </defs>${fadeRight(`<g clip-path="url(#chin-neck-mask)">${fill(path(pose.underside),'url(#chin-under)','filter="url(#chin-under-edge)"')}</g>`)}`
  const [sideX,sideY]=point(...pose.sidePlane)
  const sideGlow=side ? `
    ${linear('chin-side-plane',[[0,light.light,.79],[.33,light.light,.65],[.66,light.light,.37],[1,light.light,0]],
      `gradientUnits="userSpaceOnUse" x1="${sideX-116}" x2="${sideX+177}" y1="${sideY-30}" y2="${sideY+18}"`)}
    ${linear('chin-side-lift',[[0,'white',0],[.45,'white',.37],[.70,'white',.95],[1,'white']],
      `gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${sideY-109}" y2="${sideY+26}"`)}
    <mask id="chin-side-lift-mask">${fill(full,'url(#chin-side-lift)')}</mask>` : ''
  const frontColor=`<defs>${radial('chin-light-plane',[[0,light.light,rim?.41:.89],[.48,light.light,rim?.24:.65],[1,light.light,0]])}
    ${sideGlow}
    <clipPath id="chin-outline-light">${fill(chinShape,'white')}</clipPath>
  </defs><g clip-path="url(#chin-outline-light)">
    ${side ? fill(full,'url(#chin-side-plane)','mask="url(#chin-side-lift-mask)"') : ellipse(pose.lightPlane,'chin-light-plane')}
  </g>`
  const castColor=`<defs>
    ${radial('chin-hollow-color',[[0,light.hollowShade,.81],[.48,light.hollowShade,.49],[1,light.hollowShade,0]])}
  </defs>${ellipse(pose.hollow,'chin-hollow-color')}`
  const softTurn=`<defs>${blur('chin-soft-turn',6.2)}
    ${linear('chin-edge-ramp',[[0,light.turn,0],[.20,light.turn,.48],[.73,light.turn,.44],[1,light.turn,0]],'x1="0" x2="1" y1=".2" y2=".4"')}
  </defs>${stroke(path(pose.turn),'url(#chin-edge-ramp)',14,'filter="url(#chin-soft-turn)"')}`
  const fineTurn=`<defs>
    ${linear('chin-fine-edge',[[0,light.edge,0],[.24,light.edge,.79],[.68,light.edge,.62],[1,light.edge,0]],'x1="0" x2="1" y1=".2" y2=".4"')}
  </defs>${stroke(path(pose.turn),'url(#chin-fine-edge)',2.9)}`
  const rimStroke=(curve,color,id,width)=>`<defs>
    ${linear(id,[[0,color,0],[.24,color,.86],[.69,color,.83],[1,color,0]],'x1="0" x2="1" y1=".14" y2=".55"')}
    ${blur(id+'-soft',5)}
  </defs>${stroke(curve,`url(#${id})`,width+6,`filter="url(#${id}-soft)" opacity=".50"`)}
    ${stroke(curve,`url(#${id})`,width)}`
  const rimLayer=light.rim ? rimStroke(path(pose.edgeLight),light.rim,'chin-rim',rim?3.6:4.1) : ''
  const pinkLayer=neon ? rimStroke(path(pose.pinkEdge),light.pink,'chin-pink',3.9) : ''
  const finishPaint=softTurn+fineTurn+rimLayer+pinkLayer
  const extraActions=[
    {title:'Taper the fine chin contact',tool:'pen',size:'small',color:'accent',preset:edgeName,mark:path(pose.turn),
      copy:'Place the fine overlap where the curved chin meets its shade. Lift toward each end.'},
    ...(light.rim ? [{title:rim?'Catch the narrow amber rim':'Glaze the cyan edge',
      tool:'soft',size:'small',color:'rim',preset:rim?'Amber rim':'Cyan edge light',mark:path(pose.edgeLight),
      copy:rim?'Keep amber on a short exposed edge. Leave the wide front plane subdued.':
        'Place cyan along the exposed edge. Keep a patch of violet between the cyan and pink.'}] : []),
    ...(neon ? [{title:'Reflect pink at the other turn',tool:'soft',size:'small',color:'pink',preset:'Pink reflected edge',
      mark:path(pose.pinkEdge),copy:'Glaze pink over the other short turn. Ease off before the colored lights meet.'}] : []),
  ]
  const half=x=>`M0 0H${x} Q${x+45} 342 ${x+7} 640H0Z`
  const stage=(id,title,fields)=>({id:key+'-'+id,title,zone:full,source:false,tool:'soft',...fields})
  return {
    key, title:`Chin · ${pose.view}`, subject:'Chin', unit:'Face', view:pose.view, lighting:light.title, intro:pose.intro,
    authoredStages:true, preparedBackdrop:prepared, background:light.background,
    base:light.skin, shadow:light.shadow, light:light.light, accent:light.edge,
    colorLabels:{base:baseName,shadow:shadowName,light:lightName,accent:edgeName},
    swatches:[
      {id:'cast',color:light.hollowShade,label:castName},
      {id:'turn',color:light.turn,label:'Soft turning midtone'},
      ...(light.rim?[{id:'rim',color:light.rim,label:rim?'Amber rim':'Cyan edge light'}]:[]),
      ...(neon?[{id:'pink',color:light.pink,label:'Pink reflected edge'}]:[]),
    ],
    outline:path(pose.turn), lines:[path(pose.lightMark),path(pose.hollowMark)],
    landmarks:[
      ['Front plane',184,lit[1],...lit],
      ['Shallow dip',803,cast[1]-22,...cast],
      ['Chin turn',803,edge[1]+24,...edge],
    ],
    stages:[
      stage('underside','Shade beneath the chin',{
        previewPaint:underside, mark:path(pose.undersideMark), partial:half(edge[0]+36), feather:19,
        size:'large',color:'shadow',preset:shadowName,copy:pose.undersideCopy,
        why:'The projecting chin turns away and blocks light from reaching the skin beneath it.',
        lookFor:'One attached shade that gets quieter toward the throat.',
        avoid:'Making a detached stripe or sharpening the lower edge.',
        finishedWhen:'The underside follows the turn and fades away from it.',
        halfway:'The first part of the underside is shaded. Carry the color along the turn and ease pressure as you go.',
      }),
      stage('front','Light the front of the chin',{
        previewPaint:frontColor,mark:path(pose.lightMark),partial:half(lit[0]+10),feather:17,
        size:'large',color:'light',preset:lightName,
        copy:pose.lightCopy+(side?' Keep the left broader and warmer, and let the right side stay in plum rose.':
          rim?' Keep this front light subdued. The narrow amber edge comes later.':
            neon?' Keep the glow cool and soft before adding the two edge colors.':''),
        why:'The chin faces the light most directly along its front plane.',
        lookFor:side?'A broad apricot plane focused toward the left.':'A small, soft light separate from the shaded underside.',
        avoid:'Tracing the outside of the chin with the broad light.',
        finishedWhen:'The front plane looks rounded and the turn under it remains clear.',
        halfway:'The forward patch catches the light. Blend out through the rest of the plane.',
      }),
      stage('lip-shadow','Shade the shallow dip above the chin',{
        previewPaint:castColor,mark:path(pose.hollowMark),partial:half(cast[0]+7),feather:6,
        size:'medium',color:'cast',preset:castName,copy:pose.contactCopy,
        why:'A small shadow shows the skin dipping inward just above the chin’s light.',
        lookFor:'A short, soft shadow separated from the underside shadow by the lit chin.',
        avoid:'Spreading the small shadow into the front light.',
        finishedWhen:'The small shadow follows the dip and fades into the skin.',
        halfway:'The first part of the short shadow is set. Finish the curve and lift at the edge.',
      }),
      stage('turn','Refine the turning edge',{
        previewPaint:finishPaint,halfwayPaint:softTurn,mark:path(pose.turn),
        size:'medium',color:'turn',preset:'Soft turning glaze',
        copy:'Feather the transition where the chin rolls away from the light. Keep the front light broad and the underside soft.',
        why:'The change of value turns the chin into depth without a drawn border around the whole face.',
        lookFor:rim?'A narrow amber edge beside the quiet broad plane.':'A soft turn with a short, tapered contact.',
        avoid:'Tracing every part of the jaw at the same width.',
        finishedWhen:'The chin turns smoothly into shade and the small edge marks are tapered.',
        halfway:'The first half of the transition is blended. Finish the turn and place the small edge touches.',
        extraActions,
      }),
    ],
    painted:[underside,frontColor,castColor,finishPaint],
  }
}

const variants=poses.flatMap(pose=>lights
  .filter(light=>pose.id!=='front'||light.id!=='daylight')
  .map(light=>createChin(pose,light)))
const source=variants.find(item=>item.key==='chin-quarter-daylight')
const key='chin-checkpoint'
const checkpoint={...source,key,reference:source.key,checkpoint:true,title:'Chin checkpoint',
  intro:'Carry one three-quarter chin through the underside, front light, shallow dip and fine turn. Keep the neck quiet.',
  stages:source.stages.map(step=>({...step,id:step.id.replace(source.key,key)}))}
export const chinStudies=[...variants,checkpoint]
