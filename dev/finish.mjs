const background = {color: '#ded4bc', label: 'Warm paper'}
const body = {color: '#bfa34f', label: 'Pear ochre'}
const light = {color: '#dfbc65', label: 'Lit gold'}
const gleam = {color: '#f2d88b', label: 'Scuffed gold'}
const mark = {color: '#956f42', label: 'Russet fleck'}
const leaf = {color: '#71815a', label: 'Leaf olive'}
const vein = {color: '#a5a572', label: 'Leaf green'}
const deep = {color: '#4e6046', label: 'Leaf dark'}

const pear = 'M415 156C445 154 467 169 477 201C486 226 482 254 499 282C516 310 561 337 566 401C573 462 523 513 449 520C378 527 298 506 272 450C247 397 271 349 306 317C338 288 361 265 371 230C380 201 376 166 415 156Z'
const leafShape = 'M432 149C464 111 540 78 628 105C591 148 530 172 483 156C464 150 451 145 432 149Z'
const leafOverfill = 'M459 142C494 143 525 149 545 150C531 177 500 193 476 182C470 168 468 154 459 142Z'
const stem = 'M420 169C417 145 432 116 455 98C462 93 468 99 463 105C440 125 434 148 434 165C431 171 426 173 420 169Z'
const shoulderLine = 'M382 204C382 239 372 268 353 292'
const bellyLine = 'M305 378C293 404 299 427 313 442M322 452l9 8'

function callout(text, x, y, leader, [cx, cy]) {
  return `<path d="${leader}" fill="none" stroke="#f1e6cd" stroke-width="7" stroke-linecap="round"/>
    <path d="${leader}" fill="none" stroke="#4d422f" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="6" fill="#f1e6cd" stroke="#4d422f" stroke-width="2"/>
    <text x="${x}" y="${y}" fill="#3f3327" stroke="#f1e6cd" stroke-width="4" paint-order="stroke" font-family="sans-serif" font-size="27" font-weight="600">${text}</text>`
}

const notes = {
  masses: callout('Fruit mass', 101, 293, 'M224 298L339 325', [339, 325]) +
    callout('Leaf mass', 697, 123, 'M680 117L569 120', [569, 120]),
  blocked: callout('Keep the leaf open', 661, 138, 'M645 127L560 122', [560, 122]),
  gap: callout('Paper gap', 642, 214, 'M624 212L503 170', [503, 170]),
  gapStart: callout('Stop at the bend', 638, 208, 'M622 200L504 169', [504, 169]),
  simplify: callout('Cover these guides', 77, 262, 'M299 253L373 253', [373, 253]) +
    callout('Keep the stem seam', 611, 237, 'M595 228L421 172', [421, 172]),
  guide: callout('Leave this guide for now', 53, 409, 'M283 416L298 416', [298, 416]),
  edges: callout('Leaf edge', 695, 111, 'M679 106L606 109', [606, 109]) +
    callout('Neck edge', 102, 203, 'M232 195L396 174', [396, 174]),
  leaf: callout('End the short edge here', 659, 177, 'M646 159L610 114', [610, 114]),
  finish: callout('Accent cluster', 86, 290, 'M256 301L324 367', [324, 367]) +
    callout('Quiet shadow', 653, 423, 'M634 416L524 431', [524, 431]),
}

function picture({fruit, leaves, paintedStem = leaves, gap, lines, edges, accents, note} = {}) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
    <defs>
      <radialGradient id="table" gradientUnits="userSpaceOnUse" cx="475" cy="513" r="346" gradientTransform="matrix(1 0 0 .38 0 318)">
        <stop stop-color="#b8ab90"/><stop offset="1" stop-color="${background.color}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="fruit" gradientUnits="userSpaceOnUse" cx="346" cy="292" r="260" gradientTransform="rotate(-11 346 292) translate(0 -29) scale(1 1.1)">
        <stop stop-color="${light.color}"/><stop offset=".66" stop-color="${body.color}"/><stop offset="1" stop-color="#8a7242"/>
      </radialGradient>
      <linearGradient id="leaf" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#8f9664"/><stop offset="1" stop-color="${leaf.color}"/></linearGradient>
      <filter id="soft" x="-30%" y="-80%" width="160%" height="260%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <rect width="960" height="640" fill="${background.color}"/>
    <rect width="960" height="640" fill="url(#table)"/>
    <path d="M302 479C345 460 400 459 474 463C546 464 631 483 672 505C683 514 666 525 628 529C569 541 476 546 411 538C356 533 304 523 291 509C282 500 283 489 302 479Z" fill="#9b906b" opacity=".45" filter="url(#soft)"/>
    ${paintedStem ? `<path d="${stem}" fill="#765540"/>` : `<path d="${stem}" fill="none" stroke="#8c7957" stroke-width="3"/>`}
    ${leaves ? `<path d="${leafShape}" fill="url(#leaf)"/>` : `<path d="${leafShape}" fill="none" stroke="#8c7957" stroke-width="3"/>`}
    ${leaves && (!gap || gap === 'tip') ? `<path d="${leafOverfill}" fill="${leaf.color}"/>` : ''}
    ${gap === 'tip' ? `<path d="M545 150C531 177 500 193 476 182L472 167C494 177 520 175 545 150Z" fill="${background.color}"/>` : ''}
    ${gap === 'too-far' ? `<path d="M467 148C490 138 528 141 563 150C539 170 502 174 480 158Z" fill="${background.color}"/>` : ''}
    <path d="${pear}" ${fruit ? 'fill="url(#fruit)"' : 'fill="none" stroke="#8c7957" stroke-width="3"'}/>
    ${fruit && paintedStem ? '<path d="M408 173C413 168 426 166 435 169" fill="none" stroke="#775d3d" stroke-width="5" stroke-linecap="round"/>' : ''}
    ${lines === 'all' || lines === 'heavy' ? `<path d="${shoulderLine}" fill="none" stroke="#927143" stroke-width="${lines === 'heavy' ? 9 : 3}" stroke-linecap="round"/>` : ''}
    ${lines === 'all' || lines === 'belly' || lines === 'heavy' ? `<path d="${bellyLine}" fill="none" stroke="#967444" stroke-width="${lines === 'heavy' ? 9 : 3}" stroke-linecap="round"/>` : ''}
    ${edges ? `<path d="M580 104C597 103 613 105 627 105C616 116 604 124 593 131" fill="none" stroke="${deep.color}" stroke-width="5" stroke-linecap="round"/>` : ''}
    ${edges === 'both' || edges === 'outlined' ? `<path d="M388 188C396 175 408 170 420 169" fill="none" stroke="${gleam.color}" stroke-width="8" stroke-linecap="round"/>` : ''}
    ${edges === 'outlined' ? `<path d="${pear}" fill="none" stroke="${deep.color}" stroke-width="7"/><path d="${leafShape}" fill="none" stroke="${deep.color}" stroke-width="7"/>` : ''}
    ${accents ? `<path d="M321 367C326 354 333 346 344 337M316 378l-2 5" fill="none" stroke="${gleam.color}" stroke-width="7" stroke-linecap="round"/>` : ''}
    ${accents === 'finished' || accents === 'overworked' ? `<path d="M584 122C569 126 551 130 537 131" fill="none" stroke="${vein.color}" stroke-width="4" stroke-linecap="round"/>
      <g fill="${mark.color}"><circle cx="350" cy="354" r="2.9"/><circle cx="341" cy="365" r="2.2"/><circle cx="358" cy="372" r="2.8"/><circle cx="327" cy="389" r="2"/><circle cx="349" cy="389" r="1.7"/></g>` : ''}
    ${accents === 'overworked' ? `<g fill="none" stroke="${gleam.color}" stroke-width="5" stroke-linecap="round">
      <path d="M396 191C427 182 449 197 453 231m18 54c15 38 64 71 66 107m-16 20c-17 60-83 79-147 68m-15-11c-44-14-68-43-67-69m19-61c12-19 38-37 55-60"/>
      <path d="M469 144Q488 135 515 130t89-21m59 392-19 1"/>
    </g><g fill="${mark.color}">${Array.from({length: 56}, (_, index) => {
    const angle = index * 2.39996
    const radius = Math.sqrt(index + 1) * 15
    return `<circle cx="${(419 + radius * Math.cos(angle)).toFixed(1)}" cy="${(400 + .82 * radius * Math.sin(angle)).toFixed(1)}" r="${2 + index % 4}"/>`
  }).join('')}</g>` : ''}
    ${notes[note] ?? ''}
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const blocked = {fruit: true, leaves: true, lines: 'all'}
const shaped = {...blocked, gap: 'clear'}
const simplified = {...shaped, lines: 'none'}
const edged = {...simplified, edges: 'both'}
const finished = {...edged, accents: 'finished'}

export const finish = {
  id: 'shape-finish',
  background: background.color,
  canvasLabel: 'Gold pear with one olive leaf on warm paper',
  palette: [background, gleam, light, body, mark, vein, leaf, deep],
  segments: [
    {
      id: 'block-shapes',
      title: 'Block the two large shapes',
      objective: 'Set a large fruit mass and a smaller leaf mass before adding detail.',
      start: picture({lines: 'all'}),
      target: picture(blocked),
      analysis: [{label: 'Large masses', image: picture({...blocked, note: 'masses'})}],
      actions: [
        {title: 'Paint the fruit mass', copy: 'Fill the belly with broad, overlapping Pear ochre passes. Switch to the smaller size to reach the neck. Carry the color through the interior to make one connected shape.', tool: 'pen', size: 'large', diameter: 96, color: body.color,
          halfway: {image: picture({fruit: true, lines: 'all', note: 'blocked'}), caption: 'The fruit is one mass. Leave the outlined leaf and stem for the next action.'}},
        {title: 'Block the leaf', copy: 'Sweep Leaf olive from the stem out to the leaf point. Switch to the small size at the tip. Leave the gap under the leaf for the next stage.', tool: 'pen', size: 'medium', diameter: 48, color: leaf.color,
          halfway: {image: picture({...blocked, paintedStem: false}), caption: 'The pear and leaf read as two connected masses. The narrow stem is still just an outline.'}},
        {title: 'Connect the stem', copy: 'Use Russet fleck in one narrow curve from the top of the pear to the top of the stem. Use a tiny stroke across the seam at its foot.', tool: 'pen', size: 'small', diameter: 13, color: mark.color},
      ],
      why: 'Keep the biggest mass legible and let the smaller mass support it. Begin a painted head the same way by organizing the face and hair into clear shapes.',
      lookFor: 'One broad tapering pear shape and one leaf shape pointing across it.',
      avoid: 'Dividing the belly into many isolated small patches.',
      finishedWhen: 'The pear and leaf can be recognized with Thumbnail in Compare.',
      repairs: [
        {title: 'The neck still looks like an empty outline', image: picture({leaves: true, lines: 'all'}), copy: 'Return to Pear ochre and connect the upper neck to the full belly. Reduce the size at the shoulder if you need more control.'},
      ],
    },
    {
      id: 'negative-space',
      title: 'Carve the gap under the leaf',
      objective: 'Use the shape of the paper to clarify the leaf’s lower edge.',
      start: picture(blocked),
      target: picture(shaped),
      analysis: [{label: 'Negative space', image: picture({...shaped, note: 'gap'})}],
      actions: [
        {title: 'Open the gap from the tip', copy: 'Paint Warm paper inward below the leaf tip. Follow the lower edge toward the bend and keep the wedge wider at the right.', tool: 'pen', size: 'medium', diameter: 36, color: background.color,
          halfway: {image: picture({...blocked, gap: 'tip', note: 'gapStart'}), caption: 'The open end of the gap is clear. A little olive still bridges the leaf and neck near the stem.'}},
        {title: 'Taper the paper wedge', copy: 'Continue into the narrow gap with a smaller brush. Keep the hinge where the leaf meets the stem intact.', tool: 'pen', size: 'small', diameter: 19, color: background.color},
      ],
      why: 'The space around a form can describe it as clearly as the paint inside it. The same approach clarifies the gap between a hand and the torso.',
      lookFor: 'A paper wedge that narrows toward the stem and opens out below the leaf.',
      avoid: 'Cutting through the stem or removing the lower leaf edge entirely.',
      finishedWhen: 'The leaf separates from the pear near the right and still looks attached at the stem.',
      repairs: [
        {title: 'The paper cuts into the leaf', image: picture({...shaped, gap: 'too-far'}), copy: 'Erase onto the prepared olive near the cut, then repaint the smaller paper wedge just below the leaf.'},
      ],
    },
    {
      id: 'simplify-lines',
      title: 'Paint over redundant lines',
      objective: 'Let the color describe the pear and keep the short seam at the stem.',
      start: picture(shaped),
      target: picture(simplified),
      analysis: [{label: 'Line edits', image: picture({...shaped, note: 'simplify'})}],
      actions: [
        {title: 'Remove the neck guide', copy: 'Cover the fine line inside the neck with Lit gold. Use short passes just over the mark so most of the surrounding paint stays visible.', tool: 'pen', size: 'small', diameter: 16, color: light.color,
          halfway: {image: picture({...shaped, lines: 'belly', note: 'guide'}), caption: 'The neck is clear. Leave the lower guide and the small seam at the stem.'}},
        {title: 'Merge the belly guide into the color', copy: 'Follow the lower guide with a small Soft brush using Lit gold. Use one more pass only where you can still see the line.', tool: 'soft', size: 'small', diameter: 32, color: light.color},
      ],
      why: 'A change of color can do the work of a line. Paint over redundant lines on a cheek while keeping a short crease where forms overlap.',
      lookFor: 'A continuous mass inside the pear and a small seam where the stem enters it.',
      avoid: 'Replacing the faint construction marks with darker contour strokes.',
      finishedWhen: 'The old guides disappear and the neck and belly still read as one shape.',
      repairs: [
        {title: 'The two guides turn into heavy stripes', image: picture({...shaped, lines: 'heavy'}), copy: 'Cover the marks with nearby gold. Use the eyedropper to sample the color directly next to a guide before painting over it.'},
      ],
    },
    {
      id: 'restore-edges',
      title: 'Restore two short edges',
      objective: 'Give the leaf’s point and the pear’s neck selective crisp accents.',
      start: picture(simplified),
      target: picture(edged),
      analysis: [{label: 'Selected edges', image: picture({...edged, note: 'edges'})}],
      actions: [
        {title: 'Sharpen the leaf point', copy: 'Follow the final part of the upper leaf edge with Leaf dark. Briefly turn the stroke around the point, then lift while the rest of the leaf edge stays quiet.', tool: 'pen', size: 'small', diameter: 6, color: deep.color,
          halfway: {image: picture({...simplified, edges: 'leaf', note: 'leaf'}), caption: 'A short crisp turn defines the point. The neck keeps its earlier edge for now.'}},
        {title: 'Catch the neck edge with gold', copy: 'Use Scuffed gold along the top-left shoulder of the neck. Keep the stroke short and just inside the silhouette. Lift before the stem seam.', tool: 'pen', size: 'small', diameter: 8, color: gleam.color},
      ],
      why: 'A few defined edges show where to look. On a portrait, favor the upper lid at the focal eye and keep the surrounding cheek edges quieter.',
      lookFor: 'Two crisp accents surrounded by simpler edges.',
      avoid: 'Tracing all the way around the pear or the leaf.',
      finishedWhen: 'The edges make the point and shoulder easy to find without turning the pear into a line drawing.',
      repairs: [
        {title: 'A continuous outline takes over', image: picture({...simplified, edges: 'outlined'}), copy: 'Restore the prepared edges with the eraser and reapply only the two short accents shown in Selected edges.'},
      ],
    },
    {
      id: 'finish-comparison',
      title: 'Finish at the focus',
      objective: 'Compare three levels of finish, then place a few marks near the focus.',
      start: picture(edged),
      target: picture(finished),
      analysis: [
        {label: 'Underworked', image: picture(edged)},
        {label: 'Finished', image: picture({...finished, note: 'finish'})},
        {label: 'Overworked', image: picture({...edged, accents: 'overworked'})},
      ],
      actions: [
        {title: 'Place one broken highlight', copy: 'Add a short curved Scuffed gold accent high on the lit belly, with one brief skip below it. Keep the shaded side as it is.', tool: 'pen', size: 'small', diameter: 7, color: gleam.color,
          halfway: {image: picture({...edged, accents: 'spot', note: 'finish'}), caption: 'The first highlight draws the eye to the lit belly. The surrounding paint stays quiet.'}},
        {title: 'Add a few skin flecks', copy: 'Tap three to five small Russet flecks near the gold highlight, with one or two lighter touches. Compare with Overworked to decide where to stop.', tool: 'pen', size: 'small', diameter: 5, color: mark.color},
        {title: 'Suggest a short leaf vein', copy: 'Trace a brief Leaf green mark inside the point. Lift before it reaches halfway along the leaf. Check Thumbnail to see which area catches your eye.', tool: 'pen', size: 'small', diameter: 4, color: vein.color},
      ],
      why: 'Concentrated detail makes the main area easier to find. On a portrait, a few accents around an eye can carry the focus while broader cheek and forehead shapes stay simple.',
      lookFor: 'A small cluster on the lit pear and a quieter leaf with one short vein.',
      avoid: 'Spreading equally bright marks and speckles across the shadow.',
      finishedWhen: 'The pear still reads in two large shapes and the eye lands on a small lit cluster.',
      repairs: [
        {title: 'Details compete across the fruit', image: picture({...edged, accents: 'overworked'}), copy: 'Erase the extra speckles and shine back to the prepared paint, starting on the shadow side. Keep one broken highlight and a small group of flecks.'},
      ],
    },
  ],
}
