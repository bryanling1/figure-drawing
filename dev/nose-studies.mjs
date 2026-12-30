// Art and teaching marks use the same coordinates measured on the approved
// five-view sheet. Only forms visible in the view have line and paint paths.
const poses = [
  {
    id:'front', title:'Front', center:[261,303], scale:1.17,
    guides:[
      'M211 145 C206 204 185 267 151 318',
      'M311 145 C315 207 337 265 371 317',
      'M145 319 C117 359 99 384 101 410 C104 445 132 462 169 471',
      'M377 318 C402 353 422 382 422 410 C419 442 396 459 355 471',
      'M230 394 Q256 407 292 394',
    ],
    mass:'M185 83 C173 169 184 241 148 300 C122 341 96 370 99 408 C97 449 135 471 172 478 C206 493 229 500 262 498 C297 497 333 486 364 475 C404 462 426 441 424 403 C419 366 391 323 372 288 C347 237 344 157 331 83Z',
    tip:'M135 366 C165 328 213 328 247 325 C284 318 340 329 374 354 C402 367 426 392 420 421 C414 450 386 466 349 473 C321 477 290 473 264 468 C232 474 203 477 169 473 C127 467 100 439 101 412 Q100 386 135 366Z',
    shade:'M102 406 C130 429 179 412 218 408 Q263 430 307 412 C352 410 395 429 423 408 C422 455 367 478 334 511 Q263 571 193 515 C153 481 108 467 102 406Z',
    cast:[264,495,152,74], body:[261,352,78,88],
    planes:[[196,235,87,187,24],[327,238,88,188,-24]],
    leftWings:'M106 414 Q112 449 163 468', rightWings:'M417 414 Q408 451 358 467',
    bridge:'M262 113 Q261 217 261 309', bridgePaint:'M258 91 C254 174 255 244 260 302 Q265 284 266 252 C268 192 270 126 268 91Z',
    glint:'M261 335 C254 341 247 354 249 363 Q259 382 271 368 C278 358 269 340 261 335Z',
    tipStroke:'M169 371 C202 345 248 356 264 355 Q316 349 353 377',
    underStroke:'M120 433 C166 465 216 444 261 470 Q320 454 400 432',
    blue:'M188 197 C179 257 154 305 128 344 Q105 384 110 405',
    pink:'M332 199 C343 260 373 312 398 351 Q424 394 413 425',
    openings:[
      ['M156 431 C179 411 218 433 235 466 C212 448 189 436 169 440 Q150 447 156 431Z','M161 437 C181 427 211 436 231 461'],
      ['M370 432 C352 413 311 432 293 465 C316 447 342 435 360 440 Q377 447 370 432Z','M367 438 C346 427 318 437 296 461'],
    ],
    points:[[262,191],[260,354],[391,413],[264,489]],
    intro:'In front view, the raised bridge opens into a central tip and two rounded wings.',
    block:'Glaze both sides of the bridge. Widen each pass as it approaches the wings, leaving a soft light strip down the middle.',
    join:'Round the central tip with one peach pass. Let both wings overlap it rather than painting three separate circles.',
    under:'Connect the warm turn below the tip and both wings. Let the cooler shade fade beneath the middle.',
  },
  {
    id:'quarter', title:'¾ front', center:[693,305], scale:1.20,
    guides:[
      'M665 144 C649 217 621 280 589 320',
      'M784 142 C797 218 791 266 815 322',
      'M591 317 C570 343 545 380 548 412 Q552 449 596 473',
      'M818 321 C832 353 845 385 839 415 C835 449 812 467 761 481',
      'M598 392 C619 404 642 404 666 387',
    ],
    mass:'M654 78 C646 162 636 227 606 281 C584 319 550 351 548 399 C540 447 572 472 619 485 Q690 511 758 485 C802 475 833 449 839 414 C847 372 819 326 805 285 C793 244 795 155 775 78Z',
    tip:'M577 351 C601 323 631 321 659 325 C691 322 720 319 749 330 C786 340 814 356 830 385 C845 419 821 450 788 465 Q727 490 683 472 C639 477 606 477 570 452 C542 431 540 384 577 351Z',
    shade:'M549 410 C578 431 607 417 642 410 C682 409 711 433 747 424 C782 417 807 426 839 406 C833 454 791 481 750 512 C720 535 663 546 626 516 C592 489 556 467 549 410Z',
    cast:[691,494,136,77], body:[620,352,62,80],
    planes:[[606,227,75,184,29],[757,226,82,196,-13]],
    leftWings:'M553 408 Q552 445 597 471', rightWings:'M833 415 Q818 464 764 480',
    bridge:'M727 112 C712 179 682 251 639 318', bridgePaint:'M722 85 C709 168 676 258 641 311 Q634 322 633 332 C671 298 710 225 729 159 Q746 103 738 84Z',
    glint:'M630 331 C619 333 608 344 606 357 C603 369 609 377 620 371 C634 362 642 337 630 331Z',
    tipStroke:'M570 389 C590 353 624 344 654 358 Q705 363 756 381',
    underStroke:'M559 428 C592 469 643 460 683 478 Q755 494 817 441',
    blue:'M671 141 C651 239 614 282 583 327 Q551 367 551 409',
    pink:'M785 179 C800 248 795 273 818 337 Q842 387 832 419',
    openings:[
      ['M561 434 C569 434 581 453 601 473 C579 462 566 448 561 434Z','M565 439 Q577 457 596 469'],
      ['M657 460 C670 436 717 425 746 439 C764 449 762 459 745 453 C710 440 686 453 667 466 Q655 472 657 460Z','M661 462 C682 440 726 434 751 449'],
    ],
    points:[[691,207],[622,353],[808,423],[686,496]],
    intro:'The tip shifts left in three-quarter view. One wing turns fully toward you while the far opening is a thin sliver.',
    block:'Follow the bridge down to the left. Keep the right side plane broader and the far wing narrower beside the tip.',
    join:'Round the left-shifted tip into the narrow far wing, then carry the peach across the wider near wing.',
    under:'Glaze a short turn under the far wing and a longer shadow below the near wing. Follow the angled base.',
  },
  {
    id:'side', title:'Side', center:[1083,301], scale:1.22,
    guides:[
      'M1139 151 C1121 232 1067 293 998 343',
      'M1000 342 C971 363 950 387 957 415 Q962 453 1019 481',
      'M1187 270 C1190 317 1191 346 1208 378 C1221 414 1218 440 1194 461 Q1163 483 1122 484',
      'M999 391 C1011 406 1032 410 1061 407',
    ],
    mass:'M1139 74 C1135 145 1118 212 1078 263 C1041 312 984 337 962 381 C945 418 962 450 999 472 C1031 491 1059 495 1091 501 C1130 501 1175 483 1202 456 C1227 430 1221 397 1207 367 C1193 334 1190 296 1191 252 Q1185 139 1186 74Z',
    tip:'M981 362 C1006 342 1044 330 1074 344 Q1149 344 1199 372 C1224 395 1223 432 1202 453 C1177 480 1132 490 1071 486 C1026 486 972 459 961 430 Q945 396 981 362Z',
    shade:'M958 411 C994 434 1034 418 1074 431 Q1147 450 1216 413 C1217 458 1180 479 1149 508 Q1106 552 1066 521 C1045 499 1006 481 982 456 Q962 438 958 411Z',
    cast:[1103,491,115,77], body:[997,360,62,74],
    planes:[[1059,235,79,174,35],[1158,236,68,170,-7]],
    leftWings:'M958 413 Q969 453 1019 478', rightWings:'M1214 414 Q1207 453 1170 468',
    glint:'M1014 339 C999 338 985 350 981 359 C973 375 985 378 997 370 Q1012 359 1014 339Z',
    tipStroke:'M972 389 C995 367 1024 365 1067 386 Q1123 397 1158 389',
    underStroke:'M974 440 Q1035 475 1090 476 C1135 485 1180 468 1201 441',
    blue:'M1124 192 C1107 247 1057 297 1007 340 Q959 373 960 409',
    pink:'M1188 228 C1191 291 1189 329 1205 369 Q1220 401 1210 431',
    openings:[
      ['M1026 450 C1042 438 1094 443 1119 469 Q1125 476 1115 473 C1091 460 1062 457 1042 463 Q1019 467 1026 450Z','M1031 456 C1055 447 1094 451 1116 471'],
    ],
    points:[[1102,246],[995,356],[1190,415],[1103,499]],
    intro:'The bridge slopes forward into the tip. Only the near nostril is visible from this side.',
    block:'Follow the long, slanted bridge into the tip. Keep the broad side plane behind the projecting edge.',
    join:'Glaze the projecting tip first, then carry the color back into the single near wing.',
    under:'Set a connected shadow under the projecting tip and the broad near side. Let it turn into the skin below.',
  },
  {
    id:'above', title:'Above', center:[1522,305], scale:1.20,
    guides:[
      'M1480 145 C1473 200 1454 258 1436 308',
      'M1570 145 C1578 202 1594 260 1614 308',
      'M1437 306 C1419 347 1406 377 1414 413 C1423 453 1453 490 1494 510',
      'M1613 306 C1629 348 1640 382 1631 415 C1621 460 1591 492 1552 509',
      'M1460 481 C1491 516 1543 529 1582 488',
    ],
    mass:'M1467 80 C1460 150 1467 174 1450 252 C1439 307 1405 347 1410 395 C1416 449 1446 485 1480 507 C1512 533 1561 526 1588 495 C1617 464 1630 439 1634 391 C1638 342 1612 299 1603 253 C1585 176 1585 111 1576 80Z',
    tip:'M1436 366 C1454 335 1484 347 1520 355 C1557 339 1597 352 1617 381 C1634 407 1622 441 1601 470 C1582 498 1554 515 1525 519 C1482 519 1451 489 1430 452 Q1407 412 1436 366Z',
    shade:'M1419 412 C1448 455 1480 471 1521 474 C1563 467 1600 449 1627 409 C1610 460 1597 494 1561 528 C1538 553 1504 553 1475 527 C1445 506 1422 466 1419 412Z',
    cast:[1524,505,101,69], body:[1521,420,66,84],
    planes:[[1459,237,66,175,14],[1586,239,66,178,-14]],
    leftWings:'M1422 424 C1434 463 1457 491 1482 504', rightWings:'M1627 424 Q1611 473 1576 501',
    bridge:'M1520 112 Q1524 242 1521 364', bridgePaint:'M1511 86 C1515 198 1514 280 1520 360 Q1527 314 1529 239 Q1534 143 1534 87Z',
    glint:'M1522 408 C1513 412 1506 433 1509 445 C1513 461 1532 462 1537 444 Q1541 428 1522 408Z',
    tipStroke:'M1426 410 C1457 392 1487 408 1521 414 Q1560 397 1616 406',
    underStroke:'M1428 442 C1459 480 1488 500 1521 505 Q1572 498 1615 442',
    blue:'M1474 151 C1460 236 1450 281 1430 340 Q1411 389 1424 430',
    pink:'M1579 155 C1581 234 1595 278 1616 337 Q1641 389 1621 434',
    aboveRim:'M1440 469 C1468 498 1494 519 1523 519 C1555 518 1584 494 1605 469',
    openings:[],
    points:[[1521,205],[1521,435],[1611,411],[1523,516]],
    intro:'Seen from above, the bridge stretches into a rounded tip that covers the nostrils.',
    block:'Lay in the long top planes. Keep your pale band centered and narrow toward the end.',
    join:'Bring the lower planes into a rounded tip. Keep the wings quiet because they turn away below it.',
    under:'Keep the shadow under the bowed lower silhouette. Soften both sides into the skin to preserve the top-down angle.',
  },
  {
    id:'below', title:'Below', center:[1929,370], scale:1.26, verticalCenter:302,
    guides:[
      'M1842 296 C1870 259 1904 241 1929 244 Q1972 247 2016 295',
      'M1818 333 C1788 363 1753 400 1754 429 Q1753 459 1794 477',
      'M2039 325 C2073 361 2103 395 2107 429 Q2109 460 2067 478',
      'M1930 373 Q1936 411 1930 474',
    ],
    mass:'M1752 422 C1760 383 1800 350 1833 312 C1866 274 1890 235 1929 238 C1977 238 2010 283 2043 323 C2080 367 2105 393 2107 426 C2114 461 2088 482 2048 488 C2007 501 1973 495 1928 501 C1878 499 1822 498 1786 484 Q1748 469 1752 422Z',
    tip:'M1796 381 C1836 345 1863 323 1887 300 C1908 277 1947 275 1968 298 C2006 334 2040 343 2065 379 C2093 404 2111 429 2102 452 C2090 479 2046 485 2012 475 C1974 459 1955 447 1931 451 C1900 447 1877 469 1848 475 C1811 488 1764 474 1755 447 Q1749 420 1796 381Z',
    shade:'M1759 438 C1784 457 1834 452 1866 429 C1886 417 1904 396 1929 407 C1958 400 1974 427 1998 441 Q2041 460 2105 437 C2099 471 2067 498 2038 507 C2007 525 1970 539 1929 541 C1883 542 1835 518 1804 504 C1780 486 1762 466 1759 438Z',
    cast:[1932,490,167,64], body:[1929,274,77,64],
    planes:[[1847,329,84,73,-33],[2012,334,87,78,32]],
    leftWings:'M1759 439 Q1766 470 1811 481', rightWings:'M2102 442 Q2092 475 2051 485',
    glint:'M1914 253 C1920 246 1936 246 1944 254 Q1956 265 1941 270 Q1924 274 1912 268 Q1906 260 1914 253Z',
    tipStroke:'M1830 353 C1866 318 1902 295 1929 288 C1957 290 1990 316 2023 354',
    underStroke:'M1770 453 Q1822 484 1864 462 Q1897 442 1928 446 C1961 437 1990 461 2012 466 Q2062 484 2094 450',
    blue:'M1890 270 C1856 294 1827 336 1797 365 Q1761 401 1761 431',
    pink:'M1969 270 C2007 296 2035 337 2064 370 Q2101 408 2101 437',
    openings:[
      ['M1797 438 C1808 408 1834 379 1854 375 C1880 368 1888 393 1890 428 Q1889 453 1881 470 C1856 456 1810 471 1799 453 Q1794 447 1797 438Z','M1804 441 C1813 412 1837 389 1856 382 Q1881 372 1885 430'],
      ['M2062 439 C2050 407 2025 381 2006 376 C1981 368 1974 393 1970 427 Q1971 450 1980 470 C2004 458 2051 470 2061 454 Q2066 447 2062 439Z','M2058 441 C2048 415 2025 389 2005 383 Q1981 374 1976 431'],
    ],
    points:[[1929,283],[1848,398],[2073,422],[1929,485]],
    intro:'From below, the bridge is hidden and you see both nostrils from underneath. The tip sits above the openings as a small cap.',
    block:'Block the short cap and the broad base. Let the wings spread out instead of extending a bridge upward.',
    join:'Keep the raised tip compact at the top and blend it down into the wide wings.',
    under:'Glaze the shared base beneath both wings. Leave a broad warm middle between the places where openings will go.',
  },
]

const lights = [
  {
    id:'daylight', title:'Daylight', bg:'#fce7d8',
    colors:['#fac8ba','#f6b8b1','#da9bb2','#b95148','#fff2dc','#fcefda'],
    names:['Warm peach','Wing rose','Lilac rose','Brick rose','Ivory tip light','Pale bridge light'],
    edge:'#e49590', cast:'#dba5bc', hill:'#fce3d0',
    lightCopy:'Place a small ivory mark where the tip faces the daylight. Lift before the reflection becomes a long streak.',
  },
  {
    id:'side-light', title:'Side light', bg:'#493238',
    colors:['#cc8b7c','#b57777','#885568','#62404e','#ffd6a7','#f6b282'],
    names:['Ochre rose','Warm ochre','Plum rose','Deep wine','Warm apricot light','Apricot glaze'],
    edge:'#864e58', cast:'#392533', hill:'#f6b28b',
    lightCopy:'Place the apricot reflection on the lit portion of the tip. Keep the far side quieter in plum rose.',
  },
  {
    id:'rim-light', title:'Rim light', bg:'#302538',
    colors:['#946173','#85566c','#6b435f','#492939','#ffce89','#e9a76c'],
    names:['Muted rose','Muted violet rose','Deep plum','Black cherry','Pale amber light','Golden rim'],
    edge:'#cc846a', cast:'#26182e', hill:'#bd857e',
    lightCopy:'Touch pale amber to the tip where the rim rolls toward the light. Keep the broad front plane subdued.',
  },
  {
    id:'neon', title:'Neon', bg:'#26203b',
    colors:['#986a9a','#986699','#624582','#41274f','#bceff4','#74dbe9'],
    names:['Violet rose','Cool mauve','Blue violet','Deep plum','Icy tip light','Cyan light'],
    edge:'#bb669d', cast:'#201732', hill:'#b080b4', pink:'#ec75b9',
    lightCopy:'Place a tiny icy cyan reflection on the tip. Leave enough violet around it for the two edge lights to stay separate.',
  },
]

const bounds = 'M0 0H960V640H0Z'
const pathTag = (d, props) => `<path d="${d}" ${props}/>`
const fill = (d,color,props='') => pathTag(d,`fill="${color}" ${props}`)
const stroke = (d,color,width,props='') => pathTag(d,
  `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${props}`)
const blur = (id,deviation) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="${deviation}"/></filter>`
const stops = colors => colors.map(([offset,color,opacity=1]) =>
  `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')
const linear = (id,colors,dir) => `<linearGradient id="${id}" ${dir}>${stops(colors)}</linearGradient>`
const radial = (id,colors) => `<radialGradient id="${id}">${stops(colors)}</radialGradient>`

function frame(pose) {
  const [cx,cy]=pose.center
  const s=pose.scale
  const point=(x,y)=>[Math.round(480+(x-cx)*s),
    Math.round((pose.verticalCenter??320)+(y-cy)*s)]
  return {
    point,
    path:d=>d.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>point(+x,+y).join(' ')),
    oval:([x,y,rx,ry,angle=0],id)=>{
      const [px,py]=point(x,y)
      return `<ellipse cx="${px}" cy="${py}" rx="${Math.round(rx*s)}" ry="${Math.round(ry*s)}"
        fill="url(#${id})" transform="rotate(${angle} ${px} ${py})"/>`
    },
  }
}

function makeNose(pose, light) {
  const [base, wing, shadow, accent, specular, edgeLight] = light.colors
  const [baseName, wingName, shadowName, accentName, specularName, edgeName] = light.names
  // Keep the existing IDs so progress for this artwork still opens in place.
  const key=`nose-female-${pose.id}-${light.id}`
  const {point,path,oval}=frame(pose)
  const mass=path(pose.mass), tip=path(pose.tip), shade=path(pose.shade)
  const reflected=light.id==='rim-light'||light.id==='neon'
  const daylight=light.id==='daylight'
  const below=pose.id==='below', above=pose.id==='above'
  const foldColor=daylight ? light.edge : shadow
  const bridge=pose.bridge&&path(pose.bridge)
  const blue=path(pose.blue), pink=path(pose.pink)
  const wingMarks=[path(pose.leftWings),path(pose.rightWings)]
  const openings=pose.openings.map(([shape,mark])=>[path(shape),path(mark)])
  const bodyMark=path(pose.tipStroke)
  const underMark=path(pose.underStroke)
  const pointOnTip=point(...pose.body)
  const openingMark=openings[0]?.[1]
  const contour=above ? path(pose.aboveRim) : undefined
  const stage=(id,title,details)=>({id:key+'-'+id,title,zone:bounds,source:false,...details})
  const clip=(name,d)=>`<clipPath id="${name}">${fill(d,'white')}</clipPath>`
  const bridgeMask=below ? '' : `
    ${linear('nose-root-fade',[[0,'white',0],[1,'white']], 'gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="35" y2="243"')}
    <mask id="nose-root-mask">${fill(bounds,'url(#nose-root-fade)')}</mask>`
  const blockPaint=`<defs>
    ${linear('nose-mass',[[0,light.bg,0],[below ? .02 : .17,base,below ? .5 : .26],[.52,base,daylight ? .78 : .96],[1,wing,.73]],
      'x1="0" x2=".68" y1="0" y2="1"')}
    ${radial('nose-plane',[[0,wing,daylight ? .52 : .76],[.53,base,.47],[1,base,0]])}
    ${radial('nose-lift',[[0,light.hill,.47],[.54,light.hill,.27],[1,light.hill,0]])}
    ${clip('nose-plane-clip',mass)} ${blur('nose-mass-edge',below ? 9 : 8)} ${bridgeMask}
  </defs>
  <g ${below ? '' : 'mask="url(#nose-root-mask)"'}>
    ${fill(mass,'url(#nose-mass)','filter="url(#nose-mass-edge)"')}
    <g clip-path="url(#nose-plane-clip)">
      ${pose.planes.map(item=>oval(item,'nose-plane')).join('')}
      ${below ? '' : oval([pose.body[0],pose.body[1]-93,49,147],'nose-lift')}
    </g>
  </g>`
  const tipPaint=`<defs>
    ${linear('nose-tip',[[0,base,0],[.28,base,.72],[.72,base,.95],[1,wing,.59]],'x1="0" x2=".76" y1="0" y2="1"')}
    ${radial('nose-body',[[0,light.hill,.98],[.52,light.hill,.77],[1,light.hill,0]])}
    ${blur('nose-tip-edge',6.5)}${clip('nose-tip-clip',mass)}
  </defs><g clip-path="url(#nose-tip-clip)">
    ${fill(tip,'url(#nose-tip)','filter="url(#nose-tip-edge)"')}
    ${oval(pose.body,'nose-body')}
  </g>`
  const shadowPaint=`<defs>
    ${radial('nose-cast',[[0,light.cast,.85],[.53,light.cast,.52],[1,light.cast,0]])}
    ${linear('nose-under',[[0,wing,0],[.22,wing,.66],[.57,shadow,.95],[1,shadow,0]],'x1="0" x2=".19" y1="0" y2="1"')}
    ${linear('nose-edge',[[0,foldColor,0],[.37,foldColor,.67],[.71,foldColor,.51],[1,foldColor,0]],'x1="0" x2=".57" y1="0" y2="1"')}
    ${blur('nose-under-edge',below ? 12 : 8)}
  </defs>
  ${oval(pose.cast,'nose-cast')}
  ${fill(shade,'url(#nose-under)','filter="url(#nose-under-edge)"')}
  ${above ? '' : wingMarks.map(mark=>stroke(mark,'url(#nose-edge)',5)).join('')}`
  const openingLayer = openingShapes => `<defs>
    ${linear('nose-opening',below ?
      [[0,accent,.98],[.38,accent,.92],[.66,shadow,.53],[1,shadow,0]] :
      [[0,accent,.98],[.39,accent,.94],[1,accent,.78]],'x1="0" x2=".18" y1="0" y2="1"')}
  </defs>${openingShapes.map(([shape])=>fill(shape,'url(#nose-opening)')).join('')}`
  const foldLayer=(mark,opacity)=>`<defs>
    ${linear('nose-fold',[[0,foldColor,0],[.28,foldColor,opacity],[.70,foldColor,opacity],[1,foldColor,0]],'x1="0" x2="1"')}
  </defs>${stroke(mark,'url(#nose-fold)',5.5)}`
  const detailPaint=above ? foldLayer(contour,.94) : openingLayer(openings)
  const halfwayDetail=above ? foldLayer(path('M1440 469 C1468 498 1494 519 1523 519'),.92) :
    openingLayer(openings.length===1 ? [[path('M1026 450 C1042 438 1066 442 1087 452 Q1064 452 1042 463 Q1019 467 1026 450Z')]] : openings.slice(0,1))
  const bridgeLayer=bridge ? `<defs>
    ${linear('nose-bridge-light',[[0,edgeLight,0],[.38,edgeLight,daylight ? .48 : .52],[.74,edgeLight,.44],[1,edgeLight,0]],'x1="0" x2=".22" y1="0" y2="1"')}
    ${blur('nose-bridge-edge',1.7)}${clip('nose-bridge-clip',mass)}
    </defs><g clip-path="url(#nose-bridge-clip)">${fill(path(pose.bridgePaint),'url(#nose-bridge-light)','filter="url(#nose-bridge-edge)"')}</g>` : ''
  const edgeLayer=color=>`<defs>
    ${linear('nose-rim-cyan',[[0,color,0],[.34,color,.92],[.79,color,.84],[1,color,0]],'x1="0" x2=".45" y1="0" y2="1"')}
    ${blur('nose-rim-bloom',6)}
  </defs>
  ${stroke(blue,'url(#nose-rim-cyan)',14,'opacity=".60" filter="url(#nose-rim-bloom)"')}
  ${stroke(blue,'url(#nose-rim-cyan)',3.5)}`
  const pinkLayer=light.pink ? `<defs>
    ${linear('nose-rim-pink',[[0,light.pink,0],[.37,light.pink,.83],[.80,light.pink,.74],[1,light.pink,0]],'x1="0" x2=".45" y1="0" y2="1"')}
    ${blur('nose-pink-bloom',6)}
  </defs>
  ${stroke(pink,'url(#nose-rim-pink)',14,'opacity=".60" filter="url(#nose-pink-bloom)"')}
  ${stroke(pink,'url(#nose-rim-pink)',3.5)}` : ''
  const tipGlint=fill(path(pose.glint),specular,'opacity=".91"')
  const finishPaint=bridgeLayer+(reflected ? edgeLayer(edgeLight) : '')+pinkLayer+tipGlint
  const finalHalfway=reflected ? edgeLayer(edgeLight) : bridgeLayer||
    fill(path(pose.glint),specular,'opacity=".42"')
  const partialLeft = pointOnTip[0]+27
  const halfwayPlanes=`M0 0L${partialLeft} 0 Q${partialLeft+16} 285 ${partialLeft-14} 385 L${partialLeft-8} 640H0Z`
  const middleShade=point(...pose.cast)
  const halfwayShadow=`M0 0H${middleShade[0]+10} Q${middleShade[0]+30} ${middleShade[1]} ${middleShade[0]-14} 640H0Z`
  const detailCopy=above ? 'Glaze the bowed turn just beneath the tip. Let both ends fade into the wings without carving openings.' :
    below ? 'Place the near-left opening as a broad shape with a higher inner edge. Deepen the top and let the lower end soften into the base.' :
    openings.length===1 ? 'Start at the wide end of the visible opening under the near wing, then lift as the stroke tapers back.' :
    pose.id==='quarter' ? 'Place the far opening as a short sliver tucked under the turned-away wing. Lift as it wraps behind the tip.' :
    'Use a small pen to shape the first opening. Press at the wing and lift toward the center of the nose.'
  const secondOpening = openings.length>1 ? {
    title:below?'Shape the right opening':pose.id==='quarter'?'Taper the near opening':'Taper the right opening',
    color:'accent',tool:below?'soft':'pen',size:below?'medium':'small',preset:accentName,mark:openings[1][1],
    copy:below?'Lay in the right recess with a dark top and soft lower edge. Leave warm color along the center strip.':
      pose.id==='quarter'?'Paint the wider near opening beneath its wing. Turn it in toward the tip and taper with lighter pressure.':
      'Round the right opening at its wing and lift toward the middle. Keep the two curves separate.',
  } : undefined
  const finalAccent={
    title:'Place the tip glint',color:'light',tool:'pen',size:'small',preset:specularName,mark:path(pose.glint),
    copy:light.lightCopy,
  }
  const finishFirst=reflected ? {
    mark:blue,color:'edge', tool:'soft', preset:edgeName,
    copy:`Brush ${edgeName.toLowerCase()} along the exposed left turn. Let the light fall away as the edge turns under.`,
  } : bridge ? {
    mark:bridge,color:'edge',tool:'soft',preset:edgeName,
    copy:'Glaze a thin light down the raised bridge. Leave a short break before the tip.',
  } : {
    mark:path(pose.glint),color:'light',tool:'pen',preset:specularName,copy:light.lightCopy,
  }
  const finishRefinements=[
    ...(reflected&&bridge ? [{title:'Glaze the raised bridge',color:'edge',tool:'soft',size:'small',preset:edgeName,mark:bridge,
      copy:'Glaze a soft light where the raised bridge turns into the lit edge. Keep it quieter than the tip.'}] : []),
    ...(light.pink ? [{title:'Catch pink on the right turn',color:'pink',tool:'soft',size:'small',preset:'Pink reflected light',
      mark:pink,copy:'Pull a narrow pink glow over the right-facing turn. Stop before it meets the cyan.'}] : []),
    ...(bridge||reflected ? [finalAccent] : []),
  ]
  return {
    key, subject:'Nose', view:pose.title, unit:'Face', lighting:light.title,
    title:`Nose · ${pose.title}`, intro:pose.intro,
    authoredStages:true, background:light.bg, base, shadow, light:specular, accent,
    colorLabels:{base:baseName,shadow:shadowName,light:specularName,accent:accentName},
    swatches:[
      {id:'wing',color:wing,label:wingName}, {id:'edge',color:edgeLight,label:edgeName},
      ...(above&&daylight ? [{id:'fold',color:foldColor,label:'Rosy edge'}] : []),
      ...(light.pink ? [{id:'pink',color:light.pink,label:'Pink reflected light'}] : []),
    ],
    outline:path(pose.guides[0]), lines:[...pose.guides.slice(1).map(path),...openings.map(([,mark])=>mark)],
    landmarks:pose.points.map((location,index)=>{
      const [x,y]=point(...location)
      return [[below?'Tip cap':'Bridge',below?'Open underside':'Rounded tip','Wing','Underturn'][index],index%2?220:760,y+(index===3?47:-14),x,y]
    }),
    stages:[
      stage('bridge',below?'Block the tip cap and base':'Lay in the bridge planes',{
        previewPaint:blockPaint, mark:pose.guides.slice(0,2).map(path), partial:halfwayPlanes, feather:16,
        tool:'soft',size:'large',color:'base',preset:baseName,
        copy:pose.block,why:'The largest planes establish the direction before smaller edges and lights.',
        lookFor:below?'A small cap above a wide base.':'A clear bridge with softened side planes.',
        avoid:'Tracing the outer boundary with a hard stroke.',
        finishedWhen:'The large planes join softly and the view reads clearly.',
        halfway:below?'The left half of the cap is placed. Blend across the top and fill the right wing.':
          'The first plane is laid in. Blend it through the rest of the bridge, keeping the upper edge soft.',
      }),
      stage('tip','Round the tip into the wings',{
        previewPaint:tipPaint, mark:bodyMark,
        partial:`M0 0H${pointOnTip[0]+31} Q${pointOnTip[0]+75} 406 ${pointOnTip[0]+19} 640H0Z`,
        feather:17,tool:'soft',size:'large',color:'base',preset:'Soft tip glaze',
        copy:pose.join,why:'The tip faces the light and rolls into shallower forms beside it.',
        lookFor:'A rounded tip with a gentle transition into the wings.',
        avoid:'Painting separate dots for the wings.',
        finishedWhen:'The connected forms turn softly into one another.',
        halfway:'The tip and first wing begin to join. Extend the glaze through the rest of the visible turn.',
        refine:{title:'Warm the wing turn',color:'wing',tool:'soft',size:'medium',preset:wingName,
          mark:wingMarks,copy:'Warm the edge where each visible wing turns downward. Let this color merge into the peach above.'},
      }),
      stage('shadow','Turn the underside into shadow',{
        previewPaint:shadowPaint,mark:underMark,partial:halfwayShadow,feather:17,tool:'soft',size:'large',color:'shadow',preset:shadowName,
        copy:pose.under,why:'A connected underside shadow pushes the lit part of the nose forward.',
        lookFor:'One broad shadow that fades away into the skin.',
        avoid:'Leaving a pale stripe between the shadow and the form.',
        finishedWhen:'The shadow follows the lower plane and has a feathered outside edge.',
        halfway:'The first half of the shadow follows the lower turn. Extend and soften the remaining edge.',
        refine:{title:'Soften the edge of the wing',color:'wing',tool:'soft',size:'medium',preset:wingName,
          mark:wingMarks,copy:'Blend the warmer wing edge into the darker turn. Keep the color change shallow and soft.'},
      }),
      stage('details',above?'Define the bowed tip edge':openings.length===1?'Taper the visible opening':'Shape the nostril openings',{
        previewPaint:detailPaint, halfwayPaint:halfwayDetail, mark:contour||openingMark,
        tool:above||below?'soft':'pen',size:below?'medium':'small',
        color:above ? daylight?'fold':'shadow' : 'accent',preset:above?'Soft lower turn':accentName,
        copy:detailCopy,
        why:above?'The rounded tip covers the openings and turns down along this edge.':'The recessed opening is darkest right underneath the wing.',
        lookFor:above?'A short, soft edge that helps the tip turn toward its underside.':
          below?'Two distinct dark recesses fading into the base.':'A round beginning under the wing and a fine, inward taper.',
        avoid:above?'Adding any visible nostril shapes in this view.':below?'Filling the whole base with the deepest color.':'Drawing dots or connecting the openings.',
        finishedWhen:above?'The tip turns down without a hard border.':'Each visible opening sits back under its wing.',
        halfway:above?'The first half of the bowed edge is placed. Follow the rest of the curve and soften the ends.':
          openings.length===1?'The rounded near end is in place. Pull it into a short tapered point.':'The first opening is shaped. Place the second in its own wing.',
        refine:secondOpening,
      }),
      stage('light',bridge||reflected?'Finish the lights':'Place the tip glint',{
        previewPaint:finishPaint,halfwayPaint:finalHalfway,...finishFirst,size:'small',
        why:'The finishing touches show which parts of the bridge and tip face the light.',
        lookFor:'A small reflection and soft surrounding color.',
        avoid:'Linking different reflections into one long streak.',
        finishedWhen:'The small lights are clear and the soft turn still reads.',
        halfway:reflected?'The left rim has its first light. Finish the other light touches and then the tip.':
          bridge?'The bridge light is in place. Place the small glint on the tip.':'The first light is placed. Build its center with a second light touch.',
        extraActions:finishRefinements,
      }),
    ],
    painted:[blockPaint,tipPaint,shadowPaint,detailPaint,finishPaint],
  }
}

const variants=poses.flatMap(pose=>lights
  .filter(light=>pose.id!=='front'||light.id!=='daylight')
  .map(light=>makeNose(pose,light)))
const source=variants.find(item=>item.key==='nose-female-quarter-daylight')
const key='nose-female-checkpoint'
const checkpoint={...source,key,reference:source.key,checkpoint:true,title:'Nose checkpoint',
  intro:'Paint the same three-quarter nose from its bridge planes through the final lights. Check that the far opening stays smaller than the near one.',
  stages:source.stages.map(step=>({...step,id:step.id.replace(source.key,key)}))}
export const noseStudies=[...variants,checkpoint]
