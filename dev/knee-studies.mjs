const lighting = {
  daylight: {
    label: 'Daylight', base: '#edaa92', shadow: '#bb776f', accent: '#a0605d', light: '#ffe3cc',
    colorLabels: {base: 'Peach midtone', shadow: 'Rose-brown shade', accent: 'Warm contact', light: 'Cream light'},
    sources: [['Diffuse daylight', '#704849']],
    intro: 'Join the light and shadow with a broad peach transition.',
    broad: 'Lay a wide cream glaze across the raised plane. Ease pressure where the surface turns from the source.',
    finish: ['Cream finishing glaze', 'Place the strongest cream on the plane nearest the source. Feather the stroke as the plane curves away.', 'light', 'lit', 29],
  },
  'side-light': {
    label: 'Side light', base: '#c48670', shadow: '#794650', accent: '#502e40', light: '#ffcca8',
    baseWash: ['#da9a80', '#c48670', '#824e59'],
    colorLabels: {base: 'Warm skin midtone', shadow: 'Wine-brown shade', accent: 'Deep wine contact', light: 'Warm side light'},
    sources: [['Warm side light', '#ffe3c2']],
    intro: 'Keep the planes on the far side connected in one larger shade.',
    broad: 'Brush a warm glaze into the plane facing left. Taper the glaze as the surface turns toward the shaded side.',
    finish: ['Warm finishing glaze', 'Strengthen the crest on the lit side with a shorter stroke. Leave a clear edge where the plane turns.', 'light', 'lit', 30],
  },
  'rim-light': {
    label: 'Rim light', base: '#703537', shadow: '#4b2128', accent: '#351921', light: '#ffc47a',
    baseWash: ['#763938', '#663235', '#48212b'],
    colorLabels: {base: 'Dark copper midtone', shadow: 'Garnet shade', accent: 'Deep garnet contact', light: 'Amber rim'},
    swatches: [{id: 'bounce', color: '#a25b4a', label: 'Copper bounce'}],
    sources: [['Amber backlight', '#ffce85']],
    intro: 'Hold the main form in dark copper and save the amber for the exposed edge.',
    broad: 'Use a low-contrast copper glaze inside the raised plane. Keep a narrow opening along the contour for the brighter rim.',
    finish: ['Narrow amber rim', 'Brush amber where the contour catches the backlight. Lift between exposed edges so the darker turns stay visible.', 'light', 'rim', 16],
  },
  neon: {
    label: 'Neon', base: '#514c80', shadow: '#35356b', accent: '#2b254f', light: '#74ddff',
    baseWash: ['#3d6697', '#514c80', '#683b79'],
    colorLabels: {base: 'Violet midtone', shadow: 'Indigo shade', accent: 'Deep violet contact', light: 'Cyan light'},
    swatches: [{id: 'pink', color: '#ed79b7', label: 'Pink light'}],
    sources: [['Cyan source', '#9ceaff'], ['Pink source', '#ff9bcf']],
    intro: 'Separate the cyan and pink sources with a band of violet.',
    broad: 'Glaze cyan onto the plane facing left. Ease pressure as it rolls into the violet midtone.',
    finish: ['Pink finishing glaze', 'Brush pink into the opposite contour and taper it toward the center. Keep the violet transition readable.', 'pink', 'pink', 34],
  },
}

const poses = {
  front: {
    label: 'Front', intro: 'Compare the width of the thigh, front of the kneecap and beginning of the shin.',
    lessons: [
      ['Turn the thigh into the knee', 'Thigh shade', 'Carry shade down the right thigh plane toward the outer edge of the kneecap. Widen the stroke above the joint.', 'One broad thigh turn narrowing toward the joint.'],
      ['Continue the shin plane', 'Shin midtone', 'Pull peach downward from the tendon below the cap. Keep the shin passage longer than the small curve of the kneecap.', 'A long plane that begins just below the cap.'],
      ['Place a short shade under the cap', 'Patella accent', 'Arc a short stroke below the kneecap and lift at the side. Leave the forward plane above it open for light.', 'A small accent describing the lower edge of the cap.'],
    ],
    highlight: 'Follow the upper corner of the kneecap as the thigh narrows into it.',
  },
  profile: {
    label: 'Side bend', intro: 'Read the forward kneecap and the recessed fold on the opposite side of the bend.',
    lessons: [
      ['Separate the underside of the thigh', 'Thigh shade', 'Follow the shaded underside of the diagonal thigh. Let the stroke narrow before it reaches the inside bend.', 'A wedge of shade converging toward the inside bend.'],
      ['Carry the shin around the bend', 'Shin midtone', 'Start just below the forward bulge and sweep down the shin. Soften the transition where the calf broadens.', 'A continuous downward passage below the forward bulge.'],
      ['Set the inside knee fold', 'Fold accent', 'Set a short accent into the crease behind the kneecap. Lift as the fold opens back into the thigh.', 'A compact crease opposite the projecting cap.'],
    ],
    highlight: 'Follow the forward-facing bulge and keep the recessed fold visible.',
  },
  quarter: {
    label: 'Three-quarter', intro: 'Use the narrower side of the kneecap and the overlapping shin to show the rotation.',
    lessons: [
      ['Turn the receding thigh plane', 'Thigh shade', 'Brush along the receding side of the diagonal thigh. Stop as the plane narrows into the raised kneecap.', 'A shaded side that makes the forward plane read wider.'],
      ['Carry the turn down the shin', 'Shin midtone', 'Extend the midtone from under the kneecap along the angled shin. Let the stroke follow the shin as it turns away.', 'A longer shin plane connected to the small knee turn.'],
      ['Describe the overlap below the cap', 'Overlap accent', 'Set a small curved accent just below the visible corner of the cap. Soften it into the shin plane.', 'One localized overlap under the forward corner.'],
    ],
    highlight: 'Give the cap a compact light on the plane turned toward the viewer.',
  },
  rear: {
    label: 'Back', intro: 'Find the shallow hollow between the hamstring tendons and the calf fullness below.',
    lessons: [
      ['Turn the hamstring plane', 'Hamstring shade', 'Brush down the upper leg, following the tendon as it angles toward the hollow.', 'A long shady taper into the back of the joint.'],
      ['Build the calf below the hollow', 'Calf midtone', 'Sweep down from the hollow onto the start of the calf. Widen the stroke as the calf rounds out.', 'A fuller calf plane emerging below the narrow joint.'],
      ['Set the hollow behind the knee', 'Hollow accent', 'Place a short arc between the tendons above the calf. Soften it outward toward the rounded calf.', 'A soft recess between the tendons.'],
    ],
    highlight: 'Follow the calf and tendon beside the hollow, leaving its center recessed.',
  },
  kneeling: {
    label: 'Kneeling', intro: 'Follow the deeply flexed thigh around the low point of the knee into the nearly horizontal calf.',
    lessons: [
      ['Turn the descending thigh', 'Thigh shade', 'Pull the shade down toward the folded knee, shortening the stroke as the thigh overlaps the calf.', 'A diagonal thigh turning into the compact joint.'],
      ['Carry the calf out of the bend', 'Calf midtone', 'Start just beyond the compressed joint and lengthen the midtone horizontally along the calf.', 'A horizontal plane that grows away from the compact knee.'],
      ['Deepen the compressed fold', 'Compression accent', 'Set the shortest dark stroke where the back of the thigh presses against the calf. Taper it into the opening.', 'A concentrated fold above the rounded front of the knee.'],
    ],
    highlight: 'Light the outer bend around the low kneecap and leave the compressed fold darker.',
  },
}

// Coordinates are local to each daylight atlas crop. Each row keeps the camera fixed.
const forms = {
  Female: {
    front: {
      outline: 'M88 0L211 0Q208 24 198 62Q192 81 194 113Q193 134 185 156Q183 169 187 196Q192 237 179 279L100 279Q92 229 98 196Q105 167 102 148Q97 124 101 99Q105 74 97 50Z',
      upper: 'M178 29Q180 61 166 88', lower: 'M147 154Q140 191 138 239', joint: 'M120 129Q138 151 159 138',
      lit: 'M125 41Q137 71 131 94 M123 103Q134 93 147 102', rim: 'M90 6Q101 54 103 80 M104 93Q101 123 105 142 M102 174Q94 210 98 243',
      pink: 'M201 29Q193 66 192 91 M189 117Q189 140 184 157 M184 175Q189 212 183 235',
      landmarks: [['Thigh plane', 46, 43, 137, 57], ['Kneecap', 233, 106, 139, 110], ['Shin ridge', 215, 214, 141, 197]],
    },
    profile: {
      outline: 'M161 0H279V58Q240 80 196 105Q180 113 171 129Q164 142 176 159Q203 208 195 279H105Q98 241 91 204Q87 178 77 151Q59 112 73 93Q96 60 135 23Z',
      upper: 'M244 54Q193 75 160 107', lower: 'M98 151Q110 194 121 243', joint: 'M168 129Q152 138 160 150',
      lit: 'M153 37Q109 67 79 105 M80 111Q80 127 91 139', rim: 'M143 17Q112 42 91 71Q73 91 70 107 M73 128Q79 150 87 167',
      pink: 'M242 77Q194 99 172 130 M176 155Q191 191 194 219',
      landmarks: [['Front of knee', 51, 78, 82, 109], ['Inside bend', 223, 165, 166, 138], ['Shin', 55, 234, 115, 219]],
    },
    quarter: {
      outline: 'M21 0H157Q178 41 201 96Q205 112 205 129Q206 154 225 186Q242 222 252 279H146Q130 251 121 223Q116 199 114 175Q111 143 91 105Q79 77 55 49Z',
      upper: 'M118 16Q146 54 168 80', lower: 'M148 152Q158 195 182 237', joint: 'M128 120Q148 138 168 135',
      lit: 'M80 32Q107 58 122 85 M131 84Q146 76 158 94', rim: 'M29 11Q58 48 83 87 M91 104Q112 142 117 167 M122 193Q125 222 142 250',
      pink: 'M177 51Q187 70 199 98 M203 110Q203 139 213 159 M223 186Q238 223 242 247',
      landmarks: [['Thigh plane', 18, 66, 108, 60], ['Forward cap', 247, 88, 155, 96], ['Shin turn', 60, 222, 171, 200]],
    },
    rear: {
      outline: 'M71 0H200Q193 31 188 62Q185 78 188 112Q187 135 182 154Q181 167 187 189Q196 224 182 279H95Q82 237 87 205Q92 176 97 157Q98 144 94 121Q91 102 93 82Q92 64 82 34Z',
      upper: 'M153 36Q143 81 143 114', lower: 'M118 147Q99 183 107 234', joint: 'M120 134Q134 121 149 126Q157 129 164 139',
      lit: 'M103 29Q115 68 111 111 M112 152Q100 175 98 204', rim: 'M75 10Q86 44 93 71 M95 82Q93 109 98 131 M96 157Q90 179 89 193',
      pink: 'M194 32Q184 67 186 99 M184 118Q182 142 181 151 M185 176Q192 205 188 235',
      landmarks: [['Hamstring tendon', 46, 80, 123, 98], ['Knee hollow', 231, 121, 145, 131], ['Calf', 235, 213, 154, 191]],
    },
    kneeling: {
      outline: 'M0 0H95Q133 32 157 78Q178 110 185 138Q188 147 206 142Q230 135 279 143V230Q242 236 203 236Q168 241 151 239Q92 239 83 197Q79 168 58 147Q29 117 0 88Z',
      upper: 'M46 39Q87 85 120 112Q154 135 153 156', lower: 'M157 192Q200 164 250 174', joint: 'M184 145Q181 164 163 181',
      lit: 'M84 150Q103 163 105 184Q111 202 125 206', rim: 'M17 105Q42 133 62 150Q79 170 85 196 M86 200Q91 219 110 228',
      pink: 'M199 148Q227 137 259 144 M146 74Q173 111 180 133',
      landmarks: [['Thigh', 47, 15, 84, 67], ['Compression fold', 218, 100, 182, 154], ['Front of knee', 50, 226, 113, 208]],
    },
  },
  Male: {
    front: {
      outline: 'M88 0H213Q207 33 195 74Q190 91 192 111Q190 138 182 153Q179 167 186 192Q193 228 182 279H99Q91 247 94 219Q95 196 103 166Q105 154 101 137Q98 115 101 92Q101 77 96 55Z',
      upper: 'M182 18Q175 54 161 87', lower: 'M143 155Q136 190 135 241', joint: 'M117 128Q131 144 152 137',
      lit: 'M124 35Q135 57 126 89 M117 105Q123 95 139 96', rim: 'M90 8Q97 43 101 74 M102 89Q99 119 104 140 M103 164Q95 196 95 222',
      pink: 'M202 35Q193 67 191 89 M189 110Q188 137 182 149 M182 171Q190 210 186 232',
      landmarks: [['Thigh plane', 48, 38, 135, 56], ['Kneecap', 233, 103, 134, 109], ['Shin ridge', 213, 209, 140, 193]],
    },
    profile: {
      outline: 'M173 0H279V80Q223 105 185 123Q170 132 174 151Q182 171 192 191Q209 227 207 279H118Q107 244 99 211Q94 181 79 154Q59 114 74 92Q80 80 116 53Q145 25 173 0Z',
      upper: 'M244 66Q197 91 156 112', lower: 'M99 153Q118 186 131 241', joint: 'M178 126Q159 131 163 145',
      lit: 'M160 31Q129 58 102 77Q83 92 81 104 M82 108Q84 125 93 135', rim: 'M149 20Q113 54 87 76Q75 87 71 108 M73 129Q77 146 86 162',
      pink: 'M247 94Q197 114 177 130 M177 156Q194 192 200 221',
      landmarks: [['Front of knee', 49, 78, 87, 105], ['Inside bend', 222, 165, 169, 139], ['Shin', 63, 228, 124, 214]],
    },
    quarter: {
      outline: 'M31 0H171Q190 40 198 77Q208 103 202 123Q195 155 187 170Q181 185 182 222Q180 252 170 279H73Q69 247 73 223Q75 204 87 177Q99 153 98 133Q97 116 89 101Q60 62 31 0Z',
      upper: 'M87 24Q112 56 132 74', lower: 'M155 143Q148 179 127 226', joint: 'M143 126Q153 139 169 129',
      lit: 'M89 32Q112 60 124 65 M143 79Q154 71 164 89', rim: 'M40 18Q56 51 76 76 M87 96Q103 117 101 138 M93 161Q76 197 74 220',
      pink: 'M181 29Q193 66 199 84 M198 107Q202 128 190 151 M186 170Q181 207 181 232',
      landmarks: [['Thigh plane', 25, 68, 117, 57], ['Forward cap', 250, 99, 162, 100], ['Shin turn', 56, 224, 135, 202]],
    },
    rear: {
      outline: 'M79 0H210Q201 33 193 62Q187 83 188 108Q186 138 188 156Q192 175 198 200Q207 234 202 279H95Q85 244 90 207Q92 189 101 161Q105 148 100 126Q98 105 99 87Q98 72 90 44Z',
      upper: 'M161 31Q151 86 147 117', lower: 'M122 144Q106 178 110 234', joint: 'M121 139Q132 123 147 124Q165 126 173 141',
      lit: 'M104 35Q120 72 115 108 M118 151Q105 177 103 209', rim: 'M83 10Q91 43 98 66 M100 78Q99 109 103 129 M102 157Q95 177 92 198',
      pink: 'M201 36Q188 73 188 93 M188 114Q185 135 186 150 M188 174Q198 205 199 232',
      landmarks: [['Hamstring tendon', 52, 71, 128, 96], ['Knee hollow', 237, 125, 149, 132], ['Calf', 240, 215, 158, 195]],
    },
    kneeling: {
      outline: 'M69 0H274Q231 65 171 112Q186 108 212 113Q248 118 279 124V206Q241 208 202 212Q168 216 137 217Q109 219 82 219Q42 215 32 179Q17 158 24 137Q31 116 41 77Q52 36 69 0Z',
      upper: 'M106 35Q86 71 61 119', lower: 'M107 197Q159 159 226 164', joint: 'M175 114Q140 120 111 154',
      lit: 'M52 94Q38 129 39 152Q47 184 64 190', rim: 'M67 10Q48 53 38 92Q28 121 26 139 M26 150Q28 171 41 187',
      pink: 'M177 116Q215 111 259 124 M246 31Q219 66 190 94',
      landmarks: [['Thigh', 71, 33, 96, 73], ['Compression fold', 230, 91, 148, 126], ['Front of knee', 28, 206, 66, 186]],
    },
  },
}

function sourceArrows(sources) {
  return sources.map(([label, color], index) => index === 0
    ? {label, color, x: 29, y: 75, paths: ['M47 95L161 140', 'M43 126L151 172']}
    : {label, color, x: 931, y: 75, align: 'end', paths: ['M911 96L795 141', 'M917 129L807 175']})
}

// The same renderer contract serves both Lower body matrices.
export function makeLowerBodyStudies({prefix, subject, poses, forms, point, backgrounds, checkpoint}) {
  const variants = Object.entries(forms).flatMap(([gender, model]) =>
    Object.entries(model).flatMap(([view, form]) => Object.entries(lighting).map(([lightKey, setup], column) => {
      const key = `${prefix}-${gender.toLowerCase()}-${view}-${lightKey}`
      const pose = poses[view]
      const {label, sources, intro, broad, finish, ...palette} = setup
      const path = route => {
        const source = route === 'crest' ? form.lit.slice(form.lit.lastIndexOf('M')) : form[route]
        return source.replace(/([HV])(\d+)|(\d+) (\d+)/g, (_, command, value, x, y) => {
          if (command === 'H') return 'H' + point(Number(value), 0)[0]
          if (command === 'V') return 'V' + point(0, Number(value))[1]
          return point(Number(x), Number(y)).join(' ')
        })
      }
      const stroke = (pass, route, title, preset, copy, lookFor, color, diameter, why) => ({
        id: `${key}-${pass}`, title, preset, copy, lookFor, why, mark: path(route), zone: path(route),
        tool: 'soft', size: diameter >= 40 ? 'medium' : 'small', color, diameter,
        zoneWidth: Math.round(diameter * 1.75), feather: Math.round(diameter / 4),
        halfway: 'Lay the middle of the passage, then taper the ends.',
        finishedWhen: lookFor,
      })
      const [finishPreset, finishCopy, finishColor, finishRoute, finishDiameter] = finish
      const [upper, lower, joint] = pose.lessons
      return {
        ...palette, background: backgrounds[gender][column], key, unit: 'Lower body', subject, gender, view: pose.label, lighting: label,
        title: `${subject} · ${gender} · ${pose.label}`, intro: `${pose.intro} ${intro}`,
        outline: path('outline'), lines: ['upper', 'lower', 'joint'].map(path),
        landmarks: form.landmarks.map(([name, x, y, tx, ty]) => [name, ...point(x, y), ...point(tx, ty)]),
        lightSources: sourceArrows(sources),
        stages: [
          stroke('upper', 'upper', ...upper, 'shadow', 68, 'The broad shadow establishes the direction of the larger plane.'),
          stroke('lower', 'lower', ...lower, 'base', 56, 'The connecting midtone carries the turn beyond the smaller joint.'),
          stroke('joint', 'joint', ...joint, 'accent', 23, 'A localized accent makes the change of plane readable.'),
          stroke('light', 'lit', 'Glaze the raised plane', 'Broad light glaze', broad,
            'A connected light passage that tapers toward the turn.', lightKey === 'rim-light' ? 'bounce' : 'light', 46,
            'A broad glaze makes the raised form turn gradually toward the source.'),
          stroke('finish', finishRoute === 'lit' ? 'crest' : finishRoute,
            lightKey === 'neon' ? 'Add the opposite light' : 'Place the strongest light', finishPreset,
            lightKey === 'neon' ? finishCopy : `${finishCopy} ${pose.highlight}`,
            lightKey === 'neon' ? 'A narrow pink edge separate from the cyan light.' : 'The strongest note sits where the pose catches the source.',
            finishColor, finishDiameter,
            'A selective highlight makes the direction and curve of the form easier to read.'),
        ],
      }
    })),
  )
  const checkpoints = variants.filter(({view, lighting}) => view === poses[checkpoint.view].label && lighting === 'Daylight')
    .map(source => {
      const key = `${prefix}-${source.gender.toLowerCase()}-checkpoint`
      return {
        ...source, key, reference: source.key, checkpoint: true, intro: checkpoint.intro,
        title: `${subject} checkpoint · ${source.gender}`,
        stages: [{
          ...checkpoint.block, id: `${key}-block`, block: true, color: 'base', preset: 'Peach block-in',
          tool: 'pen', diameter: 100, size: 'large', zone: source.outline, partial: checkpoint.partial,
          mark: checkpoint.mark[source.gender],
        }, ...source.stages.map(stage => ({...stage, id: stage.id.replace(source.key, key)}))],
      }
    })
  return [...variants, ...checkpoints]
}

export const kneeStudies = makeLowerBodyStudies({
  prefix: 'knee', subject: 'Knees', poses, forms,
  point: (x, y) => [Math.round(160 + (x - 1) * 640 / 277), Math.round((y - 1) * 640 / 277)],
  backgrounds: {
    Female: ['#f5dbcc', '#65354a', '#310813', '#141b4b'],
    Male: ['#fadccc', '#69374a', '#310d19', '#131a46'],
  },
  checkpoint: {
    view: 'front', intro: 'Paint the straight knee from thigh through kneecap to shin on one canvas. Build the large turns in daylight before working around the cap.',
    partial: 'M0 0H960V320H0Z',
    mark: {Female: 'M493 31Q471 165 479 250Q489 342 481 400Q470 492 473 609',
      Male: 'M493 31Q480 163 475 247Q482 330 474 398Q466 500 480 608'},
    block: {
      title: 'Block in the leg', copy: 'Lay peach from the thigh through the kneecap and into the shin. Use a smaller brush at the turns along the silhouette.',
      why: 'One base gives the thigh, kneecap and shin a continuous surface.',
      lookFor: 'An even peach fill from the upper crop to the lower crop.',
      halfway: 'Carry the filled thigh through the joint and down the shin.',
      finishedWhen: 'The silhouette shares one base and the three plane guides remain readable.',
    },
  },
})
