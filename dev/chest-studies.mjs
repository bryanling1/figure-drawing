const viewNames = {front: 'Front', quarter: '¾ front', side: 'Side', above: 'Above', below: 'Below'}

const views = {
  front: {
    intro: 'Compare the two front planes across the sternum and follow both into the rounded ribs.',
    under: 'Let the two lower turns rise separately toward the center.',
    ribs: 'Wrap the outer turns inward on both sides while preserving a broad middle plane.',
    plane: 'Use the sternum to check continuity across the two planes. Let the nearer light determine their relative brightness.',
    contact: 'Use two short inward strokes where the arms meet the rib cage.',
    finish: 'Keep the highest contrast away from the center unless the reference lights it directly.',
  },
  quarter: {
    intro: 'Compare the broad near plane with the compressed far plane across the turned sternum.',
    under: 'Give the near underside a longer arc and compress the far one toward the turned center.',
    ribs: 'Carry the near ribs toward the back and narrow the far-side plane where it recedes.',
    plane: 'Keep the wider sweep on the near plane and fit the shorter passage inside the far contour.',
    contact: 'Weight the near overlap and shorten any far-side crease as it disappears around the turn.',
    finish: 'Follow the diagonal sweep of the turned planes. Break the accent where a plane rolls away.',
  },
  side: {
    intro: 'Use the single forward chest contour and the arm overlap to place the depth of the rib cage.',
    under: 'Start inside the forward contour and carry the shadow back toward the arm.',
    ribs: 'Place the main side-plane transition in front of the hanging arm.',
    plane: 'Limit the frontal plane to the narrow strip visible along the profile.',
    contact: 'Keep the narrowest, darkest overlap just in front of the upper arm.',
    finish: 'Keep the accent small where the forward contour turns out of sight.',
  },
  above: {
    intro: 'The shoulder span opens from above while the rib cage narrows toward the lower crop.',
    under: 'Keep the lower turns shallow as the chest recedes below the top planes.',
    ribs: 'Let the side turns converge gently toward the bottom of the frame.',
    plane: 'Open the widest part of the glaze across the exposed upper plane and taper it down as the chest recedes.',
    contact: 'Squat the underarm marks to match the shortened overlaps.',
    finish: 'Follow the exposed upper plane with a short, shallow accent.',
  },
  below: {
    intro: 'From below, the rib cage projects toward you and the collarbone span recedes.',
    under: 'Give the visible underside more depth as it rolls into the projecting ribs.',
    ribs: 'Extend the rib plane toward the lower crop and taper the turn toward the receding chest.',
    plane: 'Keep brighter upper-plane shapes comparatively narrow above the exposed undersides.',
    contact: 'Place the deepest point of each fold high in the visible overlap and taper it into the rib turn.',
    finish: 'Keep the small bright touch near the edge of the upper plane.',
  },
}

const models = {
  Female: {
    intro: 'Follow the rib cage through the fitted top and use the opening and armholes to locate its turns.',
    under: 'Use the fabric value to describe the lower turn in one connected sweep.',
    ribs: 'Carry the turning value down the material and keep the narrow exposed skin separate at the lower crop.',
    plane: 'Stop the fabric glaze at the neckline so the skin can keep its own value.',
    contact: 'Set the deepest occlusion in the fabric just inside the armhole.',
  },
  Male: {
    intro: 'Follow each pectoral from the sternum to its insertion beside the upper arm.',
    under: 'Soften the lower pectoral shadow into the flatter ribs.',
    ribs: 'Keep these rib-plane shadows softer than the short underarm folds.',
    plane: 'Let the upper chest light soften underneath the collarbone ridge.',
    contact: 'Nest the short crease where the pectoral slips in front of the upper arm.',
  },
}

const fromLeft = (label, color) => ({
  label, color, x: 23, y: 74,
  paths: ['M38 94L134 136', 'M36 129L124 165'],
})
const fromRight = (label, color) => ({
  label, color, x: 937, y: 74, align: 'end',
  paths: ['M922 94L826 136', 'M924 129L836 165'],
})

const lights = {
  daylight: {
    label: 'Daylight',
    skin: ['#edaf97', '#b47570', '#ffe3cb', '#9b5354'],
    fabric: ['#626d85', '#424960', '#9ca9c1', '#33394c'],
    sources: [fromLeft('Diffuse daylight', '#6e4846')],
    intro: 'Keep the transitions wide under the diffuse daylight.',
    under: 'Brush a soft glaze along the lower chest and feather it down into the rib plane.',
    ribs: 'Glaze a lighter amount of the same shade down the sides and soften it inward.',
    plane: 'Sweep a broad pale glaze across the upper plane and soften the lower edge.',
    finish: ['Place the small plane light', 'Soft highlight', 'lit', 'light',
      'Place a small, soft accent within the broad light and lift your brush as the surface turns.'],
  },
  'side-light': {
    label: 'Side light',
    skin: ['#be7f70', '#784957', '#ffd3a7', '#4a2c42'],
    fabric: ['#55566f', '#34334b', '#989fba', '#292638'],
    sources: [fromLeft('Warm side light', '#ffe3ba')],
    intro: 'Use the light from the left to make two connected value families.',
    under: 'Join the shaded surface on the right as it rolls under the chest. Use the reference to judge where it opens into the light.',
    ribs: 'Carry the right shadow into the rib cage as one turning plane. Keep the lighter side quieter.',
    plane: 'Sweep the warm light across the left-facing plane and soften it approaching the shadow family.',
    finish: ['Place the strongest side light', 'Warm turning accent', 'lit', 'light',
      'Set the brightest short stroke on the left-facing turn and feather it into the earlier glaze.'],
  },
  'rim-light': {
    label: 'Rim light',
    skin: ['#633943', '#3b252d', '#ffc176', '#2c1b25'],
    fabric: ['#3f364c', '#262333', '#a46f73', '#221c2c'],
    bounce: '#ac6956',
    sources: [fromLeft('Golden backlight', '#ffd488')],
    intro: 'Keep the value range narrow inside the form and save the strongest gold for the edge.',
    under: 'Hold the turn of the chest in a dark, narrow value range. Use a little darker paint on the underside.',
    ribs: 'Let the rib shadows emerge from the shared dark interior. Keep the transitions subtle.',
    plane: 'Put a restrained warm bounce just inside the silhouette and leave the outer edge open.',
    finish: ['Lay the broken golden rim', 'Thin golden rim', 'rim', 'light',
      'Skim the silhouette with gold. Vary the width and lift wherever the contour rolls away from the source.'],
  },
  neon: {
    label: 'Neon',
    skin: ['#60507f', '#372954', '#86edf9', '#29203f'],
    fabric: ['#444b77', '#29294e', '#82dafa', '#232744'],
    pink: '#fd6fc4',
    sources: [fromLeft('Cyan source', '#8cecff'), fromRight('Pink source', '#ff93d6')],
    intro: 'Use a violet middle value between the cyan and pink sources.',
    under: 'Glaze indigo into the underside and leave room for the colored lights to turn inward from each edge.',
    ribs: 'Carry the indigo through the ribs while preserving a continuous violet bridge between the two lights.',
    plane: 'Glaze cyan into the left-facing upper plane. Let it fade toward the violet before reaching the middle.',
    finish: ['Wrap pink around the opposite turn', 'Pink edge glaze', 'pink', 'pink',
      'Carry pink in from the right and let it lose strength before reaching the cyan.'],
  },
}

function formatStroke(diameter, zoneWidth, feather) {
  return {diameter, zoneWidth, feather, tool: 'soft',
    size: diameter < 40 ? 'small' : diameter < 75 ? 'medium' : 'large'}
}

function study(gender, view, lightKey, form, background) {
  const {point, path} = form
  const key = `chest-${gender.toLowerCase()}-${view}-${lightKey}`
  const fitted = gender === 'Female'
  const pose = views[view]
  const model = models[gender]
  const lighting = lights[lightKey]
  const [base, shadow, light, accent] = lighting.skin
  const [fabric, fabricShadow, fabricLight, fabricAccent] = lighting.fabric
  const swatches = fitted ? [
    {id: 'fabric', color: fabric, label: 'Top midtone'},
    {id: 'fabric-shadow', color: fabricShadow, label: 'Top shade'},
    {id: 'fabric-light', color: fabricLight, label: 'Top light'},
    {id: 'fabric-accent', color: fabricAccent, label: 'Deep fabric fold'},
  ] : []
  if (lighting.bounce) swatches.push({id: 'bounce', color: lighting.bounce, label: 'Warm bounce'})
  if (lighting.pink) swatches.push({id: 'pink', color: lighting.pink, label: 'Pink light'})
  const route = name => form[name].map(path).join(' ')
  const tinted = color => fitted ? `fabric-${color}` : color
  const stage = (id, title, preset, copy, color, shape, diameter, zoneWidth, feather, teaching) => ({
    id: `${key}-${id}`, title, preset, copy, color,
    mark: route(shape), zone: route(shape),
    partial: form[shape].length > 1 ? path(form[shape][0]) : undefined,
    ...formatStroke(diameter, zoneWidth, feather), ...teaching,
  })
  const [finishTitle, finishPreset, finishRoute, finishColor, finishCopy] = lighting.finish
  const shadedRibs = lightKey === 'side-light' ? 'rightRib' : 'ribs'
  const upperPlane = lightKey === 'rim-light' ? 'bounce' : lightKey === 'daylight' ? 'plane' : 'leftPlane'
  const stages = [
    stage('underside', 'Turn the chest into shadow', 'Lower turn glaze',
      `${lighting.under} ${pose.under} ${model.under}`, tinted('shadow'), 'under', 90, 138, 15, {
        why: 'The underside turns out of the light before it meets the ribs.',
        note: 'Soften the lower turn into the ribs',
        lookFor: 'A curved transition with a broader value above it.',
        avoid: 'If the shade becomes a horizontal stripe, soften the outer edges along the rib cage.',
        finishedWhen: 'The chest turns gradually underneath.',
        halfway: 'Set the middle of the lower turn first, then fade its ends into the adjoining paint.',
      }),
    stage('ribs', 'Wrap the rib cage', 'Side-plane glaze',
      `${lighting.ribs} ${pose.ribs} ${model.ribs}`, tinted('shadow'), shadedRibs, 82, 124, 15, {
        why: 'The side values carry the chest volume through the rest of the rib cage.',
        note: 'Follow the ribs toward the lower crop',
        lookFor: 'A side plane that recedes from the front without a hard border.',
        avoid: 'If the side goes flat, carry a little of the base color into its inner edge.',
        finishedWhen: 'The rib cage reads as one rounded mass beneath the chest.',
        halfway: 'Find the upper join first and pull the glaze downward through the turn.',
      }),
    stage('upper-plane', 'Build the upper plane', 'Broad upper-plane glaze',
      `${lighting.plane} ${pose.plane} ${model.plane}`,
      lightKey === 'rim-light' ? fitted ? 'fabric-light' : 'bounce' : tinted('light'), upperPlane, 69, 106, 14, {
        why: 'The upper plane faces a different direction from the lower turn and the sides.',
        note: 'Keep the broad plane distinct from the edge',
        lookFor: 'A broad, tapered value shift held within the upper plane.',
        avoid: 'If the light looks like a line, widen its center and soften the edge facing inward.',
        finishedWhen: 'The upper plane reads over the lower turn and the chosen light stays coherent.',
        halfway: 'Set the widest part first and fade it toward the turning surface.',
      }),
    stage('contact', fitted ? 'Set the armhole overlap' : 'Set the chest-to-arm overlap', 'Tapered contact shade',
      `${model.contact} ${pose.contact}`, tinted('accent'), 'contact', 24, 52, 7, {
        why: 'A narrow dark describes the place where one form cuts off the light reaching another.',
        note: 'Taper the contact shade into the larger shadow',
        lookFor: 'A small, deeper accent within the larger value family.',
        avoid: 'If the crease runs all the way down like an outline, taper it into the existing shade.',
        finishedWhen: 'Each visible arm overlap is clear and the larger planes still dominate.',
        halfway: 'Touch in the deepest point first and soften the remaining length.',
        compare: true,
      }),
    stage('finish', finishTitle, finishPreset,
      `${finishCopy} ${pose.finish}`, finishColor === 'light' && lightKey !== 'rim-light' ? tinted('light') : finishColor,
      finishRoute, lightKey === 'rim-light' ? 15 : lightKey === 'neon' ? 55 : 34,
      lightKey === 'rim-light' ? 40 : lightKey === 'neon' ? 99 : 64, lightKey === 'rim-light' ? 5 : 9, {
        why: 'The final accent describes the light direction while preserving the earlier planes.',
        note: 'Keep the final light selective',
        lookFor: 'An accent tied to the curvature and consistent with the source.',
        avoid: 'If the accent looks detached, soften one end back into the nearby plane.',
        finishedWhen: 'The strongest light follows the form and leaves the chest and rib turn readable.',
        halfway: 'Put the strongest portion down first and reduce pressure as you leave it.',
      }),
  ]
  if (lightKey === 'side-light' && form.ribs.length > 1) {
    stages[1].extraActions = [{
      title: 'Soften the lit side of the ribs', preset: 'Rib midtone veil', tool: 'soft', size: 'medium', diameter: 67,
      color: fitted ? 'fabric' : 'base', mark: path(form.ribs[0]),
      copy: 'Draw a little midtone along the lighter side. Blend toward the front and leave the stronger shadow across the torso.',
    }]
    stages[1].zone += ' ' + path(form.ribs[0])
  }
  if (lightKey === 'neon') {
    stages.at(-1).extraActions = [{
      title: 'Restore a cyan edge touch', preset: 'Cool edge accent', color: 'light',
      tool: 'soft', diameter: 20, size: 'small', mark: route('lit'),
      copy: 'Place a small cyan touch on the left and ease it into the adjoining cyan glaze.',
    }]
    stages.at(-1).zone += ' ' + route('lit')
  }
  return {
    key, subject: 'Chest', unit: 'Upper body', gender, view: viewNames[view], lighting: lighting.label,
    title: `Chest · ${gender} · ${viewNames[view]}`,
    intro: `${pose.intro} ${model.intro} ${lighting.intro}`,
    background, base, shadow, light, accent, swatches,
    colorLabels: {base: 'Skin midtone', shadow: 'Skin shade', light: lightKey === 'rim-light' ? 'Gold rim' : lightKey === 'neon' ? 'Cyan light' : 'Skin light', accent: 'Skin contact shade'},
    lightSources: lighting.sources,
    outline: path(form.outline),
    lines: [...(fitted ? [form.top] : []), ...form.lines, ...form.under, ...form.contact].map(path),
    landmarks: form.landmarks.map(([label, x, y, tx, ty]) => [label, ...point(x, y), ...point(tx, ty)]),
    baseShapes: fitted ? [{color: 'fabric', path: path(form.top)}] : [],
    stages,
  }
}

function checkpoint(source, form) {
  const {gender} = source
  const {path} = form
  const fitted = gender === 'Female'
  const key = `chest-${gender.toLowerCase()}-checkpoint`
  return {
    ...source, key, reference: source.key, checkpoint: true,
    title: `Chest checkpoint · ${gender}`,
    intro: fitted
      ? 'Paint the front-view chest on one canvas. Separate the flat skin and top colors, then carry the same soft daylight over the chest, armholes and rounded ribs.'
      : 'Paint the front-view chest on one canvas. Connect the chest and ribs in a base color, turn the lower planes, then place the deepest overlaps and smallest lights.',
    stages: [{
      id: `${key}-block`, title: 'Block in the chest and ribs', block: true,
      zone: source.outline, partial: 'M0 0H960V310H0Z', mark: path(form.block),
      preset: 'Skin block-in', tool: 'pen', size: 'large', diameter: 95, color: 'base',
      copy: fitted
        ? 'Fill the visible shoulders, neck and arms in the skin base. Leave the fitted top open for its own base color.'
        : 'Carry the base color across the collarbones and chest, then down into the rib cage. Use a smaller brush by the silhouette.',
      extraActions: fitted ? [{
        title: 'Block in the fitted top', preset: 'Fabric block-in', tool: 'pen', size: 'large',
        diameter: 105, color: 'fabric', mark: path(form.fabricBlock),
        copy: 'Fill the fitted top with its midtone. Follow the neckline and armholes so the separate planes stay legible.',
      }] : [],
      why: 'A connected block-in establishes the silhouette and gives the later values a continuous surface.',
      note: 'Fill the silhouette before placing the shadow',
      lookFor: 'An uninterrupted block-in spanning the neck, chest and ribs.',
      avoid: 'Use a smaller brush along edges if thin gaps split the silhouette.',
      halfway: 'The upper area is blocked in. Continue down through the remaining shape.',
      finishedWhen: 'The silhouette is filled and the plane guides remain readable.',
    }, ...source.stages.map(stage => ({...stage, id: stage.id.replace(source.key, key)}))],
  }
}

/* Atlas-coordinates follow the Daylight drawing for each row. The four lighting
   columns keep the figures in registration, and the WebPs trim the panel rules. */
function form(height, geometry) {
  const point = (x, y) => [Math.round((x - 2) * 960 / 339), Math.round((y - 2) * 640 / (height - 4))]
  const path = source => source.replace(/(\d+) (\d+)/g, (_, x, y) => point(x, y).join(' '))
  const {ribs, plane} = geometry
  return {...geometry, point, path, rightRib: [ribs.at(-1)], leftPlane: [plane[0]]}
}

const female = {
  front: form(225, {
    outline: 'M145 0 L199 0 Q198 15 210 22 Q240 34 265 39 C291 47 296 78 290 112 C289 129 292 170 292 185 L304 225 L257 225 Q254 165 248 145 Q242 175 234 199 L240 225 L105 225 L112 204 Q108 178 99 144 Q92 185 90 225 L43 225 Q56 166 54 116 Q43 75 65 50 Q79 35 102 36 Q124 27 134 23 Q146 19 145 0Z',
    top: 'M140 17 Q151 42 177 43 Q199 42 204 17 L213 22 Q214 53 236 81 C250 99 257 108 251 133 Q247 157 236 191 L234 207 Q169 209 112 207 Q112 177 100 149 C90 132 90 111 99 96 Q115 74 123 54 L132 23Z',
    lines: ['M141 21 Q153 44 175 46 Q198 45 204 24', 'M112 204 Q173 207 234 205'],
    under: ['M105 141 Q127 155 156 142 Q178 133 192 140 Q219 153 241 140'],
    ribs: ['M108 153 Q117 179 143 196', 'M244 148 Q237 174 223 197'],
    plane: ['M103 108 Q114 80 151 69', 'M178 66 Q218 71 237 102'],
    contact: ['M99 99 Q92 113 96 127', 'M244 96 Q254 109 251 125'],
    bounce: ['M100 112 Q104 90 128 67'],
    rim: ['M55 104 Q49 51 83 41 Q108 34 130 26'],
    lit: ['M103 99 Q112 84 126 80'],
    pink: ['M235 82 Q266 106 249 140'],
    block: 'M65 161 Q74 111 77 76 Q95 52 125 38 M153 13 Q175 21 194 13 M229 41 Q268 49 274 79 L278 179 M120 216 L224 216',
    fabricBlock: 'M133 81 Q166 56 211 69 Q240 90 228 121 L113 121 Q124 162 167 148 Q210 130 222 161 L212 185 Q168 197 134 184',
    landmarks: [['Near armhole', 12, 151, 95, 119], ['Neckline', 281, 48, 177, 43], ['Rib turn', 305, 211, 230, 179]],
  }),
  quarter: form(230, {
    outline: 'M142 0 L200 0 Q197 13 211 23 Q233 35 250 40 Q278 56 271 96 Q280 114 273 136 Q274 188 287 230 L254 230 L249 211 Q201 216 135 212 L130 230 L101 230 Q101 205 110 166 Q102 198 102 230 L53 230 Q63 175 58 116 Q50 76 68 47 Q78 26 103 24 Q132 19 142 9Z',
    top: 'M123 16 Q143 22 151 44 Q161 76 140 100 Q132 110 117 117 L113 150 Q121 182 134 204 L135 213 Q183 214 250 211 Q251 195 259 179 L260 153 Q282 131 274 108 Q268 90 244 66 Q221 46 207 22 L201 18 Q212 42 200 44 Q177 53 137 14Z',
    lines: ['M138 14 Q172 46 193 45 Q213 46 204 26', 'M135 207 Q186 210 249 205'],
    under: ['M126 136 Q151 158 186 138 Q209 124 231 135 Q249 145 267 132'],
    ribs: ['M120 143 Q126 175 161 193', 'M258 148 Q257 173 244 197'],
    plane: ['M147 112 Q169 88 209 86', 'M218 80 Q246 89 264 116'],
    contact: ['M138 100 Q131 113 116 119'],
    bounce: ['M121 125 Q139 120 152 93'],
    rim: ['M60 105 Q55 47 94 28 Q117 26 130 18'],
    lit: ['M145 110 Q156 94 175 87'],
    pink: ['M250 82 Q278 103 270 135'],
    landmarks: [['Near armhole', 28, 33, 140, 101], ['Neckline', 291, 30, 190, 44], ['Rib turn', 301, 192, 242, 178]],
  }),
  side: form(230, {
    outline: 'M165 0 L227 0 Q227 11 235 24 C246 44 252 74 247 104 Q242 125 234 143 Q228 177 225 230 L125 230 Q126 213 122 203 Q113 171 112 151 Q98 138 97 123 Q93 107 113 86 Q142 59 158 38 Q172 25 165 0Z',
    top: 'M158 34 Q179 10 199 10 Q222 6 234 23 Q246 43 249 76 Q246 119 234 144 L237 117 Q250 83 242 58 Q235 26 213 20 Q195 15 177 33 Q157 48 155 77 Q151 100 175 114 Q175 176 180 199 L178 214 Q149 215 123 211 Q123 201 117 185 Q111 169 112 152 Q100 138 97 128 Q91 111 108 92 Q130 69 158 34Z',
    lines: ['M175 114 Q171 89 155 79', 'M124 209 Q152 213 177 210'],
    under: ['M102 132 Q115 154 145 143 Q159 137 170 126'],
    ribs: ['M116 155 Q133 175 159 180'],
    plane: ['M108 115 Q128 96 151 85'],
    contact: ['M166 109 Q176 120 176 139'],
    bounce: ['M105 118 Q113 92 138 77'],
    rim: ['M104 137 Q85 112 116 84 Q143 59 160 34'],
    lit: ['M105 109 Q114 97 126 90'],
    pink: ['M224 33 Q239 53 239 78'],
    landmarks: [['Front plane', 35, 107, 102, 122], ['Armhole', 279, 98, 175, 111], ['Side ribs', 291, 190, 147, 168]],
  }),
  above: form(231, {
    outline: 'M137 0 L210 0 Q230 9 262 18 C306 23 317 52 305 85 Q294 140 296 151 Q307 190 305 231 L269 231 Q261 201 253 176 L246 200 L249 231 L99 231 L108 200 Q99 183 90 169 Q88 197 76 231 L43 231 Q37 200 47 167 Q47 117 45 95 C23 51 38 30 69 20 Q103 12 128 1Z',
    top: 'M131 2 L142 0 Q131 18 140 39 Q149 58 175 58 Q205 56 213 30 Q221 13 209 0 L221 2 Q229 14 228 39 Q230 82 261 115 Q260 139 250 157 Q242 180 238 198 Q227 222 175 224 Q126 221 109 198 Q105 180 96 161 Q84 144 84 113 Q118 76 123 32 Q121 15 131 2Z',
    lines: ['M136 2 Q127 34 149 52 Q178 76 207 49 Q226 30 215 3', 'M112 199 Q156 238 232 205'],
    under: ['M97 153 Q125 173 165 160 Q199 161 217 168 Q240 166 250 153'],
    ribs: ['M101 159 Q110 188 137 199', 'M247 161 Q240 188 218 201'],
    plane: ['M96 121 Q112 96 150 83', 'M165 81 Q207 85 245 115'],
    contact: ['M91 118 Q84 123 90 141', 'M255 113 Q265 126 255 142'],
    bounce: ['M95 127 Q110 100 132 92'],
    rim: ['M40 77 Q34 36 84 17 Q119 7 128 3'],
    lit: ['M93 126 Q103 111 119 100'],
    pink: ['M241 101 Q267 122 251 153'],
    landmarks: [['Near armhole', 18, 139, 85, 114], ['Neckline', 260, 48, 173, 58], ['Raised hem', 292, 220, 214, 211]],
  }),
  below: form(229, {
    outline: 'M144 0 L200 0 Q198 20 207 27 Q228 39 257 39 C293 43 310 72 309 107 Q306 147 321 189 L336 229 L284 229 Q277 192 264 146 Q260 169 248 191 Q245 213 254 229 L87 229 L96 209 Q100 184 79 144 Q75 130 77 122 Q69 160 66 175 L55 229 L8 229 Q27 168 34 124 C32 80 47 52 75 42 Q105 38 128 36 Q144 28 144 0Z',
    top: 'M137 28 Q157 43 177 40 Q196 37 206 29 L213 34 Q227 53 246 62 C263 75 275 97 268 123 Q257 168 246 192 L248 211 Q227 194 169 196 Q115 198 95 210 L96 190 Q91 167 79 133 C67 101 79 74 99 60 Q120 46 130 32Z',
    lines: ['M136 30 Q170 55 207 31', 'M97 204 Q169 177 245 205'],
    under: ['M83 132 Q113 108 143 104 Q171 94 191 99 Q231 105 262 130'],
    ribs: ['M87 147 Q97 171 116 190', 'M259 144 Q249 173 230 190'],
    plane: ['M88 87 Q111 62 154 58', 'M173 59 Q228 57 257 85'],
    contact: ['M79 98 Q72 112 80 131', 'M267 94 Q275 109 268 125'],
    bounce: ['M86 89 Q97 71 127 58'],
    rim: ['M36 105 Q37 59 77 42 Q117 41 130 36'],
    lit: ['M84 85 Q103 67 120 62'],
    pink: ['M230 58 Q260 71 268 102'],
    landmarks: [['Armhole', 19, 144, 78, 119], ['Receding neckline', 284, 24, 180, 40], ['Projected ribs', 302, 209, 224, 176]],
  }),
}

const male = {
  front: form(230, {
    outline: 'M140 0 L203 0 Q202 14 219 22 Q241 35 271 41 C297 47 310 79 302 115 Q308 145 309 172 Q311 198 322 230 L272 230 L271 195 Q257 166 259 145 Q254 172 245 194 Q240 212 243 230 L100 230 Q104 208 97 188 Q88 165 84 144 Q85 161 77 185 Q70 211 73 230 L21 230 Q25 204 31 183 Q32 143 40 114 C32 81 45 47 75 40 Q111 32 133 18 Q143 12 140 0Z',
    lines: ['M80 39 Q124 37 153 43 Q163 45 173 55 Q186 44 202 42 Q238 37 262 40', 'M173 58 Q176 89 175 113'],
    under: ['M85 109 Q102 139 131 134 Q165 130 172 112', 'M178 111 Q190 131 224 136 Q251 133 258 112'],
    ribs: ['M86 137 Q96 160 117 171 Q130 187 128 210', 'M258 137 Q253 164 233 177 Q223 193 223 212'],
    plane: ['M87 84 Q105 56 148 63', 'M192 64 Q225 55 252 83'],
    contact: ['M79 105 Q87 124 86 143', 'M263 105 Q255 125 260 143'],
    bounce: ['M54 79 Q71 54 111 49'],
    rim: ['M40 95 Q39 55 73 41 Q105 34 133 19'],
    lit: ['M88 80 Q101 63 121 59'],
    pink: ['M246 49 Q271 62 277 92'],
    block: 'M151 23 Q173 32 190 24 M54 136 Q67 71 122 72 L236 74 Q266 81 290 134 L300 210 M89 108 Q143 123 240 109 M95 153 Q172 145 246 153 M114 194 Q172 192 229 193 L225 225 M61 135 L55 218',
    landmarks: [['Collarbone', 29, 31, 117, 41], ['Sternum', 295, 37, 176, 65], ['Rib turn', 333, 205, 239, 179]],
  }),
  quarter: form(228, {
    outline: 'M158 0 L220 0 Q220 21 232 29 Q250 38 267 42 C289 49 295 79 290 114 Q284 141 287 165 L288 188 L304 228 L259 228 Q255 204 257 183 Q259 153 266 133 Q261 161 259 184 L260 228 L129 228 Q132 199 112 174 Q105 162 105 151 Q101 185 89 202 Q84 215 88 228 L36 228 Q37 193 42 173 Q38 139 52 111 C46 81 65 47 83 38 Q105 30 123 27 Q151 17 158 0Z',
    lines: ['M106 33 Q146 34 182 44 Q206 48 212 57 Q220 47 236 45 Q249 45 259 49', 'M213 57 Q227 87 228 118'],
    under: ['M115 102 Q139 138 175 136 Q214 131 224 115', 'M231 114 Q241 132 258 135 Q268 132 273 121'],
    ribs: ['M114 127 Q112 154 147 178 Q161 190 156 213', 'M269 137 Q263 159 254 174 L251 209'],
    plane: ['M119 85 Q144 54 179 66 Q201 69 210 87', 'M226 61 Q257 57 266 83'],
    contact: ['M118 98 Q107 108 106 135', 'M275 113 Q267 129 267 146'],
    bounce: ['M77 61 Q101 44 136 43'],
    rim: ['M51 104 Q48 65 74 45 Q98 31 127 26 Q143 20 154 10'],
    lit: ['M110 81 Q125 63 145 56'],
    pink: ['M249 49 Q281 68 282 96'],
    landmarks: [['Near chest plane', 23, 123, 150, 109], ['Turned sternum', 292, 33, 218, 59], ['Rib turn', 322, 196, 261, 161]],
  }),
  side: form(229, {
    outline: 'M158 0 L217 0 Q221 10 233 24 C245 40 255 62 252 84 Q247 111 235 147 Q228 178 225 203 L222 229 L119 229 Q120 205 115 177 Q109 153 112 128 Q108 122 108 109 Q106 93 116 77 Q126 57 145 41 Q155 35 163 25 Q166 15 158 0Z',
    lines: ['M149 40 Q165 30 185 27', 'M214 31 Q230 43 233 61'],
    under: ['M110 118 Q120 138 145 124 Q159 116 167 104'],
    ribs: ['M114 138 Q133 157 148 161 Q157 174 168 182'],
    plane: ['M117 100 Q126 76 149 66'],
    contact: ['M163 91 Q173 109 171 130 L172 153'],
    bounce: ['M114 107 Q121 91 139 69'],
    rim: ['M108 115 Q104 92 129 63 Q144 46 160 31'],
    lit: ['M117 94 Q126 77 142 68'],
    pink: ['M223 36 Q246 58 246 83'],
    landmarks: [['Chest profile', 28, 99, 117, 112], ['Visible overlap', 282, 104, 170, 116], ['Rib turn', 302, 179, 146, 163]],
  }),
  above: form(228, {
    outline: 'M119 0 L225 0 Q253 10 277 22 C304 31 322 40 324 73 Q326 99 320 106 Q322 124 321 157 Q320 176 323 195 L323 228 L274 228 Q272 205 275 179 Q267 157 266 133 Q261 159 250 178 Q240 199 247 228 L97 228 Q105 197 99 177 Q80 151 78 130 Q76 156 65 181 Q74 207 69 228 L20 228 Q22 204 21 177 Q20 153 21 106 Q16 93 19 73 Q19 38 55 25 Q91 10 119 0Z',
    lines: ['M68 42 Q111 63 146 67 Q161 71 174 86 Q181 75 206 66 Q247 52 276 42', 'M175 88 Q173 121 176 142'],
    under: ['M85 129 Q100 160 137 160 Q164 161 174 141', 'M176 140 Q190 158 219 160 Q250 156 264 126'],
    ribs: ['M81 145 Q100 167 121 178 Q130 201 130 216', 'M265 145 Q251 171 222 185 Q213 203 219 217'],
    plane: ['M79 112 Q103 85 149 93', 'M195 94 Q229 83 267 103'],
    contact: ['M78 112 Q76 126 79 145', 'M271 112 Q264 129 266 143'],
    bounce: ['M33 65 Q61 43 94 37'],
    rim: ['M21 90 Q8 46 59 24 Q96 9 120 4'],
    lit: ['M79 104 Q92 91 113 89'],
    pink: ['M251 51 Q283 60 298 85'],
    landmarks: [['Exposed clavicle', 13, 35, 115, 60], ['Sternum', 303, 94, 176, 94], ['Rib turn', 333, 212, 243, 177]],
  }),
  below: form(230, {
    outline: 'M143 0 L204 0 Q201 19 215 26 Q237 40 262 42 C290 42 307 63 320 83 Q327 109 325 128 Q329 151 331 180 L341 230 L285 230 L275 185 Q266 158 271 136 Q273 119 275 107 Q268 122 271 151 Q269 187 277 214 L281 230 L64 230 Q77 197 75 171 Q72 141 75 119 Q75 136 70 154 Q70 185 58 210 L53 230 L0 230 Q12 198 13 170 Q15 146 23 131 Q17 115 21 98 Q27 62 59 47 Q74 41 95 42 Q120 31 137 25 Q143 17 143 0Z',
    lines: ['M79 43 Q112 43 149 35 Q166 36 176 47 Q189 36 205 39 Q234 43 264 44', 'M176 47 Q176 74 175 100'],
    under: ['M73 100 Q91 120 125 105 Q157 92 174 90', 'M179 90 Q207 91 233 105 Q257 117 272 98'],
    ribs: ['M80 137 Q91 153 119 144 Q149 131 165 133 M78 164 Q90 182 110 183', 'M263 138 Q249 154 224 143 Q204 130 186 134 M268 171 Q255 183 236 184'],
    plane: ['M72 83 Q105 56 147 59', 'M189 60 Q232 59 272 83'],
    contact: ['M72 101 Q77 117 74 133', 'M273 101 Q271 117 273 134'],
    bounce: ['M34 89 Q62 54 92 54'],
    rim: ['M23 126 Q14 79 55 52 Q74 39 103 40 Q125 34 137 27'],
    lit: ['M75 78 Q93 63 118 60'],
    pink: ['M248 56 Q286 61 303 89'],
    landmarks: [['High underarm', 26, 59, 73, 108], ['Underside', 315, 134, 228, 103], ['Projected ribs', 302, 218, 235, 178]],
  }),
}

const backgrounds = {
  Female: {
    front: ['#fbd5ca', '#b26976', '#4d0f0f', '#0a1032'],
    quarter: ['#fbd5c9', '#b16873', '#490e0c', '#0a0e30'],
    side: ['#fbd5ca', '#b56a77', '#480b0b', '#0a1034'],
    above: ['#f9d1c7', '#a5626f', '#450d0b', '#0b1033'],
    below: ['#f9d0c6', '#ad6572', '#4d110e', '#0a1035'],
  },
  Male: {
    front: ['#fdded2', '#bf7276', '#511212', '#121540'],
    quarter: ['#fdded2', '#bc6d74', '#4c1112', '#141541'],
    side: ['#fddfd3', '#b76973', '#450d11', '#141542'],
    above: ['#fdddd1', '#b3686f', '#4f1211', '#11153f'],
    below: ['#fedfd2', '#b56a71', '#551611', '#121642'],
  },
}
const modelsByGender = {Female: female, Male: male}
const variants = Object.entries(modelsByGender).flatMap(([gender, forms]) =>
  Object.entries(forms).flatMap(([view, geometry]) => Object.keys(lights)
    .map((light, index) => study(gender, view, light, geometry, backgrounds[gender][view][index]))))
const checkpoints = Object.entries(modelsByGender).map(([gender, forms]) =>
  checkpoint(variants.find(study => study.gender === gender && study.view === 'Front' && study.lighting === 'Daylight'), forms.front))

export const chestStudies = [...variants, ...checkpoints]
