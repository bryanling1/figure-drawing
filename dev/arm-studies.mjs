const views = {
  front: ['Front', 'Follow the shoulder cap into the hanging arm. Watch the silhouette pinch at the wrist before it widens into the hand.'],
  flexed: ['Flexed elbow', 'Compare the rounded biceps with the narrower junction at the inside bend. Let the bent forearm grow out of that junction.'],
  rear: ['Back of arm', 'Follow the triceps into the small projecting point of the elbow. The forearm angles away on the other side of the joint.'],
  'palm-up': ['Palm up', 'Follow the long forearm into the exposed palm. The thumb side rises into the broad forearm mass while the underside describes the taper.'],
  reach: ['Reaching', 'Look for shorter distances between the shoulder and elbow and a broad palm in front. Use overlaps to explain the depth.'],
}

const lightArrow = (label, color, right = false) => right
  ? {label, color, x: 931, y: 75, align: 'end', paths: ['M912 96L793 145', 'M915 128L803 176']}
  : {label, color, x: 29, y: 75, paths: ['M46 96L165 145', 'M43 128L155 176']}

const illumination = {
  daylight: {
    label: 'Daylight', background: '#fce4da', base: '#eeaa94', shadow: '#c48278', accent: '#aa655f', light: '#ffe4cd',
    colorLabels: {base: 'Peach midtone', shadow: 'Rose-brown shade', accent: 'Warm contact', light: 'Cream light'},
    lightSources: [lightArrow('Diffuse daylight', '#704849')],
    intro: 'Let a broad warm midtone bridge the light and the turning shadow.',
    finish: ['Soften the high light into the turn', 'Cream finishing glaze', 'Place cream on the raised plane and feather it into the peach. Leave the light on the crease softer than the main highlight.', 'light', 'lit', 35],
  },
  'side-light': {
    label: 'Side light', background: '#875562', base: '#c38673', shadow: '#794652', accent: '#583246', light: '#ffccab',
    baseWash: ['#dc9c83', '#c38673', '#8e5360'],
    colorLabels: {base: 'Warm skin midtone', shadow: 'Wine-brown shade', accent: 'Deep wine contact', light: 'Warm side light'},
    lightSources: [lightArrow('Warm side light', '#ffe3c2')],
    intro: 'Find the lit crest and keep the right-facing planes in a connected shadow.',
    finish: ['Set the strongest side light', 'Warm finishing glaze', 'Brush a narrow warm stroke along the broad light. Lift before it reaches the turning shadow.', 'light', 'lit', 38],
  },
  'rim-light': {
    label: 'Rim light', background: '#250f19', base: '#643235', shadow: '#421f2a', accent: '#391b27', light: '#ffbd69',
    baseWash: ['#763939', '#643235', '#48232c'],
    colorLabels: {base: 'Dark copper midtone', shadow: 'Garnet shade', accent: 'Deep garnet contact', light: 'Gold rim'},
    swatches: [{id: 'bounce', color: '#a75b4b', label: 'Copper bounce'}],
    lightSources: [lightArrow('Amber backlight', '#ffd68e')],
    intro: 'Keep the arm in a dark value range. Save the strongest light for the exposed edge.',
    finish: ['Trace the exposed edge with a broken rim', 'Narrow gold rim', 'Run a slender gold stroke just inside the edge facing the backlight. Lift when the contour turns away or one form hides the next.', 'light', 'rim', 20],
  },
  neon: {
    label: 'Neon', background: '#13143d', base: '#654e85', shadow: '#432b68', accent: '#362450', light: '#76def8',
    baseWash: ['#4d648f', '#654e85', '#764785'],
    colorLabels: {base: 'Violet midtone', shadow: 'Indigo shade', accent: 'Deep violet contact', light: 'Cyan light'},
    swatches: [{id: 'pink', color: '#ef78bb', label: 'Pink light'}],
    lightSources: [lightArrow('Cyan source', '#9ceaff'), lightArrow('Pink source', '#ff9bcf', true)],
    intro: 'Keep the cyan and pink highlights separated by a violet turn.',
    finish: ['Glaze the opposite plane with pink', 'Pink finishing glaze', 'Pull pink in from the opposite contour and feather it into the violet. Keep the cyan on the other plane visible.', 'pink', 'pink', 56],
  },
}

// Each path is measured in its atlas row. All four light variants share the pose.
const geometry = {
  Female: {
    front: {
      height: 259,
      outline: 'M155 44Q155 21 174 11Q193 3 204 17Q215 30 198 51Q201 80 195 102Q194 110 195 118Q194 126 191 135Q188 152 174 176Q171 183 169 195Q171 201 170 211L174 230Q175 242 171 240L165 223L167 244Q168 251 164 249L159 224L160 247Q159 255 154 250L151 225L151 244Q149 252 146 244L144 223Q135 237 137 227L143 204L151 191Q156 171 156 151Q158 130 166 113Q168 108 166 102Q158 83 160 65Q157 56 155 44Z',
      upper: 'M166 37Q181 28 193 18 M169 62Q172 86 175 104', lower: 'M177 124Q165 143 163 163L156 188',
      joint: 'M185 105Q179 112 178 120', lit: 'M163 39Q172 22 188 18 M171 70Q178 85 176 99 M171 129Q165 147 163 162',
      rim: 'M157 42Q157 23 171 15 M161 62Q159 80 165 95 M165 117Q157 132 158 158Q157 179 150 197',
      pink: 'M195 53Q191 72 190 89 M189 128Q181 155 171 175',
      landmarks: [['Deltoid', 95, 29, 174, 37], ['Elbow turn', 231, 110, 184, 114], ['Wrist taper', 233, 189, 161, 191]],
    },
    flexed: {
      height: 243,
      outline: 'M19 128Q47 98 84 118Q103 126 116 136Q124 139 142 138Q156 139 176 149Q194 157 201 153Q209 113 199 71Q197 54 188 54Q173 56 157 44Q152 40 157 34Q151 30 157 23L169 12Q176 7 181 13L208 30Q215 35 218 48Q221 63 232 84Q248 117 252 140L255 180Q257 190 244 195Q230 202 206 200Q166 205 131 202Q111 200 92 191Q77 185 67 199L46 225Q28 225 19 205Q7 174 19 128Z',
      upper: 'M49 129Q89 134 116 150Q158 154 183 167', lower: 'M209 51Q227 95 230 131Q237 164 230 183',
      joint: 'M194 157Q202 157 215 171 M200 163Q211 170 216 179', lit: 'M111 149Q148 140 181 155 M214 80Q226 108 226 128',
      rim: 'M25 124Q55 103 83 118Q102 127 118 139Q150 136 177 151Q197 158 201 154 M202 153Q209 112 199 72',
      pink: 'M224 57Q241 94 247 126Q251 155 251 178 M223 193Q192 193 164 199',
      landmarks: [['Biceps', 103, 97, 139, 146], ['Inside bend', 175, 105, 203, 159], ['Forearm', 279, 82, 226, 111]],
    },
    rear: {
      height: 250,
      outline: 'M19 21Q29 3 57 4Q81 4 96 30Q102 43 110 56Q135 76 143 95Q147 101 158 107Q178 120 194 145Q210 161 231 179Q243 191 255 198Q265 207 270 218L273 234Q272 248 266 239L261 224Q264 247 259 244L253 226Q252 242 247 235L245 222Q237 215 225 207L215 193Q192 178 163 166Q151 160 143 151Q131 142 124 132Q112 121 88 109Q70 98 56 76Q47 68 34 94Q20 88 17 78Q8 50 19 21Z',
      upper: 'M57 40Q83 54 97 74Q117 92 129 115', lower: 'M151 130Q172 141 189 160Q205 173 224 193',
      joint: 'M130 129Q137 120 145 128Q148 134 140 138', lit: 'M54 23Q78 33 89 56 M106 76Q119 88 129 103 M150 115Q166 125 175 138',
      rim: 'M29 13Q58 0 81 17Q100 34 107 54Q127 72 141 96Q148 103 157 108',
      pink: 'M67 76Q95 99 118 115 M142 136Q158 157 188 171L223 196',
      landmarks: [['Triceps', 121, 56, 105, 84], ['Elbow point', 83, 144, 139, 129], ['Wrist', 253, 154, 223, 191]],
    },
    'palm-up': {
      height: 225,
      outline: 'M306 21Q280 14 264 32Q253 45 242 66Q237 75 215 81Q195 89 181 102Q165 121 142 127Q123 138 110 126Q94 118 77 125Q68 128 52 129Q42 132 51 140Q61 145 77 142L64 154L43 142Q28 134 30 144L44 156Q20 145 17 153Q19 161 45 173Q61 183 87 181Q101 175 130 163L210 141Q242 134 263 116Q278 101 306 89Z',
      upper: 'M285 40Q269 57 256 79Q250 87 237 91', lower: 'M233 99Q201 108 184 123Q163 139 132 145L114 149',
      joint: 'M236 94Q240 83 248 82', lit: 'M221 87Q197 98 183 112Q163 128 138 137 M81 133Q96 128 110 138',
      rim: 'M292 23Q264 29 248 60Q243 72 219 79Q193 88 174 110Q144 131 127 132Q115 132 108 128 M68 130L52 131',
      pink: 'M278 100Q249 128 217 132Q174 144 140 157 M92 156Q84 172 63 174',
      landmarks: [['Forearm mass', 154, 77, 203, 112], ['Wrist', 130, 188, 122, 151], ['Thumb pad', 41, 105, 84, 139]],
    },
    reach: {
      height: 277,
      outline: 'M283 12Q298 24 298 51Q298 88 272 96Q257 107 250 117Q240 132 222 142Q192 157 180 175Q178 191 170 204Q164 221 157 239Q149 257 137 254Q128 251 139 229L129 241Q110 267 95 264Q86 256 102 236L109 225Q86 246 76 258Q64 268 57 258Q53 248 76 226L97 207Q80 212 58 225Q38 237 31 227Q24 217 44 206L86 182L102 161Q85 168 62 164Q45 161 50 149Q51 141 69 141Q84 143 97 133Q122 120 147 133Q161 119 172 100Q187 75 209 68L224 52Q222 29 240 14Q259 -1 283 12Z',
      upper: 'M276 29Q251 25 231 50Q219 59 216 68', lower: 'M234 79Q208 84 195 103Q176 129 153 144',
      joint: 'M209 68Q232 64 245 80Q248 85 249 95', lit: 'M229 53Q244 39 261 42 M214 77Q190 85 180 107Q167 129 149 139 M113 138Q134 132 147 144',
      rim: 'M226 44Q228 24 242 15Q257 4 275 10 M206 70Q183 78 171 103Q161 122 146 131 M144 133Q119 121 99 132Q84 142 63 141',
      pink: 'M272 56Q265 81 255 92Q249 117 225 133 M160 151Q173 170 161 189Q152 205 147 223',
      landmarks: [['Receding cap', 284, 78, 258, 42], ['Overlapping planes', 159, 62, 219, 78], ['Near palm', 52, 109, 128, 172]],
    },
  },
  Male: {
    front: {
      height: 250,
      outline: 'M151 46Q146 25 163 15Q180 4 193 13Q210 23 201 39L193 52Q195 80 191 107Q193 117 190 124Q188 144 175 168Q169 180 165 195Q167 202 169 211L174 232Q175 244 170 241L165 223L166 245Q166 253 162 249L158 225L158 246Q158 255 152 247L150 225L150 243Q150 250 146 246L143 225Q138 239 134 234L140 211L146 199Q148 182 152 167Q152 151 154 134Q155 123 162 111Q163 105 161 99Q151 80 155 65Q153 59 151 46Z',
      upper: 'M160 38Q176 18 192 21 M164 66Q173 79 173 105', lower: 'M173 127Q163 148 160 170L154 190',
      joint: 'M180 105Q178 116 172 123', lit: 'M159 38Q168 22 186 18 M169 65Q175 76 174 95 M171 130Q163 145 161 160',
      rim: 'M151 41Q151 22 170 14 M156 66Q153 84 161 101 M161 115Q152 134 153 156Q153 176 147 193',
      pink: 'M189 58Q193 81 187 104 M186 129Q180 155 170 173',
      landmarks: [['Deltoid', 98, 28, 171, 37], ['Elbow turn', 226, 112, 182, 112], ['Wrist taper', 223, 183, 156, 191]],
    },
    flexed: {
      height: 252,
      outline: 'M263 29Q275 51 263 86Q257 100 243 104Q237 126 226 141Q212 157 188 175Q174 192 152 205Q133 217 126 201Q120 190 110 179Q92 158 81 127L60 81Q57 70 64 55L78 31Q82 23 93 28L105 30Q112 32 109 42Q119 43 111 52L100 63L86 73Q87 88 99 103Q107 113 120 119Q136 129 147 146Q158 132 161 122Q170 101 186 88Q184 67 194 44Q206 19 225 15Q249 9 263 29Z',
      upper: 'M211 44Q229 24 247 29 M177 122Q199 101 225 88', lower: 'M79 78Q86 109 109 132Q130 149 140 174',
      joint: 'M144 151Q151 161 155 170', lit: 'M170 123Q192 101 214 92 M85 91Q96 117 118 133',
      rim: 'M191 77Q191 52 209 33Q223 18 239 17 M160 129Q171 99 190 89 M76 43Q63 60 62 76Q72 105 84 126Q94 155 119 182',
      pink: 'M237 97Q232 126 213 147Q190 172 174 185 M147 190Q131 177 121 165',
      landmarks: [['Biceps', 245, 128, 204, 116], ['Inside bend', 155, 92, 150, 154], ['Forearm', 54, 113, 103, 128]],
    },
    rear: {
      height: 250,
      outline: 'M17 21Q27 0 57 4Q79 8 86 33Q88 50 104 61Q115 71 125 88Q131 95 145 100Q161 111 183 140Q195 154 223 176Q233 185 246 189Q261 196 269 214L276 229Q277 237 270 230L260 215L271 238Q272 245 265 241L253 221L263 239Q264 248 257 242L245 221L252 236Q252 245 245 240Q238 226 225 219Q210 211 207 197Q180 180 157 170Q139 163 120 141Q111 133 102 123Q92 111 74 102Q52 91 42 70L29 63Q13 59 17 21Z',
      upper: 'M51 39Q75 52 92 70Q109 88 118 110', lower: 'M140 128Q163 135 181 158Q197 171 215 190',
      joint: 'M117 125Q120 116 130 119Q138 123 133 130', lit: 'M48 21Q70 28 78 48 M86 64Q108 76 118 94 M137 109Q152 113 162 129',
      rim: 'M24 12Q53 0 74 18Q86 31 91 53Q111 66 126 91Q133 97 147 103',
      pink: 'M49 67Q72 92 96 106 M127 132Q143 153 176 167L211 192',
      landmarks: [['Triceps', 125, 62, 101, 86], ['Elbow point', 73, 137, 126, 124], ['Wrist', 253, 152, 216, 188]],
    },
    'palm-up': {
      height: 251,
      outline: 'M309 21Q288 5 270 27Q255 38 247 58Q243 68 228 70Q205 77 185 96Q169 115 149 123Q132 134 120 136Q110 122 91 123L56 129Q46 129 50 139Q54 147 86 142L65 155L42 141Q31 135 27 142Q28 148 39 154Q18 143 15 153Q17 160 40 173Q56 184 80 185Q92 188 120 170L194 149Q241 139 263 109Q284 92 298 76Q313 59 309 21Z',
      upper: 'M285 39Q267 53 259 71Q252 82 237 85', lower: 'M235 94Q198 104 179 127Q158 139 123 150',
      joint: 'M234 88Q242 80 254 78', lit: 'M225 80Q196 94 181 113Q160 128 136 137 M88 132Q102 128 114 141',
      rim: 'M294 18Q267 24 253 51Q248 62 235 69Q212 73 189 93Q175 112 146 125Q125 137 116 133 M97 125Q78 127 55 132',
      pink: 'M276 92Q253 119 229 131Q182 146 137 159 M97 160Q81 178 60 176',
      landmarks: [['Forearm mass', 157, 72, 202, 108], ['Wrist', 132, 202, 124, 152], ['Thumb pad', 43, 103, 95, 140]],
    },
    reach: {
      height: 251,
      outline: 'M269 9Q288 18 288 42Q289 61 272 76Q265 86 260 94Q251 109 234 117Q218 134 194 148Q179 156 169 172Q164 195 152 210Q144 235 128 234Q118 232 129 215L119 223Q107 243 93 242Q80 239 94 219L108 204L92 214Q82 226 68 236Q56 244 54 233Q52 224 71 206L93 188Q72 196 53 208Q37 218 29 214Q20 208 37 194Q57 179 74 171L90 145Q74 151 59 144Q53 141 55 130Q58 121 77 124Q91 129 104 124Q126 122 142 138Q157 125 169 105Q184 77 205 66Q209 58 216 52Q209 39 221 25Q239 0 269 9Z',
      upper: 'M267 28Q243 25 224 48Q211 57 207 69', lower: 'M225 78Q201 79 183 105Q168 130 147 146',
      joint: 'M204 68Q225 64 239 77Q243 82 243 94', lit: 'M225 45Q244 33 262 37 M218 74Q197 81 183 101Q164 129 149 140 M111 132Q127 130 140 142',
      rim: 'M216 46Q211 29 230 16Q252 3 266 10 M205 69Q181 81 171 104Q157 128 143 137 M137 134Q117 119 99 126Q88 129 70 126',
      pink: 'M270 51Q270 68 259 81Q250 109 231 118 M152 151Q169 164 158 183Q149 197 146 212',
      landmarks: [['Receding cap', 281, 66, 252, 36], ['Overlapping planes', 150, 53, 220, 75], ['Near palm', 50, 102, 124, 164]],
    },
  },
}

const routes = {
  front: ['Curve the shade beneath the cap and soften it into the upper arm.', 'Taper the stroke along the long forearm as it approaches the wrist.', 'Set a small turn where the forearm begins below the elbow.'],
  flexed: ['Shade beneath the lifted biceps. Keep the upper curve open for light.', 'Follow the forearm toward the fist and shorten the stroke as the wrist turns in.', 'Taper the short accent where the biceps and forearm meet at the bend.'],
  rear: ['Follow the long triceps plane down toward the projecting elbow.', 'Carry the change in value along the forearm ridge as it slopes toward the hand.', 'Set a tight accent below the point of the elbow and soften one end.'],
  'palm-up': ['Let the shade under the upper arm turn gradually into the forearm.', 'Pull the midtone along the long exposed forearm and narrow the stroke before it reaches the palm.', 'Keep the deepest warm note where the upper arm disappears behind the forearm.'],
  reach: ['Keep the upper arm turning as it recedes behind the larger forearm.', 'Follow the near forearm into the wrist. Let the stroke widen toward the viewer.', 'Place the dark where the near forearm overlaps the upper arm, then lift before the edge becomes a line.'],
}

function makeStudy(gender, view, form, lightKey, setup) {
  const key = `arm-${gender.toLowerCase()}-${view}-${lightKey}`
  const [viewName, pose] = views[view]
  const {label: lighting, intro, finish, ...palette} = setup
  const point = (x, y) => [Math.round(480 + (x - 156.5) * 2.2), Math.round(320 + (y - form.height / 2) * 2.2)]
  const path = text => text.replace(/(-?\d+) (-?\d+)/g, (_, x, y) => point(Number(x), Number(y)).join(' '))
  const [upperCopy, lowerCopy, jointCopy] = routes[view]
  const stroke = (pass, title, preset, copy, route, color, diameter, why, lookFor) => ({
    id: `${key}-${pass}`, title, preset, copy, mark: path(form[route]), zone: path(form[route]),
    tool: 'soft', color, diameter, size: diameter >= 70 ? 'large' : diameter >= 38 ? 'medium' : 'small',
    zoneWidth: Math.round(diameter * 1.65), feather: Math.round(diameter / 5),
    why, lookFor,
    halfway: 'Lay the middle of the passage first, then taper the ends into the surrounding paint.',
    finishedWhen: lookFor,
  })
  const [finishTitle, finishPreset, finishCopy, finishColor, finishRoute, finishDiameter] = finish
  return {
    ...palette, key, unit: 'Upper body', subject: 'Arms', gender, view: viewName, lighting,
    title: `Arms · ${gender} · ${viewName}`, intro: `${pose} ${intro}`,
    outline: path(form.outline),
    lines: ['upper', 'lower', 'joint'].map(route => path(form[route])),
    landmarks: form.landmarks.map(([label, x, y, tx, ty]) => [label, ...point(x, y), ...point(tx, ty)]),
    stages: [
      stroke('upper', 'Turn the upper arm', 'Upper arm glaze', upperCopy, 'upper', 'shadow', gender === 'Female' ? 55 : 67,
        'The upper arm changes width as it leaves the shoulder and narrows into the joint.', 'A broad, rounded turn that follows the pose.'),
      stroke('lower', 'Carry the taper into the forearm', 'Forearm midtone', lowerCopy, 'lower', 'base', gender === 'Female' ? 48 : 61,
        'The long midtone keeps the forearm connected as it narrows at the wrist.', 'A continuous passage across the forearm with a narrower end at the wrist.'),
      stroke('joint', view === 'rear' ? 'Set the turn below the elbow point' : 'Show how the elbow planes meet',
        'Elbow accent', jointCopy, 'joint', 'accent', 22,
        'A compact accent makes the change in direction legible without outlining the entire joint.', 'A short accent softened into the surrounding shade.'),
      stroke('light', 'Connect the raised planes', 'Broad light glaze',
        lightKey === 'rim-light' ? 'Brush a muted copper light inside the raised contours. Leave the edge free for a narrower rim.'
          : lightKey === 'neon' ? 'Brush cyan along the raised planes facing left. Lighten pressure across the violet turn.'
            : 'Lay light over the raised planes. Let each stroke narrow or break where it crosses a change in angle.',
        'lit', lightKey === 'rim-light' ? 'bounce' : 'light', 48,
        'A broad passage of light carries across the higher planes and recedes at the joint.', 'Connected light with room for the form to turn.'),
      stroke('finish', finishTitle, finishPreset, finishCopy, finishRoute, finishColor, finishDiameter,
        'A selective strong light shows where these surfaces face the source or graze the edge of the form.', 'The strongest light follows the bend and taper of the pose.'),
    ],
  }
}

const variants = Object.entries(geometry).flatMap(([gender, forms]) => Object.entries(forms).flatMap(
  ([view, form]) => Object.entries(illumination).map(([key, setup]) => makeStudy(gender, view, form, key, setup)),
))

function checkpoint(source) {
  const key = `arm-${source.gender.toLowerCase()}-checkpoint`
  return {
    ...source, key, reference: source.key, checkpoint: true, title: `Arms checkpoint · ${source.gender}`,
    intro: 'Paint the hanging arm from shoulder cap to fingertips on one canvas. Follow the soft daylight across the upper arm, past the elbow and through the wrist taper.',
    stages: [{
      id: `${key}-block`, title: 'Block in the full arm', preset: 'Peach block-in', block: true, color: 'base',
      tool: 'pen', size: 'large', diameter: 100, zone: source.outline, partial: 'M0 0H960V324H0Z',
      mark: 'M533 72Q526 183 511 254Q498 305 489 381Q483 430 478 469L480 537',
      copy: 'Fill the cap in peach and carry it through the elbow down the long taper. Use lighter pressure near the wrist and a smaller brush around the fingers.',
      why: 'A continuous base lets the value changes describe one connected arm.',
      lookFor: 'Peach reaching evenly from the shoulder cap through the hand.',
      halfway: 'Carry the base from the blocked upper arm through the forearm and into the hand.',
      finishedWhen: 'The arm and hand share one peach base and the plane guides are readable.',
    }, ...source.stages.map(stage => ({...stage, id: stage.id.replace(source.key, key)}))],
  }
}

export const armStudies = [...variants, ...variants.filter(({view, lighting}) => view === 'Front' && lighting === 'Daylight').map(checkpoint)]
