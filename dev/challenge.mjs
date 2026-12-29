const background = '#555c60'
const light = {color: '#e2bd82', label: 'Lit maple'}
const maple = {color: '#bc8756', label: 'Maple ochre'}
const grain = {color: '#9d684d', label: 'Warm grain'}
const shade = {color: '#70544f', label: 'Wood shadow'}
const cast = {color: '#3f414b', label: 'Table shadow'}
const dark = {color: '#292b32', label: 'Contact dark'}

const leftFlange = 'M344 177C292 177 247 242 247 329C247 413 288 477 344 477H378C433 477 474 413 474 329C474 243 433 177 378 177Z'
const shaft = 'M375 238C345 238 324 278 324 330C324 382 346 419 375 419H567V238Z'
const rightFlange = 'M554 177C499 177 458 243 458 329C458 413 499 477 554 477H593C649 477 690 413 690 329C690 243 649 177 593 177Z'
const bore = 'M603 282C623 282 637 302 637 330C637 358 623 378 603 378C584 378 570 357 570 330C570 302 584 282 603 282Z'

const outline = `<g fill="none" stroke="#f0e0be" stroke-width="2.5" opacity=".62">
  <path d="M398 180C391 178 384 177 378 177H344C292 177 247 242 247 329C247 413 288 477 344 477H378C406 477 430 459 447 429M344 177C290 177 253 244 253 329C253 414 291 477 344 477M378 177C410 177 439 201 456 238"/>
  <path d="M375 238H477M375 419H477M375 238C345 238 324 278 324 330C324 382 346 419 375 419"/>
  <path d="${rightFlange}"/><ellipse cx="593" cy="329" rx="97" ry="150"/><path d="${bore}"/>
</g>`

function picture(art) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">${art}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const field = `<rect width="960" height="640" fill="${background}"/>`
const prepared = picture(field + outline)
const brief = picture(`${field}${outline}
  <path d="M863 262L720 299m22-26-22 26 33 10" fill="none" stroke="#f0e0be" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="685" y="234" fill="#f0e0be" font-family="sans-serif" font-size="26" font-weight="600">Low side light</text>`)

const target = picture(`
  <defs>
    <radialGradient id="field" cx=".54" cy=".65" r=".62"><stop stop-color="#77786e"/><stop offset="1" stop-color="${background}"/></radialGradient>
    <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${maple.color}"/><stop offset=".6" stop-color="${shade.color}"/><stop offset="1" stop-color="#54474a"/></linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="${grain.color}"/><stop offset=".59" stop-color="#86604f"/><stop offset="1" stop-color="#514449"/></linearGradient>
    <radialGradient id="face" gradientUnits="userSpaceOnUse" cx="663" cy="288" r="179"><stop stop-color="${light.color}"/><stop offset=".66" stop-color="#c99560"/><stop offset="1" stop-color="${grain.color}"/></radialGradient>
    <filter id="blur" x="-30%" y="-65%" width="160%" height="230%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="12"/></filter>
  </defs>
  ${field}<rect width="960" height="640" fill="url(#field)"/>
  <path d="M109 445C183 415 325 412 459 429C536 439 598 458 617 472C635 484 586 498 507 507C373 520 178 503 111 483C82 474 84 456 109 445Z" fill="${cast.color}" filter="url(#blur)"/>
  <path d="M309 473C347 466 391 466 420 475C409 483 353 485 320 482ZM511 472C551 466 598 466 625 472C621 480 556 486 520 482Z" fill="${dark.color}"/>
  <path d="${leftFlange}" fill="url(#rim)"/>
  <path d="M378 177C324 177 283 243 283 329C283 413 324 477 378 477C433 477 474 413 474 329C474 243 433 177 378 177Z" fill="#a87651"/>
  <path d="${shaft}" fill="url(#shaft)"/>
  <path d="M347 271C386 262 426 266 475 270m-148 41c35-5 75-3 121 0m-112 66c32 5 64 7 111 7" fill="none" stroke="#c19464" stroke-width="3" stroke-linecap="round" opacity=".48"/>
  <path d="${rightFlange}" fill="url(#rim)"/>
  <ellipse cx="593" cy="329" rx="97" ry="150" fill="url(#face)"/>
  <path d="M624 191C657 211 680 253 686 285C676 255 654 221 627 204Z" fill="#efd3a1" opacity=".78"/>
  <path d="M650 404C633 435 608 454 580 451m68-224c-21-25-37-32-59-33m75 205c-9 19-18 30-29 37m-114-32c-10-24-14-51-10-82m20-67c9-15 21-26 34-32" fill="none" stroke="#95644c" stroke-width="3.5" stroke-linecap="round" opacity=".58"/>
  <path d="${bore}" fill="${dark.color}"/>
  <path d="M614 285C631 291 640 312 637 338C635 358 623 373 608 377C627 351 629 309 614 285Z" fill="#845a48"/>
  <path d="M580 355C576 344 575 328 579 317" fill="none" stroke="#d3a56c" stroke-width="4" stroke-linecap="round" opacity=".82"/>
`)

export const challenge = {
  id: 'foundation-challenge',
  background,
  lineArt: picture(outline),
  canvasLabel: 'Outline of a wooden spool resting on a tabletop',
  palette: [light, maple, grain, shade, cast, dark],
  segments: [
    {
      id: 'spool-side-light',
      title: 'Spool in side light',
      objective: 'Paint an unvarnished wooden spool on a gray table under a low lamp on the screen right.',
      start: prepared,
      startSurface: picture(field),
      target,
      prediction: {
        label: 'Lighting brief',
        image: brief,
        alt: 'Wooden spool outline with an arrow pointing toward it from the right',
        prompt: 'The lamp is low and to the screen right. Use the outline and palette to show the spool resting on the table. Choose which edges and details to emphasize.',
      },
      actions: [
        {title: 'Set the large wood shapes', copy: 'Block in the spool in Maple ochre and separate the face, rims and shaft with the lighter and darker wood presets.', tool: 'pen', size: 'large', diameter: 84, color: maple.color},
        {title: 'Ground the spool', copy: 'Use Table shadow to extend a cast shadow across the table. Use Contact dark sparingly where the rims touch down.', tool: 'soft', size: 'large', diameter: 106, color: cast.color},
        {title: 'Place a small wood accent', copy: 'Choose a short stretch of lit rim or grain to refine, then check the whole study at thumbnail size.', tool: 'pen', size: 'small', diameter: 9, color: light.color},
      ],
    },
  ],
}
