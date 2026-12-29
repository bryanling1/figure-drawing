const field = {color: '#61586f', label: 'Background violet'}
const light = {color: '#dfbd9f', label: 'Light ochre'}
const shadow = {color: '#88778c', label: 'Shadow mauve'}
const cast = {color: '#463d53', label: 'Cast shadow'}
const palette = [light, shadow, cast, field]

const boundary = 'M502 117 C439 161 402 228 407 299 C411 376 450 449 511 500'
const castShape = 'M413 473 C465 445 537 442 591 435 C644 430 687 423 738 432 C760 440 721 458 679 468 C597 490 502 502 439 499 C414 497 400 486 413 473Z'
const lightPatch = '<path d="M314 234l41-24 35 21-3 47-46 13-38-19z" fill="#c6a58d"/>'
const shadowPatch = '<path d="M482 299l36-17 43 29-13 36-44 7-31-23z" fill="#a1909c"/>'

function label(caption, x, y, leader, tip) {
  return `<path d="${leader}" fill="none" stroke="#302737" stroke-width="7" stroke-linecap="round"/>
    <path d="${leader}" fill="none" stroke="#fff4e8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${tip[0]}" cy="${tip[1]}" r="7" fill="#fff4e8" stroke="#302737" stroke-width="3"/>
    <text x="${x}" y="${y}" fill="#fff4e8" stroke="#302737" stroke-width="4" paint-order="stroke" font-family="sans-serif" font-size="30" font-weight="600">${caption}</text>`
}

const notes = {
  light: label('Light from above left', 99, 107, 'M228 124l50 56', [278, 180]),
  groups: label('Light', 117, 207, 'M193 203l88 35', [281, 238]) +
    label('Shadow', 663, 263, 'M644 253l-80 13', [564, 266]),
  edges: label('Soft turn', 114, 325, 'M235 317l169-16', [404, 301]) +
    label('Hard contact', 570, 548, 'M554 533l-100-38', [454, 495]),
  lost: label('Lost edge', 699, 308, 'M684 299h-73', [611, 299]) +
    label('Visible edge', 677, 402, 'M658 394l-65-13', [593, 381]),
  firstGroup: label('Light group is flat', 86, 239, 'M207 253l129-2', [336, 251]),
  firstSoft: label('Soft above here', 99, 299, 'M314 290l94-4', [408, 286]),
  firstLost: label('Start here', 702, 263, 'M684 253h-79', [605, 253]),
}

function picture({patches = 'none', softness = 'hard', loss = 'none', note} = {}) {
  const blur = softness === 'half' || softness === 'soft' || softness === 'wide'
  const fade = loss === 'half'
    ? 'translate(608 256) scale(86 54)'
    : loss === 'wide' ? 'translate(568 303) scale(160 285)' : 'translate(620 294) scale(118 101)'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
    <defs>
      <mask id="form" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><circle cx="425" cy="307" r="187" fill="white"/></mask>
      <filter id="roll" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${softness === 'wide' ? 39 : 13}"/></filter>
      <linearGradient id="stop" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="280" y2="318"><stop stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
      <mask id="upper"><rect width="960" height="640" fill="url(#stop)"/></mask>
      <radialGradient id="field" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="${fade}">
        <stop offset=".32" stop-color="${field.color}"/><stop offset="1" stop-color="${field.color}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="960" height="640" fill="${field.color}"/>
    <path d="${castShape}" fill="${cast.color}"/>
    <g mask="url(#form)">
      <rect width="960" height="640" fill="${light.color}"/>
      ${!blur || softness === 'half' ? `<path d="${boundary} H780V90H502Z" fill="${shadow.color}"/>` : ''}
      ${blur ? `<g ${softness === 'half' ? 'mask="url(#upper)"' : ''}>
        <rect width="960" height="640" fill="${light.color}"/>
        <path d="${boundary} H780V90H502Z" fill="${shadow.color}" filter="url(#roll)"/>
      </g>` : ''}
      ${patches === 'both' ? lightPatch : ''}
      ${patches !== 'none' ? shadowPatch : ''}
      ${loss !== 'none' ? '<rect width="960" height="640" fill="url(#field)"/>' : ''}
    </g>
    ${notes[note] ?? ''}
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const grouped = picture()
const softened = picture({softness: 'soft'})
const finished = picture({softness: 'soft', loss: 'lost'})

export const edges = {
  id: 'value-and-edges',
  background: field.color,
  canvasLabel: 'Paintable sphere lit from above left',
  palette,
  segments: [
    {
      id: 'value-groups',
      title: 'Group light and dark',
      objective: 'Simplify the lit sphere into two large value shapes.',
      start: picture({patches: 'both'}),
      target: grouped,
      analysis: [
        {label: 'Light direction', image: picture({note: 'light'})},
        {label: 'Value groups', image: picture({note: 'groups'})},
      ],
      actions: [
        {
          title: 'Unify the light',
          copy: 'Cover the darker patch on the upper left with light ochre. Use overlapping strokes inside the lit area and keep the curved boundary intact.',
          tool: 'pen', size: 'large', diameter: 72, color: light.color,
          halfway: {
            image: picture({patches: 'shadow', note: 'firstGroup'}),
            caption: 'The lit area reads as one shape. Leave the patch on the shadow side for the next action.',
          },
        },
        {
          title: 'Unify the shadow',
          copy: 'Cover the lighter patch on the right with shadow mauve. Check the two large shapes in Compare at thumbnail size.',
          tool: 'pen', size: 'large', diameter: 72, color: shadow.color,
        },
      ],
      why: 'Two connected value shapes make the light direction legible even in a small picture.',
      lookFor: 'One clearly lighter area on the left and one clearly darker area on the right.',
      avoid: 'Leaving small patches that break up either value group.',
      finishedWhen: 'The sphere reads as two large shapes when you switch Compare to Thumbnail.',
      repairs: [{
        title: 'Small patches compete with the big shapes',
        image: picture({patches: 'both', note: 'groups'}),
        copy: 'Match the paint to its surrounding value. Fill each patch from the center outward, stopping before the boundary between the groups.',
      }],
    },
    {
      id: 'hard-and-soft',
      title: 'Soften the turning edge',
      objective: 'Blend the shadow on the sphere and preserve the crisp contact below it.',
      start: grouped,
      target: softened,
      analysis: [{label: 'Edge map', image: picture({softness: 'soft', note: 'edges'})}],
      actions: [
        {
          title: 'Blend the top of the turn',
          copy: 'Sweep across the upper half of the curved join with medium pressure. Overlap the short passes until the line softens. Stay inside the silhouette.',
          tool: 'blend', size: 'medium', diameter: 80, strength: .75, sources: [light, shadow],
          halfway: {
            image: picture({softness: 'half', note: 'firstSoft'}),
            caption: 'The upper join is soft. The lower join and the cast shadow stay sharp for now.',
          },
        },
        {
          title: 'Carry the soft edge down',
          copy: 'Soften the lower join with shorter strokes as it nears the bottom. Leave the dark contact where the sphere meets the ground crisp.',
          tool: 'blend', size: 'small', diameter: 54, strength: .75, sources: [light, shadow],
        },
      ],
      why: 'A soft change shows the surface curving away from the light. A sharp contact anchors the sphere to the ground.',
      lookFor: 'A narrow transition across the sphere and a definite dark edge just beneath it.',
      avoid: 'Dragging the blend through the contact shadow or across the entire lit side.',
      finishedWhen: 'The turn feels gradual and the contact still looks crisp.',
      repairs: [{
        title: 'The transition spreads too far',
        image: picture({softness: 'wide'}),
        copy: 'Use the eraser to restore the prepared value groups where the mix spread. Start again with shorter passes centered on the join.',
      }],
    },
    {
      id: 'lost-edge',
      title: 'Lose part of the silhouette',
      objective: 'Match a short section of the shadow side to the surrounding background.',
      start: softened,
      target: finished,
      analysis: [{label: 'Edge map', image: picture({softness: 'soft', loss: 'lost', note: 'lost'})}],
      actions: [
        {
          title: 'Match the background',
          copy: 'With the soft brush, make a short pass over the right contour just above its widest point. Build up the background violet until the line disappears there.',
          tool: 'soft', size: 'medium', diameter: 88, color: field.color,
          halfway: {
            image: picture({softness: 'soft', loss: 'half', note: 'firstLost'}),
            caption: 'A short piece of the edge disappears into the background. The surrounding contour still describes the sphere.',
          },
        },
        {
          title: 'Extend the lost section',
          copy: 'Move down past the widest point with light overlapping strokes. Lift before the lower curve so the contour gradually returns.',
          tool: 'soft', size: 'large', diameter: 144, color: field.color,
        },
      ],
      why: 'Where the sphere and background share a value, the eye can complete the missing boundary.',
      lookFor: 'A short disappearing edge on the right, with the stronger edges above, below and at the contact still carrying the form.',
      avoid: 'Softening the whole contour or drawing a line to replace the edge you lost.',
      finishedWhen: 'The sphere still reads at thumbnail size and part of its shadow side merges into the background.',
      repairs: [{
        title: 'Too much of the sphere disappears',
        image: picture({softness: 'soft', loss: 'wide'}),
        copy: 'Erase along the upper and lower right curve to restore the prepared contour. Keep a shorter patch of matching value near the middle.',
      }],
    },
  ],
}
