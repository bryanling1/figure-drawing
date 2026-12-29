const background = '#eee8de'
const light = {color: '#f1c49c', label: 'Light apricot'}
const clay = {color: '#c9907b', label: 'Lit clay'}
const turn = {color: '#ac746f', label: 'Clay halftone'}
const shade = {color: '#815d6e', label: 'Form shadow'}
const cast = {color: '#a89292', label: 'Floor shadow'}
const wallCast = {color: '#9c7b80', label: 'Wall shadow'}
const palette = [light, clay, turn, shade, cast, wallCast]
const ground = '<path d="M0 381Q480 347 960 381V640H0Z" fill="#e5dcd1"/>'

function board(art) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
    <rect width="960" height="640" fill="${background}"/>${art}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function direction(x, y, dx, dy, caption) {
  const secondRay = x + (dx < 0 ? -37 : 37)
  return `<defs><marker id="ray-head" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1 11 6 1 11" fill="none" stroke="#594c50" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
    <g stroke="#594c50" stroke-width="5" stroke-linecap="round" marker-end="url(#ray-head)">
      <path d="M${x} ${y} l${dx} ${dy}"/><path d="M${secondRay} ${y - 25} l${dx} ${dy}"/>
    </g><text x="${x - 12}" y="${y - 49}" fill="#4c4042" font-size="29" font-weight="600" font-family="system-ui, sans-serif">${caption}</text>`
}

function box({top = '#c7a384', left = '#b88b80', right = '#a98884', shadow = 'right', guide = ''} = {}) {
  return board(`${ground}
    <path d="${shadow === 'left' ? 'M250 405 465 342 681 392 479 504 318 550 95 467Z' : 'M250 405 452 323 681 392 846 438 649 544 479 504Z'}" fill="${cast.color}"/>
    <path d="M250 232 479 311V504L250 405Z" fill="${left}"/>
    <path d="M479 311 681 215V392L479 504Z" fill="${right}"/>
    <path d="M250 232 452 141 681 215 479 311Z" fill="${top}"/>${guide}`)
}

function cylinder({body = '#b2877f', dark, lit = light.color, shadow = 'right', lightOffset = '.24', guide = ''} = {}) {
  const left = shadow === 'left'
  return board(`${ground}
    <defs><linearGradient id="round" x1="${left ? 1 : 0}" x2="${left ? 0 : 1}" y2="0"><stop stop-color="${body}"/><stop offset="${lightOffset}" stop-color="${lit}"/><stop offset=".57" stop-color="${turn.color}"/><stop offset=".85" stop-color="${dark ?? turn.color}"/><stop offset="1" stop-color="${dark ?? turn.color}"/></linearGradient></defs>
    <path d="${left ? 'M329 425C268 437 180 445 150 481 115 529 274 552 410 521L590 478 621 431Z' : 'M339 431C435 418 539 404 607 415L795 448C890 484 783 532 668 535L425 509Z'}" fill="${cast.color}"/>
    <path d="M315 207H633V429C633 471 562 496 474 496S315 471 315 429Z" fill="${dark ? 'url(#round)' : body}"/>
    <ellipse cx="474" cy="207" rx="159" ry="65" fill="${lit}"/>${guide}`)
}

function sphere({height = 'high', form = 'flat', groundShadow = false, guide = ''} = {}) {
  const lower = height === 'low'
  const shadowShape = lower
    ? 'M399 453C461 436 725 450 816 475 922 508 828 550 735 547L434 504C386 498 366 468 399 453Z'
    : 'M412 451C477 428 612 445 675 475 730 513 639 534 567 525L438 496C400 490 393 465 412 451Z'
  return board(`${ground}
    <defs><radialGradient id="ball" cx="${lower ? '.31' : '.34'}" cy="${lower ? '.49' : '.29'}" r=".71" fx="${lower ? '.21' : '.31'}" fy="${lower ? '.45' : '.22'}"><stop stop-color="${light.color}"/><stop offset=".42" stop-color="${clay.color}"/><stop offset=".69" stop-color="${turn.color}"/><stop offset="1" stop-color="${shade.color}"/></radialGradient></defs>
    ${groundShadow ? `<path d="${shadowShape}" fill="${cast.color}"/>` : ''}
    <circle cx="428" cy="316" r="163" fill="${form === 'lit' ? 'url(#ball)' : '#bd978a'}"/>${guide}`)
}

function joined({shadow = 'none', guide = ''} = {}) {
  const wallShadow = {
    high: 'M306 269C385 257 518 241 605 247L654 286Q698 325 679 366 663 405 604 407L403 375Q350 364 306 269Z',
    low: 'M308 261C376 249 526 235 610 239L724 266Q782 289 771 326 763 361 700 361L414 338Q349 326 308 261Z',
    short: 'M306 269C385 257 518 241 605 247L651 283Q694 316 653 341L461 336Q358 326 306 269Z',
    detached: 'M329 339Q379 330 428 342L632 372Q694 384 686 410 679 440 623 440L430 404Q363 396 329 339Z',
  }
  return board(`
    <defs><linearGradient id="wall" x2=".8" y2="1"><stop stop-color="#ddb6a2"/><stop offset="1" stop-color="#c7a196"/></linearGradient>
    <linearGradient id="lip" x2="0" y2="1"><stop stop-color="${light.color}"/><stop offset=".6" stop-color="${clay.color}"/><stop offset="1" stop-color="${turn.color}"/></linearGradient></defs>
    <path d="M210 192 781 155 813 512 223 553Z" fill="#b19790"/>
    <path d="M210 171 781 140 798 494 223 530Z" fill="url(#wall)"/>
    ${wallShadow[shadow] ? `<path d="${wallShadow[shadow]}" fill="${wallCast.color}"/>` : ''}
    <path d="M305 239Q325 211 381 206L569 192Q619 189 632 219L625 258Q611 289 570 294L362 308Q313 305 305 270Z" fill="${shade.color}"/>
    <path d="M305 239Q325 211 381 206L569 192Q619 189 632 219Q627 244 575 254L367 270Q310 269 305 239Z" fill="url(#lip)"/>${guide}`)
}

function brow() {
  return board(`${direction(120, 155, 117, 82, 'Light above the brow')}
    <path d="M263 254Q377 187 547 217Q680 240 753 335Q687 469 472 493Q316 475 235 390Z" fill="#d8a992"/>
    <path d="M269 287Q386 225 569 257Q660 280 728 342Q646 327 576 319Q467 295 373 329Q325 344 274 349Z" fill="${wallCast.color}"/>
    <path d="M260 275Q374 206 543 237Q650 252 716 313Q637 286 568 280Q414 247 273 305Z" fill="${shade.color}"/>
    <path d="M354 372Q457 308 585 351Q509 419 354 372Z" fill="#f1d6bc"/>
    <path d="M353 372Q453 309 584 351" fill="none" stroke="#755463" stroke-width="8" stroke-linecap="round"/>
    <circle cx="467" cy="365" r="30" fill="#826972"/><circle cx="467" cy="365" r="13" fill="#50444d"/>
    <path d="M750 413 665 377 618 326" fill="none" stroke="#594c50" stroke-width="4"/><circle cx="618" cy="326" r="6" fill="#594c50"/>
    <text x="470" y="448" fill="#4c4042" font-size="28" font-weight="600" font-family="system-ui, sans-serif">Shadow on the socket</text>`)
}

const boxLit = {top: light.color, left: clay.color, right: shade.color}
const cylinderLit = {body: clay.color, dark: shade.color}
const sphereLit = {form: 'lit', groundShadow: true}
const joinedCue = direction(103, 154, 131, 69, 'Light high at left')

export const lighting3d = {
  id: 'lighting-3d', background, palette,
  segments: [
    {
      id: 'box-light', title: 'Choose the lit planes', canvasLabel: 'Clay box on a floor',
      objective: 'Separate the three planes under a high light from the left.',
      start: box(), target: box(boxLit),
      analysis: [
        {label: 'Light direction', image: box({...boxLit, guide: direction(106, 157, 100, 56, 'Light high at left')})},
        {label: 'Light from right', image: box({top: light.color, left: shade.color, right: clay.color, shadow: 'left', guide: direction(735, 156, -79, 48, 'Light at right')})},
      ],
      actions: [
        {title: 'Light the top', copy: 'Brush Light apricot into the top diamond. Follow the two front diagonals with a smaller brush as you reach the corners.', tool: 'pen', size: 'large', diameter: 60, color: light.color,
          halfway: {image: box({top: light.color}), caption: 'The top plane is established. Both side planes still show the prepared paint.'}},
        {title: 'Give the left face some light', copy: 'Cover the left face with Lit clay. Keep its upper edge crisp against the top plane.', tool: 'pen', size: 'large', diameter: 56, color: clay.color},
        {title: 'Turn the right face away', copy: 'Use Form shadow on the right face. Paint up to the upright join with a smaller brush.', tool: 'pen', size: 'large', diameter: 56, color: shade.color},
      ],
      why: 'Each flat face has one angle to the light. Light from the right reverses the side values and sends the floor shadow left.',
      lookFor: 'Three joined shapes that stay legible in Thumbnail.',
      repairs: [{title: 'The corner feels rounded', image: box({...boxLit, right: clay.color}), copy: 'Restore the right face with Form shadow. Keep an even value right up to the corner.'}],
    },
    {
      id: 'cylinder-light', title: 'Turn the curved side', canvasLabel: 'Upright clay cylinder with a floor shadow',
      objective: 'Paint a light stripe that follows the cylinder’s upright curve.',
      start: cylinder({lit: '#c6a287'}), target: cylinder(cylinderLit),
      analysis: [
        {label: 'Light direction', image: cylinder({...cylinderLit, guide: direction(98, 159, 130, 65, 'Light high at left')})},
        {label: 'Light from right', image: cylinder({...cylinderLit, shadow: 'left', guide: direction(741, 163, -76, 49, 'Light at right')})},
      ],
      actions: [
        {title: 'Place the light strip', copy: 'Use Light apricot in long upright passes just inside the left edge. Follow the curve of the base when ending the passes.', tool: 'soft', size: 'medium', diameter: 90, color: light.color,
          halfway: {image: cylinder({...cylinderLit, dark: '#ab8079'}), caption: 'The upright strip turns toward the middle. The far edge still needs its deepest value.'}},
        {title: 'Wrap into shadow', copy: 'Use Form shadow in overlapping upright passes on the right. Lighten your pressure as you come toward the middle and preserve the clean rim of the top.', tool: 'soft', size: 'medium', diameter: 90, color: shade.color},
      ],
      why: 'The bend wraps across the cylinder, so its side values change from left to right. A straight upright light strip shows that the amount of turn stays similar from rim to base.',
      lookFor: 'A smooth sideways turn below a clear top rim. Light from right moves the strip to the other side.',
      repairs: [{title: 'The highlight hugs the outline', image: cylinder({...cylinderLit, lightOffset: '0'}), copy: 'Use Lit clay to paint a thin turning edge along the silhouette. Bring the lighter strip slightly inward.'}],
    },
    {
      id: 'sphere-light', title: 'Change the height of the light', canvasLabel: 'Clay sphere resting on a floor',
      objective: 'Place light on the upper-left curve and anchor the sphere with a short floor shadow.',
      start: sphere(), target: sphere(sphereLit),
      analysis: [
        {label: 'Light direction', image: sphere({...sphereLit, guide: direction(95, 160, 130, 66, 'Light high at left')})},
        {label: 'Lower light', image: sphere({...sphereLit, height: 'low', guide: direction(59, 274, 146, 16, 'Lower light')})},
      ],
      actions: [
        {title: 'Round the light patch', copy: 'Lay broad, curved passes of Light apricot over the upper left. Reduce pressure toward the middle. Use Form shadow softly on the opposite edge.', tool: 'soft', size: 'large', diameter: 130, color: light.color,
          halfway: {image: sphere({form: 'lit'}), caption: 'The color turns around the sphere. The empty floor still makes it float.'}},
        {title: 'Anchor the sphere', copy: 'Start Floor shadow at the base and broaden the shape down and right. Taper it gently at the far end. Check Lower light to see where the shadow would stretch.', tool: 'pen', size: 'large', diameter: 58, color: cast.color},
      ],
      why: 'A sphere turns in every direction. Lowering the light moves the bright patch down and stretches the shadow across the floor.',
      lookFor: 'A rounded light patch and a connected floor shadow that starts directly beneath the sphere.',
      repairs: [{title: 'The floor shadow is too long for this height', image: sphere({...sphereLit, height: 'low'}), copy: 'Erase back the far end. Keep the remaining shape anchored at the base and compare it with the higher light.'}],
    },
    {
      id: 'joined-shadow', title: 'Cast onto a wall', canvasLabel: 'A rounded projection attached to a clay wall',
      objective: 'Predict where the raised form blocks light from reaching the wall.',
      start: joined(), target: joined({shadow: 'high'}),
      prediction: {image: joined({guide: joinedCue}), alt: 'Two rays angled down and right toward a rounded projection above an unpainted wall', prompt: 'Follow the rays past the raised form. Picture where they meet the wall, or sketch the shadow before you show the target.'},
      analysis: [
        {label: 'Light direction', image: joined({shadow: 'high', guide: joinedCue})},
        {label: 'Lower light', image: joined({shadow: 'low', guide: direction(58, 230, 134, 20, 'Lower light')})},
        {label: 'Brow and socket', image: brow()},
      ],
      actions: [
        {title: 'Connect the shadow to its source', copy: 'Use Wall shadow on the wall directly beneath the raised form. Begin close to its left attachment and follow the solid lower edge to the right.', tool: 'pen', size: 'medium', diameter: 34, color: wallCast.color,
          halfway: {image: joined({shadow: 'short'}), caption: 'Start at the attachment and carry the wall shadow beneath the raised form.'}},
        {title: 'Round out the far edge', copy: 'Extend the wall shadow down and to the right. Leave the dark underside of the projecting form visible above it.', tool: 'pen', size: 'large', diameter: 52, color: wallCast.color},
      ],
      why: 'The raised form interrupts the rays on their way to the wall. Lowering the light changes the angle, so the shadow slides right and sits closer to the underside. A brow can cast onto the eye socket in the same way.',
      lookFor: 'The shadow follows the receiving plane, touches the attachment and widens where the form projects.',
      repairs: [{title: 'The wall shadow floats below the form', image: joined({shadow: 'detached'}), copy: 'Erase the lowest part and bring Wall shadow back up to the attachment. Extend it away along the direction of the rays.'}],
    },
  ],
}
