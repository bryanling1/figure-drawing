import {neonIrisPatches} from './eye-neon-patches.mjs'

export const neonCatchlight = '#95effb'

export const neonIrisSwatches = [
  {id: 'neon-iris', label: 'Violet iris', color: '#39275f'},
  {id: 'neon-pupil', label: 'Indigo pupil', color: '#19153e'},
  {id: 'neon-cyan', label: 'Reflected cyan', color: '#30c5eb'},
  {id: 'neon-pink', label: 'Reflected pink', color: '#db499d'},
  {id: 'neon-undertone', label: 'Muted rose violet', color: '#82546f'},
]

export function neonIrisPass({shape, sweep, pupil, cyan, pink, undertone, partial}) {
  return {
    title: 'Build the violet iris',
    mark: sweep, partial, color: 'neon-iris', tool: 'soft', size: 'medium', preset: 'Violet iris base',
    copy: `${shape} Glaze violet across the iris and keep it darkest under the upper lid.`,
    why: 'The upper lid shades the iris while reflected neon colors its two sides.',
    lookFor: 'A quiet violet center with cyan at the left edge and pink at the right.',
    avoid: 'Blending the two reflected colors across the pupil. Leave violet between them.',
    finishedWhen: 'The center and the lid shadow stay dark, both colored edges bend with the iris, and the bottom has a faint warm undertone.',
    halfway: 'The violet center and pupil are placed. Soften the cyan and pink into the two sides.',
    refine: {
      title: 'Place the indigo pupil', tool: 'pen', size: 'small', color: 'neon-pupil', preset: 'Indigo pupil',
      mark: pupil, copy: 'Set the dark pupil inside the violet. Keep its outline legible and leave it free of the catchlight for now.',
    },
    extraActions: [
      {title: 'Glaze cyan at the left edge', tool: 'soft', size: 'small', color: 'neon-cyan', preset: 'Cyan iris edge',
        mark: cyan, copy: 'Follow the left iris edge with a thin cyan glaze. Soften inward to preserve the dark rim and violet center.'},
      {title: 'Glaze pink at the right edge', tool: 'soft', size: 'small', color: 'neon-pink', preset: 'Pink iris edge',
        mark: pink, copy: 'Lay a narrow pink glaze on the right and taper it into the violet under the lid.'},
      {title: 'Warm the bottom slightly', tool: 'soft', size: 'small', color: 'neon-undertone', preset: 'Muted lower undertone',
        mark: undertone, copy: 'Brush a very light touch of muted rose violet along the lower turn. Let it disappear into the cooler iris at both ends.'},
    ],
  }
}

export function neonCatchlightPass(copy) {
  return {
    preset: 'Icy cyan catchlight', copy,
    lookFor: 'One sharp icy cyan reflection over the violet iris.',
    finishedWhen: 'The icy reflection reads clearly and the cyan and pink edge glazes stay soft.',
  }
}

// Use the same violet paint and pupil below the reflection as the final art.
export function neonReflectionReserve(key, iris) {
  const [x, y, width, height, source] = neonIrisPatches[key]
  const patch = `<image x="${x}" y="${y}" width="${width}" height="${height}" href="data:image/webp;base64,${source}"/>`
  return iris ? `<defs>
    <filter id="neon-iris-edge" filterUnits="userSpaceOnUse" x="0" y="0" width="960" height="640"><feGaussianBlur stdDeviation="1"/></filter>
    <mask id="neon-prepared-iris" mask-type="alpha" maskUnits="userSpaceOnUse" width="960" height="640">
      <path d="${iris}" fill="white" stroke="white" stroke-width="6" filter="url(#neon-iris-edge)"/>
    </mask>
  </defs><g mask="url(#neon-prepared-iris)">${patch}</g>` : patch
}
