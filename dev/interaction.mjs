const ground = '#464c61'
const body = {color: '#c48172', label: 'Clay rose'}
const form = {color: '#735268', label: 'Form plum'}
const cast = {color: '#34394c', label: 'Cast slate'}
const contact = {color: '#232736', label: 'Contact ink'}
const bounce = {color: '#986e7e', label: 'Reflected rose'}
const shine = {color: '#f4c6a3', label: 'Glaze light'}
const surface = {color: ground, label: 'Table slate'}

const egg = 'M425 117C481 119 526 170 551 229C580 299 587 382 548 440C518 484 474 503 426 503C373 503 321 480 295 437C264 388 271 324 286 272C308 190 359 117 425 117Z'
const turn = 'M471 111C473 180 468 240 455 289C444 335 413 374 408 427C403 456 412 485 435 514H617V102Z'
const upperTurn = 'M471 111C473 180 468 240 455 289C447 315 432 338 413 358H617V102Z'
const castFoot = 'M385 479C417 463 462 451 521 444L648 437C692 434 740 441 764 451C775 458 766 465 748 470C681 489 588 502 514 509C453 515 400 515 382 503C370 496 373 486 385 479Z'
const castNear = 'M385 479C417 463 462 451 521 444L565 441C594 444 627 458 617 472C606 487 555 500 514 509C453 515 400 515 382 503C370 496 373 486 385 479Z'
const contactFoot = 'M390 494C401 490 417 491 432 491C450 492 480 487 499 488C504 489 498 496 484 500C450 508 408 507 391 503C385 501 384 497 390 494Z'

function callout(text, x, y, leader, [cx, cy]) {
  return `<path d="${leader}" fill="none" stroke="#292734" stroke-width="7" stroke-linecap="round"/>
    <path d="${leader}" fill="none" stroke="#fff3e3" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="6" fill="#fff3e3" stroke="#292734" stroke-width="2"/>
    <text x="${x}" y="${y}" fill="#fff3e3" stroke="#292734" stroke-width="4" paint-order="stroke" font-family="sans-serif" font-size="27" font-weight="600">${text}</text>`
}

const notes = {
  light: callout('Light from upper left', 68, 105, 'M194 121L301 212', [301, 212]),
  turn: callout('Form shadow', 635, 247, 'M620 256L506 283', [506, 283]),
  upper: callout('Stop near the widest point', 579, 347, 'M567 337L442 333', [442, 333]),
  cast: callout('Cast shadow', 687, 386, 'M750 400L715 456', [715, 456]),
  near: callout('Extend the far end', 619, 384, 'M696 396L600 458', [600, 458]),
  contact: callout('Contact', 480, 575, 'M500 547L445 503', [445, 503]),
  bounce: callout('Reflected light', 615, 385, 'M600 395L528 422', [528, 422]),
  short: callout('Lift before the contour', 598, 376, 'M580 385L533 421', [533, 421]),
  shine: callout('Glaze highlight', 69, 199, 'M215 208L368 227', [368, 227]),
}

function picture({formShadow, castShadow, contactShadow, reflected, highlight, note} = {}) {
  const shadowPath = formShadow === 'upper' ? upperTurn : formShadow === 'stripe'
    ? 'M433 124L497 126L555 468L499 485Z' : turn
  const castPath = castShadow === 'near' ? castNear : castShadow === 'wrong'
    ? 'M417 479C366 450 327 435 264 438C220 438 177 450 170 464C164 481 250 507 375 513C421 515 442 499 417 479Z' : castFoot
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
    <defs>
      <radialGradient id="field" gradientUnits="userSpaceOnUse" cx="359" cy="300" r="448"><stop stop-color="#67677b"/><stop offset="1" stop-color="${ground}" stop-opacity="0"/></radialGradient>
      <linearGradient id="clay" x1=".02" x2=".84" y1=".1" y2=".92"><stop stop-color="#de9d82"/><stop offset=".54" stop-color="${body.color}"/><stop offset="1" stop-color="#b0726d"/></linearGradient>
      <linearGradient id="shade" gradientUnits="userSpaceOnUse" x1="533" x2="449" y1="272" y2="472"><stop stop-color="#885a6b"/><stop offset="1" stop-color="${form.color}"/></linearGradient>
      <clipPath id="egg"><path d="${egg}"/></clipPath>
      <filter id="turn" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${formShadow === 'stripe' ? 2 : 19}"/></filter>
      <filter id="cast" x="-40%" y="-75%" width="180%" height="250%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${castShadow === 'wrong' ? 6 : 8}"/></filter>
      <filter id="bounce" x="-60%" y="-75%" width="220%" height="250%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <rect width="960" height="640" fill="${ground}"/>
    <rect width="960" height="640" fill="url(#field)"/>
    <path d="M151 531h143m294 24h137m-86-40h164m-580 42h168" fill="none" stroke="#818698" stroke-width="1.4" opacity=".15"/>
    ${castShadow ? `<path d="${castPath}" fill="${cast.color}" filter="url(#cast)"/>` : ''}
    ${contactShadow ? `<path d="${contactShadow === 'rim' ? 'M333 445C377 499 465 516 535 441C517 490 475 516 415 518C381 518 349 489 333 445Z' : contactFoot}" fill="${contact.color}"/>` : ''}
    <g clip-path="url(#egg)">
      <path d="${egg}" fill="url(#clay)"/>
      ${formShadow ? `<path d="${shadowPath}" fill="url(#shade)" filter="url(#turn)"/>` : ''}
      ${reflected ? `<path d="${reflected === 'short' ? 'M547 399C534 421 521 434 500 445' : 'M548 392C538 422 516 448 484 461C464 469 448 473 429 475'}" fill="none" stroke="${reflected === 'bright' ? shine.color : bounce.color}" stroke-width="${reflected === 'bright' ? 34 : 21}" stroke-linecap="round" filter="url(#bounce)"/>` : ''}
      ${highlight === 'wide' ? `<ellipse cx="371" cy="239" rx="47" ry="81" fill="${shine.color}" transform="rotate(24 371 239)"/>` : ''}
      ${highlight && highlight !== 'wide' ? `<path d="M351 251C357 226 369 206 387 194" fill="none" stroke="${shine.color}" stroke-width="13" stroke-linecap="round"/>` : ''}
      ${highlight === 'full' ? `<path d="M343 274l2-6m-5 16 .2-1" fill="none" stroke="${shine.color}" stroke-width="5" stroke-linecap="round" opacity=".75"/>` : ''}
    </g>
    ${notes[note] ?? ''}
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const shaped = {formShadow: true}
const grounded = {...shaped, castShadow: true}
const seated = {...grounded, contactShadow: true}
const bounced = {...seated, reflected: true}
const glazed = {...bounced, highlight: 'full'}

export const interaction = {
  id: 'light-interaction',
  background: ground,
  canvasLabel: 'Glazed clay egg under light from the upper left on a slate tabletop',
  palette: [shine, body, bounce, form, surface, cast, contact],
  segments: [
    {
      id: 'form-shadow',
      title: 'Turn the form away from light',
      objective: 'Show the egg’s right side turning away from the light.',
      start: picture(),
      target: picture(shaped),
      analysis: [
        {label: 'Light direction', image: picture({...glazed, note: 'light'})},
        {label: 'Form shadow', image: picture({...shaped, note: 'turn'})},
      ],
      actions: [
        {
          title: 'Shade the upper turn',
          copy: 'Sweep Form plum from inside the upper-right outline down toward the widest part of the egg. Use two or three overlapping passes, fuller on the right. Lift before the middle.',
          tool: 'soft', size: 'large', diameter: 124, color: form.color,
          halfway: {image: picture({formShadow: 'upper', note: 'upper'}), caption: 'Stop near the widest point. The upper form turns into shadow while the lower clay stays at its starting value.'},
        },
        {
          title: 'Carry the turn to the base',
          copy: 'Curve the shadow down and toward the center of the base with shorter passes. Feather the join where the clay turns. Use the smaller size near the bottom curve.',
          tool: 'soft', size: 'medium', diameter: 96, color: form.color,
        },
      ],
      why: 'A form shadow belongs on the surface curving away from the lamp. The same gradual turn gives the bridge and tip of a nose their volume.',
      lookFor: 'A broad shadow connected all the way from the upper right into the base.',
      avoid: 'Painting a dark stripe of equal width down the center.',
      finishedWhen: 'The egg reads as rounded at thumbnail size and the left clay stays lighter.',
      repairs: [
        {title: 'A stripe cuts through the egg', image: picture({formShadow: 'stripe'}), copy: 'Erase the stripe back to the clay, then lay the soft shadow into the right side and feather its inner edge.'},
      ],
    },
    {
      id: 'cast-shadow',
      title: 'Put the shadow on the table',
      objective: 'Give the egg a cast shadow that stretches to the screen right.',
      start: picture(shaped),
      target: picture(grounded),
      analysis: [{label: 'Cast shadow footprint', image: picture({...grounded, note: 'cast'})}],
      actions: [
        {
          title: 'Place the near shadow',
          copy: 'Use Cast slate just below and to the right of the base. Brush a compact, shallow shape on the table. Keep the egg contour visible.',
          tool: 'soft', size: 'medium', diameter: 84, color: cast.color,
          halfway: {image: picture({...shaped, castShadow: 'near', note: 'near'}), caption: 'The shadow begins at the foot. The table farther to the right stays clear for the next pass.'},
        },
        {
          title: 'Take the shadow away from the lamp',
          copy: 'Extend the shadow to the right in one low sweep. Use lighter pressure near its far end so the edge fades into the table.',
          tool: 'soft', size: 'medium', diameter: 64, color: cast.color,
        },
      ],
      why: 'The egg blocks light from reaching the tabletop behind it. The nose similarly blocks light from reaching a separate surface, such as the upper lip.',
      lookFor: 'A footprint that projects away from the lamp and lies flat on the table.',
      avoid: 'Letting the shadow extend toward the lamp.',
      finishedWhen: 'The shadow meets the egg and tapers on the right without straying onto the clay.',
      repairs: [
        {title: 'The shadow points toward the light', image: picture({...shaped, castShadow: 'wrong'}), copy: 'Restore the table on the left with the eraser. Start underneath the egg and pull right.'},
      ],
    },
    {
      id: 'contact-dark',
      title: 'Anchor the point of contact',
      objective: 'Place the smallest, darkest value where the egg touches the table.',
      start: picture(grounded),
      target: picture(seated),
      analysis: [{label: 'Contact point', image: picture({...seated, note: 'contact'})}],
      actions: [
        {title: 'Set the narrow contact', copy: 'Use Contact ink just below the base. Make one shallow stroke from the center toward the right. Lift lightly at each end so it disappears into the cast shadow.', tool: 'pen', size: 'small', diameter: 14, color: contact.color},
      ],
      why: 'Little light reaches the tightest gap between the egg and table. A similar narrow dark can seat the upper lid against the eye.',
      lookFor: 'A small dark accent underneath the egg with softer shadow beyond it.',
      avoid: 'Tracing the entire lower silhouette with the darkest color.',
      finishedWhen: 'The egg sits on the table and the accent stays shorter and thinner than the cast shadow.',
      repairs: [
        {title: 'The dark follows too much of the contour', image: picture({...grounded, contactShadow: 'rim'}), copy: 'Erase the dark at both ends. Leave a short, shallow shape directly under the base.'},
      ],
    },
    {
      id: 'reflected-light',
      title: 'Let weak light bounce back',
      objective: 'Lighten a small part of the form shadow facing the tabletop.',
      start: picture(seated),
      target: picture(bounced),
      analysis: [{label: 'Reflected light', image: picture({...bounced, note: 'bounce'})}],
      actions: [
        {
          title: 'Start on the lower right',
          copy: 'Gently place Reflected rose just inside the lower-right curve. Use one light pass that follows the slope toward the table.',
          tool: 'soft', size: 'small', diameter: 43, color: bounce.color,
          halfway: {image: picture({...seated, reflected: 'short', note: 'short'}), caption: 'A small lift appears inside the shadow. Keep the upper and middle shadow untouched.'},
        },
        {title: 'Fade along the underside', copy: 'Extend the soft color a little toward the base. Ease off as you approach the contact dark. Check Grayscale in Compare to see if it still belongs to the dark group.', tool: 'soft', size: 'small', diameter: 48, color: bounce.color},
      ],
      why: 'The table catches light and sends some of it back onto the part of the egg facing it. On a face, light from a shirt can similarly lift the underside of the chin.',
      lookFor: 'A subtle soft lift inside the form shadow while its upper area remains unified.',
      avoid: 'Painting a bright rim around the silhouette.',
      finishedWhen: 'The lower curve shows some bounced light while still reading darker than the directly lit side.',
      repairs: [
        {title: 'The bounce competes with direct light', image: picture({...seated, reflected: 'bright'}), copy: 'Erase the bright band and make one lighter pass with Reflected rose. Compare the result in Grayscale.'},
      ],
    },
    {
      id: 'highlight',
      title: 'Place the glaze highlight',
      objective: 'Show where the glaze catches the upper-left light with a short accent.',
      start: picture(bounced),
      target: picture(glazed),
      analysis: [{label: 'Highlight location', image: picture({...glazed, note: 'shine'})}],
      actions: [
        {
          title: 'Lay in one curved highlight',
          copy: 'Use Glaze light inside the upper-left curve. Pull a short stroke from high to low, following the egg. Lift at the lower end.',
          tool: 'pen', size: 'small', diameter: 14, color: shine.color,
          halfway: {image: picture({...bounced, highlight: 'main', note: 'shine'}), caption: 'The main stroke carries the shine. Keep the rest of the egg as it was.'},
        },
        {title: 'Break the lower tip', copy: 'Add a tiny skip below the lower tip with one quick touch. Step back with Thumbnail in Compare and stop while the main streak still reads as one accent.', tool: 'pen', size: 'small', diameter: 5, color: shine.color},
      ],
      why: 'A small light mark suggests a glossy surface. A similarly concentrated highlight makes the wet eye read differently from the nearby lid.',
      lookFor: 'One bright accent on the upper left, clearly brighter than the reflected light in shadow.',
      avoid: 'Filling the whole light side with the brightest paint.',
      finishedWhen: 'The egg has one place that catches the light first at thumbnail size.',
      repairs: [
        {title: 'A broad white patch flattens the lit area', image: picture({...bounced, highlight: 'wide'}), copy: 'Erase the patch and reapply Glaze light as one short curve well inside the outline.'},
      ],
    },
  ],
}
