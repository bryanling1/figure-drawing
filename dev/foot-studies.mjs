import {makeLowerBodyStudies} from './knee-studies.mjs'

const poses = {
  quarter: {
    label: 'Three-quarter', intro: 'Compare the broad plane over the forefoot with the narrower sides near the ankle.',
    lessons: [
      ['Turn the ankle into the instep', 'Ankle shade', 'Brush along the shaded side of the ankle. Taper the stroke where that plane rolls into the top of the foot.', 'An ankle plane that narrows as it approaches the instep.'],
      ['Join the top of the foot to the toes', 'Forefoot midtone', 'Sweep the midtone down the instep and fan it across the toe bases. End the stroke before the rounded toe tips.', 'A wider forefoot connected to the narrower instep.'],
      ['Set the ankle recess', 'Ankle accent', 'Set a short accent just under the projecting ankle bone. Lift as the recess turns into the heel plane.', 'A small recess below the bump with a softer lower edge.'],
    ],
    highlight: 'Follow the raised instep toward the toe bases with a taper.',
  },
  side: {
    label: 'Side', intro: 'Trace the long line from ankle to toes and look for the lifted arch between heel and forefoot.',
    lessons: [
      ['Shape the heel-side plane', 'Heel shade', 'Sweep down from the side of the ankle and widen as the rounded heel turns away.', 'A long shade widening into the heel.'],
      ['Carry the instep toward the forefoot', 'Instep midtone', 'Brush along the long upper plane toward the toes. Ease pressure where the forefoot flattens.', 'A continuous sloping plane approaching the lower toes.'],
      ['Describe the underside of the arch', 'Arch accent', 'Lay a small arc above the underside of the arch. Feather the ends into the heel and ball of the foot.', 'A soft, lifted passage between the grounded heel and forefoot.'],
    ],
    highlight: 'Follow the slope of the instep and taper before the toe tips.',
  },
  rear: {
    label: 'Back of heel', intro: 'Follow the Achilles tendon between the ankles into the broad heel pad.',
    lessons: [
      ['Turn the tendon beside the ankle', 'Tendon shade', 'Brush down the narrow shaded plane beside the tendon and widen it as the heel flares.', 'A narrow turn that opens toward the heel.'],
      ['Round the back of the heel', 'Heel midtone', 'Spread the stroke across the broad heel pad. Soften the upper edge where it meets the tendon.', 'A broad, rounded pad visible below the narrow ankle.'],
      ['Place the contact at the heel base', 'Heel contact', 'Lay a short curved accent along the underside of the heel. Keep the upward-facing pad open for light.', 'A short, softened base supporting the heel.'],
    ],
    highlight: 'Follow the ridge beside the tendon into the upper turn of the heel pad.',
  },
  tiptoe: {
    label: 'Tiptoe', intro: 'Find the high heel, the steep instep, and the small area supporting the weight under the toes.',
    lessons: [
      ['Turn the lifted heel', 'Heel shade', 'Brush around the underside of the lifted heel. Pull the shade toward the narrow hollow under the arch.', 'A curved shade linking the heel to the hollow under the foot.'],
      ['Follow the diagonal to the ball', 'Instep midtone', 'Sweep down the steep instep into the ball of the foot. Let the midtone widen briefly before the toes flatten.', 'A continuous sloping passage that settles over the forefoot.'],
      ['Set the toe contact', 'Toe contact', 'Add a short accent along the underside of the ball where the toes take the weight. Fade it before the outer toe tips.', 'A small contact supporting the foot below the raised heel.'],
    ],
    highlight: 'Keep the main light moving down the steep instep into the ball.',
  },
  'step-away': {
    label: 'Step away', intro: 'Use the broad heel facing the viewer, the visible underside, and the partially hidden toe cluster to show depth.',
    lessons: [
      ['Turn the near heel into the sole', 'Sole shade', 'Brush from the broad heel down the visible sole. Narrow the stroke as the sole turns toward the toes.', 'A wide heel turn narrowing toward the forefoot.'],
      ['Connect the tendon and heel', 'Heel midtone', 'Follow the tendon down toward the center of the heel. Soften the stroke as it wraps onto the near-facing plane.', 'A slender upper passage opening over the near heel.'],
      ['Set the overlapping forefoot', 'Forefoot accent', 'Tuck a short accent at the base of the near ball where the far toes disappear behind it.', 'A compact overlap with the far toes still readable.'],
    ],
    highlight: 'Wrap the upper heel light around the plane closest to the viewer.',
  },
}

// Local atlas coordinates measured from the five daylight crops for each model.
const forms = {
  Female: {
    quarter: {
      outline: 'M187 18Q190 44 183 78Q176 118 161 136Q137 164 113 178Q98 186 83 191Q71 197 63 205Q49 208 49 217Q50 227 62 228Q71 235 82 231Q93 236 105 232Q114 236 126 232Q164 231 190 218Q210 208 237 207Q266 207 268 188Q271 176 259 149Q246 118 252 81Q257 49 273 25Q242 14 187 18Z',
      upper: 'M237 44Q224 80 232 114Q239 136 229 160', lower: 'M175 129Q149 162 119 179Q95 191 77 206', joint: 'M221 132Q221 149 210 157',
      lit: 'M198 46Q192 95 177 122 M163 142Q142 169 117 180', rim: 'M188 47Q187 101 171 125Q155 145 137 162 M119 175Q102 186 78 194Q65 201 57 209',
      pink: 'M258 42Q244 95 250 117 M255 136Q267 164 266 181Q265 191 260 197',
      landmarks: [['Ankle bone', 284, 106, 218, 133], ['Instep', 103, 136, 161, 154], ['Toe bases', 50, 171, 99, 200]],
    },
    side: {
      outline: 'M192 21Q197 50 187 89Q179 112 161 125Q135 142 112 158Q93 170 67 174Q55 178 48 182Q34 183 33 191Q36 202 49 203Q61 209 80 204Q111 210 146 200Q168 193 186 191Q207 191 238 197Q270 202 275 182Q279 170 268 144Q254 114 258 73Q260 52 271 25Q231 16 192 21Z',
      upper: 'M243 63Q236 103 248 132Q263 158 253 179', lower: 'M177 122Q147 139 114 165Q94 176 67 183', joint: 'M146 193Q174 183 201 187',
      lit: 'M201 59Q198 98 180 116 M176 128Q141 148 113 168', rim: 'M192 40Q193 75 184 94Q180 111 162 124 M150 133Q129 147 111 158Q94 168 73 173',
      pink: 'M263 47Q255 79 258 103 M260 122Q271 151 273 165Q276 181 266 191',
      landmarks: [['Instep', 112, 109, 162, 137], ['Arch', 137, 226, 178, 189], ['Heel', 284, 141, 248, 174]],
    },
    rear: {
      outline: 'M114 15Q125 51 125 88Q118 112 121 130Q127 150 115 175Q101 193 107 204Q111 213 122 214Q131 226 154 226Q186 227 197 215Q210 213 210 198Q210 186 199 162Q193 145 197 123Q201 110 195 91Q184 61 199 16Q158 11 114 15Z',
      upper: 'M177 42Q172 75 180 99Q187 120 180 148', lower: 'M135 185Q156 170 177 185', joint: 'M132 213Q156 220 186 212',
      lit: 'M135 48Q144 89 137 119Q132 136 135 152 M129 181Q135 167 149 162', rim: 'M119 34Q127 63 125 89Q123 102 121 114 M119 160Q110 181 108 193 M113 202Q118 208 123 209',
      pink: 'M194 47Q187 76 195 93 M195 111Q201 129 195 146 M200 168Q208 185 207 196',
      landmarks: [['Achilles tendon', 56, 99, 152, 104], ['Ankle knob', 240, 129, 195, 120], ['Heel pad', 237, 200, 170, 193]],
    },
    tiptoe: {
      outline: 'M147 20Q151 48 141 84Q132 115 128 141Q124 176 111 184Q100 192 83 196Q68 202 69 212Q71 219 85 218Q93 224 107 218Q118 222 133 220Q153 222 161 206Q168 192 173 173Q182 148 209 127Q235 115 239 100Q242 86 231 72Q220 59 214 50Q210 40 221 19Q185 12 147 20Z',
      upper: 'M229 104Q217 116 199 126Q179 141 170 164', lower: 'M156 104Q147 136 136 170Q129 190 106 204', joint: 'M102 214Q119 218 145 214',
      lit: 'M155 48Q150 79 144 101 M142 123Q137 157 125 182Q116 192 101 195', rim: 'M148 42Q147 74 134 109Q129 134 126 152 M123 168Q120 181 109 187Q94 191 82 197',
      pink: 'M214 41Q217 56 226 67Q238 80 237 94 M229 109Q219 119 205 126',
      landmarks: [['Lifted heel', 266, 89, 224, 91], ['Steep instep', 67, 120, 143, 134], ['Toe contact', 46, 221, 109, 215]],
    },
    'step-away': {
      outline: 'M142 18Q148 49 138 80Q137 96 133 112Q125 136 118 159Q115 176 104 184Q94 186 87 194Q74 199 75 208Q79 216 91 214Q105 225 128 219Q151 213 168 210Q182 207 179 195Q178 177 190 161Q199 148 214 137Q227 121 219 104Q215 90 208 83Q204 64 210 42Q218 25 224 17Q191 12 142 18Z',
      upper: 'M205 135Q186 147 179 164Q169 189 153 200', lower: 'M155 57Q149 97 164 111Q176 118 183 127', joint: 'M89 209Q106 217 125 213',
      lit: 'M151 39Q152 70 145 94 M159 112Q173 100 191 112', rim: 'M144 43Q144 70 138 90 M135 110Q122 146 117 162Q113 177 106 181 M102 185Q88 192 81 201',
      pink: 'M208 43Q202 66 208 85 M212 92Q223 110 217 122Q215 132 206 140',
      landmarks: [['Achilles tendon', 92, 81, 154, 87], ['Near heel', 253, 108, 198, 113], ['Toe overlap', 56, 203, 107, 207]],
    },
  },
  Male: {
    quarter: {
      outline: 'M180 19Q184 51 177 69Q168 83 169 95Q170 108 151 127Q129 157 102 173Q89 181 74 185Q68 191 56 195Q40 201 41 207Q41 217 55 220Q60 229 73 225Q77 232 93 229Q106 234 119 229Q134 235 148 225Q170 224 193 211Q217 199 245 198Q269 197 271 180Q276 166 268 146Q262 126 262 108Q254 81 266 47L274 26Q234 12 180 19Z',
      upper: 'M240 52Q237 74 243 103Q249 121 235 140', lower: 'M169 128Q140 156 122 172Q97 187 75 199', joint: 'M243 103Q239 120 231 132',
      lit: 'M189 47Q186 82 179 104 M162 127Q148 150 125 161', rim: 'M181 42Q184 71 171 87 M169 106Q154 127 143 139Q126 160 109 168 M104 174Q80 182 64 193',
      pink: 'M266 45Q258 75 261 100 M262 118Q268 148 271 162Q274 178 265 187',
      landmarks: [['Ankle bone', 285, 93, 239, 112], ['Instep', 102, 128, 158, 140], ['Toe bases', 49, 167, 102, 197]],
    },
    side: {
      outline: 'M183 23Q187 51 179 83Q174 101 159 112Q141 123 115 142Q94 155 74 160Q55 163 45 171Q30 174 28 184Q27 192 42 195Q49 202 64 198Q80 204 111 196Q143 187 175 185Q201 182 235 188Q263 190 276 184Q289 173 284 153Q281 137 273 118Q264 99 265 72Q266 50 272 29Q225 14 183 23Z',
      upper: 'M249 52Q245 85 250 112Q266 141 270 163', lower: 'M173 111Q144 133 109 155Q80 170 62 175', joint: 'M142 188Q172 176 201 180',
      lit: 'M195 58Q194 89 178 107 M170 117Q154 131 128 145', rim: 'M184 45Q185 77 176 96 M168 106Q148 118 130 132Q109 149 92 154 M79 160Q61 163 47 172',
      pink: 'M269 49Q263 78 266 104 M274 123Q284 151 283 166Q281 176 275 180',
      landmarks: [['Instep', 108, 101, 164, 123], ['Arch', 144, 223, 180, 183], ['Heel', 291, 131, 258, 161]],
    },
    rear: {
      outline: 'M109 16Q119 52 120 76Q120 91 113 102Q107 116 117 132Q120 143 111 166Q101 183 101 198Q104 211 115 212Q118 225 145 227Q177 228 195 220Q201 216 203 207Q215 206 215 193Q217 180 207 157Q202 142 201 128Q200 118 206 107Q209 103 204 92Q190 62 207 15Q155 10 109 16Z',
      upper: 'M180 39Q169 68 179 101Q185 125 179 147', lower: 'M134 182Q154 168 182 180', joint: 'M127 216Q154 222 189 214',
      lit: 'M134 48Q148 85 137 112Q132 131 135 151 M132 178Q143 164 159 162', rim: 'M113 37Q123 64 120 83 M119 91Q110 110 115 121 M115 148Q111 165 104 179 M104 186Q101 200 111 205',
      pink: 'M202 41Q194 69 203 89 M203 107Q196 120 201 137 M207 162Q215 183 212 195',
      landmarks: [['Achilles tendon', 52, 83, 152, 92], ['Ankle knob', 244, 107, 200, 112], ['Heel pad', 242, 199, 176, 190]],
    },
    tiptoe: {
      outline: 'M131 17Q140 45 132 71Q124 102 122 129Q119 153 109 169Q101 183 82 189Q66 192 57 198Q49 200 50 210Q53 217 66 216Q73 223 86 219Q99 224 114 220Q142 224 154 212Q163 204 164 191Q171 168 184 151Q201 131 220 125Q244 110 250 97Q255 82 245 69Q235 59 226 52Q216 44 221 18Q171 11 131 17Z',
      upper: 'M241 100Q224 113 204 122Q181 140 174 162', lower: 'M146 100Q139 133 126 161Q114 183 88 202', joint: 'M79 215Q106 219 132 214',
      lit: 'M147 48Q145 78 134 104 M132 122Q127 153 114 173Q107 187 93 192', rim: 'M136 36Q139 59 131 83 M126 99Q122 127 118 144Q114 161 107 171 M99 183Q82 189 68 194',
      pink: 'M221 44Q221 51 236 61Q251 75 250 91 M243 106Q234 116 217 124',
      landmarks: [['Lifted heel', 273, 85, 235, 92], ['Steep instep', 71, 116, 138, 129], ['Toe contact', 24, 220, 102, 216]],
    },
    'step-away': {
      outline: 'M145 17Q149 44 143 73Q140 87 138 96Q143 109 133 127Q125 145 119 162Q115 179 103 185Q89 187 78 194Q65 199 68 208Q74 216 90 213Q103 225 130 220Q151 216 171 211Q190 209 193 195Q197 179 207 171Q226 156 234 141Q242 125 233 107Q227 96 227 85Q221 66 228 47L241 17Q195 11 145 17Z',
      upper: 'M222 139Q202 151 186 165Q178 184 163 200', lower: 'M160 58Q155 88 171 104Q188 112 202 118', joint: 'M84 208Q102 218 124 214',
      lit: 'M156 44Q159 69 151 96 M171 109Q187 94 202 105', rim: 'M146 40Q147 66 140 86 M139 107Q127 134 121 154Q116 172 109 179 M102 184Q83 189 76 197',
      pink: 'M231 44Q222 64 227 85 M228 97Q241 116 236 130Q234 137 225 146',
      landmarks: [['Achilles tendon', 89, 79, 158, 80], ['Near heel', 270, 111, 211, 122], ['Toe overlap', 48, 198, 104, 207]],
    },
  },
}

export const footStudies = makeLowerBodyStudies({
  prefix: 'foot', subject: 'Feet', poses, forms,
  point: (x, y) => [Math.round(80 + (x - 1) * 800 / 310), Math.round((y - 1) * 640 / 248)],
  backgrounds: {
    Female: ['#fee8dd', '#bb7888', '#2c131c', '#180f47'],
    Male: ['#fde5da', '#b4717e', '#29121e', '#0c0e4b'],
  },
  checkpoint: {
    view: 'quarter', intro: 'Paint the foot in three-quarter daylight on one canvas. Connect the ankle to the instep and preserve the change in width into the toes.',
    partial: 'M0 0H960V393H0Z',
    mark: {Female: 'M652 89Q643 214 606 315Q530 413 413 475Q326 517 241 550',
      Male: 'M646 81Q639 214 602 310Q523 400 414 459Q322 509 233 542'},
    block: {
      title: 'Block in the foot', copy: 'Fill the ankle and heel in peach. Pull the base over the instep and use a smaller brush where the toes separate.',
      why: 'One connected base gives the ankle, heel and toes room to turn together.',
      lookFor: 'An even base with a readable silhouette at the toes and heel.',
      halfway: 'Extend the peach from the blocked ankle through the instep to the toes.',
      finishedWhen: 'The ankle, foot and toes share one base with their full silhouette visible.',
    },
  },
})
