const paper = '#f4ece0'
const lane = '#e9ddcf'
const guide = '#b8a394'
const mulberry = {color: '#724e67', label: 'Mulberry'}
const clay = {color: '#a66958', label: 'Red clay'}
const slate = {color: '#596e7c', label: 'Blue slate'}
const taperDiameter = 48

function board(art) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
    <rect width="960" height="640" fill="${paper}"/>
    ${art}
  </svg>`)}`
}

function track(y, {marked = true} = {}) {
  return `<rect x="95" y="${y - 65}" width="770" height="130" rx="20" fill="${lane}"/>
    ${marked ? `<path d="M154 ${y}H806" stroke="${guide}" stroke-width="2" stroke-dasharray="4 12" stroke-linecap="round"/>
    <circle cx="154" cy="${y}" r="5" fill="${guide}"/><circle cx="806" cy="${y}" r="5" fill="${guide}"/>` : ''}`
}

function ramps(painted = 0) {
  return board(`${track(225, {marked: painted < 1})}${track(415, {marked: painted < 2})}
    ${painted >= 1 ? `<path d="M154 214 Q463 211 806 199 A26 26 0 0 1 806 251 Q463 239 154 236 A11 11 0 0 1 154 214Z" fill="${mulberry.color}"/>` : ''}
    ${painted >= 2 ? `<path d="M154 389 Q463 403 806 404 A11 11 0 0 1 806 426 Q463 427 154 441 A26 26 0 0 1 154 389Z" fill="${mulberry.color}"/>` : ''}`)
}

function tapers(painted = false) {
  // Sample the guide curve with the firm brush's pressure-to-radius response.
  const tip = Array.from({length: 65}, (_, index) => {
    const t = index / 64
    const u = 1 - t
    const x = u ** 3 * 53 + 3 * u ** 2 * t * 105 + 3 * u * t ** 2 * 104 + t ** 3 * 183
    const y = u ** 3 * 398 + 3 * u ** 2 * t * 363 + 3 * u * t ** 2 * 261 + t ** 3 * 227
    const radius = taperDiameter / 2 * (.21 + .79 * (.73 - .65 * t))
    return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${radius.toFixed(2)}"/>`
  }).join('')
  const cells = [105, 365, 625]
  return board(`<defs><g id="taper" fill="${slate.color}">${tip}</g></defs>` + cells.map(x => `<g transform="translate(${x} 0)">
    <rect y="150" width="230" height="340" rx="20" fill="${lane}"/>
    ${painted
      ? '<use href="#taper"/>'
      : `<path d="M53 398 C105 363 104 261 183 227" fill="none" stroke="${guide}" stroke-width="2" stroke-dasharray="4 12" stroke-linecap="round"/>
      <circle cx="53" cy="398" r="5" fill="${guide}"/><circle cx="183" cy="227" r="4" fill="${guide}"/>`}
    </g>`).join(''))
}

function passes(painted = 0) {
  const positions = [244, 276, 308, 340, 372]
  return board(`<rect x="93" y="177" width="774" height="262" rx="20" fill="${lane}"/>
    ${positions.map((y, index) => index < painted
      ? `<path d="M164 ${y}H796" stroke="${clay.color}" stroke-width="48" stroke-linecap="round"/>`
      : `<path d="M164 ${y}H796" stroke="${guide}" stroke-width="2" stroke-dasharray="4 12" stroke-linecap="round"/>`).join('')}`)
}

function buildup(painted = 0) {
  const band = (y, layers) => Array.from({length: layers}, () =>
    `<rect x="124" y="${y - 30}" width="712" height="60" rx="30" fill="url(#wash)" mask="url(#wash-ends)"/>`).join('')
  return board(`<defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="${mulberry.color}" stop-opacity=".03"/><stop offset=".5" stop-color="${mulberry.color}" stop-opacity=".58"/>
    <stop offset="1" stop-color="${mulberry.color}" stop-opacity=".03"/>
    </linearGradient><linearGradient id="end-fade">
    <stop stop-color="white" stop-opacity="0"/><stop offset=".05" stop-color="white"/>
    <stop offset=".95" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
    </linearGradient><mask id="wash-ends" maskContentUnits="objectBoundingBox">
    <rect width="1" height="1" fill="url(#end-fade)"/>
    </mask></defs>
    ${track(160, {marked: painted < 1})}${track(320, {marked: painted < 2})}${track(480, {marked: painted < 3})}
    ${painted >= 1 ? `<path d="M154 160H806" stroke="${mulberry.color}" stroke-width="44" stroke-linecap="round"/>` : ''}
    ${painted >= 2 ? band(320, 1) : ''}${painted >= 3 ? band(480, 3) : ''}`)
}

export const control = {
  id: 'brush-control',
  background: paper,
  palette: [mulberry, clay, slate],
  segments: [
    {
      id: 'pressure-ramp',
      title: 'Ease into pressure',
      canvasLabel: 'Two horizontal lanes for pressure ramps',
      objective: 'Use the same brush and change the width of a stroke with pressure.',
      start: ramps(),
      target: ramps(2),
      actions: [
        {
          title: 'Go from light to firm',
          copy: 'On the top lane, start with a light touch at the left dot. Increase pressure steadily as you cross the lane, then lift at the right dot.',
          tool: 'pen', size: 'large', diameter: 56, color: mulberry.color,
          halfway: {image: ramps(1), caption: 'The stroke widens gradually in the top lane.'},
        },
        {
          title: 'Go from firm to light',
          copy: 'Repeat on the bottom lane using the same preset. Start firm and ease off while the Pencil is still moving.',
          tool: 'pen', size: 'large', diameter: 56, color: mulberry.color,
        },
      ],
      why: 'With a pressure-sensitive Pencil, more pressure widens the mark. With a mouse, use two sizes side by side to compare the widths.',
      lookFor: 'Two strokes whose widths change smoothly in opposite directions.',
      avoid: 'Pressing suddenly halfway through the lane, which makes a step in the width.',
      finishedWhen: 'You can point to the narrow and wide ends of each stroke in Compare.',
    },
    {
      id: 'lift-and-taper',
      title: 'Taper a curve',
      canvasLabel: 'Three curved guides for practicing a lift',
      objective: 'Lift out of a curve while you are moving to leave a clean, narrow end.',
      start: tapers(),
      target: tapers(true),
      actions: [{
        title: 'Ease off through the turn',
        copy: 'Begin at the lower dot with moderate pressure. Follow the curve upward and ease off through the turn. Lift as you pass the top dot. Repeat in the other two boxes.',
        tool: 'pen', size: 'medium', diameter: taperDiameter, color: slate.color,
      }],
      why: 'A taper narrows while the stroke is still moving. The same motion makes a hair lock or a small accent feel directional.',
      lookFor: 'A smooth curve ending in a thinner tip than its base.',
      avoid: 'Stopping at the top dot with the Pencil still pressed down, which leaves a wide tip.',
      finishedWhen: 'At least one curve tapers at the top. On a mouse, practice a clean lift and a smooth curve.',
    },
    {
      id: 'overlapping-passes',
      title: 'Overlap steady passes',
      canvasLabel: 'Five parallel guides for overlapping brush passes',
      objective: 'Fill a band evenly by guiding each pass along the previous one.',
      start: passes(),
      target: passes(5),
      actions: [{
        title: 'Build the band',
        copy: 'Draw the first two lines at a pace you can steer. Let the second pass overlap the first. Try a quicker third pass with the same pressure, then fill the last two lines at whichever speed keeps the edge steady.',
        tool: 'pen', size: 'large', diameter: 64, color: clay.color,
        halfway: {image: passes(2), caption: 'The first two passes meet with no pale gap.'},
      }],
      why: 'Here stroke speed helps you steer. Pressure and overlap shape the mark, and moving faster alone does not reduce paint flow.',
      lookFor: 'An even field of red clay with no thin paper stripes between passes.',
      avoid: 'Changing pressure to hurry, or spacing the next pass beyond the previous edge.',
      finishedWhen: 'The passes read together as one band at thumbnail size.',
    },
    {
      id: 'flow-and-coverage',
      title: 'Build up soft paint',
      canvasLabel: 'Three horizontal lanes for comparing paint buildup',
      objective: 'Compare strong coverage in one pass with gradual buildup across soft passes.',
      start: buildup(),
      target: buildup(3),
      actions: [
        {
          title: 'Make the firm reference',
          copy: 'Draw one steady Mulberry stroke across the top lane with the Firm brush.',
          tool: 'pen', size: 'medium', diameter: 54, color: mulberry.color,
        },
        {
          title: 'Layer the soft brush',
          copy: 'Make one light pass in the middle lane. In the bottom lane repeat the same pass three times, lifting between strokes. Keep pressure as similar as you can.',
          tool: 'soft', size: 'large', diameter: 72, color: mulberry.color,
          halfway: {image: buildup(2), caption: 'The middle lane shows one soft pass next to the stronger Firm brush reference.'},
        },
      ],
      why: 'Flow is how much paint each dab adds. Opacity describes how much the paper shows through the resulting mark. The Soft brush adds less per dab so repeated passes build coverage.',
      lookFor: 'A firm reference above two softer marks, with stronger coverage in the lowest lane.',
      avoid: 'Pressing harder in the bottom lane. Keep pressure steady so you can judge what the extra passes do.',
      finishedWhen: 'In Compare you can distinguish the single soft pass from the built-up mark.',
    },
  ],
}
