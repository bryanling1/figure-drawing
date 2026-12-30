// Smooth paths in the 960 × 640 lesson surface. The three-quarter pose has
// both corners. Above and Below use calmer seams than the pose sheet.
const poses = [
  {
    id:'front', view:'Front',
    top:'M136 284 C184 289 228 244 276 213 C306 191 342 178 368 182 C397 187 416 202 432 203 C455 201 477 179 513 181 C567 184 615 226 661 252 Q710 283 744 282',
    bottom:'M744 282 C691 340 650 388 594 421 C547 447 495 465 435 465 C374 465 324 449 271 410 C220 371 177 320 136 284',
    seam:'M136 285 C186 312 253 294 304 286 C355 277 390 294 430 300 C473 301 514 279 558 284 C623 288 690 315 744 282',
    contact:'M136 285 C184 306 251 288 303 280 C356 270 391 287 432 294 C477 293 514 273 559 279 C623 282 693 305 744 282 C710 319 631 301 558 289 C515 285 475 308 429 307 C388 301 355 287 305 292 C251 299 183 320 136 285Z',
    upperGuide:'M189 273 C243 252 300 201 350 207 Q391 207 415 227 M451 228 C477 211 505 204 534 211 Q587 219 654 270',
    lowerGuide:'M179 319 C255 362 353 407 431 413 Q561 409 695 320',
    roll:'M280 416 C342 450 385 464 438 463 Q525 465 597 420',
    upperRim:'M205 259 C247 226 303 182 348 182 C384 179 416 207 433 203 C460 201 479 178 517 181 C548 185 581 207 611 227',
    blue:'M220 245 C260 213 305 185 348 183 Q386 182 413 195',
    pink:'M457 196 C486 181 508 180 530 184 Q568 193 600 219',
    shine:[
      ['M326 344 C336 336 353 340 365 349 Q372 359 357 362 C346 368 326 354 326 344Z','M332 346 Q343 349 358 354'],
      ['M372 354 C380 346 404 350 411 361 Q403 368 381 364Z','M375 355 Q390 358 403 361'],
      ['M449 354 C469 357 500 346 536 342 Q511 356 481 363 Q461 369 449 365Z','M454 360 Q491 356 529 344'],
    ],
    cast:[437,453,243,89,-1], bloom:[431,359,216,86,0],
    anchors:[[430,205],[435,302],[432,391]],
    first:'Keep the two peaks connected across the shallow center dip. Taper the upper shape into both corners.',
    second:'Curve the lower lip back through the wide center and lift into both corners. Keep the color joined as it turns.',
    join:'Follow two shallow bends above a gentle dip. Keep the center slightly stronger and lift at the corners.',
    shadow:'Glaze an even, narrow shadow under the broad middle. Soften it outward into the skin.',
  },
  {
    id:'quarter', view:'¾ front',
    top:'M172 304 C210 294 229 261 263 230 C296 197 327 194 350 209 Q364 221 378 218 C407 199 436 187 472 198 C550 211 634 250 702 269 C744 282 772 281 803 272',
    bottom:'M803 272 C764 328 690 379 621 420 C550 459 472 477 405 461 C338 447 286 411 242 375 C205 344 186 326 172 304',
    seam:'M172 304 C208 316 260 297 304 292 C339 289 357 303 385 301 C433 297 471 273 537 280 C631 291 739 306 803 272',
    contact:'M172 304 C215 309 258 292 303 286 C340 283 360 297 385 295 C430 290 471 267 538 274 C632 284 738 302 803 272 C753 311 631 298 536 285 C472 279 432 303 387 308 C356 310 336 295 305 297 C260 302 208 321 172 304Z',
    upperGuide:'M189 298 C237 263 265 229 307 225 Q333 218 352 237 M390 235 C441 206 487 219 531 240 Q633 273 747 281',
    lowerGuide:'M209 333 C248 358 302 394 361 408 C431 430 502 435 574 410 Q671 374 752 312',
    roll:'M309 420 C354 451 408 469 466 464 Q553 462 634 414',
    upperRim:'M211 284 C245 248 277 204 317 203 Q343 199 366 218 C385 228 420 198 455 197 C489 196 531 216 554 226',
    blue:'M229 262 C256 230 281 206 316 204 Q338 199 360 213',
    pink:'M402 209 C435 188 469 192 496 204 Q531 215 562 230',
    shine:[
      ['M319 353 Q329 343 346 349 C360 354 366 361 355 367 Q337 373 319 353Z','M323 355 Q336 356 353 364'],
      ['M372 366 C381 359 399 362 403 370 Q401 377 378 375Z','M375 369 L398 371'],
      ['M427 367 C462 365 493 351 532 340 C518 349 495 361 471 371 Q432 385 427 367Z','M434 371 Q482 364 523 344'],
    ],
    cast:[457,452,252,86,-12], bloom:[408,366,205,87,4],
    anchors:[[365,218],[382,303],[463,400]],
    first:'Use the short left rise and longer right slope to place the bow left of center. Keep both corners visible.',
    second:'Keep the left return short. Sweep the lower color across the longer broad roll, then taper into the right corner.',
    join:'Fit the short rise at left and the longer line to the right. Keep the dip below the shifted bow, without lifting either corner into a smile.',
    shadow:'Set a fuller shadow below the wide part of the roll. Let it narrow as it approaches the shorter left side.',
  },
  {
    id:'side', view:'Side',
    top:'M209 317 C164 300 139 250 154 220 C172 184 204 216 231 210 C260 193 283 174 323 175 C393 171 490 228 563 247 C619 266 675 261 713 236',
    bottom:'M713 236 C668 283 607 332 541 383 C473 434 402 470 333 479 C283 490 242 463 214 431 C183 397 188 344 209 317',
    seam:'M209 317 C240 323 269 303 302 293 C366 268 437 273 502 278 C578 284 666 271 713 236',
    contact:'M202 307 C237 320 270 298 300 287 C364 263 436 267 503 273 C579 279 664 266 713 236 C674 280 582 291 503 284 C437 280 365 279 305 299 C268 310 236 333 208 321Z',
    upperGuide:'M179 227 Q207 221 232 226 C273 213 291 189 332 195 Q432 202 538 258',
    lowerGuide:'M207 364 C254 399 317 419 387 404 Q523 379 646 290',
    roll:'M228 437 C281 483 331 491 394 465 Q463 443 520 401',
    upperRim:'M153 236 C162 204 186 206 226 213 C256 207 284 176 325 176 Q367 170 412 191',
    blue:'M151 245 C159 211 176 204 208 210 Q228 219 250 200',
    pink:'M265 192 C310 164 343 174 393 186 Q428 197 456 212',
    context:'M157 217 C196 181 227 182 263 135 C282 109 310 71 324 35 M227 447 C261 476 290 502 307 544',
    shine:[
      ['M222 363 C232 345 243 356 239 374 C234 394 224 398 220 388 Q215 380 222 363Z','M227 365 Q225 374 227 386'],
      ['M265 371 C268 359 274 350 277 353 Q276 379 266 390 Q262 382 265 371Z','M273 360 Q268 377 266 385'],
      ['M281 374 C286 359 327 351 370 341 Q342 359 307 372 C293 379 279 382 281 374Z','M285 373 Q327 363 365 343'],
    ],
    cast:[408,424,300,100,-25], bloom:[313,370,161,81,-17],
    anchors:[[304,188],[390,274],[304,411]],
    first:'Round the forward peak and taper the long edge back toward the only visible corner.',
    second:'Set the fuller lower roll behind the projecting tip and ease it back toward the same visible corner.',
    join:'Begin at the forward contact and carry a narrow sweep back to the one visible corner. Lift before the point gets heavy.',
    shadow:'Follow the projecting roll, then angle the shade back toward the visible corner.',
  },
  {
    id:'above', view:'Above',
    top:'M155 264 C213 286 269 241 327 236 C377 232 414 258 455 266 C476 271 497 251 522 244 C562 225 605 244 647 248 C700 260 751 276 790 261',
    bottom:'M790 261 C748 329 720 390 668 432 C607 482 546 499 472 497 C396 498 325 476 270 424 C218 374 181 302 155 264',
    seam:'M155 264 C202 289 253 288 305 292 C367 290 404 303 450 316 C492 327 537 308 585 298 C658 285 734 290 790 261',
    contact:'M155 264 C203 282 253 283 305 287 C367 286 409 298 452 309 C490 320 536 301 584 292 C658 280 735 284 790 261 C750 294 662 292 586 304 C538 314 493 335 450 323 C402 309 366 298 305 298 C252 293 201 296 155 264Z',
    upperGuide:'M186 274 C239 264 283 255 327 252 C378 247 416 268 459 278 Q502 272 533 259 C579 244 619 260 674 266 Q726 278 756 271',
    lowerGuide:'M201 309 C248 350 322 410 387 438 C444 462 504 463 569 446 Q679 413 740 313',
    roll:'M277 426 C335 472 400 494 473 495 Q561 500 644 446',
    upperRim:'M197 273 C241 266 286 237 327 237 C376 233 418 260 457 267 Q479 272 522 246 C560 226 600 242 637 245',
    blue:'M213 269 C252 260 286 240 325 238 Q365 235 400 250',
    pink:'M486 263 C524 237 566 230 600 240 Q635 248 677 254',
    shine:[
      ['M349 367 C368 371 394 387 392 397 Q387 405 370 396 C354 389 343 377 349 367Z','M352 371 Q367 379 388 395'],
      ['M396 392 C407 391 428 400 432 410 C435 423 414 419 404 412 Q394 404 396 392Z','M400 399 Q414 408 429 413'],
      ['M470 414 C504 415 548 396 576 381 Q553 405 510 422 Q476 436 470 423Z','M479 419 Q522 414 567 387'],
    ],
    cast:[473,479,226,87,0], bloom:[473,399,216,109,0],
    anchors:[[453,267],[471,318],[471,433]],
    first:'Keep the upper lip shallow from this angle. Leave more room for the lower plane below the seam.',
    second:'Build the broad lower plane with a long rounded sweep. It occupies most of the visible lip from above.',
    join:'Keep the corners quiet and follow the shallow center dip. Let the lower lip carry the stronger curve.',
    shadow:'Keep the shadow tucked below the broad lower curve and fade it promptly into the skin.',
  },
  {
    id:'below', view:'Below',
    top:'M154 324 C204 314 242 246 292 209 C324 184 361 170 399 179 C425 184 443 196 470 197 C490 196 516 182 541 179 C581 173 623 197 657 230 C703 273 740 318 790 324',
    bottom:'M790 324 C724 359 661 377 592 383 Q476 401 352 384 C273 375 212 350 154 324',
    seam:'M154 324 C222 323 268 294 323 281 C380 266 425 270 470 274 C512 270 555 267 611 280 C678 294 731 327 790 324',
    contact:'M154 324 C220 319 266 290 321 276 C378 260 424 265 470 269 C510 266 555 262 612 275 C678 289 729 322 790 324 C737 333 679 302 609 285 C558 273 512 276 470 280 C424 276 379 273 326 287 C269 302 225 332 154 324Z',
    upperGuide:'M196 302 C235 268 293 210 355 202 Q410 190 470 216 Q521 191 569 203 C632 209 681 268 735 302',
    lowerGuide:'M206 341 Q329 365 466 365 Q604 369 744 343',
    roll:'M255 365 C326 385 399 391 473 392 Q603 394 710 355',
    upperRim:'M235 262 C281 207 329 176 375 177 C406 177 438 196 469 198 Q490 197 540 181 C569 173 606 190 633 210',
    blue:'M235 263 C274 213 316 179 365 178 Q402 171 440 191',
    pink:'M494 192 C512 184 537 176 555 178 Q591 184 625 205',
    shine:[
      ['M372 318 C383 310 410 311 428 316 Q442 323 425 329 C405 333 381 328 371 325Z','M377 320 Q402 317 426 323'],
      ['M460 316 C476 310 506 319 526 324 C510 328 479 332 463 328 Q451 324 460 316Z','M463 321 Q488 324 519 324'],
    ],
    cast:[470,381,260,105,0], bloom:[468,325,234,53,0],
    anchors:[[473,194],[474,274],[469,347]],
    first:'Give the upper plane room to expand above the shallow seam. Keep the bow visible near its top.',
    second:'Keep the lower lip compressed from below. Give it a short, soft roll beneath the seam.',
    join:'Rise gently into the middle and return to the level corners. Avoid a steep arch so the mouth stays neutral.',
    shadow:'Place the cast below the narrow lower lip, and let it spread down into the skin.',
  },
]

const lights = [
  {id:'daylight', title:'Daylight', background:'#fce7d8', upper:'#f29a9d', upperShade:'#e47981', lower:'#fba1a1',
    volume:'#ffb1a6', cast:'#dca0b4', seam:'#ae393b', edge:'#fff1db', lowerEdge:'#d8888d',
    names:['Soft rose','Muted dark rose','Soft coral','Pale coral','Lilac rose','Deep brick rose','Warm ivory','Warm lower edge']},
  {id:'side-light', title:'Side light', background:'#493238', upper:'#b16670', upperShade:'#924657', lower:'#ca7c80',
    volume:'#eaa18c', cast:'#694452', seam:'#692d42', edge:'#ffd2a1', lowerEdge:'#a35960',
    names:['Rose coral','Wine rose','Warm coral','Apricot coral','Deep plum rose','Deep wine red','Apricot light','Warm edge rose']},
  {id:'rim-light', title:'Rim light', background:'#302538', upper:'#81566d', upperShade:'#673c57', lower:'#a26c7c',
    volume:'#c58c83', cast:'#50374e', seam:'#4c2a42', edge:'#ffc888', lowerEdge:'#b27567',
    names:['Muted mauve','Plum rose','Muted rose','Rose amber','Deep violet','Deep plum','Amber rim','Warm turned edge']},
  {id:'neon', title:'Neon', background:'#26203b', upper:'#8e5781', upperShade:'#653b70', lower:'#a779aa',
    volume:'#b18bb6', cast:'#52396c', seam:'#492740', edge:'#9de6ed', pink:'#ea87ba', lowerEdge:'#91618e',
    names:['Violet rose','Deep violet rose','Mauve violet','Soft lilac','Blue violet','Deep plum','Icy cyan','Muted orchid']},
]

const full='M0 0H960V640H0Z'
const pathTag=(d,attr)=>`<path d="${d}" ${attr}/>`
const fill=(d,color,attr='')=>pathTag(d,`fill="${color}" ${attr}`)
const stroke=(d,color,width,attr='')=>pathTag(d,
  `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attr}`)
const blur=(id,sigma)=>`<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="${sigma}"/></filter>`
const stops=colors=>colors.map(([offset,color,opacity=1])=>`<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')
const linear=(id,colors,direction)=>`<linearGradient id="${id}" ${direction}>${stops(colors)}</linearGradient>`
const radial=(id,colors)=>`<radialGradient id="${id}">${stops(colors)}</radialGradient>`
const oval=([x,y,rx,ry,angle],id)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${x} ${y})" fill="url(#${id})"/>`
const reverseCurve=d=>{
  const [start,...segments]=d.match(/[MCQ][^MCQ]+/g)
  const coordinates=segment=>segment.slice(1).match(/-?\d+ -?\d+/g)
  const vertices=[coordinates(start)[0],...segments.map(segment=>coordinates(segment).at(-1))]
  return 'M'+vertices.at(-1)+segments.map((segment,index)=>{
    const controls=coordinates(segment).slice(0,-1).reverse()
    return segment[0]+[...controls,vertices[index]].join(' ')
  }).reverse().join('')+'Z'
}

function makeLips(pose,light){
  const key=`lips-${pose.id}-${light.id}`
  const [upperName, shadeName, lowerName, bloomName, castName, seamName, edgeName, rollName]=light.names
  const seamReturn=reverseCurve(pose.seam).replace(/^M-?\d+ -?\d+/,'')
  const upper=pose.top+seamReturn
  const lower=pose.seam+pose.bottom.replace(/^M-?\d+ -?\d+/,'')+'Z'
  const outline=pose.top+pose.bottom.replace(/^M-?\d+ -?\d+/,'')+'Z'
  const [bow,contact,roll]=pose.anchors
  const [contactX,contactY]=contact
  const [bloomX,bloomY]=pose.bloom
  const profile=pose.id==='side'
  const neon=light.id==='neon'
  const rim=light.id==='rim-light'
  const directional=light.id!=='daylight'
  const lowerGlow=directional ? [bloomX-44,bloomY,...pose.bloom.slice(2)] : pose.bloom
  const stage=(id,title,fields)=>({id:key+'-'+id,title,zone:full,source:false,...fields})
  const prepared=pose.context&&`<rect width="960" height="640" fill="${light.background}"/>`+
    `<defs>${blur('lip-neighbor',6)}</defs>${stroke(pose.context,light.lowerEdge,11,'opacity=".16" filter="url(#lip-neighbor)"')}
     ${stroke(pose.context,light.lowerEdge,2.8,'opacity=".30"')}`
  const upperPaint=`<defs>
    ${linear('lip-upper',[[0,light.upper],[.38,light.upper],[1,light.upperShade]],'x1=".19" y1="0" x2=".45" y2="1"')}
    ${blur('lip-upper-edge',3)}
  </defs>${fill(upper,'url(#lip-upper)','filter="url(#lip-upper-edge)"')}`
  const lowerPaint=`<defs>
    ${linear('lip-lower',[[0,light.upperShade],[.30,light.lower],[.68,light.lower],[1,light.lower]],'x1=".2" y1="0" x2=".67" y2="1"')}
    ${radial('lip-volume',[[0,light.volume,.83],[.51,light.volume,.47],[1,light.volume,0]])}
    ${blur('lip-lower-edge',3)}<clipPath id="lip-body">${fill(outline,'white')}</clipPath>
    <clipPath id="lip-lower-body">${fill(lower,'white')}</clipPath>
  </defs><g clip-path="url(#lip-body)">
    ${stroke(pose.seam,light.upperShade,7,'filter="url(#lip-lower-edge)" opacity=".85"')}
    ${fill(lower,'url(#lip-lower)','filter="url(#lip-lower-edge)"')}
    <g clip-path="url(#lip-lower-body)">${oval(lowerGlow,'lip-volume')}</g>
  </g>`
  const contactPaint=`<defs>${blur('contact-soft',3.5)}
    ${linear('lip-contact',[[0,light.seam,.80],[.25,light.seam,.96],[.68,light.seam],[1,light.seam,.74]],'x1="0" x2="1" y1="0" y2=".24"')}
    </defs>${fill(pose.contact,light.upperShade,'opacity=".68" filter="url(#contact-soft)" transform="translate(0 3)"')}
    ${fill(pose.contact,'url(#lip-contact)')}`
  const castPaint=`<defs>
    ${radial('lip-under',[[0,light.cast,.90],[.53,light.cast,.58],[1,light.cast,0]])}
    ${linear('lip-lower-roll',[[0,light.lowerEdge,0],[.24,light.lowerEdge,.74],[.61,light.lowerEdge,.88],[1,light.lowerEdge,0]],'x1="0" x2="1" y1=".17" y2=".2"')}
    <mask id="outside-lip">${fill(full,'white')}${fill(outline,'black')}</mask>
    ${blur('soft-lower-roll',3)}
  </defs><g mask="url(#outside-lip)">${oval(pose.cast,'lip-under')}</g>
  ${stroke(pose.roll,'url(#lip-lower-roll)',6,'filter="url(#soft-lower-roll)" opacity=".73"')}
  ${stroke(pose.roll,'url(#lip-lower-roll)',2.1)}`
  const rimLayer=(mark,color,id,strength)=>`<defs>
    ${linear(id,[[0,color,0],[.24,color,strength],[.66,color,strength],[1,color,0]],'x1="0" x2="1" y1=".39" y2=".48"')}
    ${blur(id+'-glow',4)}
  </defs>
  ${stroke(mark,`url(#${id})`,12,`filter="url(#${id}-glow)" opacity=".69"`)}
  ${stroke(mark,`url(#${id})`,3.5)}`
  const rimPaint=neon ? rimLayer(pose.blue,light.edge,'lip-cyan',.92)+rimLayer(pose.pink,light.pink,'lip-pink',.86)
    : rimLayer(directional ? pose.blue : pose.upperRim,light.edge,'lip-rim',rim ? .96 : .90)
  const gloss=pose.shine.map(([d],index)=>fill(d,neon&&index===pose.shine.length-1 ? light.pink : light.edge,'opacity=".94"')).join('')
  const finishPaint=rimPaint+gloss
  const gleamActions=neon ? [
    {title:'Add the pink rim',tool:'soft',size:'small',color:'pink',preset:'Pink reflected rim',mark:pose.pink,
      copy:'Lay a separate pink light on the far turn. Leave dark violet between it and the cyan.'},
    {title:'Place the short cyan gleams',tool:'pen',size:'small',color:'light',preset:'Icy cyan gloss',mark:pose.shine.slice(0,-1).map(([,mark])=>mark),
      copy:'Place the small cyan reflections on the lower plane. Lift between each mark so the rose-violet still shows.'},
    {title:'Place the pink lower reflection',tool:'pen',size:'small',color:'pink',preset:'Pale pink gloss',
      mark:pose.shine.at(-1)[1],copy:'Taper one pink reflection on the far part of the lower lip. Leave a gap next to the cyan.'},
  ] : [{
    title:'Place the lower-lip gleams',tool:'pen',size:'small',color:'light',preset:`${edgeName} gloss`,mark:pose.shine.map(([,mark])=>mark),
    copy:pose.id==='below'?'Place a few short reflections in the compressed lower lip. Leave space between them.':
      'Place a few separated reflections across the fuller plane. Lift between each short mark.',
  }]
  const half=cut=>`M0 0H${cut} Q${cut+45} 353 ${cut+4} 640H0Z`
  const shallow=pose.id==='above'||pose.id==='below'
  return {
    key, subject:'Lips', unit:'Face', view:pose.view, lighting:light.title, title:`Lips · ${pose.view}`,
    intro:pose.first+' Build the two shapes, taper their seam, and save the small reflections until the end.',
    authoredStages:true, preparedBackdrop:prepared, background:light.background,
    base:light.lower, shadow:light.cast, light:light.edge, accent:light.seam,
    colorLabels:{base:lowerName,shadow:castName,light:edgeName,accent:seamName},
    swatches:[
      {id:'upper', color:light.upper, label:upperName},
      {id:'upper-shade', color:light.upperShade, label:shadeName},
      {id:'volume', color:light.volume, label:bloomName},
      {id:'roll', color:light.lowerEdge, label:rollName},
      ...(neon?[{id:'pink',color:light.pink,label:'Pink reflected light'}]:[]),
    ],
    outline:pose.top, lines:[pose.seam,pose.bottom],
    landmarks:[
      [profile?'Forward roll':'Cupid’s bow', 374, 111, ...bow],
      ['Mouth seam', 832, 233, ...contact],
      ['Lower plane', 829, 422, ...roll],
    ],
    stages:[
      stage('upper','Block and shade the upper lip',{
        previewPaint:upperPaint, mark:pose.upperGuide, partial:half(contactX), feather:14,
        tool:'soft',size:'large',color:'upper',preset:upperName,copy:pose.first,
        why:'The upper lip tilts down toward the seam. Its larger shape establishes the angle.',
        lookFor:profile?'A full projecting curve that narrows into one corner.':'One connected upper shape with a readable bow and two corners.',
        avoid:'Drawing a sharp notch or using a hard outer outline.',
        finishedWhen:'The soft shape follows the guide and turns down toward the seam.',
        halfway:'The first part of the upper plane is placed. Continue the shape into the far turn.',
        refine:{title:'Shade the upper lip near the seam',tool:'soft',size:'medium',color:'upper-shade',preset:shadeName,
          mark:pose.seam,copy:'Glaze the deeper color just above the contact. Feather the shade into the upper lip without drawing the seam yet.'},
      }),
      stage('lower','Round the lower lip',{
        previewPaint:lowerPaint,mark:pose.lowerGuide,partial:half(bloomX),feather:17,
        tool:'soft',size:'large',color:'base',preset:lowerName,copy:pose.second,
        why:pose.id==='below'?'The lower lip shows as a narrow roll from below.':'The visible lower plane turns forward and catches a broader light.',
        lookFor:pose.id==='below'?'A compressed roll beneath the wide upper plane.':'A soft lower plane that tapers at the corners.',
        avoid:'Leaving a pale gap between the two shapes or outlining with a hard edge.',
        finishedWhen:'The lower lip has the right breadth for this angle and joins the upper lip.',
        halfway:'The first half of the lower plane is placed. Continue the shape, then glaze the lighter middle.',
        refine:{title:'Glaze the fuller plane',tool:'soft',size:'large',color:'volume',preset:bloomName,
          mark:pose.lowerGuide,copy:neon ? 'Glaze soft lilac across the forward roll. Keep the shadows violet and leave the sharp cyan and pink reflections for the last pass.':
            rim ? 'Lay a restrained rose-amber glaze beside the light-facing edge. Leave the wider lower plane dim for the rim light.':
              directional ? 'Glaze apricot coral on the left-facing roll and leave the far turn deeper. Keep the light wide and soft.':
                'Glaze a broad soft light across the turning plane. Keep the color quieter near the corners and save the small gloss for later.'},
      }),
      stage('seam','Taper the mouth seam',{
        previewPaint:contactPaint,mark:pose.seam,partial:half(contactX),feather:5,
        tool:'pen',size:'small',color:'accent',preset:seamName,copy:pose.join,
        why:'The narrow contact gives both lip planes one shared edge.',
        lookFor:shallow?'Quiet corners and only a shallow change in the seam through the middle.':'A curved contact that tapers as the lip turns into skin.',
        avoid:'Making the seam a dark band of equal thickness.',
        finishedWhen:'The contact follows the reference angle and tapers cleanly.',
        halfway:'The first sweep of the seam is in place. Continue with lighter pressure at the far corner.',
      }),
      stage('cast','Set the shadow underneath',{
        previewPaint:castPaint,mark:pose.roll,partial:half(contactX),feather:15,
        tool:'soft',size:'large',color:'shadow',preset:castName,copy:pose.shadow,
        why:'The lower lip sits forward and blocks light just below it.',
        lookFor:'A soft shadow attached to the roll with a quiet outer edge.',
        avoid:'Leaving a pale gap under the lip or drawing a second seam.',
        finishedWhen:'The lower lip reads as a raised roll and the cast shadow fades into skin.',
        halfway:'The cast shadow makes contact on one side. Carry it through the rest of the curve with lighter pressure.',
        refine:{title:'Turn the lower edge',tool:'soft',size:'small',color:'roll',preset:rollName,
          mark:pose.roll,copy:'Glaze a narrow warm turn on the lip above the cast shadow. Taper it as the edge turns away.'},
      }),
      stage('lights','Place the rim and small gleams',{
        previewPaint:finishPaint,halfwayPaint:neon ? rimLayer(pose.blue,light.edge,'lip-half-cyan',.87) : rimPaint,
        mark:directional ? pose.blue : pose.upperRim,
        tool:'soft',size:'small',color:'light',preset:edgeName,
        copy:neon?'Lay a short cyan light on the exposed bow. Keep the violet midtone visible beside it.':
          rim?'Pull a narrow amber light along the exposed rim. Let the rest of the lip stay deeper.':
          'Glaze a small light along the upper bow. Let the edge turn softly into the lower-value color.',
        why:'A thin edge light and a few separate gleams show where the moist lip faces the light.',
        lookFor:'A narrow rim and small reflections on the visible lower plane.',
        avoid:'Joining the gleams into a solid stripe.',
        finishedWhen:'The rims taper and the small lights sit apart without overwhelming the two planes.',
        halfway:neon?'The cyan rim is placed. Keep the pink rim and lower reflections separate as you add them.':
          'The upper rim is in place. Add the separated lower reflections.',
        extraActions:gleamActions,
      }),
    ],
    painted:[upperPaint,lowerPaint,contactPaint,castPaint,finishPaint],
  }
}

const variants=poses.flatMap(pose=>lights
  .filter(light=>light.id!=='daylight'||!['front','side'].includes(pose.id))
  .map(light=>makeLips(pose,light)))
const source=variants.find(item=>item.key==='lips-quarter-daylight')
const key='lips-checkpoint'
const checkpoint={...source,key,reference:source.key,checkpoint:true,title:'Lips checkpoint',
  intro:'Carry the three-quarter mouth through both lip planes, the tapering seam, the cast shadow and the small lights. Keep the two corners and shifted bow visible.',
  stages:source.stages.map(step=>({...step,id:step.id.replace(source.key,key)}))}
export const lipStudies=[...variants,checkpoint]
