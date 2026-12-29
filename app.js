const $=s=>document.querySelector(s), by=id=>document.getElementById(id)
const canvas=$('canvas'), ctx=canvas.getContext('2d'), modal=$('dialog')
const action='M340 158 C238 158 179 211 160 284 S60 422 14 520'
const arm='M47 50 Q124 40 219 160 Q338 283 382 424'
const leg='M160 306 Q218 336 284 362 Q254 432 250 518'

const chapters=['Lines & shapes','Drawing in space','Gesture & balance','Building the body','Anatomy in motion','Heads & faces','Hands & feet','Clothing & folds','Character studio']
const course=[]
const oval=(x,y,w,h)=>'M'+x+' '+(y-h)+'a'+w+' '+h+' 0 1 1 0 '+2*h+'a'+w+' '+h+' 0 1 1 0 '+(-2*h)
const box='M75 200L240 230L240 425L75 380Z M240 230L325 162L325 347L240 425 M75 200L165 140L325 162'
const rib=oval(190,225,80,105), hips='M127 335L278 355L253 423L144 410Z'
const head=oval(200,233,128,136),jaw='M75 264L98 372L165 446Q200 459 235 446L302 372L325 264'
const face=[head,jaw,'M200 98V451 M85 263H315 M107 350H293']
const eye='M83 294Q184 194 317 290Q214 373 83 294'
const palm='M120 380L88 220L258 192L282 326L231 396Z'
const walk=[oval(214,87,27,36),'M208 122Q169 218 200 287 M150 156L248 142 M162 276L240 293','M162 276L138 405L53 513L96 533 M240 293L286 397L306 532L359 532','M150 156L96 227L55 305 M248 142L282 224L336 185']
const shirt='M154 110Q199 175 246 110L309 140L365 245L302 275L278 220L296 462Q206 492 104 462L122 220L98 275L35 245L91 140Z'

function lesson(name,why,steps,project,criteria,base=[]){
 course.push({name,why,steps:steps.map(([label,text,...paths])=>({label,text,paths:paths.flatMap(path=>path.split(/(?=M)/))})),project,criteria,base})
}
lesson('Lines with purpose','A few confident strokes can show where a body is going. Animators test that movement before spending time on fingers or clothes.',[
 ['Aim before you draw','Look at the upper end. Move your hand along the route once in the air, then make one straight stroke. A clear direction will help you place bones.','M69 418L304 134'],
 ['Let the line bend','Start at the top. Bow out to the right, then ease back. This C curve will become a back or the outside of a calf.','M152 112Q380 306 152 492']
],'Draw three long curves side by side. Reverse the last one.','Each curve has one bend|The ends taper off cleanly|The last curve faces the other way')
lesson('Circles & ellipses','A circle seen at a tilt looks like an oval, called an ellipse. Learn to control its width and you can turn a cup, wrist or neck in space.',[
 ['Close the loop','Move around the center at a steady speed. Meet your starting point without a corner. Compare the height with the width.',oval(200,186,97,97)],
 ['Flatten the circle','Keep the same width and squeeze the height. Both ends stay round. This will be the opening of a cylinder.',oval(200,422,97,43)]
],'Draw three equally wide ovals. Make each one flatter.','Widths match|Ends stay round|Heights decrease')
lesson('Simple silhouettes','A silhouette is the shape you see if you fill an object with ink. Character artists test whether you can recognize a design from its outline.',[
 ['Block in the mass','Use four lines to make a shape that is broad on top. The change in width can suggest a chest.','M75 130H325L261 310H139Z'],
 ['Compare the gaps','Place a smaller shape below. Check the strip of air between them. Measuring empty spaces helps you spot mistakes in a pose.','M136 348H264L297 466H103Z']
],'Build a torso with two shapes. Make the lower shape wider this time.','Two distinct shapes|Lower shape is wider|Small waist gap')
lesson('Measure by comparison','Artists can copy a figure at any size by comparing parts. Pick one part as your ruler and keep using it.',[
 ['Choose one unit','Draw the top and bottom of this small square from left to right. Keep them parallel, the same distance apart all the way across. Then draw both sides downward.','M150 95H250V195H150Z'],
 ['Stack three units','The tall shape is one unit wide and three high. From the bottom, go one third up to the first dot. The middle is halfway between the dots.','M150 210H250V510H150Z']
],'Draw a small square and a rectangle twice its height from memory.','Same width|Height ratio is 2 to 1|Sides stay parallel')
lesson('Boxes in perspective','A flat shape gains depth when you show its sides. Storyboard artists use boxes to plan which way a body faces the camera.',[
 ['Set the front plane','Draw the top and bottom edges from left to right. Let them spread apart slightly toward the right. Draw both sides straight down. The nearer vertical edge is a little longer.','M75 200L240 230L240 425L75 380Z'],
 ['Turn the corner','The second set of edges heads toward a different point. Keep the upright edges vertical so the box feels steady.','M240 230L325 162L325 347L240 425','M75 200L165 140L325 162']
],'Turn the box so you see more of its right side.','Three visible planes|Vertical edges stay upright|Far edges get shorter')
lesson('Cylinders & limbs','The ellipse from earlier gives a tube a direction. A pair of tubes can stand in for an arm before you know its muscles.',[
 ['Line up the ends','Imagine a line down the middle of the tube. Center both ovals on it. The lower opening is farther below eye level and looks rounder.',oval(200,152,94,35),oval(200,427,94,56)],
 ['Join the sides','Touch the widest point of each oval with a straight edge. Corners sticking out would break the round surface.','M106 152V427','M294 152V427']
],'Draw a tilted tube tapering toward a wrist.','Ends share an axis|Wrist end is smaller|Sides meet the rims smoothly')
lesson('Wrap a sphere','A ball looks the same from every side. A stripe tells us which way it turns. We will use these stripes to aim a face.',[
 ['Find the middle','Follow a band around the ball. Its ends climb as they reach the sides, like a belt around a round belly.','M68 300Q200 398 332 300'],
 ['Turn the front','Bend the upright stripe to the right. The crossing tells you where the nose could go on a turned head.','M200 168Q356 300 200 432']
],'Draw two balls looking in opposite directions.','Bands reach the edges|Upright arcs bend opposite ways|Crossings sit on the surfaces',[oval(200,300,132,132)])
lesson('Overlap & foreshortening','A limb pointing at you looks short on paper. This is foreshortening. A larger near end and a hidden far edge help the viewer read depth.',[
 ['Put the near end first','Draw the large wrist opening. It takes up more space because it is closer to the viewer.',oval(161,353,106,110)],
 ['Hide the far edge','See how the far rim disappears behind the near one. That overlap tells us which part is in front.','M78 285L204 162Q256 118 308 174Q348 221 307 272L256 404']
],'Sketch a tube reaching toward you, then reverse the overlap.','Near end is larger|Hidden edges stop|Two depth directions')
lesson('Line of action','An animator can test a key pose in seconds. One sweep from head to foot tells us how this dancer leans before we see any muscles.',[
 ['Follow the longest sweep','Start at the crown, pass through the hips and finish at the back toes. This is a movement guide. The spine itself ends at the pelvis.',action],
 ['Connect the hands','The raised hand leads through the shoulders to the low hand. Think of one long bow so both arms belong to the same movement.',arm],
 ['Find the bent leg','Change direction at the knee. The front foot sits flat while the rear heel lifts. Both feet touch the floor. Next we will compare how they support the pose.',leg]
],'Invent a lunge facing the other way. Use only three sweeps.','One clear lean|Arms work together|Front knee turns toward the foot')
lesson('The supporting leg','In a relaxed standing pose one leg often takes more weight. The other knee can bend. Look for the foot under the main mass before you add details.',[
 ['Trace the support','Follow the hip down to the planted foot. Imagine dropping a string from the body’s center of mass. In a still pose it should land inside the support area.','M172 278L182 404L181 527L130 532'],
 ['Relax the free side','Let the other knee bend away. A light toe contact changes the mood. During a run the body can travel beyond its support.','M243 300L294 411L246 509L282 532']
],'Draw a standing person resting on the opposite leg.','Weight over the planted foot|Free knee bends|Feet share a floor',[oval(185,83,29,38),'M185 121Q150 202 207 290 M124 166L250 147 M172 278L243 300 M62 533H342'])
lesson('Shoulders against hips','When weight shifts to one side, the pelvis can tilt. An opposing shoulder angle helps a quiet standing pose feel balanced. Artists call this contrapposto.',[
 ['Read the pelvis','Connect the two points at the front of the hips. Here the hip above the supporting leg sits higher.','M145 275L251 304'],
 ['Answer with the shoulders','Let the shoulder line slant the other way. The gap on the right closes and the opposite side stretches.','M121 171L269 140','M121 171Q184 219 145 275','M269 140Q239 227 251 304']
],'Draw two tilts and connect them with a bent torso.','Tilts oppose|One side compresses|The other stretches',[oval(194,83,30,38),'M145 275L173 531 M251 304L313 417L267 531'])
lesson('A walking pose','Animators plan a walk with key moments. At contact, the leading heel meets the ground while the rear foot rolls off its toes.',[
 ['Separate the feet','Place the leading heel and trailing toes on one floor. The distance between them sets the length of the step.',walk[2]],
 ['Swing the arms','As one leg moves forward the opposite arm usually comes forward. Leave space around the elbows so the action reads at a glance.',walk[3]]
],'Invent the next step with the other heel in front.','Rear heel lifts|Arms counter the legs|The figure travels forward',walk.slice(0,2))
lesson('Head units & proportion','A head is a portable ruler. This example uses about seven and a half heads. Real bodies vary, so measure the person you see.',[
 ['Mark the halfway point','Start the head level with the first tick. The soles reach the last tick. Put the hip joint near halfway between them.',oval(200,65,27,35),'M158 295H242'],
 ['Place the joints','Split the leg near its middle for the knee. Notice where the wrists fall beside the upper thighs. These are starting estimates.','M200 100V295 M138 139H262 M138 139L130 312 M262 139L270 312','M158 295L170 425L160 555 M242 295L230 425L240 555']
],'Make a second figure with a larger head for the same height.','Head fits the intended count|Knees sit between hip and ankle|Wrist height considered',Array.from({length:8},(_,i)=>'M57 '+(30+70*i)+'h32').concat('M57 555H89'))
lesson('Rib cage & pelvis','Imagine someone leaning out of a window. Their chest tips forward while their hips stay inside. Drawing the chest and hips separately lets you move one without tipping the whole person.',[
 ['Hang the rib cage','Draw an upright egg shape for the ribs, just below the shoulders. Stop above the waist. That gap is where the body can bend.',rib],
 ['Set the pelvis','Below the egg, draw the top edge of the hips sloping down to the right. Draw a shorter bottom edge in the same direction, almost parallel. Then draw both sides down and inward.',hips]
],'Tilt the egg toward one corner of the pelvis.','Two separate masses|Space for waist|Clear hip angle')
lesson('Bend & twist','Dancers turn the chest while their hips face another way. Costume artists follow this twist with seams and stripes.',[
 ['Turn the chest','Bow the center seam to the right. Use the sphere exercise to make it travel over the rib cage.','M190 120Q284 224 190 330'],
 ['Turn the hips away','Move the lower seam left. Connect the masses with a soft S through the flexible waist.','M190 330Q149 352 181 416','M114 252Q154 301 127 335 M264 252Q238 320 278 355']
],'Reverse both seams to twist in the other direction.','Seams point apart|Waist connects|Rib cage keeps its volume',[rib,hips])
lesson('The mannequin','A mannequin is a pose built from simple solids. It lets a comic artist turn a character between panels without losing the proportions.',[
 ['Build over the gesture','Keep the long sweep visible. Hang the chest and hips on it and check that the legs still have space to move.',oval(194,204,55,75),'M153 255L246 268L233 312L163 297Z'],
 ['Give the limbs volume','Wrap narrow forms around the upper legs. Stop at the knees so the lower legs can turn independently.','M143 276L121 402Q132 423 154 405L181 291Z','M219 303L267 404Q286 414 303 390L248 284Z']
],'Turn the walking guide into a full mannequin with tubes for arms and legs.','Chest and pelvis turn|Limbs have thickness|Joints can bend',walk)
lesson('Collarbones & shoulders','Feel the notch at the base of your neck. Two collarbones lead out toward the shoulders. These bony points help you place the arms even under a shirt.',[
 ['Find the collarbones','Start at the notch and travel toward each shoulder. These shallow curves form the top of the chest.','M200 201Q170 181 99 178','M200 201Q230 181 301 178'],
 ['Cap the shoulder','The deltoid wraps over the upper arm like a short sleeve. It helps lift the arm away from the body. Later this curve supports a real sleeve.','M99 178Q28 187 57 303Q114 272 126 185','M301 178Q372 187 343 303Q286 272 274 185']
],'Raise one shoulder and redraw the collarbones and shoulder caps.','Neck notch centered|One collarbone lifts|Caps wrap around arms',['M162 97L145 157L99 178 M238 97L255 157L301 178 M94 282L127 463 M306 282L273 463'])
lesson('Chest & back','The chest muscles pull the upper arm across the body. Broad back muscles help pull it down and back. Their edges help you explain the armpit.',[
 ['Front of the armpit','Follow the chest from the breastbone toward the upper arm. The chest muscle fans out across the ribs.','M197 177L197 268Q122 300 94 216L73 203Q132 163 197 177Z'],
 ['Back of the armpit','On the other side, follow the back muscle as it peeks out below the arm and narrows toward the waist. Keep the waist soft.','M314 207Q311 280 266 349L251 403Q260 280 314 207']
],'Draw a front torso with one arm raised. Mark the folds at the armpit.','Chest wraps ribs|Arm joins shoulder|Waist narrows below ribs',[oval(200,250,105,134),'M54 202Q200 102 346 202 M200 147V390'])
lesson('Elbows & forearms','When you bend your elbow the biceps can shorten and bulge. The point of the elbow stays firm. Compare the soft inside bend with the sharp outside.',[
 ['Shape the upper arm','Start at the shoulder. Let the front bulge toward the inside of the bend, then narrow near the elbow.','M117 113Q207 157 181 312L108 350Q67 226 117 113Z'],
 ['Taper the forearm','Keep the forearm full near the elbow where many muscles sit. It narrows by the wrist as tendons continue to the hand.','M108 350Q146 396 228 335L336 242L308 207Q217 238 181 312']
],'Draw the arm opening to a wider angle.','Elbow point visible|Inside bend compresses|Wrist end narrows',['M117 113L142 337L322 224'])
lesson('Thigh, knee & calf','The muscles at the front of the thigh straighten the knee. The calf helps lift the heel. Their widest points sit at different heights.',[
 ['Frame the kneecap','Draw a broad thigh narrowing to a bony knee. Give the kneecap a small flat face to show which way the leg points.','M132 78Q89 180 164 312L226 312Q319 112 233 78Z','M174 294L214 288L224 313L191 336L168 314Z'],
 ['Offset the calf','Let one side swell higher. Bring both sides inward above the ankle. This uneven rhythm gives the leg a front and a back.','M164 312Q105 386 177 519L213 519Q219 453 240 414Q261 355 226 312']
],'Draw a pair of legs. Bend one and keep the other straight.','Knees turn with the feet|Calf bulges are offset|Ankles narrow')
lesson('Construct a head','Portrait artists start with a skull shape so the features share one direction. Use the ball from chapter two and add the jaw below it.',[
 ['Place the skull','Leave room under the ball for the mouth and chin. The top of the ball sets the height of the skull.',head],
 ['Attach the jaw','Drop from each side, then turn inward at the jaw corners. The chin sits on the middle line in this front view.',jaw,'M200 98V451']
],'Try a narrow jaw and a wide jaw on identical skulls.','Same skull size|Chins centered|Jaw widths differ')
lesson('Map the face','A light map keeps features in place. On many adult faces the eyes sit near halfway from skull top to chin. Compare each person before adding detail.',[
 ['Place the eyes','Find the middle between the top of the skull and the chin. Place the eyes here. Leave a gap of one eye width in this example.',oval(138,273,31,12),oval(262,273,31,12)],
 ['Locate nose and mouth','Set the nose base between the eyes and chin. From the nose, go about one third down to the chin to find the lip seam. Check your own reference too.','M193 300L178 342Q200 356 222 342','M152 388Q200 380 248 388']
],'Draw the same head twice. Move the nose base and observe the change.','Eyes share a level|Nose follows center|Mouth fits above chin',[head,jaw])
lesson('Three-quarter & profile','When a head turns, the far cheek takes up less room. Think back to overlapping tubes. The nose can hide part of the far eye.',[
 ['Wrap the center','Bow the center toward the left cheek. Place the nose on this line. Leave more room for the cheek on the right.','M200 98Q318 229 265 360L231 441','M263 268L302 337L261 350'],
 ['Compress the far side','Shorten the far eye. Turn farther toward a profile and it will disappear behind the bridge of the nose.',oval(198,268,37,13),oval(303,268,16,11),'M89 263Q44 233 78 329L105 344']
],'Turn to a full side view. Show one eye and let the nose break the outline.','One visible eye|Nose breaks contour|Ear behind jaw hinge',[head,'M75 264L108 375L209 447L262 437L314 347L325 264'])
lesson('Expression & eyelids','A storyboard may give the viewer only a moment to read a feeling. A change in lid shape and brow angle can carry the whole expression.',[
 ['Wrap the lids','Cover the ball with an upper and lower lid. Let the upper lid overlap the iris, the colored part of the eye.',eye,'M158 250Q146 330 204 333Q259 326 246 251'],
 ['Angle the brow','Here the inner end on the left drops. Combine this with a tight lower lid to suggest concentration. A raised inner end can suggest worry.','M79 194Q155 143 309 225','M111 329Q190 374 285 326']
],'Draw a worried face and a focused one. Change the brows, lids and mouth.','Brow angles differ|Lids wrap the eyes|Mouth supports the emotion',[oval(200,289,110,110)])
lesson('Palm & thumb','The thumb can swing across the palm. A separate wedge for its base makes a hand look ready to hold something.',[
 ['Block the palm','Use a tilted box. Its long top edge marks the knuckles. Keep the wrist narrower than the palm.',palm],
 ['Add the thumb wedge','Swing a triangle away from the palm. Check the open gap between thumb and index finger before drawing fingers.','M235 383L208 310L306 228L344 246L282 326']
],'Rotate the thumb inward across the palm.','Palm has a tilt|Thumb starts near wrist|Thumb overlaps palm')
lesson('Fingers & knuckles','Fingers move in groups. Comic artists often draw a mitten shape first, then split it where a finger changes direction.',[
 ['Group the fingers','Follow the tips from the short little finger to the longest middle finger, then down to the index. Notice the uneven arc.','M88 220L54 121L105 114L134 72L184 43L229 65L258 192'],
 ['Split the group','Fan the dividing lines out from the knuckles. Each long finger has three bone sections. Bend at the joins when you make a fist.','M122 215L105 114','M170 207L156 61','M219 199L205 55']
],'Draw a mitten gripping a cup. Separate the index finger.','Tips make an arc|Index bends around cup|Thumb opposes fingers',[palm])
lesson('Foot as a wedge','A shoe designer needs to know where the heel and ball touch the ground. The arch rises between them on the inner side of the foot.',[
 ['Slope toward the toes','Start at the ankle and slope down across the top. Let the big toe end in a short rounded block.','M166 173L181 252Q205 301 326 342Q365 353 348 387L263 387'],
 ['Lift the arch','Bring the inner edge up before returning to the heel. Keep the ball and heel on the same floor.','M263 387Q184 339 138 388L71 388Q49 357 94 271L96 173']
],'Draw a bare foot and build a flat shoe around it.','Ankle behind toes|Heel and ball grounded|Shoe leaves toe room',['M32 389H375'])
lesson('Hands in perspective','The same overlap that shortened a tube can make a fist come forward. Use the knuckles as the near plane and the wrist as the far one.',[
 ['Aim the knuckles','Turn the palm into a short box. The large front face is nearest the viewer.','M66 212L285 181L311 341L93 378Z'],
 ['Tuck the wrist behind','Let two short edges lead back. The smaller wrist disappears behind the knuckles where the forms overlap.','M66 212L173 131L317 120L285 181','M317 120L338 256L311 341']
],'Draw a fist reaching toward the viewer. Add the thumb across the fingers.','Knuckles nearest|Wrist partly hidden|Thumb overlaps')
lesson('A shirt over a torso','Costume designers start with the body. Fabric hangs from high points like shoulders and needs space around the ribs for movement.',[
 ['Hang from the shoulders','Set the neck opening first. Leave a little air around the upper arm as you turn the sleeve.','M154 110Q199 175 246 110L309 140L365 245L302 275L278 220','M154 110L91 140L35 245L98 275L122 220'],
 ['Wrap the hem','Hang the sides from the armpits and curve the bottom around the body. The ellipse lesson helps here.','M122 220L104 462Q206 492 296 462L278 220']
],'Draw a fitted shirt and a loose shirt on the same torso.','Shoulders support fabric|Space changes at sides|Hem wraps around',[oval(200,254,89,129),hips])
lesson('Pulls & compression','A fold is a clue about force. Pull fabric tight and long lines lead toward the pull. Squeeze it at a joint and short folds pile up.',[
 ['Find the pull','Imagine a hand tugging the shirt at the left waist. Let long creases spread toward the chest from that one point.','M288 363Q216 319 156 204','M288 363Q196 349 133 290'],
 ['Bunch the fabric','Shorten the side below the pull. Use a few small zigzags. Too many equally dark lines can hide the body.','M291 371L245 392L287 401L258 421L293 430']
],'Move the pull to the right shoulder. Add two long folds and one short bunch.','Long creases converge|Short folds bunch|Torso still reads',[shirt])
lesson('Trousers & bent knees','A trouser leg works like a cloth tube. It stretches over the kneecap, gathers behind the knee and may stack above the shoe.',[
 ['Show the bend','On this side view, follow the long outer edge over the front of the knee. The fabric changes direction with the shin.','M112 104L319 262Q340 282 317 316L196 508'],
 ['Gather the inside','Shorten the inside edge. Put the small folds behind the bent knee and close the cuff around the ankle.','M54 193L201 290L162 301L202 319L111 479Q150 505 196 508','M201 290L259 284']
],'Draw one straight trouser leg and one bent leg.','Knee points forward|Folds inside bend|Cuffs follow ankles',['M86 149L265 292L153 492'])
lesson('Layers & jackets','Layers have thickness. An open jacket overlaps a shirt, and the shirt covers the waistband. Clear breaks in lines tell the viewer what sits on top.',[
 ['Open the jacket','Run two front edges past the shirt hem. The gap down the middle shows the shirt underneath.','M143 102L159 509L70 521L81 241','M257 102L241 509L330 521L319 241'],
 ['Turn the lapels','Fold the collar back into angular flaps. Use the pointed ends to lead the eye toward the face.','M143 102L93 191L132 198L109 220L156 351','M257 102L307 191L268 198L291 220L244 351']
],'Dress a mannequin in a jacket, shirt and trousers. Remove hidden edges.','Layers overlap clearly|Jacket has thickness|Pose stays readable',[shirt])
lesson('Study a reference','A useful study answers a question. Where is the weight? How far does the hand reach? Choose one question before you copy a pose.',[
 ['Measure the extremes','Compare the highest hand and the lowest foot. Imagine dropping a vertical from the hand. It lands close to the back toes.','M47 50L47 520','M14 520H313'],
 ['Reduce to movement','Now use the sweep and bent leg. Compare the triangle of empty space between the legs before adding thickness.',action,leg]
],'Use a photo of your choice. Draw the gesture, mark the extremes and build a mannequin.','Extremes line up|Negative spaces match|Weight feels supported')
lesson('Keep a character consistent','Studios use model sheets to show the same character from several angles. Distinct proportions and costume landmarks help a team draw the same person.',[
 ['Pick a landmark','Give this walker a high collar and short jacket. Note where the hem hits the hips. That height should survive a turn.','M180 121L237 114L241 144L264 268L148 258L156 154Z'],
 ['Add a signature','Place a diagonal strap and a small pouch on the character’s left hip in this front view. Track that same hip as the character turns.','M162 145L246 252','M218 245L269 249L263 301L215 295Z']
],'Draw this character from the front, side and back. Keep the pouch on the same hip.','Head count consistent|Hem height matches|Pouch stays on character’s left',walk)
lesson('Invent a new pose','Recall gets stronger when you use a familiar construction in a new situation. Start with an action word, then change the balance to serve it.',[
 ['Push the lean','For a runner, put the head ahead of the hips. A still figure might fall here. The next step catches the weight.',oval(279,109,31,38),'M267 148Q185 196 161 299'],
 ['Open the silhouette','Lift the front knee. Leave clear air between the arms and torso so a viewer can read the sprint from across a room.','M161 299L295 267L272 414L316 421','M161 299L119 423L39 495','M220 182L118 184L62 266','M234 167L301 228L358 132']
],'From memory, draw your jacketed character stopping suddenly. Choose a new angle.','Lean matches braking|Silhouette reads|Costume follows action')
lesson('Final project · From memory','A portfolio sequence can show how you solve a drawing problem. Carry one character from a reference study to a new scene without losing their identity.',[
 ['Plan the action','Return to the dancer. Reduce the pose to its three most useful lines. Check the contact points before adding mass.',action,arm,leg],
 ['Build on the gesture','Fit the chest and pelvis over the sweep. Their different angles explain the tight waist. Use this same order when you add a face, hands and clothes.', 'M257 168Q189 120 144 221Q118 283 182 285Q250 266 257 168Z','M126 286L199 298L242 346L163 385L120 351Z']
],'Study a clothed person. Hide the photo and draw them from memory. Then invent a second pose from another angle. Include face, hands and feet.','Both poses balance and read clearly|Face and proportions stay recognizable|Hands, feet and clothing follow the new pose')



let task,lines=[],future=[],active,tool='pen',graded=false,review=false
const icon=name=>'<i data-lucide="'+name+'"></i>'
const icons=()=>lucide.createIcons()

function popup(title,body,actions){

 modal.innerHTML='<h2>'+title+'</h2>'+body
 actions.forEach(([label,fn],i)=>{
  const btn=document.createElement('button')
  btn.textContent=label
  if(!i)btn.className='primary'
  btn.onclick=()=>{modal.close();fn?.()}
  modal.append(btn)
 })
 modal.oncancel=e=>{e.preventDefault();modal.querySelector('button:last-child').click()}
 modal.showModal()
}
function graphic(mode){
 if(!mode)return ''
 return '<g fill="none" stroke="#355af2" stroke-linecap="round" stroke-linejoin="round" transform="'+(task[6]?'translate(400 0) scale(-1 1)':'')+'">'+task[3].map(d=>{
 const p=document.createElementNS('http://www.w3.org/2000/svg','path')
 p.setAttribute('d',d)
 const dot=(v,fill)=>'<circle cx="'+v.x+'" cy="'+v.y+'" r="7" stroke-width="3" fill="'+fill+'"/>'
 return (mode==='dots'?'':'<path d="'+d+'" '+(mode==='trace'?'opacity=".5" stroke-width="4" stroke-dasharray="7 10"':'stroke-width="5"')+'/>')+dot(p.getPointAtLength(0),'#355af2')+dot(p.getPointAtLength(p.getTotalLength()),'white')
 }).join('')+'</g>'
}
function select(id){
 tool=id
 for(const t of ['pen','eraser'])by(t).classList.toggle('on',t===id)
}
// Stabilize close samples without rounding off widely spaced landmarks.
function curve(pts){
 const points=pts.map(([x,y,p],i)=>{
  if(!i||i===pts.length-1)return [x,y,p]
  const [u,v,q]=pts[i-1], [w,z,t]=pts[i+1]
  const k=Math.min(.28,1.2/Math.max(1,Math.hypot(u+w-2*x,v+z-2*y)))
  return [x+k*(u+w-2*x),y+k*(v+z-2*y),.25*q+.5*p+.25*t]
 })
 const samples=[points[0]]
 for(let i=1;i<points.length;i++){
  const b=points[i-1],c=points[i],a=points[i-2]||b,d=points[i+1]||c
  const distance=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1])
  const len=distance(b,c),steps=Math.max(1,Math.ceil(len/1.5))
  const m=len/(distance(a,b)+len||1),n=len/(distance(c,d)+len||1)
  for(let j=1;j<=steps;j++){
   const t=j/steps,r=1-t
   const axis=k=>b[k]+(c[k]-b[k])*t*t*(3-2*t)+r*t*(r*m*(c[k]-a[k])-t*n*(d[k]-b[k]))
   samples.push([axis(0),axis(1),r*b[2]+t*c[2]])
  }
 }
 return samples
}
function drawStroke(l,ctx=canvas.getContext("2d")){
 const pts=l.samples??=curve(l.pts)
 ctx.globalCompositeOperation=l.erase?'destination-out':'source-over'
 ctx.fillStyle=ctx.strokeStyle=displayInk(l.color);ctx.globalAlpha=l.flow
 ctx.beginPath()
 if(pts.length>1&&pts.every(p=>p[2]===pts[0][2])){
  ctx.lineWidth=l.size*pts[0][2]
  ctx.moveTo(...pts[0])
  for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i])
  ctx.stroke()
  return
 }
 // Fill the pressure ribbon once so overlapping segments don't darken.
 let previous
 for(const [x,y,p] of pts){
  const radius=l.size*p/2
  ctx.moveTo(x+radius,y);ctx.arc(x,y,radius,0,Math.PI*2)
  if(previous){
   const [u,v,w]=previous,dist=Math.hypot(x-u,y-v)||1
   const nx=(y-v)/dist,ny=(u-x)/dist
   ctx.moveTo(u+nx*w,v+ny*w);ctx.lineTo(x+nx*radius,y+ny*radius)
   ctx.lineTo(x-nx*radius,y-ny*radius);ctx.lineTo(u-nx*w,v-ny*w);ctx.closePath()
  }
  previous=[x,y,radius]
 }
 ctx.fill()
}
function paint(){
 if(!canvas.clientWidth)return; const r=canvas.getBoundingClientRect(), s=$('#work .sheet').getBoundingClientRect()
 const scale=s.width/400
 ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.scale(canvas.width/r.width,canvas.height/r.height);ctx.translate(s.left-r.left,s.top-r.top);ctx.scale(scale,scale)
 ctx.lineCap=ctx.lineJoin='round'
 for(const l of lines)drawStroke(l)
 by('undo').disabled=graded||!lines.length;by('redo').disabled=graded||!future.length;by('clear').disabled=by('undo').disabled
}
function resizeCanvas(){
 if(!canvas.clientWidth)return
 const d=Math.max(2,devicePixelRatio)
 canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;paint()
}
new ResizeObserver(resizeCanvas).observe(canvas)
const settings=JSON.parse(localStorage.getItem('pencilSettings')||'{}')
const [size,flow]=document.querySelectorAll('input[type=range]')
const tones=['#202535','#555555','#898989','#bdbdbd','#e3e3e3']
const nightTones=['#ffffff','#c7c7c7','#898989','#505050','#282828']
const darkMode=()=>document.documentElement.classList.contains('dark')
function displayInk(color=tones[0]){
 return darkMode()?nightTones[tones.indexOf(color)]||nightTones[0]:color
}
function setDark(enabled){
 document.documentElement.classList.toggle('dark',enabled)
 document.querySelector('meta[name="theme-color"]').content=enabled?'#000000':'#254eda'
 document.querySelectorAll('#tones button').forEach((button,i)=>{
  button.style.background=displayInk(tones[i])
  button.title=(enabled?['White ink','Light gray','Mid gray','Dark gray','Charcoal']:['Ink','Dark gray','Mid gray','Light gray','Pale gray'])[i]
  button.setAttribute('aria-label',button.title)
 })
}
let pencilColor=tones.includes(settings.color)?settings.color:tones[0]
size.value=settings.size??4
flow.value=settings.flow??95
function saveBrush(){localStorage.setItem('pencilSettings',JSON.stringify({size:size.value,flow:flow.value,color:pencilColor}))}
for(const input of [size,flow]){
 input.addEventListener('input',saveBrush)
 input.oninput=()=>input.previousElementSibling.textContent=input.value+(input===size?' px':'%')
 input.oninput()
}
for(const [i,color] of tones.entries()){
 const swatch=document.createElement('button')
 if(pencilColor===color)swatch.className='chosen'
 swatch.onclick=()=>{
  pencilColor=color;saveBrush()
  $('#tones .chosen').className=''
  swatch.className='chosen'
  select('pen')
 }
 by('tones').append(swatch)
}
setDark(localStorage.getItem('drawingTheme')==='dark')
const ipad=/iPad/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform+' '+navigator.userAgent))
const only=by('only')
only.checked=JSON.parse(localStorage.getItem('pencilOnly')??String(ipad))
only.onchange=()=>{
 localStorage.setItem('pencilOnly',JSON.stringify(only.checked))
 if(only.checked&&activeType==='touch')discardTouch()
}
let activeType, touchUndo
function discardTouch(){
 const pointer=active
 active=null;activeType=null
 lines.pop()
 future=touchUndo||[]
 touchUndo=null
 if(canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer)
 paint()
}
function finishStroke(e){
 if(active==null||e&&(e.pointerId!==active||e.pointerType&&e.pointerType!==activeType))return
 if(e?.type==='pointercancel'&&activeType==='touch'){
  discardTouch()
  draft()
  return
 }
 active=null
 activeType=null
 touchUndo=null
 draft()
}
function move(e){
 if(active!==e.pointerId||activeType!==e.pointerType)return
 if(e.type==='pointermove'&&e.pointerType==='mouse'&&!(e.buttons&1))return finishStroke(e)
 const s=$('#work .sheet').getBoundingClientRect()
 lines.at(-1).samples=null
 for(const a of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){
  lines.at(-1).pts.push([(a.clientX-s.left)*400/s.width,(a.clientY-s.top)*400/s.width,a.pointerType==='pen'?.4+1.2*a.pressure:1])
 }
 paint()
}
function beginStroke(e){
 if(graded||e.button!==0)return
 if(e.pointerType==='pen'&&active===-1){lines.pop();active=null;activeType=null;stylusTouch=null}
 if(e.pointerType==='touch'&&(only.checked||!e.isPrimary||activeType==='pen'||Math.max(e.width,e.height)>45))return
 by('brush').hidden=true

 if(active!=null){
  // A fresh primary press can recover even if all end events were missed.
  if(activeType==='touch'&&e.pointerType==='pen')discardTouch()
  else finishStroke()
 }
 by('result').textContent=''

 touchUndo=e.pointerType==='touch'?future:null
 active=e.pointerId;activeType=e.pointerType;future=[]
 try{if(active!==-1)canvas.setPointerCapture(active)}catch{
  // Window listeners still track the stroke if capture is unavailable.
 }
 const erase=tool==='eraser'
 lines.push({erase,color:pencilColor,flow:erase?1:flow.value/100,size:(erase?24:+size.value)*400/$('#work .sheet').getBoundingClientRect().width,pts:[]})
 move(e)
}
canvas.onpointerdown=beginStroke
// Some iPad Safari versions deliver a stylus Touch while another finger owns
// the primary touch stream. Use that stream only if no pen pointer arrived.
let stylusTouch=null
function pencilEvent(t){
 return {pointerId:-1,button:0,pointerType:'pen',clientX:t.clientX,clientY:t.clientY,pressure:t.force||.5}
}
if(ipad){
 canvas.addEventListener('touchstart',e=>{
  for(const t of Array.from(e.changedTouches)){
   if(t.touchType==='stylus'&&(activeType!=='pen'||active===-1)){
    stylusTouch=t.identifier
    beginStroke(pencilEvent(t))
   }
  }
 },{passive:true})
 canvas.addEventListener('touchmove',e=>{
  if(e.cancelable)e.preventDefault()
  for(const t of Array.from(e.changedTouches))if(t.identifier===stylusTouch&&active===-1)move(pencilEvent(t))
 },{passive:false})
 for(const type of ['touchend','touchcancel'])canvas.addEventListener(type,e=>{
  if(Array.from(e.changedTouches).some(t=>t.identifier===stylusTouch)){
   stylusTouch=null
   if(active===-1)finishStroke()
  }
 })
}
window.addEventListener('pointermove',move,true)
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,finishStroke,true)
canvas.addEventListener('lostpointercapture',finishStroke)
window.addEventListener('blur',()=>finishStroke())
window.addEventListener('pagehide',()=>finishStroke())
by('undo').onclick=()=>{if(active==null){future.push(lines.pop());paint()}}
by('redo').onclick=()=>{if(active==null){lines.push(future.pop());paint()}}
by('clear').onclick=()=>{if(active==null){future.push(...lines.reverse());lines=[];paint()}}
by('pen').onclick=()=>select('pen');by('eraser').onclick=()=>select('eraser')
by('settings').onclick=()=>by('brush').hidden=!by('brush').hidden

const nativeFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement||document.webkitIsFullScreen)
function syncFull(full=nativeFull()){
 document.documentElement.classList.toggle('immersive',full)
 const btn=by('full')
 btn.title=full?'Exit full screen':'Full screen'
 btn.setAttribute('aria-label',btn.title)
 btn.innerHTML=icon(full?'minimize':'maximize')
 icons()
}
for(const event of ['fullscreenchange','webkitfullscreenchange']){
 document.addEventListener(event,()=>syncFull())
}
by('full').onclick=async()=>{
 const el=document.documentElement
 if(nativeFull()){
  try{
   await (document.exitFullscreen||document.webkitExitFullscreen||document.webkitCancelFullScreen).call(document)
   if(!nativeFull())syncFull(false)
  }catch{syncFull()}
  return
 }
 if(el.classList.contains('immersive'))return syncFull(false)
 const request=el.requestFullscreen||el.webkitRequestFullscreen||el.webkitRequestFullScreen
 // Repeated Pencil taps can trigger Safari's native fullscreen typing warning.
 if(request&&!ipad&&!navigator.standalone){
  try{
   await request.call(el)
   syncFull(true)
   return
  }catch{/* Embedded browsers can deny fullscreen even when the API exists. */}
 }
 syncFull(true)
}
// Compare visible ink in both directions so a stray mark or a partial trace costs points.
function score(){
 const {width:w,height:h}=canvas, pixels=ctx.getImageData(0,0,w,h).data
 const s=$('#work .sheet').getBoundingClientRect(),r=canvas.getBoundingClientRect()
 const ink=[],target=[],starts=[]
 const stride=Math.max(1,Math.floor(w/r.width*s.width/250))
 for(let y=0;y<h;y+=stride)for(let x=0;x<w;x+=stride){
  if(pixels[(y*w+x)*4+3]>8)ink.push([(x*r.width/w+r.left-s.left)*400/s.width,(y*r.height/h+r.top-s.top)*400/s.width])
 }
 if(ink.length<6)return null
 for(const d of task[3]){
  starts.push(target.length)
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d',d)
  const len=path.getTotalLength()
  for(let i=0;i<=len;i+=4){
   const {x,y}=path.getPointAtLength(i)
   target.push([task[6]?400-x:x,y])
  }
 }
 let overlay=''
 // Starter artwork fixes the scale and position of both the ink and feedback.
 const blank=!task[2].guides.length&&!task[2].context.length&&!task[2].photo&&!['trace','dots'].includes(task[4])
 if(blank){
  // Brush width shouldn't change the proportions of a small drawing.
  if(!lines.some(l=>l.erase)){
   ink.length=0
   for(const {samples:pts} of lines)for(let i=0;i<pts.length;i++){
    const [x,y]=pts[i], [u,v]=pts[i-1]||pts[i]
    const steps=Math.max(1,Math.ceil(Math.hypot(x-u,y-v)))
    for(let j=1;j<=steps;j++)ink.push([u+(x-u)*j/steps,v+(y-v)*j/steps])
   }
  }
  function bounds(points){
   let xmin=Infinity,ymin=Infinity,xmax=-Infinity,ymax=-Infinity
   for(const [x,y] of points){
    xmin=Math.min(xmin,x);ymin=Math.min(ymin,y)
    xmax=Math.max(xmax,x);ymax=Math.max(ymax,y)
   }
   return {x:(xmin+xmax)/2,y:(ymin+ymax)/2,span:Math.hypot(xmax-xmin,ymax-ymin)}
  }
  const a=bounds(ink),b=bounds(target)
  if(!a.span)return null
  const scale=a.span/b.span
  for(const p of ink){
   p[0]=(p[0]-a.x)/scale+b.x
   p[1]=(p[1]-a.y)/scale+b.y
  }
  // Apply the inverse fit to feedback, keeping all strokes together.
  overlay='translate('+((a.x-scale*b.x)/4)+'%, '+((a.y-scale*b.y)/6)+'%) scale('+scale+')'
 }
 function match(a,b){
  let total=0
  for(const [x,y] of a){
   let dist=Infinity
   for(const [u,v] of b)dist=Math.min(dist,(u-x)**2+(v-y)**2)
   total+=Math.max(0,1-Math.max(0,Math.sqrt(dist)-6)/(task[4]==='trace'?35:60))
  }
  return total/a.length
 }
 by('guide').style.transform=overlay
 if(task[2].groups){
  // Fit the whole drawing once. A correctly drawn hand at the wrong
  // shoulder must not receive its own independent translation or scale.
  const buckets=new Map()
  for(const p of ink){
   const key=Math.floor(p[0]/16)+','+Math.floor(p[1]/16)
   if(!buckets.has(key))buckets.set(key,[])
   buckets.get(key).push(p)
  }
  starts.push(target.length)
  const parts=task[2].groups.map(({name,start,count})=>{
   let points=0
   for(let k=start;k<start+count;k++){
    let hits=0
    for(let j=starts[k];j<starts[k+1];j++){
     const [x,y]=target[j]
     let d=16
     for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
      const nearby=buckets.get((Math.floor(x/16)+a)+','+(Math.floor(y/16)+b))
      if(nearby)for(const [u,v] of nearby)d=Math.min(d,Math.hypot(x-u,y-v))
     }
     hits+=Math.min(1,(16-d)/11)
    }
    points+=hits/(starts[k+1]-starts[k])
   }
   return {name,value:Math.round(points*100/count)}
  })
  const coverage=parts.reduce((sum,p)=>sum+p.value,0)/parts.length
  const value=Math.round(coverage*.8+match(ink,target)*20)
  const lowest=parts.reduce((a,b)=>a.value<b.value?a:b)
  return {value,parts,tip:lowest.value<85?'Practice · '+lowest.name:'Good match'}
 }
 const coverage=match(target,ink),precision=match(ink,target)
 const value=Math.round(100*2*coverage*precision/(coverage+precision||1))
 return {value,tip:value>=85?'Good match':coverage<precision?'Cover more of the blue line':'Stay closer to the blue line'}
}
const data=JSON.parse(localStorage.getItem('drawingCourse')||'null')||{last:0,lessons:{}}
const legacy=JSON.parse(localStorage.getItem('forma1')||'null')
if(legacy&&!data.lessons[8]&&legacy.history.length){
 data.lessons[8]={...legacy,queue:[],phase:'teach'}
 if(legacy.history.length)data.last=8
}
// Keep scores small and synchronous. Larger drawings live in a per-lesson IndexedDB record.
let db,daily=null
function save(){
 if(daily){
  // Review is temporary. Only the completed attempt joins the lesson history.
  if(db)localStorage.setItem('drawingCourse',JSON.stringify(data,progressOnly))
  else localStorage.setItem('drawingCourse',JSON.stringify(data))
  return
 }
 if(!db){localStorage.setItem('drawingCourse',JSON.stringify(data));return}
 const tx=db.transaction('drawings','readwrite')
 tx.objectStore('drawings').put({draft:state.draft,project:state.project,parked:state.parked},id)
 tx.onabort=()=>{by('result').textContent='Drawing could not be saved. Check device storage.'}
 // Begin committing now so an immediate reload after pen-up can keep the stroke.
 tx.commit?.()
 localStorage.setItem('drawingCourse',JSON.stringify(data,progressOnly))
}
function progressOnly(key,value){
 return ['draft','project','parked'].includes(key)?undefined:value
}
function restore(){
 function ready(){for(const s of Object.values(data.lessons))delete s.archiveDraft;home()}
 const request=indexedDB.open('figure-studio',1)
 request.onupgradeneeded=()=>request.result.createObjectStore('drawings')
 request.onerror=ready
 request.onsuccess=()=>{
  db=request.result
  const tx=db.transaction('drawings','readonly')
  const cursor=tx.objectStore('drawings').openCursor()
  cursor.onsuccess=()=>{
   const item=cursor.result
   if(!item)return
   const saved=data.lessons[item.key]
   if(saved){
    Object.assign(saved,item.value)
    if(saved.archiveDraft){
     if(saved.draft&&!saved.project)saved.project=saved.draft
     saved.draft=null
     delete saved.archiveDraft
    }
   }
   item.continue()
  }
  tx.oncomplete=ready;tx.onabort=ready
 }
}
const pad=i=>String(i+1).padStart(2,'0')
const meter=(a,b)=>'<span class="meter"><i style="width:'+100*a/b+'%"></i></span>'
const isDone=i=>!!data.lessons[i]?.complete
const pathsOf=c=>c.steps.flatMap(s=>s.paths)
const art=(paths,stroke='#29374c',width=3)=>paths.map(d=>'<path fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="'+stroke+'" stroke-width="'+width+'" d="'+d+'"/>').join('')

// Each plate is a four-part study. The first field gives the scaffold.
// Keep IDs append-only. order controls the teaching sequence independently.
function plate(title,base,rows,layer=true){
 chapters.push(title)
 const context=[...base]
 for(const row of rows.trim().split('\n')){
  const [name,path,how,why,apply,check]=row.split('|')
  lesson(name,why,[[name,how,path]],apply,[check,'I can explain why the form changes','I checked the result against a reference'].join('|'),[...context])
  if(layer)context.push(path)
 }
}
const torso=['M150 77L139 123L63 160L97 310L121 427L95 521 M250 77L261 123L337 160L303 310L279 427L305 521']
plate('Neck & throat', ['M105 80L121 171L187 225L268 207L302 124 M42 444L133 385L121 171 M277 185L267 371L363 430'],`
The neck cylinder|M138 240Q207 282 276 240 M135 363Q197 391 265 353|Wrap two bands under the jaw. Let the top one disappear behind the chin.|The neck holds the skull from below and behind. A tube attached at the chin makes the face look pushed backward.|Draw a profile looking down. Mark where the chin hides the neck.|Chin overlaps the upper band
Sternomastoid straps|M126 187Q155 324 215 412 M281 179Q244 320 215 412|Follow the long neck muscle from behind each ear toward the breastbone.|Turning the head makes one strap easier to see. This diagonal connects the face to the shoulders in a close-up.|Turn your head in a mirror. Sketch only the clearer strap.|Visible strap leads behind the ear
Throat landmarks|M183 269L216 290L235 261 M193 303Q204 321 222 298|Nest a small shield high between the straps. Soften its bottom edge.|The voice box interrupts the tube. Its prominence varies, so measure it before inking a hard outline.|Draw a swallowing pose with one light notch.|Notch follows the throat center
Neck pit|M79 422Q181 382 215 412Q239 387 326 418|End the collarbones on opposite sides of a small dip.|The dip marks the top of the breastbone. It tells a costume designer where a centered neckline belongs even when the head turns.|Add a V-neck to a turned head. Center it on the chest.|Neckline follows torso direction`)
plate('Shoulder blade mechanics',torso,`
Spine of the scapula|M66 161L151 201 M334 161L249 201|Draw these ridges across the upper back from the shoulder tips inward.|Each ridge is a bony shelf. Its slant tells you how the shoulder blade sits under the skin.|Draw a back with one shoulder shrugged.|Shelf rises on shrugged side
Inferior angle|M151 201L154 306L88 197 M249 201L246 306L312 197|Look at the back. Each shoulder blade is a flat, roughly triangular bone. Its lower tip is called the inferior angle. Draw down beside the spine, then back up toward the armpit. Repeat on the other side.|The tip is part of the bone. Under the skin you might see just a small bump there. Find both tips first so you can show the position of the shoulders with two short corners instead of outlining every bone.|Draw a lean back with only the lower corners visible.|Corners follow the rib cage
Trapezius planes|M192 102L87 165L198 347L315 165L208 102|Map the broad kite between neck, shoulders and middle back. Use light lines.|Different parts of this muscle help move the shoulder blades. A shrug shortens the upper slope and crowds the ear.|Draw the neck-to-shoulder slope before and during a shrug.|Gap below ear decreases
Upward rotation|M311 112L226 192L307 274Z|Compare the blue blade with its resting outline. Swing the bottom tip outward as the arm reaches overhead.|The shoulder socket turns upward with the blade. Keeping the blade fixed makes an overhead reach look disconnected.|Sketch someone reaching for a high shelf from behind.|Raised side has an outward lower tip`)
plate('Chest wall & abdomen',torso,`
Breastbone and rib arch|M200 156L200 276 M101 344Q172 320 200 276Q228 320 299 344|Place a short central bar. Open an upside-down V at its foot.|The ribs end above the pelvis. The gap below lets a torso bend while the chest keeps its shape.|Side-bend a chest. Narrow the gap on one side.|Rib arch stays firm
Rectus abdominis|M166 308Q151 415 182 501 M234 308Q249 415 218 501 M200 276V498|Run paired bands from ribs toward the front of the pelvis. Taper below the waist.|These muscles bring chest and pelvis closer. In a curl they shorten and widen, changing the belly silhouette.|Compare a stretch with a crunch.|Crunch has a shorter front
Tendon divisions|M161 354L200 361L239 348 M162 398L200 405L238 400 M173 447L200 451L227 443|Break the bands with staggered, shallow curves. Vary the spacing.|Tough bands cross the muscle at different heights. A perfect grid can make a living abdomen look like armor.|Draw a torso with just two visible divisions.|Divisions wrap and vary
External obliques|M103 314L161 399 M297 314L239 399 M121 411L178 470 M279 411L222 470|Sweep diagonally down and inward from each side of the ribs.|The side wall joins ribs to pelvis. These diagonals explain a twist and help place a fitted costume seam.|Rotate the chest above level hips. Compress one flank.|Seam curves across the waist`)
plate('Breast forms on the rib cage',[oval(200,250,127,167),'M200 111V424'],`
Attachment to the chest|M84 208Q132 155 191 215 M209 215Q268 155 316 208|Block the broad upper attachments on an adult chest. Follow the round rib cage toward each armpit.|Breast tissue lies over the pectoral muscles. The rib cage turns away at the sides, so the forms face slightly different directions.|Turn the torso three quarters. Narrow the visible far attachment.|Far side wraps out of view
Gravity and the lower fold|M84 208C58 357 196 348 191 215 M209 215C204 348 342 357 316 208|Let the lower curves carry more fullness. Vary how quickly each upper slope begins.|Soft tissue hangs differently with volume, posture and support. Two identical circles erase those differences.|Draw two adult torso studies with different degrees of support.|Lower curves respond to support
Surface orientation|M92 264Q128 295 184 263 M216 263Q272 295 308 264|Wrap a seam around each volume like a band around an egg.|A curved seam tells the reader which way the surface faces. It helps a fitted bodice keep its volume in a turn.|Design a fitted top from a high camera angle.|Seams turn around each form
Lift and compression|M217 232Q230 164 325 130 M211 245Q272 344 318 204|Compare the blue contour with the resting one. Lift the outer attachment toward the raised arm.|An overhead reach stretches the chest and changes nearby soft tissue. The whole form rarely moves upward as a rigid block.|Draw a clothed adult reaching with one arm. Compare neckline heights.|Raised side stretches toward the armpit`)
plate('Back, waist & pelvis',torso,`
Latissimus sweep|M78 202Q179 327 168 443 M322 202Q221 327 232 443|Sweep from the back of each armpit toward the lower spine.|These broad pulling muscles help bring the arm toward the body. Their edges shape the back of a climber.|Draw a climber pulling up. Compare both sides of the waist.|Back widens toward arms
Spinal groove|M185 164Q178 279 192 389 M215 164Q222 279 208 389|Leave a slim channel between the long muscle columns beside the spine.|Light grazing across the back catches these columns. A single dark stripe down the middle loses their rounded form.|Shade one edge of the channel with short strokes.|A thin strip of light remains
Iliac crest|M104 468Q140 408 185 451 M215 451Q260 408 296 468|Find the curved top edges of the pelvis above the hips.|Your waistband can slide, but these bony shelves turn with the legs. They anchor the waist under loose clothing.|Place a low belt below tilted hip crests.|Belt follows the pelvic tilt
Sacral triangle|M166 444L200 505L234 444Z|Connect the two back dimples to a low middle point. Treat it as a construction guide.|This small stable plane marks the back of the pelvis. It helps you aim the hips when the chest twists away.|Draw a rear three-quarter pelvis without outlining the triangle in ink.|Middle point aims down the pelvis`)
plate('Arms under tension',['M130 85Q125 175 136 284Q193 361 281 426 M190 85Q195 168 179 253Q246 314 305 404'],`
Biceps belly|M160 100Q207 166 171 260Q137 211 160 100Z|Draw a rounded belly high on the front of the arm. Narrow it toward the elbow.|A muscle thickens as it shortens. The bulge shifts toward the shoulder when the elbow bends and the palm turns up.|Draw an arm holding a book and then lowering it.|Flexed belly looks shorter
Triceps tendon|M138 105Q113 205 137 277L153 256Q138 207 155 155|Flatten the back near the elbow. Let the bulk sit farther up.|The triceps straightens the elbow through a tendon. The flat strip above the point separates muscle from bone.|Sketch a straight pushing arm in profile.|Elbow end has a flat plane
Brachioradialis bridge|M182 208Q214 262 247 331L181 290|Bridge the outside of the upper arm into the thumb side of the forearm.|This muscle crosses the elbow. Its long diagonal stops the two arm tubes from looking hinged like a toy.|Draw a hammer grip with thumb upward.|Bridge crosses the elbow
Pronation twist|M151 291Q220 307 301 405 M184 268Q216 356 283 422|Cross two guide lines inside the forearm as the palm turns down.|The radius on the thumb side crosses over the ulna. Surface rhythms turn while the elbow can stay still.|Draw palm-up and palm-down forearms with a fixed elbow.|Thumb shifts sides`)
plate('Hip & thigh mechanics',['M115 86L273 95L301 212L247 501L148 501L97 202Z'],`
Hip socket to knee|M190 144L264 182L203 459|Start inside the pelvis. Jog outward toward the bony bump, then slant inward to the knee.|The top of the thigh bone bends into the socket. Its inward shaft angle brings the knee closer to the center of support.|Draw both thigh axes under a broad pelvis.|Knees sit closer than hip bumps
Gluteus medius|M124 101Q205 60 265 112L264 182Q185 194 124 101|On the left leg, start the fan along the curved rim of the pelvis. Narrow it to the outside hip bump. The round socket sits farther in.|The muscle pulls on the top of the thigh bone. When that foot stays planted, the pull keeps the other side of the pelvis from dropping as you walk.|Sketch a runner balancing mid-stride from the front.|Support side has a firm upper hip
Sartorius ribbon|M257 114Q147 262 150 465 M272 128Q172 280 165 477|Sweep a narrow ribbon from the outer front hip toward the inner knee.|This long diagonal crosses the thigh. It interrupts the vertical masses and clarifies which way a bent leg turns.|Trace the diagonal on a crossed-leg pose.|Ribbon ends on inner side
Inner quadriceps|M178 335Q141 410 168 459Q215 463 197 416Z|Place a teardrop on the inner side just above the kneecap.|The inner quad reaches low. Its asymmetry with the outer thigh makes knee direction easier to read.|Draw both knees side by side with mirrored inner bulges.|Low teardrops face each other`)
plate('Knee & lower leg',['M120 93L143 235Q86 319 164 519 M272 93L248 235Q305 319 227 519'],`
Kneecap planes|M149 170L236 163L229 214L194 242L161 219Z|Use a broad upper edge and a smaller bottom point. Tip the plane with the leg.|The kneecap slides over the thigh bone as the leg bends. Its facing direction is a quick check on a foreshortened knee.|Draw a seated knee from above and straight ahead.|Top plane changes visibility
Tibial crest|M193 242L184 274Q165 402 189 513|Travel from the bump below the kneecap down the hard front ridge.|The shin bone sits close to the skin. Keeping one edge straighter contrasts with the calf behind it.|Draw a shin under side light.|Ridge catches a narrow light
Calf heads|M146 247Q75 310 173 385 M246 245Q298 354 207 412|Stagger the low points of the two upper calf masses in a rear study.|The inner calf often extends lower. Two equal bulges give a shin a stiff, symmetrical outline.|Sketch the back of both calves. Switch the lower bulge between legs.|Inside bulges hang lower
Achilles tendon|M173 385L179 511 M207 412L206 511|Narrow the calf into a short cable that meets the heel.|A clear channel on either side of this tendon helps show a raised heel. The cable carries the calf’s pull to the foot.|Draw a dancer rising onto the toes from behind.|Cable meets heel bone`,false)
plate('Soft tissue & contact',torso,`
Belly under gravity|M98 319C85 502 271 534 302 322|Hang a soft arc from the sides of the waist. Offset the lowest point toward the lean.|The body contains soft masses that can move around a rigid skeleton. Their hang tells us about gravity.|Draw a rounded abdomen upright and leaning sideways.|Low point shifts with gravity
Compression folds|M112 327Q183 373 256 336 M116 351Q180 399 230 363|Nest short curved folds on the inside of a bend. Fade them toward the stretched side.|Skin gathers where the available distance shrinks. Equal folds on both sides hide which way the torso bends.|Draw a seated figure with a compressed waist.|Folds shorten toward the open side
Pressure against a seat|M98 346Q59 473 145 473H264Q332 470 293 346 M48 474H354|Flatten the underside where it meets the seat. Widen the form just above the contact.|Soft tissue spreads against a hard surface. A perfectly round contact can make a figure float.|Draw the same volume touching a stool and a cushion.|Stool produces a flatter contact
Stretch over bone|M117 430L145 398Q201 432 277 409 M117 430Q128 456 168 470|Use an angular turn at the hip point and a longer curve beside it.|A hard landmark surrounded by softer edges helps a viewer locate the skeleton in many body types.|Find one hard landmark on three different body builds.|Landmark survives each silhouette`,false)
plate('Age, build & proportion',[],`
Compact proportions|M200 144V334 M117 195H283 M136 322L264 339 M136 322L141 505 M264 339L259 505 M117 195L97 352 M283 195L303 352|Use a broad frame and a short distance between ribs and hips.|A recognizable silhouette depends on relationships. Changing width alone can look like a stretched image.|Build a short, broad adult mannequin. Keep the hands proportional.|Torso and limb lengths both change
Long limbs|M200 117V264 M133 150H267 M152 264H248 M152 264L144 552 M248 264L256 552 M133 150L102 322 M267 150L298 322|Raise the hip line while keeping the overall figure tall.|Leg length changes where a costume hem lands. Model sheets make these ratios explicit for other artists.|Design two adults of equal height with different leg lengths.|Hip heights differ
Child proportions|M159 125A41 47 0 1 1 241 125A41 47 0 1 1 159 125 M200 172V304 M145 200H255 M160 304H240 M160 304L152 452 M240 304L248 452|Give this clothed child mannequin a larger head relative to its height and shorter limbs.|Body ratios change during growth. Scaling an adult down preserves adult proportions and misses the age cue.|Draw a child in a coat beside an adult. Compare head counts.|Child has fewer head units
Older adult posture|M238 148Q124 174 177 309L196 345 M196 345L225 424L202 529 M181 196L239 362|Try a forward head and rounded upper back in this example. Keep the feet under the mass.|Posture can tell a personal story. Older adults vary widely, so build from a real subject and check their stance.|Study two older adults with different postures. Draw both silhouettes.|Differences come from observation`,false)
plate('Skull landmarks',[head,jaw],`
Brow shelf|M83 236L146 211L201 231L249 213L317 236|Break the forehead into a shelf above each eye socket.|The shelf shades the eyes under overhead light. Its angle also controls how heavy a brow looks.|Draw two brows with different depths under the same lamp.|Deeper brow casts a wider shadow
Eye sockets|M99 259Q146 227 182 262L163 310L114 302Z M218 262Q254 227 301 259L286 302L237 310Z|Carve angled openings under the shelf. Leave space for the bridge.|An eyeball sits inside a larger hollow. Showing that hollow keeps eyes from sitting on the skin like buttons.|Sketch a skull and lay lids inside the openings.|Lids fit inside the sockets
Cheekbone arches|M94 270L126 320L167 324 M306 270L274 320L233 324|Carry the outer socket down into a ledge across the cheek.|Light often catches this ledge above a darker hollow. It can define a face with very little ink.|Design high and low cheekbones on the same jaw.|Cheek plane changes height
Jaw hinge|M96 293L118 369L178 431 M304 293L282 369L222 431|Locate the hinge near the ear. Drop to the corner before turning toward the chin.|The lower jaw moves as a unit. If the chin drops during speech the lower teeth travel with it.|Draw a side view speaking and resting.|Jaw rotates near the ear`)
plate('Head angles & camera',[head],`
Looking up|M73 244Q200 143 327 244 M94 307L201 373L306 307 M94 307Q200 446 306 307|Bow the eye line upward and show the plane underneath the jaw.|The underside becomes visible as the chin rises. Moving the pupils alone changes gaze without turning the skull.|Draw someone watching a kite.|Under-chin plane shows
Looking down|M74 242Q200 357 326 242 M89 295L200 410L311 295|Drop the center of the eye band. Leave more room above it for the crown.|The forehead and crown face the viewer while the nose overlaps the mouth.|Draw a reader with the nose hiding part of the lip.|Crown gains space
Head roll|M99 145L304 323 M270 117L130 347 M111 324L206 401L315 301|Tilt the eye band and the center line together like a cross on a ball.|A head roll rotates the nose, lips and ears together. Keeping the mouth level breaks the tilt.|Draw a tilted portrait with parallel eye and mouth guides.|Features share the roll
Rear three-quarter view|M116 124Q10 239 142 340 M96 285Q49 248 67 315L104 344 M145 351L175 457 M288 323L267 442|Push the front edge to one side and place the near ear at the turn.|From behind, the skull takes up most of the silhouette. A sliver of cheek can tell the direction of attention.|Draw a character glancing away over a shoulder.|Most of the face is hidden`,false)
plate('Ear anatomy',[],`
Helix and lobe|M123 329C42 118 225 62 289 159C353 253 257 319 236 413Q174 502 130 398|Sweep around the outer rim, then soften into the lobe.|The upper rim is cartilage and the lobe is soft. Their change in firmness explains the different turns.|Draw one attached and one hanging lobe.|Lobe has a softer turn
Folded rim|M137 245C115 111 301 117 276 236Q269 265 248 284|Curl an inner edge along the upper rim. Vary the gap as it rolls away.|The helix folds over itself. An even stripe makes the ear look like a cutout.|Rotate the ear until the rim hides part of the inside.|Rim width changes
Antihelix fork|M218 386Q255 291 196 239L158 192 M196 239L235 181|Build a Y-shaped ridge inside the rim. Keep its lower stem round.|This fork divides the upper hollow. A manga artist can keep just the Y and rim in a small panel.|Reduce an ear to three marks at thumbnail size.|Y sits inside the outer rim
Concha and tragus|M177 251Q237 267 203 333L160 357 M122 309Q173 287 151 337L128 349|Scoop a bowl in front of the ridge. Place the small flap at its entrance.|The flap overlaps the opening, giving a strong dark accent without outlining every fold.|Shade the bowl and leave the flap light.|Flap interrupts the bowl`)
plate('Eyeball & eyelid mechanics',[oval(200,286,128,128)],`
Upper lid arcs|M62 307Q161 171 338 282|Put the highest point off center. Wrap both ends around the ball.|The upper lid does most of the travel in a blink. Its changing arc controls how open the eye reads.|Draw the upper lid at three stages of a blink.|Arc descends toward lower lid
Lower lid thickness|M62 307Q210 392 338 282 M84 325Q211 408 322 308|Give the lower lid a narrow upward-facing shelf.|That shelf can catch light even when the skin below is dark. A thin gap is enough to show thickness.|Draw a close-up under a window light.|A light rim separates lid and eye
Iris overlap|M148 240Q125 346 203 347Q271 341 253 246 M176 282A26 26 0 1 1 228 282A26 26 0 1 1 176 282|Cut the iris off at the upper lid and center the pupil inside it.|A sliver of white above the iris can signal alarm. A resting lid often covers the upper edge.|Compare calm and startled eyes with identical irises.|Visible white changes
Tear duct & lashes|M63 307Q66 278 89 281 M274 253L301 224 M295 263L326 239 M312 272L345 252|Turn a small corner at the nose. Cluster lashes toward the opposite end.|Lashes grow from the lid edge and fan with the surface. Equal vertical marks flatten the ball.|Ink one eye with three lash groups.|Lashes rotate along the lid`)
plate('Gaze & eye design',['M42 297Q123 225 174 293Q116 339 42 297 M226 293Q277 225 358 297Q284 339 226 293'],`
Sideways gaze|M116 263Q98 318 143 312Q169 310 160 278 M295 265Q273 312 317 313Q350 305 341 285|Shift both irises toward the same side. Compare the remaining white wedges.|Readers follow a character’s gaze to the next panel. Mismatched wedges can send the eyes in different directions.|Aim both eyes at an object off the page.|Both eyes share a target
Near focus|M125 265Q110 315 153 307L170 296 M230 296L247 307Q290 315 275 265|Bring the pupils slightly inward toward a nearby object.|The eyes converge as a target approaches. Too much inward movement implies an object almost on the nose.|Draw a distant look and then a phone held close.|Near gaze turns inward
Lid crease variation|M45 275Q116 207 171 275 M227 274Q280 213 352 274|Offset a fold above each lid. Try reducing or hiding part of the fold.|The skin above a lid can cover its crease. Observing the actual overlap preserves likeness across varied eye shapes.|Draw three different lid folds from portraits.|Each crease follows its own lid
Catchlight placement|M95 286A10 10 0 1 1 115 286A10 10 0 1 1 95 286 M271 286A10 10 0 1 1 291 286A10 10 0 1 1 271 286|Reserve small white shapes on the same side of both eyes.|A window reflects off the curved front of the eye. Matching reflections place both eyes in the same room.|Shade the irises around a square window reflection.|Catchlights share a light direction`,false)
plate('Nose construction',[],`
Bridge wedge|M166 110L143 321L197 360L248 321L225 110|Build a long wedge. Widen it as it approaches the tip.|The bridge has a front plane and two sides. One shaded side can replace a heavy outline.|Turn a nose away from a lamp.|One side plane faces away
Tip cartilage|M143 321Q198 271 248 321Q224 384 197 360Q165 373 143 321|Round the tip across the end of the wedge. Try a small central notch.|Paired cartilage can produce a subtle split. The size and turn of the tip affect likeness at small scale.|Compare a round tip with a sharper divided tip.|Tip projects beyond the bridge
Nostril wings|M143 307Q60 316 110 389L163 380 M248 307Q331 316 281 389L228 380|Attach the wings on either side, farther back than the tip.|When the nose turns, the nearer wing can cover the far opening. This overlap tells you which way the face points.|Draw a three-quarter nose with one shorter wing.|Far wing compresses
Septum & openings|M108 379Q144 346 177 392L196 404L216 392Q250 346 283 379|Nest two curved openings around the small central divider. Keep their rims visible.|We see more underside from below. Dark holes placed on the front plane make the nose look tilted up by accident.|Draw the same nose from above and below.|Lower view shows more opening`)
plate('Lips, jaw & speech',[],`
Lip seam|M49 302Q111 310 153 289Q200 317 247 289Q289 310 351 302|Wrap a broken wave across the round dental arch. Darken the corners.|The seam marks a contact shadow between lips. It often describes the mouth more clearly than the outer edges.|Draw three neutral mouths using only seams.|Corners turn around the muzzle
Cupid’s bow|M49 302L159 240Q200 266 241 240L351 302 M159 240L173 175 M241 240L227 175|Connect the two peaks to the shallow groove under the nose.|The groove ties mouth to nose. Following it helps keep the upper lip centered in a turned face.|Turn the bow toward the right. Compress the far peak.|Bow follows nose direction
Lower lip & chin|M70 304Q197 433 330 304 M135 386Q200 408 265 386|Swell the lower lip near the center and leave space before a short shadow.|The lower lip often faces upward and catches light. A shadow beneath explains its projection without a hard border.|Shade the lower lip using only its shadow.|Light separates lip from chin
Teeth as a block|M77 310Q200 350 323 310 M129 322L133 311 M265 322L261 311|Group the upper teeth into a curved band. Separate only a few edges.|Tiny gaps in a bright row carry more weight than you expect. Heavy lines between all teeth can turn a smile into a grimace.|Draw an open laugh and a quiet grin.|Teeth read as one curved mass`)
const mask=[head,jaw,'M103 277Q144 251 179 275 M221 275Q256 251 297 277 M199 289L188 340L211 341']
plate('Expression mechanics',mask,`
Joy & cheek lift|M104 293Q142 264 178 291 M222 291Q258 264 296 293 M125 366Q200 446 275 366|Lift the mouth corners and push each lower lid upward with the cheek.|A smile changes several regions at once. Eyes alone can carry joy even behind a mask.|Draw the same laugh with the mouth covered.|Cheeks squeeze lower lids
Sadness & inner brows|M99 251Q152 251 181 217 M219 217Q248 251 301 251 M146 411Q200 367 254 411|Raise the inner brows and let the ends of the mouth drop.|The central lift makes the forehead look pulled upward. It can carry grief without tears.|Draw quiet disappointment without a frown line.|Inner brows rise together
Anger & lid tension|M91 210L183 258 M217 258L309 210 M110 294L179 285 M221 285L290 294 M140 389L259 387|Pull the brows down and inward. Tighten the lower lids and flatten the mouth.|Narrowing the opening concentrates attention. A small lid change can shift a shout into a controlled glare.|Draw anger at two intensities.|Both versions retain the inward pull
Surprise & release|M98 219Q140 164 181 214 M219 214Q260 164 302 219 M105 277Q143 335 179 275 M221 275Q257 335 295 277 M174 397A26 35 0 1 1 226 397A26 35 0 1 1 174 397|Raise the brows and let the jaw fall. Keep the mouth rounded.|Relaxed surprise leaves room around the eyes. Tension at the mouth would shift the reading toward fear.|Draw a sudden realization in two panels.|Jaw opens after the brows lift`,false)
plate('Subtle acting',mask,`
Fear & stretch|M91 232L152 205L183 211 M217 211L248 205L309 232 M124 403Q188 352 276 403L251 416L146 415Z|Lift and gather the brows. Stretch the mouth sideways.|The sideways pull adds tension to the open mouth of surprise. This contrast helps readers identify danger.|Draw a reaction changing from surprise to fear.|Mouth widens under tension
Disgust & nose wrinkle|M155 307Q200 279 245 307 M155 322Q200 304 245 322 M126 400Q148 340 193 379L271 393|Raise one side of the upper lip. Crowd the skin along the nose.|A lifted lip shortens the gap to the nose. The compressed skin explains where the little wrinkles belong.|Draw a character smelling burnt food.|Creases cluster above the lift
Skepticism & asymmetry|M97 203Q130 170 180 230 M216 244L302 239 M134 392L230 394L271 373|Raise one brow and one corner of the mouth. Keep the center line steady.|Asymmetry can suggest two competing reactions. Tilting the whole head would change the pose instead.|Draw a doubtful listener trying to stay polite.|Levels differ across the face
Held-back tears|M95 252L180 223 M220 223L305 252 M111 293Q141 280 170 291 M230 291Q259 280 289 293 M143 391Q198 380 257 391 M176 408Q200 395 224 408|Pair worried brows with pressed lips. Push the chin up slightly.|Conflicting signals suggest a character trying to hide an emotion. Readers can infer the effort before a tear falls.|Show the moment before crying with no tear symbols.|Brows and mouth send different signals`,false)
plate('Likeness & aging',mask,`
Temple and jaw widths|M99 153L76 276L107 383L182 444 M301 153L324 276L293 383L218 444|Compare the widest skull point with the jaw corners. Record their ratio.|A silhouette often survives simplification better than eyelash detail. This is valuable for a recurring cast.|Draw two people with the features covered.|Outlines remain distinguishable
Unequal features|M105 241L176 233 M220 229L297 214 M152 389Q207 401 263 380|Record small differences in brow height and mouth angle from a level photograph.|Perfect mirroring removes personal cues. Check the head roll first so you can separate tilt from asymmetry.|Draw a portrait and compare it with a flipped view.|Differences follow the subject
Smile folds|M168 328Q116 352 124 402 M232 328Q284 352 276 402|Sweep from beside the nose around the mouth corners. Soften one side.|The cheek can overlap the mouth region when it lifts. A fold becomes stronger in motion and can occur at many ages.|Compare a smile with a resting face.|Fold depth changes with the cheek
Aging around the eyes|M108 283Q140 328 179 294 M221 294Q260 328 292 283 M105 278L79 266 M103 285L80 294 M297 280L319 269 M297 287L317 298|Group short creases at the outer corners. Follow the lower socket with a longer curve.|Repeated folding and shifts in soft volume create different scales of marks. A face covered in equal lines loses its planes.|Study an older adult. Choose three important creases.|Creases follow real changes in form`,false)
plate('Hair from the scalp',[head,jaw],`
Hairline landmarks|M80 261L113 182L154 154L198 169L246 151L289 181L318 261|Mark both temples and a central dip. Vary the depth of each corner.|The hairline frames the forehead. Moving it changes the apparent length of the face even if the skull stays fixed.|Put three hairlines on one skull shape.|Temple positions vary
Crown volume|M50 307Q26 55 205 58Q379 62 349 305|Leave air above the skull. Increase the gap where roots lift.|Hair has thickness. Copying the skull contour exactly makes a full hairstyle look painted on.|Draw cropped hair beside a high-volume cut.|Scalp fits inside both styles
Part and whorl|M153 151Q180 102 218 76Q251 70 238 93Q229 107 214 90|Find the swirl where growth changes direction. Carry a part toward the forehead.|The part divides the flow into families. A consistent origin keeps later strands from fighting each other.|Shift the part to the opposite temple.|Flow changes sides at the part
Grouped bangs|M204 84Q128 111 103 259L158 191L179 232Q232 151 204 84|Start wide at the root. Split near the tips and let one lock overlap the brow.|Large groups hold together at panel size. A few uneven tips communicate texture without a wall of lines.|Design bangs with three different tip lengths.|Locks share a root direction`)
plate('Straight, wavy & curly hair',[],`
Straight lock|M133 85Q104 280 169 516Q164 319 232 90 M174 109Q140 270 165 379|Draw a long taper with a slight bend. Stop the inner line early.|Even straight hair changes direction over the shoulder. A broken inner edge keeps the lock light.|Drape straight hair over a bent shoulder.|Bend sits at contact
S-wave rhythm|M135 76C354 220 14 286 221 510C111 276 405 215 220 77|Repeat one long S along both edges. Change the width at each turn.|A wave grows thin where its surface turns away. Equal spacing makes it look like a flat pipe.|Draw loose waves with a shorter second bend.|Width changes through turns
Spiral curl|M121 99C367 100 306 243 138 225C28 211 182 99 262 223C346 351 56 371 134 286C193 222 337 373 178 493|Turn a ribbon back over itself. Break the hidden line in your own ink version.|Overlaps give a curl a front and a back. A continuous zigzag misses its depth.|Ink a hanging curl with three clear crossings.|Back edges stop at front edges
Tight coils|M132 111C262 58 287 162 192 160C102 156 121 99 198 157C289 224 190 279 155 220C127 171 230 193 228 264C226 338 115 302 158 267C206 228 253 369 182 407|Pack turns close together and let the group narrow toward its end.|A tightly curved strand occupies less hanging length. The outer shape carries most of the texture from a distance.|Draw a coil stretched and released.|Released version shortens`,false)
plate('Textured styles & braids',[head,jaw],`
Coiled silhouette|M72 327Q14 323 35 255Q4 195 47 161Q37 84 112 77Q146 17 207 49Q283 14 310 96Q381 106 362 187Q404 271 321 328|Join uneven clusters into a single surrounding shape. Vary the size of the bumps.|Dense coils create a shared volume. Drawing every strand first makes the silhouette hard to control.|Design a rounded style with larger clusters on top.|Mass reads when reduced
Twists|M145 127Q238 167 159 230Q98 281 155 333Q218 388 140 469 M183 112Q87 166 166 237Q220 283 161 328Q78 386 140 469|Alternate two ropes. Hide the back edge wherever one crosses the other.|A twist repeats an over-under rhythm. Spacing shows how tightly the strands are wound.|Draw a twist that loosens near its tip.|Crossings spread toward the end
Three-strand braid|M150 109Q250 119 263 199L196 242L134 179Z M134 179Q86 234 201 309L256 253L196 242 M201 309L148 269Q121 339 205 380L242 328L203 307 M205 380L168 359L193 472L219 367|Alternate broad lobes from left and right. Each new lobe tucks into the previous one.|A braid weaves toward a center seam. Alternating overlaps make that seam legible in black ink.|Bend a braid over the far shoulder.|Center seam follows the bend
Tied puff|M98 176Q141 124 277 108 M115 133Q187 81 282 101 M274 94Q258 48 316 51Q364 22 368 76Q406 132 342 146Q285 156 274 94|Converge strands at the tie, then fan the free mass into a soft shape.|Tension straightens the section before a tie. Beyond it the natural texture expands again.|Draw a high and a low puff.|Taut section narrows at the tie`,false)
plate('Hair acting & facial hair',[head,jaw],`
Ponytail lag|M289 138C377 65 378 273 299 411Q338 256 289 138|Anchor the tie to the skull and let the tail trail the turn.|The root moves with the head while the end takes time to catch up. This delay reveals direction in a still frame.|Draw the start and stop of a head turn.|Tip trails then passes the tie
Windblown locks|M100 248Q63 155 21 121Q127 134 174 222 M219 148Q115 34 31 84|Push free ends in one wind direction. Keep a few sheltered locks near the face.|Long loose strands respond more than short anchored ones. The contrast gives the wind a believable force.|Draw a gust from the other side.|Roots stay fixed
Mustache flow|M197 344Q165 330 111 380Q168 385 197 355 M203 344Q235 330 289 380Q232 385 203 355|Fan from beneath the nose toward the mouth corners. Split at the groove.|Hair follows the curved upper lip. A visible change of direction keeps a dark mass attached to the face.|Sketch a trimmed and a long mustache.|Both turn around the lip
Beard planes|M83 279L151 366L198 391L266 360L317 279L302 413L214 513L111 447Z|Establish the jaw under the beard. Extend the chin mass and turn the side planes.|A beard changes the silhouette while the mouth still sits on the dental arch. Losing that anchor can stretch the lower face.|Draw a bearded character talking in profile.|Mouth stays above the beard mass`,false)
plate('Palm anatomy',[palm],`
Thumb cushion|M227 211Q159 284 193 387Q266 370 276 324|Wrap a rounded pad from thumb base to wrist.|This cushion bulges when the thumb moves across the palm. It closes part of the hollow during a grip.|Compare the thumb touching index and little finger.|Pad changes width
Little-finger pad|M94 229Q168 295 144 379L121 379|Curve a smaller cushion along the outside edge.|The two pads can approach each other as you cup the hand. That hollow lets a palm hold water.|Draw a hand cupping a ball.|Outer edge curls inward
Palmar creases|M103 257Q168 243 228 276 M122 312Q158 322 213 286|Use broken arcs near the bending regions of the palm.|Creases form where skin folds. Deepening the compressed part explains the grip with fewer marks.|Close the hand halfway and record two creases.|Darkest marks sit in folds
Wrist transition|M120 380L132 505 M231 396L218 502 M127 406Q183 427 228 413|Carry the heel of the hand into the forearm. Tilt the wrist crease.|The wrist has depth and narrows before the palm spreads. A thin connector makes the hand feel detachable.|Draw a wrist flexed toward the palm.|Inside edge shortens`)
plate('Finger close-ups',[],`
Phalanx lengths|M144 496L129 338L147 211Q150 88 199 93Q254 93 251 211L264 338L253 496 M147 211L251 211 M129 338L264 338|Build three sections from tip to base. Increase the length toward the palm in this example.|Bends happen at joints. Marking the lengths first prevents a curled finger from growing an extra segment.|Bend this finger around a pencil.|Three sections remain
Nail plate|M159 185Q145 103 199 112Q248 105 237 184Q200 200 159 185Z|Curve both ends around the fingertip and leave side margins.|The nail is a small rigid plane. Its visible width reveals the rotation of a finger.|Rotate a fingertip through three views.|Nail gets narrower in profile
Knuckle folds|M151 215Q191 231 242 214 M153 229Q196 244 229 232 M145 332Q196 349 250 332 M157 351L231 355|Cluster broken lines at the joint and leave long areas quiet.|Extra skin allows the joint to bend. Too many bands across the shafts make a finger look segmented like a worm.|Draw a bent finger with one smooth stretched side.|Wrinkles stay near joints
Dorsal tendons|M173 359L166 493 M209 355L225 493|Extend a pair of faint edges down the back of the finger.|A raised tendon catches light along one side. Two equally black edges turn a subtle ridge into a cord.|Study the back of an extended hand under side light.|One tendon edge fades`)
plate('Hands doing work',[],`
Precision pinch|M85 424Q37 147 238 157Q288 174 238 205Q127 215 140 311 M238 205Q299 185 322 240L254 391|Bring two fingertip pads together. Leave a small window between thumb and index.|A pinch reads through the negative space. Closing the gap turns the pose into a fist.|Draw someone picking up a grain of rice.|Contact is limited to the tips
Power grip|M151 84L133 511 M248 84L230 511 M89 181Q258 124 261 210L110 246 M110 246Q268 193 258 277L116 316 M116 316Q237 268 252 346L121 387|Stagger finger bands across a handle. Break the hidden handle edges in your final drawing.|A grip wraps around a cylinder. Varying finger angles shows the handle pressing into the palm.|Draw a hammer grip with the thumb locking over the fingers.|Handle disappears behind fingers
Closed fist|M85 194L156 157L225 165L288 188L331 229L305 357L127 384Z M116 332L177 249L267 253L244 311L184 335|Step the knuckles across a wedge. Lay the thumb over the folded fingers.|The fist is wider near the knuckles than at the wrist. A stepped silhouette shows which knuckle leads.|Draw a fist pointing toward the lens.|Thumb sits outside curled fingers
Splayed hand|M92 325L36 186L111 254L84 110L156 213L181 67L215 217L279 105L260 280L355 202L288 357L226 427L124 406Z|Fan fingers from the palm. Vary the depths of the spaces between them.|The bases share a curved arc and the thumb branches lower. Equal spokes lose the palm structure.|Draw a hand bracing against glass.|Thumb branches below fingers`,false)
plate('Ankle, toes & shoes',[],`
Ankle landmarks|M136 90L117 251L146 286L176 245 M247 90L273 284L246 323L218 272|Set the inner ankle higher and the outer one lower in this front view.|The ankle bones end at different levels. This small slant reveals which foot you are drawing.|Draw both ankles from the front.|Higher bumps face inward
Toe arc|M103 267Q52 386 96 462Q119 500 151 466L192 460L233 439L268 414L290 377L253 288 M151 466L146 388 M192 460L186 383 M233 439L223 373 M268 414L251 359|Group the toes behind a sloped arc. Give the big toe more width.|Toe lengths vary. Checking the leading tip keeps the foot recognizable in a sandal.|Draw one foot with a longer second toe.|Arc changes at the longest toe
Heel strike|M72 308Q61 445 143 413L343 304L304 258L181 281 M39 419H365|Tilt a shoe up around a small patch under the heel.|In early walking contact the forefoot can still be above the floor. The gap tells us which direction the step travels.|Draw three positions as a foot rolls flat.|Heel stays in place through contact
Toe-off & shoe flex|M86 241L131 191L273 395L342 416L329 440L247 439Z M239 384L267 428 M54 441H366|Lift the heel. Turn the sole at the ball and keep the toe box down.|A flexible shoe bends near the toe joints. Folding it at the arch would imply a different construction.|Draw a sneaker pushing off beside a rigid boot.|Sole stiffness changes the bend`,false)
plate('Walking & running keys',['M30 525H370'],`
Contact pose|M206 129L180 299L303 525L351 509 M180 299L74 499L111 525|Split the legs at the instant the heel touches. Leave the trailing heel high.|Animation teams use contacts to establish stride length. A consistent floor prevents the feet from sliding.|Draw two opposite contacts on one ground line.|Same stride length on both sides
Down position|M233 154L207 327L308 396L303 525L350 525 M207 327L137 439L111 525|Lower the hips and bend the planted knee. Bring the sole down as the free knee follows.|The body absorbs the landing. Without a dip the character can look as if they glide on rails.|Draw a heavy step with a deeper dip.|Hip drops as weight arrives
Passing position|M314 115L305 291L303 525L350 525 M305 291L357 395L249 458L282 485|Stack the hip above the planted foot. Swing the other knee past it.|The planted foot stays fixed as the body passes. This is the moving version of the supporting leg study.|Draw the passing moment from the front.|Free foot clears the floor
Running flight|M281 120L176 292L309 278L336 446 M176 292L114 438L47 343|Lean the trunk and lift both feet off the ground. Fold the trailing leg.|A running stride can include flight. Empty space below both feet immediately changes the perceived pace.|Draw a jog and a sprint. Increase the lean and knee drive.|Both feet clear the ground in flight`,false)
plate('Jump timing',['M45 519H355'],`
Anticipation|M243 234L127 354L253 400L183 519L245 519 M213 263L68 320|Compress the legs and sweep the arms behind the torso.|The dip gives the body room to push. In a comic the reader can predict the jump before it happens.|Draw the moment before a long jump.|Arms prepare the forward swing
Takeoff|M277 95L203 267L144 399L93 488L139 518 M255 146L346 49|Unfold hip, knee and ankle into one long diagonal. Lead with the arms.|The push travels through the toes. A bent support chain here can read as a later airborne pose.|Draw a leap upward and another forward.|Last contact is at the toes
Apex|M199 96L187 225L274 260L158 346 M187 225L112 295L81 235 M187 134L324 181|Gather the legs under the torso at the top of the arc.|Vertical speed is smallest near the top. A clear shape here gives the audience a moment to read the pose.|Draw three small positions close together near the peak.|Path changes direction smoothly
Landing|M279 215L141 360L284 407L225 518L301 518 M236 260L361 316|Bend the joints again. Reach forward to counter the hips moving back.|The upper body can keep moving after the feet hit. This delay explains the forward pitch.|Draw a soft landing and a stiff one.|Soft landing has more joint bend`,false)
plate('Force & counterforce',[],`
Push against a wall|M337 75V533 M256 165L157 310L49 520 M218 216L337 190 M157 310L269 381L248 520|Connect the palms to the rear heel through a leaning torso.|The wall pushes back on the hands. A braced rear foot makes that resistance believable.|Show someone pushing a stuck door.|Rear leg aligns with the push
Pull a rope|M97 159L161 319L276 517 M120 214L236 255L379 226 M161 319L252 357L321 510|Lean away from the handhold and plant both feet ahead of the hips.|A taut rope transmits a pull along its length. A sag beside a straining hand weakens the story.|Draw a tug of war with two opposed leans.|Rope stays straight between hands
Carry a load|M149 104L205 291L191 514 M168 153L291 300L295 397 M247 396H361V510H247Z|Hang the bag below the carrying hand. Shift the torso toward the other side.|The load shifts the combined center of mass. The body adjusts to keep that mass over its support.|Draw the same person with a full and empty case.|Full case changes the lean
Punch rotation|M113 158L264 207L367 185 M121 332L239 291 M189 184L175 314L68 505 M175 314L316 484|Turn the shoulder line farther than the hips and extend the striking arm.|Rotation travels up the body. Opposing shoulder and hip angles create a stronger strike than moving the fist alone.|Thumbnail a windup and the instant of contact.|Shoulder leads the striking side`,false)
plate('Motion through time',[],`
Arc of a swing|M45 328Q193 21 359 288 M85 271L193 346L313 225|Plan a curved path between two hand positions. Keep the elbow as a pivot.|A rotating limb travels in an arc. A straight shortcut can shrink the arm halfway through a swing.|Draw three hand positions around one fixed elbow.|Distances to elbow match
Spacing & acceleration|M54 300H344 M60 276V324 M74 276V324 M105 276V324 M164 276V324 M251 276V324 M344 276V324|Mark equal moments along a path. Gradually increase the distance between marks.|More distance in the same time means greater speed. Spacing lets you plan a fast gesture without adding extra outlines.|Plot a fist slowing before it stops.|Gaps shrink toward the stop
Follow-through|M202 120V395 M202 156Q282 165 327 340 M202 156Q121 159 92 265|Keep a central anchor still and swing the loose end past it.|A scarf keeps traveling when its wearer stops. The overshoot tells us which way the wearer came from.|Draw a braking runner with a loose scarf.|Tip passes the stopped body
Settle and recoil|M36 389Q98 43 164 302Q219 469 266 309Q306 236 355 308|Trace a large overshoot followed by smaller swings around a resting height.|Energy fades as the motion settles. Equal rebounds imply a repeating motor rather than a soft object.|Plot the tip of a ponytail after a jump.|Each rebound gets smaller`,false)
const ball=[oval(199,281,137,137)]
plate('Value control',[],`
Light and dark families|M70 169H330V431H70Z M200 169V431|Split a rectangle into two groups. In your own study fill one side with the dark brush swatch.|A clear light side and shadow side keep forms legible when a manga page is printed small.|Use brush settings to make two flat values, then put a face in each half.|The two groups remain distinct
Five-step scale|M50 215H350V365H50Z M110 215V365 M170 215V365 M230 215V365 M290 215V365|Divide a strip into five steps. Leave the first white, then use progressively darker grays.|Value means how light or dark a mark looks. A scale gives you a way to compare skin, hair and cast shadows.|Fill a five-step strip using the gray swatches at full flow.|Each step gets darker
Hatch density|M77 206L58 370 M121 206L102 370 M158 206L139 370 M188 206L169 370 M212 206L193 370 M230 206L211 370 M244 206L225 370 M255 206L236 370|Move parallel strokes closer together without changing their weight.|From a distance the eye averages ink with paper. Decreasing the white gaps produces a darker tone.|Shade a sleeve using only parallel strokes.|Gaps tighten toward shadow
Crosshatch layers|M89 192L296 410 M85 247L242 413 M144 185L309 355 M103 365L254 215 M141 393L294 240 M81 321L216 186|Lay a second family of strokes across part of the first. Follow a different plane.|A second direction closes more white spaces. Limiting the overlap prevents muddy middle tones.|Build three values with zero, one and two hatch layers.|Second layer stays in shadow`,false)
plate('Light on a sphere',ball,`
Terminator|M296 184Q275 355 102 378|Wrap the border between direct light and shadow across the ball. Imagine the lamp above left.|Surface direction decides where direct light stops. That border reveals the sphere even without an outline.|Shade the lower right area and rotate the lamp to the other side.|Shadow moves opposite the lamp
Core shadow|M306 196Q306 388 114 388|Lay a darker band just inside the shadow edge. Soften it on a round surface.|With light bouncing from the floor, the part near the turn can stay darker than the outer rim.|Add a core band to a shaded cheek.|Dark band follows the turn
Reflected light|M163 402Q310 366 323 245|Leave a dim strip inside the shadow near the floor-facing edge.|Light can bounce from nearby surfaces. If the strip is too bright it reads as a second direct lamp.|Compare the same ball over a white desk and a dark desk.|Bounce stays in the shadow family
Specular highlight|M128 223A18 14 0 1 1 164 223A18 14 0 1 1 128 223|Reserve a small bright patch toward the light. Try erasing it from a gray fill.|A shiny reflection depends on viewing angle. It can move while the border of the main shadow stays put.|Render the same ball as chalk and polished metal.|Metal has a sharper bright patch`)
plate('Cast shadows & edges',[oval(147,259,95,106),'M35 366H367'],`
Light projection|M40 73L335 402 M40 73L69 379|Send guide rays from a small light past both sides of a form toward the ground.|Light travels in straight lines in this study. The blocked area sets the reach of the cast shadow.|Move the lamp lower and extend the shadow.|Lower light produces a longer shadow
Contact dark|M109 366Q141 375 203 366 M127 370H177|Place a short dark accent right at contact.|Little surrounding light reaches the narrow gap at contact. This accent seats an object on the floor.|Plant a shoe with a contact shadow under heel and ball.|Dark accents touch the sole
Penumbra|M149 368Q346 349 351 412Q328 448 148 376 M223 379Q336 383 335 414|Widen the soft border as it gets farther from the caster.|A broad lamp becomes partly visible around an edge. Greater separation usually makes that transition wider.|Cast a hand shadow onto a wall, close and then far away.|Farther hand has softer edges
Lost edges|M54 274Q67 346 116 358 M207 341Q247 285 239 236|Keep two selected boundaries. Let an edge disappear where adjacent dark values match.|A contour can be implied by its ends. Losing part of a shadow-side edge helps direct attention to a lit face.|Merge a dark coat with the background and preserve the collar.|Silhouette remains readable`,false)
plate('Lighting a portrait',mask,`
Brow cast shadow|M95 232Q137 208 184 244L169 269L106 267Z M216 244Q258 208 305 232L294 267L231 269Z|Join each brow shelf to the upper lid with a narrow shadow shape.|A high lamp lets the brow block light from the socket. This is why overhead light can hide a character’s gaze.|Light a face from above and fill both socket wedges.|Shadows sit beneath the shelf
Nose cast shadow|M205 291L267 356L205 344Z|Project a wedge from the nose toward the cheek away from the lamp.|The farther the tip stands from the cheek, the farther its shadow can reach. That distance communicates nose length.|Compare a short and long nose in the same light.|Longer projection lengthens the shadow
Cheek triangle|M227 291L292 277L269 343Z|Reserve a light triangle beneath the far eye where the nose shadow meets the cheek shadow.|A small lit patch can explain a broad turn in the face. Portrait photographers use this pattern for dramatic side lighting.|Darken the far cheek around a small light triangle.|Triangle stays connected to the eye plane
Underlighting|M138 314L197 260L257 315L208 300Z M144 398Q200 354 256 398|Reverse the usual shadow direction. Keep the underside of the nose and chin light.|A low lamp throws shadows upward. Familiar features look strange when their normal lighting cues reverse.|Draw a face lit by a phone from below.|Shadows climb above projecting forms`,false)
plate('Materials in grayscale',[],`
Matte skin|M82 372Q193 127 315 252 M98 393Q204 161 325 279 M121 403Q224 213 330 318|Build a broad transition in several soft bands. Reduce flow to blend neighboring strokes.|A rounded matte surface changes brightness gradually. Hard edges everywhere can turn a soft cheek into carved stone.|Shade a cheek with a soft turn and a sharper nose shadow.|Two edge qualities appear
Glossy hair band|M66 196Q189 242 342 190 M67 246L111 262L143 237L172 274L241 266L271 244L287 264L340 236|Cut an uneven band of light across the flow of dark hair.|A group of strands can reflect light together. The band follows the head volume while small breaks describe locks.|Ink black hair around a broken white ribbon.|Ribbon crosses several locks
Metal highlights|M116 116L94 459L149 459L165 116Z M192 116L184 459L282 459L277 116Z M298 116L311 459|Separate dark reflections with narrow white strips. Keep some boundaries crisp.|Shiny metal mirrors bright and dark surroundings close together. Sharp jumps in value sell the material.|Turn a gray cylinder into a polished arm guard.|White borders a very dark band
Sheer layers|M78 146H234V380H78Z M162 236H318V470H162Z|Overlap two fabric panels. Fill each once at low flow.|Light passes through fewer layers at the outside. A darker overlap tells us that both layers are thin.|Draw a translucent sleeve crossing itself.|Overlap is darker than either panel`,false)
plate('Manga simplification',mask,`
Graphic eye design|M92 264Q139 198 187 255L169 248Q130 227 92 264 M213 255Q261 198 308 264L278 241Q249 229 213 255|Thicken the upper contour and leave breaks in the lower lid.|A dark top edge survives reduction. A lighter lower edge leaves room for expression and catchlights.|Design three eye styles for the same gaze.|Gaze survives exaggeration
Nose shorthand|M201 304L214 329L197 334 M182 340L190 341|Keep the turn of the tip and one short nostril accent.|A small angled mark can indicate the shadow plane. Its direction must still agree with the turn of the head.|Reduce a realistic nose to two marks in three views.|Marks point with the tip
Mouth economy|M147 386Q172 379 196 385 M210 385Q244 383 255 371 M187 402L213 403|Break the seam near the middle. Keep one expressive corner.|The reader connects the broken line. A single raised corner can carry more expression than a fully outlined lip.|Ink three moods using a maximum of three strokes each.|Moods read without brows
Chibi proportions|M158 443L144 497L253 497L242 443 M166 498L158 554L187 554L199 502 M213 502L226 554L255 554L242 498|Compress the body beneath an oversized head. Keep a clear direction for the feet.|Extreme ratios let facial acting dominate a tiny reaction panel. The pose still needs a base of support.|Design a miniature version of a character with two costume cues.|Identity survives the scale change`,false)
plate('Inking decisions',[],`
Tapered strokes|M63 448Q96 150 337 142Q116 174 63 448|Press through the middle and release at each end. With a mouse, fill the narrow wedge.|A taper lets a mark disappear as a surface turns into light. It also separates the start of a gesture from its finish.|Ink five hair tips at different speeds.|Each tip ends cleanly
Overlap accents|M72 202Q278 211 338 398 M174 229Q206 296 133 392 M177 232L202 259L182 251Z|Stop the rear contour at the front one. Add weight in the junction.|A T-shaped junction tells the viewer which edge continues in front. The accent reinforces a small occlusion shadow.|Ink crossed forearms with one weighted junction.|Rear edge stops at the crossing
Spot blacks|M82 131L141 217L114 357L200 468L49 408Z M281 142L345 242L277 312L302 221Z|Design two unequal dark shapes. Fill them with the darkest swatch and preserve white gaps.|Large black areas organize the page from a distance. Equal dark patches can compete with a character’s face.|Ink a dark jacket framing a lit face.|Face remains the clearest area
Screen tone planning|M77 141H323V435H77Z M77 336L195 205L323 299 M77 381L203 256L323 348|Separate the page into white, gray and black regions. Use flat gray as a tone preview.|Printed screen tones simulate gray with small dots. Planning flat values first helps avoid patterns competing with line art.|Design one panel with a single midtone and no gradients.|Three value groups stay separate`,false)
plate('Motion marks in comics',[],`
Parallel speed lines|M41 182L307 171 M91 222L365 211 M54 286L216 279 M128 323L342 314 M42 394L290 384|Pull lines along the travel direction. Vary where they begin and end.|When the camera follows a runner the scenery streams past. A clear strip near the face keeps the expression readable.|Add a fast background behind a cyclist.|Travel direction stays consistent
Radial focus|M45 111L157 248 M191 83L201 205 M357 115L252 241 M365 431L263 349 M164 511L190 378 M44 459L143 348|Aim lines toward one event. Stop before reaching its center.|Convergence pulls the eye to an impact. Filling the center with marks can hide the very event you want readers to see.|Frame a startled eye with a burst.|Focus point remains clear
Smear shapes|M46 354Q161 137 303 229L346 291L296 336L116 389L222 318Z|Stretch a traveling form backward and keep the leading edge recognizable.|A smear compresses several moments into one graphic shape. A clear leading edge tells us where the object arrives.|Draw a fast swinging sleeve between two clear poses.|Smear follows the swing arc
Impact star|M184 241L207 108L229 243L342 187L271 288L363 349L236 339L212 476L168 345L47 417L127 300L41 234Z|Alternate narrow spikes with broad breaks around one contact point.|A sharp shape contrasts with round bodies. Uneven lengths suggest the direction the force travels.|Place a small burst where a shoe hits a ball.|Burst sits exactly at contact`,false)
plate('Camera & staging',[],`
Horizon through figures|M31 218H369 M111 218V479 M83 277H139 M273 218V362 M255 249H291|Set the horizon at standing eye height. Place a shorter mark for the distant figure.|On level ground, equal-height people seen from their eye level share that horizon. Their feet climb toward it with distance.|Draw a crowd of three at different distances.|Eye heights align on level ground
Low camera|M35 421H365 M159 154L75 516L329 516L239 154Z|Lower the horizon and enlarge the forms nearest the lens.|A low viewpoint reveals undersides. Enlarging the near shoes while showing under the chin ties the whole character to one camera.|Draw a hero seen from pavement height.|Feet dominate and chin underside shows
High camera|M42 117H358 M82 153L162 505L245 505L326 153Z|Place the horizon high. Let the shoulders overlap the waist and narrow toward the feet.|A high view exposes top planes. Consistent overlap gives a stronger cue than shrinking the legs alone.|Look down on a person holding a bag.|Head and bag show top planes
Two-person staging|M54 421Q38 159 131 197L185 246L131 289L183 443 M347 421Q364 118 270 147L220 209L271 250L218 443 M146 226L254 188|Turn two silhouettes toward each other and connect their eye levels.|An imaginary line between speakers helps keep screen direction consistent when cutting to close-ups.|Draw a wide conversation and two matching close-ups.|Speakers look toward each other`,false)
plate('Sequential storytelling',[],`
Right-to-left flow|M42 111H357V493H42Z M184 111V299 M42 299H357 M308 193H229L251 166 M116 201L89 353L125 329|Plan a Japanese-style page from upper right to upper left, then down. Use arrows only as guides.|The order of faces and balloons controls when a reader learns each fact. Conflicting cues force rereading.|Thumbnail a three-panel reveal with the reveal last.|A reader can follow the intended order
Balloon space|M69 207Q19 73 185 99Q347 71 334 186Q325 246 236 236L261 313L169 238Q99 245 69 207Z|Reserve space above a speaker before drawing the face. Aim the tail toward the mouth.|Speech is part of the composition. A planned empty shape keeps dialogue from covering the acting.|Fit two short lines of dialogue over a portrait.|Tail identifies the speaker
Continuity anchors|M41 137H181V449H41Z M220 137H360V449H220Z M66 235L158 339 M253 230L331 344|Repeat a diagonal costume strap in two panels. Check which shoulder it actually touches.|A stable detail lets readers recognize a person through a change of scale. A mirrored costume can imply a different character.|Turn the camera around the same character. Track a strap and scar.|Landmarks stay on the correct body side
Silent sequence|M50 86H350V211H50Z M50 234H350V342H50Z M50 365H350V530H50Z|Give preparation, action and reaction different amounts of space. Leave the largest panel for the result in this study.|Space changes emphasis. A silent sequence tests gesture, lighting and expression together because words cannot rescue an unclear pose.|Draw a three-panel silent story from memory. Include a hand close-up, full figure and expression.|Another reader can tell what changed`,false)

const units=[
 ['Foundations',[0,1,2,3]],
 ['Anatomy',[4,9,10,11,12,13,14,15,16,17,18]],
 ['Portraits',[5,19,20,21,22,23,24,25,26,27,28]],
 ['Hair',[29,30,31,32]],
 ['Hands & feet',[6,33,34,35,36]],
 ['Movement',[37,38,39,40]],
 ['Clothing',[7]],
 ['Light & shade',[41,42,43,44,45]],
 ['Manga & story',[46,47,48,49,50]],
 ['Final projects',[8]],
 ['Advanced illustration',[51,52,53]]
]
const order=units.flatMap(([,group])=>group)
// Retired chapter projects and cumulative reviews keep their old storage IDs.
const projectStart=course.length
const advancedStart=319
const chapterOf=i=>course[i]?.chapter??(i>=projectStart?i-projectStart:Math.floor(i/4))
const chapterIds=j=>j>=51?Array.from({length:4},(_,k)=>advancedStart+(j-51)*4+k):
 [4*j,4*j+1,4*j+2,4*j+3,...course.flatMap((l,i)=>l.chapter===j&&!l.cumulative?[i]:[])]

function dueStudies(now=Date.now()){
 const day=86400000
 return sequence.filter(isDone).map(i=>{
  const index=sets[i].findLastIndex(t=>t[4]==='memory')
  const at=data.lessons[i].mixed?lessonPlan(i,data.lessons[i]).findLastIndex(t=>t[4]==='memory'&&t[2].source==null&&!t[2].pending):index
  const attempts=data.lessons[i].history.filter(a=>a.i===at||a.previous&&!a.self)
  let streak=0
  for(const a of attempts)streak=a.value>=85?streak+1:0
  const last=attempts.at(-1)
  const days=[1,3,7,14,30][Math.min(streak,4)]
  const due=(last?.date||0)+days*day
  return {i,index,at,due,priority:(now-due)/day+((100-(last?.value||0))/10)}
 }).filter(a=>a.due<=now).sort((a,b)=>b.priority-a.priority).slice(0,3)
}
let dailyIndex
function nextDaily(){
 const entry=daily.shift()
 if(!entry){home();return}
 id=entry.i;c=course[id];tasks=sets[id];review=false;dailyIndex=entry.at
 state={phase:'draw',index:entry.index,history:[]}
 by('home').hidden=true;by('studio').hidden=false
 render()
 by('progress').textContent='Daily recall · '+(daily.length+1)+' left'
}
const numberOf=i=>i>=advancedStart?pad(204+i-advancedStart):course[i]?.cumulative?'↻':course[i]?.chapter!=null?numberOf(chapterOf(i)*4+3)+'B':i>=projectStart?pad(order.indexOf(chapterOf(i)))+'★':pad(order.indexOf(chapterOf(i))*4+i%4)
const lessonLabel=i=>course[i].cumulative?'Chapter '+pad(order.indexOf(chapterOf(i)))+' review':i>=projectStart&&course[i].chapter==null?'Chapter '+pad(order.indexOf(chapterOf(i)))+' project':'Lesson '+numberOf(i)
const diagnosis=[
 'Cover the head. Can you tell which way it turns from the neck alone? If both straps look equally strong, soften the one farther from the surface.',
 'Compare the shoulder tip with the bottom corner of the blade. When the tip lifts overhead, the lower corner swings away from the spine.',
 'Find the line from the breastbone to the navel. On a twist the two may shift sideways. Redraw the center before you place individual muscles.',
 'Hide the outlines and check the chest with curved bands alone. If the two sides look like flat badges, wrap the far band more tightly around the ribs.',
 'Cover the upper body. The sacral triangle and hip crests should still tell you which way the pelvis is pointing.',
 'Start at the thumb and trace back to the elbow. A turn of the palm should change the forearm more than the upper arm.',
 'Compare the outer hip bump with the center of the knee. If the thigh looks like a column, find the long diagonal between them.',
 'Place a straight edge along the shin. The softer calf should break away from it at different heights on the two sides.',
 'Draw the skeleton lightly through the soft outline. Where the two nearly touch, use a firmer turn. Elsewhere allow a longer curve.',
 'Measure two subjects of similar height. Compare their shoulder widths, hip heights and head counts before deciding which proportion to change.',
 'Squint at a side-lit portrait. Find one edge made by bone and another made by the shadow it casts. Give them different line weights.',
 'Cover the eyes. If you lose the tilt, turn the ear level, jaw underside and nose base together before restoring the eyes.',
 'Try a single dark accent in the bowl of the ear. If the folds compete with the eyes in a portrait, remove one inner line at a time.',
 'Trace the hidden part of the eyeball through both lids. A lid that cuts inside that circle needs a rounder path.',
 'Cover each eye in turn. If they aim at different targets, compare the white shapes on both sides of each iris.',
 'Imagine a little box around the nose. Which face of that box is visible from the camera? Check the bridge and nostrils against that answer.',
 'Mark the two mouth corners before adding detail. Their distance from the center shortens on the far side of a turned face.',
 'Cover the mouth. If the emotion vanishes, look for the missing change in the brows or the lower lids.',
 'Try a quiet version at half the intensity. Find the smallest change that still tells a reader how the character feels.',
 'Reverse the reference and your study together. Compare the widest points and feature angles before chasing individual wrinkles.',
 'Draw through the hairstyle to the skull. If a lock cuts through bone, raise its root and rebuild the silhouette.',
 'Follow a single edge through each turn. At a crossing, stop the edge behind the nearer lock and restart it on the other side.',
 'Shrink the design to the size of your thumb. If the pattern disappears, separate the big groups before adding finer marks.',
 'Freeze the skull and imagine the next instant. If the character stops, where does the loose hair keep going?',
 'Turn your own hand palm up and cup it. Watch the gap between the two padded sides close before the fingertips touch.',
 'Mark the joints as dots. When the finger curls, compare the length of each section with the same finger held straight.',
 'Erase the object in your mind. Does the empty space inside the hand still describe its size and shape?',
 'Locate the floor first. A cast shadow should meet the sole at the places carrying weight and separate under the raised areas.',
 'Mark the planted foot on a second drawing. If the same foot moves across the floor before lifting, check for slipping.',
 'Stack the positions of the hips from the start to the landing. The path should rise and fall smoothly even when the knees tuck.',
 'Draw one arrow for the applied force and a second for the resistance. Look for a path through the body to a firm contact.',
 'Draw the fastest position at the smallest scale. If the direction is unclear, open the silhouette before adding motion lines.',
 'Squint until individual strokes disappear. Check whether two groups accidentally merge. Widen the gap in brightness if they do.',
 'Cover the outline of the ball. The changes in value should still suggest a rounded surface. Keep reflected light dimmer than direct light.',
 'Trace a line from the lamp past the casting edge. The shadow belongs beyond that edge on the surface receiving it.',
 'Draw a small arrow toward the light. Check the nose, lower lip and chin together. Each shadow should fall away from that arrow.',
 'Use the same curved outline for two materials. Change only the sharpness and spacing of the light bands. Can you tell them apart?',
 'Reduce the image to a small panel. Compare the direction of the head and the emotion with the original before removing another line.',
 'Look at the drawing at half size. Dark intersections should connect important forms without closing small gaps around the eyes or fingers.',
 'Cover all effect lines. The pose should already communicate the action. Restore only the marks that clarify speed or focus.',
 'Extend floor edges toward the horizon. Use that same eye height for every character before deciding who is taller.',
 'Hide the dialogue. Point to the first thing you see in each panel. Does that sequence still tell the intended story?'
]
const reading=[
 [[0,1],'Drawabox · Lines, ellipses and boxes','https://drawabox.com/lesson/1'],
 [[2,3,4,8],'Michael Hampton · Figure Drawing','https://figuredrawing.info/pages/figure-drawing-book'],
 [[9,10,11,13,14],'Proko · Shoulder muscles','https://www.proko.com/course-lesson/how-to-draw-shoulder-muscles-form'],
 [[12],'Proko · Form and motion of the chest','https://www.proko.com/course-lesson/how-to-draw-breasts-form-and-motion'],
 [[15,16,17,18],'Michel Lauricella · Fat and Skin Folds','https://rockynook.com/product/morpho-fat-and-skin-folds/'],
 [[5,19,20,22,23,24,25],'Proko · Portrait Drawing Fundamentals','https://www.proko.com/course/portrait-drawing-fundamentals/'],
 [[21],'Proko · Ear anatomy','https://www.proko.com/course-lesson/how-to-draw-ears-anatomy-and-structure/'],
 [[26,27,28],'Gary Faigin · Facial Expression','https://www.penguinrandomhouse.com/books/47714/the-artists-complete-guide-to-facial-expression-by-gary-faigin/'],
 [[29,30,31,32],'Art Rocket · Anime hair','https://www.clipstudio.net/how-to-draw/archives/161517'],
 [[6,33,34,35],'Proko · Hand details','https://www.proko.com/course-lesson/how-to-draw-hands-details-for-realistic-hands'],
 [[36],'Proko · Feet','https://www.proko.com/course-lesson/how-to-draw-feet/'],
 [[37,38,39,40],'Animation Mentor · Overlap and follow-through','https://www.animationmentor.com/blog/tutorial-animate-overlap-and-follow-through/'],
 [[7],'Burne Hogarth · Dynamic Wrinkles and Drapery','https://www.penguinrandomhouse.com/books/81469/dynamic-wrinkles-and-drapery-by-burne-hogarth/'],
 [[41,42,43,44,45],'Proko · Shading','https://www.proko.com/course-lesson/how-to-shade-a-drawing'],
 [[46,47,48,49,50],'Clip Studio · Effects and tones','https://www.clipstudio.net/en/comics-manga/tool/effects-tones/']
]
function fieldNotes(){
 const chapter=chapterOf(id)
 const unit=units.find(([,group])=>group.includes(chapter))[0]


 const previous=course[sequence[sequence.indexOf(id)-1]]
 const following=course[sequence[sequence.indexOf(id)+1]]
 const extra=c.views?c.views.map(v=>v.why).join(' '):diagnosis[chapter-9]||c.steps.at(-1).text
 const context=c.chapter!=null&&!c.advanced?'<section><b>Comparing adults</b><p>'+c.why+' These examples show individual people. Compare the shapes in your reference each time.</p></section>':c.views?'<section><b>Skills in this drawing</b><p>'+chapterIds(chapter).slice(0,4).map(k=>course[k].name).join(' · ')+'</p></section>':previous?'<section><b>Recall · '+previous.name+'</b><p>'+previous.steps.at(-1).text+'</p></section>':''
 const next=following?'<section><b>Next · '+following.name+'</b><p>'+following.why+'</p></section>':''
 const source=reading.find(([ids])=>ids.includes(chapter))
 const link=source?'<section><a target="_blank" rel="noopener" href="'+source[2]+'">'+source[1]+' ↗</a></section>':''
 const term=id===41?'<section><b>Inferior angle</b><p>The bottom corner of a shoulder blade. Inferior means lower. Each blade is a flat bone on the back of the ribs.</p></section>':introductions[id]?'<section><b>'+c.name+'</b><p>'+introductions[id]+'</p></section>':''
 popup('Studio notes','<div class="tag">'+unit+' · '+chapters[chapter]+'</div>'+term+context+'<section><b>Check your work</b><p>'+extra+'</p></section>'+next+link,[['Back to demo']])
}
let shadeSerial=0
function toneExample(){
 const name=course[task?.[2].source??id].name
 const fills={
 'Light and dark families':'<path d="M200 169H330V431H200Z" fill="#494949"/>',
 'Five-step scale':Array.from({length:5},(_,k)=>'<rect x="'+(50+60*k)+'" y="215" width="60" height="150" fill="rgb('+[255-60*k,255-60*k,255-60*k]+')"/>').join(''),
 'Brow cast shadow':'','Nose cast shadow':'','Underlighting':'','Metal highlights':'','Spot blacks':'',
 'Cheek triangle':'<path fill="#858585" fill-rule="evenodd" d="M200 99Q395 145 279 390L213 448Z M227 291L292 277L269 343Z"/>',
 'Sheer layers':'<g fill="#222" opacity="1"><rect x="78" y="146" width="156" height="234" opacity=".32"/><rect x="162" y="236" width="156" height="234" opacity=".32"/></g>',
 'Screen tone planning':'<path fill="#aaa" d="M77 336L195 205L323 299V435H77Z"/><path fill="#222" d="M77 381L203 256L323 348V435H77Z"/>',
 'Glossy hair band':'<path fill="#252525" d="M66 196Q189 242 342 190L310 90Q204 68 92 85Z M67 246L111 262L143 237L172 274L241 266L271 244L287 264L340 236L298 475L249 410L177 477L144 396L106 446Z"/>'
 }
 if(id>=168&&id<=171){
  const gradient='shade'+id+'-'+(++shadeSerial)
  const edge=course[168].steps[0].paths[0]
  const dark=course[169].steps[0].paths[0]
  const bounce=course[170].steps[0].paths[0]
  return `<defs>
    <radialGradient id="${gradient}" cx="30%" cy="28%" r="76%"><stop stop-color="#fafafa"/><stop offset="1" stop-color="#a9a9a9"/></radialGradient>
    <clipPath id="${gradient}Clip"><circle cx="199" cy="281" r="137"/></clipPath>
    <filter id="${gradient}Soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
   </defs>
   <g clip-path="url(#${gradient}Clip)">
    <circle cx="199" cy="281" r="137" fill="url(#${gradient})"/>
    <g filter="url(#${gradient}Soft)">
     <path d="${edge}L100 500H390V170Z" fill="#737373"/>
     <path d="${dark}" stroke="#353535" stroke-width="27" fill="none"/>
     <path d="${bounce}" stroke="#aaa" stroke-width="18" fill="none"/>
    </g>
    ${id===171?'<ellipse cx="146" cy="223" rx="18" ry="14" fill="white"/>':''}
   </g>`
 }
 if(!(name in fills))return ''
 return fills[name]||pathsOf(c).map(d=>'<path d="'+d+'" fill="#555"/>').join('')
}

// Two drawn applications per concept. The optional last column replaces the
// construction when the view changes. @x,y,rx,ry is an ellipse.
const applications=`
0|Alternating bends|Reverse the last sweep. The change of direction makes the curves easier to compare.|M80 145Q170 300 80 455 M190 145Q280 300 190 455 M335 145Q245 300 335 455|A flowing S|Join opposite bends without a corner. This is the rhythm of a relaxed standing pose.|M280 84C49 181 365 373 117 512
1|Tilting away|Keep the width steady while the opening gets shallower. This shows a rim turning away.|@200,148,118,78 @200,322,118,44 @200,449,118,17|On a diagonal|Tilt both sides together so the oval could fit a leaning arm.|M89 383C1 288 228 90 311 182S174 478 89 383Z
2|Wider hips|Keep the waist gap and move the visual weight into the lower block.|M114 139H286L251 288H149Z M140 319H260L322 473H78Z|Twisting outline|Offset the upper block to show a shift in balance. Keep a small wedge of air at the waist.|M38 155L268 102L227 260L136 293Z M149 325L257 295L329 431L146 466Z
3|Two to one|Use one square as a ruler. Make the second shape twice its height.|M142 106H258V222H142Z M142 252H258V484H142Z|Measure across|Turn the ruler sideways. Three squares fit across the lower strip.|M53 142H151V240H53Z M53 284H347V382H53Z
4|More right side|Shift the nearest upright edge left. This reveals more of the right face.|M65 194L148 223L148 442L65 392Z M148 223L331 166V362L148 442 M65 194L218 132L331 166|Look up from below|Show the bottom instead of the top. The nearest corner now sits highest on the bottom plane.|M81 186L211 109L331 183V382L211 449L81 386Z M81 386L211 334L331 382 M211 334V109
5|Taper to a wrist|Keep the openings centered while the nearer end grows. Compare the side lines between the different widths.|@200,142,109,45 @200,441,60,29 M91 142L140 441 M309 142L260 441|Lean the tube|Tilt the openings across the limb. Both side lines touch the rims without crossing them.|M66 214C-2 162 100 79 179 126S137 266 66 214Z M232 460C193 425 262 367 303 405S271 495 232 460Z M48 190L224 446 M197 148L313 419
6|Face right|Bend the center line toward the near cheek. Let the horizontal band follow the turn.|M200 168Q48 300 200 432 M68 300Q200 372 332 300|Look upward|Lift the middle of the band. The crossing now sits above center.|M200 168Q274 300 200 432 M68 300Q200 144 332 300
7|Reverse the overlap|Put the large opening high on the right. Stop the far rim behind it.|@247,213,111,110 M145 169L53 337Q33 442 157 452L313 302|Almost straight at you|Nest the small end close behind the large one. A tiny visible crescent implies a lot of depth.|@182,313,126,139 M92 215Q118 117 243 148Q333 169 327 275L302 357
8|Reverse lunge|Move the back foot toward the right edge of the page. Find the opposite bend at the planted knee.|M61 169Q226 181 238 322L378 512 M334 66Q191 214 39 402 M237 322L109 354L155 523|Reach upward|Stretch the long sweep almost upright. Keep the bent leg separate from the long one.|M238 89Q133 184 184 303L126 535 M85 320Q155 218 313 60 M184 303L299 381L253 518|-
9|Other support|Move the straight leg under the shifted head. The free knee can now swing out to the character’s right.|M230 268L223 396L216 521L264 528 M151 286L88 413L146 508L113 528|Rest on a toe|Bring the loose foot across the body. Keep the support leg almost vertical.|M230 268L221 414L220 525L268 529 M151 286L127 386L229 496L245 529|@221,89,32,39 M221 128L188 279 M133 145L284 170 M151 286L230 268 M65 530H335
10|Opposite compression|Tilt the left shoulder down. Close the waist on that side.|M124 138L283 188 M143 317L251 284 M124 138Q157 240 143 317 M283 188Q230 226 251 284|A quieter shift|Use a smaller difference between the slopes. The same mechanism now reads as a resting stance.|M124 160L283 176 M143 303L251 292 M124 160Q147 226 143 303 M283 176Q251 240 251 292|@210,88,32,39
11|Passing step|Stack the body over one ankle while the free foot clears the ground.|M169 280L185 406L187 528L238 528 M231 287L294 381L168 455L217 466 M143 150L126 234L155 307 M251 156L270 233L252 311|Next contact|Exchange the leading leg. Swing the opposite arm in front so the torso stays balanced.|M169 280L261 394L292 528L343 516 M231 287L170 411L71 492L106 528 M143 150L203 231L292 241 M251 156L161 218L91 284|@202,86,28,36 M201 123L198 284 M143 150L251 156 M169 280L231 287 M34 529H366
12|Larger head|Use the same height but a larger ruler. Notice how the wrists and hips move lower.|@200,79,40,49 M200 128V311 M121 168H279 M121 168L100 342 M279 168L300 342 M145 311H255 M145 311L143 555 M255 311L257 555|Longer legs|Use a smaller head unit and raise the hips. Preserve the crown and floor marks.|@200,61,25,31 M200 92V266 M146 122H254 M146 122L128 285 M254 122L272 285 M161 266H239 M161 266L162 555 M239 266L238 555|M75 30H325 M75 555H325
13|Side bend|Picture someone reaching toward their right side. Tilt the egg toward their right hip. Draw the high hip close to the ribs on that side.|M120 255C26 104 219 66 247 191S172 346 120 255Z M119 308L286 349L248 424L126 397Z|Side view|Picture a person facing the right edge of the page at a bus stop. Draw the chest as a tall oval. Draw a narrower box for the pelvis, slightly behind the oval’s center.|@211,209,74,113 M135 315L248 350L228 429L134 392Z
14|Reverse the twist|Bow the upper seam toward the page’s left edge and turn the pelvic seam back to the right.|M190 120Q53 224 190 330 M190 330Q260 378 201 416|Side stretch|Let both centers face the same way. The waist bends without a twist.|M190 120Q98 254 197 332 M197 332Q162 384 202 417 M109 232Q105 301 127 335 M268 224Q260 298 278 355
15|Build the lower legs|Wrap the shins around the walking guide. Taper each tube toward its ankle.|M121 402Q148 391 155 413L65 519L43 504Z M267 401L303 390L319 529L293 529Z|Sleeves in motion|Fit the upper and lower arm tubes to the same skeleton. Bend them separately at the elbow.|M135 145L77 225L43 303L65 312L111 232L166 163Z M230 152L277 246L344 197L328 172L288 204L264 132Z
16|One shoulder high|Lift the collarbone and cap together. The neck gap shrinks on that side.|M200 200L99 126 M200 200L296 206 M99 126Q22 131 48 241Q119 210 128 148 M296 206Q375 211 340 329Q286 286 271 202|Reach outward|Flatten the shoulder cap along the raised arm. It turns with the upper arm.|M200 200L106 191 M200 200L299 148 M255 159Q301 95 379 152Q340 206 287 192|M159 84L141 155 M241 84L258 151 M200 202V387
17|Overhead reach|Lift the front fold toward the upper arm and stretch the side beneath it.|M200 178L200 275Q132 272 93 135L75 92Q147 151 200 178 M93 135L87 224L126 352|Wide pull|Open both arms apart. The edges of the chest travel nearly sideways.|M199 180L198 264Q117 308 68 209L27 190 M201 180L202 264Q283 308 332 209L373 190
18|Open the elbow|Use a wider bend. Compare the longer inner edge with the sharp outside point.|M98 113Q180 148 180 298L108 329Q58 224 98 113Z M108 329Q178 408 321 470L343 432L180 298|Curl toward the shoulder|Close the angle. Let the forearm overlap the upper arm near the crease.|M100 110Q62 264 121 415L189 381Q210 145 100 110 M121 415Q249 395 288 147L246 124L162 325|-
19|Bent knee|Keep the thigh broad while the shin turns back below the knee.|M80 119Q262 113 316 254L267 311Q129 286 80 119Z M267 311Q169 306 92 468L134 492Q283 391 316 254|Straight beside bent|Compare the supporting leg with the loose one. Keep both calves narrower at the ankle.|M70 116Q46 270 91 315Q70 408 103 520H133L147 315L170 116 M215 126L343 302Q310 408 231 513L202 482L266 322L179 166
20|Tapered chin|Turn the jaw edges inward early. Keep the center under the same skull.|M75 264L126 363L189 453Q200 462 211 453L274 363L325 264|Square jaw|Delay the turn and widen the chin. Only the lower face changes.|M75 264L87 398L153 447H247L313 398L325 264|@200,233,128,136 M200 97V457
21|Short nose|Raise the base of the nose and compare the distance to the lips.|M196 282L183 319L217 319 M153 364Q200 356 247 364|Long nose|Drop the tip and move the mouth lower. Leave room for the chin.|M195 280L176 368L217 364 M151 403Q200 391 249 403|face
22|Full profile|Break the front contour with the nose. The far eye is hidden.|M277 137L298 238L345 316L297 327L305 365L273 431L141 369 M232 263L277 253L267 278Z M125 267Q70 235 107 331L138 331|Turn away|Show the near ear and just a sliver of cheek. Most of the skull is visible.|M312 207L338 313L310 331L294 378L253 404 M232 257Q163 209 201 325L247 331 M120 345L133 443|@200,233,128,136
23|Concern|Raise the inner ends of the brows. Bend the mouth against the eye line.|M95 249L176 211 M224 211L305 249 M143 407Q200 364 257 407|Focus|Lower the inner brows and press the lips into a short straight seam.|M95 211L176 257 M224 257L305 211 M155 393H245|mask
24|Thumb across palm|Swing the thumb toward the little finger. Keep its base near the wrist.|M238 381Q168 378 114 266L145 239L265 309Z|Thumb lifted|Shorten the wedge as the thumb points toward you. The end plane becomes visible.|M218 377L203 290L267 231L299 266L263 353Z @269,256,28,24|palm
25|Gripping a cup|Fold the finger group around a cylinder. Keep the index finger separate.|M92 232Q154 151 290 199L298 235L160 254 M113 266L296 247L290 336L133 363Z|Release the grip|Lift one finger while the lower fingers stay curled around the cup.|M105 248L132 131Q143 104 161 125L153 231L291 216 M113 273L292 247L290 336L133 363Z|@214,158,95,29 M119 158L134 441Q219 481 294 441L309 158
26|Flat shoe|Leave room for the toes and put a sole below the arch.|M64 258Q127 314 182 252Q222 312 336 332Q382 346 363 401H51Z M52 382H365|Raised heel|Rotate the heel above the floor and bend the sole under the toe joints.|M79 175L145 143Q219 327 329 341L353 388L256 391L62 266Z M72 250L262 372H344|M32 403H376
27|Thumb on top|Wrap a broad thumb across the near plane. Stop the hidden knuckle edges.|M53 298L144 218L254 249L249 296L156 278L91 359Z|Fist from below|Show the heel of the hand under the knuckles. Narrow the wrist behind it.|M64 212L144 303L272 341L329 238L285 177L94 150Z M144 303L163 431L274 447L272 341|-
28|Fitted tee|Bring the sides close to the waist but keep the hem wrapped around the hips.|M87 194Q142 274 116 425Q198 453 284 425Q258 274 313 194|Oversized tee|Drop the shoulders and carry the sides down past the hip line.|M148 108L51 174L24 292L86 313L80 477Q203 509 320 477L314 313L376 292L349 174L252 108
29|Shoulder pull|Aim long creases at the right shoulder. Let short folds collect just beneath it.|M125 127Q142 297 274 387 M125 127L253 254 M119 145L154 181L118 170L159 210|Two anchors|Stretch the cloth between the shoulders. Let nested arcs hang below the supports.|M113 133Q197 283 288 133 M118 173Q195 337 283 173 M134 222Q194 358 261 222
30|Straight trouser leg|Keep long vertical edges and bunch the material near the shoe.|M109 97L126 494L270 494L293 97 M127 414L208 445L138 471L239 489|Deeper bend|Stretch the outside over the knee. Draw short creases on the folded side.|M66 155L335 238L286 345L83 442L62 365L176 293L133 273L166 256L52 238|-
31|Short jacket|Raise the jacket edges above the hem. Show a strip of shirt below.|M145 111L171 359L88 342L113 181 M255 111L229 359L312 342L287 181|Closed front|Overlap the front panels. The diagonal shows which side lies on top.|M143 107L253 294L249 475 M257 107L182 201 M137 119L101 199L163 204L131 245L250 294
32|Map the shoulder line|Use the shoulder slope and hip width as two short rulers before building the dancer.|M211 154L272 231 M130 302L217 343|Build the masses|Place an egg inside the upper body, then tilt a block across the hips.|M232 163Q144 173 133 281Q206 304 265 203Z M126 282L199 299L230 348L169 382L119 346Z|dancer
33|Side turnaround|Narrow the jacket. Keep its hem level with the original pouch.|M178 120H231L244 262H157Z M185 254H233V303H185Z|Back turnaround|Reverse the visible side of the pouch. Keep the strap on the same shoulder.|M161 119H239L263 268L141 268Z M238 146L151 253 M123 244H177V300H123Z|@200,81,30,38 M201 307L174 517 M221 307L263 517
34|Braking|Throw a foot forward. Lean the chest back to oppose travel.|M121 111L192 308L322 516 M192 308L120 413L84 523 M154 174L297 250|Recover balance|Bring the head over the foot as the free knee swings in.|M235 114L222 305L247 518 M222 305L146 395L204 483 M169 181L307 191
35|Dress the pose|Wrap a loose shirt around the tilted chest and carry the hem across the hips.|M201 137L274 215L223 263L201 316L112 280Q121 212 201 137Z M112 280L196 302|Add the legs|Place tapered leg shapes around the same gesture. Preserve the triangle between the feet.|M121 327L15 493L35 506L201 355 M173 319L304 357L267 509L232 514L260 377L157 362|dancer
36|Chin tucked|Draw the upper band close under the jaw, as if the person is looking down at a book.|M135 289Q208 300 274 263 M134 356Q200 355 266 324|Chin lifted|Leave a taller gap between the jaw and the upper band, as if the person is looking up at a sign.|M129 212Q200 169 276 218 M134 336Q201 286 266 343|
37|Turn right|Start behind the ear. Run one long sloping line down to the top of the chest.|M279 182Q226 308 175 403|Turn left|Start at the other ear. Curve the muscle the opposite way toward the middle of the chest.|M123 181Q159 326 236 401|
38|At rest|Use the jaw above as a ruler. Place two small bends low on the front of the throat.|M181 277L209 298L232 269 M192 320Q210 336 225 309|Swallow|Keep the jaw still. Draw the same throat marks higher, as if the person just swallowed.|M181 240L211 261L234 236 M193 271Q212 289 227 265|
39|Centered neckline|Find the neck dip between the collarbones. Put the point of the V directly below it.|M107 168L200 332L293 168 M155 184L200 209L245 184|Chest turned|Move the neck dip toward the turned side. Bring the point of the V with it and shorten the far edge.|M100 168L247 330L302 168 M194 184L248 209L282 184|torso
40|Left shrug|Look at the back. Lift the left shoulder toward the ear. Draw a steep slope down toward the spine on that side and a gentler one on the right.|M56 104L150 190 M335 183L247 209|Both arms forward|Imagine both arms reaching forward to grab a handle. Give each ridge a similar slope. Stop both lines farther from the spine.|M51 168L114 208 M349 168L286 208|
41|Arms resting at the sides|Stand with shoulders relaxed and hands beside your thighs. Seen from behind, the two corners point down. Put one on each side of the spine, the line down the middle of the back.|M100 245L151 308L157 255 M243 255L249 308L300 245|Reaching forward to push|Put both palms on a door at shoulder height. Keep your hands shoulder-width apart and push straight ahead. The arms point away from us. Draw the two corners farther from the spine.|M68 221L113 289L129 229 M271 229L287 289L332 221|torso
42|Long neck|Let the arms hang. Begin high beside the neck and draw a long shoulder slope down to each side.|M165 97Q161 169 64 195 M235 97Q239 169 336 195|Shoulders up|Lift both shoulders toward the ears. Start beside the same neck but end each shoulder slope higher.|M165 97Q141 111 64 125 M235 97Q259 111 336 125|@200,85,62,70
43|Arm at shoulder height|Seen from behind, the right hand reaches sideways at shoulder height. Find the lower tip of the blade under the bend of the upper arm.|M242 209L334 165L372 167 M242 209L268 294L320 200|Overhead reach|Raise the hand above the head. Swing the lower tip of the blade out toward the right armpit.|M227 178L304 119L286 40 M227 178L312 245L294 151|torso
44|Compress right|Bend right. Bring the right end of the rib arch, the curved bottom of the ribs, down toward the hip.|M178 148L159 261 M106 297L159 261L299 356|Compress left|Bend left. Lower the left end of the arch toward the hip and open up the right side.|M222 148L241 261 M101 356L241 261L294 297|
45|Reach tall|Imagine reaching overhead. Give the two strips down the belly more length and a little less width.|M161 250Q148 391 181 516 M239 250Q252 391 219 516 M200 240V516|Curl forward|Imagine doing a sit-up. Shorten the length of both muscle strips and increase their width.|M161 308Q125 390 181 445 M239 308Q275 390 219 445 M200 308V445|torso
46|Two divisions|Draw two lines across the stomach. Put a small center break in each where the left and right muscles meet.|M159 351L200 354L239 346 M161 411L200 418L240 405|Turn the torso|Turn the stomach away. Slide each center break toward the far edge so one half of each line is shorter.|M161 344L222 362L239 355 M165 397L219 420L237 411|
47|Twist right|Shorten the right flank, the side between the ribs and hip. Sweep the other side inward on a long diagonal.|M97 304L139 398 M303 304Q240 389 158 427|Twist left|Squeeze the left flank toward the hip. Reverse the diagonal across the belly.|M303 304L261 398 M97 304Q160 389 242 427|torso
48|Turn right|Turn the chest right. Move the gap between the breasts toward the left edge of the page and make the far curve narrower.|M79 210Q96 171 151 207 M164 207Q234 134 313 219|Turn left|Turn the chest left. Shift the gap toward the right edge of the page and leave more room for the near curve.|M87 219Q166 134 236 207 M249 207Q304 171 321 210|@200,250,127,167
49|Less support|Start at the upper attachment, where the breast meets the chest. Let the lower curve hang below it.|M84 208C55 406 200 386 191 215 M209 215C200 386 345 406 316 208|More support|Keep the upper attachment in place. Draw the lower curve higher, as if a fitted garment supports it.|M84 208C69 304 176 313 191 215 M209 215C224 313 331 304 316 208|
50|View from above|Look down at the chest. Carry the garment seam around the rounded surface like a ribbon.|M85 234Q132 206 182 241 M218 241Q268 206 315 234|View from below|Look up from below the chest. Reverse the bend of the garment seam between the same sides.|M85 261Q132 316 182 268 M218 268Q268 316 315 261|
51|Relaxed neckline|With both hands down, draw a low neckline. Keep both ends level before trying the raised shoulder pose.|M102 148Q192 289 298 148 M84 205L109 379 M316 205L291 379|Reaching right arm|Reach up with the right arm. Pull that end of the neckline toward the raised shoulder.|M86 103Q166 257 298 148 M70 119L109 379 M316 205L291 379|@200,250,127,167
52|Wide grip|Imagine holding a wide bar. Sweep each side of the back from the armpit toward the waist.|M46 151Q127 244 157 432 M354 151Q273 244 243 432|One-arm pull|Pull with one arm. Give one armpit a longer path to the waist and shorten the opposite side.|M40 93Q167 234 187 446 M327 215Q243 282 233 415|
53|Light from left|Imagine light coming from the left. Follow the edge of the groove, the shallow dip down the back.|M183 231L165 245 M185 254L166 272 M187 281L168 298 M191 308L171 327|Light from right|Move the light to the right. Draw the shadow on the opposite edge of the groove.|M217 231L235 245 M215 254L234 272 M213 281L232 298 M209 308L229 327|torso
54|Low belt|Each faint arch is a crest, the top edge of a hip bone. Draw the top of the belt dipping below both arches. Then draw its lower edge, keeping the gap even.|M101 452Q202 512 298 452 M101 482Q202 542 298 482|Hip lifted|The right hip is higher. Find its crest, then draw both edges of the belt rising to the right. Keep the same space between the edges.|M102 478Q191 518 293 423 M106 505Q198 543 299 449|torso
55|Pelvis turned|Imagine turning your belt buckle sideways. On the back, move the lower middle point sideways under the top edge.|M133 446L168 505L207 453 M168 505L170 538|Pelvis tilted|Stand on one leg. Tilt the top edge between the two dimples and hang the middle point below it.|M169 429L206 503L245 462 M206 503L194 536|torso
56|Hold close|Bend the elbow as if holding a book near your face. Round the muscle belly, the thick part of the upper arm.|M157 107Q211 188 171 242Q129 214 157 107Z|Lower the book|Lower the book and open the elbow. Stretch the muscle belly into a longer, flatter curve.|M157 108Q191 184 168 281Q138 230 157 108Z|M130 85Q125 175 136 284 M190 85Q195 168 179 253
57|Arm extended|Straighten the arm. Follow the back of the upper arm down to the flat strip just above the elbow.|M145 112Q112 184 125 303L143 304Q130 225 155 151|Bent elbow|Bend the elbow and round out the upper part. Keep a short flat edge where the muscle attaches to bone.|M144 110Q106 230 125 318L155 302Q125 225 155 150|M165 91L143 300
58|Hammer grip|Hold an imaginary hammer upright. Trace the thumb side of the forearm up to the wrist.|M178 241Q245 211 265 114L239 106Q212 217 150 287|Reaching down|Point the hand down. Sweep the thick part near the elbow down to a much narrower wrist.|M181 221Q225 273 271 421L247 436Q210 328 150 287|M128 84L135 295L166 296 M185 86L180 241
59|Palm up|Imagine holding a bowl palm up. Run two lines beside each other from elbow to wrist. Find the thumb side.|M148 291L282 424 M184 264L303 405|Mid-turn|Turn the thumb inward as if tipping the bowl. Cross the line on its side over the other line.|M148 291Q219 339 303 405 M184 264Q229 357 282 424|
60|Broad pelvis|Mark the hip sockets, where the thigh bones meet the hips, far apart. Angle both thighs inward toward the knees.|M85 151L45 199L146 468 M315 151L355 199L254 468|Narrow pelvis|Keep the knees where they were. Bring the hip sockets closer together and reduce the inward slant.|M139 151L105 199L146 468 M261 151L295 199L254 468|M44 135H356 M107 469H293
61|Right leg supporting|The character stands on the right foot. Above the planted leg, draw a fan from the belt line to the hip bump.|M64 146Q108 113 172 142L73 234Z|Left leg supporting|Shift the weight to the character’s left foot. Move the fan over that planted leg and narrow it toward the left hip bump.|M228 142Q292 113 336 146L327 234Z|M65 151L335 151 M73 234L139 510 M327 234L261 510
62|Crossed thigh|Cross the left knee in front of the right leg. Sweep a narrow band from the outside hip to the inner knee.|M297 104Q221 254 78 409 M311 123Q233 276 97 421|Open thigh|Swing that same left knee away from the body. Start at the outside hip again and curve the band toward the new inner knee position.|M297 104Q254 243 295 421 M311 123Q276 239 312 416|-
63|Paired knees|Face both feet forward. Draw a small teardrop on the inside of each thigh just above the kneecap.|M142 262Q185 315 161 371Q102 348 142 262 M258 262Q215 315 239 371Q298 348 258 262|One leg turned|Turn one leg outward. Move the teardrop with its kneecap and narrow the part still visible.|M142 262Q185 315 161 371Q102 348 142 262 M292 271Q262 320 279 371Q317 345 292 271|@109,365,30,34 @291,365,30,34
64|Seated knee from above|Look down at a seated knee. Show the top edge as a wide surface before turning down the front.|M107 221L268 207L290 265L193 291L122 273Z|Straight-on knee|Look straight at the knee. Narrow the top edge and give the front more height.|M134 184L258 181L248 262L196 309L143 266Z|-
65|Straight shin|Follow the hard ridge below the knee straight toward the ankle. Leave the softer calf beside it.|M186 242L172 291L183 510 M197 253L193 452|Shin angled out|Move the ankle out to one side. Slant the shin toward it without bending the bone halfway.|M193 243L204 291L287 505 M210 249L268 439|@192,211,43,39
66|Rear view pair|From behind, draw both calf curves. End the inner bulge a little lower than the outer one.|M68 210Q6 264 82 349 M157 210Q214 327 126 393 M243 210Q186 327 274 393 M332 210Q394 264 318 349|Heels lifted|Rise onto the toes. Round the calf higher up the leg but keep the inner bulge slightly lower than its partner.|M68 194Q1 255 82 313 M157 194Q220 290 126 349 M243 194Q180 290 274 349 M332 194Q399 255 318 313|-
67|Heel grounded|Rest the whole foot on the floor. Taper the cord behind the ankle down to the heel.|M169 348L173 492Q193 534 225 492L218 348|Heel raised|Stand on tiptoe. End the cord at the raised heel and let only the front of the foot touch the floor.|M169 348L186 440Q205 467 231 432L218 348 M186 440L212 521L253 521|M103 521H298
68|Upright mass|Stand tall. Let the belly hang between the ribs and belt. Find its lowest point before rounding the sides.|M101 282C72 468 334 468 299 282|Lean to one side|Lean sideways. Shift the lowest point toward the crowded side and stretch out the opposite curve.|M102 276C49 529 276 474 303 322|
69|Seated pinch|Sit down. Draw two short creases where the thigh comes up against the belly.|M104 305Q172 352 280 318 M107 337Q201 393 264 352|Side bend|Bend sideways. Group the creases along the side where ribs and hips come closer.|M111 304Q147 345 205 322 M115 326Q151 363 184 343|
70|Soft cushion|Picture a soft chair. Round the contact area where the body sinks into the cushion.|M93 323Q66 510 199 493Q342 499 304 323 M42 457Q202 533 358 457|Hard stool|Picture a wooden stool. Flatten the contact area against the straight seat.|M89 327Q67 451 134 451H273Q339 451 307 327 M38 452H362|
71|Lean hip|Find the hard top of the hip. Turn the outline sharply over that point.|M101 460L144 398L220 425|Fuller hip|Keep the hip bone in place. Use a longer, gentler curve over the extra soft tissue.|M82 466Q94 376 144 398Q185 423 243 428|M144 398L212 511 M84 235L142 357
72|Compact frame|Use the head as a ruler. Mark a broad shoulder width and bring the outside edges inward toward the knees.|@200,98,35,45 M109 179L291 179L262 332H138Z M138 332L116 514 M262 332L284 514|Narrow frame|Keep the head the same size. Reduce the shoulder width, then compare it with the gap between the knees.|@200,98,35,45 M145 179L255 179L238 332H162Z M162 332L151 514 M238 332L249 514|
73|High hips|Put the waist above the wrist. Leave a long stretch from the hips to the feet without changing total height.|M123 146L277 146L244 259H156Z M156 259L140 525 M244 259L260 525|Low hips|Drop the waist below the wrist. Shorten the legs to keep the same total height.|M123 146L277 146L244 343H156Z M156 343L140 525 M244 343L260 525|@200,94,28,35 M123 146L107 316 M277 146L293 316 M61 525H339
74|Small coat|Put both feet on the floor. Compare one head height with the short coat. About one and a half fit.|@100,263,32,40 M55 318H145L160 442H40Z M73 442V522 M127 442V522|Adult coat|Use the same floor. Count how often the head height fits down this longer coat. It fits about three times.|@289,99,29,39 M226 155H352L366 391H212Z M250 391V522 M328 391V522|M24 522H376
75|Upright posture|Place the head almost over the hips. Keep the back upright and check that the feet can support it.|@198,100,31,40 M198 140Q226 224 195 316L182 524 M135 169L269 177|Relaxed forward posture|Move the head forward of the hips. Round the upper back and bend the knee slightly.|@251,136,30,39 M239 175Q118 191 183 325L226 420L188 524 M170 201L236 353|M59 524H341
76|Shallow shelf|Above the eyes, put a gentle bend where each brow meets the bridge of the nose.|M87 235Q139 217 200 233Q267 217 313 235|Heavy shelf|Make the bend more angular and add a short edge underneath to show a brow that sticks out farther.|M80 246L133 207L199 242L253 207L320 246 M121 241L177 256 M223 256L279 241|
77|Wide openings|Draw the hollow in the skull around each eyeball. Leave space for the nose in the middle.|M91 249L171 247L181 298L99 311Z M219 298L229 247L309 249L301 311Z|Lids in the sockets|Fit the lids over the eyeball inside each hollow. Leave some of the outer opening visible.|M101 277Q135 246 173 275Q138 306 101 277 M227 275Q265 246 299 277Q262 306 227 275|face
78|High arch|Start the cheek ledge, the hard edge below the eye, close to the outer corner of the socket.|M91 263L114 294L170 303 M309 263L286 294L230 303|Low arch|Drop the cheek ledge farther below the eye. Let the cheek slope down from that new height.|M91 263L127 338L177 346 M309 263L273 338L223 346|face
79|Resting jaw|Start at the jaw hinge just in front of the ear. Bring the jaw down and forward to the chin.|M117 243L143 360L279 402L307 371|Open jaw|Keep the hinge near the ear. Swing the chin down and a little back as the mouth opens.|M117 243L109 372L231 465L267 436|@186,205,116,117 @117,243,22,37 M284 216L331 299L290 313L303 346
80|Small lift|Lift the chin a little and show a thin strip of the underside of the jaw.|M76 239Q201 193 324 239 M104 302L200 411L296 302|Overhead glance|Look almost overhead. Open up the underside of the jaw and lift the curve through the eyes.|M77 243Q200 115 323 243 M89 285L202 351L311 285 M89 285Q200 468 311 285|
81|Downward glance|Lower the center of the eye band, the guide through both eyes. Leave a little more room above for the crown.|M74 246Q200 293 326 246 M202 268L213 342L191 345|Deep bow|Bow the head. Drop the eye band farther and let the crown, the top of the skull, fill more of the view.|M76 245Q200 390 324 245 M200 320L214 376L187 375 M170 383H230|
82|Lean left|Tip the head to the left. Tilt the mouth line with the eye band, as if both were painted on a ball.|M91 165L308 291 M256 118L141 351 M121 305L226 366|Lean right|Tip the right ear down. Reverse the slope of the eye band and carry the mouth line with it.|M92 291L309 165 M144 118L259 351 M174 366L279 305|
83|Turn away left|Look from behind and to one side. Place the ear near the turn of the head and keep a sliver of cheek in the silhouette.|M95 161L63 275L96 337L161 378 M158 253Q95 217 134 321L158 326|Turn farther|Turn the face farther away. Let the skull take up more of the silhouette and move the ear closer to the edge.|M96 180L76 283L114 350 M101 266Q64 228 86 316L107 322 M146 352L133 452|
84|Attached lobe|Blend the lobe, the soft part below the ear, into the cheek. Smooth out the bottom join.|M122 307C37 113 252 79 288 191Q307 253 203 381Q142 439 122 365L122 307|Hanging lobe|Let the lobe hang below the bottom join. Leave a little notch where it returns to the face.|M122 307C37 113 252 79 288 191Q307 253 215 375Q215 480 138 447Q107 418 137 369|
85|Narrow rim|Follow the outer edge closely with a second line to make a thin rolled rim.|M132 219Q140 91 264 156Q313 194 248 301|Broad rim|Pull the second curve farther from the outer edge. Keep more space between the lines near the top.|M151 251Q126 128 238 177Q273 199 223 268|
86|Wide fork|Inside the ear, draw a Y. Spread the two arms of the fork around the hollow near the top.|M222 375Q265 274 189 237L132 194 M189 237L241 177|Shorthand fork|Use just the shortest strokes needed to show the fork. Leave clear air between the branches.|M207 341L198 241L163 206 M198 241L223 187|
87|Deep bowl|Draw the bowl, the hollow leading into the ear. Add a small flap in front of its opening.|M172 237Q252 245 214 346L143 361 M119 283Q192 294 152 339|Turned bowl|Turn the ear away. Narrow the bowl and let the flap cover more of it.|M162 262Q197 275 188 322L150 344 M119 288Q179 282 157 332|
88|Half blink|Bring the upper lid halfway down. Hold both corners still while the middle moves.|M62 307Q193 270 338 282|Closed lid|Carry the upper lid all the way down until it meets the lower one. Keep both corners fixed.|M62 307Q216 393 338 282|
89|Thin shelf|Draw the two lower curves close together. The space between them is the thin top of the lower lid.|M62 307Q210 391 338 282 M86 323Q211 390 321 304|Looking down at the shelf|Look down at the lid. Spread the lower curves apart so more of the top surface shows.|M62 307Q210 391 338 282 M80 342Q219 432 322 321|
90|Resting gaze|Let the upper lid cover a little of the colored circle. Keep the pupil, the dark center, visible.|M142 252Q139 336 198 337Q261 335 258 250 @200,288,24,24|Startled gaze|Raise the lid to expose more of the circle. Leave the pupil the same size.|@200,291,48,48 @200,291,24,24|M57 291Q201 149 343 291Q201 406 57 291
91|Outer fan|Group the long lashes near the outside of the upper lid. Fan their tips apart.|M267 248L286 216 M293 258L325 230 M314 274L351 260|Lower clusters|Along the lower lid, leave spaces between short groups. Aim them down and outward.|M253 325L263 341 M282 314L295 335 M306 301L322 315|M83 294Q184 194 317 290Q214 373 83 294
92|Look right|Slide both irises, the colored circles, toward the character’s right ear. Look for more white on the opposite side.|M65 281Q56 331 108 312Q132 303 113 263 M243 276Q228 318 273 315Q303 309 286 263|Look down|Lower both irises toward the bottom lids. Leave more white above them.|M91 280Q116 253 140 281L137 310L89 313Z M260 281Q284 253 309 280L309 313L263 310Z|
93|Far target|Imagine looking past the end of the street. Keep each pupil a similar distance from its side of the nose.|M87 266Q71 322 119 317Q149 310 134 266 M266 266Q251 310 281 317Q329 322 313 266|Close target|Look at a finger just in front of the nose. Bring both pupils toward the middle.|M115 264Q101 322 145 309Q167 299 158 278 M242 278Q233 299 255 309Q299 322 285 264|
94|Hidden crease|Tuck most of the fold above the eye under the brow. Keep only a short piece visible.|M54 277Q94 239 132 250 M269 250Q306 239 346 277|Higher fold|Lift the fold above the lashes. Leave a wider band of skin between the two lines.|M45 266Q104 186 177 256 M223 256Q296 186 355 266|
95|Window reflections|Place a broad patch of light on the same side of both eyes, like a window reflected in glass.|M87 275H106V292H87Z M267 275H286V292H267Z|Narrow strip light|Replace the broad reflection with a thin strip of light. Give the two strips a matching slant.|M105 268L112 301 M283 268L290 301|
96|Three-quarter bridge|Turn the nose partway. Lead one edge of the bridge toward the tip and show a narrow side beside it.|M169 118L147 305L245 358L276 309L220 114 M219 114L245 358|Side plane|Look from the side. Follow the outside of the bridge down to the projecting tip.|M154 113L263 285L309 309L203 354L134 314|
97|Soft tip|Continue down the bridge into one smooth round nose tip.|M137 317Q196 247 253 317Q201 390 137 317Z|Split tip|Keep the bridge steady. Put a small hollow between the two rounded halves of the tip.|M141 321Q167 273 197 312Q223 276 250 318L221 359L198 351L171 361Z|
98|Near wing|Draw the two rounded sides of the nose. Make the near one wider and tuck the far one behind the tip.|M162 303Q56 313 112 382L194 381 M262 311Q300 335 273 363|Profile wing|Look from the side. Of the two wings, show only the near one clearly beside the opening.|M234 305Q115 290 134 363L211 374|M184 120L274 312L207 356
99|Seen from above|Look down at the tip. Hide most of the nostrils and leave a short divider between them.|M131 367Q160 349 186 369 M207 369Q233 349 260 367|Seen from below|Look up under the nose. Widen both openings and show more of the divider between them.|M105 362Q155 287 185 378L197 416L220 378Q254 287 293 362|
100|Tight seam|Press the lips together. Keep the seam, the line where they touch, almost straight.|M65 306L165 299L199 305L235 299L335 306|Resting seam|Relax the lips. Bow the seam gently down between the corners.|M62 292Q156 307 196 319Q245 304 337 292|
101|Turn left|Turn the mouth left. Slide the dip in the top lip and the short groove under the nose together.|M64 307L217 237L249 254L270 245L333 302 M217 237L220 173 M270 245L260 181|Turn right|Turn the mouth right. Move the groove toward the left edge of the page and shorten that half of the lip.|M67 302L130 245L151 254L183 237L336 307 M130 245L140 181 M183 237L180 173|-
102|Soft shadow|Leave a short soft shadow beneath the middle of the lower lip. Keep the chin separate.|M137 381Q204 403 264 379|Projected lip|Push the lower lip forward. Widen the shadow beneath it and give the upper edge a clearer turn.|M108 379Q198 435 292 379Q207 406 108 379Z|
103|Quiet grin|Lift the mouth corners slightly. Leave a narrow band of teeth between the lips.|M77 300Q196 345 323 300Q196 381 77 300Z|Open laugh|Drop the lower jaw into a laugh. Keep the top teeth high and open a darker space below them.|M64 265Q199 323 336 265Q199 509 64 265Z M90 303Q202 365 310 303|-
104|Quiet smile|Turn the mouth corners up a little and let the cheek lift the lower lid just slightly.|M112 291Q145 281 174 292 M226 292Q255 281 288 291 M151 379Q200 407 249 379|Eyes-only laugh|Imagine laughing hard. Push the cheek up until each eye is a narrow curve.|M100 284Q146 229 180 282 M220 282Q254 229 300 284 M111 311L168 301 M232 301L289 311|
105|Disappointment|Raise the inner ends of the brows just a little. Let the mouth corners fall.|M103 242L175 225 M225 225L297 242 M155 395L245 394|Grief|Pull the inner ends higher toward each other. Give the mouth a deeper downward bend.|M90 260Q148 251 181 205 M219 205Q252 251 310 260 M134 412Q200 351 266 412|
106|Restrained glare|Lower the brows toward the nose. Tighten the mouth into a short closed line.|M101 228L179 248 M221 248L299 228 M150 394H250|Shout|Keep the brows low and close together. Open the mouth wide below them.|M86 200L183 265 M217 265L314 200 M139 407Q200 320 261 407L230 426H170Z|
107|Notice|Lift the brows slightly. Let the eyes open while the chin stays close to its usual position.|M101 223Q145 188 177 222 M223 222Q255 188 299 223 @200,390,19,11|Gasp|Raise the brows farther. Drop the chin and leave a round opening for the gasp.|M94 202Q141 144 183 201 M217 201Q259 144 306 202 @200,391,33,44|
108|Shock|Open the eyes wide and let the mouth hang in a loose oval.|M101 220Q139 175 175 219 M225 219Q261 175 299 220 @200,392,24,37|Alarm|Keep the eyes open but stretch the mouth sideways as if taking a sudden breath.|M93 244L156 211L183 225 M217 225L244 211L307 244 M122 402Q198 343 278 402L246 413H154Z|
109|First wrinkle|Add one small fold beside the nose. Pull up the nearest corner of the upper lip.|M166 321Q200 301 234 321 M143 386L187 371L253 388|Strong recoil|Wrinkle the nose more deeply. Raise that lip corner until the cheek crowds the lower lid.|M151 308Q202 268 244 308 M162 326Q202 298 236 326 M133 381L164 351L211 376L263 394|
110|Doubt|Keep a raised brow over one eye and a level mouth. Let the other eye narrow.|M99 240L173 243 M219 227Q262 166 303 214 M148 395H252|Crooked smile|Keep the raised brow and lift just one corner of the mouth into a crooked smile.|M99 240L173 243 M219 227Q262 166 303 214 M142 395L215 392L274 365|
111|Hold it in|Press the lips together. Add a tiny crease in the chin and a thin line of water at the lower lid.|M104 247L179 221 M221 221L296 247 M143 392L198 388L257 392 M181 402H219|Losing composure|Let the lips start to part and the chin bunch up. Lift the inner ends of the brows.|M97 255L182 205 M218 205L303 255 M132 409Q198 350 268 409 M166 413Q199 390 234 413|
112|Narrow jaw|Keep the temple width fixed. Notice where the jaw turns inward early toward a small chin.|M79 245L142 386L199 455L258 386L321 245|Broad jaw|Use the same temple width. Delay where the jaw turns inward and leave a broader chin.|M79 245L91 399L148 454H252L309 399L321 245|@200,233,128,136
113|Uneven brows|Use the center line to keep the head upright. Give the two brows a slightly different slope.|M103 221L172 235 M225 235L299 245 M157 375L251 393|Reflected portrait|Reverse the slope as if looking in a mirror. Keep the center line upright.|M101 245L175 235 M228 235L297 221 M149 393L243 375|
114|At rest|Relax the mouth and place a gentle curve on the cheek beside the nose.|M165 343Q139 354 145 372 M235 343Q261 354 255 372|Full smile|Raise the corner of the smile and let the cheek push up into a stronger fold.|M166 324Q111 339 116 396 M234 324Q289 339 284 396 M133 356Q200 427 267 356|
115|Fine creases|Start near the outside corner of the eye. Use a few fine marks that spread apart.|M104 281L87 279 M109 293Q138 311 169 297 M291 293Q262 311 231 297 M296 281L313 279|Folded smile|Lift the cheek into a smile. Bunch the short folds near the corner and follow the lower lid with a longer curve.|M103 278L78 262 M104 283L73 290 M103 293L82 310 M111 306Q142 329 171 305 M289 306Q258 329 229 305|
116|Low hairline|Draw a low curve across the forehead. Compare the height of its center with both temple corners.|M84 258L118 197Q197 163 282 197L316 258|Deep temples|Take the hairline back at the temple corners. Leave a lower point at the center.|M84 258L111 157L149 124L199 188L251 124L289 157L316 258|
117|Cropped cut|Hug the top of the skull with a short haircut. Leave a small gap above the crown.|M68 277Q57 87 198 87Q343 87 332 277|High crown|Lift the hair well above the crown. Keep the skull the same size underneath.|M39 285C-8 43 143 12 235 39Q386 45 356 274|
118|Part on right|Start the part, where the hair separates, on the right. Sweep the larger group to the left.|M117 177Q120 109 181 79L161 119 M142 119Q203 77 294 147|Part on left|Move the part to the left. Reverse which group travels farther across the head.|M283 177Q280 109 219 79L239 119 M258 119Q197 77 106 147|face
119|Short fringe|Group the bangs into a few short spikes. End them at slightly different heights.|M113 121L112 198L153 167L161 213L209 164L242 190L268 125|Side fringe|Sweep the spikes across the forehead toward one side. Let the leading group grow longer.|M286 119Q143 107 75 281L161 216L151 249Q250 190 286 119|face
120|Over the shoulder|Bring the hair in front of the shoulder. Keep the hair edge continuous where the two cross.|M119 72Q109 296 180 334L322 408Q169 393 128 348L74 88|Behind the shoulder|Tuck the hair behind the shoulder. Stop the lock at the shoulder edge and pick it up again below.|M119 72Q122 201 209 328 M77 88Q88 268 139 376|M61 458Q145 276 342 339
121|Tight waves|Make several close turns along the lock. Carry the second edge around each bend.|M135 84C335 173 19 242 234 317S68 428 221 499 M209 71C389 161 106 241 280 304|Relaxed waves|Spread the turns farther apart. Give each wave a longer stretch before reversing direction.|M127 91C281 174 87 312 234 495Q209 380 258 254Q301 141 127 91|
122|Loose ribbon|Leave large openings between loops. Stop the hidden edge at each crossing.|M105 107C347 108 344 281 133 264 M113 204Q257 219 273 375Q269 444 160 463|Tighter ribbon|Bring the loops closer together. Leave out a longer piece of the hidden edge.|M125 86C347 108 319 213 124 188 M112 146C314 166 321 318 129 289 M112 240Q323 290 181 444|
123|Stretched coil|Pull the turns down the page, leaving tall gaps between them.|M103 66C346 195 100 274 134 189S356 289 133 416Q119 336 227 489|Released coil|Let the coil spring back. Compress the turns so the tip sits closer to the root.|M120 163C287 132 311 252 179 221S207 136 238 246S102 297 174 261Q282 233 203 370|
124|High volume|Build the big clumps above the skull. Leave more room above the head than beside the ears.|M68 274Q15 213 62 145Q43 73 144 73Q176 7 252 49Q354 41 339 134Q391 207 334 274|Wide volume|Keep the skull fixed. Spread the clumps outward beside the ears.|M77 332Q2 323 36 250Q-5 164 91 158Q119 57 210 78Q303 58 318 139Q399 154 362 235Q402 318 333 333|
125|Tight twist|Cross the strands frequently and keep the twist narrow down to the tip.|M141 111C291 152 132 234 140 165S283 270 136 321S234 302 165 450|Loose tip|Separate the strands near the tip. Leave more room between the last crossings.|M141 111C291 152 132 234 140 165S283 270 136 321Q74 379 202 506|-
126|Over the shoulder|Bend the center seam of the braid over the shoulder. Alternate each crossing along that bend.|M242 118L299 181L214 215L177 168Z M214 215L271 212L222 298L157 251Z M157 251L222 298L122 342L78 303Z M122 342L88 425L64 348|Short braid|Shorten the center seam. Fit fewer crossings between the root and the tie.|M148 158L245 168L266 220L175 249Z M175 249L266 220L218 311L134 279Z M134 279L218 311L180 399Z|-
127|High tie|Gather the hair at a high tie. Pull the roots upward and spread the puff above it.|M93 223Q107 102 222 90 M295 209Q304 127 222 90 @227,67,73,49|Low tie|Move the tie down behind the neck. Sweep the hair behind the ears toward it.|M100 182Q161 214 310 295 M240 128Q294 178 310 295 @326,342,55,61|
128|Start the turn|Start a quick head turn. Keep the tie against the skull while the tail trails behind.|M284 146Q380 93 368 354L321 285Q354 174 284 146|Stop and swing|Stop the head. Let the loose tail swing past the tie in the direction the head was moving.|M284 146C187 97 159 24 41 124Q165 71 284 146|
129|Reverse gust|Sweep the tips sideways with the new gust. Leave the roots attached to the head.|M244 136Q281 87 378 103L276 166 M214 118Q300 139 361 228|Wind dropping|Turn the tips down as the breeze fades. Keep a little of the sideways bend near the ends.|M244 136Q343 158 363 302L294 222 M214 118Q313 153 303 375|
130|Trimmed|Start under the groove between nose and lip. Sweep short groups out toward each mouth corner.|M198 346L146 353L129 374L191 364Z M202 346L254 353L271 374L209 364Z|Swept outward|Keep the groove clear and carry longer groups past the corners toward the cheeks.|M198 347Q84 335 73 312Q53 402 198 366 M202 347Q316 335 327 312Q347 402 202 366|
131|Short beard|Follow the chin with a close beard. Turn the short strokes under the jaw.|M90 306L158 371L200 396L242 371L310 306L262 427L200 469L138 427Z|Talking in profile|In side view, open the mouth. Drop the chin and carry the beard down with it.|M121 274L249 366L302 350L286 426L221 495L126 397Z M248 333L293 339|
132|Touch index|Bring the thumb across to the index finger. Round the soft pad at its base.|M239 377Q185 298 226 206L262 202L273 321Z|Touch little finger|Reach the thumb toward the little finger. Roll its base farther across the palm.|M239 377Q146 379 100 238L136 216L261 310Z|
133|Open hand|Open the hand flat. Round the soft pad opposite the thumb along the outer edge.|M90 229Q130 312 149 380L118 381|Cupped palm|Cup the hand as if holding water. Bring the outer pad toward the thumb.|M93 229Q191 244 172 377L121 381|
134|Open creases|Leave broad spaces between the shallow arcs across an open palm.|M105 242Q167 234 239 279 M114 305Q178 327 228 290|Closing hand|Start closing the hand. Bring the short arcs closer together near the bending fingers.|M110 261Q165 235 228 276 M117 283Q176 303 216 274 M134 297L172 301|
135|Thumb side|Draw the wrist toward the thumb side. Keep that edge short and lengthen the opposite one.|M120 380L207 492 M231 396L281 446 M146 410L233 400|Little finger side|Tip the wrist toward the little finger. Reverse the crowded side while keeping the wrist attached to the forearm.|M120 380L64 457 M231 396L163 503 M112 397L197 417|
136|Bent fingertip|Divide the finger into three sections. Bend just the last one, the part with the nail.|M92 439V257L175 155L271 167L269 221L212 222L173 277V439 M92 257L173 277 M175 155L212 222|Tight grip|Curl all three sections around a handle. Tuck the last one back toward the palm.|M79 445V226L221 158L301 249L266 293L201 237L155 273V445 M79 226L155 273 M221 158L201 237|
137|Three-quarter nail|Turn the fingertip partway. Narrow the nail on its far side and keep the finger round.|M181 173Q159 93 225 122L239 182Q217 198 181 173Z|Profile nail|Look directly from the side. Reduce the nail to a thin edge above the finger pad.|M218 120Q250 137 244 180L232 182Z|
138|Relaxed knuckle|Let the finger rest with a slight bend. Space the folds loosely across the joint.|M156 206Q195 217 239 205 M152 331Q201 341 246 331|Compressed knuckle|Bend the joint deeply. Pack the short folds close together on the inside.|M144 208Q204 237 246 209 M151 219L205 237L235 224 M165 239L202 249|
139|Middle finger extended|Straighten the middle finger. Lead a long ridge from its knuckle back toward the wrist.|M180 211L167 426 M204 211L189 426|Index raised|Raise the index finger instead. Aim its ridge toward the wrist and soften the neighboring lines.|M252 221L217 423 M266 232L231 423|M81 181L294 174L262 432H141Z
140|Small pinch|Bring the thumb and fingertip together as if picking up a seed. Leave a tiny gap.|M79 416Q9 163 213 171L217 208Q129 206 127 297 M223 210Q286 186 320 262L244 397|Wide pinch|Open a larger gap as if picking up a cork. Move the thumb from its base.|M79 416Q9 163 193 136L200 169Q129 206 127 297 M276 232Q323 204 340 293L244 397|
141|Thin handle|Wrap the fingers around a narrow cylinder, like a pencil. Let the tips curl well around it.|M165 98L158 488 M219 98L212 488 M132 208L259 187L259 243L135 261 M135 261L255 243L248 304L137 324|Wide handle|Imagine a thick flashlight. Bend the fingers around the wider cylinder and leave the grip more open.|M112 92L103 493 M281 92L272 493 M91 203L244 190L247 239L94 257 M94 257L239 239L237 304L97 319|
142|Head-on fist|Aim the fist at us. Line up the knuckles and fold the thumb over the curled fingers.|M55 206L151 175L253 181L337 217L311 359L92 359Z M118 332L187 255L288 281L244 327Z|Knuckles turned|Turn the fist partway. Shorten the far side of the knuckle row and carry the thumb with it.|M109 177L232 204L298 278L233 402L97 344Z M97 304L189 252L220 314L151 353Z|
143|Fan open|Spread the fingers like a fan. Open the widest gap beside the thumb.|M65 344L33 246L117 269L78 131L155 219L168 82L214 209L291 121L265 279L354 227L268 398Z|Fingers closing|Bring the fingers back together. Narrow the gaps but leave the thumb separate.|M113 379L69 207L111 236L104 140L155 211L164 103L212 192L244 149L246 299L312 239L266 392Z|
144|Both ankles|Compare the bones on both sides of each ankle. Place the inner ankle bump higher.|M39 199L27 286L46 319 M151 199L159 251L136 294 M249 199L241 251L264 294 M361 199L373 286L354 319|One foot turns|Turn one foot outward. Keep the inner ankle higher even when part of it disappears.|M45 201L39 292L67 314 M122 184L141 255L126 282 M249 199L241 251L264 294 M361 199L373 286L354 319|
145|Second toe leads|Use the second toe as the leading tip. Step the others back in a curve.|M79 306L86 421Q114 469 147 445L157 477L197 472L239 431L273 407L293 365|Even toe line|Bring the biggest toes closer to the same length. Flatten the curve through the leading tip.|M79 306L86 428L147 447L198 447L239 438L273 411L293 365|
146|Rolling down|Keep the heel on the floor. Roll the forefoot, the front part of the foot, toward the ground.|M72 308Q61 445 143 413L343 361L304 306L181 281 M39 419H365|Full contact|Set the heel and forefoot down together. Leave only the arch above the floor.|M72 308Q61 432 143 419H343L316 352L181 281 M39 419H365|
147|Flexible sole|Lift the heel. Bend the sole just behind the toes and keep the front flat.|M71 265L121 233L253 383L342 413L329 441L231 441Z M238 390L257 440|Rigid boot|Tip a stiff boot forward. Keep the sole straighter so more of it lifts together.|M83 165L160 162L169 304L343 389L332 440L61 343Z|M40 441H367
148|Short stride|Keep the landing heel a short distance ahead of the hips. Leave the back toes on the floor.|M210 128L193 289L263 525L302 518 M193 289L103 499L143 525|Long stride|Spread the feet farther apart. Reach the heel well ahead of the hips.|M219 143L192 316L316 525L363 499 M192 316L34 485L78 525|
149|Light step|Place the hip only slightly lower than at contact. Let the knee bend a little over the front ankle.|M222 140L192 297L277 399L278 525 M192 297L122 437L78 525|Heavy step|Sink the hip lower over the front ankle. Bend the knee more deeply.|M240 191L189 349L321 404L278 525 M189 349L137 421L78 525|
150|Front view|Face the walker toward us. Line up the planted leg under the body while the free knee comes forward.|M192 113L190 291 M144 286L239 295 M144 286L183 525L138 525 M239 295L249 387L218 462|Three-quarter pass|Turn the walker partway sideways. Keep the planted leg long and shorten the shin pointing toward us.|M205 116L183 287 M147 278L226 297 M147 278L174 525L229 525 M226 297L284 369L190 455|
151|Jog|Keep a small forward lean. Raise the leading knee just enough for both feet to clear the ground.|M213 132L191 295L286 351L237 488L287 492 M191 295L137 424L49 388|Sprint|Increase the forward lean and drive the knee higher toward the chest. Fold the back leg sharply.|M302 131L166 298L305 272L284 425L340 433 M166 298L90 411L49 287|M32 525H368
152|Small hop|Dip a little and swing the arms just behind the hips as if hopping over a puddle.|M220 151L166 321L236 405L181 519 M185 205L128 317|Long jump setup|Crouch deeper and swing the arms farther back to prepare for a longer jump.|M292 251L112 361L267 407L181 519 M229 276L46 308|
153|Vertical takeoff|Reach straight up. Follow the push from toes through hips toward the raised hands.|M208 102L189 292L181 478L209 519 M202 147L250 39|Forward leap|Lean ahead of the toes. Angle the push forward toward the landing place.|M329 193L189 328L59 494L103 519 M261 239L371 134|
154|Tucked apex|At the top of the jump, fold the knees close to the hip and tuck the feet underneath.|M209 121L143 245L269 210L169 324 M143 245L214 209L111 295|Opening out|Keep the hip high. Start opening the knees and reaching the feet toward the landing.|M235 119L157 263L277 281L338 397 M157 263L68 360L39 264|
155|Soft landing|Lower the hips as the feet touch. Bend the knees to cushion the landing.|M275 272L121 371L266 419L211 519 M222 301L354 338|Stiff landing|Keep the hips higher and bend the knees less. Show a more abrupt stop.|M219 114L184 295L228 403L211 519 M209 172L312 270|
156|Light push|Stand close to the door. Let the arms do most of the work and keep the rear foot near the body.|M337 75V533 M259 123L221 318L154 520 M246 202L337 211|Stuck door|Move the rear foot back and lean into both palms as if the door is stuck.|M337 75V533 M292 208L147 336L30 520 M238 235L337 226 M147 336L252 417L229 520|
157|Slack rope|Let the rope sag in the middle. Keep the person fairly upright before the pull.|M128 129L154 318L197 517 M132 184L231 271Q304 359 374 269|Taut rope|Draw the rope tight between the hands and the load. Lean the body away from the load.|M74 188L174 327L303 517 M111 225L219 257L374 269|
158|Empty case|Let the empty case hang beside the thigh. Keep the chest roughly over the hips.|M198 106L199 300L204 515 M247 170L276 366 M241 366H321V478H241Z|Loaded case|Put the same case in the same hand. Shift the chest away as if the case were full of books.|M127 113L185 300L205 515 M206 189L278 382 M243 382H323V494H243Z|
159|Windup|Draw the fist back. Turn the shoulder angle away from the target while keeping the hips braced.|M142 211L252 146 M122 326L254 292 M142 211L75 247L162 167 M193 179L187 309|Contact|Extend the striking hand. Turn the shoulder angle toward the target with the hips following the push.|M130 139L264 213L377 186 M128 324L239 291 M195 176L181 307L82 517|
160|Elbow pivot|Hold the elbow still as the pivot, the point the arm turns around. Swing the hand around it.|M193 332L69 276 M193 332L195 196 M193 332L318 279|Wider arc|Keep the same pivot. Use a longer reach and let the hand travel along a wider curve.|M193 332L43 228 M193 332L195 150 M193 332L344 231|@193,332,12,12
161|Braking|Imagine a car slowing down. Start with wide gaps between the marks and finish with tiny ones.|M51 270V330 M151 270V330 M228 270V330 M282 270V330 M313 270V330 M326 270V330|Speed up then stop|Begin with small gaps. Open them in the middle, then close them again as the movement stops.|M51 270V330 M67 270V330 M122 270V330 M241 270V330 M302 270V330 M321 270V330|M32 300H365
162|Trailing scarf|Imagine someone starting to run. Anchor the knot at the neck and sweep the scarf behind.|M201 162Q121 181 37 125L66 185Q121 223 201 187Z|Overshoot|Imagine a sudden stop. Keep the knot fixed and carry the loose end forward past the neck.|M201 162Q276 114 356 188L324 238Q279 165 201 187Z|@200,109,40,50 M200 159V430
163|Quick damping|After the first big bounce, reduce the peak heights quickly. Finish near the resting line.|M37 414Q78 127 150 304Q202 377 251 303Q279 277 353 300|Loose rebound|Let the object keep bouncing. Reduce the peak heights slowly over several swings.|M37 414Q78 42 150 304Q202 491 251 303Q279 169 353 300|M32 300H365
164|Split a face|Split the face into a broad lit area and a dark area. Follow the outer edge of the shadow.|M194 133L172 275L219 343L194 450|Narrow rim|Leave just a thin strip of light along the outer edge, as if the lamp were behind the head.|M301 179Q357 300 247 429|face
165|Vertical strip|Divide the height into fifths, five equal parts. Draw four divisions straight across the upright strip.|M123 93H277V493H123Z M123 173H277 M123 253H277 M123 333H277 M123 413H277|Turn the strip|Tilt the strip. Measure fifths along the long side and slant all four divisions with the short edge.|M79 177L282 75L336 402L133 504Z M90 242L293 140 M101 308L304 206 M112 373L315 271 M123 439L326 337|
166|Sleeve in half tone|Leave room for light between the strokes. Follow the bend of the sleeve with each line.|M129 165L109 302 M169 165L149 302 M209 165L189 302 M249 165L229 302 M289 165L269 302|Shadow side|Move the marks closer together on the side away from the light. Keep their curve consistent.|M129 165L109 302 M169 165L149 302 M201 165L181 302 M225 165L205 302 M242 165L222 302 M253 165L233 302 M262 165L242 302|M87 141L114 360Q200 390 286 360L313 141
167|One direction|Lay one set of slanted lines over the shaded part. Keep a little white space between them.|M89 200L241 398 M123 200L275 398 M157 200L309 398|Cross the shadow|Cross the first strokes with a second set. Cover only the darkest area of the shaded part.|M115 346L214 244 M139 377L243 269 M174 402L269 302|M75 179H325V422H75Z
168|Lamp on right|Imagine a lamp on the right. Bend the boundary between light and dark around the left of the ball.|M104 184Q125 355 298 378|Lamp above|Move the lamp overhead. Curve the boundary across the lower part of the ball.|M64 304Q199 425 334 304|
169|Round cheek|Round the shadow band slowly around the cheek. Spread the change in darkness across a wide area.|M117 267Q182 311 131 365 M126 258Q201 303 143 363|Sharper cheek|Narrow the shadow band where the cheek turns sharply toward the side of the face.|M112 267L182 313L139 365 M119 256L194 310L147 370|face
170|Bright table|Leave a brighter strip along the underside where a pale table sends light back up.|M114 380Q195 462 306 367 M121 356Q195 424 288 350|Dark table|Darken the underside above a dark table. Leave less space for the weak reflected light.|M137 396Q195 438 282 388|ball
171|Polished surface|Use a small reflection with a sharp edge, like a lamp reflected in a polished bead.|@149,222,14,12|Soft reflection|Make a broad reflection. Soften the edge as if the same bead had a dull finish.|M104 237Q138 149 214 189 M119 256Q170 199 213 205|ball
172|High lamp|Place the light source high above the object. Project a short shadow near its base.|M144 61L45 393 M144 61L267 393|Low lamp|Lower the light source toward the tabletop. Stretch the shadow farther across it.|M37 202L372 389 M37 202L142 371|
173|Flat shoe|Plant the heel and the ball of the foot, the pad behind the toes. Darken both points of contact.|M76 377Q102 389 138 377 M226 377Q276 383 337 377|Heel lifted|Lift the heel. Leave the darkest patch under the ball of the foot where it still touches.|M248 377Q288 386 337 377|M44 378H359
174|Hand close to wall|Imagine the hand just in front of a wall. Keep the soft edge around the shadow narrow.|M69 240L155 189L291 301L201 383Z M59 242L154 177L305 302L199 395Z|Hand farther away|Move the hand away from the wall. Widen the soft edge and let the finger shadows blend.|M69 240L155 189L291 301L201 383Z M30 243L154 127L364 306L196 448Z|-
175|Shoulder disappears|Let the shoulder fade into the dark background. Carry the visible edge only as far as the collar.|M148 119L147 254L66 305 M251 119L251 254L331 305|Recover the collar|Bring back a short bright edge at the collar. Leave the rest of the shoulder in shadow.|M148 254L197 357L251 254 M100 309L171 402 M301 309L226 402|@200,162,75,94
176|Low brow shadow|Use a low lamp. Keep the shadow depth small between the brow and upper eyelid.|M99 249Q142 215 180 253L169 260L109 258Z M220 253Q258 215 301 249L291 258L231 260Z|High lamp|Raise the lamp. Increase the shadow depth so the brow casts farther down over the eye.|M99 234Q142 200 180 239L173 282L106 277Z M220 239Q258 200 301 234L294 277L227 282Z|
177|Short tip|Give the nose a short projection, the distance it sticks out. Keep the shadow close to its tip.|M201 312L230 348L202 344Z|Long tip|Increase the projection. Carry the shadow farther across the cheek in the same direction.|M201 291L275 363L202 344Z|
178|Small triangle|Close the gap between the nose and cheek shadows. Leave a tiny patch of light below the eye.|M239 290L277 281L260 321Z|Broad triangle|Separate the shadows a little more. Widen the triangular patch of light on the cheek.|M212 295L302 269L269 361Z|
179|Phone at center|Imagine a glowing phone under the chin. Send the shadow of the nose upward between the eyes.|M142 308L198 255L258 308L199 282Z M148 409Q197 362 251 409|Phone at right|Move the phone to the right. Shift the shadow of the nose upward and toward the left.|M111 288L174 247L221 316L167 288Z M128 399Q141 351 214 394|
180|Cheek transition|Spread the change from light to dark over a broad curve on the cheek.|M116 263Q169 302 128 358 M128 256Q181 292 145 347 M144 248Q195 279 160 341|Nose edge|Make a sharper change where the nose blocks light from reaching the skin beside it.|M196 279L229 337L190 342Z|face
181|Short cut|Break the highlight, the bright stripe on the hair, into short pieces across the cut.|M92 174Q209 133 308 173 M103 208L153 185L176 204L228 178L274 194L309 201|Long side sweep|Tilt the highlight along the longer sweep of hair. Keep the bright pieces on one path.|M86 244Q208 149 287 135 M94 273L157 226L173 235L220 184L244 191L304 146|face
182|Narrow reflection|Put a narrow bright reflection beside a dark strip on the metal.|M156 120L145 445H175L184 120Z|Broad reflection|Give the reflection more width. Keep a firm edge against the dark side.|M116 120L124 445H226L275 120Z M283 120L256 445|M85 120L112 445Q200 469 288 445L315 120Z
183|Sleeve crosses body|Follow the arm through the thin cloth. Keep its edge visible under the overlap with the body.|M62 202L112 132L345 315L298 388Z|Overlap patch|Darken just the overlap where two layers cross. Let the single layers stay lighter.|M138 151L247 237L232 337L105 237Z|M140 110L99 447H283L248 110Z
184|Round graphic eyes|Round the upper edge of each eye. Leave room below it for a large colored circle.|M88 271Q123 177 182 258 M218 258Q277 177 312 271|Angular eyes|Straighten part of the upper edge and turn it sharply at the outer corner.|M84 226L173 252L156 263 M227 252L316 226L244 263|
185|Nose in profile|Let the nose tip stick out past the face in side view. Use one clear change of direction.|M278 256L335 318L281 332 M263 324L280 326|Turned nose|Turn the face toward us. Move the tip inside the cheek outline and use a shorter mark.|M233 291L266 327L228 335 M207 331L222 333|face
186|Tense seam|Bring the lips together. Pull the corners sideways and leave a tiny break in the middle.|M141 388L185 386 M216 386L259 389 M176 400H226|Laugh|Raise the corners and open a dark shape between the lips for a laugh.|M135 360Q201 384 265 360Q209 457 135 360 M164 389H238|
187|Miniature coat|Keep the oversized head. Fit a short coat and two small legs underneath it.|M167 202L123 344L260 344L228 202 M147 344L126 417H172L185 344 M221 344L231 417H274L250 344|Super compact|Use the same head again. Shorten both the coat and legs so the face takes up more of the figure.|M169 202L133 283H258L226 202 M141 283L138 327H184L193 283 M214 283L226 327H260L248 283|@200,129,87,83
188|Short taper|Begin thick and narrow quickly to a sharp tip. With a mouse, outline the small wedge.|M92 360Q114 224 272 201Q151 250 92 360Z|Long taper|Start narrowing earlier. Travel farther before the stroke reaches its thin tip.|M68 485Q95 154 344 103Q147 199 68 485Z|
189|Front arm|Reinforce the edge of the front arm at the overlap with the body.|M51 238L306 370 M89 187L340 321|Broken rear edge|At the overlap, stop the line behind the arm and resume it on the other side.|M127 386L185 308 M240 264L298 186 M182 411L242 339 M289 287L347 212|
190|Dark collar|Group the folds into one dark collar below the face. Leave a clear edge under the chin.|M101 275L172 363L148 468L41 380Z M299 275L228 363L252 468L359 380Z|One-sided shadow|Move the large dark patch to one side of the face. Leave the opposite eye in the light.|M106 220L195 279L245 422L62 335Z|@200,185,86,106
191|One midtone|Use one middle gray beside the diagonal boundary, the slanted edge between near and far shapes.|M53 192L353 337V437H53Z|Deep foreground|Give the nearer shape a darker gray. Follow the same diagonal boundary.|M53 333L166 234L351 383V437H53Z|M53 107H353V437H53Z
192|Vertical fall|Pull straight lines down with the falling figure. Stagger the ends so the middle stays open.|M102 87V334 M149 143V421 M232 89V271 M299 112V485|Diagonal dive|Slant the lines along the dive. Keep them parallel and vary where their ends stop.|M54 78L193 277 M96 84L315 395 M63 207L254 479 M195 143L360 372|
193|Character’s right eye|Aim each line at an invisible point over the right eye. Stop before touching the eye.|M69 91L112 206 M333 138L194 221 M341 409L189 319 M51 459L102 339|Focus high right|Move the invisible point up and right. Turn every line toward that new target.|M72 127L226 174 M341 74L297 135 M318 456L283 263 M46 413L222 249|
194|Swing up|Draw a clear leading end at the top of the swing. Stretch the trailing edge down behind it.|M59 428Q81 111 305 113L343 159L279 228L162 260L192 198Z|Swing down|Move the leading end to the bottom. Stretch the motion shape back upward.|M60 143Q110 412 311 449L349 386L263 318L166 291L207 352Z|
195|Small contact|Center a small burst on the hit. Alternate a few short and long points.|M169 272L206 166L221 274L315 288L227 317L201 409L181 328L97 302Z|Side impact|Move the hit to the side and extend the spikes farther in the direction of the blow.|M160 262L68 122L229 245L303 169L266 285L374 319L240 329L198 414L169 337L39 355Z|
196|Level crowd|Put the eyes of equally tall people on one horizon. Raise the feet of the farther people on the page.|M83 217V529 M207 217V424 M303 217V351|Shorter foreground figure|Keep the horizon and feet still. Lower the front eye marker to show a shorter person.|M83 292V529 M207 217V424 M303 217V351|M31 217H369
197|Low viewpoint|Look up from below chest height. Widen the near end and shorten the part pointing away.|M144 162L246 162L313 504L68 504Z M100 337L281 337|Ground level|Lower the camera almost to the ground. Enlarge the near end more and let it hide part of the leg.|M176 144L226 144L356 507L37 507Z M125 342L299 342|
198|Mild overhead|Look down a little. Show the shoulder plane, the top surface across the shoulders, behind the head.|M111 131H289L256 501H144Z M96 192L309 192|Steep overhead|Move almost overhead. Show more of the shoulder plane while the head hides part of the chest.|M51 114H349L239 432H161Z M68 169L330 169|
199|Close conversation|Turn the faces toward each other. Leave a narrow empty gap between the noses.|M71 362L142 209L176 241L144 269L158 374 M301 346L264 191L221 218L254 248L233 386|Wider separation|Move the people apart. Widen the empty gap without changing which way the faces point.|M44 422L58 209L109 235L74 264L108 411 M354 412L319 198L285 220L334 262L299 421|
200|Two beats above|Put two short moments above one wide lower panel. Read the top pair from right to left.|M48 105H352V495H48Z M48 269H352 M207 105V269|Two beats below|Start with a wide top panel. Split the lower row into two shorter moments.|M48 105H352V495H48Z M48 314H352 M207 314V495|
201|Speaker on left|Place the words above both people. Aim the balloon tail toward the speaker on the left.|M67 169Q176 77 304 177L274 283L146 284L87 363L103 265Z|Speaker on right|Keep the words clear of the faces. Point the tail toward the speaker on the right.|M67 169Q176 77 304 177L274 253L321 359L242 281L103 265Z|
202|Front strap|Start the strap at the shoulder and cross the chest to the pouch on the opposite hip.|M116 164L271 381 M228 358H300V428H228Z|Back strap|Turn the person around. Start at the same shoulder on their body and follow the strap back to the pouch.|M284 164L129 381 M100 358H172V428H100Z|M101 159H299L268 415H132Z
203|Action dominates|Give the largest area to the movement. Leave a short final panel for the response.|M62 92H338V497H62Z M62 157H338 M62 389H338|Hold the reaction|Keep the same three events. Save the largest area for the character’s reaction.|M62 92H338V497H62Z M62 175H338 M62 253H338|
`.trim().split('\n').map((row,i)=>{
 const [key,a,b,d,e,f,g,h]=row.trim().split('|')
 if(Number(key)!==i)throw Error('Study order '+i)
 const setup=h
 const base=setup==='-'||setup==='dancer'?[]:({face,mask,torso,ball,palm:[palm]})[setup]|| (setup?parseLines(setup):course[i].base)
 const study=(label,text,source)=>({label,text,paths:parseLines(source),base,photo:setup==='dancer',extra:true})
 return [study(a,b,d),study(e,f,g)]
})
function parseLines(raw){
 return raw.replace(/@([\d,]+)/g,(_,numbers)=>oval(...numbers.split(',').map(Number))).split(/(?=M)/).map(p=>p.trim()).filter(Boolean)
}
// Break a stride into the same four events for each leading leg. The farther
// arm and leg are provided, so the student draws only the nearer pair.
const strideReasons=[
 'The near leg catches the body as the far arm swings forward. That opposite swing keeps the chest from turning too far with the hips.',
 'The knee bends under the runner’s weight. Lowering the hip at the same time makes the landing feel soft instead of stiff.',
 'The heel leaves first. Keeping the toe on the ground a little longer shows the last push that sends the hips forward.',
 'The back heel folds up so the foot can swing under the hips quickly. Leave air below both feet to show the runner has left the ground.',
 'The far leg has landed this time. The near knee trails behind, so the near arm must reach forward to balance the landing.',
 'While the far leg carries the weight, the near knee travels underneath the body. Its bent shape lets the foot clear the ground.',
 'The far foot is finishing its push. A high near knee starts the next step before that toe leaves the ground.',
 'The near foot opens out toward the next landing. Compare it with the first frame to see how a flight turns back into contact.'
]
function strideFrames(){
 const frames=[
  ['Contact','Land with the knee slightly bent. The opposite arm reaches forward while the other heel folds up.',188,286,'L252 388L265 514L313 526','L118 397L45 319L31 353','L132 225L203 274','L297 208L347 141'],
  ['Compression','Lower the hip as the knee takes weight. The free knee swings under the body. Keep the sole flat.',193,316,'L261 406L206 526L262 526','L179 433L61 396L52 430','L174 244L245 270','L277 246L338 200'],
  ['Push-off','Extend the planted leg behind the hip. Only the toe still touches. The opposite thigh drives forward.',186,292,'L140 403L87 504L128 526','L303 307L249 415L292 432','L289 214L349 157','L119 218L167 278'],
  ['Flight','Both feet clear the floor. Fold the trailing shin while the leading leg opens for the next contact.',181,268,'L93 355L38 248L17 272','L292 314L307 438L351 454','L301 180L341 115','L123 186L160 245']
 ]
 return [...frames,...frames].map(([label,text,x,y,legA,legB,armA,armB],j)=>{
  const hip='M'+x+' '+y, shoulder='M'+(x+54)+' '+(y-134)
  const front=j<4
  return {frame:j,label:(j+1)+' · '+label+(front?' · Right stride':' · Left stride'),text:text+' Draw the near leg, then the near arm.',
   why:strideReasons[j],
   viewpoint:'Side view',
   strokeNames:[
    ['Leading foot landing','Front knee cushioning the landing','Planted leg pushing off','Heel folding back','Trailing heel lifted','Free knee swinging underneath','Thigh driving forward','Leading leg opening'][j],
    [0,1,6,7].includes(j)?'Near elbow swinging back':'Near arm driving forward'
   ],
   base:['M14 527H386',oval(x+74,y-186,27,36),hip+'l65 -153',hip+(front?legB:legA),shoulder+(front?armB:armA)],
   paths:[hip+(front?legA:legB),shoulder+(front?armA:armB)],extra:true}
 })
}
function strideStrip(current){
 if(current===undefined)return ''
 const cells=strideFrames().map((s,k)=>`<div class="${current===k?'keyPose':''}"><svg viewBox="0 0 400 570">${art(s.base,'#838da0',14)}${art(s.paths,'#3058e8',16)}</svg>${k+1}</div>`)
 return '<div class="strideStrip" aria-label="Eight poses of a running stride">'+cells.join('')+'</div>'
}
// A final clothed character study. The shoulder strap stays on the same
// side as the arm moves. Build each pose in layers before recalling it.
function finishStudies(){
 return [
  ['Ready stance','Start with the jacket. Notice the short hem and diagonal strap. Place the feet wide enough to balance the head.',
   '@201,91,27,36 M183 126H219L248 149L237 264L164 264L150 149Z M163 146L231 229H208V268H249V229H231',
   'M150 149L102 227L127 297L146 290L127 232L158 196 M248 149L301 222L264 282L247 270L271 219L242 184 M164 264L133 373L89 503L136 507L173 400L200 312L229 397L256 507L308 503L269 367L237 264 M91 503L67 525H135V507 M257 507V525H334L308 503'],
  ['Leap across the gap','Lean the same jacket forward. Keep the pouch below the strap. Lift the leading knee and leave air under both shoes.',
   '@263,96,27,36 M233 117L274 145L249 185L193 265L118 216L183 133Z M184 137L203 239L170 229L162 259L198 274L211 243Z',
   'M183 133L94 121L45 194L63 207L111 145L159 166 M249 185L316 216L365 143L347 131L305 187L268 154 M118 216L79 336L34 274L19 308L85 405L155 299L281 259L294 366L330 365L316 205L193 235 M294 366L305 394L358 378L330 365']
 ].map(([label,text,upper,limbs],j)=>{
  const paths=parseLines(upper)
  return [
   {label:label+' · Jacket',text:text.split('. ').slice(0,2).join('. ')+'.',why:j?'The diagonal jacket hem tilts with the jumping body. The strap still starts at the same shoulder, so we recognize the courier.':'The short jacket leaves a clear end point above the legs. Use its hem to remember how high the bag hangs.',paths,base:[],extra:true},
   {label:label+' · Limbs',text:text.split('. ').at(-1),why:j?'The leading knee folds toward the bag while the other leg trails behind. The open space between them shows the distance of the leap.':'The feet spread beyond the jacket on both sides. The courier looks ready to push off in either direction.',paths:parseLines(limbs),base:paths,extra:true}]
 })
}
// Scale SVG coordinates directly. Preserve arc flags and relative offsets.
function comparisonPath(d,j){
  return d.replace(/([a-z])([^a-z]*)/gi,(_,cmd,args)=>{
   const kind=cmd.toUpperCase(),relative=cmd!==kind
   const numbers=args.match(/-?(?:\d*\.)?\d+/g)||[]
   return cmd+numbers.map((value,k)=>{
    const arc=kind==='A',slot=k%7
    if(arc&&slot>=2&&slot<=4)return value
    const vertical=kind==='V'||(kind!=='H'&&(arc?slot===6:k%2===1))
    const shift=relative||arc&&slot<2?0:vertical?6+j*300:104
    return Math.round((Number(value)*.48+shift)*100)/100
   }).join(' ')
  })
}
function comparison(pair){
 const base=['M34 299H366'],paths=[]
 for(const [j,s] of pair.entries()){
  const fit=d=>comparisonPath(d,j)
  base.push(...s.base.flatMap(parseLines).map(fit))
  paths.push(...s.paths.map(fit))
 }
 return {label:'Compare both',text:pair[0].label+' above. '+pair[1].label+' below.',paths,base,extra:true,why:pair[0].text+' '+(pair[0].text===pair[1].text?'Compare the two silhouettes before adding the smaller marks.':pair[1].text)}
}
// Each example answers a different drawing question, even when the shapes repeat.
course[13].steps[0].why='When you draw someone standing still, the egg shows how much room the chest takes up. Later, when they lean to one side, you can tilt that same egg without making their ribs smaller.'
course[13].steps[1].why='Try standing with your weight on one foot. Feel how one hip rises? The top of the box shows that tilt, like a belt. Now you can show which side holds the weight before you draw the legs.'
applications[131][1].base=[head] // The front-facing jaw does not fit the talking profile.
applications[13][0].why='Look at the space between the ribs and hips. On the character’s right, the skin folds as the gap closes. On their left, it stretches. That’s where you’ll put the bunches and smooth areas of a shirt later.'
applications[13][1].why='From the front, you see both hips side by side. From the side, the closer hip hides the other one. That’s why the box looks narrower. The chest sticks out farther forward than the belt.'
// Each row describes the two variations and then the specific comparison.
const poseNotes=`
0|Two bows face the same way, then the third turns back. That reversal can take you from the bulge of a calf into the ankle.|An S lets a back curve out at the ribs and in at the waist without a sharp corner.|Trace each bend in the air. Pick up the pen for separate edges, but change direction midstroke for one flowing edge.
1|Imagine lowering a cup to eye level. Its opening gets flatter even though the cup stays just as wide.|A tilted wrist needs a tilted cuff. Both ends of the oval turn together so the cuff sits squarely on the arm.|Flattening changes how much you see inside the opening. Slanting changes which way the whole opening points.
2|A broader lower shape puts more of the outline near the ground. A standing character can feel firmly planted before you add legs.|The shoulders and hips no longer stack neatly. The open wedge on one side gives the waist room to bend.|Cover the gap with your finger. The widths still suggest a build, but the gap tells you which way the figure leans.
3|The square fits into the tall shape twice. Use the same trick to compare an upper arm with a shorter hand.|Turn the measuring unit sideways to check a span, such as the distance across both shoulders.|The small square stays the ruler. Choose whether to count up or across before comparing two body parts.
4|The corner closest to us moves left, so more of the right face comes into view. Try that when turning a blocky chest.|Imagine a box on a high shelf. The underside becomes visible and hides the top.|A sideways turn changes which wall looks wider. Moving below the box changes which end you see.
5|A forearm narrows toward the wrist. Using different opening sizes shows that change without putting a bend in the arm.|A sleeve can point diagonally. Its openings have to turn with it or one end looks cut at an odd angle.|Check the centers first for direction. Compare the widths next for how quickly the arm narrows.
6|When the character turns right, the nose moves toward the left edge of the page. The crossing gives it a place on the curved surface.|Looking up lifts the front of the eye line. Its ends wrap back down toward the ears.|The crossing works like the nose on a ball. Its sideways position tells you about turning, and its height tells you about nodding.
7|The larger rim interrupts the farther edge. That break lets a viewer tell which end of the arm is closer.|Looking almost straight into a sleeve hides most of its length behind the opening.|Check how much of the long side remains visible. Less side and more end makes the arm point toward you.
8|A planted foot stops the sideways fall. The long back leg makes the push across the page believable.|A bent knee gives the reaching figure a base. The long sweep now carries the eye up to the hand.|Follow the line from foot to hand. Changing its destination changes the action even with the same bent knee.
9|Moving the straight leg under the head frees the other knee to bend without tipping the person over.|A toe can skim the ground while the opposite leg carries most of the weight. That makes the stance look casual.|Hide each foot in turn. The one you need for balance tells you where the weight is.
10|Dropping one shoulder shortens that side of the waist. A shirt would gather into folds there.|Small opposite slopes let a person rest on one leg without looking as though they are bending to pick something up.|Compare the space between shoulder and hip on each side. The bigger the difference, the deeper the bend.
11|One foot must clear the ground to pass the other. A small gap keeps the walker from looking like they are dragging a shoe.|The new leading heel catches the body. The opposite arm swings forward to steady the turn of the chest.|Look at the feet before the arms. One foot in the air means the step is still moving through, while two points of contact mark the change of support.
12|A taller head takes up more of the same height. The hips sit lower, leaving less room for the legs.|Raising the belt gives the legs more space even when the crown and floor stay fixed. This is useful for designing a long-legged character.|Line up the tops of both heads and both floors. The person with the higher belt has longer legs here, even though neither person is taller.
13|A bend closes the gap between ribs and hips on one side. A shirt gathers there and stretches on the other side.|From the side the near hip hides the far hip. The chest projects farther forward than the belt.|In the bend, compare the two sides of the waist. In the side view, compare the front of the ribs with the front of the belt.
14|Imagine looking behind you while your feet stay put. The line down the shirt bends away from the middle of the belt.|Reaching sideways makes one side of the waist longer. Both front guides can still face the same way.|If the chest and belt point in different directions, the person is turning. If they agree, check for a side bend instead.
15|A knee divides the leg into two pieces that can point different ways. The ankle tells you where the lower piece ends.|A sleeve must bend at the elbow. Two short tubes let the hand come back toward the chest.|Knees and elbows both act like hinges. Find the hinge before deciding which way the second piece should point.
16|Shrug toward one ear. The collarbone tips up with the shoulder, leaving less neck visible on that side.|A sideways reach rolls the rounded top of the arm outward. The shoulder has to move with the hand.|In a shrug the shoulder approaches the ear. In a reach it travels toward the hand. Watch which gap closes.
17|Lifting an arm stretches the skin below the armpit. The front fold runs up toward the raised arm.|Pulling the arms apart spreads the chest across the page. The folds now aim out toward the upper arms.|Start at the breastbone and follow the fold. Its direction shows whether the arm went up or out.
18|As the elbow opens, the upper arm and forearm can almost share one long edge. The small bend keeps the joint visible.|Bringing the hand toward the shoulder closes the inside gap and rounds out the front of the upper arm.|The outside point of the elbow stays hard. The soft shapes on the inside move closer together as the elbow bends.
19|A bent knee changes the direction of the leg. The small flat kneecap tells you which way the shin will leave the thigh.|A straighter leg can carry the body while the other bends. Different outlines make their jobs easy to tell apart.|Compare the line from hip to ankle. The farther the knee falls from it, the stronger the bend looks.
20|Turning the jaw inward early leaves a small chin. The upper part of the face looks wider by comparison.|Keeping the sides straight for longer gives the jaw a wider base. It can change a character’s identity without changing the eyes.|Hide the bottom of each face. If the skulls match, the difference you see comes from where the jaw turns inward.
21|A higher nose leaves more room above the upper lip when the mouth stays near its old level.|A longer nose uses more of the lower face. Moving the mouth down preserves a gap below the nose but leaves less chin.|Compare the nose-to-mouth gap and the mouth-to-chin gap separately. Moving one feature changes both relationships.
22|In a side view the nose breaks the outside edge of the face. The far eye disappears behind the bridge.|As the face turns away, the ear becomes easier to see while the cheek hides the features on the far side.|The nose leads when you see the face from the side. As you move behind the head, the ear becomes the better guide.
23|Inner brows that lift toward each other can make a character look worried before you draw the mouth.|Lowering the brows toward the eyes makes the gaze look concentrated. A quiet mouth keeps the effort in the eyes.|Cover the mouths. The distance between the brows and the eyes should already separate worry from concentration.
24|The thumb folds across the palm to meet a finger. Its base takes up space in the middle of the hand.|Lifting the thumb opens a wedge of air beside the index finger. That space makes an open hand easy to read.|The palm stays about the same size. The gap beside the thumb tells you how far the hand has opened.
25|The fingers curl around the same cup. Grouping them keeps the grip round enough to hold it.|As the hand lets go, the index finger can straighten while the others are still curling.|Look at the fingertips. A grip follows one shared surface, while a release breaks that pattern.
26|The flat sole gives a standing character a long stretch of contact with the floor.|The heel rises before the toes leave the floor. Keeping the front down shows the start of a step.|Trace the part of the shoe touching the ground. The shorter contact area shifts the weight toward the toes.
27|The thumb crosses in front of the folded fingers. Its overlap is a quick clue to which side of the fist faces us.|From below, the underside of the palm hides some of the fingers. The lower edge becomes especially important.|Use the nearest edge to choose which lines to stop. A hidden finger can still belong to the fist without a complete outline.
28|A close-fitting shirt follows the ribs and narrows at the waist. Its lower edge helps show the turn of the body.|Loose cloth hangs away from the waist. A wider outline lets you show the same body inside a larger shirt.|Compare the gap between cloth and body. Where the cloth hangs free, gravity matters more than the muscles underneath.
29|A raised shoulder pulls cloth toward one point. Following the folds backward leads you to the source of the pull.|With two places holding the cloth, the fabric stretches between them. The folds now have two destinations.|Count where the lines gather. That tells you how many places are holding the fabric tight.
30|A straight leg lets the fabric hang in long lines. A few bends at the ankle suggest the fabric resting on the shoe.|A deep knee bend stretches cloth across the kneecap and traps extra fabric behind it.|Check the inside of the knee. More short folds there can show a deeper bend even under baggy trousers.
31|A short outer layer leaves part of the shirt visible below it. The two bottom edges tell the viewer which garment ends first.|Closing the jacket hides most of the shirt. The center fastening now shows which way the chest faces.|Look for the edge that interrupts another line. That edge belongs to the garment closest to you.
32|The shoulder slope gives you a direction and the hip width gives you a ruler. Those two checks keep the study tied to the photograph.|Turning the ribs and pelvis into simple shapes gives the pose enough thickness to build clothes over it.|Compare your large shapes with the first short guides. A small mistake in the shoulder angle can move the whole arm.
33|From the side the body looks narrower. Keeping the jacket hem at the same height preserves the character’s proportions.|From behind, the strap still starts at the same shoulder. Its route tells the reader which hip carries the bag.|The side view checks height. The back view checks which side owns each detail. Both help the character survive a turn.
34|A foot out in front catches a moving body. Leaning the chest back makes the stop look sudden.|The chest comes back over the feet once the person can balance again. The pose needs less backward lean.|Drop an imaginary line from the chest to the ground. Its movement toward the feet shows the character regaining control.
35|The shirt edge wraps around the tilted hips. That gives you a place to start the legs under the cloth.|The angle at each knee should continue the pose you set up with the shirt. The feet finish the weight shift.|Check the hem against the tops of the legs. They should agree on where the hips are even when the shirt hides the belt.
36|Looking down brings the chin over the throat. The missing piece of the upper band is hidden by the jaw.|Looking up uncovers the front of the neck. A longer gap below the chin sells the lift.|Keep the shoulders in place and compare how much throat you can see. That change comes from the head tipping.
37|Turning right pulls a long muscle tight on the opposite side of the neck. Follow it from behind the ear to the chest.|Turn left and the clearer diagonal changes sides. Leave the other edge soft so the neck can still look round.|The lower end stays near the middle of the chest. The ear moves, changing the slant of the line between them.
38|At rest the small bump in the throat sits below the jaw, leaving room for it to move.|Swallow and the voice box rises. The short marks move up together, closer to the chin.|Keep the jaw at the same height in both drawings. Moving only the throat marks can suggest a swallow between panels.
39|Facing forward, the hollow between the collarbones sits above the point of a V-neck shirt.|When the chest turns, the hollow moves with the shirt. The farther half of the neckline looks shorter.|Imagine the person looks sideways without turning their body. The neckline should still point to the chest, even if the chin moves.
40|Lift just the left shoulder toward the ear. The outside end of its bony ridge rises while the other shoulder stays low.|Reach both hands straight ahead as if pushing a cart. The ridges move apart as the shoulder blades slide around the ribs.|A shrug changes the height of the shoulder tips. A forward reach changes the space between the blades. Check those distances separately.
41|With the arms hanging, the shoulder blades rest against the back of the ribs. Their tips sit fairly close to the backbone. That gives you a starting distance for the next pose.|As you push forward, each shoulder blade slides around the ribs toward an armpit. The tips move apart even if the hands stay shoulder-width apart.|Compare the space across the back between the two dots. A wider gap can show someone pushing a door even when their hands are hidden on the other side.
42|Let your arms hang down. The long slope from neck to shoulder shows how much of the neck is visible at rest.|Shrug both shoulders toward your ears. The muscle between the neck and shoulder bunches up, hiding some of the neck.|The neck bones stay the same length. It is the rising shoulder line that makes the neck look shorter.
43|Reach out sideways at shoulder height. The blade has already started turning to support the upper arm.|Reach for a high shelf. The bottom tip swings toward the armpit as the shallow cup holding the upper arm turns up.|Follow the bottom tip as the hand rises. Raising the arm alone would leave the shoulder joint facing the wrong way.
44|Bend right as if picking up a bag. The lower edge of the right ribs approaches the belt.|Bend left and the opening below the breastbone tilts the other way. The right side has more room to stretch.|Find the narrow space above the hip. The next shirt fold belongs there, whichever way the chest tips.
45|Reach up and the belly stretches between ribs and belt. The paired muscle strips have more room lengthwise.|Curl toward your knees. The ends of the belly muscles move closer together and their middle looks thicker.|Compare the top and bottom of the strips before drawing any smaller bumps. Their spacing tells you how far the person has curled.
46|The two lines across the stomach divide a long muscle into shorter sections. The break in each line marks the middle of the belly.|When the body turns, the far half looks narrower. Moving the breaks together makes the bands wrap around the belly.|Follow the breaks from top to bottom. They should travel down one curved surface instead of jumping from side to side.
47|A turn to the right draws one side of the waist across the belly. The other side has to shorten.|Reverse the turn and the long diagonal changes direction. The shoulder now pulls toward the other hip.|Trace the longer side from ribs to belt. That diagonal shows which way the upper body is winding up.
48|On a chest turned right, one attachment wraps out of sight. Leave less space for the far side.|Turning left brings the other side forward. The space between the breasts follows the center of the chest.|Locate the breastbone first. It explains the unequal widths better than two shapes centered on the page.
49|With less support, gravity pulls the lower curve farther below where the breast meets the chest.|Support from below raises the fold and changes the outline under the garment. The upper attachment stays in place.|Compare the drop from attachment to fold. That distance shows what the garment is doing to the form.
50|From above, more of the upper surface is visible. The seam bends as it travels away around the chest.|From below, the underside comes into view. The same seam bows the other way.|Imagine a ribbon resting on the fabric. Its curve changes when your eyes pass from above the ribbon to below it.
51|With both arms down, the neckline settles between the shoulders. Use its resting height to judge the next pull.|Raising the right arm lifts the cloth near that armpit. The pull travels into the neckline.|Follow the side seam up to the raised corner. A change at the arm can explain a fold across the chest.
52|Holding a bar with both hands wide spreads the back. Both armpits help set the width above the waist.|Pulling with one arm makes the two sides unequal. Follow the long side as it wraps toward the raised arm.|Compare each armpit with the belt directly below it. The shorter distance tells you which side is bunching.
53|Light from the left catches one bank of the shallow channel down the back. A thin shadow suggests the dip.|Move the lamp right and the shadow changes banks. The backbone itself stays put.|Leave the middle quiet. Swapping the light and dark sides is enough to show a new lamp position.
54|A low belt leaves the bony tops of both hips visible above it. Use them to locate the waist.|Resting more weight on one leg raises one side of the belt. The bone under that side sets the slope.|Compare the high points above the belt. A clothing edge can reveal a tilted pelvis even when the bones are covered.
55|When the hips turn, the little triangle above the buttocks shifts sideways. One side looks shorter.|When one hip rises, the two dimples sit at different heights. Their connecting line tilts.|A sideways shift of the bottom point suggests a turn. Uneven heights at the top suggest a tilt.
56|Holding a book close bends the elbow. The muscle on the front of the upper arm gets shorter and looks rounder.|Lowering the book opens the elbow. The front muscle stretches into a longer, flatter curve.|Measure shoulder to elbow first. The bone length stays steady while the muscle on it changes shape.
57|Straightening the elbow pulls the back of the upper arm into a long line toward the elbow point.|Bending the arm stretches the back over the elbow. The hard tip becomes easier to spot beside the soft muscle.|Locate the elbow point in both poses. The narrow band attaching muscle to bone ends there even when the arm bends.
58|Hold a hammer with the thumb up. The ridge on the thumb side gives you a route from elbow to wrist.|Reach down and the same ridge runs at a new slant. The wrist stays much thinner than the elbow end.|Find the thumb side first. That keeps the thick forearm muscle on the correct edge as the arm moves.
59|With the palm up, the two forearm bones run roughly beside each other. The wrist looks open.|As the hand turns down, the bone on the thumb side starts crossing the other. A diagonal shows that turn.|Hold the elbow still in both drawings. The change near the wrist tells you the hand rotated.
60|When the hip joints start farther apart, the thighs travel farther inward to bring the knees under the body.|Closer hip joints need less inward slant to reach a similar knee spacing.|Compare hip width first. Copying the same leg angle onto both builds would put the knees in different places.
61|Standing on the right foot makes the muscles at the outside of that hip work to keep the other hip from dropping.|Shift onto the left foot and the left outer hip now steadies the belt line.|The foot carrying the weight tells you which hip is working. Check that side before adding an outer curve.
62|Crossing one thigh brings the knee across the body. The long strap of muscle still runs toward the inner knee.|Opening the thigh carries the knee outward. The strap takes a different route across the front.|Trace from the outer hip to the inner knee in each pose. Those endpoints keep the diagonal attached to the same leg.
63|With both knees facing us, the small teardrop bulges face each other above the kneecaps.|Turn one leg and its inner bulge moves with the knee. Part of it can disappear around the side.|Use the kneecap as a compass. The bulge belongs on its inner side regardless of where it lands on the page.
64|Looking down at a seated person exposes the top of the bent knee. The front face looks shorter.|Facing a straight knee puts the broad front of the kneecap in view.|Check how much top surface is visible. That small shape can tell the reader whether the viewer is standing over the person.
65|The ridge along the front of a straight shin gives you a firm edge to compare with the soft calf.|When the foot moves out, the ridge slopes from knee to ankle. The calf follows that new direction.|Join knee to ankle before rounding the outline. Otherwise the leg can appear to bend halfway down the shin.
66|From behind, the two sides of each calf end at slightly different heights. That stagger keeps the ankle from looking pinched evenly.|Rising onto the toes shortens the calf muscles. The rounded part looks higher and fuller.|Compare the widest part of the calf with the heel. Their changing distance helps show a push off the floor.
67|A heel resting on the ground gives the cord at the back of the ankle a low endpoint.|Lift the heel while the toes stay down. The cord pulls up on the back of the foot.|Follow the cord all the way to the heel. That connection explains why the foot tilts instead of floating straight up.
68|Standing upright lets the soft belly settle below the ribs. The lower curve shows where its weight hangs.|A sideways lean crowds the belly against one hip and stretches the other side.|Compare the belly outline with the belt. The soft curve can shift even when the belt keeps its shape.
69|Sitting brings the thighs toward the belly. The skin folds across the front where the two meet.|Bending sideways brings one hip toward the ribs. The folds collect on that side alone.|Find the two surfaces getting closer. That tells you where to put short folds and where to leave smooth skin.
70|A cushion sinks around the seated figure. Some of the outside curve disappears into the cushion.|A hard stool stays flat, so the soft outline above it spreads sideways along the seat.|Look at which outline gives way. That tells the viewer whether the seat or the body is softer.
71|With little padding, the top of the hip makes a fairly sharp turn under the skin.|More padding rounds the same turn over a longer distance. The bone can still guide the outline underneath.|Keep the hip joint in the same place. Changing the softness of the outline lets you vary the build without moving the leg.
72|Wider shoulders leave more space between the arms and the sides. The same height can feel more compact.|Bringing the shoulders closer together narrows the outline without shrinking the head.|Compare the head with the shoulder span. Use that relationship to change the build while keeping the figure the same height.
73|A high waist puts the wrist beside the upper leg. There is more room below the belt for the stride.|A low waist brings the belt closer to the wrist. The upper body now occupies more of the available height.|The head and feet stay fixed. Compare the wrist with the belt to see where the extra length went.
74|A child’s head takes up a large share of this little coat’s height. That makes the short body easier to read.|More head lengths fit down the adult coat. The same garment design can suggest a different age.|Imagine shrinking the adult drawing. The head would still look small beside the coat, so scale alone cannot produce the child.
75|The head sits nearly over the hips. A straighter back leaves the chest open.|The head moves ahead of the hips. A rounded back and a bend at the knee help keep the feet underneath.|Change the posture without changing the person’s age. The position of the head relative to the feet is the useful clue here.
76|A shallow brow leaves room for light above the eye. A slight change in direction can suggest bone there.|A stronger brow projects over the eye like a little roof. A short shadow below it shows the depth.|Compare the strip between brow and eye. The farther the shelf projects, the more of that strip it can shade.
77|The openings in the skull are wider than the visible eyes. Leave room inside for the eyeballs and lids.|Placing the lids inside those openings sets the eyes back beneath the brow.|If the eyelids fill the entire socket, there is no room left for the skin around the eyes.
78|A high cheekbone meets the side of the eye socket early. The cheek below has room for a long slope.|A lower cheekbone leaves more space beneath the eye before the face turns outward.|Find the widest point of each cheek in relation to the eye. That height helps distinguish two faces.
79|With the mouth closed, the chin sits close to the upper jaw. The hinge lies just in front of the ear.|As the jaw opens, the chin swings down and usually back a little. The forehead stays still.|Watch the chin travel around the ear. Dropping the lips alone cannot show a wide yawn.
80|A slight lift of the chin reveals a little of the underside of the nose.|Looking far upward exposes more under the jaw. The chin can block the neck.|Follow the curve through both eyes. It tells you how far the face tips before you draw the nose.
81|Looking slightly down brings the eyebrows closer to the eyes and shows more of the crown.|A deep bow hides much of the lower face behind the forehead and nose.|Compare the visible chin with the top of the skull. Their apparent sizes trade places as the head bows.
82|Tipping the ear toward the left shoulder lowers that end of the eye line.|Tipping the other way reverses the slope. The mouth has to follow the eyes.|Check that the eyes and mouth lean together. An upright mouth on a tilted head can look like an accidental smirk.
83|From just behind the head, a narrow slice of cheek remains beside the near ear.|Turn farther away and the round back of the skull hides most of the cheek.|Use the ear to judge how much face remains. Avoid squeezing a full eye into a nearly hidden slice.
84|An attached earlobe blends directly into the side of the head. The bottom edge has little room to swing free.|A hanging lobe leaves a notch before it joins the face. That notch gives an earring somewhere to hang.|Trace the bottom edge toward the jaw. A smooth join and a free flap give different ear shapes.
85|A thin rolled edge leaves more room for the folds inside the ear.|A thick rim covers more of the inner bowl, especially across the top.|Keep the outside height fixed. The distance between the outer and inner curves sets the rim thickness.
86|The wide split in the inner ridge leaves two branches around a shallow hollow.|At a distance a small Y can stand for the two branches. Extra outlines would close the gap.|Look for the same split in both. Preserve that fork when you simplify an ear for a small panel.
87|A face-on view of the ear shows the roomy hollow leading toward the ear canal.|As the ear turns away, the near rim hides part of the hollow and the opening looks thinner.|Compare the visible opening with the outer rim. A narrow opening can come from the viewing angle.
88|Halfway through a blink, the upper lid covers more of the eye while both corners stay put.|When the lids meet, the line curves around the eyeball beneath the skin.|Anchor the corners before moving the middle. This makes a blink look like a lid sliding over a ball.
89|At eye level only a thin strip of the lower lid is visible between the eye and cheek.|Looking down onto the lower lid exposes its top surface. The strip becomes wider.|The width of the strip tells you where the viewer is standing relative to the eye.
90|A relaxed lid usually hides part of the colored circle. Leaving out its upper edge softens the gaze.|A startled eye opens wider and reveals more of the circle without enlarging it.|Compare the white space above the iris. A tiny extra gap can turn calm into alarm.
91|Longer lashes near the outer corner fan away from the nose. Their direction follows the lid.|Small gaps between the lower groups let the pale edge of the lid show through.|The upper and lower edges carry different amounts of detail. Matching every lash makes the eye look fenced in.
92|Looking right leaves more white on the other side of each colored circle.|Looking down hides more of each circle behind the lower lid. The white gap shifts upward.|Check the white spaces in both eyes. They should describe one shared target.
93|For a distant object, the two eyes point almost side by side.|A fingertip close to the nose makes both eyes turn inward toward it.|Notice how the distance between the pupils changes. You can suggest how close an object is even outside the picture.
94|A fold hidden under the skin above the eye leaves just the lid edge visible.|A higher fold leaves a band of skin between the crease and the lashes.|Compare the exposed strip of skin. People can have very different lid folds while looking in exactly the same direction.
95|A window makes a broad bright mark on each curved eye. Its placement ties both eyes to the same room.|A thin light source produces a narrower bright shape. Keep its angle consistent across both eyes.|The shape of a reflection hints at the lamp. The position of the pupils tells us where the person looks.
96|Turning the nose brings one side of the bridge into view and hides part of the far eye.|From the side the bridge becomes part of the face’s outer edge.|Check whether the bridge crosses the face or cuts into the background. That tells you how far the head turned.
97|A single rounded curve lets light flow gently over the end of the nose.|A small dip between the two rounded halves suggests a more divided tip.|Look at the change in the middle of the curve. A very short mark can change the shape of the nose.
98|The near side of the nose overlaps the opening behind it. A short break gives it depth.|From the side only one wing needs a clear outline. The tip projects beyond it.|Count the visible openings. One may be partly or completely hidden when the head turns.
99|Looking down at the nose lets the tip cover most of the nostrils.|Looking up reveals the openings and the strip of tissue between them.|Compare the bottom edge of the tip with the nostrils. Their overlap tells you whether the chin is raised.
100|Pressed lips meet in a straighter line. The small change at the center suggests tension.|A relaxed mouth lets the line between the lips bow around the teeth.|Keep the corners in mind. Changing the line between them can suggest effort before the mouth opens.
101|Turning left moves the little dip in the upper lip toward the far corner.|Turning right shortens the other half of the lip. The groove below the nose moves with the dip.|Line up the groove and the dip. They give you the center of the mouth even when its two sides look unequal.
102|A soft shadow under the lip leaves the chin rounded. The viewer fills in the missing edge.|A lip that sticks farther out can cast a more distinct shadow beneath it.|Look for the gap between the shadow and chin. It shows how far the lower lip projects.
103|A quiet grin reveals a narrow band of upper teeth. A single shape keeps them from looking separated.|In a laugh the lower jaw drops. The dark opening grows under the top teeth.|Use the upper teeth as a fixed landmark. The chin travels farther than the top lip when the mouth opens.
104|A small smile lifts the corners of the mouth and begins to round the cheeks.|A fuller laugh raises the cheeks until they press into the lower lids. The eyes narrow.|Hide the mouth and look at the eyes. Raised cheeks can still tell the reader someone is smiling.
105|Disappointment can show in a slight lift at the inner brows while the mouth stays quiet.|Grief pulls the inner brows farther up and allows the mouth to sag.|Measure the space between the inner brows and the eyelids. A bigger change there makes the sadness easier to see.
106|A restrained glare brings the brows close to the lids. A closed mouth keeps the tension contained.|A shout opens the jaw while the eyes stay tight. The face stretches below the nose.|Cover the eyes, then the mouth. The brows show anger while the jaw tells you whether the person is speaking.
107|Noticing something lifts the lids before the mouth has time to react.|A gasp drops the jaw as the eyes widen. The space between brows and chin grows.|The two faces can be neighboring moments. Let the eyes react first and the mouth follow.
108|A sudden shock opens the eyes and can leave the mouth hanging loose.|Alarm adds a sideways pull at the mouth. The face looks braced for what happens next.|Check the mouth corners. Pulling them apart makes wide eyes look frightened rather than simply surprised.
109|A small wrinkle beside the nose suggests the first reaction to an unpleasant smell.|A stronger reaction lifts the upper lip and crowds the cheek toward the eye.|Follow the movement from the nose into the cheek. Strong disgust changes several nearby features together.
110|One raised brow makes the two eyes ask different questions. A level mouth can keep the reaction uncertain.|Lifting just one mouth corner makes a lopsided smile that can suggest private amusement.|Keep the head upright. If every feature slopes together, the person looks tilted instead of skeptical.
111|A tight mouth and wet lower lid can show someone trying not to cry.|As control slips, the lip bends and the brows draw closer. The tear is only one part of the change.|Hide the tear marks. The difference in mouth tension should still show how much effort the person is making.
112|A jaw that turns inward early leaves the cheekbones as the widest part of the face.|A broad jaw stays close to the width at the temples before reaching the chin.|Compare jaw width with temple width instead of measuring in inches. That relationship survives a change of drawing size.
113|One brow sits higher in the original face. Keeping the small difference helps preserve a likeness.|A mirror reverses which side of the page holds the high brow. The person’s features still belong together.|Use the reflection to spot a tilt you have stopped noticing. Correct the drawing without erasing the sitter’s real differences.
114|At rest there may be only a faint change in surface beside the nose.|A smile pushes the cheeks upward, deepening the fold beside the mouth.|The fold changes with the expression. A permanent dark line could make a relaxed face look tense.
115|Fine short marks at the outer corners show where the skin bends repeatedly.|A full smile bunches the skin near the lower lid. The marks group around the lifted cheek.|Compare crease direction with the movement of the cheek. That tells you where to add detail and where to leave skin clear.
116|A low center leaves a shorter visible forehead above the brows.|Corners that recede toward the crown expose more skin at the temples.|Compare the center with the two corners. Three landmarks can distinguish the hairlines even when bangs cover part of the forehead.
117|A close cut follows the skull with only a little space for the hair.|A high crown leaves more air between skull and outline. The face underneath stays the same size.|Measure from the top of the skull to the hair. That gap controls fullness without changing the head.
118|A part on the right gives the hair on the left a longer distance to travel.|Move the part left and the larger sweep changes sides. The hair still grows away from the dividing line.|Trace the locks back to their roots. Both sides should meet at one believable part.
119|A short fringe ends above the eyes. Its broken edge leaves the brows easy to see.|A side fringe crosses the forehead and can hide part of one brow.|The direction of the longest group guides the viewer toward an eye. Choose which expression clues to leave visible.
120|A lock lying in front of the shoulder interrupts the shirt outline.|Behind the shoulder, the hair stops at the shirt and continues below it.|Find the unbroken edge at the crossing. It belongs to the surface closer to the viewer.
121|Short repeated bends pack several waves into a small length of hair.|Longer bends let the same lock fall more freely from its root.|Count the changes of direction over the same distance. More changes give a tighter wave.
122|Wide openings show the inside of the curl as the front crosses over the back.|Closer turns hide more of the back edge. Stop that line at each crossing.|Follow one edge of the ribbon. Its disappearances are what turn a flat wave into a curl.
123|Pulling a coil lengthwise opens the gaps between its turns.|Release the tension and the turns crowd together. The tip ends closer to the root.|Compare the distance from root to tip. Hair can look shorter without being cut.
124|Fullness above the crown makes the whole outline taller while the face stays fixed.|Fullness at the sides spreads the outline beyond the ears.|Read the outer shape from across the room. It tells you where the hair gathers before you draw individual coils.
125|A tight twist keeps the crossing lines close together, like two strands of rope.|A loose end lets the strands separate near the tip.|Check how far apart the crossings are. Increasing that spacing shows where the twist loosens.
126|A braid resting on a shoulder changes direction at the contact point. The crossings follow the bend.|A short braid has room for fewer crossings before it narrows into the tie.|The center of the braid is your path. Turn the woven sections with that path so they do not slide off the side.
127|A high tie pulls the roots upward from the back of the neck.|A lower tie pulls the hair behind the ears toward the neck.|Trace the root lines toward the band. Their meeting point tells you where the puff is attached.
128|When the head starts turning, the loose end stays behind for a moment.|When the head stops, the tail keeps traveling and swings past its tie.|The tie moves with the skull. The direction of the free end tells you whether the head just started or stopped.
129|A gust pushes several locks the same way while the roots stay on the scalp.|As the wind dies, the heavier ends begin to fall back down.|Compare the tips with the roots. The angle of the free ends gives the reader a wind direction.
130|A trimmed mustache stops close to the corners of the mouth. The upper lip is still easy to find.|Longer hairs sweep beyond the corners and change the outline of the cheeks.|Start below the nose in both versions. The ends can change freely once the roots agree with the face.
131|A short beard follows the jaw closely enough to reveal its corner.|As the jaw opens in side view, the hair under the chin moves with it.|Locate the chin inside the beard. That keeps facial hair attached during speech.
132|Touching the index finger brings the thumb only partway across the palm.|Reaching the little finger rolls the thick base of the thumb farther inward.|Check the thumb pad as well as the tip. Moving the entire pad gives the thumb enough reach.
133|A flat hand exposes the soft mound below the little finger beside the wrist.|Cupping brings that mound toward the thumb, deepening the hollow between them.|Look at the open space down the palm. Its width changes when the two sides fold together.
134|An open palm spreads the skin, leaving shallow breaks between the main folds.|Closing the hand presses the skin together and deepens the folds near the knuckles.|Locate the bend before drawing a crease. Its depth should follow how tightly the hand closes.
135|Bending toward the thumb closes the wrist on that side and lengthens the opposite edge.|Bending toward the little finger reverses the short side. The forearm can stay still.|Check where the palm meets the forearm. A change there should read as a wrist bend rather than a broken finger.
136|Curling just the fingertip changes the angle of the nail while the long base stays straight.|A strong grip bends each joint and hides some of the short sections behind the longer ones.|Count the visible turns from base to nail. More joints bending gives a tighter hook.
137|A partly turned finger shows the nail as a narrow curved plate with a visible top.|From the side the nail becomes a thin edge above the soft fingertip.|Compare nail width with finger thickness. Only the visible nail narrows as the finger turns.
138|A relaxed knuckle leaves room between skin folds. A few short arcs suggest the joint.|A deeper bend bunches the folds on the inside of the finger.|Compare the inside and outside edges of the bend. The tight cluster belongs where skin is being squeezed.
139|Extending the middle finger makes the cord behind its knuckle easier to follow toward the wrist.|Raise the index finger and the clearest ridge shifts toward that knuckle.|Start at the active finger. One ridge leading to it tells us more about the gesture than four equally dark lines.
140|Picking up a tiny object brings the pads together with a small pocket of air behind them.|A wider object holds the pads farther apart. The thumb has to open at its base.|Imagine the object between the fingers. The gap should match its size even before you draw it.
141|A thin handle lets the fingers wrap farther around, hiding more of their tips.|A thick handle stops the fingers sooner and opens the thumb away from the palm.|Compare how far the fingertips travel across the handle. A grip needs to fit the object it holds.
142|A fist aimed at us hides the length of the fingers behind the knuckles.|Turning the fist exposes a side and makes the far knuckles look closer together.|Check how many side surfaces show. A fist pointing out of the page needs a different outline from one swinging across it.
143|A spread hand leaves wedges of air between fingers. Each wedge begins at a slightly different height.|As the fingers close, those spaces narrow before the fingertips disappear.|Follow the gaps down to the palm. They locate the roots more reliably than making every finger start on one straight line.
144|The inner ankle bump sits higher than the outer one. The slant helps identify left and right feet.|Turning one foot changes how much of each bump is visible.|Place the ankle bumps before the toes. They tell you which edge of the foot you are looking at.
145|A long second toe moves the highest point of the toe arc away from the big toe.|A more even row spreads that turn across several toes.|The outline of the toe group affects the front of a fitted shoe. Check the longest toe before drawing the shoe tip.
146|As the heel takes weight, the front of the shoe rolls down toward the floor.|With the foot fully planted, the heel and front share the ground.|Compare the gap under the toes. Closing that gap gives the next moment of a walking step.
147|A flexible sole bends near the ball of the foot while the toes stay down.|A stiff boot keeps a straighter sole and tips forward as a unit.|Locate the bend in the shoe. Its position tells the reader how stiff the material is.
148|A short step keeps the landing heel close to the hips. It can suggest a cautious walk.|A long step spreads the feet and makes the arms swing farther to balance the turn.|Compare the ground covered between heel and rear toe. Step length can change the pace without changing leg length.
149|A light step bends the knee only slightly, so the head stays near its previous height.|A heavy step sinks farther into the supporting leg. The hips drop with the head.|Use the floor as a ruler. The amount the body drops after contact helps the reader feel the weight.
150|From the front, the moving leg can pass close to the outline of the planted one.|From an angle, the raised shin points partly toward us and looks shorter.|Check the heel against the floor before judging leg length. A foot passing in the air can hide much of its own shin.
151|A jog has a small forward lean and a lower knee lift. The pause with both feet up can be brief.|A sprint drives the knee higher and tips the chest forward. The back leg folds quickly to catch up.|Compare the leading knee with the hip. Its height and the chest lean tell you how hard the runner is driving.
152|A small hop needs only a shallow dip. The feet stay close to the starting position.|A long jump starts with a deeper crouch and a bigger backward arm swing.|Compare how much room the legs have to straighten. A deeper preparation suggests a larger push is coming.
153|Pushing straight up stacks the shoulders roughly over the feet as the legs extend.|A forward leap moves the shoulders ahead of the toes before the last foot leaves the ground.|Trace the line from the last toe to the chest. That line predicts the direction of travel.
154|At the highest point of a tuck, the knees approach the chest and leave a large gap below the shoes.|Opening the legs makes the feet reach toward the floor in preparation for landing.|Compare the hips with the feet. A jumper can change shape in the air while the body follows the same path.
155|A soft landing bends the knees and hips to spread the stop over more time.|A stiff landing leaves less room to slow down. In a comic it can make the impact look abrupt.|Check how low the hips settle after the feet touch. That drop shows the difference between absorbing a landing and jolting to a stop.
156|An easy push can come mostly from the arms. The feet need little bracing.|A stuck door makes the person lean in and push through a planted back foot.|Trace from palm to rear heel. A longer braced diagonal makes resistance visible even if the door never moves.
157|A slack rope hangs in a curve. The hands have not taken up the load yet.|A tight rope makes a direct line of pull. Leaning back keeps the person from being dragged forward.|The curve of the rope tells you when the pull starts. Match the shoulders to that change in tension.
158|An empty case can hang beside an upright body with little change in balance.|A heavy case draws one shoulder down. The chest shifts away to bring the combined weight over the feet.|Cover the case. The sideways shift of the chest should still suggest which hand carries the load.
159|Pulling the fist back turns the chest away from the target while the feet stay planted.|At contact the striking shoulder travels forward with the fist. The hips help drive the turn.|Compare the shoulder line with the belt in each pose. Their changing angle explains where the reach came from.
160|Keep the elbow fixed as the hand swings. The hand stays the same distance from that turning point.|A longer reach carries the hand farther for the same turn. The outside path gets wider.|Measure from the pivot to each hand position. A changing distance within one swing can make a rigid arm appear to stretch.
161|Closer marks near the end show less travel in each beat. The movement slows to a stop.|The marks spread out before bunching up again. The object speeds up and then brakes.|Read the gaps like footsteps at a steady beat. The widest gap is the fastest part of the motion.
162|When the wearer starts moving, the scarf end trails behind the knot.|When the wearer stops, the loose end keeps going and swings past the neck.|Fix the knot first. Which side the cloth hangs on tells you whether the person is pulling away or coming to a stop.
163|A stiff object loses most of its bounce after the first turn. The line quickly approaches its resting height.|A loose object swings farther past its resting point and takes longer to settle.|Compare the second and third peaks. Their shrinking height tells you how quickly energy leaves the motion.
164|A broad division across the face groups the features into a lit half and a shadow half.|A light behind the head can leave just a narrow bright rim around a large dark shape.|Squint until the details disappear. The amount of light left tells you whether the lamp faces the person or sits behind them.
165|Five equal spaces give each shade the same area. A wider patch cannot fool you into thinking it is darker.|Turning the paper tilts the dividing lines together. Each shade still gets an equal share of the strip.|Measure along the long edge of each strip. Even divisions let you judge changes in darkness instead of changes in size.
166|A middle gray needs white paper between the lines. It bridges the bright sleeve and its shadow.|Closer strokes leave less white visible, making the side turned away from the light darker.|Compare the gaps between strokes rather than pressing harder. The same pen can make both shades.
167|One set of sloping lines gives the shadow a direction and leaves light between the marks.|A second set crosses the first and closes more of the white gaps. Save it for the deeper shadow.|Look at the crossings from a distance. They should group into one darker patch instead of a grid covering everything.
168|With the lamp on the right, the ball turns into shadow on the left. The dividing curve wraps around the ball.|With the lamp overhead, the bottom faces away from the light. The dividing curve now runs across the ball.|Locate the light before curving the edge of the shadow. The same round object gives two very different shadow shapes.
169|A round cheek turns away from the lamp slowly, so the darkest band spreads across a wider area.|A sharper cheek turns away quickly. The change into darkness fits into a narrower band.|The width of the transition helps the viewer feel whether the surface rolls gently or turns a corner.
170|A pale tabletop sends light back into the underside of the ball. Leave a brighter strip below the dark band.|A dark table sends less light back. The underside stays closer to the darkest shade.|Keep the overhead lamp fixed. A change underneath the ball can come entirely from the surface it rests on.
171|A polished surface gives a small sharp reflection of the lamp. A crisp boundary makes it look shiny.|A rougher surface spreads the reflected light over a larger patch with a softer edge.|Compare the edges of the bright spots. Their sharpness tells the reader which surface would feel smoother.
172|A lamp high above sends the shadow down close to the object.|A low lamp sends light across the floor, so the same object casts a longer shadow.|Follow a line from the lamp past the top of the object. Where it meets the floor locates the far tip of the shadow.
173|A flat shoe blocks light along much of the sole. The darkest strip hugs the floor.|A lifted heel lets light underneath. The tight dark patch remains only where the front touches.|Compare the length of the deepest shadow. It tells you how much of the shoe is bearing weight.
174|A hand close to the wall blocks the lamp in a clear shape. The finger edges stay easy to separate.|Farther from the wall, each edge spreads into a wider fuzzy band. Small finger gaps may disappear.|Keep the lamp the same size. A softer shadow can tell the reader that a hand moved away from the wall.
175|If the shoulder and background are equally dark, part of the outline can disappear without losing the pose.|A small light patch at the collar brings the edge back just where the neck meets the coat.|Let the viewer connect the hidden stretch. A short clear edge can explain the rest of the shoulder.
176|The brow acts like a roof. Even a small shadow places the eye behind it.|A higher lamp sends the brow shadow farther down across the lid.|Check how much of the eye stays lit. That can change the mood without moving a single facial feature.
177|A small projecting tip blocks a short patch of light beside the nose.|A tip that sticks farther out casts a longer shape onto the cheek under the same lamp.|Compare how far the shadow travels from the nose. That distance can suggest depth on a flat page.
178|When the nose and cheek shadows nearly touch, only a small patch of light remains under the far eye.|A wider opening lets more light reach the far cheek. The face looks less divided.|Look at the bright shape between shadows. Its size tells you how much of the far cheek still faces the lamp.
179|A phone below the chin lights the underside of the nose. The shadow climbs toward the eyes.|Move the phone right and the shadow climbs toward the opposite side. One cheek catches more light.|Trace the shadow backward to find the phone. Its sideways position matters as much as its height.
180|The cheek turns gradually. Several soft changes in tone make the skin look rounded.|The nose stands out from the cheek and can block light abruptly. A sharper edge separates the two surfaces.|One face needs both soft turns and hard cast shadows. Match the edge to what is blocking the light.
181|Short hair breaks a reflection into small steps where neighboring locks point different ways.|A long sweep carries the bright band along a tilted path across several locks.|Follow the overall band before cutting little breaks into it. The shine should describe the head under the hair.
182|A thin bright strip beside a dark strip can make a tight curve look polished.|A wider reflection suggests a broader surface facing the bright part of the room.|Compare the width of the bright bands. A metal object reflects shapes from its surroundings even where the metal itself has no stripe.
183|A thin sleeve over skin lets the arm show through at a lower contrast.|Two layers of the same cloth block more light where they cross. The overlap looks darker.|Follow the underlying outline through both layers. If it vanishes everywhere, the cloth looks solid.
184|A rounded eye leaves space for a large iris and can give a character an open expression.|A sharp outer corner and straighter lid give the gaze a more focused shape.|Try covering the pupils. The outline alone should already suggest a different character or mood.
185|In side view the outside edge of the nose can describe the whole feature with one bend.|As the head turns toward us, a small mark inside the cheek replaces part of that outline.|Decide whether the nose breaks the background. That tells you whether to use an outside contour or an inside mark.
186|A short pressed line suggests a closed mouth under tension. A small break keeps the lips from looking outlined in wire.|A laugh needs room between the lips. A dark opening does more work than extra little mouth lines.|Compare the area inside the mouth. A line can show a closed expression, but a wide sound needs an opening.
187|A tiny coat beneath a large head makes the expression easy to read even in a small comic panel.|Shortening the legs again puts nearly all the attention on the face and gesture.|Keep one costume detail the same. It helps the reader recognize the character when the body shrinks.
188|A quick lift of the pen makes a short pointed end. Use it where a crease stops abruptly.|Lifting over a longer distance lets a strand of hair fade gently into its tip.|Compare how far the stroke travels while getting thinner. That distance controls whether the finish feels crisp or soft.
189|A stronger line on the front arm establishes which arm passes closest to us.|Breaking the farther outline lets the near arm cover it. The two edges stop competing.|Look for the line that continues through the crossing. It tells the reader which form comes first in space.
190|A dark collar frames the face and separates a pale chin from a pale shirt.|A large shadow on one side of the head shifts attention toward the lit eye.|Look away and back. The dark shape should lead your eye to the feature you want the reader to notice.
191|One middle gray separates a figure from white paper without filling the page with black.|A darker foreground brings the closest shape forward and leaves more distance behind it.|Compare the largest gray patches. Different tones can separate layers even when the outlines are equally thin.
192|Straight vertical streaks give a downward fall a clear path.|Tilting every streak makes the same figure dive across the page.|Follow the longest lines. They should agree on the direction of travel instead of pointing at different targets.
193|Lines aimed at the right eye pull attention to the character’s reaction.|Moving the point of focus high and right redirects attention across the panel.|Extend the lines in your imagination. Their meeting point should land on the detail the reader needs to see first.
194|A stretched shape below the moving hand shows where an upward swing began.|A trail above the hand makes the swing read downward.|The crisp end marks the current position. Put the stretched part behind it to show the direction of motion.
195|A small burst keeps the exact point of contact visible between two objects.|A hit from the side pushes the longer spikes away from the incoming force.|Start with the place the objects meet. The direction and length of the spikes describe what happens next.
196|On level ground, people of the same height can share an eye line even when one is far away.|A shorter person can stand closer and still have eyes below that line. The feet stay planted.|Use foot position to judge depth, then eye height to compare the people. The two clues answer different questions.
197|A low camera shows more of the underside of the near forms and makes the upper body rise above us.|Close to the floor, the nearest foot can fill much of the picture and hide part of the leg.|Check which part is closest to the camera. That part gets the strongest change in apparent size.
198|Looking slightly down reveals the tops of the shoulders behind the head.|Looking almost straight down lets the head hide more of the chest and legs.|Compare the amount of torso showing below the head. That overlap gives the camera height away.
199|A narrow gap between profiles makes a quiet conversation feel private.|A broad gap leaves space between the speakers. It can suggest distance or hesitation.|Read just the empty shape between the faces. Changing that space can change the relationship without changing either expression.
200|Two small panels across the top give the reader two quick events before the larger result below.|A broad opening panel establishes the scene before two shorter moments at the bottom.|Read each row from right to left. The wide panel decides which part of the event gets room to breathe.
201|A tail pointing to the left speaker lets the words sit above the scene without hiding the mouth.|The right speaker needs a clear path from the balloon to their face. Avoid crossing the other person’s head.|Cover the words and trace each tail. The speaker should be clear from the direction alone.
202|From the front, the strap leads down from one shoulder to the pouch on the opposite hip.|From behind, the same shoulder appears on the other side of the page. The bag stays on the same hip of the person.|Track the wearer’s shoulder instead of the page edge. That keeps the bag from switching sides between panels.
203|A large action panel gives the movement space. A smaller reaction lets the reader move on quickly.|A large final reaction invites the reader to linger on how the character feels.|Keep the events in order and change only their space. The largest panel tells us which moment matters most.
`.trim().split(/\r?\n/).map((row,i)=>{
 const [key,a,b,compare]=row.split('|')
 if(+key!==i||!compare)throw Error('Missing example notes for '+i)
 return [a,b,compare]
})
applications.forEach(([a,b],i)=>{
 if(i!==13)[a.why,b.why]=poseNotes[i]
})
// The upper arm points away from the viewer in the push. Only the part that
// clears the torso is visible from behind. The hand is hidden in this view.
const backGuides=[...torso,'M200 105V450',oval(200,63,44,53)]
const armsAtRest=['M63 160Q32 208 48 320L59 441L84 441L89 319L93 290','M337 160Q368 208 352 320L341 441L316 441L311 319L307 290']
const armsForward=['M63 160Q19 174 48 225L80 237','M337 160Q381 174 352 225L320 237']
course[41].base.push(...backGuides.slice(1),...armsAtRest)
const [resting,pushing]=applications[41]
resting.base=[...backGuides,...armsAtRest]
pushing.base=[...backGuides,...armsForward]
applications[54][0].cues='crest:140,435|top of the belt:1|lower edge:2'
applications[54][1].cues='crest:259,401|both edges of the belt:1-2'
function makeTasks(c,i){
 const result=[]
 const add=(s,mode,teach=false,delayed=false)=>{
  const heading=delayed?'Recall':({trace:'Trace',copy:'Copy',memory:'Memory'})[mode]
  const prompt=mode==='memory'?'':mode==='trace'?'Trace the blue strokes in order.':'Copy the blue strokes. Tap to enlarge.'
  result.push([s.label,prompt,{...s,teach,heading,delayed},s.paths,mode])
 }
 const recall=s=>add(s,'memory',false,true)
 const practice=s=>{add(s,'trace',true);add(s,'copy');add(s,'memory')}
 if(c.views){
  for(const [k,view] of c.views.entries()){
   const [first,second]=view.parts
   add(first,'trace',true)
   if(k<2)add(first,'copy')
   add(second,'trace',true)
   if(k<2)add(second,'copy')
   if(k)recall(c.views[k-1].parts[0])
   add(view,'copy',true)
   add(view,'memory')
  }
  recall(c.views[0].parts[1])
  recall(c.views.at(-1))
  recall(c.views[0])
  return result
 }
 const steps=c.steps.map((s,k)=>({...s,base:[...c.base,...c.steps.slice(0,k).flatMap(p=>p.paths)],photo:[8,32,35].includes(i),original:k}))
 const whole=steps.length===1?steps[0]:{label:c.name,paths:pathsOf(c),base:c.base,photo:steps[0].photo,viewpoint:steps[0].viewpoint,strokeNames:steps.flatMap(s=>s.strokeNames)}
 const [a,b]=applications[i]
 if(i===151){
  const frames=strideFrames()
  frames.forEach((s,k)=>{
   add(s,'trace',true)
   add(s,k<4?'copy':'memory')
   if(k===2||k===5)recall(frames[k-2])
  })
  practice(a);practice(b)
  recall(frames[1]);recall(frames[3]);recall(frames[0])
  return result
 }
 if([76,77,78,79].includes(i)){
  const paths=['M200 98V451','M84 269H316']
  const guide={label:'Set the facial cross',text:'Join crown to chin with the center line. Halfway down the head, draw the eye line across it. Use the chin, not the bottom of the skull oval.',
   why:['Use the eye line to leave room for the brow above it. A heavy shelf can sit closer to the eyes.','Center the two sockets around this line. It passes through the eyes, below the brow shelf.','Find eye height before you turn the cheek under the outer corner of each socket.','The jaw starts near ear height. This cross helps you compare the two hinge points before you draw the chin.'][i-76],
   base:[head,jaw],paths,strokeNames:['Center of face','Eye level'],viewpoint:'Front view',cues:'center line:1|eye line:2',setup:true}
  add(guide,'trace',true);add(guide,'copy')
 }
 for(const s of steps){add(s,'trace',true);add(s,'copy')}
 if(steps.length>1)add(whole,'copy')
 add(whole,'memory')
 practice(a)
 recall(steps[0])
 practice(b)
 recall(a)
 const both=comparison([a,b])
 both.viewpoint=a.viewpoint===b.viewpoint?a.viewpoint:'Top · '+a.viewpoint+' / Bottom · '+b.viewpoint
 both.strokeNames=[...a.strokeNames.map(n=>'Top · '+n),...b.strokeNames.map(n=>'Bottom · '+n)]
 both.why=poseNotes[i][2]
 if(i===41){
  both.demoText='Arms resting at the sides above. Reaching forward to push below. Compare the dotted lines joining the two corners. Which gap is wider?'
 }
 if(i===13){
  both.demoText='Side bend above. Check the small gap at their right hip. Side view below. Check how far the chest sticks out past the belt.'
  both.why='Imagine two comic panels. In one, the person bends to pick up a bag. In the other, you walk around to see them from the side. For a bend, change the gap at the waist. For a new view, change how wide the hips look.'
 }
 add(both,'trace',true);add(both,'copy')
 recall(b)
 recall(both)
 recall(whole)
 if(i===35){
  const poses=finishStudies().map(([upper,lower],j)=>{
   upper.viewpoint=lower.viewpoint=j?'Side view':'Front view'
   upper.strokeNames=['Head','Jacket outline','Strap and pouch']
   lower.strokeNames=['Left sleeve','Right sleeve','Trouser legs',...(j?['Leading shoe']:['Left shoe','Right shoe'])]
   add(upper,'trace',true);add(lower,'trace',true)
   const pose={...upper,label:upper.label.split(' · ')[0],paths:[...upper.paths,...lower.paths],strokeNames:[...upper.strokeNames,...lower.strokeNames]}
   add(pose,'copy');add(pose,'memory')
   return pose
  })
  recall(poses[0])
 }
 return result
}

course[151].name='Running · The full stride'
course[151].why='Study one complete stride. Watch the same arm and leg through contact, compression, push-off and flight on both sides.'
// Pair opposite edges of straight-sided boxes. Keep the original corners,
// including any taper, and leave curved outlines and irregular shapes alone.
function pairedEdges(path){
 if(!/^M\d+ \d+(?:L\d+ \d+|[HV]\d+){3}Z$/.test(path.trim()))return [path]
 let x,y
 const points=Array.from(path.matchAll(/([MLHV])(\d+)(?: (\d+))?/g),([,op,a,b])=>{
  if(op!=='V')x=+a
  if(op!=='H')y=op==='V'?+a:+b
  return [x,y]
 })
 const direction=([a,b],[c,d])=>Math.atan2(d-b,c-a)
 function parallel(i){
  const [a,b,c,d]=[0,1,2,3].map(k=>points[(i+k)%4])
  return Math.cos(direction(a,b)-direction(d,c))>.985
 }
 if(!parallel(0)){
  if(!parallel(1))return [path]
  points.push(points.shift())
 }
 const [a,b,c,d]=points
 const edge=(from,to)=>'M'+from.join(' ')+'L'+to.join(' ')
 return [edge(a,b),edge(d,c),edge(a,d),edge(b,c)]
}
course.forEach((lesson,i)=>{
 for(const study of [...lesson.steps,...applications[i]]){
  const paths=[]
  study.edgeRanges=study.paths.map(path=>{
   const start=paths.length+1
   paths.push(...pairedEdges(path))
   return [start,paths.length]
  })
  study.paths=paths
 }
})
// Chapter project rows contain two linked drawing stages and optional fixed guides.
const projectGuides={
 face:'@200,221,131,159 M74 259L105 371L200 450L295 371L326 259',
 profile:'M112 333Q21 63 199 59Q311 45 294 226L332 302L306 311L294 411L178 359L156 293 @151,258,22,38',
 floor:'M20 533H380',
 ball:'@200,281,141,141',
 panels:'M201 56V532'
}
const projectRows=`
#A figure in four shapes|A head makes a handy ruler. Use its width to check the body before you worry about details.
Standing|Draw the ~head and chest~. Make the shoulders about two heads wide.|@200,105,48,56 M98 180H302L255 334H145Z|Add the ~hips and legs~. Leave a small gap above the hips.|M144 352H256L278 415H122Z M152 415L136 555 M248 415L264 555|A narrow gap splits the big shape into two parts that can bend separately.||The head sets a scale before you decide how broad to make the shoulders.|The center of the head belongs over the space between the feet. That check keeps the upright pose steady.
Leaning|Lean the ~upper body~ toward the character’s left. Compare the head width with the sloping shoulders.|@260,117,45,53 M125 151L318 202L226 332L129 305Z|Keep the ~lower body~ under the leaning chest. Sweep the legs apart.|M128 322L228 352L241 419L99 390Z M129 396L71 541 M211 413L254 556|Look at the outside edges. Even without arms or a face, the sloping lines show a lean.||Tipping the shoulder line carries the head sideways even before you add a spine.|Check the long edge from head to far foot. A wide stance makes room for the lean above it.
#Reach toward the viewer|A round head, boxy chest and tube arm can show which part is closest before you add muscles.
Across the page|Wrap a curved guide over the ~head~. Add the two sides of the chest box.|@128,149,59,68 M144 83Q177 149 144 215 M66 247L174 259L174 408L66 383Z M174 259L219 232V376L174 408|Extend the left ~arm~ away from the chest. Match the two ends of the tube.|@203,265,15,37 @346,267,18,40 M203 228L346 227 M203 302L346 307|The long edges show most of the arm’s length because it points across the page.||The visible side of the box gives the arm a surface to come out of.|Compare the two oval ends. Their similar size supports a reach across the picture.
Toward you|Turn the ~head and box~ more toward us. Keep a thin side visible.|@178,142,62,69 M185 74Q205 141 185 210 M96 243L257 250L257 416L96 407Z M257 250L287 227V393L257 416|Draw the large ~near end~ first. Stop the short side lines at its rim.|@299,329,71,72 M236 296Q217 225 278 240L327 263 M232 271L229 331|The large end hides much of the arm. Short lines can show a long reach when it comes toward you.||Turning the box toward us brings the arm socket into view on its front edge.|Look for a short sleeve beside a large round end. Together they show an arm coming out toward you.
#Shift into a step|A walker has to shift weight before one foot can swing. Read the tilt of the shoulders against the hips.
Front stride|Sweep a ~balance line~ from the head through the hips. Tilt the shoulders down toward the raised hip.|@173,93,34,44 M173 137Q143 229 196 312 M94 159L266 191 M141 331L245 293|Place the ~support foot~ under the head. Let the other knee swing out. Swing the arms against the legs.|M245 293L199 415L171 535H229 M141 331L92 429L123 496H160 M94 159L113 246L169 311 M266 191L301 279L281 323|Cover the bent leg. If the head still sits above the planted foot, the figure can balance on that leg.||The chest and belt tip in opposite directions to steady the body on one foot.|The arm over the swinging leg moves back. That opposite motion makes the balance feel natural.
Passing in profile|Lean the ~spine~ slightly forward. Shorten the shoulder and hip lines as you look from the side.|@240,95,35,45 M230 140Q183 216 195 311 M177 169L239 181 M169 321L221 301|Stack one leg under the body. Lift the ~free knee~ and bend the opposite arm forward.|M221 301L206 414L213 538H275 M169 321L283 391L191 467L242 480 M177 169L123 254L68 280 M239 181L283 261L351 229|The raised foot needs clear space above the ground. That gap separates a passing step from a standing pose.||From the side, the two shoulders almost line up. Short guides leave room for the swinging arms.|Look for a clear triangle between the legs. It separates the lifted foot from the one holding the walker up.
#Turn a standing figure|Keep one person the same height while the chest and hips turn. Use the head to check the distance down to the feet.
Front view|Fit a ~head and rib cage~ above the halfway mark. Draw the chest line straight down.|@200,69,28,35 @200,193,69,78 M200 115V271|Place the ~hip box~ just below the ribs. Connect shoulders to wrists and hips to ankles.|M142 291H258L244 347H156Z M137 157L108 252L115 344 M263 157L292 252L285 344 M162 347L152 448L145 554 M238 347L248 448L255 554|The head fits about seven and a half times between crown and floor. Keep those limits when the body turns.|M68 34H335 M68 554H335|A straight line down the ribs gives you a middle to compare the left and right sides against.|Compare both wrists with the belt. Remember that height when you turn this same figure.
Three-quarter turn|Turn the ~chest~ to our right. Bow its center line to the right so we see more of one side.|@222,69,27,35 @208,193,65,78 M222 117Q277 191 222 269|Turn the ~hips~ back toward us. Add a narrow side to the box. Bring one knee forward.|M141 294L223 285L232 344L154 351Z M223 285L263 301L258 349L232 344 M147 158L105 242L148 328 M269 163L289 253L333 291 M169 350L120 436L147 554 M241 347L273 452L249 554|You can see the front and one side at once. The chest line shifts farther right than the belt center, so the person looks twisted.|M68 34H335 M68 554H335|Imagine a zipper. It slides toward the edge that turns away, leaving more shirt visible on the near side.|The narrow side of the belt box and the curved chest line tell you which part has turned farther.
Side stride|Keep the same height. Slide the ~chest line~ to the front edge of the egg on the right.|@230,69,30,35 @213,194,51,78 M236 125Q282 194 240 259|Narrow the ~hip box~. Swing the near arm back while the near leg steps forward.|M158 288L235 302L224 356L162 345Z M191 160L119 221L67 206 M239 159L285 230L341 184 M201 350L286 435L326 554 M172 347L153 457L59 535|The far shoulder is almost hidden. The two legs separate again below the hips, so the stride stays easy to read.|M68 34H335 M68 554H335|The chest looks thinner from this side, even though its height stays the same.|Follow the opposite swings of the near arm and leg. That separation makes the side view look like a step.
#Climb a high step|Follow the pull from a reaching shoulder down the back to the leg that pushes the body up.
Reach with the left arm|Lift the ~shoulder~ toward the rail. Curve the chest into the armpit and bend the elbow.|M123 180L201 167L259 130 M201 167Q251 231 259 130 M259 130L308 183L356 82 M123 180Q109 257 180 313|Round the raised ~thigh~ into a hard knee. Taper the calf to the foot on the step.|M180 313Q251 257 311 295L302 325Q247 329 197 361 M302 325Q331 368 304 421H360 M185 346L121 437L75 550|The bent leg takes the load next. Align the knee with the foot so the person can stand up.|@195,101,35,44 M274 424H378 M355 55V240|The arm starts at the raised shoulder. If the shoulder stays down, the hand needs an impossibly long reach.|The planted foot and the hand on the rail are the two places holding the climber up. Build the bend between them.
Back view|Raise the left ~arm~. Wrap the back into the armpit under the lifted shoulder.|M94 128L181 166L281 190 M94 128L58 184L41 77 M94 128Q86 237 167 304 M281 190Q250 268 235 315|Bend the near ~leg~ onto the step. Keep the other calf long above the pushing heel.|M167 304Q93 269 62 332L85 354L180 352 M85 354Q57 385 91 425H44 M235 315L263 423Q311 470 285 546|The long side of the back connects the reaching hand to the opposite foot. Try tracing that diagonal with your eye.|@197,102,36,45 M18 429H138 M41 53V235|The lifted arm pulls up one corner of the back, stretching the outline below the armpit.|Follow the outside edge from the lifted shoulder to the bent hip. It shortens as the knee comes up.
#Spot a friend|Turn a head toward a familiar face. Keep the eyes, nose and smile on the same turn.
Three-quarter smile|Round the ~skull and jaw~. Bend the middle line toward the right and wrap the eye guide across it.|@187,208,127,136 M65 245L107 374L243 452L303 315 M225 78Q304 221 243 452 M65 241Q194 273 312 235|Narrow the far eye. Lift both ~lower lids~ with the smile. Let the nose stick out past the middle line.|M133 253Q175 217 218 253Q175 269 133 253 M267 246Q291 222 307 244Q288 255 267 246 M253 251L282 319L245 327 M178 350Q235 395 277 348|A smile lifts the cheeks. Less white shows below the eyes, even on the narrow side.||A curved eye guide lets both eyes sit at the same height on a head that turns away.|Check the far corner of the smile against the far eye. Both have less room as the cheek turns away.
Side smile|Join the back of the ~skull~ to the jaw. Carry the eye guide out to the forehead.|@167,209,129,136 M155 303L193 396L280 427L299 365 M157 245H293|Draw one ~visible eye~ and the nose in front of it. Lift the corner of the mouth toward the ear.|M221 252Q250 225 279 249L228 264 M289 223L335 310L297 321L310 354L299 365 M232 340Q265 368 310 354 @151,267,21,34|From the side the far eye disappears. The lifted cheek and mouth corner still tell us who the person recognized.||The jaw starts near the ear. Locating that joint leaves enough room for the mouth below the nose.|The line between the lips runs back toward the cheek. Lifting its visible end carries the smile into the side view.
#Tie a shoe|Use the shoe as a wedge to judge how far a hand has to reach. Fit the finger joints around a lace.
Looking down|Block in the ~shoe~ from narrow heel to broad toe. Cross the laces over its top.|M132 229L255 229L313 480Q215 554 83 480Z M140 302L247 359 M246 302L143 359|Angle the ~palm~ over the shoe. Bend the thumb and index finger until their tips meet at the lace.|M70 111L193 123L221 218L123 267Z M193 123L249 192L243 263L201 328 M123 267L152 318L201 328 M165 245L199 282L193 300|The pinch works when the fingertips meet on the crossing. The nearer palm hides the shoe behind it.||The crossed laces give the fingertips a precise place to meet.|Follow the pinch down to the shoe. A gap between thumb and lace would make the fingers hover.
Side view|Draw a low ~shoe wedge~ with a flat sole. Pull one lace up from the slope.|M62 311L168 302L224 374Q350 392 361 454H56Z M59 432H351 M219 371L240 282|Narrow the ~hand~ as it turns sideways. Fold the short finger sections back toward the thumb.|M131 87L211 104L277 213L216 242Z M277 213L302 261L240 282 M216 242L209 270L240 282 M248 225L254 253L233 262|A little space between the palm and the shoe makes the lifted lace visible.||The loose end of the lace points to where the hand will pull.|Compare the wrist angle with the taut lace. One continuous direction makes the pull convincing.
#Zip a jacket on the move|Cloth stretches between the joints and collects inside a bend. Follow the same pull across shirt, jacket and trousers.
Walking|Wrap the ~jacket~ around the shirt. Draw the two open edges and pull a fold toward the raised elbow.|M85 162L161 118L239 118L304 155L329 325L235 354L209 184L166 353L74 325Z M161 118Q202 191 239 118 M166 322Q196 335 235 322 M229 237L297 182|Start the ~trousers~ under the hem. Add short folds behind the bent knee.|M99 336L82 544H152L192 389L267 455L225 530L285 546L331 440L288 342 M256 444L302 436L269 461|The jacket hides the waistband. The knee folds point to the bend so the leg still reads through loose fabric.||A raised elbow pulls at the coat before it changes the shape of the trousers.|The hem crosses the top of the legs. Stopping the trouser lines there keeps the coat in front.
Seated profile|Let the ~shirt hem~ stick out below a short jacket. Bunch the front above the lap.|M98 124Q178 72 231 137L245 243L217 273L246 304L108 321Z M113 321L121 340L260 318L246 304 M129 152L195 236L283 262 M174 242L208 229|Lay the ~thigh~ across the seat and drop the shin. Pinch the cloth inside the knee.|M121 340Q155 413 269 370L285 532H349L338 332Q332 299 260 318 M269 370L311 354L278 390|The chair stops the thigh. Folds build where the fabric runs out of space at the waist and knee.|M38 391H247 M68 391V553|Sitting shortens the front of the jacket. The extra cloth gathers just above the belt.|Compare the long back with the folded front. The difference can reveal a sitting pose even behind a desk.
#One character, two beats|Study a courier’s round cap and square bag. Keep those clues when you invent the next moment.
Waiting|Measure the ~cap and face~. The brim sticks out about a third of a head width.|@197,123,50,60 M145 116Q151 39 236 72L276 111H145 M217 126L228 139L211 140|Hang the ~bag~ at hip height. Plant both feet under the coat.|M153 181L241 181L259 339L127 339Z M154 183L246 286 M210 282H294V366H210Z M154 341L141 534H192 M220 341L246 534H301|Use the head width to remember the bag size. Those two shapes help readers recognize the courier in the next panel.||The cap brim points toward the face. Remember that direction as well as the size of the head.|Use the strap and the hem as landmarks. The bag falls just across their meeting place.
Running|Tilt the ~cap and face~ into the run. Preserve the long brim.|@263,129,49,60 M216 106Q242 41 311 92L343 139L216 106 M284 134L291 150L273 148|Swing the ~bag~ behind the hips. Stretch one leg forward and fold the other back.|M211 171L293 191L199 348L92 311Z M265 188L142 268 M54 228L138 251L115 332L31 309Z M165 342L282 381L349 511 M116 325L96 450L36 406|The strap stays on the shoulder while the bag swings. That change tells us the courier just took off.||Leaning the brim into the run makes the courier look toward the destination.|The cap leads and the bag trails. Those two familiar details now tell you the direction of travel.
#Look over a shoulder|The throat follows the head, while the hollow between the collarbones stays with the chest.
Facing us|Join the ~neck~ to both shoulders. Dip the line in the middle.|M144 172L135 308L52 355 M256 172L265 308L348 355 M135 308L200 337L265 308|Run the ~neck muscles~ down toward the dip. Mark the throat between them.|M142 195L191 330 M258 195L209 330 M182 255L200 272L218 255|The two diagonals frame the throat. The dip below them locates the middle of the chest.|@200,133,79,97|The dip where the collarbones meet is the fixed lower end of your neck guides.|Check whether the throat sits between the two sloping muscles. That keeps the head centered over the chest.
Looking left|Keep the ~shoulders~ still as the jaw moves toward the character’s left shoulder.|M144 166L135 308L52 355 M275 212L265 308L348 355 M135 308L200 337L265 308|Draw the long ~neck muscle~ from below the ear to the dip. Slide the throat right.|M151 164L198 333 M239 252L254 268L268 248|The long diagonal shows the turn even when the chin hides part of the neck.|M144 166Q99 30 242 43Q316 58 303 125L334 174L288 182L275 212L168 182|Keep the collarbones still to separate a head turn from a turn of the entire chest.|Compare the ear with the dip at the neck. Their offset tells you how far the head has turned.
#Raise an arm from behind|Watch the shoulder blade slide over the ribs as the hand reaches up.
Arms down|Slope the ~shoulders~ away from the neck. Mark the ridges below them.|M154 93Q157 161 58 187 M246 93Q243 161 342 187 M66 188L160 224 M334 188L240 224|Bring each ~blade~ to a low point. Leave a channel beside the spine.|M66 188L133 324L160 224 M334 188L267 324L240 224 M200 142V410|The lower points sit closer to the spine than the outer shoulders. Remember their height before lifting.|@200,301,121,158|The two ridges give the top edges of the shoulder blades a place to begin.|See how the two lower corners frame the spine. Their spacing is the starting point for an overhead reach.
Reaching up|Lift the right ~shoulder ridge~. Shorten the slope beside the neck.|M154 93Q157 161 58 187 M246 93L289 123L328 40 M66 188L160 224 M289 123L227 206|Swing the right ~blade tip~ out and up. Keep the left low.|M66 188L133 324L160 224 M289 123L317 266L227 206 M200 142V410|The blade turns to help the arm reach overhead. Compare the distances from its tip to the spine.|@200,301,121,158|The shoulder rises to help the hand get above the head. Its ridge can no longer match the resting side.|Check the raised side from neck to armpit. The upper slope shortens as the bottom of the blade swings out.
#Twist at the waist|The line down the belly connects the breastbone to the belt. It bends as the ribs turn.
Front|Draw the ~breastbone~ and the arch below it. Continue down the middle.|M200 101V231 M92 279Q162 263 200 231Q238 263 308 279 M200 231V481|Place the ~belly muscles~ on either side. Sweep the sides down toward the hips.|M148 252L161 447 M252 252L239 447 M151 313H249 M157 378H243 M92 279L139 418 M308 279L261 418|The middle line splits each short band into two. Start with that line to keep the pairs aligned.||The lower end of the breastbone marks where the ribs begin to spread to either side.|Follow the middle from chest to belly. Each short band should cross it without drifting sideways.
Turning left|Shift the ~rib arch~ toward the character’s left hip. Curve the middle back toward the belt.|M238 105L252 229 M102 275L252 229L307 281 M252 229Q258 366 200 481|Narrow the far ~belly muscles~. Pull the long side diagonally across the waist.|M191 248L161 447 M278 251L239 447 M184 309L266 323 M174 377L253 389 M102 275L158 414 M307 281L264 411|The left half turns away. Its bands look shorter even though the muscles have not shrunk.||The upper end of the middle line travels with the ribs while the lower end stays near the belt.|Look for more room between the bands and the outside edge on the side turned toward us.
#Chest on a curved surface|Start where the breast attaches to the ribs. A raised arm changes that attachment and the fold below it.
At rest|The gray oval is the rib cage. The collarbones run from the throat to the shoulders. Below them, draw two ~attachments~ where the breasts begin on the chest. Leave a gap over the breastbone in the middle.|M86 191Q134 132 191 207 M209 207Q266 132 314 191|Keep the upper curves. Add the ~lower folds~ where the breasts meet the ribs underneath. Then wrap a short guide across each breast.|M86 191Q57 332 151 323Q192 316 191 255 M314 191Q343 332 249 323Q208 316 209 255 M91 249Q137 284 186 251 M214 251Q263 284 309 249|The folds show where the weight settles with both arms down. The short lines show how a stripe on a shirt would bend over that rounded surface.|@200,251,135,169|The faint fan shapes are the chest muscles. Follow each one from the breastbone to the arm. The breast sits on top, so its outline crosses the muscle underneath. Draw only the blue curves.|Compare each short guide with the fold below it. The guide crosses the surface. The fold marks the bottom edge.
One arm raised|Lift the left ~attachment~ toward the arm. Keep the right at rest.|M86 191Q134 132 191 207 M209 207Q255 104 301 123 M301 123L344 43|Lift and shorten the left ~fold~. Raise its curved guide too.|M86 191Q57 332 151 323Q192 316 191 255 M301 123Q346 255 271 275Q224 287 212 242 M91 249Q137 284 186 251 M217 222Q265 246 316 184|The skin stretches on the raised side. Leaving both folds level would hide the pull of the arm.|@200,251,135,169|The chest muscles connect to the upper arms. Follow the character’s left arm outline to see how the raised arm stretches the muscle beneath the breast.|Look at the difference between the two lower edges. It should agree with which arm is raised.
#Back into hips|Use the small triangle at the bottom of the spine to connect the turn of the back to the top of the hips.
Standing|Sweep the ~back muscles~ from both armpits to the waist. Mark the groove between them.|M64 142Q88 312 155 357 M336 142Q312 312 245 357 M200 121V365|Join the ~hip ridges~ to the two dimples. Drop a triangle between them.|M77 406Q103 337 167 366 M323 406Q297 337 233 366 M167 366L200 429L233 366Z|The triangle points down between the hips. Its top edge gives you a short belt line to check against the shoulders.||The wide back narrows before the hip bones begin. That change tells you where the waist belongs.|Use the groove down the back to find the space between the dimples. This connects the back to the hips.
Leaning|Stretch the left ~side~. Bend the groove toward the higher hip.|M105 85Q69 249 135 380 M356 189Q301 301 249 331 M255 115Q283 280 199 354|Tilt the ~hip ridges~ up on the right. Rotate the triangle with them.|M71 438Q94 374 166 370 M310 370Q286 303 231 340 M166 370L221 413L231 340Z|The shorter distance from armpit to hip tells you where the skin will bunch.||One side of the back gets shorter as the shoulder comes closer to the hip.|The groove bends toward the tilted triangle. They should look like two parts of one continuous spine.
#Curl and turn|The inside of a bent elbow bunches up while the back stretches. Follow that bend into the wrist.
Palm up|Curve the ~upper arm~ gently toward the bend. Bring the straighter back edge to the elbow.|M86 114C129 111 159 231 177 316 M86 114C45 134 91 252 139 354L177 316|Bridge the ~forearm~ to the thumb side. Narrow it near the wrist.|M177 316Q227 273 330 246 M139 354Q188 371 340 276 M163 285Q183 350 330 246|The thick mound sits near the elbow. The wrist stays narrow enough for the hand to turn.|M330 246L374 222L386 249L340 276|A bent elbow leaves less space for the muscle on the front of the arm. Its outline rounds outward.|Trace the thumb side back from the hand. It should meet the thicker part of the forearm just below the bend.
Palm down|Open the ~elbow~ and lengthen the front curve.|M76 104C110 92 153 201 176 293 M76 104C41 134 82 243 139 324L176 293|Cross the ~forearm guide~ toward the turned thumb. Taper both edges to the wrist.|M176 293Q242 299 345 401 M139 324Q196 392 325 427 M166 271Q239 348 325 427|One forearm bone turns across the other. The diagonal changes even though the elbow stays in place.|M345 401L383 439L362 461L325 427|Opening the elbow straightens the front edge and makes the point at the back less prominent.|Use the diagonal reaching the wrist to check the hand turn separately from the elbow bend.
#Plant a leg|Follow the long diagonal from the outer hip to the inner knee. Use it to place the muscles around the thigh.
Bearing weight|Mark the ~hip socket~ and angle the thigh bone inward. Cap the outer hip.|M97 113L245 96 M136 149L224 445 M97 113Q58 196 118 218L155 123|Sweep the ~diagonal muscle~ across the thigh. Add the teardrop above the inner knee.|M105 152Q181 250 254 424 M247 305Q293 413 254 424L226 401 M118 218Q112 341 203 449|The side muscle steadies the pelvis. The small bulge near the knee sits on the opposite edge.||The thigh bone starts inside the hip outline. Leave room outside it for the muscles holding the leg steady.|The diagonal ends on the inner side of the knee. Follow it to check which leg you are drawing.
Stepping out|Spread the ~thigh~ away from the body. Keep the hip cap above the leg.|M144 111L294 132 M180 157L89 439 M144 111Q88 145 111 222L180 157|Wrap the ~diagonal~ toward the inside of the bent knee. Add the small bulge there.|M122 151Q168 270 127 427 M176 326Q180 420 127 427L110 396 M111 222Q54 348 65 434|Moving the knee changes the slant of the whole thigh. The inner bulge still belongs beside the knee.||Moving the knee outward changes the direction of the whole thigh, starting at the hip.|Compare the kneecap with the hip socket. The outer edge and inner muscle must travel with the same leg.
#From knee to heel|A hard shin edge and a soft calf meet at a narrow ankle. Follow the heel cord to see which way the foot points.
Three-quarter leg|Cut a flat face on the ~kneecap~ and run the shin down from its lower edge.|M177 105L247 122L238 187L204 204L172 169Z M204 204L227 476|Stagger the two ~calf curves~. Narrow them toward the heel cord.|M172 169Q80 243 155 364L168 472 M238 187Q304 308 227 476 M155 364L158 506L209 521|The two calf bulges peak at different heights. The long straight shin keeps the leg from looking like a balloon.||A kneecap has a front and a side. Their different widths help turn the shin toward us.|Compare the straight shin ridge with the long calf curve. That contrast gives the lower leg a front and a back.
Heel raised|Point the ~kneecap~ toward the right edge of the page and slope the shin back toward the ankle.|M239 103L298 134L282 199L243 198Z M282 199L183 446|Bow the ~calf~ behind the shin. Pull a thin cord down to the lifted heel.|M239 103Q115 205 121 317L112 447 M245 195Q185 244 161 355L139 441 M112 447L155 478L284 533|The cord joins the back of the heel. Follow it to see how rising onto the toes changes the foot angle.||The shin slopes back under a knee that has moved forward over the foot.|Follow the heel cord into the sole. Its raised endpoint explains why the foot slopes down toward the toes.
#Sit and lean|Soft tissue spreads against a chair and folds where ribs and hips move closer together.
Sitting tall|Curve the ~belly~ out from the ribs. Draw a straighter edge over the back of the hips.|M234 124Q226 204 265 266Q286 323 236 349 M107 125Q143 245 93 338|Flatten the ~seat contact~ and tuck a short crease above the thigh.|M93 338Q59 417 142 417H289 M236 349Q277 331 341 358 M215 344L252 355|The chair presses upward. A flat patch shows weight better than a round outline touching at just one point.|M43 418H367|The belly can curve outward while the spine keeps the chest upright.|The thigh runs along the chair while the upper body rises above it. Keep the belly resting just over that join.
Leaning forward|Tilt the ~back~ over the lap. Compress the belly against the thigh.|M241 95Q123 183 89 335 M338 173Q258 252 269 315L228 352|Bunch two ~folds~ at the bend and keep the seat flat.|M214 296L269 315L206 324 M228 352Q306 321 355 359 M89 335Q52 417 142 417H289|The skin stretches across the back while the front gets shorter. Put the folds only on the short side.|M43 418H367|Leaning reduces the space between ribs and thighs, so the belly needs somewhere to fold.|Locate the seat before adding creases. It keeps the hips from moving forward with the chest.
#Same floor, different builds|Use the head as a ruler, then change how much height goes to chest and legs. These are examples, not rules for age.
Compact child|Make the ~head~ large beside a short chest. Count the head heights to the floor.|@198,145,48,58 @198,283,61,72|Place the ~hips~ low. Use short steps from hip to knee and knee to ankle.|M150 358H246L234 409H162Z M162 409L142 478L138 551 M234 409L253 478L259 551 M140 248L102 371 M256 248L294 371|A larger head takes more of the available height. Simply shrinking an adult would leave the legs too long.|M59 552H341|A large round head leaves less room for the body between chin and floor.|Check where the hands reach beside the hips. Short arms and legs need to agree with the head count.
Long stride|Use a smaller ~head~ and raise the chest.|@218,84,29,37 @205,202,60,77|Lift the ~hips~. Spread the long legs into a stride.|M145 287L257 299L240 341L153 335Z M153 335L121 438L56 551 M240 341L287 435L336 551 M149 173L88 298 M259 172L327 286|The floor stays still. Lifting the hips gives the legs more space without stretching the whole body.|M39 552H368|The smaller head frees up height for a longer chest and legs without moving the floor.|Check the length on both sides of the knees. A wide step should change the leg angles without changing the person’s build.
Older walker|Shift the ~head~ in front of the chest and curve the back slightly.|@265,124,34,43 @194,242,67,82 M249 157Q98 163 149 327|Bring the ~feet~ under the leaning body. Rest one hand on a cane.|M142 321L244 338L227 389L153 381Z M153 381L204 463L161 552 M227 389L268 463L243 552 M220 193L255 302L337 338 M337 338L350 552|The forward lean comes from the pose. Keep the adult head size so the shorter stance still looks grown.|M39 552H368|The rounded back moves the head forward, changing where the person needs support.|Find the ground under the cane as well as the feet. Together those contacts explain the forward lean.
#Build a face over bone|Seat the eyes below the brow and let the cheekbones lead you to the jaw hinge.
Front|Draw the ~brow~ over two hollow sockets.|M78 205Q139 175 200 206Q261 175 322 205 @139,244,48,36 @261,244,48,36|Join the ~cheekbones~ to the jaw hinges. Angle both sides toward the chin.|M79 232L101 294L155 319 M321 232L299 294L245 319 M86 270L113 387L200 443L287 387L314 270|The cheek is widest just below the eye. The jaw turns lower down.|@200,215,129,142|The brow gives both eye openings a shared roof. Their inner corners leave room for the nose.|Line up the outer eye corners with the cheekbones. This keeps the cheeks between the sockets and the turning jaw.
Three-quarter|Shorten the far ~socket~ under the turning brow.|M90 205Q182 165 250 205L315 189 @177,245,53,39 @285,232,29,33|Pull the near ~cheek~ toward the ear and move the chin right.|M95 232L141 307L204 321 M313 231L301 284L280 296 M91 254L118 369L248 443L302 346|The near hinge stays by the ear as the chin travels around the face.|@200,215,129,142|The far socket wraps around the skull, leaving less of its opening visible.|A narrow far cheek and a wide near cheek should agree with the two socket widths.
#Follow a moving camera|Keep the ear attached to the jaw as the camera moves above, below and behind a tilted head.
From above|Tilt the ~skull~ and bow the eye line down.|@188,222,127,147 M66 248Q168 374 312 263|Tuck the ~chin~ close to the eye line. Place the ear high.|M74 248L133 362L248 403L303 312 @78,241,22,39|More of the crown shows while the chin slips underneath.||A downward bow in the eye guide leaves room for the crown to come into view.|Compare ear height with the eyes. Their offset reinforces the view down onto the face.
From below|Roll the ~head~ left and arch the guide upward.|@201,234,130,143 M74 232Q154 113 327 205|Expose the underside of the ~jaw~ and lower the ear.|M74 232L131 392L244 358L315 286 M131 392L209 427L315 286 @86,289,23,38|The chin blocks part of the face as the camera drops.||The upward bow shows that the viewer can see under the front of the head.|Trace from ear to chin along the underside of the jaw. That edge carries the low camera angle.
Behind the turn|Round the ~back of the head~. Slide the eye guide to the far edge.|@193,226,139,157 M290 209L336 194|Place the ~ear~ near the outer edge. Show just a slice of jaw.|@276,270,26,43 M280 310L318 352L328 243 M123 363L115 447|The back of the skull hides most of the face. The ear tells us which way the person turned.||The round back of the skull takes over as the features travel past its edge.|Find the thin slice of jaw beside the ear. Too much cheek would bring the face back toward us.
#Fold an ear|Start with one outer ribbon. Fit the fork and the small flap around the hollow inside it.
Side|Sweep the ~rim~ into a soft lobe. Double back inside it.|M103 313C8 13 402 39 302 285Q269 342 240 428Q184 509 128 403 M129 239C65 66 359 82 282 258|Split the ~inner ridge~ in two above the hollow. Add the little flap at its entrance.|M213 386Q291 257 196 158 M246 265L258 165 M212 234Q117 246 164 353L209 343 M111 298L155 321L115 352|The fork surrounds the hollow without filling it. Leave a gap behind the flap.||The outer rim sets the height and tilt of the entire ear before you fit the small folds.|Look for a hollow surrounded by the fork and rim. Keeping that opening clear gives the ear depth.
Turning away|Compress the ~outer rim~ sideways. Keep its height.|M156 318C103 31 331 52 259 303L220 435Q173 498 155 395 M167 218Q205 23 256 216|Fit the ~fork and flap~ into the thinner space.|M211 387Q250 264 199 168 M224 258L240 179 M211 240Q168 282 193 347 M151 291L183 321L156 342|The near rim now hides part of the hollow. Fewer lines fit inside.||The ear turns like a shallow cup. Its opening looks narrower while the distance from top to lobe stays similar.|Check whether the front flap covers more of the hollow. That overlap helps sell the turn.
#Blink over a round eye|The lids slide over the same ball. They hide the iris a little at a time.
Open|Arc the ~lids~ between two corners. Add thickness below.|M58 288Q182 139 339 273 M58 288Q190 404 339 273 M93 326Q208 417 312 307|Stop the ~iris~ at the lids. Add the inner corner and short lashes.|M144 228Q126 308 168 343 M241 222Q269 302 226 339 M58 288L82 282L95 307 M283 235L310 208 M307 250L342 228|The top lid covers the iris. A full circle would make this relaxed eye look startled.||The upper and lower edges meet at two fixed corners. Those corners anchor the blink.|Compare the lashes with the upper edge of the iris. Both should stop where the skin covers the eye.
Half shut|Drop the ~upper lid~ toward the lower one. Keep both corners in place.|M58 288Q191 248 339 273 M58 288Q194 376 339 273 M96 316Q200 373 298 305|Shorten the visible ~iris~. Turn the lashes down.|M140 269L148 322 M248 265L246 318 M58 288L82 285L94 304 M281 267L310 288 M307 269L337 287|The iris stays the same width. The moving lid hides its top.||Only the middle of the lid needs to travel far. The corners barely move during the blink.|The iris keeps its width while the visible strip gets shorter. That tells us the lid moved over it.
#Follow a fingertip|Pair the direction of both eyes with one light source. Reflections and gaze give different clues.
Looking left|Draw the ~lids~ and repeat a softer crease above each.|M39 277Q107 207 174 277Q112 336 39 277 M226 277Q293 207 361 277Q295 336 226 277 M52 243Q111 191 168 250 M237 250Q293 191 349 243|Move both ~irises~ toward the character’s left ear. Place a small light spot high on the left of each.|@131,274,24,26 @319,274,24,26 @121,264,6,6 @309,264,6,6|Both eyes leave a bigger white gap on the left. Matching highlights keep them under one lamp.||The creases follow the shape of the upper lids. They help you keep the two eyes facing one direction.|Compare the white gaps beside the irises. Both should put the target on the same side of the face.
Near focus|Lower the ~lids~ slightly as the finger comes close.|M39 277Q107 222 174 277Q112 336 39 277 M226 277Q293 222 361 277Q295 336 226 277 M64 245Q110 218 158 251 M243 251Q293 218 336 245|Bring the ~irises~ inward. Keep the reflections on the same side.|@140,278,21,22 @260,278,21,22 @131,267,5,5 @251,267,5,5|A nearby target between the eyes makes them turn toward each other.|M187 480V389Q200 354 213 389V480|Lowering the eyelids slightly suggests attention to something close and just below the face.|The pupils move inward but the reflections still face the same lamp. Separate gaze from lighting.
#Turn the nose|Think of the tip as a small roof over two openings. Turn the roof and the openings together.
Front|Taper the ~bridge~ into a rounded tip.|M164 114L151 284 M236 114L249 284 M151 284Q200 245 249 284Q200 370 151 284|Wrap the ~wings~ around the openings. Drop a short divider between them.|M151 269Q64 302 124 349 M249 269Q336 302 276 349 M124 349Q143 316 181 347 M219 347Q257 316 276 349 M181 347Q200 383 219 347|Each opening sits under a wing. The divider hangs below the tip.||The bridge fixes the center of the tip, leaving room for a wing on either side.|Compare the nostrils with the divider between them. The whole nose should sit on one central line.
Looking up and left|Push the ~tip~ toward the character’s left cheek and lift it above the wings.|M178 130L192 257 M232 124L276 235 M192 257Q222 199 276 235Q277 303 192 257|Open the near ~nostril~ wider and tuck the far one behind the tip.|M190 239Q67 276 119 361 M278 252Q319 288 289 328 @167,324,46,22 @272,310,19,14 M219 276L213 348L243 357L255 281|Looking up exposes the underside. Turning left makes the far opening look narrower.||The raised tip uncovers the underside of the nose. The turn also shifts it toward the far wing.|One opening should be easier to see. If both are equal, the turn may disappear.
#Speak a word|Watch how opening the jaw moves the lower lip and chin while the top teeth stay with the skull.
A small smile|Bow the ~upper lip~ above a gently curved opening.|M85 272L161 239L200 252L239 239L315 272 M85 272Q200 303 315 272|Show one thin ~teeth band~. Round the lip and chin beneath it.|M85 272Q200 333 315 272 M142 311Q200 346 258 311 M125 403Q200 446 275 403|The top teeth read as one bright strip. Separate tooth outlines would compete with the smile.||The two high points on the upper lip help center the mouth beneath the nose.|The corners stay above the lowest part of the smile. That curve matters more than outlining teeth.
An open vowel|Narrow the ~mouth~ and keep the double peak above it.|M119 251L173 217L200 232L227 217L281 251 M119 251Q200 225 281 251|Keep the ~upper teeth~ high while dropping the lip and chin.|M126 270Q200 295 274 270 M119 251Q200 426 281 251 M154 357Q200 394 246 357 M129 467Q200 512 271 467|The chin drops with the lower jaw. Moving only the lips would make speech look stiff.||A narrower opening at the corners leaves the middle free to stretch downward.|Check the new distance from nose to chin. The jaw must make room for the open sound.
#From a laugh to a shock|Coordinate brows, eyelids and mouth. Changing just the mouth often leaves the expression unclear.
Joy|Lift the ~cheeks~ into the lower lids. Relax the brows.|M82 220Q135 181 181 208 M219 208Q265 181 318 220 M94 269Q137 233 182 268 M218 268Q263 233 306 269|Turn the ~smile~ up at both ends. Echo the lifted cheeks.|M123 321Q200 415 277 321Q200 362 123 321 M107 305L134 289 M266 289L293 305|The eyes squeeze as the mouth widens. Together they make the laugh feel real.|%face|The cheeks rise from underneath, pushing the lower lids into an upward bow.|Hide the smile. The raised lids should still carry some of the laughter.
Surprise|Raise both ~brows~ and open the lids around the eyes.|M82 184Q132 127 181 180 M219 180Q268 127 318 184 @137,244,39,43 @263,244,39,43|Center the ~pupils~ and drop the jaw into a round opening.|@137,244,13,16 @263,244,13,16 @200,367,38,45|A dropped mouth and raised brows pull apart. The whole face suddenly looks longer.|%face|Relaxing the brow upward leaves extra space above the eyes.|The eye openings and mouth both grow taller. Their shared direction makes the change feel sudden.
Anger|Lower the inner ~brows~ and tighten the eyes below.|M86 189L184 235 M216 235L314 189 M95 237L180 252L113 265 M305 237L220 252L287 265|Pull the ~mouth corners~ down. Press the lips together.|M126 369Q200 322 274 369 M156 364Q200 347 244 364|The inner brows press down toward the nose. The tight mouth adds to that tension.|%face|The inner ends of the brows move toward the bridge of the nose, narrowing the eyes.|Compare the slopes at the brows and mouth. Both sets of lines direct attention inward toward the nose.
Sadness|Lift the inner ~brows~ and let the outer corners of the eyes droop.|M86 221Q153 211 184 173 M216 173Q247 211 314 221 M95 267Q143 214 180 235 M220 235Q257 214 305 267|Keep the ~mouth corners~ low. Let the lower lip soften.|M126 369Q200 322 274 369 M174 384Q200 374 226 384|Compare this with anger. The mouth is almost the same, but lifting the inner brows changes what the viewer feels.|%face|Lifting the inner brows opens a small wedge above the eyes, as if the forehead is pulling upward.|The inner brows rise while the mouth corners fall. Opposing pulls make the face look strained.
#Hide a reaction|A tiny difference between the two sides can show what someone is trying to hold back.
Uneasy doubt|Raise just one ~brow~. Tighten the opposite lid.|M83 173Q135 131 181 188 M219 213L309 224 M96 250Q137 217 181 250 M219 254L303 250|Wrinkle one side of the ~nose~ and lift the lip on that side.|M225 260L239 276 M218 272L232 288 M143 363Q213 374 270 334 M255 310L278 336|The high brow asks a question. A nose wrinkle adds a hint of disgust.|%face|A difference between the two brow heights suggests a question before you draw the mouth.|Look at which side of the nose wrinkles. The raised lip should join that same movement.
Holding back tears|Stretch the ~eyes~ wide under worried brows.|M87 211L182 166 M218 166L313 211 M88 247Q132 187 179 239 M221 239Q268 187 312 247|Pool a thin ~tear line~ against the lids. Press the lips together.|M88 247Q143 274 179 239 M221 239Q269 274 312 247 M110 265L164 260 M236 260L290 265 M143 363Q197 344 257 363 M168 371H232|Wide eyes suggest fear. The thin band of water and pressed lips show the effort to stay calm.|%face|The lifted inside ends of the brows show strain even before the eyes fill.|The eyes are opening while the lips press closed. That conflict can suggest an effort to stay composed.
#Recognize the same smile|Keep a wide jaw and one higher eye while age and expression change the skin around them.
Relaxed|Block in the ~temples and jaw~. Keep the chin short.|M75 181L89 364L155 424H245L311 364L325 181 M75 181Q200 12 325 181|Lift the right ~eye~ slightly. Add a quiet smile.|M106 237Q146 207 181 237 M219 248Q253 218 292 248 M149 334Q202 367 251 330|A small uneven feature is easy to remember. Keep it when you draw the same person later.||The width at the temples and the angle of the jaw are useful clues to remember between portraits.|Notice which eye sits higher and which way the smile tips. Save those small differences for the older face.
Years later|Repeat the wide ~jaw~ and the unequal eye heights.|M75 181L89 364L155 424H245L311 364L325 181 M75 181Q200 12 325 181 M106 237Q146 207 181 237 M219 248Q253 218 292 248|Deepen the ~smile~ and place short folds beside the eyes and mouth.|M133 323Q200 401 267 319 M165 289Q119 306 123 353 M235 289Q281 306 277 353 M105 237L86 223 M108 243L89 251 M293 248L310 232 M292 252L311 264|Put folds where the cheeks push upward. The jaw and eye heights still identify the sitter.||Keeping the skull width steady lets you age the face without turning it into a different person.|The older face still has the same uneven eye heights. Check those before deciding how many folds to keep.
#Turn a haircut|Leave room above the skull and follow the same part down into the fringe.
Front|Lift the ~crown~ above the skull. Place the part just to the character’s right of center.|M56 306Q5 28 192 38Q375 33 344 305 M156 48L141 133|Split the ~bangs~ at the part. Show two corners of the hairline.|M141 133L77 223L107 139 M141 133Q181 197 235 217L208 151L312 214 M91 189L111 173 M291 189L312 173|Hair grows away from the part. Bigger groups keep the forehead visible.|%face|Hair needs room above the skull. The part tells you where the two big groups separate.|Check that the tips lead back toward the part. That connection keeps the fringe attached to the crown.
Profile|Carry the ~crown~ behind the ear. Slide the part toward the front.|M96 378Q4 141 157 57Q292 8 336 184 M257 65L277 140|Sweep the ~fringe~ forward. Curve the longer group behind the ear.|M277 140L354 231L307 194L322 248 M277 140Q174 186 191 285L114 361|The fringe projects beyond the forehead while the back still follows the skull.|%profile|In profile you can see how far the hair projects behind the skull.|Follow the group behind the ear and the one crossing the forehead. Their overlap locates the ear between them.
#From smooth to coiled|Trace one path from root to tip. Compare how much length each bend uses.
Loose lock|Start with ~straight edges~ and ease into a wide S.|M135 86V203C136 292 296 295 184 472 M219 86V181C219 269 354 323 184 472|Turn a ~curl~ over the front. Stop the hidden part where it meets the edge.|M141 234Q259 203 288 290Q314 348 233 375 M251 321Q201 332 174 296|The outside edge changes direction slowly. The crossing shows which part comes forward.||A straight start gives the broad first wave room to change direction.|Follow the outside edge into the crossing. The bend should flow into the curl without a sharp corner.
Tight lock|Stack short ~coils~ under the root.|M159 92C303 94 299 191 155 201S45 301 210 307S302 414 161 421|Fold the ~inner edge~ around the same turns. Close the tip.|M159 92Q29 132 155 201Q305 238 210 307Q71 352 161 421L210 491|Shorter turns pack more hair into less height. Keep the openings large enough to read.||Closely spaced turns use up length quickly. Decide how many loops fit before adding the second edge.|Look for a small opening inside each turn. A completely filled loop can look like a knot.
#Gather and braid|Group small coils into one large shape. Follow the pull toward the tie before drawing the loose ends.
High puff|Build a ~puff~ with a few uneven rounded clumps above the tie.|M160 164Q51 133 100 79Q122 24 185 48Q250 8 283 65Q362 140 237 164 M160 164H237|Sweep the ~twists~ in pairs toward the tie.|M68 294Q67 188 162 165 M92 302Q102 205 179 166 M310 294Q309 188 233 165 M281 293Q276 210 213 166|Tight roots point into the band. Beyond the band, the outline opens out again.|@190,319,123,151|The band gathers many roots into a single narrow point before the hair opens out.|Check the change from smooth pulled hair to uneven clumps. The tie belongs where that change happens.
Back braid|Curve the ~sections~ into the tie behind the head.|M72 192Q77 45 200 69Q323 45 328 192 M72 192L166 253H234L328 192 M124 119L215 251 M278 125L188 251|Alternate the ~braid~ from left to right. Narrow it near the end.|M166 253Q130 287 226 330Q280 363 180 409L212 481 M234 253Q273 286 174 330Q120 363 220 409L188 481 M183 477H216|Each outside section crosses toward the middle. The crossings get smaller as less hair reaches the tip.||The first two groups come together at the back of the skull. Their meeting point centers the braid.|Read down the braid one crossing at a time. Alternating sides keeps it woven rather than twisted.
#A bearded runner|Loose hair trails behind a moving head. Short facial hair follows the mouth and jaw.
At rest|Tie the ~ponytail~ behind the skull. Let it hang straight down.|M104 168Q27 176 65 401Q119 299 104 168 M246 112L293 225|Split the ~mustache~ below the nose. Turn the beard under the jaw.|M315 311L258 339L296 344 M315 311L331 338 M176 287L214 399L292 453L306 354 M214 399L268 378|The tail hangs under its tie. The beard changes direction at the corner of the jaw.|%profile|A hanging tail lets you locate the pull of gravity behind the head.|The tail starts behind the skull while the beard starts on the chin. Their different roots explain why the tips hang apart.
Into the wind|Sweep the ~tail~ back. Let one loose lock lag above it.|M112 172Q64 97 15 154Q58 162 112 201 M249 88Q189 42 87 72|Keep the ~mustache~ at the lip. Blow the beard tip back.|M315 311L258 339L296 344 M315 311L331 338 M176 287L161 412L273 397L306 354 M161 412L253 358|The roots stay fixed. Only the longer ends travel far from the face.|%profile|The hair nearest the tie moves with the head. The far end is free to drift backward.|Compare the tail and beard tips. Both should respond to the gust while the mustache stays near the mouth.
#Cup the palm|The thumb pad and little-finger pad frame a hollow above the wrist.
Palm up|Round the ~pads~ on opposite sides. Leave a channel between them.|M137 425Q27 318 89 214Q191 252 174 407 M251 425Q344 327 306 221Q239 279 225 406|Bend the ~creases~ around the pads and join the wrist.|M89 214Q221 183 306 221 M116 260Q177 281 208 367 M137 425L132 521 M251 425L261 521|The crease wraps around the thumb because that pad folds inward when you grip.||The two fleshy pads frame the hollow where a small object could rest.|Trace the thumb crease toward the wrist. It wraps around a mound rather than cutting straight through the palm.
Cupped|Bring the ~pads~ closer and let the near one hide part of the far side.|M148 416Q63 291 138 184Q240 251 232 380 M216 292Q308 139 292 263L252 415|Shorten the ~creases~ and narrow the wrist.|M138 184Q214 147 292 213 M158 227L234 298 M148 416L163 512 M252 415L266 512|A deep cup leaves less of the palm visible between the two mounds.||Folding the sides inward hides some of the far pad behind the near one.|Check how little of the flat palm remains. The shortened creases should fit inside that smaller view.
#Flex a finger|Find the joints before placing the nail. A tendon leads from the hand into the longest section.
Extended|Taper the ~finger~ from base to tip. Mark two joints.|M132 428L148 155Q197 45 245 155L263 428 M144 227H250 M138 305H256|Wrap a ~nail~ over the tip. Add short folds and the long tendon.|M162 193L165 150Q197 114 230 150L233 193Z M163 237H223 M168 316H227 M188 408L172 537|The nail stops above the first fold. The longest section leads back into the hand.||The two bends divide the finger into unequal lengths. Find them before deciding how long the nail can be.|Follow the ridge from the hand toward the base of the finger. It should point along the same long section.
Hooked|Turn the last two ~sections~ toward the right.|M84 419L105 217L236 156L324 236 M166 437L173 278L222 242L274 289Q310 308 324 236|Turn the ~nail~ with the tip. Bunch the folds inside each bend.|M274 202L313 239L298 270L257 232Z M173 278L147 250 M222 242L229 211 M119 409L89 525|The tip now faces sideways. The nail tells us its direction even if the outline is simple.||A bent fingertip needs two changes of direction between its base and nail.|Look for the nail on the outside of the hook and folds on the inside. Those details show which way the finger curled.
#Catch a handle|Open fingers spread from the palm. They fold into the palm when the thumb locks a grip.
Precision pinch|Fan three ~fingers~ behind the reaching index finger.|M88 367L42 190L85 305L81 120L132 297L151 84L174 291 M174 291L226 132L305 210|Meet the index with the ~thumb~. Curve the palm into the wrist.|M305 210L294 305L234 420L135 432L88 367 M177 349Q207 264 305 210|Only two tips make contact. The other fingers can stay open.|@324,187,29,29|The open fingers make room for the index finger to move toward the thumb.|Check whether the tips touch the same tiny object. That shared contact is what makes the gesture a pinch.
Power grip|Stack four bent ~fingers~ across the handle.|M92 189Q228 139 273 205L252 243H111 M111 243H252L268 299H105 M105 299H255L248 352H117 M117 352H236L219 401H138|Fold the ~thumb~ across the fist. Close the heel of the palm.|M92 189L56 269L138 401 M277 373L314 250L241 172L172 211L253 267|The fingertips disappear behind the handle. The thumb stops the fingers from opening.|M166 60V155 M215 60V155 M166 404V535 M215 404V535|The width of the handle determines how far the fingers can wrap around it.|The thumb crosses in front of the curled fingers. A clear overlap makes the grip look secure.
#Roll through a step|Follow the weight from heel to toes. Let the shoe bend at the ball of the foot.
Heel strike|Drop a tilted ~ankle~ onto the heel. Keep the toe end high.|M121 104L81 347L107 435 M216 105L182 296L333 288 M84 323L117 338L179 301|Round the ~toe box~ and run the sole back to the heel.|M333 288Q376 293 350 334L107 435 M345 317L104 418|At first contact only the heel meets the ground. The sole slopes up toward the toes.|M42 436H371|The ankle starts behind the raised toes. That angle lets the heel arrive first.|Follow the sole toward the toe. A widening wedge of air separates first contact from a planted foot.
Toe off|Raise the ~heel~. Tilt both ankle marks forward over the foot.|M192 96L94 272L68 311 M263 140L198 309L273 394 M113 242L148 264L215 245|Bend the ~sole~ near the toes. Keep a short flat patch on the floor.|M68 311L242 435H346Q351 390 273 394 M89 302L249 418H342 M265 389L245 433|The ankle rises while the toes stay down. A straight sole would make the shoe look rigid.|M42 436H371|The ankle travels forward above the toes, pulling the heel clear of the ground.|Find the last flat patch beneath the shoe. It gives the leg something to push against.
#Walk into a run|Track the hips against the same floor across four moments. Watch which foot is carrying the weight.
Contact|Lean the ~body~ forward a little. Swing one arm across the chest.|@214,95,32,43 M211 138L189 301 M203 163L265 242L319 202|Spread the ~legs~ until one heel and the other toe touch down.|M189 301L291 418L333 533L373 514 M189 301L95 419L39 497L70 533|The feet are farthest apart here. Both touch the ground briefly.|%floor|A slight lean carries the chest toward the landing heel while the arm balances the step.|Compare the height of the front heel with the rear toe. Both belong on the same ground at this instant.
Down|Lower the ~hips~ and head together. Swing the arm down.|@224,125,32,43 M219 168L205 331 M213 194L258 278L310 266|Bend the ~front knee~ over the planted foot. Lift the back heel.|M205 331L311 405L273 533H330 M205 331L125 441L52 481L91 533|The front knee bends to absorb the step. That is why the head drops.|%floor|The hips descend with the head as the front leg begins taking the body’s weight.|The lowered hip and bent knee should agree. If the head stays high, the step may look weightless.
Passing|Raise the ~body~ over the planted leg. Let the arm hang near the hip.|@208,89,32,43 M205 132L192 295 M200 160L183 259L214 319|Stack the ~support leg~ and swing the other knee past it.|M192 295L202 414L195 533H249 M192 295L271 404L145 456L188 484|Only one foot holds the walker up. Leave light under the passing foot.|%floor|The chest moves above the one leg that is carrying the walker.|Follow the free knee past the standing leg. The foot must clear the floor before swinging forward.
Flight|Tilt the ~chest~ into a sprint. Pump both arms.|@261,76,32,43 M249 119L175 265 M231 155L296 220L345 151 M231 155L118 152L59 232|Lift both ~feet~. Drive one knee forward and fold the other back.|M175 265L307 302L341 422L383 435 M175 265L119 408L40 324L25 372|No foot touches the floor during flight. That gap makes this a run.|%floor|A stronger forward lean sets up the high knee drive of a run.|Compare this with walking contact. Here the entire body is traveling through the air between footfalls.
#Jump and land|Track one jumper from a crouch through the air. Use the same floor to compare height.
Prepare|Fold the ~chest~ forward and swing the arms behind.|@253,231,32,43 M231 274L131 398 M218 294L66 317|Bend the ~legs~ deeply over flat feet.|M131 398L285 401L174 533H245 M131 398L242 425L136 533H179|Bending first leaves room to push against the floor.|%floor|The backward arm swing leaves room for a strong forward sweep at takeoff.|Look for the small space between chest and thighs. That closed shape will open during the push.
Take off|Reach the ~arms~ up past the head.|@228,152,32,43 M211 195L172 346 M210 212L298 64 M210 212L250 46|Straighten the ~legs~ through the toes.|M172 346L130 508L167 533 M172 346L186 505L218 533|The knees open as the heels lift. The last contact is at the toes.|%floor|Swinging the arms upward helps carry the body out of the crouch.|Trace the longest line from fingertips to toes. Its angle predicts where the jumper will travel.
Highest point|Lift the ~body~ and spread the arms for balance.|@227,76,32,43 M219 119L177 246 M214 136L76 194 M214 136L347 108|Tuck the ~knees~ toward the chest. Keep clear air under the feet.|M177 246L304 260L217 375L259 401 M177 246L204 326L89 387L133 417|The jumper briefly stops rising. Bent legs make the gap below easier to see.|%floor|Spreading the arms makes it easier to picture the body balancing in midair.|Check the empty space beneath the tucked feet against the floor line. That gap is part of the jump.
Landing|Pitch the ~body~ forward. Reach both arms out.|@236,204,32,43 M212 247L144 363 M200 267L351 309 M200 267L310 341|Fold the ~knees~ again and plant the feet.|M144 363L267 401L189 533H258 M144 363L229 421L136 533H181|The knees bend to slow the fall. Compare the forward arms with the backswing at the start.|%floor|Forward arms help steady a chest still traveling beyond the feet.|Look back at the preparation. Both poses bend low, but the arm direction tells you which one ends the jump.
#Where force travels|Trace the push from the ground through the trunk into the hands. Change the lean when the force reverses.
Push|Lean the ~body~ toward the wall. Brace the back foot.|@272,140,32,43 M248 183L146 322 M146 322L51 533H108|Plant the ~palms~ against the wall. Bend the forward leg.|M238 196L355 182V147 M238 196L355 236V207 M146 322L271 378L235 533H292|The back foot and hands press in opposite directions. A diagonal connects them.|M357 60V533|A foot behind the hips helps resist the wall pushing back against the hands.|Trace the angle from the heel through the chest to the palms. The whole body contributes to the push.
Pull|Sit the ~hips~ back behind the feet.|@104,150,32,43 M116 193L158 339 M158 339L282 397L309 533H361|Hook the ~hands~ around the rope. Brace the nearer leg.|M127 218L189 285L266 218 M127 218L251 223 M158 339L207 455L175 533H226|Leaning away makes body weight help with the pull.|M251 224L381 191|Sitting back uses the person’s weight to tension the rope.|The rope and the planted feet pull in opposite directions. Leaving either loose weakens the effort.
Carry|Shift the ~chest~ away from the load and spread the feet.|@145,97,32,43 M154 140L211 322 M211 322L106 533 M211 322L280 533|Hang the ~case~ under a straight arm. Extend the free arm.|M229 178L292 351 M245 351H347V463H245Z M229 178L98 157L49 302|The case pulls toward the character’s left. Moving the chest toward their right keeps the combined weight over the feet.||Moving the chest away from the case makes room for a heavy object on one side.|Compare the hand holding the case with the free hand. Only the loaded arm needs to hang straight beneath the shoulder.
Punch|Turn the ~shoulders~ away from the hips. Drive off the rear foot.|@217,122,32,43 M205 165L153 325 M138 216L253 167 M109 307L197 340 M109 307L46 533|Send the ~fist~ ahead of the shoulder and fold the other arm back.|M253 167L354 146L371 174L351 184 M138 216L115 273L206 218 M197 340L294 397L275 533|The back foot starts the push. The hips turn before the shoulder delivers it.||A turn at the hips gives the shoulder room to accelerate before the elbow straightens.|Follow the rear foot up through the belt to the fist. Leaving out the turn makes the punch look arm-only.
#Swing and settle|Trace the hand and the loose sleeve at different moments. Watch which one stops last.
Speeding up|Draw the ~swing arc~ around the shoulder. Mark three positions with growing gaps.|M58 151Q76 484 345 283 @62,185,12,12 @74,229,12,12 @124,317,12,12|Reach the ~arm~ to the last position. Let the sleeve lag behind.|M203 181L124 317 M203 181L98 216L111 296|Wider gaps mean more distance in the same time. The cloth still points back along the arc.||A shared arc keeps the hand the same distance from the shoulder as it gathers speed.|The sleeve points back toward the closer marks. That delay shows which way the hand is accelerating.
Stopping|Place the ~hand~ at the end of the arc. Mark two short steps back.|M203 181L345 283 @345,283,12,12 @322,311,10,10 @309,326,8,8|Carry the ~sleeve~ past the wrist, then fold it back under the arm.|M203 181Q297 140 362 242L345 283 M203 181Q240 320 309 326|The hand bounces back a little. The lighter sleeve keeps moving before it drops.||Short backward steps show a little rebound after the hand reaches its limit.|The hand settles first. Letting the sleeve swing farther gives the loose fabric a different weight.
#Build five grays with lines|Use the gaps between lines to separate light from dark without changing pens.
Value strip|Split the ~strip~ into five equal steps. Leave the first empty.|M40 226H360V370H40Z M104 226V370 M168 226V370 M232 226V370 M296 226V370|Build ~darker steps~ with closer lines. Cross the last group.|M114 354L157 242 M175 330L204 242 M190 354L224 249 M238 305L259 242 M244 354L281 242 M263 354L290 272 M300 301L319 242 M306 354L344 242 M324 354L354 266 M304 256L352 334 M304 312L330 354|Squint at the strip. Each patch should look darker than its neighbor.||Equal shapes let you compare light and dark without a larger area drawing extra attention.|Look across the strip from a distance. Each change should still be visible after the individual lines blur together.
Turning form|Split a ~sleeve~ into a light side and a shadow side.|M105 109L286 143L263 458L75 435Z M212 129L186 448|Tighten the ~hatching~ toward the side and cross the deepest patch.|M142 225L190 157 M121 373L194 263 M209 212L269 162 M203 266L271 207 M198 319L271 251 M193 371L267 301 M190 418L266 342 M219 266L263 360 M211 323L258 412|Keep most lines in the shadow family. One clear change makes the sleeve turn.||A single boundary tells you where the sleeve starts turning away from the lamp.|Compare the spacing on either side of the boundary. A gradual change makes the sleeve round instead of striped.
#Light a round form|Map the brightest spot, the turn into darkness and the light that bounces back from the floor.
High left lamp|Curve the ~shadow boundary~ around the ball. Add a darker band beside it.|M306 184Q280 370 108 389 M325 215Q287 393 143 407|Leave a ~bright spot~ toward the lamp and a narrow strip of reflected light low down.|@142,206,19,13 M336 304Q316 405 208 421|The darkest band sits above the lower rim because the table sends light back up.|%ball|The first curved band separates the part facing the lamp from the part turned away.|The brightest spot belongs toward the lamp. The weaker light near the floor should stay inside the dark half.
Low right lamp|Move the ~dark band~ up and left. Bend it around the same ball.|M81 360Q83 178 260 151 M69 331Q83 161 221 143|Move the ~highlight~ toward the new lamp. Leave a thin light strip opposite it.|@263,345,19,13 M65 259Q78 174 158 149|The bright spot follows the lamp. The dark side changes direction with it.|%ball|A lamp below the ball moves the main shadow toward the top. The shape of the ball stays fixed.|Compare the new bright spot with the darkest band. Both have moved across the ball in response to one lamp.
#Anchor a shadow|Compare an object touching the ground with one lifted away. Trace where the light can reach.
Touching|Project a ~shadow~ right from the base. Darken the short contact edge.|M115 373L277 326Q385 322 364 359L182 395Z M115 373L182 395 M125 369L190 389|Break the ~far edge~ into softer, spaced marks.|M278 318L311 315 M326 319L347 325 M356 334L365 346|Almost no light reaches the contact patch. Farther away, extra light softens the edge.|@147,281,104,112|The shadow begins right against the ball where it blocks nearly all the light.|Follow the shadow away from the contact. The hard beginning and soft end explain how it lies on the ground.
Lifted|Separate the ~shadow~ from the ball. Leave a gap in its faint edge.|M116 452Q195 387 350 423 M357 446Q229 502 133 470|Feather the ~outer edge~ with short strokes that fade into the floor.|M137 440L179 426 M226 410L274 411 M314 426L347 434 M187 476L249 470|With no contact dark and a broken edge, the same ball appears to float.|@147,222,104,112|A gap between object and shadow makes room for light to pass underneath.|The loose edge and lack of a contact patch work together. A hard black line right under the ball would put it back on the floor.
#Relight a face|Use one lamp for the brow, nose and cheek. All three shadows have to agree.
Window above left|Tuck the ~eye shadows~ under the brow. Drop the nose shadow right.|M92 209L180 220L154 245Z M219 220L308 204L255 248Z M204 241L253 312L204 325|Leave a small ~light triangle~ inside the shadow cheek.|M232 261L298 246L262 310Z M310 211L285 357L214 418|The nose shadow meets the cheek shadow. A small patch below the eye still faces the window.|%face|The brow and nose both block light coming from above and to our left.|Trace the border around the bright cheek patch. It should fit between the nose shadow and the dark side of the face.
Phone below|Move the ~nose shadow~ up above the tip. Put brow shadows above the eyes.|M163 309L194 229L217 300Z M95 208L151 166L178 212 M219 212L257 166L300 208|Lift the ~cheek shadows~ toward the temples. Leave the chin bright.|M81 211L129 292L96 314 M319 211L271 292L304 314|Light from below reaches the underside of the nose. Familiar shadows flip and the face feels eerie.|%face|A low light reaches the underside of the nose first, sending its shadow upward.|Check whether the nose and cheek shadows agree. They should lead back toward the same phone below the face.
#One lamp, four surfaces|Compare how much room a reflection takes on skin, hair, metal and a thin veil.
Portrait|Use a broad ~cheek curve~ and a broken band across shiny hair.|M105 252Q99 334 177 368 M75 163Q186 88 324 155 M88 185L133 153L145 172L204 142L216 166L315 174|Add a small ~metal earring~. Let a veil cross the cheek without hiding its edge.|@311,319,21,37 M304 289L317 309 M87 289Q185 380 319 279 M91 310Q189 402 320 299|The earring gets a sharp mark. The broad cheek turn stays soft under the two veil edges.|%face|A gradual curve suits the cheek while a broken bright band follows separate locks of hair.|Compare the sharp earring reflection with the soft cheek. Both face one lamp, but they respond differently.
Side light|Bend the ~shine band~ around the back of the head. Keep the cheek change broad.|M92 142Q161 82 250 114 M91 168L128 133L146 149L189 115L203 135L252 129 M224 254Q279 271 265 333|Hang the ~earring~ under the ear and carry the veil past the chin.|@151,322,18,35 M141 301L158 317 M80 287L333 380 M73 310L322 404|The ear has moved closer to the middle of the drawing. The jewelry must move with it.|%profile|A sideways view shows how the shine wraps behind the ear and around the head.|The veil passes in front of both cheek and jewelry. Keep enough of the shapes behind it to suggest thin cloth.
#Shrink a character|Keep one recognizable eye shape and smile as the head grows larger compared with the body.
Portrait|Draw the broad ~eyes~ with a heavy top and simple lower curve.|M83 222Q141 166 179 221Q141 312 83 222 M221 221Q259 166 317 222Q259 312 221 221 @139,229,16,26 @261,229,16,26|Use a short ~nose~ and a single tilted smile.|M204 269L192 301L211 305 M161 349Q219 373 252 334|The eyes carry most of the expression. A tiny nose leaves room for them.|%face|Large simple eyes leave little space between the lids and brows. Decide their size before placing the nose.|Cover the tiny nose. The arched eyes and tilted mouth should still carry the character’s expression.
Tiny hero|Fit a ~large head~ above a body about the same height.|@201,163,129,126 M155 282L110 437H286L245 282 M156 437L135 537 M245 437L266 537|Keep the ~arched eyes~ and tilt of the smile. Shrink the nose to a dash.|M91 149Q134 92 176 151Q134 234 91 149 M226 151Q268 92 311 149Q268 234 226 151 M199 197L193 205 M167 232Q212 254 249 216|Even with shorter legs and a huge head, the repeated expression identifies the hero.||A head almost as tall as the body leaves room for a readable expression in a very small panel.|Compare the tilt of the smile with the larger portrait. A familiar expression helps link two different builds.
#Ink a crossing arm|Let a thick edge show what is in front. Keep dark shapes and lighter tone marks separate.
Arm across jacket|Sweep a ~sleeve~ across the chest. Thicken the edge where it covers the coat.|M69 180Q61 353 143 383L334 241 M128 183L158 300L309 192 M143 383L232 309L154 380Z|Place a ~black wedge~ under the elbow and space lighter lines below.|M106 359L143 383L103 430Z M165 400L197 368 M185 412L217 380 M205 424L237 392|The dark wedge anchors the elbow. A lighter pattern keeps the jacket separate from it.|M61 181L194 103L316 171 M99 321L86 471H307L299 265|The heavier lower edge tells us the sleeve passes in front of the coat.|The dark patch fits just under the elbow. If it crosses the arm, the two layers will merge.
Arm lifted|Taper the ~outer edge~ toward a raised wrist. Reinforce the armpit.|M89 295L152 201L298 74 M142 341L221 235L343 109 M142 341L181 279L151 338Z|Bound a ~dark patch~ under the sleeve. Stop the lighter lines at its edge.|M142 341L216 250L175 361Z M191 366L250 306 M211 377L270 317 M231 388L290 328|The overlap changes with the lift. Leave a strip of white so the arm stays clear of the torso.||A diagonal sleeve makes a narrow corner where the arm joins the chest.|The dark wedge now sits near the armpit. Move it with the overlap rather than leaving it where the elbow used to be.
#Show the instant of impact|Keep speed lines parallel during travel. Turn them toward one point when the blow lands.
Travel|Stretch the ~fist~ into a long smear behind the knuckles.|M62 247L287 210L344 248L325 308L273 343L61 314 M287 210L270 276L325 308|Trail ~parallel lines~ behind the fist. Leave the leading edge clear.|M36 175H260 M66 198H219 M43 363H248 M24 391H199|The eye follows the long strokes toward the fist. The clear edge tells us which way it travels.||Stretching the rear edge lets one drawing suggest several positions of the moving hand.|The sharp front of the fist leads the streaks. Keeping that edge clean tells us where the hand is now.
Contact|Break the ~impact star~ into uneven spikes around the hit.|M202 206L263 92L246 227L361 211L264 285L349 384L220 330L178 468L162 319L34 353L138 254L65 154Z|Aim the ~focus lines~ inward. Stop them short of the burst.|M47 54L138 154 M199 34L205 151 M373 72L275 192 M385 441L292 377 M105 536L148 388 M25 448L103 364|The directions now meet in one place. A white gap keeps the star readable.||The sudden change from long lines to sharp spikes marks the instant the movement stops.|Trace the surrounding lines inward. They should meet where the fist landed, even though the center stays clear.
#Two people, one street|Stage two people on the same ground. Use a shared horizon to place the camera above or below them.
Low camera|Draw the ~near figure~ with a large stance. Put the horizon near the knees.|@107,135,38,48 M107 183L106 345L44 541 M106 345L171 541 M47 216H167 M26 431H374|Scale down the ~far figure~ so the same line crosses the knees.|@291,296,18,23 M291 319L291 392L263 481 M291 392L320 481 M261 334H321|A low camera leaves more of each body above the horizon. Far feet sit closer to it.||A low horizon tells you where the viewer’s eyes would meet the standing person.|Compare both figures at knee level. The shared horizon keeps the smaller person on the same street.
High camera|Raise the ~horizon~ above the nearer head. Show the top of the shoulders.|M24 63H376 @115,219,48,49 M51 276L115 295L184 276 M115 268L115 402L63 549 M115 402L161 549|Shift the small ~far figure~ up toward the horizon and leave a gap between the two.|@289,138,24,25 M257 167L289 176L324 167 M289 163L289 231L263 303 M289 231L313 303|Now both heads sit below the horizon. Keep their outlines apart so each action reads on its own.||Seeing the tops of the shoulders places the viewer above the nearer head.|The far figure sits closer to the horizon and takes less space. Both cues help the street recede.
#A silent handoff|Tell a tiny story from right to left. Repeat the same hat and parcel so the reader can follow the action.
Set up|Place the ~courier~ on the right. Leave an open balloon shape above the head.|@307,236,36,46 M255 218H349 M307 282L310 438 M307 318L240 353 @285,117,77,50|Put the ~parcel~ between the characters and let the reader’s eye move left.|M184 332H241V390H184Z @98,254,33,42 M98 296V449 M98 323L150 362|The courier still holds the parcel. The gap on the left sets up the next action.|%panels|Space above the speaker leaves room for words without covering the cap or the face.|The parcel still touches the courier’s hand. That contact tells the reader who owns the object at the start.
Payoff|Repeat the ~hat~ on the right. Lower the empty hand.|@307,236,36,46 M255 218H349 M307 282L310 438 M307 318L267 407|Move the ~parcel~ into the receiver’s hands. Tilt their head toward it.|@113,267,33,42 M98 304V449 M98 323L133 362 M133 333H190V391H133Z M98 355L158 391|Same hat, same parcel, new owner. Remove the words and the handoff still makes sense.|%panels|The lowered hand creates a visible gap where the parcel used to be.|Compare the location of the parcel with both hands. The changed contact tells the story even without dialogue.
`.trim().split(/^#/m).slice(1)
for(const chapter of projectRows){
 const [heading,...rows]=chapter.trim().split(/\r?\n/).filter(Boolean)
 const [name,why]=heading.split('|')
 const views=rows.map(row=>{
  const [label,start,lineA,finish,lineB,reason,guide='',setupWhy,wholeWhy]=row.split('|')
  const base=guide?parseLines(guide.startsWith('%')?projectGuides[guide.slice(1)]:guide):[]
  const paths=[]
  const parts=[start,finish].map((instruction,k)=>{
   const term=instruction.split('~')[1]
   const strokes=parseLines(k?lineB:lineA).flatMap(pairedEdges)
   const part={label:label+' · '+term,view:label,text:instruction.replaceAll('~',''),why:k?reason:setupWhy,
    paths:strokes,base:[...base,...paths],term,cues:term+':1-'+strokes.length}
   paths.push(...strokes)
   return part
  })
  const split=parts[0].paths.length
  return {label,view:label,parts,paths,base,why:wholeWhy,
   text:'Draw the '+parts[0].term+' first. Add the '+parts[1].term+' to complete the drawing. Next, try it from memory.',
   cues:parts[0].term+':1-'+split+'|'+parts[1].term+':'+(split+1)+'-'+paths.length}
 })
 course.push({name,why,views,steps:views[0].parts,base:views[0].base})
 applications.push(views)
}
// Introduce the name in the first demonstration. Keep it in Studio notes
// for later examples, independently of the pose-specific drawing advice.
const introductions={
 0:'A stroke is one line you make without lifting the pen.',
 2:'A silhouette is the outside shape you would see if the person were completely in shadow.',
 3:'A unit is a length you choose as a ruler. Here it is one side of the square.',
 4:'Perspective is how things look smaller as they get farther away. A plane is one flat side of the box.',
 5:'A cylinder is a tube shape with a round end at each side. Think of a can.',
 6:'A sphere is a ball. Picture a rubber band wrapped around it.',
 7:'Foreshortening means a shape looks shorter because one end points toward you. Try looking straight down a pencil.',
 8:'The line of action is a single sweep showing which way the whole person leans or moves.',
 9:'The supporting leg is the one taking most of the weight. It is usually the foot you would have trouble lifting first.',
 10:'The pelvis is the ring of bones at your hips. Its top edge is roughly where a belt sits.',
 11:'The leading foot is the one arriving in front. The trailing foot is the one leaving the floor behind you.',
 12:'One head means the distance from the top of the skull to the bottom of the chin.',
 14:'Picture a zipper down the front of a shirt. That is what the center seam represents.',
 15:'A mannequin here is a practice figure built from simple solid shapes. The gesture is the sweep of the pose underneath it.',
 16:'A collarbone runs from the dip at the base of the throat out to the shoulder. The shoulder cap is the rounded muscle beyond it.',
 17:'The armpit is the hollow under the arm. Chest muscle forms its front edge and back muscle forms its rear edge.',
 18:'The upper arm runs from shoulder to elbow. The forearm runs from elbow to wrist.',
 19:'The thigh is above the knee. The calf is the rounded muscle behind the lower leg.',
 20:'The skull is the bony frame of the head. The jaw is the part that moves when you open your mouth.',
 22:'A three-quarter view shows the front and one side together. A profile shows the head directly from the side.',
 23:'The iris is the colored circle in the eye. The lids slide over it when you blink.',
 24:'A wedge is a block that gets thinner toward one end. Use one to stand in for the palm.',
 25:'A knuckle is the bump where a finger bends. Make a loose fist to see the row where the fingers meet the palm.',
 26:'The ball of the foot is the padded area just behind the toes. It stays down when you lift your heel.',
 27:'The near side is closer to your eyes. It can hide some of the far side, just as a thumb can hide a curled finger.',
 28:'The torso is the body between neck and hips. The hem is the finished bottom edge of the shirt.',
 29:'A pull stretches cloth. Compression means the cloth gets squeezed into a smaller space.',
 30:'The cuff is the bottom edge of the trouser leg, where it meets the shoe.',
 31:'A layer is one piece of clothing over another. Look for the places where the jacket covers the shirt.',
 32:'A reference is a picture you study while drawing. A study is a practice drawing that helps you understand one part of that picture.',
 33:'A turnaround shows the same person from several sides. Keep their height and clothing details consistent.',
 34:'A pose is the arrangement of the body at one instant. Imagine pausing a video as the person stops.',
 36:'The neck is roughly tube-shaped. A band is a guide that wraps around it like the edge of a collar.',
 37:'The sternomastoid is the long muscle you can see running from just behind the ear toward the base of the throat.',
 38:'The shield shape stands for the voice box, the small bump that moves when you swallow. The straps are the neck muscles on either side.',
 39:'The neck pit is the small hollow between your collarbones at the bottom of your throat.',
 40:'The scapula is your shoulder blade. Its spine is a raised ridge across that bone, separate from the backbone down the middle of your back.',
 42:'The trapezius is the broad muscle that slopes from the neck out to both shoulders and down the upper back.',
 43:'Upward rotation is the turn of the shoulder blade that points the arm socket upward. The socket is the shallow cup where the upper arm fits.',
 44:'The breastbone is the hard strip down the middle of your chest. The arch is the upside-down V formed by the lower ribs.',
 45:'The rectus abdominis is a pair of long muscles down the front of the belly. They shorten when you curl forward.',
 46:'A tendon is a strong band of tissue. Short bands across the belly muscle divide it into the sections you see in a six-pack.',
 47:'The external obliques are muscles on the sides of your waist. They help you turn and bend sideways.',
 48:'The attachment is the area where a breast sits against the chest wall. Think of the whole area of contact, not just its outline.',
 49:'The lower fold is the crease where the underside of the breast meets the ribs.',
 50:'Surface direction means which way a rounded part faces. A seam is a line where pieces of cloth are sewn together.',
 51:'A neckline is the edge of the opening for your head. Watch how it moves when you lift an arm.',
 52:'The latissimus is a broad back muscle. Follow it from the back edge of the armpit toward the lower back.',
 53:'The spinal groove is the shallow channel between the muscles on either side of the backbone.',
 54:'The iliac crest is the hard upper rim you feel when you rest your hands on your hips.',
 55:'The sacrum is a triangular bone at the bottom of your spine. The two small dimples above the buttocks help locate it.',
 56:'The biceps is on the front of your upper arm. Its belly is the thick, rounded part between the ends.',
 57:'The triceps is the muscle behind your upper arm. Its tendon is the narrower band that attaches it to the point of the elbow.',
 58:'The brachioradialis forms a raised strip on the thumb side of your forearm, especially when you hold a hammer.',
 59:'Pronation means turning the forearm so the palm faces down. Try turning an empty palm from holding a bowl to covering it.',
 60:'The hip socket is the cup in the pelvis where the round top of the thigh bone fits.',
 61:'The gluteus medius is a fan-shaped muscle high on the outside of the hip. It helps keep the hips level on one leg.',
 62:'The sartorius is a thin band of muscle that crosses the thigh from the outside of the hip to the inside of the knee.',
 63:'The quadriceps are the muscles on the front of the thigh. Look for the teardrop shape just above the inner side of the knee.',
 64:'The kneecap is the small bone on the front of the knee. Here a plane means one of the flat surfaces we use to simplify it.',
 65:'The tibial crest is the hard ridge you can feel down the front of your shin.',
 66:'The two heads of the calf are the rounded bulges you see below the knee from behind.',
 67:'The Achilles tendon is the strong cord connecting the calf muscles to the back of the heel.',
 68:'Soft tissue is the flesh that can shift and fold over the bones. Here you are looking at the belly.',
 69:'A compression fold is a short crease where two parts of the body squeeze the skin between them.',
 70:'The contact area is the patch where the body presses against a seat.',
 72:'Proportion means how big one part looks beside another. Compare the shoulders with the head.',
 76:'The brow shelf is the hard ridge just above each eye. The eyebrows sit over it.',
 77:'An eye socket is the hollow in the skull that holds the eyeball. It is larger than the eye opening you see.',
 78:'The cheekbone is the hard ledge below the outer corner of the eye. It curves back toward the ear.',
 79:'The jaw hinge is just in front of your ear. Feel it move when you open your mouth.',
 82:'A head roll is a sideways tip, like bringing one ear toward your shoulder.',
 83:'Rear three-quarter means you are behind the person and a little to one side. Look for one ear and a sliver of face.',
 84:'The helix is the rolled outside rim of your ear. The lobe is the soft part hanging below it.',
 85:'The rim is the rounded outer edge of the ear. A second line shows where it folds inward.',
 86:'The antihelix is the Y-shaped ridge just inside the outer ear rim. The fork is where the Y splits.',
 87:'The concha is the hollow bowl leading into the ear. The tragus is the small flap in front of that opening.',
 88:'An arc is part of a curve. Here it follows the eyelid over the round eyeball.',
 89:'The lower lid has a narrow top surface, like the rim of a cup. Look for it just below the eyeball.',
 90:'The iris is the colored circle around the dark pupil. The upper lid often hides its top.',
 91:'The tear duct drains near the inner eye corner, next to the nose. The short bend here marks that corner.',
 92:'Gaze means where the eyes are looking. The irises are the colored circles that give the direction away.',
 94:'The lid crease is the fold of skin above the upper lashes. It may be partly hidden.',
 95:'A catchlight is a bright reflection on the wet surface of the eye, like a window reflected in a marble.',
 96:'The bridge is the firm upper part of the nose between the eyes. Treat it like a small sloping block.',
 97:'Cartilage is the firm but flexible tissue that shapes the tip of your nose.',
 98:'The wings are the rounded sides of the nose around the nostril openings.',
 99:'The septum is the wall between the nostrils. From below you can see the strip of tissue over its lower end.',
 100:'The lip seam is the line where the upper and lower lips touch.',
 101:'Cupid’s bow is the pair of peaks and the dip in the middle of the upper lip.',
 103:'Blocking in teeth means drawing the visible row as one light shape before adding any detail.',
 106:'Tension means the skin is pulled tight. Look for the lids pressing closer together.',
 110:'Asymmetry means the two sides differ. Here one eyebrow rises higher than the other.',
 112:'The temples are the sides of the forehead between the eyes and ears.',
 116:'The hairline is the border between the forehead and the roots of the hair.',
 117:'The crown is the top of the head. Volume here means how far the hair stands away from the skull.',
 118:'A part is the line where the hair separates. A whorl is the small spiral where the roots change direction.',
 119:'Bangs, also called a fringe, are the groups of hair hanging over the forehead.',
 120:'A lock is a group of hairs that travel together, like a ribbon.',
 123:'A coil is a curl that winds around itself like a spring.',
 125:'A twist winds two groups of hair around each other. Watch which group crosses in front.',
 126:'A braid weaves three groups of hair together by moving one outside group over the middle at a time.',
 127:'A puff is a rounded bunch of curls gathered by a tie.',
 128:'Lag means a delay. The head moves first and the loose end of the ponytail follows.',
 132:'The thumb pad is the soft mound at the base of your thumb. It moves across the palm when you grip.',
 134:'Palmar means on the palm side of your hand. Creases are the lines where the skin folds.',
 136:'A phalanx is one small bone in a finger. Each finger has three sections and the thumb has two.',
 137:'The nail plate is the hard visible part of your fingernail. It curves over the fingertip.',
 139:'Dorsal means on the back of the hand. The tendons are cords running from the wrist toward the fingers.',
 140:'A precision pinch is the grip you use to pick up a grain of rice between fingertip and thumb.',
 141:'A power grip wraps the fingers around a handle and locks them in place with the thumb.',
 143:'Splayed means spread apart, like the fingers of a hand reaching for a basketball.',
 144:'An ankle landmark is a bump you can find again when the foot turns. Use the bones on either side.',
 146:'Heel strike is the instant the heel first touches the ground during a step.',
 147:'Toe-off is the instant the toes leave the floor as you push into the next step.',
 148:'Contact is the moment the front foot touches down. In a walk, the back toes can still be on the ground.',
 149:'The down position is the low point just after landing, when the supporting knee bends.',
 150:'Passing is the moment the free foot swings past the foot carrying your weight.',
 152:'Anticipation is the movement that prepares an action, like crouching before a jump.',
 154:'The apex is the highest point of a jump, just before the descent.',
 160:'A pivot is the point something turns around. An arc is the curved path it follows.',
 161:'Acceleration means a change in speed or direction. Each mark here is the same amount of time after the last one.',
 162:'Follow-through is movement that continues after the main action stops, like a scarf swinging past a runner.',
 163:'Recoil means a small movement back after going too far. Settling is when those swings die away.',
 164:'Value means how light or dark an area looks. A family is a group of shades that belong together.',
 165:'A value scale is a row of shades arranged from light to dark.',
 166:'Hatching means shading with rows of lines. Density means how close those lines are.',
 167:'Crosshatching adds another set of lines across the first to make a darker patch.',
 168:'The terminator is the boundary where a surface turns away from direct light.',
 169:'The core shadow is the darker band on the unlit side of a rounded form, just past the edge of the light.',
 170:'Reflected light bounces off one surface onto another. Here it travels from the table back up to the ball.',
 171:'A specular highlight is the bright reflection of a light source, like the glint on a shiny apple.',
 172:'A cast shadow is the shape left on a surface when another object blocks the light.',
 173:'The contact dark is the narrow shadow where two surfaces touch and very little light reaches the gap.',
 174:'The penumbra is the soft edge of a shadow where only part of the lamp is blocked.',
 175:'A lost edge is a stretch of outline you cannot see because the two sides are equally light or dark.',
 179:'Underlighting means the light comes from below, like a glowing phone held under your face.',
 180:'Matte means the surface scatters light so you see a broad glow rather than a crisp reflection.',
 183:'Sheer fabric is thin enough to see the shapes behind it.',
 184:'Graphic eyes use a few bold shapes to show the expression clearly, even in a small picture.',
 187:'Chibi is a cartoon style that gives a tiny body a very large head.',
 188:'A taper is a stroke that narrows to a fine point.',
 190:'Spot blacks are solid dark shapes you place deliberately, such as the shadow under a collar.',
 191:'Screen tone is a pattern of tiny dots or lines that looks gray when viewed from a distance.',
 193:'Radial lines point toward the same spot, like spokes meeting at the center of a wheel.',
 194:'A smear is a stretched drawing that shows the path of a very fast movement.',
 196:'The horizon is the height of the viewer’s eyes, even when no sky is visible.',
 199:'Staging means choosing where people stand in a picture so the viewer can read what is happening.',
 200:'A panel is one picture in a comic. A beat is a small moment of action or reaction.',
 201:'A speech balloon holds the words. Its tail points toward the person speaking.',
 202:'Continuity means details stay consistent from one picture to the next, like which shoulder carries a bag.'
}
course[8].steps[2].why='The flat front foot catches the dancer’s weight. The lifted back heel shows that the other leg is still pushing. Together they make the lean possible.'
// One row per lesson or project view. Names follow the final, paired stroke order.
// * expands a left/right pair and # expands a box with parallel edges paired.
const viewpoints={F:'Front view',B:'Back view',S:'Side view',Q:'Three-quarter view',T:'Rear three-quarter view',A:'From above',U:'From below',V:'Shape study',P:'Palm view',D:'Back of hand',E:'End-on view'}
const strokeRows=`
0 V|Straight line between the endpoints,C-shaped bend of the outer curve|Left curve bowing right,Middle curve bowing right,Last curve bending back left|S-shaped path through both bends
1 V|Round outline of the circle,Flattened outline of the oval|Upper opening seen from above,Middle opening with less height,Lowest opening seen almost edge-on|Slanted opening of the tube
2 F|#upper body,#hips|#narrow chest,#wide hips|#tilted chest,#offset hips
3 V|#measuring square,#three-unit rectangle|#unit square,#two-unit rectangle|#square ruler,#wide strip
4 A A U|#front face,Right face around the corner,Two far edges of the top|Corner shared by both faces,Far left upright,Top edge of the left face,Bottom edge of the left face,Outer edges of the right face,Back edges of the top|Outside outline of the box,Back corner of the underside,Upright joining both corners
5 V|Upper opening,Lower opening,*side of the tube|Wide end near the elbow,Narrow end at the wrist,*edge of the forearm|Upper tilted opening,Lower tilted opening,*edge joining the rims
6 V Q U|Band wrapping around the ball,Curved middle line of the face|Face center bending left,Eye line around the ball|Face center curving to the right,Eye line curving upward
7 E|Near rim of the wrist,Visible sides and far rim behind it|Near opening at the top,Far end behind the upper rim|Large opening facing you,Sliver of the far end
8 S|Head through hips to back toes,Raised hand across shoulders to low hand,Front thigh through knee to ankle|Upper body through the back leg,Reach between the hands,Bent leg toward the left|Head through hips to planted foot,Arm sweep to the raised hand,Free knee bending right
9 F|Weight-bearing leg down to flat foot,Free knee to lightly resting toes|Straight support leg,Bent leg stepping out|Support leg to planted heel,Loose leg crossing inward
10 F|Hip line from high to low,Shoulder line opposing the hips,Short side of waist on left,Long side of waist on right|Shoulders dropping right,Hips rising right,Long waist on left,Short waist on right|Gentle shoulder tilt,Small opposite hip tilt,*waist curve
11 S|Back leg rolling off the toes,Front leg landing on the heel,Arm swinging back,Arm swinging forward|Planted leg under the hips,Passing leg with lifted foot,Arm bent behind,Arm reaching ahead|Leading leg reaching forward,Rear leg pushing off,Forward arm swing,Backward arm swing
12 F|Head height from crown to chin,Hip level near halfway,Chest center to hips,Shoulder width,*arm to wrist,*leg through knee to ankle|Larger head,Center of the shorter torso,Shoulder span,*arm down to wrist,Lower hip line,*leg down to floor|Smaller head,Center of the torso,Shoulder span,*arm down to wrist,Raised hip line,*long leg to floor
13 F F S|Egg around the ribs,Top of the pelvis at the belt,Shorter bottom of the pelvis,Left hip sloping inward,Right hip sloping inward|Rib cage leaning left,#tilted pelvis|Rib cage seen from the side,#narrow pelvis
14 Q Q F|Center of the chest turning right,Center of the hips turning left,*side connecting ribs to hips|Chest center turning left,Hip center turning right|Center of the bent chest,Center of the tilted hips,*curve of the waist
15 Q|Rib cage over the spine,#pelvis,*thigh from hip to knee|Shin on the left,Outer edge of right shin,Inner edge of right shin,Right knee end,Right ankle end|Sleeve hanging down on the left,Sleeve bending up on the right
16 F|*collarbone from throat to shoulder,*rounded shoulder cap|Rising collarbone on left,Lower collarbone on right,Left shoulder lifted toward ear,Right shoulder at rest|Left collarbone at rest,Right collarbone reaching out,Shoulder wrapping over lifted arm
17 F|Front fold of the armpit,Back fold running into the waist|Chest muscle under the lifted arm,Stretched edge of the ribs|*chest muscle pulling toward arm
18 S|Upper arm from shoulder to elbow,Forearm narrowing to wrist|Upper arm above the open bend,Forearm extended from elbow|Upper arm beside the bend,Forearm curled toward shoulder
19 F S F|Thigh narrowing toward knee,Flat front of kneecap,Calf narrowing to ankle|Thigh into bent knee,Calf behind bent knee|Straight weight-bearing leg,Bent leg beside it
20 F|Round top of the skull,Jaw corners and chin,Center from crown to chin|Narrow jaw and pointed chin|Wide corners of square jaw
21 F|*eye opening,Base and sides of nose,Seam between lips|Raised nose base,Upper position of mouth|Lower nose tip,Mouth closer to chin
22 Q S T|Curved center of the turned face,Bridge and tip of nose,Wider near eye,Narrow far eye,Near ear beside jaw|Forehead around nose to jaw,Visible eye in profile,Ear behind jaw|Visible edge of far cheek and jaw,Near ear on back of skull,Back of neck
23 F|Outline of both eyelids,Visible iris between lids,Brow sloping down,Lower lid tightening|*worried brow,Downturned mouth|*lowered brow,Pressed lips
24 P|Palm from wrist to knuckles,Thumb base and tip|Thumb folded across palm|Raised thumb from its base,End of thumb facing you
25 P D D|Outline around fingertips,Gap beside little finger,Gap between ring and middle fingers,Gap beside index finger|Index finger curling around cup,#remaining curled fingers|Index finger lifting off cup,#lower fingers
26 S|Front ankle over toes to sole,Arch around heel to back ankle|Upper and toe box of flat shoe,Straight sole line|Shoe outline with lifted heel,Sole bending near toes
27 E E U|#front of fist,Top surface behind knuckles,Wrist side behind fist|Thumb across folded fingers|Underside of fist,Wrist extending below palm
28 F|Neckline to right sleeve,Left sleeve from shoulder,Sides and curved shirt hem|Close fit around waist and hem|Loose sleeves and hanging sides
29 F|Long fold toward shoulder,Shorter fold from same pull,Creases under the pull|Long pull across chest,Short pull from shoulder,Bunched cloth near shoulder|Top fold between anchors,Middle hanging fold,Lowest drape
30 S|Outside seam over knee,Inside seam through folds to cuff,Fold behind knee|Straight trouser outline,Folds collecting above shoe|Trousers wrapping around a deep bend
31 F|*front edge of open jacket,*folded collar flap|*edge of cropped jacket|*front panel of jacket,Front closure
32 S|Height from hand to foot,Ground line through feet,Body sweep to back foot,Bent front leg|Shoulder tilt,Hip width|Egg around chest,Block around hips
33 F S B|Jacket shape,Shoulder strap,#pouch|#jacket,#pouch|#back of jacket,Strap crossing the back,#pouch
34 S|Head of runner,Lean from neck to hips,Raised leading knee and foot,Trailing leg,Back arm swing,Front arm swing|Chest through hips to braking foot,Trailing support leg,Counterbalancing arms|Body over support leg,Free leg recovering balance,Arms leveling out
35 S|Sweep from head to back toes,Reach across shoulders,Bent front leg,Rounded rib cage,Tilted pelvis|Shirt around the leaning chest,Lower edge of shirt|Back trouser leg,Front trouser leg around bent knee
36 F|Upper neck band behind chin,Lower band above shoulders|Band tucked under lowered jaw,Curve around base of neck|Band beneath lifted chin,Lower neck curve
37 F Q Q|*neck muscle from ear to breastbone|Long muscle on right of neck|Long muscle on left of neck
38 F|Upper shield of voice box,Soft fold below throat|Throat bump at rest,Lower edge of bump|Throat bump lifting,Lower edge rising with it
39 F F Q|Collarbones meeting at throat dip|V-shaped neckline,Hollow between collarbones|Neckline turning with chest,Throat dip shifted right
40 B|*bony ridge from shoulder inward|High ridge of shrugged left shoulder,Lower ridge of relaxed right shoulder|*ridge sliding away from backbone
41 B|Left blade from inner edge to bottom tip and up toward armpit,Right blade down beside spine and up toward shoulder|Left lower tip at rest near spine,Right lower tip at matching height|Left lower tip sliding outward to the left,Right lower tip sliding outward to the right
42 B|Kite of muscle from neck across both shoulders to mid-back|*slope from neck to relaxed shoulder|*short slope to shrugged shoulder
43 B|Right shoulder blade turned upward|Arm reaching to the side,Blade under raised arm|Arm reaching overhead,Blade tip rotating out toward armpit
44 F|Breastbone down chest center,Lower arch of ribs|Breastbone tipping left,Rib arch closing on left|Breastbone tipping right,Rib arch closing on right
45 F|*outer edge of belly muscle,Line dividing the muscle pair|*stretched belly edge,Long middle seam|*short bulging edge,Shortened middle seam
46 F F Q|Upper muscle division,Middle muscle division,Lower muscle division|Upper band across belly,Lower band across belly|Upper band turning right,Lower band with shifted center
47 F Q Q|*diagonal from ribs to waist,*lower sweep toward hip|Compressed left waist,Long diagonal from right ribs|Compressed right waist,Long diagonal from left ribs
48 F Q Q|*upper attachment to rib cage|Narrow far attachment on left,Wide near attachment on right|Wide near attachment on left,Narrow far attachment on right
49 F|*lower breast fold|*lower curve with less support|*lifted lower curve
50 F A U|*guide wrapping over chest|*seam seen from above|*seam seen from below
51 F|Upper edge pulling toward shoulder,Lower curve lifting with arm|Resting neckline,*hanging side seam|Neckline rising on left,Stretched left seam,Relaxed right seam
52 B|*back muscle from armpit to waist|*outer back under wide grip|Back below raised left arm,Shorter right side of back
53 B|*edge beside spine|Upper left groove shadow,Upper middle shadow on left,Lower middle shadow on left,Bottom of left shadow|Upper right groove shadow,Upper middle shadow on right,Lower middle shadow on right,Bottom of right shadow
54 B|*upper rim of hip bone|Upper edge of low belt,Lower edge of low belt|Top of belt rising right,Bottom of tilted belt
55 B T B|Triangle between back dimples and base of spine|Turned triangle from dimple to dimple,Groove below shifted tip|Tilted triangle between dimples,Groove below tilted tip
56 S|Rounded biceps at front of upper arm|Short biceps holding book close|Longer biceps as arm opens
57 S|Back of upper arm narrowing to elbow tendon|Triceps along straight arm|Triceps stretching around bent elbow
58 S|Ridge along thumb side of forearm|Forearm rising to upright wrist|Forearm sloping to lowered wrist
59 F P Q|*forearm bone guide|*bone running to wrist|Bone turning across forearm,Second bone beneath crossing
60 F|Hip socket through outer thigh to knee|*thigh angling in from wide hip|*thigh below narrower hip
61 F|Fan of muscle above outer thigh|Muscle supporting left hip|Muscle supporting right hip
62 F|Inner edge of sartorius,Outer edge of sartorius|Inner edge of crossed ribbon,Outer edge of crossed ribbon|Inner edge of open ribbon,Outer edge of open ribbon
63 F F Q|Inner thigh bulge above kneecap|*inner bulge beside kneecap|Forward-facing knee bulge,Turned knee bulge on right
64 F A F|Flat front and lower point of kneecap|Shortened top view of bent knee|Tall front face of kneecap
65 F|Shin ridge below kneecap|Long shin line to ankle,Short edge beside ridge|Shin slanting outward,Second edge along tilted shin
66 B|Outer calf head,Inner calf head|Outer left calf,Inner left calf,Inner right calf,Outer right calf|Raised outer left calf,Raised inner left calf,Raised inner right calf,Raised outer right calf
67 B B T|Outer tendon edge,Inner tendon edge|Cord curving around grounded heel|Cord wrapping raised heel,Foot sloping down to toes
68 F|Lower curve of belly|Belly hanging evenly|Belly shifted toward bent side
69 F S F|Upper crease in compressed skin,Short crease below it|Top fold above seated thigh,Lower fold against thigh|Upper fold on bent side,Shorter fold at waist
70 B|Body flattening against seat,Straight seat surface|Body sinking into cushion,Compressed cushion edge|Body spread over stool,Hard surface of stool
71 F|Top edge over hip bone,Side curve below hip|Sharp corner over lean hip|Rounded padding over hip
72 F|Spine guide,Shoulder width,Hip tilt,*leg to ankle,*arm to wrist|Head,#broad torso,*leg under hips|Head,#narrow torso,*leg under hips
73 F|Spine guide,Shoulder width,Hip level,*long leg,*arm to wrist|#short torso,*leg from high hip|#long torso,*leg from low hip
74 F|Child’s head,Chest center,Shoulder width,Hip width,*short leg|Child’s head,#short coat,*leg below hem|Adult head,#long coat,*leg below hem
75 S|Head through rounded back to hip,Bent leg below hip,Arm hanging forward|Upright head,Spine through hips to ankle,Shoulder line|Forward head,Rounded back through bent knee to ankle,Arm reaching down
76 F|Brow ridge above both eyes|Gentle arch across brow|Angular brow shelf,*shadow under brow
77 F|*eye socket in skull|#left socket,Inner edge of right socket,Outer edge of right socket,Bottom of right socket,Top of right socket|*lid opening inside socket
78 F|*cheekbone below eye|*high cheek ledge|*low cheek ledge
79 F S S|*jaw edge below hinge|Closed jaw to chin|Lowered jaw and chin
80 U|Eye guide arching up,Front edge of lifted jaw,Underside of jaw|Slightly raised eye line,Jaw below lifted chin|High eye arc,Chin above viewer,Exposed underside of jaw
81 A|Eye guide dipping down,Shortened jaw to chin|Lowered eye guide,Nose pointing down|Deeply bowed eye guide,Nose over mouth,Small visible mouth line
82 F|Tilted eye line,Face center across eye line,Jaw and tipped chin|Eye line falling right,Face center leaning right,Slanted mouth guide|Eye line falling left,Face center leaning left,Reversed mouth guide
83 T|Visible side of skull,Near ear,*edge of neck|Cheek and jaw left of ear,Near ear beside cheek|Thin remaining cheek outline,Ear against skull,Neck rising behind jaw
84 S|Ear rim into soft lobe|Lobe joining cheek directly|Lobe hanging below join
85 S|Inside edge of rolled ear rim|Thin fold near rim|Wide fold inside rim
86 S|Inner ridge through left fork,Right branch of ear ridge|Long ridge into wide left branch,Wide right branch|Short stem and left branch,Short right branch
87 S S T|Hollow leading into ear,Small flap covering entrance|Deep inner bowl,Flap beside opening|Narrow bowl seen at angle,Flap covering part of bowl
88 F|Upper eyelid between corners|Upper lid midway through blink|Closed eyelid seam
89 F F A|Lower eyelid arc,Thickness beneath lid|Upper edge of thin lid,Lower edge of thin lid|Inner rim seen from above,Outer rim below it
90 F|Iris partly hidden by lid,Dark pupil|Visible iris under relaxed lid,Pupil looking ahead|Exposed round iris,Pupil inside open eye
91 F|Inner corner beside nose,First upper lash,Middle upper lash,Outermost lash|Inner end of lash fan,Center of fan,Outer tip of fan|First lower lash group,Middle lower lashes,Outer lower lashes
92 F|*iris shifting sideways|*iris looking left|*iris looking down
93 F|*iris turning inward|*iris aimed into distance|*iris aimed at nearby object
94 F|*fold above eyelid|*partly hidden fold|*high eyelid fold
95 F|*reflection on eye|#left window reflection,#right window reflection|*strip of reflected light
96 F Q S|Sides of bridge meeting nose tip|Outline of turned nose,Narrow side of nose bridge|Bridge projecting into profile
97 F|Curve around nose tip|Smooth round nose tip|Two halves of tip with dip
98 F Q S|*nostril wing|Wider near wing,Narrow far wing|One visible wing in profile
99 U A U|Nostril openings and central divider|*opening under tip|Both openings around exposed divider
100 F|Seam where lips touch|Straight pressed lip seam|Relaxed bow between lips
101 F Q Q|Double peak of upper lip,*edge of groove below nose|Upper lip turning right,*side of shifted groove|Upper lip turning left,*side of shifted groove
102 F|Lower lip edge,Short shadow above chin|Soft shadow under lip|Long shadow from projecting lip
103 F|Bottom of upper teeth,*short edge of teeth|Thin band of teeth in smile|Open mouth around laugh,Bottom of upper teeth
104 F|*lid lifted by cheek,Wide smile|*slightly lifted lid,Small smile|*squeezed eyelid,*crease over raised cheek
105 F|*brow rising toward nose,Downturned mouth|*slightly raised inner brow,Small droop of mouth|*steep inner brow,Deep bend of mouth
106 F|*brow pressing inward,*tense eyelid,Pressed mouth|*lowered brow,Closed mouth|*angled brow,Open shouting mouth
107 F|*arched brow,*opened lower lid,Round mouth|*lifting brow,Small mouth opening|*high brow,Dropped jaw opening
108 F|*worried brow,Stretched mouth|*startled brow,Loose round mouth|*tense brow,Wide mouth under tension
109 F|Upper nose wrinkle,Lower nose wrinkle,Upper lip lifting at corner|First nose wrinkle,Lip corner rising|Deep upper wrinkle,Second nose wrinkle,Lip curling up
110 F|Raised left brow,Level right brow,Crooked mouth|Level left brow,Raised right brow,Straight mouth|Lower left brow,High right brow,Smile lifting on right
111 F|*worried brow,*wet lower lid,Pressed lips,Chin crease|*tense brow,Tight lip seam,Small chin crease|*high inner brow,Mouth bending down,Lower lip and chin crease
112 F|*temple through jaw to chin|Narrow jaw around chin|Broad jaw with flat chin
113 F|*uneven brow,Slanted mouth|*brow at original height,Mouth tilt|*reflected brow,Reversed mouth tilt
114 F|*fold from nose toward lip|*soft cheek fold|*deepened smile fold,Lifted mouth corners
115 F|*lower eye fold,Upper left corner crease,Lower left corner crease,Upper right corner crease,Lower right corner crease|Outer left crease,Left lower fold,Right lower fold,Outer right crease|High crease on left,Middle crease on left,Low crease on left,*fold over smiling cheek
116 F|Hairline across both temples|Low forehead hairline|Hairline receding at temples
117 F|Crown above the skull|Close haircut outline|Full lifted crown
118 F|Part from hairline toward crown|Part on character’s right,Sweep across to the left|Part on character’s left,Sweep across to the right
119 F|Grouped bangs across forehead|Short uneven fringe|Long fringe swept sideways
120 V Q Q|Outline of straight hair lock,Inside strand following its fall|Lock passing in front of shoulder|Hair above shoulder,Lock emerging below shoulder
121 V|Outer and returning edges of S wave|Tight repeating wave,Outer edge following upper turns|Wide relaxed S wave
122 V|Spiral from root to tip|Upper loop of loose curl,Lower loop crossing behind|First turn of tight curl,Middle loop crossing back,Final loop toward tip
123 V|Coil winding down from root|Stretched turns of curl|Compressed turns after release
124 F|Outer clumps around skull|Volume above crown|Volume beside ears
125 V|First twisting strand,Second strand crossing it|Tight twist to tip|Twist unraveling near tip
126 B T B|Top braid section,Next crossing strand,Middle woven loop,Lower woven loop|#upper braid section,Second braid crossing,#middle braid section,End of braid over shoulder|#first short braid section,Middle braid crossing,Tapered braid end
127 B B T|Outer hair pulled to band,Inner sweep to band,Puff above tie|Left sweep toward high tie,Right sweep toward high tie,High round puff|Lower sweep to tie,Upper sweep to tie,Puff behind neck
128 S|Ponytail trailing behind skull|Tail lagging behind turn|Tail swinging past head
129 S|Lower windblown lock,Upper lock streaming left|Upper lock swept right,Long trailing strand|Short curl dropping,Long lock falling back down
130 F|*half of mustache|#left mustache section,#right mustache section|*swept mustache tip
131 F F S|Beard from cheeks to chin|Close beard along jaw|Beard on lowered jaw,Front edge by mouth
132 P|Thumb pad at base of palm|Thumb pad reaching toward index|Thumb pad rolling across palm
133 P|Fleshy pad below little finger|Outer pad of open hand|Outer pad curving inward
134 P|Upper palm crease,Lower fold around thumb|Upper crease across open palm,Lower palm crease|Upper closing crease,Middle fold,Short crease below fingers
135 P|*edge joining palm to wrist,Fold across wrist|*edge of wrist bending toward thumb,Crease at thumb side|*edge of wrist bending toward little finger,Crease at little finger side
136 D S S|Outline of finger from base to tip,Joint beneath nail,Joint above finger base|Outline with curled fingertip,Lower finger hinge,Bend nearest nail|Finger wrapped in grip,Base section bending inward,Tip tucked into grip
137 D Q S|Curved nail plate|Nail narrowed on far side|Thin nail edge in profile
138 D|Upper knuckle crease,Fold below upper crease,Lower knuckle crease,Fold below lower crease|First relaxed joint fold,Second relaxed joint fold|Top fold of bent joint,Middle compressed crease,Short crease inside bend
139 D|*tendon leading to wrist|*edge of middle finger tendon|*edge of index finger tendon
140 P|Index finger curling in,Thumb reaching index|Index bending into tight pinch,Thumb closing small gap|Index surrounding wider object,Thumb opening wider
141 P|*side of handle,Upper finger wrapping handle,Middle finger around grip,Lower finger around grip|*side of thin handle,Top curled finger,Lower curled finger|*side of thick handle,Upper finger around wide grip,Lower finger around wide grip
142 E E Q|Outer knuckles and folded fingers,Thumb across fist|Front of knuckle block,Left slant of thumb,Right slant of thumb,Lower thumb edge,Upper thumb edge|Knuckles seen at angle,Top edge of thumb,Bottom edge of thumb,Left side of thumb,Right side of thumb
143 P|Spread fingers around palm|Wide fan of fingertips|Fingers drawn together
144 F F Q|Inner ankle bump,Outer ankle bump|Outer left ankle,Inner left ankle,Inner right ankle,Outer right ankle|Left outer bump turning,Left inner bump turning,Right inner ankle,Right outer ankle
145 A|Toe group from big toe to outside,Gap next to big toe,Second toe gap,Third toe gap,Gap next to little toe|Arc peaking at second toe|Flatter row of toe tips
146 S|Foot landing on heel,Floor under heel|Foot rolling toward toes,Floor beneath rolling foot|Foot fully planted,Ground under whole sole
147 S|Shoe tipping onto toes,Sole bend at ball of foot,Floor under toe|Flexible shoe outline,Fold at push-off|Rigid boot rocking forward
148 S|Torso through front leg to heel,Trailing leg to toes|Body into short forward step,Rear foot pushing off|Body through long leading leg,Back leg stretched behind
149 S|Lowered torso through planted leg,Trailing leg behind hip|Shallow dip over front foot,Rear leg in light step|Deep bend over front ankle,Trailing leg in heavy step
150 S F Q|Body over planted leg,Free leg passing support|Spine to hips,Hip tilt,Planted leg,Lifted passing leg|Turned spine,Hip angle,Supporting leg,Shortened raised shin
151 S|Body through leading knee,Folded trailing leg|Jogging lean into leading leg,Heel lifting behind|Sprinting lean into high knee,Trailing foot folding up
152 S|Back through crouched leg,Arms reaching behind|Body dipping into small hop,Short arm swing|Deep crouch through knees,Long backward arm sweep
153 S|Body stretching from head to toes,Upward arm swing|Straight push to tiptoe,Reach above head|Forward lean from pushing foot,Reach into jump
154 S|Chest through tucked front leg,Back leg folded under hips,Arm balancing in air|Body curled over knee,Rear foot tucked up|Body extending toward landing,Back leg opening
155 S|Bent body receiving landing,Arms balancing in front|Low hips over bent knees,Arms reaching forward|Upright body over stiff leg,Arms steadying body
156 S|Wall at hand contact,Back through braced leg,Arm pressing wall,Front leg catching weight|Wall surface,Light lean over feet,Hand pushing door|Stuck door surface,Strong lean to rear heel,Arm driving into door,Front knee over foot
157 S|Chest leaning away through braced leg,Hands along rope,Second leg supporting pull|Body above planted foot,Loose rope from hand|Body bracing against pull,Taut rope from hands
158 F|Body through support leg,Arm holding handle,#case|Upright torso through leg,Relaxed carrying arm,#empty case|Counterlean into supporting leg,Arm under load,#heavy case
159 Q|Shoulders through striking arm,Hip tilt,Back and rear leg,Front leg bracing|Shoulder turn before punch,Hips winding up,Arm drawn back,Chest down to waist|Shoulder driving fist forward,Hips turning into strike,Spine into rear foot
160 V|Path traced by swinging hand,Two arm positions meeting at elbow|Arm before swing,Arm at highest point,Arm after swing|Long reach at start,High point of wider swing,Long reach at finish
161 V|Travel path,Starting position,Small first step,Second step growing,Middle step,Longer step,Final position|Start of braking,Fast approach,First slowdown,Shorter movement,Near stop,Final stop|Start from rest,First short move,Increasing speed,Longest move,Slowing down,Resting point
162 F|Fixed body line,Loose end trailing right,Loose end swinging left|Scarf behind neck|Scarf flying past neck
163 V|Large bounce into smaller rebounds|Rapidly shrinking bounces|Wide lingering rebounds
164 V F F|#value rectangle,Boundary of light and shadow|Light split across face|Narrow lit rim
165 V|#shade strip,White to light gray,Light to middle gray,Middle to dark gray,Dark gray to black|#upright strip,Top fifth boundary,Second fifth boundary,Third fifth boundary,Bottom fifth boundary|#tilted strip,First tilted division,Second tilted division,Third tilted division,Fourth tilted division
166 V|First widely spaced hatch,Second open hatch,Start of middle gray,Middle-gray line,Start of dense shade,Darkening hatch,Deep shadow line,Darkest edge hatch|Light edge of sleeve,Left half-tone line,Center half-tone line,Right half-tone line,Last line of light band|Light edge line,Start of shadow,First close hatch,Middle shadow line,Dark fold hatch,Deeper crease line,Darkest edge
167 V|First long hatch,Parallel hatch below,Short hatch above,First crossing stroke,Lower crossing stroke,Upper crossing stroke|Left diagonal hatch,Central diagonal hatch,Right diagonal hatch|Upper crossing hatch,Middle crossing hatch,Lower crossing hatch
168 V|Boundary where direct light ends|Shadow boundary facing left|Shadow boundary below lamp
169 V F F|Dark band on unlit side|Outer edge of soft cheek shadow,Inner edge of broad band|Sharp edge of cheek shadow,Inner edge of narrow band
170 V|Bounced light along lower rim|Lower edge of reflected light,Upper edge of light band|Thin reflection over dark table
171 V|Bright reflection on sphere|Small bright spot|Top of soft reflection,Lower edge of soft glow
172 S|Ray to far shadow tip,Ray to near shadow edge|Left ray from high lamp,Right ray from high lamp|Long ray from low lamp,Short ray to near contact
173 S|Dark contact patch,Deepest strip at contact|Shadow below heel,Shadow beneath ball of foot|Shadow under planted toes
174 V|Soft outer shadow edge,Inner edge of shadow|#inner shadow,#narrow soft border|#inner shadow,#wide soft border
175 F|Visible shoulder edge,Edge returning near collar|*shoulder fading out|Neckline returning from shadow,*edge of collar
176 F|*shadow beneath brow|*shallow brow shadow|*deep shadow down eyelid
177 F|Nose shadow on cheek|Short nose shadow|Longer shadow from tip
178 F|Lit triangle beneath eye|Small cheek opening|Wide cheek opening
179 F|Shadow above nose,Shadow near lower lip|Upward nose shadow,Centered shadow below mouth|Nose shadow shifting left,Shifted lower face shadow
180 F|First soft band over cheek,Middle cheek band,Lower cheek transition|Light edge of cheek,Middle shade on cheek,Dark edge of cheek|Sharp cast edge beside nose
181 F|Top edge of shine band,Broken lower edge across locks|Short upper shine edge,Stepped edge below it|Upper sweep of reflected light,Lower breaks following hair
182 V|*edge of first metal strip,Top of first strip,Base of first strip,*edge of second strip,Top of second strip,Base of second strip,Thin bright streak|*side of narrow reflection,Top of reflection,Bottom of reflection|Bottom of broad reflection,Top of broad reflection,*side of broad reflection,Thin neighboring streak
183 V|#first fabric layer,#second fabric layer|#sleeve crossing body|#darker overlap
184 F|*bold upper eyelid|*rounded eye|*angular eye
185 F S Q|Short nose tip,Small nostril mark|Profile from bridge to tip,Nostril below tip|Turned nose tip,Short nostril inside cheek
186 F|Left end of lip seam,Right mouth corner,Lower lip accent|*half of pressed lips,Lower lip line|Open laughing mouth,Teeth inside laugh
187 F|Miniature torso,*short leg|Small coat,*leg under coat|Shortened coat,*tiny leg
188 V|Broad stroke fading to tip|Short pointed taper|Long gradual taper
189 V|Front arm edge,Line behind arm,Thick accent at crossing|First edge of near arm,Other edge of near arm|Rear outline before overlap,Rear outline after overlap,Lower edge before crossing,Lower edge after crossing
190 F|Main dark shape,Smaller black accent|*side of dark collar|#one-sided face shadow
191 V|#panel frame,Upper edge of gray area,Lower edge of darker area|Right edge of gray block,Left edge of gray block,Diagonal light boundary,Base of gray block|Foreground shadow outline
192 V|Highest speed streak,Upper speed streak,Middle short streak,Lower right streak,Lowest speed streak|Left falling line,Inner left streak,Inner right streak,Long right streak|Upper left dive streak,Long central diagonal,Lower dive streak,Right diagonal streak
193 V|Upper left focus ray,Top focus ray,Upper right focus ray,Lower right focus ray,Bottom focus ray,Lower left focus ray|Upper left ray toward eye,Upper right ray toward eye,Lower right ray toward eye,Lower left ray toward eye|Upper left ray to high target,Short top right ray,Lower right ray to high target,Lower left ray to high target
194 V|Stretched trail of moving form|Rising swing and lower trail|Falling swing and upper trail
195 V|Spikes around contact point|Small burst at contact|Long spikes from sideways hit
196 F|Horizon at eye height,Near figure height,Near shoulder width,Far figure height,Far shoulder width|Foreground figure to feet,Middle figure to feet,Small distant figure|Shorter foreground figure,Middle figure on horizon,Far figure on horizon
197 U|Low horizon,Wide near base,Narrow far end,*receding side|#body seen from below,Width across lower body|#body from ground level,Width above near end
198 A|High horizon,Narrow far end,Wide upper body,*side narrowing away|#body from above,Line across shoulders|#body seen steeply from above,Wide shoulder plane
199 S|Person on left,Person on right,Shared eye line|Left profile leaning in,Right profile facing left|Left speaker farther back,Right speaker farther away
200 V|#page frame,Divider between upper panels,Horizontal row divider,Reading path across top,Reading path into lower panel|#page frame,Divider above wide panel,Split between top panels|#page frame,Divider below wide panel,Split between lower panels
201 V|Speech balloon and tail|Balloon pointing left|Balloon pointing right
202 F F B|#left panel,#right panel,Strap in first panel,Strap in second panel|Strap across chest,#pouch|Strap across back,#pouch
203 V|#first panel,#second panel,#third panel|#page frame,Start of large action panel,End of action panel|#page frame,End of first beat,Start of large reaction panel
204 F|Head oval,#chest,#hips,*leg
204 F|Tilted head,#leaning chest,#hips,*leg
205 Q|Skull,Face center,#chest,Receding side of chest,Shoulder end,Wrist end,Upper arm edge,Lower arm edge
205 Q|Skull,Face center,#chest,Receding side of chest,Near end of arm,Lower arm curve,Upper arm curve
206 F|Head,Spine,Shoulder tilt,Hip tilt,Planted leg,Free leg,*arm
206 S|Head,Spine,Shoulder tilt,Hip tilt,Planted leg,Swinging knee,Rear arm,Forward arm
207 F|Head,Rib cage,Center of chest,#hips,*arm,*leg
207 Q|Head,Rib cage,Turning center line,#hips,Side plane of hips,*arm,*leg
207 S|Head,Rib cage,Front of chest,#hips,Rear arm,Forward arm,Leading leg,Trailing leg
208 F|Collarbones,Upper arm,Forearm,Chest to waist,Thigh reaching right,Shin under knee,Trailing leg
208 B|Shoulder line,Upper arm,Back to waist,Forearm,Thigh reaching left,Shin under knee,Other leg
209 Q|Skull,Jaw to chin,Face center,Eye level,*lower eyelid,Nose tip,Smile
209 S|Skull,Jaw to chin,Eye level,Visible eyelid,Nose profile,Smile,Ear
210 A|Shoe outline,Toe seam,Sole,Palm near edge,Palm far edge,Wrist edge,Knuckle edge,Thumb,Outer fingers,Inner finger split
210 S|Shoe profile,Sole,Toe seam,Palm near edge,Palm far edge,Wrist edge,Knuckle edge,Thumb,Outer fingers,Inner finger split
211 F|Jacket outline,Jacket opening,*waist fold,*trouser leg
211 S|Shirt outline,Shirt hem,Upper fold,Lower fold,Bent thigh,Lower leg
212 F|Head,Cap brim,Nose,#coat,Bag strap,#bag,*leg
212 S|Head,Cap brim,Nose,#coat,Bag strap,#bag,Leading leg,Trailing leg
213 F|*neck to shoulder,Collarbones,*neck cord,Throat
213 Q|*neck to shoulder,Collarbones,Long neck cord,Short neck cord
214 B|*neck to shoulder,*shoulder blade ridge,*blade bottom corner,Spine
214 B|Resting shoulder,Raised shoulder,Level blade ridge,Tilted blade ridge,Resting blade tip,Outward blade tip,Spine
215 F|Breastbone,Rib arch,Belly center,*belly muscle edge,Upper division,Lower division,*waist
215 Q|Breastbone,Rib arch,Turning belly center,*belly muscle edge,Upper division,Lower division,*waist
216 F|*upper breast attachment,*lower breast fold,*curved surface guide
216 F|Left upper breast attachment at rest,Right upper attachment stretched upward,Raised right arm,Left lower breast fold,Right fold pulled upward,Left surface guide,Right surface guide tilted upward
217 B|*back muscle,Spine,*hip ridge,Base of spine
217 B|Stretched back,Compressed back,Curved spine,*hip ridge,Base of spine
218 F|Upper arm inner edge,Upper arm outer edge,Forearm upper edge,Forearm lower edge,Elbow crease
218 F|Upper arm inner edge,Upper arm outer edge,Forearm upper edge,Forearm lower edge,Twisting forearm guide
219 F|Hip socket,Thigh axis,Outer hip,Diagonal thigh muscle,Inner thigh,Outer thigh
219 F|Tilted hip socket,Angled thigh axis,Outer hip,Diagonal thigh muscle,Inner thigh,Outer thigh
220 Q|Kneecap,Shin axis,*calf edge,Ankle
220 S|Kneecap,Sloping shin,Calf bulge,Front of shin,Raised heel
221 S|Belly,Back,Seat contact,Thigh,Fold at hip
221 S|Back,Belly,Upper fold,Lower fold,Seat contact
222 F|Head,Chest,#hips,*leg,*foot
222 F|Head,Chest,#hips,*leg,*foot
222 S|Head,Chest,Bent spine,#hips,Rear leg,Forward leg,Rear foot,Front foot
223 F|Brow ridge,*eye socket,*cheekbone,Jaw
223 Q|Brow ridge,*eye socket,*cheekbone,Jaw
224 A|Skull,Eye level,Jaw to chin,Lower face guide
224 U|Skull,Eye level,Jaw tip,Underside of chin,Jaw edge
224 T|Back of skull,Face edge,Ear,Jaw,Neck
225 S|Outer ear rim,Inside of rim,Inner ridge,Upper fork,Inner bowl,Flap beside ear canal
225 T|Narrow outer rim,Inside of rim,Inner ridge,Upper fork,Inner bowl,Flap beside ear canal
226 F|Upper lid,Lower lid,Lid crease,*iris edge,Inner corner,Outer corner,Lashes
226 F|Lowered upper lid,Lower lid,Lid crease,*visible iris edge,Inner corner,Outer corner,Lashes
227 F|*eye outline,*lid crease,*iris,*pupil
227 F|*eye outline,*lid crease,*inward iris,*pupil
228 F|*bridge edge,Nose tip,*nostril wing,*nostril opening,Divider under nose
228 Q|*bridge edge,Raised nose tip,*nostril wing,*nostril opening,Divider under nose
229 F|Upper lip,Lower lip,Teeth band,Center of teeth,Lower lip shadow
229 F|Upper lip,Open lower lip,Upper teeth,Dark mouth opening,Tongue,Lower lip shadow
230 F|*smiling eye,*raised cheek,Smile,*mouth corner
230 F|*raised brow,*wide eye,*pupil,Round mouth
230 F|*lowered brow,*narrowed eye,Tight mouth,Chin crease
230 F|*tilted brow,*drooping eye,Downturned mouth,Lower lip
231 F|*brow,*eye,Nose bridge,Nose tip,Uneven mouth,Cheek crease
231 F|*brow,*eye,*wet lower lid,*tear,Tense mouth,Lower lip
232 F|Temples and jaw,Inner face curve,*eye,Mouth
232 F|Temples and jaw,Inner face curve,*eye,Smile,*cheek crease,Left upper eye crease,Left lower eye crease,Right upper eye crease,Right lower eye crease
233 F|Hair dome,Part,*center bang,*temple lock
233 S|Hair dome,Part,Outer fringe,Inner fringe
234 V|*straight edge,Outer curl,Inner curl
234 V|Outer coil,Inner coil
235 F|Puff silhouette,Inner texture,Left outer twist,Left inner twist,Right outer twist,Right inner twist
235 B|*hair section,*gathered strand,*braid edge,Braid end
236 S|Ponytail,Hairline,*mustache half,Beard edge,Beard tip
236 S|Windblown ponytail,Hairline,*mustache half,Windblown beard,Beard tip
237 P|Thumb pad,Little finger pad,Upper crease,Lower crease,*wrist edge
237 P|Thumb pad,Little finger pad,Upper crease,Lower crease,*wrist edge
238 D|Finger outline,Upper joint,Lower joint,Nail,Upper crease,Lower crease,Finger base
238 S|Outer finger,Inner finger,#nail,Joint fold,Knuckle crease,Finger base
239 P|Index outline,Index pad,Thumb outline,Thumb pad
239 P|Index finger,Middle finger,Ring finger,Little finger,Thumb,Palm edge
240 S|Rear ankle,Front ankle,Heel to toes,Toe cap,Toe underside
240 S|Rear ankle,Front ankle,Raised heel,Outer sole,Inner sole,Toe bend
241 S|Head,Spine,Arm swing,Leading leg at contact,Trailing leg
241 S|Head,Lowered spine,Arm swing,Front knee absorbing weight,Trailing leg
241 S|Head,Upright spine,Arm swing,Supporting leg,Passing knee
241 S|Head,Leaning spine,Forward arm,Rear arm,Leading leg,Trailing leg
242 S|Head,Crouching spine,Arm swing,Front leg,Rear leg
242 S|Head,Rising spine,*arm,*leg
242 S|Head,Spine,*arm,*tucked leg
242 S|Head,Landing spine,*arm,*bent leg
243 S|Head,Forward lean,Braced rear leg,Upper pushing arm,Lower pushing arm,Front leg
243 S|Head,Backward lean,Braced leg,Upper pulling arm,Lower pulling arm,Other leg
243 F|Head,Counter lean,*leg,Loaded arm,#case,Free arm
243 Q|Head,Spine,Shoulder tilt,Hip tilt,Rear leg,Punching arm,Guard arm,Front leg
244 S|Hand arc,First position,Second position,Third position,Upper sleeve,Lower sleeve
244 S|Arm to hand,Stopping edge,First echo,Second echo,Upper sleeve,Lower sleeve
245 V|#strip,First divider,Second divider,Third divider,Fourth divider,Light hatch,Middle upper hatch,Middle lower hatch,Dark upper hatch,Dark center hatch,Dark lower hatch,Deep upper hatch,Deep center hatch,Deep lower hatch,Upper crosshatch,Lower crosshatch
245 V|#sleeve,Shadow boundary,Light upper hatch,Light lower hatch,Dark first hatch,Dark second hatch,Dark third hatch,Dark fourth hatch,Dark fifth hatch,Upper crosshatch,Lower crosshatch
246 V|Shadow boundary,Dark band,Bright spot,Reflected light
246 V|Shadow boundary,Dark band,Bright spot,Reflected light
247 V|Shadow outline,Contact edge,Dark center,First fading edge,Second fading edge,Outer edge
247 V|Shadow outline,Far boundary,First hatch,Second hatch,Outer hatch,Center hatch
248 F|*eye shadow,Nose shadow,Light triangle,Cheek edge
248 F|Nose shadow,*eye shadow,*cheek shadow
249 F|Cheek edge,Hair shine,Shine break,Earring,Metal glint,Upper fold,Lower fold
249 S|Hair shine,Shine break,Cheek edge,Earring,Metal glint,Upper fold,Lower fold
250 F|*eye,*pupil,Nose,Mouth
250 F|Head,Body,*leg,*arched eye,Nose,Smile
251 F|Sleeve outline,Upper fold,Lower fold,Black wedge,First hatch,Second hatch,Third hatch
251 F|Outer edge,Upper fold,Lower fold,Dark patch,First hatch,Second hatch,Third hatch
252 S|Arm,Fist,Upper speed line,Second speed line,Third speed line,Lower speed line
252 V|Impact star,Upper left ray,Top ray,Upper right ray,Lower right ray,Bottom ray,Lower left ray
253 U|Near head,Near body,Near legs,Near shoulders,Horizon,Far head,Far body,Far legs,Far shoulders
253 A|Horizon,Near head,Near shoulders,Near body,Near legs,Far head,Far shoulders,Far body,Far legs
254 S|Courier head,Hat brim,Courier body,Offering arm,Speech bubble,#parcel,Recipient head,Recipient body,Reaching arm
254 S|Courier head,Hat brim,Courier body,Empty hand,Recipient head,Recipient body,Receiving arm,#parcel,Supporting arm
`.trim().split(/\r?\n/)
function describeDrawing(study,parts,view,raw){
 const names=raw.split(',').flatMap(name=>{
  const part=name.slice(1)
  if(name.startsWith('*'))return ['Left '+part,'Right '+part]
  if(name.startsWith('#'))return ['Top','Bottom','Left','Right'].map(side=>side+' edge of '+part)
  return [name]
 })
 study.viewpoint=viewpoints[view]
 study.strokeNames=names
 let offset=0
 for(const part of parts){
  part.viewpoint=study.viewpoint
  part.strokeNames=names.slice(offset,offset+part.paths.length)
  offset+=part.paths.length
 }
}
let guideRow=0
for(const [i,lesson] of course.entries()){
 for(const study of lesson.views||[lesson]){
  const [header,main,...variants]=strokeRows[guideRow++].split('|')
  const [key,view,...otherViews]=header.split(' ')
  if(+key!==i)throw Error('Misplaced stroke guide for '+lesson.name)
  describeDrawing(study,study.parts||lesson.steps,view,main)
  variants.forEach((raw,j)=>describeDrawing(applications[i][j],[],otherViews[j]||view,raw))
 }
}
// Adult comparison studies reuse the two-stage drawing, recall and gallery controls.
// A paired stroke uses absolute x,y coordinates reflected across the center guide.
function pair(name,left){
 const right=left.replace(/(\d+) (\d+)/g,(_,x,y)=>(400-x)+' '+y)
 return [['Left '+name,left],['Right '+name,right]]
}
function studyPart(term,instruction,why,strokes){
 return {term,text:instruction.replace('~',term),why,strokeNames:strokes.map(([name])=>name),paths:strokes.map(([,path])=>path)}
}
function adultView(label,viewpoint,guide,first,second,why){
 const base=parseLines(guide)
 const parts=[first,second],paths=parts.flatMap(p=>p.paths)
 let offset=0
 for(const part of parts){
  Object.assign(part,{label:label+' · '+part.term,view:label,viewpoint,base:base.concat(paths.slice(0,offset)),cues:part.term+':1-'+part.paths.length})
  offset+=part.paths.length
 }
 return {label,view:label,viewpoint,base,parts,paths,why,strokeNames:parts.flatMap(p=>p.strokeNames),
  text:'Draw the '+first.term+' and then the '+second.term+'. Compare the finished outlines in the gallery.',
  cues:first.term+':1-'+first.paths.length+'|'+second.term+':'+(first.paths.length+1)+'-'+paths.length}
}
function adultStudy(chapter,name,why,...views){
 course.push({chapter,name:'Male & female · '+name,why,views,steps:views[0].parts,base:views[0].base})
 applications.push(views)

}
{
 const front='Front view',back='Back view',side='Side view'
 const torso='@200,85,35,46 M175 124L175 150 M225 124L225 150 M200 150L200 476 M200 446L126 552 M200 446L274 552'
 const neck='M99 105Q104 222 200 254Q296 222 301 105 M200 254L200 430 M55 425L200 465L345 425'
 const ribs='M200 80L200 465 M62 177L200 216L338 177 M82 225Q82 407 145 503 M318 225Q318 407 255 503'
 const profile='M163 85L124 158Q83 253 130 388L106 502 M163 85L222 97 M147 153Q267 119 264 260Q261 366 147 383'
 const rear='M200 89L200 359'
 const face='M88 265C52 20 348 20 312 265 M200 90L200 447 M89 265L311 265 M178 350L222 350 M164 393Q200 400 236 393'
 const frame='@200,85,35,46 M175 124L175 150 M225 124L225 150 M200 150L200 418 M161 389L164 532 M239 389L236 532'
 adultStudy(3,'Shoulders and hips','Compare shoulder span with hip width on adults of equal height.',
  adultView('Male · relaxed shoulders',front,frame,
   studyPart('shoulder slopes','Ease the ~ outward from the neck. Round each end into an upper arm.','Aim for a little under three head widths across both shoulders. Use the head oval as your ruler.',pair('neck to upper arm','M175 150Q153 166 126 170Q101 175 102 223')),
   studyPart('waist and hips','Draw the ~ inside the shoulder ends. Let the sides widen a little below the waist.','A small change of direction shows where the ribs end and the hips begin.',pair('side from armpit to hip','M132 220Q135 282 151 328Q131 368 136 410')),
   'Look straight down from either shoulder. The widest part of this man’s hip sits well inside it.'),
  adultView('Female · balanced widths',front,frame,
   studyPart('shoulder slopes','Keep the ~ closer to the head than in the first drawing.','Using the same head size lets you compare widths without shrinking the whole figure.',pair('neck to rounded shoulder','M175 150Q156 167 136 170Q115 174 116 223')),
   studyPart('waist and hips','Bring the ~ in under the ribs and back out almost to shoulder width.','The widest point is low on this woman’s hips. Putting it at the waist would shorten her middle.',pair('side from ribs over hip','M143 220Q144 270 158 319C160 347 114 375 123 410')),
   'Compare the two outlines at the same height. These are two builds you can mix and vary.'),
  adultView('Female · swimmer',front,frame,
   studyPart('shoulder caps','Stretch the ~ outward and curve down sharply at the ends.','A trained swimmer can have a broad upper body. Check the actual arm span before reusing a narrower outline.',pair('neck to muscular shoulder','M175 150Q149 169 120 167Q90 169 93 225')),
   studyPart('side curves','Sweep the ~ from the armpits toward the waist, then turn out over the hips.','The muscles along the sides of her back make the upper half taper strongly.',pair('back muscle to hip','M129 220Q139 282 152 320C153 358 126 376 133 410')),
   'Compare her shoulders with the first man’s and her hips with the second figure’s. Each width is a separate choice.'))
 adultStudy(9,'Neck and throat','Compare the width of the neck and the small bump at the front of the throat.',
  adultView('Male · broad neck',front,neck,
   studyPart('neck edges','Start the ~ near the jaw corners and sweep out toward the shoulders.','A thicker neck leaves little empty space beneath the jaw corners.',pair('jaw to shoulder','M119 194L124 305Q123 371 36 399')),
   studyPart('throat bump','Place the ~ below the chin. Draw a low V and a short shadow underneath.','The bump is cartilage, the firm cover around the voice box. It can stand out more on adult men.',[['Upper throat ridge','M174 319L200 338L226 319'],['Shadow beneath ridge','M188 351Q200 366 212 351']]),
   'Keep the bump on the center line even when the two neck edges are far apart.'),
  adultView('Female · slim neck',front,neck,
   studyPart('neck edges','Start the ~ farther under the chin. Leave more space below the jaw corners.','That gap makes the jaw easy to see against a narrower neck.',pair('neck curving into shoulder','M149 230L151 335Q144 385 36 408')),
   studyPart('throat hollow','Draw the ~ just above the spot where the collarbones meet.','Her voice box is less visible. A small dip at the base still shows where the neck meets the chest.',[['Left rim of hollow','M178 411Q184 429 200 430'],['Right rim of hollow','M222 411Q216 429 200 430']]),
   'Compare the height of this hollow with the higher bump on the man. They mark different parts of the throat.'))
 adultStudy(11,'Chest muscle and breastbone','Find the same chest muscle beneath different amounts of soft tissue.',
  adultView('Male · muscle edge',front,ribs,
   studyPart('upper chest','Sweep the ~ from beside the breastbone out toward each arm.','The breastbone is the flat bone down the middle. The chest muscles pull from there toward the arms.',pair('muscle from breastbone to arm','M185 229Q137 195 61 219')),
   studyPart('lower muscle edges','Draw the ~ almost level near the middle and turn them up beside the arms.','On this build a clear lower edge makes the chest look like a thick layer on top of the ribs.',pair('lower chest to armpit','M186 348Q99 371 70 260')),
   'Leave a narrow gap down the breastbone so the two muscles can move separately.'),
  adultView('Female · softer chest',front,ribs,
   studyPart('armpit folds','Draw the ~ from the upper arms inward. Stop well before the center.','The same chest muscle forms the front edge of each armpit. Here only the outer part stands out.',pair('front fold of armpit','M62 219Q78 255 134 271')),
   studyPart('lower curves','Round the ~ under the soft tissue and let them fade before the center.','Breast tissue sits over the muscle. Its lower curve can hang below the edge of that muscle.',pair('breast underside','M75 284C46 371 138 422 181 365')),
   'Compare the shared armpit location with the different lower outlines. Keep the ribs in place.'))
 adultStudy(12,'Chest in profile','Separate the depth of the ribs from the tissue resting on them.',
  adultView('Male · shallow curve',side,profile,
   studyPart('chest profile','Follow the ~ down from the neck, just outside the pale rib guide.','The small space between the two lines shows the thickness of the muscle on this lean man.',[['Front of chest muscle','M222 97Q285 171 278 268']]),
   studyPart('upper belly','Turn under the chest and bring the ~ down toward the belt.','A short inward turn marks the bottom of the muscle without cutting into the ribs.',[['Lower chest corner','M278 268Q276 290 259 296'],['Belly to waist','M259 296Q228 365 251 501']]),
   'Read the gap between the rib guide and the outline. It stays shallow until the belly begins.'),
  adultView('Female · fuller curve',side,profile,
   studyPart('breast profile','Start the ~ near the neck. Slope out gradually, then turn down at the fullest point.','The upper slope connects the breast to the chest wall. A complete circle would lose that connection.',[['Chest slope to fullest point','M222 97C247 207 342 205 344 296']]),
   studyPart('lower fold','Round back toward the ribs for the ~. Start the belly underneath.','The fold is where the underside rests against the chest. The belly continues behind it.',[['Underside returning to ribs','M344 296Q334 382 249 335'],['Belly below fold','M255 339Q235 410 251 501']]),
   'The ribs stayed the same depth in both drawings. Only the outline in front of them changed.'))
 adultStudy(13,'Lower back and pelvis','Compare the two sides of the pelvis, the ring of bones that carries the spine.',
  adultView('Female · wider pelvis',back,rear,
   studyPart('hip ridges','Start at the two back dimples above the small triangle. Curve the ~ up and out to the sides of the waist.','You’re looking at the back. The large oval marks the rib cage. Below it, the small triangle marks the sacrum, the bone at the base of the spine. Each new arc follows the top of a hip bone.',pair('back dimple to hip ridge','M180 365Q150 318 132 348')),
   studyPart('outer hips','Start where each arc meets the waist. Bow the ~ out past the hip joints, then turn in toward the thighs.','The arcs show bone. These longer curves show the skin over the buttocks and thighs. On this figure the widest point falls below the bony rim.',pair('hip ridge to thigh','M132 348C131 395 105 431 133 552')),
   'Check that the spine stays centered between the wide curves. A wide pelvis can still sit level.'),
  adultView('Male · narrower pelvis',back,rear,
   studyPart('hip ridges','From the back dimples at the top of the triangle, arch the ~ out to the waist. Stop sooner this time.','Compare the ends of the arcs with the rib cage above. On this narrower build they sit just inside its edges. The spine stays the same length.',pair('back dimple to high hip','M183 365Q160 322 144 344')),
   studyPart('outer hips','From each arc’s outer tip, take the ~ almost straight down. Curve in gently below the buttocks.','The hip joints sit closer together here. Keeping space between the leg bones and the new edges gives the thighs thickness even with a narrow pelvis.',pair('hip rim to upper thigh','M144 344C142 409 121 441 141 552')),
   'Compare both drawings from the back. The lower outline follows the rim loosely because muscle adds thickness.'))
 adultStudy(14,'Upper arm volume','Build the arm around the same shoulder and elbow centers on three adults.',
  ...[
   ['Female · lean arm','M187 123C161 124 157 159 165 197','M165 197Q162 265 175 352','M187 123Q218 126 209 200Q217 262 205 339',
    'Start above the small shoulder oval. Curve the ~ around its left side, then tuck in a little.','A small cap leaves more of the upper arm visible below it.',
    'Draw the ~ about a quarter as wide as the distance from shoulder to elbow. Taper to the two forearm edges.','The elbow has little soft padding. A gentle taper lets the bony end show.',
    'Compare the width at the shoulder with the width just above the elbow. This arm narrows steadily.'],
   ['Male · lean arm','M187 123C156 123 150 162 161 202','M161 202Q155 266 175 352','M187 123Q223 126 213 201Q225 263 205 339',
    'Round the ~ around the left of the oval. Leave a little more space than in the first arm.','A small change in the shoulder curve is enough to give this character a slightly wider build.',
    'Keep the ~ nearly straight. Let the front edge bow slightly to the right, then taper both edges to the forearm.','A relaxed arm has a soft bend above the elbow. A big bump here would make the character look like he was flexing.',
    'The elbow stays in the same place. Adding muscle changes the outside edge without lengthening the bones.'],
   ['Female · strong arm','M187 123C153 122 145 163 159 205','M159 205Q149 264 175 352','M187 123Q226 129 215 197Q232 257 205 339',
    'Turn the ~ sharply inward at its lower end.','This athlete has a distinct shoulder muscle. Its lower corner gives you a place to start the next curve.',
    'Give the ~ a little more fullness below the shoulder cap, then narrow them toward the elbow.','The front muscle swells above the joint. Leaving the joint narrow keeps the bend clear.',
    'Compare this athlete with both earlier arms. Muscle size can vary greatly within the same sex.']
  ].map(([label,cap,outer,inner,start,a,finish,b,why])=>adultView(label,side,'@187,151,20,22 M187 151L190 347L335 451 @190,347,15,15',
    studyPart('shoulder cap',start,a,[['Shoulder muscle outline',cap]]),
    studyPart('upper arm edges',finish,b,[['Back of upper arm',outer],['Front of arm to elbow',inner]]),why)))
 adultStudy(15,'Hips to knees','Compare how the thighs angle inward from differently spaced hips.',
  adultView('Female · wider stance at hips',front,'M200 96L200 504 @148,455,26,30 @252,455,26,30',
   studyPart('thigh axes','Draw the ~ from widely spaced hip joints toward the knee centers. An axis is a line through the middle.','With knees close together, a wider start makes these guides slant inward more.',pair('hip joint to knee center','M121 141L148 455')),
   studyPart('outer thighs','Bow the ~ outside the guides and ease into the kneecaps.','The thigh has thickness on both sides of the bone. Its outer edge starts beyond the hip joint.',pair('outer thigh to knee','M82 128Q70 237 122 455')),
   'Compare the gap between the upper ends of the guides with the gap between the knees. A wider stance would change this angle.'),
  adultView('Male · closer hip joints',front,'M200 96L200 504 @148,455,26,30 @252,455,26,30',
   studyPart('thigh axes','Start the ~ closer together and aim for the same knee centers.','Moving the hips closer to the knees’ vertical lines makes the thighs look more upright.',pair('hip center to knee','M138 141L148 455')),
   studyPart('outer thighs','Round the ~ out at the muscle and turn in quickly above the knees.','The bone runs nearly straight down. A gentle curve gives the thigh enough room to narrow into the knee.',pair('outer thigh muscle to knee','M96 128Q75 249 122 455')),
   'Compare the straight bone guides with the curved outlines. Judge the joint spacing separately from muscle size.'))
 adultStudy(17,'Waist and weight distribution','See how extra volume changes an adult silhouette at the belly or hips.',
  adultView('Male · fuller middle',front,torso,
   studyPart('belly edges','Curve the ~ out below the arms and back in near the belt.','This man carries more weight around his middle. The waist can extend past the sides of the ribs.',pair('rib cage to full belly','M89 220C78 278 27 359 84 413')),
   studyPart('belt and hips','Dip the ~ under the belly. Let the hips sit inside its widest point.','The belt passes beneath the roundest part, so its center hangs lower than its ends.',[['Belt dipping in front','M84 413Q200 493 316 413'],...pair('hip below belt','M84 413Q73 450 85 516')]),
   'Find the widest point above the belt. That single check gives the middle its weight.'),
  adultView('Female · fuller hips',front,torso,
   studyPart('belly edges','Bring the ~ inward under the ribs and gently outward at the belt.','A soft belly can still have a visible waist. Use a smooth change in direction.',pair('rib cage to soft waist','M100 220Q129 300 96 369')),
   studyPart('belt and hips','Keep the ~ high at the waist, then swing the outline out below the belt.','The fabric spreads over the hips and upper thighs, so the outside curve keeps widening below the waistband.',[['Belt over waist','M96 369Q200 394 304 369'],...pair('full hip to thigh','M96 369Q30 438 55 516')]),
   'Find the widest point below the belt this time. Either distribution can appear on men or women.'))
 adultStudy(19,'Jaw corners and chin','Use one skull width to compare two different lower faces.',
  adultView('Male · square jaw',front,face,
   studyPart('jaw corners','Drop almost straight down to the ~ below the ears.','The jaw is the moving bone under the mouth. A low, wide corner leaves a long side plane beside the cheek.',pair('temple to jaw corner','M88 265L99 397')),
   studyPart('chin outline','Angle in toward the ~ and join the two sides with a broad base.','A flat stretch under the mouth gives this man a wide chin even in a small portrait.',[...pair('jaw corner to chin','M99 397L158 465'),['Flat chin base','M158 465Q200 472 242 465']]),
   'Compare the chin with the mouth above it. On this face the chin base reaches beyond both mouth corners.'),
  adultView('Female · tapered jaw',front,face,
   studyPart('jaw corners','Round the ~ sooner and draw them closer to the mouth.','The upper skull stays wide while the lower face begins to taper higher up.',pair('cheek to soft jaw angle','M88 265Q96 345 128 383')),
   studyPart('chin outline','Curve into the ~ and round off the bottom.','A short curve leaves space for a solid chin even when the jaw is narrow.',[...pair('jaw taper to chin','M128 383Q158 431 181 445'),['Rounded chin base','M181 445Q200 456 219 445']]),
   'Check how much cheek is visible beside the mouth. This difference comes from jaw width, not eye size.'),
  adultView('Female · broad jaw',front,face,
   studyPart('jaw corners','Keep the ~ wide and turn them above the level of the mouth.','A broad jaw can also be short. The height of the corner is independent of its width.',pair('cheek to high jaw corner','M88 265Q87 327 100 371')),
   studyPart('chin outline','Bring the ~ inward in two long slopes and round the center.','A rounded tip can sit beneath a strong angular jaw. This combination helps distinguish characters.',[...pair('broad jaw to chin','M100 371L172 448'),['Short curved chin','M172 448Q200 461 228 448']]),
   'Compare her high jaw corners with the man’s lower ones. Keep the feature you see even if it differs from the first example.'))
const skull='M276 115C176 35 45 130 100 292L132 362 M132 362L165 426L277 457Q317 457 311 415 M311 415L315 388L302 373 M206 242L278 249L245 264Z @152,281,23,43'
 adultStudy(20,'Forehead and brow in profile','Compare the ledge of bone above the eyes and the slope of the forehead.',
  adultView('Male · deep brow',side,skull,
   studyPart('forehead slope','Carry the ~ forward into a small ledge above the eye.','The brow ridge is the bone beneath the eyebrows. This man’s ridge sticks out past his eye.',[['Forehead to brow ridge','M276 115Q307 166 319 220']]),
   studyPart('nose bridge','Step back below the ledge and bring the ~ out toward the tip.','The bridge is the firm upper part of the nose. A deep step above it makes the eye look sheltered.',[['Brow to root of nose','M319 220Q319 231 302 247'],['Bridge around tip to upper lip','M302 247L347 330Q351 345 302 349L302 373']]),
   'Look at the hollow between brow and nose. Its depth changes the silhouette even if you leave the eye unfinished.'),
  adultView('Female · smooth brow',side,skull,
   studyPart('forehead slope','Round the ~ up high and finish almost straight above the eye.','The fullest part of her forehead sits higher. There is less of a shelf over the eye.',[['Rounded forehead to brow','M276 115Q311 144 304 220']]),
   studyPart('nose bridge','Use a shallow dip before the ~. Bring the tip forward and tuck back to the lip.','The small dip connects two gentle curves. A deep cut here would give her the other portrait’s brow.',[['Shallow dip at eye level','M304 220Q297 236 301 247'],['Bridge around nose to lip','M301 247Q313 294 337 327Q345 343 303 350L302 373']]),
   'Cover the nose tip and compare the forehead outlines alone. A subtle brow can pair with any size of nose.'))
 const hairGuide=face+' M88 265L115 367L176 446L224 446L285 367L312 265 M98 235L160 229 M240 229L302 235'
 adultStudy(29,'Hairline and temples','Map an adult hairline independently of hair length or hairstyle.',
  adultView('Male · receding corners',front,hairGuide,
   studyPart('front hairline','Lift the ~ high at both corners. Leave a point in the middle.','This man has lost hair at the temples, the sides of the forehead. The exposed corners make the forehead look taller.',pair('high corner to center point','M117 145Q149 126 200 177')),
   studyPart('temple edges','Bring the ~ down toward the ears, turning outward near the brows.','The sharp turn leaves a small patch of hair in front of each ear.',pair('receding temple to sideburn','M117 145Q129 204 99 211L97 283')),
   'Follow the outline across the forehead. The two high corners and lower middle make a shallow M.'),
  adultView('Female · low rounded line',front,hairGuide,
   studyPart('front hairline','Draw one soft arch for the ~. Keep the corners below the center.','Her hair grows farther forward at the sides. Less forehead shows beside the eyebrows.',[['Rounded forehead border','M120 194Q200 136 280 194']]),
   studyPart('temple edges','Curve the ~ back toward the ears. Leave a short wisp near each brow.','The little inward turn breaks up an otherwise smooth hairline and shows where hair changes direction.',pair('soft temple to ear','M120 194Q99 191 108 227L94 252')),
   'Compare the bare forehead shapes. A person of either sex can have a high hairline, a low one or thinning hair.'))
 const beardGuide=hairGuide+' M175 315Q200 331 225 315 M158 379Q200 366 242 379'
 adultStudy(32,'Facial hair and the jaw','Compare a beard with a visible jaw and practice keeping the underlying face intact.',
  adultView('Male · short beard',front,beardGuide,
   studyPart('cheek boundary','Sweep the ~ down from the ears and back toward the corners of the mouth.','This is where the beard starts on the skin. The curved border follows the rounded cheek.',pair('beard edge under cheek','M94 280Q137 378 163 353')),
   studyPart('beard outline','Drop the ~ below the pale chin and join it across the bottom.','Hair grows outward from the skin. A second outline adds thickness without moving the jawbone.',[...pair('beard over jaw angle','M94 280L104 388L167 471'),['Beard under chin','M167 471Q200 484 233 471']]),
   'Compare the pale chin with the beard below it. Keep that hidden jaw in mind when turning his head.'),
  adultView('Female · visible jaw',front,beardGuide,
   studyPart('jaw edges','Start the ~ below the ears and turn inward along the pale guides.','With little visible facial hair the main change of direction comes from the jaw itself.',pair('jaw from ear to corner','M88 265L115 367')),
   studyPart('chin curve','Connect the corners to the ~, staying close to the guide.','The skin lies close to the bone here. A second wide border would make this chin look heavier.',[...pair('jaw to bare chin','M115 367L176 446'),['Skin below chin','M176 446Q200 457 224 446']]),
   'The same jaw can appear on a clean-shaven man. Decide how much hair is visible before changing the bone shape.'))
 const top='M140 80L147 149L225 156L222 80 M147 149Q91 251 123 362L106 478 M106 478L252 478'
 adultStudy(7,'Shirt fit in profile','Draw the same shirt over two chests and compare where the cloth hangs free.',
  adultView('Male · straight fit',side,top,
   studyPart('chest contour','Draw the ~ from the neck to the waist. Keep the upper curve shallow.','A light body guide tells you where the shirt can touch the chest and where it can hang free.',[['Upper chest to ribs','M225 156Q264 216 250 307'],['Ribs to belt','M250 307Q231 380 252 478']]),
   studyPart('shirt front','Drop the ~ almost straight from the fullest part. Add a short crease above the hem.','The cloth bridges the slight hollow below the ribs. Copying every bend would make the shirt look tight.',[['Fabric from neck to hem','M225 156Q268 212 263 282L265 488'],['Small fold at waistband','M265 462L238 449']]),
   'Find the narrow gap at the belly. Follow the fabric line when you ink the finished shirt.'),
  adultView('Female · loose fit',side,top,
   studyPart('chest contour','Slope the ~ forward and tuck back under the breast before drawing the waist.','The forward point tells you where loose cloth will leave the body.',[['Breast to lower fold','M225 156C246 205 353 286 250 317'],['Belly to waistband','M250 317Q232 404 252 478']]),
   studyPart('shirt front','Let the ~ fall from the farthest point. Aim a small fold back toward the waist.','A loose shirt hangs across the space below the breast. A tight shirt would return toward the ribs sooner.',[['Fabric over bust to hem','M225 156Q305 226 300 285L292 488'],['Fold drawn toward waist','M293 451L260 430']]),
   'Compare the larger air gap below the chest with the first shirt. The same cut hangs differently on each body.'))
}
// Rotate the features and the construction together around the eye midpoint.
function rollStudy(degrees){
 const a=degrees*Math.PI/180,C=Math.cos(a),S=Math.sin(a)
 const point=(x,y)=>[Math.round(200+x*C-y*S),Math.round(249+x*S+y*C)].join(' ')
 const path=d=>d.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>point(+x,+y))
 const features=[]
 const add=(name,d)=>features.push([name,path(d)])
 for(const k of [-1,1]){
  const side=k<0?'Right':'Left'
  const mirror=d=>d.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>k*x+' '+y)
  add(side+' brow',mirror('M24 -25Q54 -40 87 -24'))
  add(side+' eye opening',mirror('M24 0Q50 -23 76 0Q50 19 24 0Z'))
  add(side+' iris',mirror('M41 0C41 -12 59 -12 59 0C59 12 41 12 41 0Z'))
  add(side+' ear rim',mirror('M109 -25C142 -44 130 40 107 57L98 58'))
  add(side+' ear fold',mirror('M115 -11Q126 3 110 21'))
 }
 add('Nose bridge and tip','M5 8L14 54Q6 66 -10 58')
 add('Nose wings','M-23 53Q-30 63 -12 62L0 67L13 62Q27 63 23 53')
 add('Upper lip','M-37 99Q-9 88 0 94Q10 88 37 99')
 add('Lower lip','M-37 99Q0 126 37 99')
 const jaw=path('M-112 8L-95 83L-29 150Q0 164 29 150L95 83L112 8')
 const mouth=path('M-40 99Q0 104 40 99')
 return {features,jaw,mouth,paths:[path('M0 -141L0 156'),path('M-110 0L110 0'),degrees===32?jaw:mouth]}
}
const rolls=[32,23,-23].map(rollStudy)
;[course[82].steps[0],...applications[82]].forEach((s,k)=>{
 const r=rolls[k]
 s.paths=r.paths
 s.strokeNames=['Skull center through nose and chin','Eye band across both pupils',k?'Lip seam parallel to eye band':'Jaw from ear to chin and back']
 s.text=[
 'Start with the center line through the nose. Cross it at a right angle with the eye band. Join the jaw to the chin on that first line. Both ears tilt with the eyes.',
 'Tip the head toward the character’s left shoulder. Draw the center line, then the eye band. Keep the mouth line parallel to the eyes.',
 'Lower the character’s right ear. Reverse the center line and eye band together. Put the mouth line across the lips, parallel to the eyes.'
 ][k]
 s.cues='center line:1|eye band:2|'+(k?'mouth line':'jaw')+':3'
})
const sets=course.map(makeTasks)
// Construction lines are identified by their exact paths. Completed strokes from
// previous steps inherit their names. Extra context never enters drawing or grading.
const guideLibrary=new Map(`
M200 168a132 132 0 1 1 0 264a132 132 0 1 1 0 -264|Sphere outline
M185 45a29 38 0 1 1 0 76a29 38 0 1 1 0 -76|Head oval
M185 121Q150 202 207 290|Spine and weight shift
M124 166L250 147|Shoulder tilt
M172 278L243 300|Hip tilt
M62 533H342|Ground under feet
M221 50a32 39 0 1 1 0 78a32 39 0 1 1 0 -78|Head oval
M221 128L188 279|Lean of spine
M133 145L284 170|Shoulder tilt
M151 286L230 268|Hip tilt
M65 530H335|Ground under feet
M194 45a30 38 0 1 1 0 76a30 38 0 1 1 0 -76|Head oval
M145 275L173 531|Straight supporting leg
M251 304L313 417L267 531|Bent free leg
M210 49a32 39 0 1 1 0 78a32 39 0 1 1 0 -78|Head oval
M214 51a27 36 0 1 1 0 72a27 36 0 1 1 0 -72|Head oval
M208 122Q169 218 200 287|Curve of spine
M150 156L248 142|Shoulder line
M162 276L240 293|Hip line
M202 50a28 36 0 1 1 0 72a28 36 0 1 1 0 -72|Head oval
M201 123L198 284|Spine above ankle
M143 150L251 156|Shoulder line
M169 280L231 287|Hip line
M34 529H366|Floor
M57 30h32|Crown height
M57 100h32|One head down
M57 170h32|Two heads down
M57 240h32|Three heads down
M57 310h32|Four heads down
M57 380h32|Five heads down
M57 450h32|Six heads down
M57 520h32|Seven heads down
M57 555H89|Soles of feet
M75 30H325|Top of head
M75 555H325|Ground at feet
M127 335L278 355L253 423L144 410Z|Pelvis box
M162 97L145 157L99 178|Left neck to shoulder
M238 97L255 157L301 178|Right neck to shoulder
M94 282L127 463|Left side of torso
M306 282L273 463|Right side of torso
M159 84L141 155|Left neck edge
M241 84L258 151|Right neck edge
M200 202V387|Center of chest
M200 116a105 134 0 1 1 0 268a105 134 0 1 1 0 -268|Rib cage oval
M54 202Q200 102 346 202|Arc across shoulders
M200 147V390|Center of chest
M117 113L142 337L322 224|Shoulder through elbow to wrist
M200 97V457|Face center
M85 263H315|Eye level
M107 350H293|Nose level
M75 264L108 375L209 447L262 437L314 347L325 264|Jaw and chin
M200 179a110 110 0 1 1 0 220a110 110 0 1 1 0 -220|Eyeball
M103 277Q144 251 179 275|Left eye guide
M221 275Q256 251 297 277|Right eye guide
M199 289L188 340L211 341|Nose
M214 129a95 29 0 1 1 0 58a95 29 0 1 1 0 -58|Cup rim
M119 158L134 441Q219 481 294 441L309 158|Cup sides and bottom
M32 389H375|Floor under foot
M32 403H376|Sole level
M200 125a89 129 0 1 1 0 258a89 129 0 1 1 0 -258|Rib cage under shirt
M154 110Q199 175 246 110L309 140L365 245L302 275L278 220L296 462Q206 492 104 462L122 220L98 275L35 245L91 140Z|Shirt outline
M86 149L265 292L153 492|Hip through knee to ankle
M200 43a30 38 0 1 1 0 76a30 38 0 1 1 0 -76|Head oval
M201 307L174 517|Left leg
M221 307L263 517|Right leg
M105 80L121 171L187 225L268 207L302 124|Jaw around chin
M42 444L133 385L121 171|Left shoulder to jaw
M277 185L267 371L363 430|Right jaw to shoulder
M150 77L139 123L63 160L97 310L121 427L95 521|Left neck to hip
M250 77L261 123L337 160L303 310L279 427L305 521|Right neck to hip
M200 105V450|Spine
M200 10a44 53 0 1 1 0 106a44 53 0 1 1 0 -106|Back of head
M63 160Q32 208 48 320L59 441L84 441L89 319L93 290|Left arm hanging
M337 160Q368 208 352 320L341 441L316 441L311 319L307 290|Right arm hanging
M63 160Q19 174 48 225L80 237|Left arm reaching forward
M337 160Q381 174 352 225L320 237|Right arm reaching forward
M200 15a62 70 0 1 1 0 140a62 70 0 1 1 0 -140|Back of head
M200 83a127 167 0 1 1 0 334a127 167 0 1 1 0 -334|Rib cage oval
M200 111V424|Center line of chest
M130 85Q125 175 136 284Q193 361 281 426|Left edge of bent arm
M190 85Q195 168 179 253Q246 314 305 404|Right edge of bent arm
M130 85Q125 175 136 284|Left upper arm edge
M190 85Q195 168 179 253|Right upper arm edge
M165 91L143 300|Upper arm axis
M128 84L135 295L166 296|Elbow bend
M185 86L180 241|Inside of upper arm
M115 86L273 95L301 212L247 501L148 501L97 202Z|Hip to knee outline
M44 135H356|Hip level
M107 469H293|Knee level
M65 151L335 151|Top of pelvis
M73 234L139 510|Left thigh axis
M327 234L261 510|Right thigh axis
M109 331a30 34 0 1 1 0 68a30 34 0 1 1 0 -68|Left kneecap
M291 331a30 34 0 1 1 0 68a30 34 0 1 1 0 -68|Right kneecap
M120 93L143 235Q86 319 164 519|Left leg contour
M272 93L248 235Q305 319 227 519|Right leg contour
M192 172a43 39 0 1 1 0 78a43 39 0 1 1 0 -78|Kneecap
M103 521H298|Floor under heel
M144 398L212 511|Hip to thigh
M84 235L142 357|Side of waist
M200 59a28 35 0 1 1 0 70a28 35 0 1 1 0 -70|Head oval
M123 146L107 316|Left arm
M277 146L293 316|Right arm
M61 525H339|Floor
M24 522H376|Ground under feet
M59 524H341|Ground under feet
M186 88a116 117 0 1 1 0 234a116 117 0 1 1 0 -234|Skull in profile
M117 206a22 37 0 1 1 0 74a22 37 0 1 1 0 -74|Ear
M284 216L331 299L290 313L303 346|Nose and lips in profile
M200 158a128 128 0 1 1 0 256a128 128 0 1 1 0 -256|Eyeball
M57 291Q201 149 343 291Q201 406 57 291|Upper and lower eyelids
M42 297Q123 225 174 293Q116 339 42 297|Left eyelids
M226 293Q277 225 358 297Q284 339 226 293|Right eyelids
M184 120L274 312L207 356|Bridge and tip of nose
M61 458Q145 276 342 339|Shoulder curve
M81 181L294 174L262 432H141Z|Back of hand
M40 441H367|Ground under shoe
M30 525H370|Floor
M14 527H386|Floor
M262 64a27 36 0 1 1 0 72a27 36 0 1 1 0 -72|Head
M188 286l65 -153|Spine
M188 286L118 397L45 319L31 353|Far leg
M242 152L297 208L347 141|Far arm
M267 94a27 36 0 1 1 0 72a27 36 0 1 1 0 -72|Head
M193 316l65 -153|Spine
M193 316L179 433L61 396L52 430|Far leg
M247 182L277 246L338 200|Far arm
M260 70a27 36 0 1 1 0 72a27 36 0 1 1 0 -72|Head
M186 292l65 -153|Spine
M186 292L303 307L249 415L292 432|Far leg
M240 158L119 218L167 278|Far arm
M255 46a27 36 0 1 1 0 72a27 36 0 1 1 0 -72|Head
M181 268l65 -153|Spine
M181 268L292 314L307 438L351 454|Far leg
M235 134L123 186L160 245|Far arm
M32 525H368|Floor
M45 519H355|Ground
M193 320a12 12 0 1 1 0 24a12 12 0 1 1 0 -24|Elbow pivot
M32 300H365|Motion path
M200 59a40 50 0 1 1 0 100a40 50 0 1 1 0 -100|Head
M200 159V430|Body axis
M87 141L114 360Q200 390 286 360L313 141|Sleeve edges and cuff
M75 179H325V422H75Z|Shading boundary
M199 144a137 137 0 1 1 0 274a137 137 0 1 1 0 -274|Sphere outline
M147 153a95 106 0 1 1 0 212a95 106 0 1 1 0 -212|Ball
M35 366H367|Surface beneath ball
M44 378H359|Ground under shoe
M200 68a75 94 0 1 1 0 188a75 94 0 1 1 0 -188|Head silhouette
M85 120L112 445Q200 469 288 445L315 120Z|Reflective surface outline
M140 110L99 447H283L248 110Z|Fabric outline
M200 46a87 83 0 1 1 0 166a87 83 0 1 1 0 -166|Oversized head
M200 79a86 106 0 1 1 0 212a86 106 0 1 1 0 -212|Head
M53 107H353V437H53Z|Panel border
M31 217H369|Horizon at eye level
M101 159H299L268 415H132Z|Torso under strap
M68 34H335|Crown height
M68 554H335|Ground under feet
M195 57a35 44 0 1 1 0 88a35 44 0 1 1 0 -88|Head
M274 424H378|Foot support
M355 55V240|Wall on right
M197 57a36 45 0 1 1 0 90a36 45 0 1 1 0 -90|Back of head
M18 429H138|Foot support
M41 53V235|Wall on left
M38 391H247|Chair seat
M68 391V553|Chair leg
M200 36a79 97 0 1 1 0 194a79 97 0 1 1 0 -194|Head oval
M144 166Q99 30 242 43Q316 58 303 125L334 174L288 182L275 212L168 182|Head facing the page’s right edge
M200 143a121 158 0 1 1 0 316a121 158 0 1 1 0 -316|Rib cage from behind
M200 82a135 169 0 1 1 0 338a135 169 0 1 1 0 -338|Rib cage oval
M330 246L374 222L386 249L340 276|Hand at wrist
M345 401L383 439L362 461L325 427|Turned hand at wrist
M43 418H367|Seat surface
M59 552H341|Floor under child
M39 552H368|Ground
M200 73a129 142 0 1 1 0 284a129 142 0 1 1 0 -284|Round part of skull
M187 480V389Q200 354 213 389V480|Near focus target
M200 62a131 159 0 1 1 0 318a131 159 0 1 1 0 -318|Skull oval
M74 259L105 371L200 450L295 371L326 259|Jaw to chin
M112 333Q21 63 199 59Q311 45 294 226L332 302L306 311L294 411L178 359L156 293|Face and skull in profile
M151 220a22 38 0 1 1 0 76a22 38 0 1 1 0 -76|Ear
M190 168a123 151 0 1 1 0 302a123 151 0 1 1 0 -302|Skull under hair
M324 158a29 29 0 1 1 0 58a29 29 0 1 1 0 -58|Object between fingers
M166 60V155|Handle upper left
M215 60V155|Handle upper right
M166 404V535|Handle lower left
M215 404V535|Handle lower right
M42 436H371|Ground at contact
M20 533H380|Floor
M357 60V533|Wall
M251 224L381 191|Rope
M200 140a141 141 0 1 1 0 282a141 141 0 1 1 0 -282|Ball outline
M147 169a104 112 0 1 1 0 224a104 112 0 1 1 0 -224|Ball touching ground
M147 110a104 112 0 1 1 0 224a104 112 0 1 1 0 -224|Ball above ground
M61 181L194 103L316 171|Jacket shoulders
M99 321L86 471H307L299 265|Jacket sides and hem
M201 56V532|Panel divider
M200 39a35 46 0 1 1 0 92a35 46 0 1 1 0 -92|Head oval
M175 124L175 150|Left neck edge
M225 124L225 150|Right neck edge
M200 150L200 418|Torso center
M161 389L164 532|Left thigh
M239 389L236 532|Right thigh
M200 150L200 476|Torso center
M200 446L126 552|Left thigh
M200 446L274 552|Right thigh
M99 105Q104 222 200 254Q296 222 301 105|Jaw and chin
M200 254L200 430|Front of throat
M55 425L200 465L345 425|Collarbones
M200 80L200 465|Midline of chest
M62 177L200 216L338 177|Collarbones
M82 225Q82 407 145 503|Left rib cage edge
M318 225Q318 407 255 503|Right rib cage edge
M163 85L124 158Q83 253 130 388L106 502|Back and waist
M163 85L222 97|Base of neck
M147 153Q267 119 264 260Q261 366 147 383|Rib cage in profile
M200 89L200 359|Spine
M104 112Q156 133 200 128Q244 133 296 112|Waistline
M200 342L166 530|Left thigh
M200 342L234 530|Right thigh
M187 129a20 22 0 1 1 0 44a20 22 0 1 1 0 -44|Shoulder joint
M187 151L190 347L335 451|Upper arm to wrist
M190 332a15 15 0 1 1 0 30a15 15 0 1 1 0 -30|Elbow joint
M200 96L200 504|Body center
M148 425a26 30 0 1 1 0 60a26 30 0 1 1 0 -60|Left knee
M252 425a26 30 0 1 1 0 60a26 30 0 1 1 0 -60|Right knee
M88 265C52 20 348 20 312 265|Top of skull
M200 90L200 447|Face center
M89 265L311 265|Eye level
M178 350L222 350|Nose base
M164 393Q200 400 236 393|Mouth seam
M276 115C176 35 45 130 100 292L132 362|Back of skull
M132 362L165 426L277 457Q317 457 311 415|Jaw and chin
M311 415L315 388L302 373|Lips
M206 242L278 249L245 264Z|Eye in profile
M152 238a23 43 0 1 1 0 86a23 43 0 1 1 0 -86|Ear
M88 265L115 367L176 446L224 446L285 367L312 265|Jaw and chin
M98 235L160 229|Left brow
M240 229L302 235|Right brow
M175 315Q200 331 225 315|Nose base
M158 379Q200 366 242 379|Upper lip
M140 80L147 149L225 156L222 80|Neck and shoulder
M147 149Q91 251 123 362L106 478|Back to hip
M106 478L252 478|Belt level
`.trim().split(/\r?\n/).map(line=>{
 const [path,name]=line.split('|')
 return [path,name]
}))
function teachingContext(i,s){
 const context=[]
 const add=(name,d)=>context.push([name,d])
 const include=(lesson,indices=course[lesson].steps[0].paths.keys())=>{
  const source=course[lesson].steps[0]
  for(const k of indices)if(source.paths[k])add(source.strokeNames[k],source.paths[k])
 }
 const front=s.viewpoint==='Front view'
 const label=s.view||s.label
 const variant=applications[i].findIndex(example=>example.label===s.label)
 const body=s.base.join(' ')
 const paired=(name,left,right)=>{add('Left '+name,left);add('Right '+name,right)}
 if(i===223){
  const turned=s.paths.join(' ').includes('M90 205')||s.base.join(' ').includes('M90 205')||/quarter/i.test(label)
  add('Face center',turned?'M200 73Q269 198 248 443':'M200 73V443')
  add('Eye level',turned?'M80 257L322 228':'M71 244H329')
 }
 // Draw through the foreground. Reuse the complete muscle from Chest & back,
 // mirroring it about the breastbone and fitting it to the current shoulders.
 function chestMuscles(center,top,bottom,width,leftLift=false,rightLift=false){
  const resting=course[17].steps[0].paths[0]
  const lifted=applications[17][0].paths[0]
  for(const side of [-1,1]){
   const raised=side<0?leftLift:rightLift
   const source=raised?lifted:resting
   const inner=raised?200:197,outer=raised?75:73
   const start=raised?178:177,end=raised?275:268
   const span=width+side*(200-center)
   const outline=source.replace(/(\d+) (\d+)/g,(_,x,y)=>{
    const across=(inner-x)/(inner-outer)
    const px=center+side*(4+across*(span-4))
    const py=raised&&y<start?top+(y-start)*(top-70)/(start-92):top+(y-start)*(bottom-top)/(end-start)
    return Math.round(px)+' '+Math.round(py)
   })
   add((side<0?'Left':'Right')+' chest muscle · breastbone to upper arm',outline)
  }
 }
 if(i===216||i>=48&&i<=51){
  const raised=label==='One arm raised'||i===51&&s.original===0
  const liftLeft=label==='Reaching right arm'
  const x=label==='Turn right'?158:label==='Turn left'?242:200
  const y=s.viewpoint==='From above'?143:s.viewpoint==='From below'?109:128
  const l=liftLeft?69:126,r=raised?70:126
  paired('neck to shoulder','M'+(x-32)+' 28L'+(x-37)+' 76L55 '+l,'M'+(x+32)+' 28L'+(x+37)+' 76L345 '+r)
  add('Left collarbone','M'+x+' '+y+'Q'+(x-58)+' '+(l-25)+' 55 '+l)
  add('Right collarbone','M'+x+' '+y+'Q'+(x+58)+' '+(r-25)+' 345 '+r)
  add('Breastbone between the ribs','M'+x+' '+y+'L'+x+' 281')
  add('Bottom arch of the ribs','M99 352Q'+(x-25)+' 331 '+x+' 281Q'+(x+25)+' 331 301 352')
  paired('side of waist','M99 352Q145 423 103 510','M301 352Q255 423 297 510')
  chestMuscles(x,y+13,254,145,liftLeft,raised)
  if(i===51&&s.original===undefined){
   const [rest,lift]=course[216].views
   const mirror=d=>d.replace(/(\d+) (\d+)/g,(_,x,y)=>(400-x)+' '+y)
   paired('breast attachment under fabric',liftLeft?mirror(lift.paths[1]):rest.paths[0],rest.paths[1])
   paired('lower fold under fabric',liftLeft?mirror(lift.paths[4]):rest.paths[2],rest.paths[3])
  }
  if(i===216){
   add('Center of belly','M200 281V488')
   paired('belly muscle','M163 329Q152 418 177 490','M237 329Q248 418 223 490')
   if(!raised)paired('hanging upper arm','M55 126Q21 161 39 327','M345 126Q379 161 361 327')
   else add('Left arm hanging','M55 126Q21 161 39 327')
  }
 }else if(body.includes('M150 77L139 123')){
  if(front&&i!==39){
   paired('collarbone','M200 156Q126 132 63 160','M200 156Q274 132 337 160')
   add('Rib cage oval',oval(200,254,110,124))
   if(s.original!==undefined||[44,45,46,68,69,71].includes(i))chestMuscles(200,167,262,137)
   if(i===45&&variant>=0){
    const bottom=variant===0?240:308
    add('Breastbone','M200 156V'+bottom)
    add('Rib arch',variant===0?'M97 314Q168 286 200 240Q232 286 303 314':'M108 357Q175 344 200 308Q225 344 292 357')
   }
   if([68,69,71].includes(i))include(44)
  }else if(s.viewpoint==='Back view'||s.viewpoint==='Rear three-quarter view'){
   add('Spine','M200 105V450')
   add('Rib cage behind the shoulder blades',oval(200,259,109,138))
   if([52,53,54,55,70].includes(i)){
    if(i===52&&variant>=0){
     const raised=variant===1
     paired('shoulder blade ridge',raised?'M40 93L143 169':'M46 151L136 205',raised?'M327 215L246 238':'M354 151L264 205')
     paired('blade to lower tip',raised?'M143 169L87 244L58 126':'M136 205L123 292L69 192',raised?'M246 238L259 320L311 245':'M264 205L277 292L331 192')
     add('Upper back muscle',raised?'M192 102L65 111L209 348L314 219L208 102':'M192 102L61 152L200 347L339 152L208 102')
    }else{
     include(40);include(41);include(42)
    }
    if(i>=53)include(52)
    if(i>=54||i===53&&variant>=0)include(53)
    if(i===54&&variant===1){
     paired('hip crest · right hip raised','M102 478Q138 419 185 442','M215 432Q257 378 293 423')
    }else if(i===55&&variant===0){
     paired('hip crest · turned pelvis','M102 468Q111 431 133 446','M207 453Q253 412 296 468')
    }else if(i===55&&variant===1){
     paired('hip crest · tilted pelvis','M101 439Q133 399 169 429','M245 462Q274 431 299 490')
    }else if(i===54&&variant===0||i===55||i===70)include(54)
   }
  }else if(i===47){
   const x=variant===0?157:243
   add('Rib cage in the turn',oval(200,254,110,124))
   add('Breastbone','M'+x+' 156L'+x+' 276')
   add('Rib arch','M101 344Q'+x+' 303 '+x+' 276Q'+x+' 303 299 344')
   chestMuscles(x,167,262,137)
   for(const lesson of [45,46]){
    course[lesson].steps[0].paths.forEach((d,k)=>add(course[lesson].steps[0].strokeNames[k],
     d.replace('V498','L200 498').replace(/(\d+) (\d+)/g,(_,u,v)=>(Number(u)+Math.round((x-200)*(500-v)/224))+' '+v)))
   }
  }
 }else if(i===215){
  const turn=label==='Turning left'
  chestMuscles(turn?238:200,117,218,147)
  add('Rib cage oval',oval(200,220,124,148))
  paired('collarbone','M'+(turn?238:200)+' 105Q142 66 53 103','M'+(turn?238:200)+' 105Q295 82 347 103')
 }else if(i===214){
  add('Back of head',oval(200,66,48,54))
 }else if(i===217){
  const leaning=label==='Leaning'
  add('Back of rib cage',oval(leaning?229:200,222,118,145))
  if(leaning){
   paired('side of neck','M226 32L220 79','M282 55L268 120')
   paired('shoulder ridge','M105 85L192 159','M356 189L268 193')
   paired('side of waist','M94 197Q85 336 71 438','M314 263Q278 321 310 370')
   paired('edge of spine groove','M248 165Q252 288 183 362','M275 171Q282 288 214 348')
   paired('back dimple',oval(166,370,4,4),oval(231,340,4,4))
   paired('outer hip','M71 438Q67 495 111 552','M310 370Q346 425 337 496')
   paired('shoulder blade','M108 98L192 159L158 235Z','M345 196L268 193L269 269Z')
   add('Upper back muscle','M240 70L116 102L222 306L345 189L259 77')
  }else{
   paired('side of neck','M168 39L168 96','M232 39L232 96')
   paired('shoulder ridge','M64 142L160 186','M336 142L240 186')
   paired('side of waist','M84 230Q124 332 77 406','M316 230Q276 332 323 406')
   paired('edge of spine groove','M187 155Q190 310 184 363','M213 155Q210 310 216 363')
   paired('back dimple',oval(167,366,4,4),oval(233,366,4,4))
   paired('outer hip','M77 406Q60 466 82 542','M323 406Q340 466 318 542')
   paired('shoulder blade','M74 153L160 186L148 265Z','M326 153L240 186L252 265Z')
   add('Upper back muscle','M192 81L74 153L200 300L326 153L208 81')
  }
 }else if(i===257){
  add('Rib cage under chest muscles',oval(200,294,116,166))
  add('Breastbone','M200 216V337')
  if(label==='Female · softer chest'){
   const muscle=course[i].views[0]
   muscle.paths.forEach((d,k)=>add(muscle.strokeNames[k],d))
  }
 }else if(i===258&&label==='Female · fuller curve'){
  const muscle=course[i].views[0]
  add('Chest muscle beneath breast',muscle.paths[0])
  add('Lower edge of chest muscle',muscle.paths[1])
 }else if(i===267&&label==='Female · loose fit'){
  add('Chest muscle under breast and shirt',course[i].views[0].paths[0])
 }
 // A variant can replace the chapter's scaffold. Restore the earlier strokes
 // that still fit, and redraw the landmarks that move with the new pose.
 if(variant>=0&&i<projectStart){
  const second=variant===1
  switch(i){
   case 39:{
    const x=second?248:200
    paired('neck muscle to throat','M150 81Q155 147 '+x+' 209','M250 81Q252 150 '+x+' 209')
    add('Throat below chin','M'+(x-19)+' 124q19 16 38 0')
    paired('collarbone','M'+x+' 209Q137 156 63 160','M'+x+' 209Q302 156 337 160')
    break
   }
   case 41:
    paired('shoulder blade ridge',second?'M63 160L129 229':'M63 160L157 255',second?'M337 160L271 229':'M337 160L243 255')
    break
   case 42:{
    const y=second?125:195
    add('Spine','M200 154V451')
    add('Rib cage from behind',oval(200,300,118,146))
    paired('shoulder blade ridge','M64 '+y+'L154 '+(y+38),'M336 '+y+'L246 '+(y+38))
    paired('shoulder blade to lower tip','M154 '+(y+38)+'l-8 94 -55 -90','M246 '+(y+38)+'l8 94 55 -90')
    break
   }
   case 43:
    include(40,[0]);include(41,[0]);include(42)
    break
   case 51:
    add('Center of chest','M200 111V424')
    paired('surface guide beneath shirt',second?'M84 184Q135 246 183 222':'M91 249Q137 284 186 251','M214 251Q263 284 309 249')
    break
   case 57:
    add('Biceps above the elbow',second?'M160 100Q207 166 171 260Q137 211 160 100Z':'M165 91Q189 195 156 291Q143 163 165 91Z')
    add('Elbow joint',oval(143,300,19,18))
    break
   case 58:
    include(56);include(57)
    add('Elbow joint',oval(156,277,20,19))
    break
   case 63:
    paired('thigh axis to knee','M81 105L109 365','M319 105L291 365')
    paired('diagonal thigh muscle','M35 122Q71 221 162 318',second?'M291 122Q244 217 266 318':'M365 122Q329 221 238 318')
    break
   case 77:
    include(76)
    if(second)include(77)
    break
   case 78:include(76);include(77);break
   case 79:
    add('Brow ridge in profile','M226 204Q264 193 284 216')
    add('Eye socket in profile',oval(251,238,29,23))
    add('Cheekbone below socket','M195 258Q242 282 282 260')
    break
   case 90:
   case 91:
    add('Eyeball',oval(200,286,128,128))
    add('Lower eyelid thickness',i===90?'M74 318Q200 412 326 318':'M99 319Q200 388 301 316')
    if(i===91)include(90)
    break
   case 98:
    add('Rounded tip of nose',second?'M234 305Q291 286 274 312Q262 350 207 356':'M162 303Q210 264 262 311Q255 355 207 356Q164 336 162 303')
    break
   case 101:
    add('Seam between lips',second?'M67 302Q124 293 152 313Q216 290 336 307':'M64 307Q184 290 248 313Q276 293 333 302')
    break
   case 103:
    add('Top lip outline',second?'M64 265Q141 193 200 223Q259 193 336 265':'M77 300Q141 235 200 259Q259 235 323 300')
    add('Lower lip outline',second?'M64 265Q199 565 336 265':'M77 300Q200 429 323 300')
    break
   case 118:include(116);include(117);break
   case 119:include(116);include(117);include(118);break
   case 139:{
    const x=second?262:192
    add('Extended finger','M'+(x-20)+' 178v-103q20 -34 40 0v103')
    add('Fingernail',oval(x,87,12,18))
    add('Upper knuckle crease','M'+(x-15)+' 119h30')
    add('Lower knuckle crease','M'+(x-16)+' 155h32')
    break
   }
   case 170:include(168);include(169);break
   case 171:include(168);include(169);include(170);break
  }
 }
 if(i===82){
  const roll=rolls[variant+1]
  add('Skull oval',head)
  add(variant<0?'Lip seam':'Jaw and chin',variant<0?roll.mouth:roll.jaw)
  for(const [name,d] of roll.features)add(name,d)
  return context
 }
 if(i>=76&&i<=79&&front){
  add('Skull oval',head)
  add('Jaw and chin',jaw)
  add('Center of face','M200 98V451')
  add('Eye level','M84 269H316')
 }
 if(body.includes('M200 97a128')&&front&&i>=76){
  add('Center of face','M200 98V451')
  add('Eye level','M84 269H316')
  if(i>=116&&![125,126,127].includes(i)){
   paired('eye opening','M105 268Q143 238 177 268Q143 292 105 268','M223 268Q257 238 295 268Q257 292 223 268')
   if(i!==185)add('Nose base','M177 324Q200 340 223 324')
   if(i!==186)add('Mouth seam','M157 383Q199 391 243 383')
  }
 }
 if([230,231,232,248,250].includes(i)&&front&&label!=='Tiny hero'){
  add('Center of face','M200 84V426')
  add('Eye level','M85 253H315')
 }
 if(i===237&&label==='Palm up'){
  add('Knuckle arc','M71 171Q201 98 324 164')
  paired('outside of palm','M71 171L76 269','M324 164L323 278')
 }
 if(i===13&&s.original!==undefined){
  add('Head above the chest',oval(190,67,32,42))
  add('Spine connecting head to hips','M190 109Q165 202 193 339')
  add('Shoulder tilt','M78 154L298 183')
 }
 if(i===16||i===17){
  if(i===16)add('Rib cage oval',oval(200,304,106,131))
  if(i===17)paired('collarbone','M200 167Q131 140 54 202','M200 167Q269 140 346 202')
 }
 if([28,29,31].includes(i)){
  chestMuscles(200,162,251,102)
  add('Chest center under fabric','M200 140V342')
  add('Shoulders beneath shirt','M97 154Q200 131 303 154')
  if(i!==28)add('Rib cage under shirt',oval(200,254,89,129))
 }
 if(i>=36&&i<=38&&body.includes('M105 80L121')){
  add('Head above jaw','M105 80Q177 7 268 67L302 124')
  add('Center of throat','M187 225Q197 324 215 412')
 }
 if(i>=56&&i<=59&&body.includes('M130 85Q125 175 136 284')){
  add('Shoulder joint',oval(160,82,28,26))
  add('Elbow joint',oval(157,269,18,17))
  add('Upper arm bone','M160 82L157 269')
 }
 // Keep the socket inside the pelvis. The lateral bump is on the
 // femur, not the socket. All three variations use the same landmarks.
 if(i>=60&&i<=63){
  if(variant<0){
   paired('waist above the pelvis','M19 21L22 92','M217 21L242 98')
   add('Pelvis · upper rim (iliac crest)','M17 105Q63 71 124 101Q205 60 265 112')
   add('Pelvis · lower edge','M17 105L42 170L124 214L190 165L232 145L265 112')
   add('Center of pelvis','M124 101L124 214')
   add('Hip socket · ball of the thigh bone',oval(190,144,17,17))
   add('Outside hip bump · greater trochanter',oval(264,182,10,10))
   add('Kneecap',oval(203,459,27,27))
   add('Shin below knee','M203 486L198 565')
  }else if(i===60){
   const narrow=variant===1
   add('Pelvis · upper rim',narrow?'M103 91Q148 69 200 110Q252 69 297 91':'M36 91Q109 57 200 110Q291 57 364 91')
   add('Pelvis · lower edge',narrow?'M103 91L139 151L200 206L261 151L297 91':'M36 91L85 151L200 206L315 151L364 91')
   add('Center of pelvis','M200 110V206')
   paired('waist',narrow?'M143 24L121 86':'M98 24L77 78',narrow?'M257 24L279 86':'M302 24L323 78')
   paired('outside hip bump',oval(narrow?105:45,199,10,10),oval(narrow?295:355,199,10,10))
  }else if(i===61){
   paired('waist',variant?'M146 34Q142 83 88 135':'M86 34Q95 83 88 135',variant?'M314 34Q305 83 312 135':'M254 34Q258 83 312 135')
   paired('pelvis rim · iliac crest','M64 146Q108 113 172 142L200 157','M336 146Q292 113 228 142L200 157')
   add('Pelvis · lower edge','M64 146L123 201L200 251L277 201L336 146')
   add('Center of pelvis','M200 157V251')
   paired('hip socket',oval(123,201,17,17),oval(277,201,17,17))
   paired('neck of thigh bone','M123 201L73 234','M277 201L327 234')
   paired('outside hip bump',oval(73,234,10,10),oval(327,234,10,10))
   paired('kneecap',oval(139,510,28,27),oval(261,510,28,27))
   paired('outer thigh','M64 146Q27 277 112 510','M336 146Q373 277 288 510')
   paired('inner thigh','M200 251Q171 323 166 510','M200 251Q229 323 234 510')
  }else if(i===62){
   const open=variant===1
   add('Pelvis · upper rim','M62 101Q118 74 185 103Q245 62 304 113')
   add('Pelvis · lower edge','M62 101L126 147L185 201L252 152L304 113')
   add('Center of pelvis','M185 103V201')
   paired('waist','M112 24L94 91','M253 24L273 97')
   add('Right hip socket',oval(252,152,16,16))
   add('Right thigh bone',open?'M252 152L287 186L334 443':'M252 152L287 186L120 443')
   add('Right side hip muscle','M304 113Q264 82 224 91L287 186Z')
   add('Right kneecap',oval(open?334:120,443,31,27))
   add('Right shin',open?'M334 470L306 555':'M120 470L165 555')
   add('Left hip socket',oval(126,147,16,16))
   add('Left thigh bone','M126 147L86 184L187 460')
   add('Left kneecap',oval(187,460,30,26))
  }else{
   add('Pelvis · upper rim','M35 68Q104 32 200 79Q296 32 365 68')
   add('Pelvis · lower edge','M35 68L81 105L200 158L319 105L365 68')
   add('Center of pelvis','M200 79V158')
   paired('waist','M99 18L76 56','M301 18L324 56')
   paired('side hip muscle','M35 68L108 52L46 144Z','M365 68L292 52L354 144Z')
   paired('outer thigh','M46 144Q30 227 79 365','M354 144Q370 227 321 365')
   paired('inner thigh','M200 158L161 371','M200 158L239 371')
   paired('shin','M109 399L106 539',variant?'M291 399L353 512':'M291 399L294 539')
  }
 }
 if(i>=64&&i<=67){
  const rear=i>=66
  const pair=variant>=0&&i===66
  const y=pair?153:i===67&&variant>=0?132:208
  for(const x of pair?[112,288]:[i===64&&variant===0?198:194]){
   const name=pair?(x<200?'Left ':'Right '):''
   const w=pair?43:61
   add(name+'thigh above knee','M'+(x-w-25)+' 25L'+(x-w)+' '+y)
   add(name+'opposite thigh edge','M'+(x+w+25)+' 25L'+(x+w)+' '+y)
   add(name+'lower thigh bone','M'+x+' 29V'+(y-15))
   add(name+'knee joint',oval(x,y,w,31))
   if(!rear)add(name+'ankle',oval(i===65&&variant===1?287:x,510,32,16))
   if(i===66&&pair)add(name+'calf attachment','M'+(x-44)+' '+(variant?194:210)+'L'+(x-38)+' 153L'+(x+37)+' 153L'+(x+45)+' '+(variant?194:210))
  }
  if(variant<0&&rear)add('Heel below tendon','M179 511Q192 548 206 511')
  if(i===64&&variant>=0)add('Shin below kneecap',variant?'M196 309L188 494':'M193 291L168 452')
  if(i===65&&variant>=0)add('Patellar tendon below kneecap','M174 239L182 271L205 270L210 244')
  if(i===67&&variant>=0)add('Heel bone',oval(variant?206:197,variant?444:497,29,17))
 }
 if(i===219){
  const open=label==='Stepping out'
  paired('waist',open?'M175 26L144 111':'M128 31L97 113',open?'M294 132L302 44':'M245 96L237 27')
  add('Pelvis · opposite hip',open?'M294 132Q342 101 386 147L329 184L279 231L180 157':'M245 96Q303 55 367 92L314 146L252 218L136 149')
  add('Center of pelvis',open?'M294 132L279 231':'M245 96L252 218')
  add('Hip socket',oval(open?180:136,open?157:149,16,16))
  add('Opposite hip socket',oval(open?329:314,open?184:146,16,16))
  add('Opposite thigh bone',open?'M329 184L364 207L317 452':'M314 146L352 187L309 445')
  add('Kneecap',oval(open?89:224,open?439:445,29,27))
  add('Shin',open?'M89 466L141 567':'M224 472L213 570')
 }
 if(i===220){
  const up=label==='Heel raised'
  add('Thigh above kneecap',up?'M72 31L239 103':'M126 20L177 105')
  add('Other edge of thigh',up?'M190 16L298 134':'M272 29L247 122')
  add('Knee joint',oval(up?239:204,up?151:155,46,38))
  add('Ankle joint',oval(up?147:195,up?443:476,36,19))
 }
 if(i===65&&s.original===0)include(64,[0])
 if(i===67&&s.original===0)include(66,[0,1])
 if([92,93,94,95,227].includes(i)){
  add('Bridge between eyes','M178 232Q200 244 222 232')
  paired('brow ridge','M37 222Q104 174 178 215','M222 215Q296 174 363 222')
  if(i===95||i===94){
   paired('iris','M85 268Q73 319 113 317Q150 315 141 264','M261 265Q249 317 290 316Q330 312 316 265')
   paired('pupil',oval(113,289,12,13),oval(289,289,12,13))
  }
 }
 if(i===226)add('Eyeball behind the lids',oval(200,283,133,133))
 if(i===114||i===115)add('Mouth under the nose','M135 379Q200 400 265 379')
 if(i>=132&&i<=135&&body.includes('M120 380L88 220')){
  add('Finger group above the knuckles','M88 220L55 99L97 83L144 47L210 54L250 82L258 192')
  add('Thumb beyond the palm','M282 326L344 236L308 225L268 254')
 }
 if(i===146){
  paired('edge of lower leg','M89 106L72 308','M177 106L181 281')
  add('Ankle joint',oval(125,280,32,27))
 }
 if(i>=148&&i<=158&&s.frame===undefined){
  const axis=s.paths[i===156?1:0]
  const points=axis?.match(/^M(\d+) (\d+)L(\d+) (\d+)/)
  if(points){
   const [,x,y,hx,hy]=points.map(Number)
   add('Head above the neck',oval(x+6,y-36,27,36))
   add('Hip joint',oval(hx,hy,16,13))
   const angle=Math.atan2(y-hy,x-hx)*180/Math.PI+90
   const centerX=x*.57+hx*.43,centerY=y*.57+hy*.43
   const height=Math.hypot(x-hx,y-hy)*.35
   const edgeX=Math.cos(angle*Math.PI/180)*42
   const edgeY=Math.sin(angle*Math.PI/180)*42
   add('Rib cage following the lean','M'+(centerX-edgeX)+' '+(centerY-edgeY)+'a42 '+height+' '+angle+' 1 1 '+(2*edgeX)+' '+(2*edgeY)+'a42 '+height+' '+angle+' 1 1 '+(-2*edgeX)+' '+(-2*edgeY))
  }
 }
 // Fit the construction to the actual build in each comparison.
 const mirror=(name,d)=>context.push(...pair(name,d))
 if(variant>=0&&i<projectStart){
  const second=variant===1
  switch(i){
   case 10:
    add('Spine','M210 127Q172 233 197 299')
    add('Rib cage',oval(198,208,58,72))
    break
   case 12:
    for(let k=1;k<=(second?8:5);k++)add('Head unit '+k,'M57 '+(30+k*(second?62:98))+'h32')
    add('Crown tick','M57 30H75')
    add('Floor tick','M57 555H75')
    break
   case 13:
    add('Head above chest',oval(second?207:125,55,29,38))
    add('Spine',second?'M191 90Q124 214 163 360':'M125 93Q212 228 185 360')
    add('Shoulder tilt',second?'M167 137L241 151':'M48 161L252 117')
    break
   case 16:add('Jaw above neck','M132 37Q200 156 268 37');break
   case 18:
    add('Arm bones',second?'M100 110L152 390L267 135':'M98 113L144 313L332 453')
    add('Elbow joint',second?oval(152,390,30,27):oval(144,313,30,27))
    break
   case 22:add('Eye level','M75 263H325');break
   case 30:add('Leg beneath fabric',second?'M59 196L266 285L74 403':'M200 97L197 494');break
   case 33:
    add('Spine','M200 119L207 307')
    add('Rib cage',oval(200,183,second?44:31,63))
    add('Pelvis',oval(207,274,second?53:35,32))
    paired('arm',second?'M161 129L112 291':'M181 132L169 293',second?'M239 129L291 291':'M219 132L235 293')
    break
   case 131:
    if(second){
     add('Jaw in profile','M121 274L146 374L259 428L286 410')
     add('Eye level','M75 251H305')
     add('Ear',oval(121,265,20,33))
     add('Eye','M225 249L270 241L258 264Z')
     add('Brow ridge','M215 222L281 217')
     add('Nose in profile','M282 229L321 306L291 312')
     add('Side of neck','M130 363L113 486')
    }
    break
   case 151:add('Shoulder joint',second?oval(280,158,15,15):oval(209,160,15,15));break
   case 173:add('Shoe',second?'M97 234L181 243Q227 340 331 349L337 377L249 376L59 289Z':'M76 377L73 277L155 281Q205 331 328 342L337 377Z');break
   case 174:
    add('Wall corner','M18 76V512H384')
    add('Light direction','M66 64L132 123L113 120')
    break
   case 175:add('Center of chest','M200 256V460');break
   case 39:
    add('Jaw above neck',second?'M145 42Q241 139 270 55':'M142 44Q200 128 258 44')
    add('Rib cage',oval(200,264,108,132))
    break
   case 42:
    mirror('back outline',second?'M64 125Q122 369 98 485':'M64 195Q122 369 98 485')
    break
   case 43:
    add('Rotating shoulder joint',second?oval(304,119,20,20):oval(334,165,20,20))
    add('Resting shoulder joint',oval(63,160,20,20))
    break
   case 46:
    if(second){
     paired('collarbone','M63 160Q136 126 220 156','M337 160Q276 124 220 156')
     add('Rib cage in the turn',oval(200,254,110,124))
     chestMuscles(220,167,262,137)
    }
    break
   case 47:{
    const x=second?243:157
    paired('collarbone','M63 160Q117 130 '+x+' 156','M337 160Q287 130 '+x+' 156')
    break
   }
   case 48:add('Center line of chest',second?'M242 107Q296 265 233 423':'M158 107Q104 265 167 423');break
   case 57:
    add('Shoulder joint',oval(165,91,27,26))
    paired('forearm edge',second?'M125 318Q228 344 326 205':'M125 303Q112 349 136 488',second?'M162 290Q229 283 308 183':'M162 297Q180 352 159 488')
    break
   case 58:
    add('Shoulder joint',oval(156,86,27,26))
    add('Upper arm bone','M156 86L156 277')
    break
   case 60:
    paired('hip socket',oval(second?139:85,151,17,17),oval(second?261:315,151,17,17))
    paired('knee',oval(146,468,29,24),oval(254,468,29,24))
    break
   case 62:
    paired('thigh edge',second?'M225 173Q244 309 303 443':'M225 173Q166 263 89 443',second?'M304 113Q379 310 365 443':'M304 113Q259 338 151 443')
    break
   case 63:paired('hip socket',oval(81,105,19,18),oval(319,105,19,18));break
   case 64:
    paired('leg contour',second?'M106 74L129 235L144 492':'M72 92L89 239L122 460',second?'M289 74L271 235L250 492':'M320 92L303 239L264 460')
    break
   case 65:
    paired('shin contour',second?'M137 208Q111 322 257 515':'M137 208Q101 367 151 515',second?'M242 208Q337 368 317 515':'M242 208Q290 367 215 515')
    break
   case 66:
    mirror('back of knee','M68 153Q114 171 157 153')
    mirror('heel',second?'M82 313L97 436Q110 462 123 436L126 357':'M82 349L97 485Q110 511 123 485L126 393')
    break
   case 67:
    paired('calf muscle','M139 132Q65 250 169 348','M245 132Q331 223 218 348')
    add('Knee crease','M139 132Q190 148 245 132')
    break
   case 69:
    if(!second){
     add('Rib cage in profile',oval(199,216,96,101))
     add('Shoulder joint',oval(170,145,30,29))
     add('Shoulder blade','M112 142L173 157L129 228Z')
     add('Spine','M150 77Q86 194 135 289L121 427')
     add('Breastbone','M282 157Q303 200 295 252')
     add('Hip joint',oval(189,415,27,27))
     add('Pelvis','M119 369L268 391L235 462L106 448Z')
    }
    break
   case 71:
    add('Pelvis in profile','M103 351L246 381L219 446L114 413Z')
    add('Hip socket',oval(144,398,18,18))
    add('Rib cage in profile',oval(176,222,91,107))
    add('Spine','M129 75Q84 213 142 357')
    add('Shoulder joint',oval(153,141,27,28))
    add('Shoulder blade','M102 145L155 159L111 222Z')
    add('Front of belly','M247 289Q270 349 246 381')
    break
   case 79:
    add('Jaw hinge',oval(139,247,11,11))
    add('Eye level','M85 238H300')
    add('Ear fold','M106 241Q121 213 128 243L116 259')
    break
   case 90:case 91:add('Eye center line','M200 174V406');break
   case 103:
    mirror('groove below nose',second?'M178 146L166 217':'M178 178L166 251')
    add('Nose base',second?'M138 134Q200 158 262 134':'M138 167Q200 191 262 167')
    add('Shadow above chin',second?'M138 419Q195 449 262 419':'M138 382Q195 408 262 382')
    break
   case 112:
    mirror('eye','M103 265Q135 240 170 265Q135 286 103 265')
    add('Bottom of nose','M183 335Q200 343 217 335')
    add('Mouth seam','M155 384Q200 390 245 384')
    break
   case 125:case 126:
    add('Hair tie',oval(i===125?141:second?196:242,i===125?111:second?164:118,21,10))
    add('Hair gathered above tie',i===125?'M65 32L141 111L220 32':second?'M61 53L196 164L322 53':'M99 47L242 118L332 47')
    break
   case 139:
    for(const x of [112,152,203,261])add('Knuckle '+([112,152,203,261].indexOf(x)+1),oval(x,183,14,12))
    break
   case 185:
    add('Ear',oval(second?100:118,292,16,33))
    add('Near eye',second?'M151 265Q184 236 215 265':'M214 264L264 252L238 277Z')
    add('Brow ridge',second?'M143 234L210 228':'M210 230L275 225')
    add('Mouth seam',second?'M194 384Q240 393 269 377':'M246 364L291 361')
    add('Cheekbone',second?'M137 280L191 310':'M174 278L242 300')
    break
   case 187:
    add('Center of face','M200 46V212')
    add('Eye level','M114 139H286')
    mirror('eye', 'M141 140Q160 124 179 140Q160 158 141 140')
    paired('pupil',oval(160,140,5,8),oval(240,140,5,8))
    mirror('eyebrow','M139 116L177 112')
    add('Nose','M200 155L196 161L204 161')
    add('Mouth','M182 177Q200 185 218 177')
    break
  }
 }
 if(i===235&&label==='Back braid')add('Back of skull',oval(200,161,119,113))
 if(i===237&&label==='Cupped'){
  add('Knuckle arc','M121 204Q204 163 298 235')
  paired('outside of palm','M121 204Q61 289 148 416','M298 235Q317 300 252 415')
 }
 if(i===243&&label!=='Pull')add('Ground under feet','M27 533H382')
 if(i===243&&label!=='Push')add('Rib cage',label==='Carry'?oval(174,219,52,69):label==='Punch'?oval(187,225,57,71):oval(131,245,50,67))
 if(i===250&&label==='Tiny hero'){
  add('Center of face','M201 37V289')
  add('Eye level','M72 150H330')
  add('Nose level','M167 205H235')
  add('Chin level','M159 289H243')
 }
 if(i===251&&label==='Arm lifted'){
  add('Jacket shoulders','M89 295L196 216L328 287')
  add('Jacket sides and hem','M125 317L110 471H314L304 275')
 }
 if(i===259){
  const wide=label.startsWith('Female')
  const x=wide?180:183
  add('Back of head',oval(200,55,34,42))
  mirror('neck and shoulder', 'M180 89L180 108Q152 120 128 124Q105 131 107 184')
  add('Back of rib cage',oval(200,206,60,100))
  mirror('shoulder blade ridge','M128 124L175 156')
  mirror('shoulder blade tip','M175 156L170 216L137 138')
  add('Upper back muscle','M180 100L128 124L200 259L272 124L220 100')
  mirror('broad back muscle','M137 164Q140 271 174 337')
  mirror('edge of spine groove','M189 185Q192 305 182 353')
  mirror('waist',wide?'M137 164Q163 280 132 348':'M137 164Q164 280 144 344')
  paired('back dimple',oval(x,365,4,4),oval(400-x,365,4,4))
  add('Sacrum · triangle at base of spine',`M${x} 365L200 422L${400-x} 365Z`)
  const joint=wide?156:165
  paired('hip joint',oval(joint,421,13,13),oval(400-joint,421,13,13))
  mirror('thigh bone',`M${joint} 421L${joint+14} 552`)
  mirror('fold under buttock',wide?'M134 458Q169 477 200 454':'M149 458Q173 472 200 454')
  mirror('inner thigh','M200 454L195 552')
 }
 if(i===255){
  add('Rib cage',oval(200,242,56,75))
  mirror('collarbone','M139 182L200 194')
  add('Breastbone','M200 194L200 260')
  add('Pelvic bowl','M145 348Q200 363 255 348L246 393L200 414L154 393Z')
 }
 if(i===262){
  add('Rib cage',oval(200,255,80,93))
  mirror('collarbone','M104 189L200 202')
  add('Breastbone','M200 202L200 278')
  add('Pelvic bowl','M120 372Q200 394 280 372L250 434L200 454L150 434Z')
  if(i===262)mirror('shoulder','M175 150Q145 174 101 176Q72 183 72 222')
 }
 if(i===256){
  mirror('ear','M100 123Q66 96 87 169L112 178')
  add('Mouth','M155 190Q200 201 245 190')
  add('Bottom of nose','M177 145Q200 155 223 145')
  mirror('neck muscle','M113 176Q160 310 188 452')
  add('Top of breastbone','M179 460L190 506L210 506L221 460')
 }
 if(i===258||i===267){
  const shirt=i===267
  if(shirt)add('Rib cage in profile',oval(184,272,66,104))
  add('Spine',shirt?'M152 102Q159 166 132 236T144 365L122 459':'M164 95Q107 181 133 297T127 488')
  add('Shoulder joint',shirt?oval(169,199,29,31):oval(175,160,33,35))
  add('Shoulder blade',shirt?'M126 187L172 211L126 276Z':'M123 145L175 167L120 248Z')
  add('Pelvis in profile',shirt?'M113 408L224 432L246 487L133 516Z':'M126 420L229 445L242 501L122 532Z')
 }
 if(i===260){
  add('Collarbone','M45 116L170 132')
  add('Side of rib cage','M79 147Q164 214 103 361')
  add('Armpit fold','M67 172Q136 183 165 214')
  add('Wrist',oval(335,451,11,11))
  paired('forearm edge','M175 352Q202 396 328 460','M205 339Q245 357 342 442')
 }
 if(i===261){
  const x=label.startsWith('Female')?121:138
  add('Pelvic bowl',`M${x-22} 102Q200 140 ${422-x} 102L${400-x} 167L200 207L${x} 167Z`)
  paired('hip joint',oval(x,141,16,16),oval(400-x,141,16,16))
  mirror('inner thigh','M200 207Q202 302 174 455')
  mirror('shin direction','M148 485L140 556')
 }
 if([263,265,266].includes(i)){
  mirror('ear','M88 265Q58 242 75 308Q82 346 97 345')
  mirror('upper eyelid','M111 266Q139 244 167 266')
  mirror('lower eyelid','M111 266Q139 282 167 266')
  mirror('side of nose','M183 278L178 339')
  if(i===263)mirror('brow','M98 235L160 229')
 }
 if(i===264){
  add('Eye level','M96 247L302 247')
  add('Cheekbone','M175 282Q215 259 274 286')
  add('Nose level','M132 349L302 349')
  add('Ear fold','M139 263Q155 230 166 264L150 298')
  paired('neck edge','M132 362Q139 473 85 532','M236 448L246 532')
 }
 return context
}
function prepareLineKeys(){
 for(const [i,list] of sets.entries()){
  const examples=new Map()
  // Parts and the full redraw share one pose. Keep its background on
  // recall too, reserving all assessed strokes for the learner.
  const poses=new Map()
  const pose=s=>s.view??(s.original!==undefined||s.label===course[i].name?course[i].name:s.label)
  for(const [,,s] of list){
   if(s.label==='Compare both')continue
   const key=pose(s)
   if(!poses.has(key))poses.set(key,{targets:new Set(),lines:new Map()})
   const {targets,lines}=poses.get(key)
   for(const d of s.paths)targets.add(d.trim())
   if(s.teach&&!s.setup)for(const entry of teachingContext(i,s))lines.set(entry[1].trim(),entry)
  }
  for(const [, ,s] of list){
   const comparison=s.label==='Compare both'
   if(comparison){
    s.guides=[['Divider between examples',s.base[0]]]
    s.context=[]
    applications[i].forEach((example,j)=>{
     const source=examples.get(example.label)
     const scale=([name,d])=>[(j?'Bottom · ':'Top · ')+name,comparisonPath(d,j)]
     s.guides.push(...source.guides.map(scale))
     s.context.push(...source.context.map(scale))
    })
   }else{
    const paths=s.base.flatMap(parseLines)
    s.guides=paths.map(d=>[guideLibrary.get(d),d])
    if(s.frame!==undefined)s.guides.forEach((pair,k)=>pair[0]=['Ground','Head','Spine','Far leg','Far arm'][k])
    const known=new Set([...paths,...s.paths].map(d=>d.trim()))
    const {targets,lines}=poses.get(pose(s))
    s.context=[...lines.values()].filter(([,d])=>{
     const path=d.trim()
     if(known.has(path)||targets.has(path))return false
     known.add(path)
     return true
    })
    examples.set(s.label,s)
   }
   if(s.teach&&!comparison)s.paths.forEach((d,k)=>guideLibrary.set(d.trim(),s.strokeNames[k]))
  }
 }
}
prepareLineKeys()

// Path pairs in the source are ordered by page position. Resolve them
// after constructing each pose, before reusing a line in a recap.
function characterLabel(i,s,variant){
 const view=s.viewpoint
 if(i===205)return 'Left arm'
 if(i===158)return 'Left arm carrying'
 if(i===159||(i===243&&s.view==='Punch'))return 'Left arm striking'
 if(i===8||([32,35].includes(i)&&s.photo))return variant===0?'Left leg forward':'Right leg forward'
 if([11,148,149,150,151,152,153,154,155,156,157,206,207,241,242,243,244].includes(i)&&view==='Side view')return 'Right side near'
 if(i===19)return variant===1?'':variant===0?'Right leg':'Left leg'
 if(i===17&&variant===0)return 'Right arm'
 if(i===17&&s.original!==undefined)return s.original?'Left arm':'Right arm'
 if([18,56,57,58,59,260].includes(i))return 'Right arm'
 if([24,25,27,132,133,134,135,136,137,138,139,140,141,142,143,237,238,239].includes(i))return 'Left hand'
 if([26,146,147,240].includes(i))return 'Right foot'
 if((i===144&&variant<0)||i===145)return 'Left foot'
 if(([60,63].includes(i)&&variant<0)||[62,64,65].includes(i)||(i===220&&view==='Three-quarter view'))return 'Left leg'
 if(i===61)return variant===0?'Right hip':'Left hip'
 if(i===219||i===220)return 'Right leg'
 if((i===66&&variant<0)||i===67)return 'Left leg'
 if(i===208)return 'Left arm & leg'
 if(i===51&&variant===1)return 'Right arm raised'
 if(i===216&&s.view==='One arm raised')return 'Left arm raised'
 if(i===214&&s.view==='Reaching up')return 'Right arm raised'
 if(i===43)return 'Right shoulder'
 if(i===9)return variant<0?'Right leg planted':'Left leg planted'
 return ''
}
function sidedName(i,s,name,variant){
 const back=/^(Back|Rear)/.test(s.viewpoint)
 const frontal=/^(Front|Three-quarter|From above|From below)/.test(s.viewpoint)
 // Two contours of a single limb are not two separate limbs.
 if([56,57,58,260,146].includes(i)&&/^(Left|Right) /.test(name))return name.replace(/^Left /,'Back ').replace(/^Right /,'Front ')
 if(i===59&&/^(Left|Right) /.test(name))return name.replace(/^Left /,'Outer ').replace(/^Right /,'Inner ')
 if(i===62&&name.endsWith('thigh edge'))return name.startsWith('Left')?'Inner thigh edge':'Outer thigh edge'
 if(i===64||i===65||i===67||i===220){
  if(/^(Left|Right) (leg contour|shin contour|calf muscle|calf edge)/.test(name)){
   return name.replace(/^(Left|Right)/,d=>(d==='Left')!==back?'Inner':'Outer')
  }
 }
 if(i===150&&variant>=0&&/leg|shin/.test(name))return (/planted|supporting/i.test(name)?'Right':'Left')+' · '+name
 if(i===159||(i===243&&s.view==='Punch')){
  if(/striking arm|punching arm|arm drawn back|driving fist|front leg/i.test(name))return 'Left · '+name
  if(/rear leg|rear foot|guard arm/i.test(name))return 'Right · '+name
 }
 if(i===243&&s.viewpoint==='Side view'){
  if(/upper .*arm|braced/.test(name.toLowerCase()))return 'Right · '+name
  if(/lower .*arm|other leg|front leg/.test(name.toLowerCase()))return 'Left · '+name
 }
 if(i===242&&/^(Front leg|Rear leg|Arm swing)$/.test(name))return (name==='Rear leg'?'Left':'Right')+' · '+name
 if(i===154&&/front leg|back leg|rear foot/.test(name))return (name.includes('front leg')?'Right':'Left')+' · '+name
 if(i===158&&/arm/i.test(name))return 'Left · '+name
 if(i===214&&name==='Resting shoulder')return 'Left shoulder at rest'
 if(i===214&&name==='Raised shoulder')return 'Right shoulder raised'
 if([25,27,135,139,142,237,238].includes(i)&&/^(Left|Right) /.test(name)){
  const thumbOnRight=s.viewpoint!=='Back of hand'
  return name.replace(/^(Left|Right) /,d=>(d==='Right ')===thumbOnRight?'Thumb side · ':'Little finger side · ')
 }
 if(i>=60&&i<=67&&variant<0&&/^(Left|Right) leg contour/.test(name)){
  return (name.startsWith('Left')!==back?'Inner':'Outer')+' leg contour'
 }
 if(i===17&&name==='Front fold of the armpit')return 'Right armpit · front fold'
 if(i===17&&name==='Back fold running into the waist')return 'Left armpit · back fold to waist'
 if(i===16&&name==='Shoulder wrapping over lifted arm')return 'Left shoulder wrapping over lifted arm'
 if(i===206&&s.viewpoint==='Front view'&&/^(Planted leg|Free leg)$/.test(name))return name.startsWith('Planted')?'Left leg planted':'Right leg swinging'
 if(i===243&&name==='Loaded arm')return 'Left arm carrying case'
 if(i===243&&name==='Free arm')return 'Right arm reaching out'
 if(i===63&&variant>0&&name==='Turned knee bulge on right')return 'Left knee · turned outward'
 if(i===63&&variant>0&&name==='Forward-facing knee bulge')return 'Right knee · facing forward'
 if(i===19&&variant===1&&/straight|bent/i.test(name))return /straight/i.test(name)?'Right leg · straight':'Left leg · bent'
 if(i===61&&variant<0&&name==='Fan of muscle above outer thigh')return 'Left gluteus medius · pelvis rim to outer hip bump'
 if(i===61&&variant>=0&&name.startsWith('Muscle supporting'))return variant===0?'Right gluteus medius · over the planted leg':'Left gluteus medius · over the planted leg'
 if(i===9&&/support|free knee|bent leg|loose leg|weight-bearing/i.test(name)){
  const support=/support|weight-bearing/i.test(name)
  return (support===(variant<0)?'Right':'Left')+' · '+name
 }
 if(i===208&&/arm|thigh|shin|leg/i.test(name))return /other|trailing/i.test(name)?'Right leg':'Left '+name.toLowerCase().replace(/ reaching (left|right)/,' reaching')
 if(i===214&&/blade/.test(name)&&!/^(Left|Right)/.test(name))return (/resting|level/i.test(name)?'Left':'Right')+' · '+name
 if(s.frame!==undefined&&/leg|arm|foot|elbow|knee|heel|thigh/i.test(name))return (name.startsWith('Far')?'Left':'Right')+' · '+name
 if([11,148,149,150,151,206,207,241].includes(i)&&s.viewpoint==='Side view'){
  if(/leading|planted|front leg|front knee|support(ing)? leg|arm swinging back|backward arm swing|arm bent behind|rear arm/i.test(name))return 'Right · '+name
  if(/trailing|passing|back leg|rear (leg|foot)|free leg|swinging knee|arm swinging forward|arm reaching ahead|forward arm/i.test(name))return 'Left · '+name
 }
 if(!frontal||[118,0,1,3,4,5,6,7,27,59,64,65,86,135,142,165,166,167,168,169,170,171,172,173,174,175,192,193,194,195,199,200,201,202,245,246,247,252,253,254].includes(i))return name
 if(/panel|hatch|lamp|ray|speaker|streak|diagonal line|light source|edge of (box|case|strip)|divider/i.test(name))return name
 if(!/hip|arm|torso|shoulder|clavicle|collarbone|chest|breast|attachment|fold|rib|waist|pelvi|hand|leg|elbow|wrist|shin|knee|ankle|bump|thigh|foot|shoe|sleeve|seam|side of (neck|head|face)|neck|jaw|brow|eye|temple|cheek|ear|nose|nostril|lip|mouth|chin|hair|beard|mustache|muscle|socket|trouser|armpit|guide wrapping|surface guide|lower curve|teardrop|bulge|neckline|flank|forehead|pupil|iris|dimple|strap|side of body/i.test(name))return name
 return name.replace(/\b(left|right)\b/gi,d=>({Left:'Right',Right:'Left',left:'right',right:'left'})[d])
}
for(const [i,list] of sets.entries()){
 const sources=new Map()
 for(const t of list){
  const s=t[2],variant=applications[i].findIndex(a=>a.label===s.label)
  if(s.label==='Compare both'){
   const pair=applications[i].map(a=>sources.get(a.label))
   for(const field of ['strokeNames','guides','context']){
    const names=pair.flatMap((a,k)=>a[field].map(x=>(k?'Bottom · ':'Top · ')+(field==='strokeNames'?x:x[0])))
    if(field==='strokeNames')s[field]=names
    else s[field]=s[field].map(([n,d],k)=>[names[k-Number(field==='guides')]||n,d])
   }
   const [top,bottom]=pair.map(a=>a.side)
   s.side=top===bottom?top:top&&bottom?top+' / '+bottom:''
  }else{
   s.side=characterLabel(i,s,variant)
   const label=n=>sidedName(i,s,n,variant)
   s.strokeNames=s.strokeNames.map(label)
   for(const field of ['guides','context'])s[field]=s[field].map(([n,d])=>[label(n),d])
   sources.set(s.label,s)
  }
 }
}
function viewText(s){
 if(s.side)return s.viewpoint+' · Their '+s.side.toLowerCase()
 if(!s.viewpoint||!s.strokeNames)return s.viewpoint
 const names=s.strokeNames.join(' ')+' '+(s.context||[]).map(x=>x[0]).join(' ')
 if(!/arm|leg|foot|shoulder|hip|ankle|collarbone|thigh|calf|knee|breast|blade|waist|eye|elbow|hand|sleeve|shin/i.test(names))return s.viewpoint
 if(['Front view','Three-quarter view'].includes(s.viewpoint))return 'Their right · '+s.viewpoint+' · Their left'
 if(['Back view','Rear three-quarter view'].includes(s.viewpoint))return 'Their left · '+s.viewpoint+' · Their right'
 return s.viewpoint
}

// Each pose owns a single set of joints. Details are attached to those
// joints, never pasted in from another lesson's coordinate system.
const reviewStart=course.length
const retiredReview=i=>Number.isInteger(i)&&i>=reviewStart&&i<advancedStart
function figureReferences(pos){
 const learned=new Set(order.slice(0,pos+1))
 const poses=[
  ['Male · standing at rest','Front','rest','Both feet are planted. Hang both arms beside the hips.'],
  ['Male · standing at rest','Back','rest','Turn the same man away. Keep his shoulders level and show the backs of his heels.'],
  ['Male · standing at rest','Side','rest','Face the page’s right edge. The near arm hangs over the ribs. Set the far foot slightly forward.'],
  ['Female · weight on one leg','Three-quarter','shift','Turn toward the right. Support her on her straight right leg. Let the other knee bend.'],
  ['Female · standing at rest','Front','rest','Keep her shoulders relaxed, hips level and hands open.'],
  ['Female · reaching up','Back','reach','Lift her right arm above her head. Raise that shoulder and let the other arm hang.'],
  ['Male · pointing','Three-quarter','point','Face the page’s right edge. Extend his left arm at shoulder height and look along it. Let the other arm hang.'],
  ['Female · taking a step','Side','walk','Face the page’s right edge. Swing the near arm back and step forward with the near leg.']
 ]
 if(learned.has(18))poses.push(['Male · older adult with cane','Three-quarter','elder','Lean forward slightly. Set the hips left of the ribs. Bend his left arm to rest the hand on a vertical cane.'])
 if(learned.has(37))poses.push(['Male · running','Side','run','Lean toward the right. Drive one knee forward, fold the trailing leg and pump the opposite arm forward.'])
 if(learned.has(38))poses.push(['Female · jumping','Front','jump','Reach both arms up in a V. Bend both knees out and lift both feet clear of the ground.'])
 if(learned.has(39))poses.push(['Male · pushing','Side','push','Face the page’s right edge. Plant both palms on the wall. Bend the front knee and drive from the straight back leg.'])
 return poses.map(([label,view,pose,direction],index)=>{
  const side=view==='Side',back=view==='Back',turn=view==='Three-quarter',female=label.startsWith('Female')
  const shift=pose==='shift',reach=pose==='reach',point=pose==='point',walk=pose==='walk',run=pose==='run',jump=pose==='jump',push=pose==='push',elder=pose==='elder'
  const moving=walk||run||jump||push
  const groups=[],paths=[],strokeNames=[]
  let group
  function section(name,why){
   group={name,why,start:paths.length,count:0}
   groups.push(group)
  }
  const pt=(x,y)=>Math.round(x*10)/10+' '+Math.round(y*10)/10
  const add=(name,d)=>{strokeNames.push(name);paths.push(d);group.count++}
  const line=(name,a,b)=>add(name,'M'+pt(...a)+'L'+pt(...b))
  const ring=(name,x,y,w,h)=>add(name,oval(x,y,w,h))
  const has=j=>learned.has(j)
  const cx=point?120:push?222:run?223:shift?188:200
  const cy=jump?177:run?156:push?170:reach?185:200
  const bx=cx-(elder?22:push?66:run?52:shift?-16:point?10:0),by=cy+110
  const hx=cx+(elder?24:side?run||push?36:10:turn?9:0),hy=cy-(elder?109:run||push?94:jump?99:124)
  const sw=side?11:(female?54:62)*(turn?.76:1),hw=side?9:(female?34:29)*(turn?.77:1)
  const rw=side?34:turn?41:female?43:49
  const pw=side?30:female?48:43
  const shoulders=[[cx-sw,cy-(jump?68:51)],[cx+sw,cy-(reach?73:jump?68:shift?42:51)]]
  const hips=[[bx-hw,by-(shift?10:0)],[bx+hw,by+(shift?9:0)]]
  const arms=shoulders.map(([x,y],k)=>{
   const sign=k?1:-1
   if(jump)return [[x,y],[x+sign*60,y-60],[x+sign*94,y-84]]
   if(reach&&k)return [[x,y],[x+55,59],[x-15,35]]
   if(point&&k)return [[x,y],[x+91,y-2],[x+166,y-6]]
   if(elder&&k)return [[x,y],[cx+70,226],[cx+132,265]]
   if(push)return [[x,y],[x+54,y+(k?24:44)],[365,y+(k?-15:40)]]
   if(run)return [[x,y],...(k?[[277,169],[345,123]]:[[126,157],[163,228]])]
   if(walk)return [[x,y],...(k?[[249,213],[309,258]]:[[143,224],[130,290]])]
   if(side)return [[x,y],[x-12,cy+40],[x+11,cy+118]]
   return [[x,y],[x+sign*9,cy+39],[x+sign*(shift&&k?33:14),cy+119]]
  })
  const legs=hips.map(([x,y],k)=>{
   const sign=k?1:-1
   if(run)return [[x,y],...(k?[[296,300],[275,429]]:[[98,362],[25,274]])]
   if(push)return [[x,y],...(k?[[271,386],[245,536]]:[[93,401],[33,536]])]
   if(jump)return [[x,y],[x+sign*48,by+92],[x+sign*7,by+164]]
   if(walk)return [[x,y],...(k?[[274,416],[305,536]]:[[144,419],[93,515]])]
   if(side)return [[x,y],[x+(k?25:7),425],[x+(k?34:-8),536]]
   if(shift)return [[x,y],...(k?[[256,416],[279,527]]:[[177,423],[174,536]])]
   return [[x,y],[x+sign*3,425],[x+sign*12,536]]
  })
  // Local offset u is perpendicular to the bone. t runs from joint to joint.
  function along(a,b,t,u=0){
   const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)
   return [a[0]+t*dx-u*dy/len,a[1]+t*dy+u*dx/len]
  }
  function body(name,d){add(name,d.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>pt(cx+Number(x),cy+Number(y))))}
  function face(name,d){add(name,d.replace(/(-?\d+) (-?\d+)/g,(_,x,y)=>pt(hx+Number(x),hy+Number(y))))}
  const sides=side&&pose==='rest'?[0]:[0,1]
  const sideName=k=>side?(k?'Left (far)':'Right (near)'):back?(k?'Right':'Left'):(k?'Left':'Right')
  section('Place the figure','Start with the biggest shapes. Keep a small gap between the ribs and the belt so the waist can bend.')
  ring('Head oval',hx,hy,side?28:26,33)
  if(has(2))add('Action from head through spine to pelvis','M'+pt(hx,hy+30)+'Q'+pt(cx-(side?23:9),cy)+' '+pt(bx,by))
  line('Shoulder tilt',...shoulders)
  ring('Rib cage',cx,cy,rw,61)
  const top=by-35,bottom=by+16,slope=shift?9:side?6:0
  const belt=[[bx-pw,top-slope],[bx+pw,top+slope],[bx-pw+6,bottom-slope],[bx+pw-6,bottom+slope]]
  for(const [name,a,b] of [['Belt top',0,1],['Belt bottom',2,3],[sideName(0)+' edge of pelvis',0,2],[sideName(1)+' edge of pelvis',1,3]])line(name,belt[a],belt[b])
  if(has(1)){
   const off=side?rw-6:turn?18:0
   add(back?'Back center':'Turn of chest','M'+pt(cx+off,cy-60)+'Q'+pt(cx+off*1.65,cy)+' '+pt(cx+off*.65,cy+56))
   if(turn||side)line('Turn of belt',[bx+pw*.5,top+slope*.5],[bx+pw*.45,bottom+slope*.5])
  }
  section('Connect the joints','Attach the arms to the shoulder ends and the legs inside the hip box. Bend each chain at its middle joint.')
  for(const k of sides){
   const [a,b,c]=arms[k]
   line(sideName(k)+' upper arm',a,b);line(sideName(k)+' forearm',b,c)
  }
  for(const k of [0,1]){
   const [a,b,c]=legs[k]
   line(sideName(k)+' thigh',a,b);line(sideName(k)+' shin',b,c)
   if(!has(6))line(sideName(k)+' foot direction',c,[c[0]+(side||turn?31:k?17:-17),c[1]+16])
  }
  if(has(1))for(const k of sides){
   ring(sideName(k)+' elbow',...arms[k][1],7,7)
   ring(sideName(k)+' wrist',...arms[k][2],5,4)
  }
  if(!has(6))for(const k of sides){
   const [,b,c]=arms[k]
   line(sideName(k)+' hand direction',c,push?[c[0],c[1]-26]:along(b,c,1+26/Math.hypot(b[0]-c[0],b[1]-c[1])))
  }
  if(elder){
   section('Support','Fit the handle beneath the palm. Drop the shaft straight to foot level.')
   line('Cane handle',[324,275],[358,275])
   line('Cane shaft',[343,275],[343,554])
  }
  if(has(3)){
   section('Join the torso','The neck joins the skull to the shoulder line. Curve the waist between the ribs and the hip box.' )
   for(const k of [0,1]){
    const sign=k?1:-1,[sx,sy]=shoulders[k]
    add(sideName(k)+' neck slope','M'+pt(hx+sign*12,hy+25)+'L'+pt(cx+sign*14,cy-66)+'L'+pt(sx,sy))
    add(sideName(k)+' waist','M'+pt(cx+sign*rw,cy-12)+'Q'+pt((cx+bx)/2+sign*(rw-15),cy+56)+' '+pt(...belt[k]))
   }
  }
  if(has(4)){
   section('Build the trunk',back?'Set the blades on the back of the rib cage. Follow the lifted shoulder when placing its blade.':'Wrap the muscles around the rib cage. Stop at the belt before starting the legs.')
   if(!side&&!back){
    for(const k of [0,1]){
     const sign=k?1:-1,[sx,sy]=shoulders[k]
     line(sideName(k)+' collarbone',[cx+(turn?15:0),cy-42],[sx,sy+4])
     if(has(11))add(sideName(k)+' chest muscle','M'+pt(sx,sy+12)+'Q'+pt(cx+sign*rw*.7,cy+8)+' '+pt(cx+(turn?15:0)+sign*4,cy-4))
     if(has(12)&&female)add(sideName(k)+' lower breast curve','M'+pt(cx+sign*rw,cy-17)+'Q'+pt(cx+sign*rw*.72,cy+19)+' '+pt(cx+(turn?13:0)+sign*5,cy+2))
    }
    if(has(11))body('Rib arch','M-34 29Q0 0 34 29')
   }else if(back){
    for(const k of [0,1]){
     const sign=k?1:-1,[sx,sy]=shoulders[k]
     if(has(10)){
      line(sideName(k)+' blade ridge',[sx,sy],[cx+sign*17,sy+19])
      add(sideName(k)+' blade tip','M'+pt(cx+sign*17,sy+19)+'L'+pt(cx+sign*(reach&&k?37:21),sy+54)+'L'+pt(sx-sign*10,sy+9))
     }
     if(has(13))add(sideName(k)+' broad back muscle','M'+pt(sx,sy+12)+'Q'+pt(cx+sign*40,cy+39)+' '+pt(bx+sign*17,top+3))
    }
    if(has(13))add('Sacrum between hip dimples','M'+pt(bx-13,top+9)+'L'+pt(bx,by+1)+'L'+pt(bx+13,top+9)+'Z')
   }else{
    body('Shoulder blade in profile','M-31 -39L-6 -31L-29 0')
    if(has(12))body('Chest in profile',female?'M24 -40Q57 -2 29 4':'M24 -40Q41 -10 30 0')
   }
   if(has(11)&&!back&&!side){
    const x=cx+(turn?15:0)
    line('Sternum', [x,cy-43],[x,cy+14])
    for(const sign of [-1,1]){
     add((sign<0?'Right':'Left')+' abdominal wall','M'+pt(x+sign*15,cy+12)+'L'+pt(bx+sign*13,top+4))
     add((sign<0?'Right':'Left')+' oblique muscle','M'+pt(cx+sign*rw,cy+6)+'Q'+pt(x+sign*21,cy+27)+' '+pt(bx+sign*19,top))
    }
    for(const y of [25,41,54])line('Abdominal band '+y,[x-14,cy+y],[x+14,cy+y])
   }
   if(back&&has(10)){
    for(const k of [0,1])add(sideName(k)+' trapezius','M'+pt(hx+(k?9:-9),hy+28)+'L'+pt(...shoulders[k])+'L'+pt(cx,cy+30))
    line('Spinal groove',[cx,cy+30],[bx,top])
   }
   if(has(9))line(back?'Nape':'Neck muscle',[hx-10,hy+22],[cx+(turn?13:0),cy-44])
   if(has(17))add('Fold at the waist','M'+pt(bx-23,top-7)+'q20 7 38 2')
  }
  function outline(name,a,b,r1,r2,bulge){
   for(const sign of [1,-1]){
    const xy=(t,u)=>pt(...along(a,b,t,u*sign))
    add(name+(sign===1?' · first edge':' · opposite edge'),'M'+xy(0,r1)+'Q'+xy(.38,r1+bulge)+' '+xy(1,r2))
   }
  }
  if(has(14)){
   section('Shape the limbs','The bones set the direction. Keep the upper arms slim and narrow each forearm toward its wrist.')
   for(const k of sides){
    const [a,b,c]=arms[k],r=female?10:12
    ring(sideName(k)+' shoulder cap',...a,r,r+1)
    outline(sideName(k)+' upper arm',a,b,r,7,2)
    outline(sideName(k)+' forearm',b,c,7,5,4)
    const bow=(name,u,v,offset,sign)=>add(sideName(k)+' '+name,'M'+pt(...along(u,v,.08))+'Q'+pt(...along(u,v,.45,sign*offset))+' '+pt(...along(u,v,.93)))
    if(!back)bow('biceps',a,b,14,k?1:-1)
    if(back||side)bow('triceps tendon',a,b,14,k?-1:1)
    bow('brachioradialis · forearm',b,c,10,k?-1:1)
    line(sideName(k)+' radius',along(b,c,.05,3),along(b,c,.96,-2))
    line(sideName(k)+' ulna',along(b,c,.05,-3),along(b,c,.96,2))
   }
   if(has(15))for(const k of [0,1]){
    const [a,b,c]=legs[k]
    const sign=k?1:-1
    const outer=along(a,b,0,-sign*(side?18:20))
    add(sideName(k)+' hip to outer thigh','M'+pt(...belt[k])+'Q'+pt(bx+sign*(pw+4),by-6)+' '+pt(...outer))
    outline(sideName(k)+' thigh',a,b,side?18:20,12,5)
    const bump=along(a,b,.12,-sign*17)
    ring(sideName(k)+' hip socket',...a,6,6)
    line(sideName(k)+' thigh bone neck',a,bump)
    add(sideName(k)+' gluteus medius','M'+pt(...belt[k])+'Q'+pt(bx+sign*pw,by-18)+' '+pt(...bump)+'L'+pt(bx+sign*8,top)+'Z')
    if(!back){
     add(sideName(k)+' sartorius','M'+pt(...belt[k])+'Q'+pt(...along(a,b,.45,sign*4))+' '+pt(...along(a,b,1,sign*11)))
     add(sideName(k)+' inner quad','M'+pt(...along(a,b,.65,sign*6))+'Q'+pt(...along(a,b,.85,sign*24))+' '+pt(...along(a,b,.95,sign*7))+'Z')
    }
    if(has(16)){
     ring(sideName(k)+(back?' knee crease':' kneecap'),...b,11,9)
     outline(sideName(k)+' calf',b,c,12,7,8)
     if(!back)line(sideName(k)+' tibial crest',along(b,c,.09,4),along(b,c,.93,4))
     if(side||back){
      for(const edge of [-1,1])add(sideName(k)+(edge===sign?' inner':' outer')+' calf head','M'+pt(...along(b,c,.08,edge*5))+'Q'+pt(...along(b,c,.25,edge*18))+' '+pt(...along(b,c,edge===sign?.66:.55,edge*3)))
      line(sideName(k)+' Achilles tendon',along(b,c,.61),c)
     }
    }
   }
  }
  if(has(5)){
   section('Head and expression',back?'The ears and nape tell us the head faces away. Leave the face hidden.':'Place the eyes halfway down the head. On the turned face, give the far eye less space.')
   if(!back){
    face('Jaw and chin',side?'M-12 12L9 32L23 23L23 13':'M-24 8L-18 22Q0 44 19 20L24 7')
    if(has(19))face('Cheek plane',side?'M-7 6L12 10':'M-21 6L-12 10')
    if(has(5))face('Eye level',side?'M-13 -1L24 -2':'M-24 0Q0 4 24 0')
    const mid=side?22:turn?10:0
    face('Face center',side?'M16 -26Q27 -3 17 27':turn?'M6 -31Q17 -4 8 32':'M0 -32L0 32')
    if(has(19))for(const k of side?[0]:[0,1]){
     const x=side?14:turn?k?18:-4:k?11:-11
     const w=side||turn&&k?6:9
     const place=(dx,dy)=>pt(hx+x+dx*w,hy+dy)
     add(sideName(k)+' brow shelf','M'+place(-1,-7)+'Q'+place(0,-12)+' '+place(1,-7))
     add(sideName(k)+' socket opening','M'+place(-1,-5)+'L'+place(.95,-5)+'L'+place(.77,6)+'L'+place(-.8,6)+'Z')
     add(sideName(k)+' cheekbone arch','M'+place(k?1:-1,1)+'L'+place(k?.65:-.65,9)+'L'+place(0,10))
    }
    for(const k of side?[0]:[0,1]){
     const sign=k?1:-1,x=side?14:turn?k?18:-4:sign*11,w=side||turn&&k?4:6
     add(sideName(k)+' upper eyelid','M'+pt(hx+x-w,hy)+'q'+w+' -5 '+2*w+' 0')
     if(has(22))add(sideName(k)+' lower lid','M'+pt(hx+x-w,hy)+'q'+w+' 5 '+2*w+' 0')
     if(has(23))ring(sideName(k)+' iris',hx+x+(point||side?2:0),hy,1.5,2)
     if(has(26))line(sideName(k)+' eyebrow',[hx+x-w,hy-(jump?11:7)],[hx+x+w,hy-(run?4:8)])
    }
    if(has(24))add('Nose tip','M'+pt(hx+mid,hy+3)+'l'+(side?'7 8 -7 1':'-2 8 4 0'))
    if(has(25))add('Mouth','M'+pt(hx+mid-(side?6:8),hy+18)+'q5 '+(jump||shift?6:1)+' '+(side?7:14)+' 0')
    if(has(27)&&shift)face('Smile crease','M17 16L19 19')
    if(has(28)&&(point||elder))face('Cheek crease','M-11 7L-6 9')
   }
   if(has(21))for(const k of side?[0]:[0,1])ring(sideName(k)+' ear',hx+(side?-9:k?25:-25),hy+5,4,8)
   if(back){
    face('Nape line','M-14 23Q0 28 14 23')
    face('Skull center at back','M0 -32L0 25')
    face('Right skull base','M0 12Q16 13 23 4')
    face('Left skull base','M0 12Q-16 13 -23 4')
   }
  }
  if(has(29)){
   section('Hair silhouette','Leave room over the skull. Group the locks and follow the turn of the head.')
   face('Hair volume','M-27 11Q-39 -39 0 -40Q34 -40 28 10')
   face('Hairline',back?'M-27 9L-17 23L0 18L15 25L27 9':'M-26 7Q-16 -5 -9 -20L-3 -9L4 -22Q16 -15 26 2')
   if(has(30))face('Lock from the part','M-6 -38Q-23 -28 -25 -7')
   if(has(31)&&female)face('Gathered hair',side?'M-29 -18Q-56 -17 -49 42Q-32 22 -25 -7':back?'M-7 -8Q-30 24 -8 55Q7 26 5 -8Z':'M-28 -15Q-45 12 -32 44L-19 22')
   if(has(32)&&moving)face('Trailing lock','M-21 -32Q-37 -16 -54 -25')
  }
  if(has(6)){
   section('Hands and feet','Join the palm to the wrist, then aim the fingers. Start the heel under the ankle and check which foot carries weight.')
   for(const k of sides){
    const [,b,c]=arms[k],aim=point&&k||push
    const end=push?[c[0],c[1]-30]:along(b,c,1+30/Math.hypot(c[0]-b[0],c[1]-b[1]))
    const h=(t,u)=>pt(...along(c,end,t,u)),name=sideName(k)
    add(name+' palm','M'+h(0,-5)+'L'+h(.52,-8)+'L'+h(.52,8)+'L'+h(0,5))
    if(has(33))line(name+' thumb',along(c,end,.21,6),along(c,end,.74,11))
    if(has(34))add(name+' fingers','M'+h(.52,-7)+'Q'+h(aim?.88:1.29,0)+' '+h(.52,7))
    if(has(35)&&aim)line(name+' extended index',along(c,end,.52,-6),along(c,end,point?1.42:1,-6))
   }
   for(const k of [0,1]){
    const [,b,[x,y]]=legs[k],name=sideName(k),dir=side||turn?1:k?1:-1
    const toe=run&&!k||jump?28:17,span=side?33:back?11:20
    add(name+' heel and toes','M'+pt(x-7*dir,y-3)+'l0 17 '+dir*(span+6)+' '+(toe-14)+'q4 -7 '+(-dir*(span-6))+' '+(-toe+4))
    if(has(36))line(name+' sole',[x-dir*7,y+18],[x+dir*span,y+toe+4])
   }
  }
  if(has(37)&&moving){
   section('Balance and force','Use the floor or wall to check the contact points. Leave a clear space below airborne feet.')
   line('Ground',[27,557],[374,557])
   if(push)line('Wall under hands',[374,52],[374,557])
   if(has(40))line('Travel direction',[bx-82,by+24],[bx-38,by+24])
  }
  if(has(7)){
   section('Clothing','Wrap the collar around the neck. Let the shirt hang over the waist and bunch at the elbows.')
   add('Neck opening','M'+pt(cx-19,cy-63)+'q19 '+(back?9:26)+' 38 0')
   for(const k of sides){
    const [a,b]=arms[k],name=sideName(k)
    line(name+' sleeve hem',along(a,b,.48,16),along(a,b,.48,-16))
    line(name+' sleeve fold',along(a,b,.45,8),along(a,b,.28,-3))
   }
   add('Shirt hem','M'+pt(bx-pw-2,top+6-slope)+'q'+pw+' 13 '+(2*pw+4)+' '+slope*2)
   for(const k of [0,1]){
    const [a,b]=legs[k]
    line(sideName(k)+' shorts hem',along(a,b,.46,22),along(a,b,.46,-22))
   }
  }
  if(has(41)){
   section('Light and finish','Light comes from the upper left. Hatch the shadow side and place a shadow on the ground.')
   for(let k=0;k<3;k++)line('Neck shadow '+(k+1),[hx+3+k*3,hy+33],[hx-4+k*3,hy+39])
   if(has(42))add('Turn of shadow on ribs','M'+pt(cx+rw*.48,cy-26)+'q18 28 -4 61')
   if(has(43))ring('Ground shadow',bx+22,566,run||walk||push?120:68,jump?6:10)
   if(has(44)&&!back)face('Shadow under chin','M-7 30Q5 36 13 28')
   if(has(45))face('Shine across hair','M-21 -23L-14 -26L-10 -24L-4 -27')
   if(has(46)&&!back)face('Graphic hair point','M-19 -12L-15 2L-9 -19')
   if(has(47))line('Thick edge under sleeve',along(...arms[0].slice(0,2),.5,14),along(...arms[0].slice(0,2),.5,-14))
   if(has(48)&&moving)for(let k=0;k<2;k++)line('Motion streak '+(k+1),[bx-112,by-50+k*10],[bx-59+k*9,by-50+k*10])
   if(has(49))line('Horizon behind figure',[15,by-33],[bx-pw-12,by-33])
   if(has(50)&&point)add('Emphasis at the pointing finger','M381 129L389 121')
   if(has(8))body('Costume badge','M-15 -23L-7 -29L1 -23L-7 -16Z')
  }
  const prompt='Pose reference. '+direction+' '+(has(7)?'Add a T-shirt and shorts. ':'')+(has(41)?'Light it from the upper left. ':'')+'Use Parts for the drawing order.'
  const info={label,poseIndex:index,viewpoint:view+' view',text:prompt,paths,strokeNames,groups,base:[],guides:[],context:[],heading:'Memory',teach:false,delayed:true}
  return [label,prompt,info,paths,'memory']
 })
}
// The full figures are location maps only. Grading uses one enlarged region.
const bodyMaps=figureReferences(order.length-1)
const areas=['Head & face','Upper body','Lower body','Arms & hands']
function region(i,s){
 const ch=chapterOf(i)
 if([18,24,25,27,56,57,58,59,205,218,237,238,239,260].includes(i)||[33,34,35].includes(ch))return 3
 if([19,26,30,219,220,240,261].includes(i)||[15,16,36].includes(ch))return 2
 if([5,19,20,21,22,23,24,25,26,27,28,29,30,31,32,44].includes(ch))return 0
 if([9,10,11,12,13,14,17,7].includes(ch)||[13,14,16,17,207,208].includes(i))return 1
 const names=s.strokeNames.join(' ')
 if(/skull|chin|face|brow|mouth|nose|hair|cheek|iris|ear rim|eyelid/i.test(names))return 0
 if(/sleeve|forearm|finger|fist|elbow|hand|thumb/i.test(names))return 3
 if(/knee|leg|toe|foot|ankle|heel|thigh/i.test(names))return 2
 return 1
}
function mapPose(s){
 const text=(s.view||s.label)+' '+(s.side||'')
 if(/running|sprint|jog|flight/i.test(text))return 9
 if(/jump|takeoff|landing/i.test(text))return 10
 if(/push/i.test(text)&&s.viewpoint==='Side view')return 11
 if(/Back view|Rear three/.test(s.viewpoint))return /reach|raised|lifted/i.test(text)?5:1
 if(s.viewpoint==='Side view')return /step|walk|stride|pass/i.test(text)?7:2
 if(s.viewpoint==='Three-quarter view')return /arm|point|punch|reach/i.test(text)?6:3
 return /female/i.test(text)&&!/male only/i.test(text)?4:0
}
function advancedCharacter(turned){
 const paths=(content)=>content.split('\n').map(line=>line.split('|'))
 const build=paths(turned?`Head oval|M128 60C211 25 290 59 300 144Q308 219 257 257Q180 276 136 215Q104 168 128 60
Face center|M210 51C218 105 220 149 191 236
Eye band|M124 151Q189 160 276 147
Shoulder crossbar|M92 313Q188 297 310 310
Torso axis|M201 291Q245 367 218 494
Pelvis tilt|M151 473L296 496
Near upper arm axis|M282 325L245 415
Near forearm axis|M245 415L147 378`:`Head oval|M112 113C128 53 203 22 271 67Q319 107 294 200Q263 267 197 257Q116 251 106 169Q103 141 112 113
Face center|M245 53Q257 108 227 236
Eye band|M120 153Q205 159 291 139
Shoulder crossbar|M75 322Q168 294 277 317
Torso axis|M197 274Q166 365 206 487
Pelvis tilt|M127 479L269 462
Far upper arm axis|M116 312L91 403
Far forearm axis|M91 403L48 423`)
 const face=paths(turned?`Temple to chin|M124 151L133 193Q154 234 191 236Q237 234 265 196
Ear rim|M268 154Q296 134 289 168Q283 186 269 183
Neck into near shoulder|M246 212Q228 269 282 295
Far neck into shoulder|M170 232Q175 275 139 292`:`Temple to chin|M130 155Q157 205 172 218Q207 246 227 236Q254 229 273 191L294 170
Ear rim|M129 154Q108 137 110 168Q119 185 135 182
Neck into far shoulder|M164 214Q151 279 137 286
Neck into near shoulder|M245 223Q230 274 258 295`)
 const gaze=paths(turned?`Near upper lid|M196 151Q220 124 260 148
Near lower lid|M196 151Q223 168 258 151
Far upper lid|M139 150Q158 135 180 151
Near iris|M228 137Q218 150 229 158Q243 156 242 139
Far iris|M155 140Q148 148 155 154Q164 155 166 141
Nose turn|M191 151Q188 168 179 180Q180 185 190 187
Mouth corner|M168 202Q188 211 211 198
Soft eyebrow|M199 127Q228 112 256 124`:`Near upper lid|M140 150Q160 121 211 145
Near lower lid|M140 150Q172 164 207 149
Far upper lid|M243 142Q259 123 281 138
Near iris|M177 134Q168 145 178 155Q192 154 193 136
Far iris|M259 132Q253 141 261 146Q269 144 272 132
Nose turn|M230 149Q234 166 245 173Q248 177 238 182
Pressed lips|M206 204Q225 193 245 201
Raised eyebrow|M141 129Q168 109 197 120`)
 const hair=paths(turned?`Crown over the skull|M123 141C97 102 137 43 190 48Q287 21 308 111Q335 167 289 225
Fringe from the part|M189 48Q207 81 180 112Q153 135 121 137
Second fringe clump|M210 56Q242 81 234 113Q226 134 209 139Q214 122 208 114
Large nape lock|M297 150C352 178 350 273 381 276C348 287 314 255 291 223
Lower swinging lock|M280 211C291 282 352 318 392 299Q365 335 323 310Q267 278 259 230
Short sheltered lock|M268 177Q264 207 281 235Q250 218 249 198
Ribbon of strand detail|M304 180Q324 214 337 253
Flyaway|M286 80Q328 85 343 128`:`Crown over the skull|M105 165C76 83 133 38 209 39C296 30 329 105 305 176Q292 208 270 221
Fringe from the part|M218 50C245 91 205 114 179 136Q153 144 132 142
Second fringe clump|M247 56C268 79 254 109 226 132Q230 105 226 99
Large nape lock|M147 170C113 186 86 243 48 257Q19 266 13 297Q28 279 62 278C109 275 152 237 167 211
Lower swinging lock|M158 199C129 239 132 274 92 309Q59 327 28 321Q44 339 75 333C133 320 167 290 178 214
Short sheltered lock|M139 173Q132 206 152 219Q151 193 160 179
Ribbon of strand detail|M124 213Q94 252 62 263
Flyaway|M112 94C61 87 45 130 62 146`)
 const torso=paths(turned?`Near shoulder silhouette|M277 291C321 294 339 330 319 373L286 430
Torso and waist contour|M270 378Q247 426 281 471Q304 505 295 559
Far shoulder and flank|M146 286Q95 287 82 323Q124 365 144 411Q165 462 129 535
Hip turn above waist band|M143 487Q200 484 277 500
Near elbow overlap|M285 431Q260 453 241 432`:`Near shoulder silhouette|M259 285C306 305 304 348 273 379
Torso and waist contour|M257 345Q214 411 252 468Q277 506 264 563
Far shoulder and flank|M100 327Q116 354 117 381Q131 433 91 528
Hip turn above waist band|M103 493Q161 484 211 490
Far elbow overlap|M82 410Q96 432 115 407`)
 const arms=paths(turned?`Forearm outer turn|M286 426C270 449 246 451 209 438L142 398
Forearm inner turn|M251 395Q213 384 153 367
Palm overlap|M153 367Q126 348 106 356Q95 363 105 372L122 384Q118 399 142 398
Near thumb and first finger|M120 368L97 357Q84 357 92 366L106 382
Wrist cross-section|M143 365Q132 382 138 396
Two knuckle hooks|M106 372Q95 381 115 393Q121 397 129 396`:`Forearm outer turn|M81 319Q64 339 66 385Q61 401 41 420
Forearm inner turn|M111 338Q107 369 111 393Q106 422 63 435
Palm overlap|M42 420Q24 419 21 429L16 445Q22 451 33 437Q36 454 44 450L63 435
Near thumb and first finger|M35 434L50 431Q57 422 49 421
Wrist cross-section|M42 420Q44 435 58 439
Two knuckle hooks|M24 439Q23 451 33 455Q40 455 39 445`)
 const cloth=paths(turned?`Neckline fitting the turn|M127 297Q183 329 233 285
Tension at near strap|M262 293Q240 330 237 374L256 379Q259 329 276 295
Inside compression|M146 408Q178 427 230 443Q197 417 187 408
Dropped hem edge|M135 506Q192 527 291 506
Waist band wrapping the hip|M130 523Q222 542 299 521L299 544Q228 566 127 544
Front strap clasp|M234 367L252 372L249 390L231 385Z
Fold behind the clasp|M243 392Q278 408 290 446
Loose ribbon long edge|M248 383C322 366 336 434 375 403Q383 399 392 382
Loose ribbon return edge|M251 388C315 383 344 456 379 410L392 382`:`Neckline fitting the turn|M135 294Q165 309 209 293
Tension at near strap|M223 283Q213 324 199 358L215 363Q228 324 237 287
Inside compression|M120 421Q166 417 216 455Q182 424 176 419
Dropped hem edge|M101 500Q171 510 262 486
Waist band wrapping the hip|M92 514Q205 535 269 501L270 523Q206 552 92 536
Front strap clasp|M198 351L217 353L215 372L196 371Z
Fold behind the clasp|M204 376Q182 393 172 428
Loose ribbon long edge|M205 371C159 376 128 445 82 453Q46 460 30 447
Loose ribbon return edge|M204 377C155 389 137 460 95 469Q48 480 30 447`)
 const finish=paths(turned?`Strong lid accent|M207 138Q227 123 252 139
Thin far lash|M145 146L141 141
Iris ring segment|M227 153Q237 162 241 152
Iris glint outline|M227 139Q231 135 234 140Q233 144 228 143Z
Quiet cheek accent|M188 218Q208 216 222 208
Broken rim at shoulder|M310 311Q321 320 323 338
Clasp light edge|M236 369L249 373`:`Strong lid accent|M145 145Q174 123 202 140
Thin far lash|M264 130L269 126
Iris ring segment|M177 150Q187 158 191 147
Iris glint outline|M178 136Q184 131 188 137Q187 141 180 140Z
Quiet cheek accent|M164 210Q182 222 197 225
Broken rim at shoulder|M282 301Q298 314 299 331
Clasp light edge|M200 354L214 356`)
 return {build,face,gaze,hair,torso,arms,cloth,finish}
}
const characterPlates=[advancedCharacter(false),advancedCharacter(true)]
chapters.push('Expressive character drawing','Motion, fabric & accessories','Finishing a character illustration')
const advancedTopics=[
 ['Head and shoulder counterturn','When the face looks back while the chest keeps moving, the shoulder bar and eye band point in different directions.',
  ['build',0,4,'head construction','Place the oval, then turn the face center and eye band across it.'],
  ['face',0,4,'face and neck','Attach the cheek to the ear and carry the neck behind the jaw.']],
 ['Directed gaze and expression','A small shift in the eyebrows or lid pressure can change what a sideways glance means.',
  ['gaze',0,3,'lid openings','Keep the far eye narrower. Let the upper lids set the expression.'],
  ['gaze',3,8,'gaze and expression','Aim both irises at the same off-page point. Use the brow and mouth to set the mood.']],
 ['Readable hair masses','Drawing the main locks first makes the hair readable at a glance and gives the fine strands a direction.',
  ['hair',0,3,'crown and fringe','Keep room above the skull. Run the fringe from its part toward the face.'],
  ['hair',3,6,'large locks','Separate the far and near locks with clear tips. Leave open gaps to show which one crosses in front.']],
 ['Wind in hair and ribbons','Separate anchors from loose ends. Hair begins at the scalp and a ribbon starts at the clasp, even when both trail with the gust.',
  ['hair',3,8,'windblown ends','Draw the farthest-sweeping lock first and group the flyaway beside it.'],
  ['cloth',7,9,'ribbon in the same wind','Leave the clasp anchored. Turn both long edges together and narrow the ribbon as it rotates.']],
 ['Torso and pelvis counterturn','The torso can face one way while the pelvis turns another. A broad outer curve and a pinched inner curve show the twist together.',
  ['build',3,6,'shoulder and hip axes','Find the shoulder and hip angles before settling the curve of the waist.'],
  ['torso',0,5,'turning silhouette','Join the flank to the offset hips and let the closer shoulder interrupt the torso.']],
 ['Foreshortened arms and hands','An arm coming forward loses visible length. Elbow and wrist overlaps preserve its volume and show what is closest.',
  ['build',6,8,'arm axes','Locate the elbow and wrist. Keep the foreshortened segment shorter on the page.'],
  ['arms',0,6,'arm and hand overlap','Wrap the forearm around its axis and use the wrist arc to turn into the hand.']],
 ['Fabric tension and compression','A neck opening wraps the chest. A strap pulls from its anchor while loose material bunches where the waist closes.',
  ['cloth',0,2,'floating neckline and strap','Follow the chest turn. Let the strap narrow as it sits behind the shoulder.'],
  ['cloth',2,5,'folds and hem','Find the compressed side, then wrap the hem and band across the hip before adding small folds.']],
 ['Accessories in perspective','A clasp sits on the turned plane of the strap. The loose fabric follows the movement of the body and catches more air at the tip.',
  ['cloth',4,7,'band and clasp','Draw the band wrapping around the pelvis. Place the clasp with both sides sitting on the same strap.'],
  ['cloth',7,9,'ribbon twist','Keep the root wide enough to tie. Turn the two edges so the tip passes in front of the body.']],
 ['Selective line weight','Lid and overlap accents can carry the drawing when lighter seams recede. Using the same weight everywhere competes with the expression.',
  ['finish',0,3,'eye accents','Keep the heaviest point close to the near iris. Lift at the far corners.'],
  ['finish',3,7,'restrained secondary marks','Leave room for the glint. Use short, broken lines on the cheek, shoulder, and clasp.']],
 ['Silhouette and negative space','The gaps under the hair and between the hand and waist tell you what the body is doing even at thumbnail size.',
  ['torso',0,4,'outer silhouette','Connect the shoulder and flank. Check the longest sweep at the edge of the page.'],
  ['hair',3,6,'open shapes around the face','Compare the narrow gap beneath the hair with the wide one beside the shoulder. Keep the chin readable.']],
 ['Framing an anime portrait','A tall crop can show a gesture through a shoulder, waist, and hand. Place the face first, then check whether the eye travels back toward it.',
  ['build',0,6,'portrait layout','Place the head in the upper half. Leave space toward the direction of gaze and room for the shoulder turn.'],
  ['arms',0,6,'foreground gesture','Keep the elbow and fingers away from the crop boundary. Lead the wrist back toward the face.']],
 ['From sketch to character line art','A full illustration resolves a single pose, identifiable features, hair movement, costume, and emphasis.',
  ['face',0,4,'face and pose anchor','Settle the turn of the head and neck before choosing which contours to emphasize.'],
  ['finish',0,7,'illustration finish','Focus detail around the gaze. Soften contours where neighboring forms turn in the same direction.']]
]
function buildAdvancedLessons(){
 for(const [index,[name,why,...parts]] of advancedTopics.entries()){
  const lessonId=advancedStart+index,chapter=51+Math.floor(index/4)
  const views=characterPlates.map((plate,k)=>{
   const viewpoint=k?'Three-quarter view to the left':'Three-quarter view to the right'
   const label=k?'Turn left':'Turn right'
   const selected=parts.map(([key,start,end])=>plate[key].slice(start,end))
   const example=Object.entries(plate).filter(([key])=>key!=='build').flatMap(([,pairs])=>pairs)
   const guides=plate.build.filter(([,d])=>!selected.some(group=>group.some(([,target])=>target===d)))
   const rest=example.filter(([,d])=>!selected.some(group=>group.some(([,target])=>target===d)))
   const seen=[...guides]
   const strokes=parts.map(([, , , term,text],j)=>{
    const pairs=selected[j],paths=pairs.map(([,d])=>d)
    const step={label:label+' · '+term,view:label,viewpoint,text,why,paths,strokeNames:pairs.map(([n])=>n),
     base:seen.map(([,d])=>d),guides:[...seen],context:[],light:rest,term,cues:term+':1-'+paths.length,illustration:example}
    seen.push(...pairs)
    return step
   })
   const paths=strokes.flatMap(s=>s.paths)
   return {label,view:label,viewpoint,parts:strokes,paths,strokeNames:strokes.flatMap(s=>s.strokeNames),base:guides.map(([,d])=>d),guides,context:[],light:rest,illustration:example,why,
    cues:strokes[0].term+':1-'+strokes[0].paths.length+'|'+strokes[1].term+':'+(strokes[0].paths.length+1)+'-'+paths.length,
    text:'Draw the '+strokes[0].term+' and '+strokes[1].term+'. Look at the other version to see which overlaps change.'}
  })
  const c={name,why,chapter,views,steps:views[0].parts,base:views[0].base,advanced:true,viewpoint:views[0].viewpoint}
  course[lessonId]=c
  applications[lessonId]=views
  sets[lessonId]=makeTasks(c,lessonId)
  if(index===advancedTopics.length-1){
   const task={label:'Independent character brief',viewpoint:'Your choice of view',heading:'Independent drawing',guides:[],context:[],light:[],paths:[],strokeNames:[],base:[],
    independent:true}
   const brief='Invent a courier looking over one shoulder. Draw head to hips. Pick a wind direction, add a belt and moving ribbon, and bring one hand forward. Keep the gaze as the focal point.'
   sets[lessonId].push([task.label,brief,task,[],'project'])
  }
 }
}
buildAdvancedLessons()
const sequence=order.flatMap(chapterIds)

// Pale completion lines are illustrative only. They never enter score(),
// which reads the ink layer and the assigned target paths.
function extraContext(i,s){
 const layer=[]
 const used=new Set([...s.paths,...s.context.map(e=>e[1]),...s.guides.map(e=>e[1])])
 const add=(name,d)=>{if(!used.has(d)){layer.push([name,d]);used.add(d)}}
 const front=s.viewpoint==='Front view'
 if(i===82){
  const k=applications[i].findIndex(a=>a.label===s.label)+1
  const r=rolls[k]
  for(const [name,d] of r.features)if(!used.has(d))add(name,d)
  const x=[92,108,156][k]
  add('Right neck edge','M'+x+' 323Q145 425 155 466L66 511')
  add('Left neck edge','M'+(k===2?292:246)+' 322Q247 420 245 466L338 511')
  add('Shoulders','M66 511Q200 551 338 511')
 }else if(front&&(used.has(head)||i>=76&&i<=78)){
  // The shared skull template uses the same midline across chapters.
  if(![76,77,78,79].includes(i)||s.setup===undefined){
   add('Skull dome',head);add('Jaw',jaw)
   for(const [side,x] of [['Right',140],['Left',260]]){
    if(i!==77||s.label!=='Lids in the sockets'){
     add(side+' visible eye','M'+(x-29)+' 270q29 -20 58 0q-29 17 -58 0')
     add(side+' iris',oval(x,270,9,9))
    }
   }
   if(![21,96,97,98,99,185].includes(i))add('Nose','M197 280L184 337Q200 352 217 337')
   if(i<100||i>=116&&i!==186)add('Lips','M159 387Q185 377 200 384Q215 377 241 387Q200 412 159 387')
   add('Right ear','M76 249Q36 224 64 317L90 341')
   add('Left ear','M324 249Q364 224 336 317L310 341')
   add('Right neck to shoulder','M136 417L130 487L30 540')
   add('Left neck to shoulder','M264 417L270 487L370 540')
  }
 }else if([80,81].includes(i)){
  const variant=applications[i].findIndex(t=>t.label===s.label)
  const d=s.paths[0].match(/-?\d+/g).map(Number)
  if(d.length===6){
   const [x,y,u,v,z,w]=d
   for(const f of [.27,.73]){
    const m=1-f,X=Math.round(m*m*x+2*m*f*u+f*f*z),Y=Math.round(m*m*y+2*m*f*v+f*f*w)
    add('Eye on curved band',oval(X,Y,24,10));add('Iris',oval(X,Y,7,8))
   }
   add('Right ear',oval(70,y+18,11,32));add('Left ear',oval(330,w+18,11,32))
   const base=Math.round((y+2*v+w)/4)
   if(i===80||variant<0)add('Nose bridge','M200 '+base+'l-16 45q16 16 32 0')
   if(variant!==1||i===80)add('Lip seam','M164 '+(base+77)+'q36 '+(i===80?-14:12)+' 72 0')
  }
 }else if(used.has('M150 77L139 123L63 160L97 310L121 427L95 521')){
  add('Base of head',front?'M134 39L150 77L200 104L250 77L266 39':'M135 20Q141 80 200 78Q259 80 265 20')
  add('Right arm silhouette','M63 160Q19 180 38 325L58 497L82 496L77 334L95 298')
  add('Left arm silhouette','M337 160Q381 180 362 325L342 497L318 496L323 334L305 298')
  add('Base of pelvis','M95 521L200 568L305 521')
 }
 return layer
}
for(const [i,list] of sets.entries()){
 if(!list||course[i].advanced)continue
 const examples=new Map()
 for(const [,,s] of list){
  if(s.label==='Compare both'){
   s.light=applications[i].flatMap((a,k)=>(examples.get(a.label)||[]).map(([n,d])=>[n,comparisonPath(d,k)]))
  }else{
   s.light=extraContext(i,s)
   examples.set(s.label,s.light)
  }
 }
}
function fullReference(s){
 if(s.illustration){
  const lines=s.illustration.map(([name,d])=>art([d],'currentColor',/strong lid/i.test(name)?4.3:/glint|flyaway|quiet|thin|strand detail|clasp light/i.test(name)?1.35:2.4)).join('')
  const svg='<svg viewBox="0 0 400 600" aria-label="Character line art">'+lines+art(s.paths,'var(--blue)',3.7)+'</svg>'
  const button=document.createElement('button')
  button.type='button';button.className='fullReference';button.setAttribute('aria-label','See complete character line art')
  button.innerHTML=svg+'<small>Character</small>'
  button.onclick=()=>popup(s.viewpoint,'<div class="bigReference">'+svg+'</div>',[['Close']])
  return button
 }
 const i=s.source??id,pose=bodyMaps[s.pose??mapPose(s)][2],area=s.area??region(i,s)
 const words=[/head oval|jaw|cheek|eye|iris|nose|ear$|skull|brow|hair|mouth|nape|lip|face center/i,
  /rib|neck|trapezius|chest|waist|spine|sternum|shoulder|collarbone|abdominal|back muscle|blade|breast|oblique/i,
  /hip|pelvis|belt|thigh|calf|shin|foot|toe|ankle|heel|knee|quad|sartorius|gluteus|achilles/i,
  /shoulder cap|arm|elbow|wrist|palm|finger|thumb|hand|triceps|biceps|radius|ulna/i][area]
 const side=s.side?.split(' ')[0]
 const tilt=i===82?({'Head roll':32,'Lean left':23,'Lean right':-23}[s.label]||0):0
 const base=[],focus=[],head=[]
 pose.paths.forEach((d,k)=>{
  const n=pose.strokeNames[k]
  if(/^(Horizon|Motion streak|Ground)/.test(n))return
  const match=words.test(n)&&!(side==='Right'&&n.startsWith('Left')||side==='Left'&&n.startsWith('Right'))
  if(tilt&&(match||/socket opening|lid|lash|pupil/i.test(n)))head.push(d)
  else (match?focus:base).push(d)
 })
 const svg='<svg viewBox="0 0 400 600" aria-label="Full figure · '+pose.viewpoint+'">'+art(base,'currentColor',2.8)+art(focus,'var(--blue)',4.2)+
  (tilt?'<g transform="rotate('+tilt+' 200 76)">'+art(head,'var(--blue)',4.2)+'</g>':'')+'</svg>'
 const button=document.createElement('button')
 button.type='button';button.className='fullReference'
 button.setAttribute('aria-label','Locate on full figure · '+areas[area])
 button.innerHTML=svg+'<small>Full figure</small>'
 button.onclick=()=>popup(areas[area]+' · '+pose.viewpoint,'<div class="bigReference">'+svg+'</div><p>The blue lines show the region. This is a placement guide. Draw only the assigned strokes.</p>',[['Close']])
 return button
}
function proportions(i,s){
 if(s.label==='Compare both')return ''
 if(i===319||i===320)return 'Mark the far eye at roughly two thirds the width of the near eye. The narrowing increases as the head turns. Compare the near upper lid with the ear instead of spacing both eyes evenly.'
 if(i===321||i===322)return 'In this design the biggest open gap is about half a head width. Compare the gaps around the tips before adding the thinnest strands.'
 if(i===323||i===324)return 'Use the head as a ruler. In the closer version the near elbow sits about one head height below the shoulder. Compare that with the apparent forearm length before adding the palm.'
 if(i===329)return 'Start with the crown a little under one tenth of the way from the top. Leave more room on the side toward the gaze, then test a crop just below the belt.'
 const ch=chapterOf(i)
 if(i===82)return 'The eyes sit about halfway from crown to chin. Measure along the tilted center line. The nose is about halfway from eyes to chin. The lip seam is roughly one third of the way from nose to chin. Tilt changes the angle, not those distances.'
 if(i===77)return 'Across a straight-on face, try five eye widths. Leave about one eye width between the visible eyes. Each bony socket is wider than its eye. For a wide-eyed character, enlarge the eyes together and check the remaining gap.'
 if(i===76)return 'Divide hairline to chin into three similar lengths. Mark brow, then nose base. The crown sits above the hairline. Moving the hairline changes the forehead without moving the eyes.'
 if(i===78||i===79)return 'Use the eye line and the nose base to bracket the ears. The jaw turns just in front of the ear. A wider jaw keeps its corners farther apart. A narrower chin does not require smaller sockets.'
 if([20,21,22,223,224].includes(i)||ch===20)return 'Start with eyes halfway down the whole head. Divide hairline to chin into thirds at brow and nose base. Turning hides some of the far side. Looking down shortens the visible lower face.'
 if(ch===21)return 'In a level profile, start the ear near brow height and finish near the nose base. Let the lobe vary. Look up or down and those two guides curve around the head.'
 if(ch===22||ch===23||i===23)return 'Use one eye width for the gap between eyes in front view. Narrow the far eye as the head turns. For larger stylized eyes, keep both pupils on the same curved band.'
 if(ch===24||ch===25||ch===26||ch===27||ch===28)return 'Try the nose wings under the inner eye corners and the mouth corners below the pupils. These are checks for a relaxed front view. Smiling widens the mouth. Design a wider nose without moving the eyes.'
 if(ch>=29&&ch<=32)return 'Mark the hairline about one face third above the brows. The crown sits higher. Change the space above the skull for tight hair or loose volume.'
 if([12,15,204,207,255].includes(i)||ch===18)return 'Use the head from crown to chin as one unit. Try 7½ heads for an adult or 8 for a longer design. The crotch falls near half the standing height. A child has a larger head compared with the body.'
 if(i===18||i===218||ch===14)return 'Compare shoulder to elbow with elbow to wrist. They are close, with the upper arm usually longer. With the arm hanging, the elbow reaches the waist and the wrist sits near the crotch. An arm pointing at you looks shorter.'
 if([24,25,27].includes(i)||ch>=33&&ch<=35)return 'From the wrist crease to the middle fingertip, try half palm and half fingers. The little finger is shorter. Curled fingers overlap, so compare the visible sections individually.'
 if([19,219,220,261].includes(i)||ch===15||ch===16)return 'Compare hip joint to knee with knee to ankle. Start near 1 to 1, then allow a slightly longer thigh. The socket lies inside the outer hip bump. A bent leg pointing toward you will look shorter.'
 if(ch===36||i===26)return 'Compare heel to longest toe with elbow to wrist. They are often close in length. A shoe adds depth under the heel and extra length beyond the toes.'
 if([13,14,16,17,28,29].includes(i)||ch>=9&&ch<=13)return 'Start with shoulders about two head widths across, then adjust for build. Compare the hip width with that span. Turning brings the far shoulder closer to the center line.'
 return ''
}

function studyUnderlay(s,base,extra=false){
 if(!s)return art(base,'#758194',2.8)
 return (extra&&s.light?.length?'<g class="completionLines">'+art(s.light.map(e=>e[1]),'currentColor',2.5)+'</g>':'')+'<g class="priorLines">'+art(s.context.map(x=>x[1]),'#8290a6',2.2)+'</g><g class="givenLines">'+art(s.guides.map(x=>x[1]),'#758194',2.8)+'</g>'
}
function lineKey(s,back=null,focus=[]){
 const layers=[...s.strokeNames.map((name,k)=>[name,s.paths[k]]),...s.guides,...s.context]
 const active=s.paths.length
 const paths=layers.map(x=>x[1])
 const symbols=layers.map((_,k)=>k<active?String(k+1):String.fromCharCode(65+(k-active)%26)+(k-active>=26?'2':''))
 const rows=layers.map(([name],k)=>{
  const section=k===0?'Draw these':k===active&&s.guides.length?'Already on the canvas':k===active+s.guides.length?'Earlier landmarks':''
  return (section?'<h3>'+section+'</h3>':'')+'<button type="button" data-line="'+k+'" aria-pressed="false"><span>'+symbols[k]+'</span>'+name+'</button>'
 }).join('')
 const drawing='<svg viewBox="0 0 400 600" aria-label="Labeled drawing">'+studyUnderlay(s)+
  '<g class="currentLines">'+art(s.paths,'#3058e8',4)+'</g>'+badges(paths,false,symbols,active)+'</svg>'
 popup('Line labels · '+viewText(s),'<div class="lineKey"><div class="keyDrawing">'+drawing+'</div><div class="keyRows">'+rows+'</div></div>',
  [[back?'Back':'Close',back]])
 const key=modal.querySelector('.lineKey')
 const buttons=[...key.querySelectorAll('[data-line]')]
 const marks=[...key.querySelectorAll('.badge')]
 const strokes=['currentLines','givenLines','priorLines'].flatMap(cls=>[...key.querySelectorAll('.'+cls+' path')])
 let chosen=[]
 function selectLines(indices,scroll=false){
  chosen=indices
  key.classList.toggle('isolated',!!indices.length)
  strokes.forEach((p,k)=>{
   const current=indices.includes(k)
   p.classList.toggle('picked',current)
   marks[k].classList.toggle('picked',current)
   buttons[k].setAttribute('aria-pressed',String(current))
  })
  if(scroll&&indices.length)buttons[indices[0]].scrollIntoView({block:'nearest'})
 }
 buttons.forEach((b,k)=>{
  if(k>=active)b.classList.add('earlier')
  const toggle=scroll=>selectLines(chosen.length===1&&chosen[0]===k?[]:[k],scroll)
  b.onclick=()=>toggle(false)
  marks[k].onclick=strokes[k].onclick=()=>toggle(true)
  if(k>=active)marks[k].classList.add('earlier')
 })
 selectLines(focus,true)
}
function bindContext(s){
 const root=by('teach')
 const layers=[...s.guides,...s.context]
 const lines=['givenLines','priorLines'].flatMap(cls=>[...root.querySelectorAll('.stage .'+cls+' path')])
 lines.forEach((p,k)=>{
  const title=document.createElementNS('http://www.w3.org/2000/svg','title')
  title.textContent=layers[k][0]
  p.append(title)
  p.onclick=()=>lineKey(s,null,[s.paths.length+k])
 })
 const phrases={'rib cage':/rib cage/i,'collarbones':/collarbone/i,'breastbone':/breastbone/i,'chest muscles':/chest muscle/i,'upper curves':/upper breast attachment/i,'shoulder blades':/blade/i,'spine':/^Spine$/,'pelvis':/pelvis box/i,'jaw':/jaw and chin/i,'skull':/skull/i,'eyeball':/eyeball/i}
 for(const [phrase,pattern] of Object.entries(phrases)){
  const indices=layers.flatMap(([name],k)=>pattern.test(name)?[k+s.paths.length]:[])
  if(!indices.length)continue
  for(const el of root.querySelectorAll('.notes p')){
   const text=[...el.childNodes].find(n=>n.nodeType===3&&new RegExp('\\b'+phrase+'\\b','i').test(n.data))
   if(!text)continue
   const match=text.data.match(new RegExp('\\b'+phrase+'\\b','i'))
   const word=text.splitText(match.index)
   word.splitText(phrase.length)
   const button=document.createElement('button')
   button.className='priorWord'
   button.textContent=word.data
   button.onclick=()=>lineKey(s,null,indices)
   word.replaceWith(button)
   break
  }
 }
}

const recallSubjects={
 0:'Straight lines and sweeping curves',2:'Torso silhouette',3:'Shapes in proportion',6:'Guide curves on a sphere',
 7:'Overlapping ends of a tube',8:'Gesture of a lunging figure',9:'Legs carrying the weight',10:'Shoulder and hip tilt',
 12:'Standing figure proportions',14:'Bending or twisting torso',15:'Figure built from simple shapes',
 20:'Head construction',21:'Facial proportions',22:'Head turning in space',32:'Figure from a photo',
 33:'Character turnaround',34:'Figure in motion',35:'Clothed figure in motion',
 37:'Long neck muscles',39:'Hollow between the collarbones',40:'Ridges of the shoulder blades',
 41:'Lower tips of the shoulder blades',42:'Upper back muscle planes',43:'Shoulder blade rotation',
 45:'Front abdominal muscles',46:'Divisions across the belly',47:'Side abdominal muscles',
 48:'Upper breast attachment curves',49:'Lower breast folds',50:'Curves across the breasts',51:'Chest with one arm raised',
 52:'Broad back muscles',54:'Top ridges of the pelvis',55:'Triangle at the base of the spine',
 58:'Outer forearm muscle',59:'Forearm turning at the wrist',61:'Outer hip muscle',62:'Diagonal muscle across the thigh',
 63:'Inner thigh muscle',65:'Front edge of the shin',66:'Calf muscles',68:'Belly shape under gravity',70:'Seated hip and thigh',
 71:'Skin stretched over bone',72:'Compact standing figure',73:'Long-limbed figure',74:'Child figure proportions',
 75:'Posture of an older figure',80:'Head tilted upward',81:'Head tilted downward',82:'Head tipped sideways',83:'Back of the head and neck',
 84:'Outer ear rim and lobe',85:'Fold of the outer ear rim',86:'Forked inner ridge of the ear',87:'Ear hollow and flap',
 96:'Nose bridge planes',97:'Nose tip structure',98:'Outer curves of the nostrils',99:'Nostril openings and dividing wall',
 132:'Thumb pad',133:'Pad beneath the little finger',136:'Finger joint proportions',139:'Tendons on the back of the hand',
 148:'Walking figure at foot contact',149:'Walking figure with weight lowered',150:'Walking figure at the passing step',
 151:'Running figure',152:'Crouched figure ready to jump',153:'Figure pushing off into a jump',154:'Figure at the top of a jump',
 155:'Landing figure',156:'Figure pushing against a wall',157:'Figure pulling a rope',158:'Figure carrying a load',159:'Figure turning into a punch',
 168:'Boundary between light and shadow',174:'Soft edge of a cast shadow',175:'Edges fading into shadow',
 186:'Simplified mouth shapes',196:'Figures against a shared horizon',197:'Figure seen from low down',198:'Figure seen from high up',
 200:'Comic panels read from right to left',201:'Figure with space for a speech balloon',202:'Costume details across views',
 203:'A silent comic sequence',319:'Head and shoulders turning in opposite directions',320:'Expression and direction of gaze',
 321:'Hair grouped into large locks',322:'Windblown hair and ribbons',323:'Torso and hips turning in opposite directions',
 325:'Cloth folds under tension',327:'Line weight around the face and costume',328:'Silhouette with gaps around the hair',
 329:'Framed character portrait',330:'Finished character line art'
}
function recallSubject(i){
 const original=course[i]?.name
 if(!original)return 'Figure study'
 return (recallSubjects[i]||original).replace(/^Male & female · /,'').replaceAll(' & ',' and ')
}
function recallName(name){
 const side=name.match(/^(Left|Right) · (.+)$/i)
 const clean=side?side[1]+' '+side[2].replace(/^(Near|Far) /i,'').toLowerCase():name
 return clean.replace(/\s*·\s*/g,' ').replace(/\begg around the ribs\b/gi,'rib cage as an egg shape')
  .replace(/\bgluteus medius\b/gi,'outer hip muscle')
  .replace(/\bsternomastoid\b/gi,'long neck muscle').replace(/\bscapula\b/gi,'shoulder blade')
  .replace(/\bantihelix\b/gi,'inner ridge of the ear').replace(/\btragus\b/gi,'flap at the ear opening')
  .replace(/\bconcha\b/gi,'ear hollow')
}
function recallAction(name){
 const clean=recallName(name)
 if(/^(Draw |Add |Join |Trace |Mark |Place |Connect )/i.test(clean))return clean
 const lower=clean[0].toLowerCase()+clean.slice(1)
 const edge=lower.match(/^((?:left|right|far|near)(?: neck)?|temple|palm|wrist) to (.+)$/)
 if(edge)return 'Draw from the '+edge[1]+' to the '+edge[2]
 return 'Draw the '+lower
}
function recallPose(i,s){
 let pose=(s.view||s.label).replace(/^\d+ · /,'')
 if(pose===course[i]?.name||pose===s.viewpoint||/^(Front|Back|Side|Three-quarter|Profile)( view)?$/i.test(pose))return ''
 if(s.frame!==undefined){
  const [stage,stride]=pose.split(' · ')
  return [stride,stage?.toLowerCase()].filter(Boolean).join(' at ')
 }
 if(course[i]?.advanced)return s.term||''
 if(s.original!==undefined||!s.view&&!applications[i]?.some(a=>a.label===s.label)&&!s.extra)return ''
 return pose.replace(/^Male · /,'Male, ').replace(/^Female · /,'Female, ')
}
function recallDescription(i,s){
 const subject=recallSubject(i)
 if(s.groups)return {title:[s.viewpoint,s.label].filter(Boolean).join(' · '),groups:[{names:s.strokeNames}]}
 if(s.label==='Compare both'){
  const examples=applications[i]
  const sameView=examples[0].viewpoint===examples[1].viewpoint
  const groups=examples.map((example,k)=>{
   const panel=k?'Bottom':'Top',side=recallPose(i,example)
   return {label:[panel,sameView?'':example.viewpoint,side].filter(Boolean).join(' · '),
    names:s.strokeNames.filter(name=>name.startsWith(panel+' · ')).map(name=>name.slice(panel.length+3))}
  })
  return {title:[sameView?examples[0].viewpoint:'',subject+' in two studies'].filter(Boolean).join(' · '),groups}
 }
 const pose=recallPose(i,s)
 const side=s.side&&!pose.toLowerCase().includes(s.side.toLowerCase())?'Their '+s.side.toLowerCase().replace(/ side near$/,' side closest'):''
 const title=[s.viewpoint,subject,pose,side].filter(Boolean).join(' · ')
 return {title,groups:[{names:s.strokeNames}]}
}
function renderRecallSteps(description){
 const container=by('recallSteps')
 container.replaceChildren()
 for(const {label,names} of description.groups){
  if(label){
   const heading=document.createElement('div')
   heading.className='recallPanelLabel'
   heading.textContent=label
   container.append(heading)
  }
  const list=document.createElement('ul')
  for(const name of names){
   if(!name)continue
   const entry=document.createElement('li')
   entry.textContent=recallAction(name)
   list.append(entry)
  }
  container.append(list)
 }
}
function recallList(s){
 const given=[...s.guides,...s.context].map(([name])=>name)
 const body=document.createElement('ul')
 for(const name of given){
  const row=document.createElement('li')
  row.textContent=name
  body.append(row)
 }
 popup('Starter lines','<div class="recallList">'+body.outerHTML+'</div>',[['Close']])
}

// Keep original scores and map in-progress drawings to matching exercises.
if(data.version!==2){
 for(const [key,s] of Object.entries(data.lessons)){
  const i=Number(key),list=sets[i]
  if(!list)continue
  const oldLast=i===8?8:course[i].steps.length+2
  const firstRecall=list.findIndex(t=>t[4]==='memory')
  function target(n){
   if(i===151)return 0
   if(n===oldLast)return firstRecall+1
   if(i===8)return [0,1,1,firstRecall+1,2,4,6,7][n]??0
   if(n<oldLast-2)return n*2
   return n===oldLast-2?firstRecall-1:firstRecall
  }
  s.history=s.history.map(a=>({...a,i:target(a.i),previous:true}))
  if(s.index===oldLast||i===151||i===8&&s.index===3)s.archiveDraft=true
  s.index=target(s.index)
  if(s.archiveDraft&&!s.complete)s.phase='teach'
  if(s.complete||s.phase==='done'||s.history.some(a=>a.self)){s.complete=true;s.phase='done';s.index=list.length-1}
  else if(s.phase!=='graded')s.phase=list[s.index][2].teach&&s.phase==='teach'?'teach':'draw'
  s.review=false;s.queue=[]
 }
 data.version=2
}

const connections=[
 "Imagine the edge of a calf. A single bend lets you show the bulge of the muscle without adding a sharp corner in the middle.",
 "Think of a cup seen from above. As you lower your eyes toward its rim, the opening gets flatter even though the cup stays the same width.",
 "The narrow strip between the two large shapes makes room for a waist. Closing it would turn the chest and hips into one stiff block.",
 "Count three copies of the square down the tall shape. This lets you enlarge the drawing without changing how tall it is compared with its width.",
 "The shared upright edge is where the box turns away from us. The second set of sloping edges gives that flat front a side and a top.",
 "Touching each oval at its widest point gives the tube a smooth outline. Joining too far in would make a dent at the end of the sleeve.",
 "The crossing stands in for the nose. Moving it away from the middle shows a head turn before you draw any features.",
 "The near opening covers part of the far one. Stopping the far line at the crossing makes the arm seem to come toward you.",
 "If the hands and shoulders follow one sweep, the whole upper body appears to stretch in one direction. Two unrelated arm angles can lose that reach.",
 "The person can bend the free knee because the opposite foot is already carrying the weight. A light toe touch makes the stance look relaxed.",
 "Opposite slopes bring one shoulder closer to its hip. That is where a shirt will bunch up when you dress this figure later.",
 "When one leg swings forward, the opposite arm usually comes forward too. This helps balance the turn of the chest during a step.",
 "The knees divide the long legs into two smaller lengths you can check. The wrists beside the thighs give you another way to spot arms that are too short.",
 "The slope of the belt tells you which hip is higher. It gives each leg a starting point before you draw the knees.",
 "The belt turns away from the zipper. Drawing those two directions separately shows a twist without forcing the whole figure to lean.",
 "Each thigh needs thickness around its guide, but it ends at the knee. Leaving that joint clear gives the shin a place to change direction.",
 "The shoulder cap covers the joint where the arm begins. Letting it overlap the upper arm keeps the arm from looking glued to the chest.",
 "The back fold forms the other side of the hollow beneath the arm. Following it down toward the waist distinguishes it from the front chest fold.",
 "The forearm needs room for muscle just below the elbow and less room at the wrist. The change in width points the viewer toward the hand.",
 "The two sides of the calf swell at different heights. Offset them so the shin has a clear inside and outside before you add the foot.",
 "The jaw corners set how quickly the face narrows below the cheeks. A center line helps keep the chin under the forehead.",
 "The mouth sits closer to the base of the nose than to the bottom of the chin here. Leaving that longer space below the lips makes room for the chin.",
 "The nose covers part of the far eye as the face turns. Fitting that eye into a smaller space keeps it on the far side of the head.",
 "Lowering the inner brow crowds the eye on the nose side. With a tight lower lid it suggests concentration, even without a mouth.",
 "The thumb starts at the fleshy base beside the wrist. Starting it higher beside the fingers would remove the space it needs to swing across the palm.",
 "The outline already tells you the direction of the fingers. Split it only where the fingers separate so they still look attached to the same hand.",
 "The arch lifts part of the inside edge away from the floor. The heel and the pad behind the toes still carry the weight.",
 "The fist hides the wrist when it points toward us. Interrupting the wrist outline makes the hand look nearer without making the arm longer.",
 "The hem curves around the waist. That curve shows which way the body faces even when a loose shirt hides the ribs.",
 "Short folds collect on the crowded side of a joint. Put them there to show where the cloth has more length than the bend can hold.",
 "As the knee closes, fabric trapped behind it folds over itself. Leaving the front smoother makes the direction of the bend clear.",
 "The lapels are the flaps folded back from the jacket opening. Their pointed corners overlap the front and make the cloth look thick enough to fold.",
 "The triangle between the legs is easy to compare with the photo. If it is too narrow, the stance will look less stretched even when the feet are level.",
 "The small costume detail gives you a second check after the big outline. Keeping it on the same side helps readers recognize the person after a turn.",
 "An open patch of background separates the arm from the chest. The action will stay readable when the drawing is reduced to a small comic panel.",
 "The simple chest and hip shapes give the long action line a body. Check their tilt now, while you can still move them without redrawing the clothes."
]
let id,state,c,tasks,step
function nextId(){
 let i=sequence.includes(data.last)?data.last:sequence.find(i=>!isDone(i))??sequence[0]
 if(!isDone(i))return i
 const pos=sequence.indexOf(i)
 for(let n=1;n<=sequence.length;n++){
  const next=sequence[(pos+n)%sequence.length]
  if(!isDone(next))return next
 }
 return i
}
const thumbs=[['M60 420L195 128','M180 426Q390 313 248 123'],[box],[action,arm,leg],[rib,hips],['M105 144Q242 166 183 334L305 221L332 260Q64 540 105 144Z'],face,[palm,'M88 220L54 121L105 114L134 72L184 43L229 65L258 192'],[shirt],walk]
// Keep the backup controls in app.js so an already-running LAN server can offer migration.
const backupKeys=['pencilSettings','pencilOnly']
const paintingBackupKey='learn-everything:painting:v1'
async function paintingBackup(record){
 const [{sanitizePaintingProgress},{normalizePaintingBackup}]=await Promise.all([
  import('./dev/pilot.mjs'), import('./dev/paint-transfer.mjs')
 ])
 return normalizePaintingBackup(record,sanitizePaintingProgress)
}
async function backupText(){
 const preferences=Object.fromEntries(backupKeys.map(k=>[k,localStorage.getItem(k)]))
 const raw=localStorage.getItem(paintingBackupKey)
 const painting=raw===null?undefined:await paintingBackup(JSON.parse(raw))
 return JSON.stringify({format:'figure-studio-1',data,preferences,painting})
}
async function exportProgress(){
 let code
 try{code=await backupText()}catch{by('transferStatus').textContent='Could not export progress.';return}
 const file=new Blob([code],{type:'application/json'})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(file)
 link.download='figure-backup-'+new Date().toISOString().slice(0,10)+'.json'
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
async function importProgress(file){
 if(!file)return
 try{
  const backup=JSON.parse(typeof file==='string'?file.trim():await file.text(),(key,value)=>{
   if(['__proto__','prototype','constructor'].includes(key)||typeof value==='string'&&/[<>]/.test(value))throw Error()
   return value
  })
  const {format,data:incoming,preferences}=backup
  if(format!=='figure-studio-1'||!Number.isInteger(incoming.last)||(!sets[incoming.last]&&!retiredReview(incoming.last))||!incoming.lessons||Array.isArray(incoming.lessons)||typeof incoming.lessons!=='object')throw Error()
  for(const [key,s] of Object.entries(incoming.lessons)){
   const list=s.mixed&&sequence.includes(+key)?lessonPlan(+key,s):sets[key]
   if(!Number.isInteger(s.index)||s.index<0||(!list?.[s.index]&&!retiredReview(+key))||!Array.isArray(s.history)||!Array.isArray(s.queue)||!['graded','teach','draw','done'].includes(s.phase))throw Error()
   if(!s.history.every(a=>Number.isInteger(a.i)&&Number.isFinite(a.value)))throw Error()
   for(const drawing of [s.draft,s.project,...Object.values(s.parked||{})]){
    if(drawing&&!drawing.lines.every(l=>l.pts.every(p=>Array.isArray(p)&&p.every(Number.isFinite))))throw Error()
   }
  }
  for(const key of backupKeys)if(preferences[key]!=null&&JSON.parse(preferences[key])==null)throw Error()
  const painting=Object.hasOwn(backup,'painting')?await paintingBackup(backup.painting):undefined
  const started=sequence.filter(i=>incoming.lessons[i])
  const completed=started.filter(i=>incoming.lessons[i].complete).length
  const paintingMessage=painting?' It also replaces painting progress, saved practice and settings.':''
  if(!confirm('Load '+completed+' completed lessons from '+started.length+' started? This replaces drawing progress, drawings and pen settings on this device.'+paintingMessage))return
  const progress=JSON.stringify(incoming,db?progressOnly:null)
  const changes=[['drawingCourse',progress],...backupKeys.map(key=>[key,preferences[key]])]
  if(painting)changes.push([paintingBackupKey,JSON.stringify(painting)])
  const written=[]
  const put=(key,value)=>value==null?localStorage.removeItem(key):localStorage.setItem(key,value)
  try{
   for(const [key,value] of changes){
    const previous=localStorage.getItem(key)
    put(key,value)
    written.push([key,previous])
   }
   if(db)await new Promise((resolve,reject)=>{
    const tx=db.transaction('drawings','readwrite')
    tx.oncomplete=resolve
    tx.onabort=reject
    const store=tx.objectStore('drawings')
    try{
     store.clear()
     for(const [key,{draft,project,parked}] of Object.entries(incoming.lessons))store.put({draft,project,parked},Number(key))
    }catch(error){tx.abort();reject(error)}
   })
  }catch(error){
   for(const [key] of written)localStorage.removeItem(key)
   for(const [key,previous] of written)put(key,previous)
   throw error
  }
  location.reload()
 }catch{alert('Could not import. Check the pasted code or backup file, app version and available storage.')}
}
let registration,applying=false
let offlineStatus=location.protocol==='https:'?'Preparing offline copy…':'Local server'
function showOffline(status){
 offlineStatus=status
 if(!by('offlineStatus'))return
 by('offlineStatus').textContent=status
 by('applyRelease').hidden=!registration?.waiting
}
function deviceMenu(){
 $('.hero').insertAdjacentHTML('afterend','<div class="deviceMenu"><small id="offlineStatus" role="status"></small><button id="applyRelease" class="primary" hidden>Apply update</button></div>')
 by('home').insertAdjacentHTML('beforeend','<button id="manageDevice" aria-label="Settings" title="Settings">'+icon('settings')+'</button>')
 showOffline(offlineStatus)
 by('applyRelease').onclick=()=>{
  if(registration?.waiting){
   applying=true
   registration.waiting.postMessage('apply')
  }else location.reload()
 }
 by('manageDevice').onclick=()=>{
  popup('Settings',`<label class="themeRow">Dark mode<input type="checkbox" role="switch" id="night" ${darkMode()?'checked':''}></label>
   <section class="transfer"><h3>Transfer progress</h3>
   <p>Copy drawing progress, drawings, pen settings and any saved Digital painting progress. Paste the code in Drawing Settings on the other device or site.</p>
   <div class="deviceActions"><button id="copyProgress">Copy progress</button><button id="pasteProgress">Paste code</button></div>
   <textarea hidden id="progressCode" aria-label="Progress code" placeholder="Paste your progress code here" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>
   <small id="transferStatus" role="status"></small><button hidden id="loadProgress">Load progress</button></section>
   <div class="deviceActions"><button id="exportProgress">Export backup</button><button id="importProgress">Import backup</button><input type="file" hidden id="backupFile" accept=".json,application/json"></div>`+(registration?'<button id="updateCheck">Check for updates</button>':'<p>Open the GitHub Pages site in Safari for offline use.</p>'),[['Close']])
  by('night').onchange=e=>{
   setDark(e.target.checked)
   localStorage.setItem('drawingTheme',darkMode()?'dark':'light')
  }
  const field=by('progressCode'),message=by('transferStatus'),load=by('loadProgress')
  by('copyProgress').onclick=async()=>{
   let code
   try{code=await backupText()}catch{message.textContent='Could not copy progress.';return}
   field.hidden=load.hidden=true
   try{
    await navigator.clipboard.writeText(code)
   }catch{
    field.hidden=false
    field.value=code
    field.focus()
    field.select()
    field.setSelectionRange(0,code.length)
    let copied=false
    try{copied=document.execCommand('copy')}catch{}
    if(!copied){message.textContent='Select all the text above and tap Copy.';return}
    field.hidden=true
   }
   message.textContent='Progress copied. Paste it on the other site.'
  }
  by('pasteProgress').onclick=async()=>{
   field.hidden=load.hidden=false
   field.value=''
   load.disabled=true
   message.textContent='Paste your code above, then tap Load progress.'
   field.focus()
   try{
    const text=await navigator.clipboard.readText()
    if(!field.value&&text.trim().startsWith('{"format":"figure-studio-1"')){
     field.value=text
     field.oninput()
    }
   }catch{/* Safari and HTTP pages can still use the native Paste menu. */}
  }
  field.oninput=()=>{
   load.disabled=!field.value.trim()
   message.textContent=load.disabled?'':'Only load a code you copied yourself.'
  }
  load.onclick=()=>importProgress(field.value)
  by('exportProgress').onclick=exportProgress
  by('importProgress').onclick=()=>by('backupFile').click()
  by('backupFile').onchange=e=>importProgress(e.target.files[0])
  if(by('updateCheck'))by('updateCheck').onclick=()=>{modal.close();checkRelease(true)}
 }
}
async function checkRelease(manual=false){
 if(!registration)return
 if(registration.waiting)return showOffline('Update ready')
 if(!navigator.onLine)return showOffline('Offline')
 try{
  if(manual)showOffline('Checking for updates…')
  await registration.update()
  if(manual&&!registration.installing&&!registration.waiting)showOffline('Up to date')
 }catch{if(manual)showOffline('Could not check for updates')}
}
async function prepareOffline(){
 if(location.protocol!=='https:'&&location.hostname!=='localhost')return
 const manifest=document.createElement('link')
 manifest.rel='manifest'
 manifest.href='./manifest.webmanifest'
 document.head.append(manifest)
 try{
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
   if(applying)location.reload()
  })
  registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
  function observe(){
   const worker=registration.installing
   if(!worker)return
   showOffline(registration.active?'Downloading update…':'Downloading course…')
   worker.onstatechange=()=>{
    if(worker.state==='installed'&&registration.active)showOffline('Update ready')
    if(worker.state==='redundant')showOffline('Download failed · reconnect and reopen')
   }
  }
  registration.onupdatefound=observe
  observe()
  const ready=await navigator.serviceWorker.ready
  const channel=new MessageChannel()
  channel.port1.onmessage=e=>{
   if(ready.waiting)showOffline('Update ready')
   else if(!ready.installing)showOffline(e.data?'Ready offline':'Reconnect to finish download')
  }
  ready.active.postMessage('verify',[channel.port2])
  addEventListener('online',()=>checkRelease())
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkRelease()})
  setInterval(()=>{if(!document.hidden)checkRelease()},3600000)
 }catch{showOffline('Offline setup failed · reconnect and reopen')}
}
prepareOffline()

function home(){
 task=null;active=null;activeType=null;daily=null;by('teach').innerHTML=''
 by('work').hidden=true
 by('studio').hidden=true;by('home').hidden=false
 const n=nextId(),count=sequence.filter(isDone).length
 by('home').innerHTML=`<div class="row"><h1>Figure drawing</h1><div><small>${count} of ${sequence.length} lessons complete</small>${meter(count,sequence.length)}</div></div>
 <div class="hero"><div class="picture"><img src="pose.png" alt=""><svg viewBox="0 0 400 600">${art([action],'#3058e8',4)}<circle cx="340" cy="158" r="6" fill="#3058e8"/></svg></div>
 <div class="tag">${count===sequence.length?'Revisit':data.lessons[n]?'Continue':'Up next'} · ${lessonLabel(n)}</div><h2>${course[n].name}</h2>
 <p>${course[n].why}</p><button class="primary" data-id="${n}">${count===sequence.length?'Practice again':data.lessons[n]?'Resume lesson':count?'Next lesson':'Start lesson'}${icon('arrow-right')}</button></div>
 <div class="row syllabus"><h3>Course outline</h3><button id="library">Studies ↗</button><small>${chapters.length} chapters · 5–10 min lessons</small></div><div class="filters"><input type="search" id="search" placeholder="Find a lesson" aria-label="Find a lesson"><select id="filter" aria-label="Course section"><option value="">All topics</option>${units.map(([label],i)=>`<option value="${i}">${label}</option>`).join('')}</select></div><p id="noMatch" hidden>No matching lessons. Try a broader term.</p>`+
 order.map((j,pos)=>`<details data-chapter="${j}" ${chapterOf(n)===j?'open':''}><summary><svg viewBox="0 0 400 600">${art(thumbs[j]||[...course[chapterIds(j)[3]].base,...pathsOf(course[chapterIds(j)[3]])],'#3655b0',14)}</svg><div><div class="tag">Chapter ${pad(pos)}</div>${chapters[j]}</div><small>${chapterIds(j).filter(isDone).length} / ${chapterIds(j).length}</small>${icon('chevron-down')}</summary>`+
 chapterIds(j).map(i=>{
  const l=course[i],s=data.lessons[i]
  const status=isDone(i)?'Complete':s&&(!l.cumulative||s.regions)?new Set(s.history.filter(a=>!a.oldReview).map(a=>a.i)).size+' / '+(sets[i].length+(pools.get(i)?sets[i].filter(t=>t[2].delayed).length:0)):l.cumulative?sets[i].length+' studies':i===n?'Up next':''
  return `<button class="item ${i===n?'current':''}" data-id="${i}"><span>${l.views&&l.chapter==null?"★":numberOf(i)}</span>${l.views&&l.chapter==null?"Chapter project · ":""}${l.name}<small>${status}</small>${icon(isDone(i)?'circle-check':'chevron-right')}</button>`
 }).join('')+'</details>').join('')
 by('home').insertAdjacentHTML('afterbegin','<a href="./" style="display:inline-block;padding:12px 0 20px;color:inherit;text-decoration:none;font-weight:600">‹ &nbsp; Learn Everything</a>')
 deviceMenu()
 by('library').onclick=studyLibrary
 const favorites=Object.keys(data.stars||{}).filter(k=>recallBank.has(k)&&data.stars[k])
 if(favorites.length){
  const stars=document.createElement('button')
  stars.className='daily';stars.textContent='★ Starred recall · '+favorites.length
  stars.onclick=()=>{
   popup('Starred recall','<p>Each starred exercise has five times its usual chance of appearing. Tap to unstar.</p><div id="stars"></div>',[['Close']])
   for(const key of favorites){
    const b=document.createElement('button')
    b.textContent='★ '+revisit(key)[0]
    b.onclick=()=>{
     delete data.stars[key]
     localStorage.setItem('drawingCourse',JSON.stringify(data,db?progressOnly:null))
     b.remove();stars.textContent='★ Starred recall · '+by('stars').childElementCount
     if(!by('stars').childElementCount){modal.close();stars.remove()}
    }
    by('stars').append(b)
   }
  }
  $('.hero').append(stars)
 }
 const due=dueStudies()
 if(due.length){
  const button=document.createElement('button')
  button.className='daily'
  button.innerHTML=icon('rotate-ccw')+'Daily recall · '+due.length+' due'
  button.onclick=()=>{daily=due;nextDaily()}
  $('.hero').append(button)
 }
 by('home').querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>openLesson(+el.dataset.id))
 function filter(){
  const query=by('search').value.trim().toLowerCase()
  const group=units[by('filter').value]?.[1]||order
  let count=0
  document.querySelectorAll('details').forEach(el=>{
   const j=+el.dataset.chapter
   let hits=0
   el.querySelectorAll('button').forEach(btn=>{
    const item=course[btn.dataset.id]
    const searchable=[chapters[j],item.name,item.why,...applications[btn.dataset.id].map(a=>a.label),...item.steps.map(s=>s.text)].join(' ').toLowerCase()
    btn.hidden=!group.includes(j)||!searchable.includes(query)
    if(!btn.hidden)hits++
   })
   el.hidden=!hits
   el.open=!!query||j===chapterOf(n)
   count+=hits
  })
  by('noMatch').hidden=count>0
 }
 by('search').oninput=by('filter').onchange=filter
 icons();window.scrollTo(0,0)
}
// A demonstration and its exercise are independent stops in reading order.
function sections(){
 return tasks.flatMap(([label,,info],index)=>{
  const memory=tasks[index][4]==='memory'&&!info.pending
  const draw={index,phase:'draw',label:memory?recallDescription(info.source??id,info).title:label,kind:info.heading}
  return info.teach?[{...draw,phase:'teach',kind:'Watch'},draw]:[draw]
 })
}
function currentSection(list){
 if(!task&&state.phase==='done')return list.length
 return list.findIndex(s=>s.index===state.index&&s.phase===(state.phase==='teach'?'teach':'draw'))
}
function syncNav(){
 by('lessonNav').hidden=!!daily||review
 if(daily||review)return
 const list=sections(),pos=currentSection(list)
 const reached=state.complete?list.length:pos+Number(state.phase==='graded')
 state.unlocked=Math.max(state.unlocked??0,reached)
 by('prevSection').disabled=pos<=0
 by('nextSection').disabled=pos>=state.unlocked||pos===list.length
}
function goSection(pos){
 const list=sections()
 if(active!=null||daily||review||pos<0||pos>state.unlocked||pos>list.length)return
 if(pos===currentSection(list))return
 if(task&&state.phase==='draw')draft()
 if(state.draft)(state.parked??={})[state.index]=state.draft
 state.draft=null
 if(pos===list.length)return overview()
 const target=list[pos]
 state.index=target.index
 state.phase=target.phase
 if(state.phase==='draw')restoreDraft()
 render()
}
function restoreDraft(){
 state.draft=state.parked?.[state.index]??null
 if(state.parked)delete state.parked[state.index]
}
by('prevSection').onclick=()=>goSection(currentSection(sections())-1)
by('nextSection').onclick=()=>goSection(currentSection(sections())+1)
by('sections').onclick=()=>{
 const list=sections(),pos=currentSection(list)
 popup('Lesson sections','<div class="sectionList">'+list.map((s,k)=>{
  const locked=k>state.unlocked
  return `<button data-stop="${k}" ${locked?'disabled':''} ${k===pos?'aria-current="step"':''}><small>${s.kind}</small>${s.label}${locked?icon('lock-keyhole'):k<state.unlocked?icon('check'):''}</button>`
 }).join('')+'</div>',[['Close']])
 modal.querySelectorAll('[data-stop]').forEach(btn=>btn.onclick=()=>{
  modal.close()
  goSection(+btn.dataset.stop)
 })
 icons()
 modal.querySelector('[aria-current]')?.scrollIntoView({block:'center'})
}
// A memory task can appear more than once in one lesson. Give identical
// targets a single stable key so repeats do not bias the sample.
const recallBank=new Map(),pools=new Map()
const earlier=[]
function registerRecall(i,active){
 if(active)pools.set(i,earlier.length)
 const seen=new Map()
 sets[i].forEach((t,k)=>{
  if(t[4]!=='memory')return
  const signature=t[3].join('|')+';'+t[2].base.join('|')
  if(!seen.has(signature)){
   const key=i+'-'+k
   seen.set(signature,key)
   if(active)earlier.push(key)
   recallBank.set(key,{i,t})
  }
  t[2].starKey=seen.get(signature)
 })
}
for(let i=projectStart;i<projectStart+51;i++)registerRecall(i,false)
for(const i of sequence)registerRecall(i,true)
function chooseRecall(i,previous,random=Math.random){
 const pool=earlier.slice(0,pools.get(i))
 const choices=pool.filter(key=>!previous.includes(key))
 const keys=choices.length?choices:pool
 const weight=k=>data.stars?.[k]?5:1
 let n=random()*keys.reduce((sum,k)=>sum+weight(k),0)
 return keys.find(k=>(n-=weight(k))<0)||keys.at(-1)
}
function revisit(key){
 const {i,t}=recallBank.get(key)
 const s=t[2],label=recallDescription(i,s).title
 return [label,'',{...s,source:i,starKey:key,teach:false,delayed:false,heading:'Earlier lesson'},t[3],'memory']
}
function lessonPlan(i,record){
 if(!pools.get(i))return sets[i]
 const result=[],indices=[]
 const previous=record.picks||{}
 sets[i].forEach((t,k)=>{
  indices[k]=result.length
  result.push(t)
  if(!t[2].delayed)return
  const key=previous[result.length]
  result.push(recallBank.has(key)&&earlier.indexOf(key)<pools.get(i)?revisit(key):
   ['Earlier lesson','',{heading:'Earlier lesson',pending:true},[],'memory'])
 })
 if(!record.mixed){
  // Old indices describe the core lesson before insertion of new slots.
  const map=k=>indices[k+([76,77,78,79].includes(i)?2:0)]??0
  record.index=map(record.index)
  for(const a of record.history)a.i=map(a.i)
  record.queue=record.queue.map(map)
  if(record.parked)record.parked=Object.fromEntries(Object.entries(record.parked).map(([k,v])=>[map(+k),v]))
  if(record.unlocked){
   const old=indices.filter((_,k)=>![76,77,78,79].includes(i)||k>=2)
   const nav=old.flatMap(k=>result[k][2].teach?[k,k]:[k])
   const index=nav[record.unlocked]
   record.unlocked=index==null?0:record.unlocked+index-old.indexOf(index)
   if([76,77,78,79].includes(i)&&index!=null)record.unlocked+=1
  }
 }
 record.mixed=true
 record.picks=previous
 return result
}
function resolveRecall(){
 if(!tasks[state.index]?.[2].pending)return
 const key=chooseRecall(id,Object.values(state.picks))
 state.picks[state.index]=key
 tasks[state.index]=revisit(key)
}
function paintStar(){
 const key=task[2].starKey
 const toggleStar=()=>{
  data.stars??={}
  if(data.stars[key])delete data.stars[key]
  else data.stars[key]=true
  paintStar();save()
 }
 for(const [i,b] of [by('starRecall'),by('starAfterCheck')].entries()){
  b.hidden=!key||Boolean(i)!==graded
  if(!key)continue
  const on=!!data.stars?.[key]
  b.textContent=on?'★ Starred':'☆ Star'
  b.setAttribute('aria-pressed',String(on))
  b.title=on?'Return to normal frequency':'Show five times as often'
  b.onclick=toggleStar
 }
}
function arrangeRegion(){
 const start=state.index+Number(graded||lines.length>0||state.history.some(a=>a.i===state.index&&!a.oldReview))
 const done=new Set(state.history.filter(a=>!a.oldReview).map(a=>a.i))
 const html=areas.map((name,area)=>{
  const ids=tasks.flatMap((t,k)=>t[2].area===area?[k]:[])
  if(!ids.length)return ''
  const next=ids.find(k=>k>=start&&!done.has(k))
  return '<button data-region="'+area+'" '+(next==null?'disabled':'')+'>'+name+' · '+ids.filter(k=>done.has(k)).length+' / '+ids.length+'</button>'
 }).join('')
 popup('Choose the next region','<p>Move a region to the front of your remaining studies. Your current drawing and scores stay in place.</p><div class="sectionList">'+html+'</div>',[['Close']])
 for(const button of modal.querySelectorAll('[data-region]'))button.onclick=()=>{
  modal.close()
  const area=+button.dataset.region
  const rest=tasks.slice(start)
  tasks=[...tasks.slice(0,start),...rest.filter(t=>t[2].area===area),...rest.filter(t=>t[2].area!==area)]
  state.regionalOrder=tasks.map(t=>sets[id].indexOf(t))
  if(start===state.index)render()
  else{save();by('result').textContent=areas[area]+' follows this study.'}
 }
}
function openLesson(i,restart=false){
 id=data.last=i;c=course[i];tasks=sets[i]
 const phase=tasks[0][2].teach?'teach':'draw'
 state=data.lessons[i]??={index:0,phase,history:[],queue:[],mixed:true}
 if(restart)state.picks={}
 tasks=lessonPlan(i,state)
 if(restart)delete state.regionalOrder
 if(c.cumulative&&Array.isArray(state.regionalOrder)&&new Set(state.regionalOrder).size===tasks.length&&state.regionalOrder.length===tasks.length&&state.regionalOrder.every(n=>Number.isInteger(n)&&tasks[n]))tasks=state.regionalOrder.map(n=>tasks[n])
 if(c.cumulative&&!state.regions){
  // Old review indices identify isolated drills. Archive those drawings
  // under nonnumeric keys so they never appear on a new pose.
  const old=Object.fromEntries(Object.entries(state.parked||{}).map(([k,v])=>['old'+k,v]))
  if(state.draft)old['old'+state.index]=state.draft
  for(const entry of state.history)entry.oldReview=true
  Object.assign(state,{regions:true,index:0,phase:state.complete?'done':phase,unlocked:0,queue:[],parked:old,draft:null,review:false})
 }
 if(restart){Object.assign(state,{index:0,phase,queue:[],draft:null,parked:{},review:false})}
 review=!!state.review
 by('home').hidden=true;by('studio').hidden=false
 if(state.phase==='done')return overview()
 if(state.phase==='graded')return advance()
 render()
}
function overview(){
 task=null;state.review=review=false
 state.phase='done';syncNav();save()
 by('work').hidden=true;by('teach').hidden=false
 by('progress').innerHTML='<small>'+c.name+'</small>Complete'+meter(1,1)
 const avg=state.history.filter(a=>!a.self&&!a.oldReview)
 const score=avg.length?Math.round(avg.reduce((sum,a)=>sum+a.value,0)/avg.length):0
 by('teach').innerHTML=`<div class="stage"><div class="viewLabel">${c.views?.at(-1).viewpoint||c.viewpoint}</div>${picture(c.views?.at(-1).paths||pathsOf(c),c.views?.at(-1).base||c.base)}</div><div class="notes"><div class="tag">${lessonLabel(id)} complete</div><h2>${c.name}</h2><p>${score}% average on graded drills</p><h3>${sequence.every(isDone)?'Course complete':'Next up · '+course[nextId()].name}</h3><p>Review your lowest scores whenever you like.</p><div class="row"><button id="review">Review drills</button><button class="primary" id="nextLesson">Next lesson ${icon('arrow-right')}</button></div></div>`
 if(state.project){
  const button=document.createElement('button')
  button.textContent='View saved character'
  button.onclick=()=>showArtwork(state.project.lines)
  by('teach').querySelector('.notes h3').before(button)
 }
 by('review').onclick=()=>{

  const latest=k=>state.history.findLast(a=>a.i===k)?.value??101
  review=state.review=true
  state.queue=tasks.flatMap((task,k)=>task[2].independent?[]:[k]).sort((x,y)=>latest(x)-latest(y)).slice(0,3)
  advance()
 }
 by('nextLesson').onclick=()=>sequence.every(isDone)?home():openLesson(nextId())
 icons()
}
// Keep orientation labels outside the paths used for tracing and scoring.
function sideMarks(s){
 if(!s||s.label==='Compare both')return ''
 const flip=/^(Back|Rear)/.test(s.viewpoint)
 const pair=viewText(s).startsWith('Their ')||id===61&&s.original===undefined
 const tag=(x,y,name)=>'<text class="sideMark" x="'+x+'" y="'+y+'">'+name+'</text>'
 let html=pair?tag(36,24,flip?'Left':'Right')+tag(364,24,flip?'Right':'Left'):''
 if((s.source??id)===61){
  const main=s.original!==undefined,right=s.side==='Right hip'
  const mark=(name,x,y,tx,ty)=>'<g class="hipLandmark"><line x1="'+x+'" y1="'+y+'" x2="'+tx+'" y2="'+(ty-4)+'"/><circle cx="'+x+'" cy="'+y+'" r="4"/>'+tag(tx,ty,name)+'</g>'
  if(main){
   html+=mark('Pelvis rim',194,84,128,44)+mark('Socket',190,144,52,253)+mark('Hip bump',264,182,346,119)
  }else{
   html+=mark('Socket',right?123:277,201,200,309)+mark('Hip bump',right?73:327,234,right?56:344,297)
  }
 }
 return html?'<g class="sideMarks" pointer-events="none">'+html+'</g>':''
}
function picture(paths,base=c.base,animate=false){
 if(c.cumulative)return '<span class="figure"><svg viewBox="0 0 400 600"><g class="ink">'+art(paths,'#376be3',2.4)+'</g>'+sideMarks(task?.[2])+'</svg></span>'
 const image=(task?task[2].photo:[8,32,35].includes(id))?'<img src="pose.png" style="opacity:.76" alt="Dancer in a lunge">':''
 return `<span class="figure">${image}<svg viewBox="0 0 400 600"><g transform="${task?.[6]?'translate(400 0) scale(-1 1)':''}">${task?.[2].extra?'':toneExample()}${studyUnderlay(task?.[2],base,true)}${animate?art(paths,'#b6c5f5',4):''}<g class="ink">${art(paths.flatMap(path=>path.split(/(?=M)/)),'#2554f6',5)}</g></g>${badges(paths,task?.[6])}${sideMarks(task?.[2])}</svg></span>`
}
// Number the start of each continuous path. Search nearby space for the label
// so paths sharing a corner can still be identified separately.
function badges(paths,mirror=false,symbols=null,active=paths.length){
 const samples=[],placed=[]
 const starts=paths.map((d,index)=>{
  const p=document.createElementNS('http://www.w3.org/2000/svg','path')
  p.setAttribute('d',d)
  const len=p.getTotalLength()
  const at=t=>{
   const {x,y}=p.getPointAtLength(t*len)
   return {x:mirror?400-x:x,y}
  }
  for(let j=0;j<=24;j++)samples.push(at(j/24))
  return at(index<active?0:.46)
 })
 return starts.map(({x,y},i)=>{
  let best=Infinity,bx,by
  for(const r of [24,38,55,74,96,119])for(let k=0;k<16;k++){
   const a=k*Math.PI/8
   const u=x-r*Math.cos(a),v=y-r*Math.sin(a)
   if(u<17||u>383||v<17||v>583)continue
   let cost=r
   for(const q of placed)if((u-q.x)**2+(v-q.y)**2<34**2)cost+=1000
   for(const q of samples)if((u-q.x)**2+(v-q.y)**2<19**2)cost+=20
   if(cost<best){best=cost;bx=u;by=v}
  }
  placed.push({x:bx,y:by})
  return '<g class="badge" data-number="'+(i+1)+'"><line x1="'+x+'" y1="'+y+'" x2="'+bx+'" y2="'+by+'" stroke="currentColor" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="currentColor"/><circle cx="'+bx+'" cy="'+by+'" r="15" fill="currentColor" stroke="white" stroke-width="2"/><text x="'+bx+'" y="'+(by+6)+'" text-anchor="middle" fill="white" font-size="18" font-weight="700">'+(symbols?.[i]??i+1)+'</text></g>'
 }).join('')
}
// Links are scoped to one demo. A stroke range refers to its existing numbered
// paths. A coordinate marks a landmark on the 400 x 600 study, not a new stroke.
const studyLinks=`
0 upper end:304,134|straight stroke:1
0.1 top:152,112|right:266,302|C curve:1
1 center:200,186|starting point:200,89|circle:1
1.1 height:1
2 four lines:1|broad on top:200,130
2.1 smaller shape:1|strip of air:200,329
3 small square:1
3.1 tall shape:1
4 nearer vertical edge:240,322|top and bottom edges:1
4.1 second set of edges:1-2|upright edges:325,255
5 both ovals:1-2|lower opening:200,427
5.1 widest point:106,152|straight edge:1-2
6 band:1|ball:200,168
6.1 upright stripe:1|crossing:272,335
7 large wrist opening:1
7.1 far rim:1|near one:161,243
8 crown:340,158|hips:160,284|back toes:14,520|movement guide:1
8.1 raised hand:47,50|shoulders:219,160|low hand:382,424|long bow:1
8.2 knee:284,362|front foot:269,517|rear heel:15,490
9 hip:172,278|planted foot:163,529|support:1
9.1 other knee:294,411|toe contact:282,532
10 two points:1|supporting leg:145,275
10.1 shoulder line:1|right:2|opposite side:3
11 leading heel:2|trailing toes:1|floor:189,532
11.1 opposite arm:2|elbows:96,227
12 head:1|soles:164,555|hip joint:2
12.1 leg:5-6|knee:170,425|wrists:3-4
13 egg shape:1|waist:190,338
13.1 short tilted box:1|egg:190,225
14 center seam:1|rib cage:110,225
14.1 lower seam:1|flexible waist:2-3
15 chest:1|hips:2
15.1 upper legs:1-2|knees:286,397
16 notch:200,201|shallow curves:1-2
16.1 deltoid:1-2|upper arm:76,284
17 chest:1|breastbone:197,204|upper arm:73,203
17.1 back muscle:1|waist:251,403
18 shoulder:117,113|front:1|elbow:108,350
18.1 forearm:1|elbow:108,350|wrist:322,224
19 broad thigh:1|kneecap:2
19.1 both sides:1|ankle:195,519
20 ball:1|chin:200,451
20.1 jaw corners:1|chin:200,451|middle line:2
21 eyes:1-2
21.1 nose base:1|lip seam:2|chin:200,451
22 center:1|nose:2|cheek on the right:141,319
22.1 far eye:2|bridge of the nose:271,294
23 upper and lower lid:1|iris:2
23.1 inner end:309,225|lower lid:2
24 tilted box:1|knuckles:172,206|wrist:176,388
24.1 triangle:1|palm:176,289
25 little finger:54,121|middle finger:184,43|index:229,65|uneven arc:1
25.1 dividing lines:1-3|knuckles:170,207
26 ankle:166,173|top:1|big toe:341,354
26.1 inner edge:1|heel:96,388|ball:263,387
27 short box:1|front face:184,276
27.1 two short edges:1-2|knuckles:184,276
28 neck opening:199,143|sleeve:1-2
28.1 sides:1|armpits:122,220|bottom:200,477
29 left waist:288,363|long creases:1-2
29.1 pull:288,363|small zigzags:1
30 long outer edge:1|knee:322,290
30.1 inside edge:1|small folds:2|cuff:152,496
31 two front edges:1-2|shirt hem:200,477
31.1 angular flaps:1-2|pointed ends:156,351
32 highest hand:47,50|lowest foot:279,526|vertical:1|back toes:14,520
32.1 sweep:1|bent leg:2|empty space:189,435
33 short jacket:1|hem:206,263
33.1 diagonal strap:1|small pouch:2
34 head:1|hips:161,299
34.1 front knee:1|arms:3-4|torso:221,192
35 three most useful lines:1-3|contact points:14,520
35.1 chest:1|pelvis:2|tight waist:152,281
36 two bands:1-2|jaw:187,225
37 long neck muscle:1-2|breastbone:215,412
38 small shield:1|bottom edge:2
39 collarbones:1|small dip:215,412
40 ridges:1-2|shoulder tips:66,161
41 lower tip:154,306|shoulder blade:1-2|spine:200,267
42 broad kite:1|middle back:198,347
43 blue blade:1|resting outline:246,306|bottom tip:307,274
44 central bar:1|upside-down V:2
45 paired bands:1-2|waist:200,427
46 shallow curves:1-3
47 diagonally:1-4|ribs:103,314
48 upper attachments:1-2
49 lower curves:1-2
50 seam:1-2
51 blue contour:1-2|resting one:269,320
52 armpit:78,202|lower spine:190,443|pulling muscles:1-2
53 slim channel:201,271|muscle columns:1-2
54 curved top edges:1-2
55 two back dimples:1|low middle point:200,505
56 rounded belly:1|elbow:157,269
57 back:1|elbow:137,277
58 thumb side:247,331|bridge:1
59 two guide lines:1-2
60 pelvis:190,144|bony bump:264,182|knee:203,459
61 fan:1|rim of the pelvis:194,83|outside hip bump:264,182|round socket:190,144
62 narrow ribbon:1-2|inner knee:159,470
63 teardrop:1|kneecap:210,461
64 broad upper edge:1|bottom point:194,242
65 bump:184,274|hard front ridge:1
66 calf masses:1-2|low points:207,412
67 short cable:1-2|heel:193,511
68 soft arc:1|waist:98,319
69 short curved folds:1-2
70 underside:1|seat:2
71 angular turn:1|hip point:145,398|longer curve:2
72 broad frame:2-3|hips:193,330
73 hip line:3|figure:1-7
74 larger head:1|shorter limbs:5-6
75 forward head:1|rounded upper back:2
76 shelf:1
77 angled openings:1-2|bridge:200,273
78 ledge:1-2
79 hinge:96,293|corner:118,369|chin:200,431
80 eye line:1|plane underneath the jaw:2-3
81 eye band:1|crown:200,97
82 eye band:2|center line:1
83 front edge:1|near ear:2
84 outer rim:1|lobe:178,436
85 inner edge:1|upper rim:189,117
86 Y-shaped ridge:1-2|lower stem:218,386|rim:285,177
87 bowl:1|small flap:2
88 highest point:180,242|upper lid:1
89 lower lid:1|shelf:2
90 iris:1|upper lid:200,240|pupil:2
91 small corner:1|lashes:2-4
92 irises:1-2
93 pupils:1-2
94 fold:1-2
95 small white shapes:1-2
96 long wedge:1|tip:197,360
97 tip:1|central notch:197,360
98 wings:1-2|tip:197,360
99 curved openings:1|central divider:196,404
100 broken wave:1|corners:351,302
101 two peaks:1|shallow groove:2-3
102 lower lip:1|short shadow:2
103 curved band:1|edges:2-3
104 mouth corners:3|lower lid:1-2
105 inner brows:1-2|mouth:3
106 brows:1-2|lower lids:3-4|mouth:5
107 brows:1-2|mouth:5
108 brows:1-2|mouth:3
109 upper lip:3|wrinkles:1-2
110 brow:1|mouth:3
111 worried brows:1-2|pressed lips:5|chin:6
112 widest skull point:76,276|jaw corners:1-2
113 brow height:1-2|mouth angle:3
114 nose:200,341|mouth corners:1-2
115 short creases:3-6|longer curve:1-2
116 temples:1|central dip:198,169
117 skull:200,97|roots lift:1
118 swirl:229,87|part:1
119 root:204,84|tips:1
120 long taper:1|inner line:2
121 long S:1
122 ribbon:1
123 turns:1|end:182,407
124 uneven clusters:1
125 two ropes:1-2
126 broad lobes:1-4|center seam:203,307
127 strands:1-2|tie:282,101|free mass:3
128 tie:289,138|tail:1
129 free ends:1-2
130 nose:200,344|mouth corners:1-2
131 jaw:200,450|chin mass:1
132 rounded pad:1|wrist:193,387
133 smaller cushion:1
134 broken arcs:1-2
135 forearm:1-2|wrist crease:3
136 three sections:1|joints:2-3
137 both ends:1|fingertip:199,93
138 broken lines:1-4
139 faint edges:1-2
140 fingertip pads:1-2|small window:174,255
141 finger bands:3-5|handle:1-2
142 knuckles:1|thumb:2
143 fingers:1|thumb:355,202
144 inner ankle:1|outer one:2
145 toes:2-5|sloped arc:1
146 shoe:1|heel:106,418
147 heel:86,241|sole:1|ball:2|toe box:329,440
148 legs:1-2|heel:303,525|trailing heel:74,499
149 planted knee:1|free knee:2|sole:329,525
150 planted foot:1|other knee:2
152 legs:1|arms:2
153 hip:203,267|knee:144,399|ankle:93,488|arms:2
154 legs:1-2|torso:187,225
155 joints:1|forward:2
156 palms:337,190|rear heel:49,520|leaning torso:2
157 handhold:2|feet:3
158 bag:3|carrying hand:295,397|torso:1
159 shoulder line:1|hips:2|striking arm:367,185
160 curved path:1|elbow:193,346
161 equal moments:2-7|path:1
162 central anchor:202,156|loose end:2-3
163 large overshoot:1|resting height:355,308
164 rectangle:1|two groups:2
165 strip:1|five steps:2-5
166 parallel strokes:1-8
167 second family:4-6|first:1-3
168 border:1|lamp:65,103
169 darker band:1|shadow edge:237,318
170 dim strip:1
171 bright patch:1
172 guide rays:1-2|small light:40,73
173 dark accent:1-2
174 soft border:1-2
175 selected boundaries:1-2
176 brow shelf:1-2
177 wedge:1|nose:205,291
178 light triangle:1|far eye:259,269
179 nose:1|chin:2
180 soft bands:1-3
181 uneven band:1-2
182 dark reflections:1-2|white strips:184,217
183 fabric panels:1-2
184 upper contour:1-2
185 tip:1|nostril accent:2
186 seam:1-2|corner:271,371
187 body:1|head:200,219|feet:2-3
188 middle:1
189 rear contour:2|front one:1|junction:3
190 dark shapes:1-2
191 page:1|gray:2|black:3
192 lines:1-5
193 lines:1-6|center:207,295
194 traveling form:1|leading edge:346,291
195 narrow spikes:1|contact point:207,299
196 horizon:1|distant figure:4-5
197 horizon:1|forms:2
198 horizon:1|shoulders:2
199 two silhouettes:1-2|eye levels:3
200 upper right:272,196|upper left:106,196|down:4-5
201 space:1|tail:261,313
202 diagonal costume strap:3-4|two panels:1-2
203 preparation:1|action:2|reaction:3
`.trim().split('\n').reduce((links,line)=>{
 const key=line.split(' ')[0]
 links[key]=line.slice(key.length+1)
 return links
},{})
const frameLinks=[
 'knee:252,388|opposite arm:297,208|other heel:45,319',
 'hip:193,316|free knee:179,433|sole:237,526',
 'hip:186,292|toe:128,526|opposite thigh:252,300',
 'trailing shin:66,304|leading leg:292,314'
]
const variantLinks={
 0:['last sweep:3|curves:1-2','opposite bends:1|corner:198,280'],
 1:['width:1-3|rim:200,449','oval:1'],
 2:['waist gap:200,304|lower block:2','upper block:1|waist:204,294'],
 3:['square:1|second shape:2','ruler:1|lower strip:2'],
 4:['nearest upright edge:148,333|right face:2','bottom:2|nearest corner:211,334'],
 5:['openings:1-2|side lines:3-4','openings:1-2|side lines:3-4'],
 6:['center line:1|horizontal band:2','middle of the band:2|crossing:230,225'],
 7:['large opening:1|far rim:2','small end:2|large one:1'],
 8:['back foot:378,512|planted knee:3','long sweep:1|bent leg:3'],
 9:['straight leg:1|free knee:2','loose foot:2|support leg:1'],
 10:['left shoulder:283,188|waist:3-4','slopes:1-2'],
 11:['one ankle:187,528|free foot:2','leading leg:1|opposite arm:3'],
 12:['larger ruler:1|hips:6','head unit:1|hips:6'],
 13:['egg:1|high hip:119,308','pelvis:2|chest:1'],
 14:['upper seam:1|pelvic seam:2','both centers:1-2|waist:3-4'],
 15:['shins:1-2|ankle:293,529','arm tubes:1-2|elbow:96,227'],
 16:['collarbone:1|cap:3','shoulder cap:3|raised arm:379,152'],
 17:['front fold:1|side:2','arms:1-2'],
 18:['inner edge:1|outside point:108,329','forearm:2|upper arm:1'],
 19:['thigh:1|shin:2','supporting leg:1|loose one:2'],
 20:['jaw edges:1|center:200,457','chin:200,447|lower face:1'],
 21:['nose:1|lips:2','tip:176,368|mouth:2|chin:200,451'],
 22:['front contour:1|nose:345,316','near ear:2|cheek:1'],
 23:['brows:1-2|mouth:3','brows:1-2|lips:3'],
 24:['thumb:1|wrist:238,381','wedge:1|end plane:2'],
 25:['finger group:2|index finger:1','one finger:1|lower fingers:2'],
 26:['toes:336,332|sole:2','heel:79,175|sole:2'],
 27:['thumb:1|knuckle edges:156,278','heel of the hand:1|wrist:2'],
 28:['sides:1|hem:200,439','shoulders:51,174|sides:1'],
 29:['long creases:1-2|right shoulder:125,127|short folds:3','shoulders:113,133|nested arcs:1-3'],
 30:['vertical edges:1|material:2','outside:1|folded side:166,256'],
 31:['jacket edges:1-2|hem:200,477','diagonal:1'],
 32:['shoulder slope:1|hip width:2','egg:1|block:2'],
 33:['jacket:1|pouch:2','pouch:3|strap:2'],
 34:['foot:322,516|chest:1','head:235,114|foot:247,518|free knee:2'],
 35:['loose shirt:1|hem:2','leg shapes:1-2|triangle:185,447']
}
const cueColors=['#244ed4','#ad3d17','#007364','#8434b2','#a52c60','#655300']
// Corresponding landmarks on the two applications of each study.
const comparisonPoints=`
36 jaw:187,225|upper band:201,286/201,193
37 ear:279,182/123,181|chest:175,403/236,401
38 jaw:187,225|throat:209,298/211,261
39 neck dip:200,209/248,209|point of the V:200,332/247,330
40 slope:103,147/82,188|spine:200,209
41 two corners:151,308/113,289
42 neck:200,121|shoulder slope:116,169/117,115
43 hand:372,167/286,40|lower tip:268,294/312,245
44 arch:159,261/241,261|hip:121,427/279,427
45 length:200,378|width:157,337/146,378
46 center break:200,354/222,362
47 flank:127,368/273,368|diagonal:222,383/178,383
48 gap:157,207/243,207
49 upper attachment:84,208|lower curve:138,351/138,282
50 garment seam:132,222/132,289
51 raised shoulder:102,148/86,103|neckline:195,215/174,190
52 armpit:46,151/40,93|waist:157,432/187,446
53 groove:200,282
54 crest:140,435/259,401|belt:199,482/197,478
55 middle point:168,505/206,503|top edge:170,450/207,446
56 belly:168,188/163,219
57 elbow:125,303/125,318
58 wrist:251,110/259,428
59 thumb:303,405/282,424
60 knees:146,468|hip sockets:85,151/139,151
61 planted leg:100,353/300,353|hip bump:73,234/327,234
62 outside hip:297,104/297,104|inner knee:78,409/295,421
63 kneecap:291,365
64 top edge:188,215/195,183
65 ankle:183,510/287,505
66 inner bulge:126,393/126,349
67 heel:200,513/206,452|floor:245,521
68 lowest point:200,422/174,447
69 creases:183,369/139,348
70 contact:200,493/200,451
71 hip:144,398
72 head:200,98|shoulder width:109,179/145,179
73 waist:200,259/200,343|wrist:107,316
74 floor:105,522/290,522
75 head:198,100/251,136|hips:195,316/183,325
76 bend:200,233/200,242
77 hollow:136,269|eyeball:135,275
78 cheek ledge:126,296/152,343
79 hinge:117,243|chin:279,402/231,465
80 underside:200,392/200,381
81 eye band:200,270/200,317|crown:200,97
82 mouth line:3|eye band:2
83 ear:131,282/88,279|silhouette:91,213/80,244
84 bottom join:122,365/137,369
85 outer edge:189,117
86 fork:189,237/198,241
87 bowl:200,310/169,309|flap:152,339/157,332
88 upper lid:200,288/200,344
89 lower curves:200,341/200,362
90 pupil:200,288/200,291
91 lid:292,264/282,314
92 irises:65,281/90,313
93 nose:200,307
94 fold:88,255/117,225
95 light:96,284/108,285
96 tip:245,358/309,309
97 bridge:195,202
98 near one:119,348/155,328
99 divider:198,369/197,416
100 seam:199,305/196,319
101 groove:242,219/159,219
102 shadow:201,391/205,401
103 teeth:200,329
104 cheek:145,286/146,300
105 inner ends:175,225/181,205|mouth:200,395/200,380
106 brows:179,248/183,265|mouth:200,394/200,397
107 brows:135,208/140,175|chin:200,452
108 mouth:200,392/200,390
109 nose:199,329|corner:187,371/164,351
110 raised brow:264,196|mouth:252,394/274,365
111 chin:200,402/200,404|lips:198,388/198,380
112 chin:199,455/200,454
113 center line:200,263|slope:204,385/192,385
114 cheek:145,363/119,367
115 corner:104,281/103,283
116 center:198,180/199,188|temple corners:118,197/111,157
117 skull:200,97|crown:198,87/205,37
118 part:117,177/283,177
119 spikes:161,213/151,249
120 shoulder:202,337
121 turns:230,317/219,240
122 hidden edge:141,263/144,189
123 turns:140,181/185,220
124 skull:200,97
125 tip:165,450/202,506
126 center seam:221,299/218,311
127 tie:222,90/310,295
128 tie:284,146|tail:368,354/41,124
129 tips:378,103/363,302
130 groove:198,346
131 chin:200,469/221,495
132 thumb:226,206/100,238
133 thumb:228,289
134 arcs:162,242/178,287
135 wrist:179,392
136 last one:271,167/301,249
137 nail:201,135/239,149
138 joint:205,213/205,237
139 wrist:171,424/230,423
140 gap:220,209/233,202
141 cylinder:192,133/196,133
142 thumb:177,257/187,254
143 thumb:354,227/312,239
144 inner ankle:159,251/141,255
145 leading tip:157,477/198,447
146 heel:88,405|forefoot:343,361/343,419
147 sole:257,440/332,440
148 heel:263,525/316,525|hips:193,289/192,316
149 front ankle:278,525|hip:192,297/189,349
150 planted leg:176,419/164,419
151 lean:201,216/234,214|knee:286,351/305,272
152 arms:128,317/46,308
153 push:209,519/103,519
154 hip:143,245/157,263
155 hips:121,371/184,295
156 rear foot:154,520/30,520
157 rope:353,283/353,268
158 case:281,422/283,430
159 shoulder angle:142,211/130,139|hips:185,309/181,307
160 pivot:193,332
161 gaps:279,300/179,300
162 knot:201,162
163 peak heights:101,248/99,194
164 outer edge:324,263
165 divisions:200,254/196,257
166 light:110,225
167 shaded part:199,312
168 boundary:165,294/199,365
169 shadow band:144,310/187,311
170 underside:195,416
171 reflection:149,222/165,187
172 source:144,61/37,202
173 heel:95,377|ball:269,377
174 soft edge:300,311/331,311
175 collar:148,254/197,357
176 shadow depth:147,254/147,280
177 projection:230,348/275,363
178 patch:261,303/263,301
179 nose:197,284/172,287
180 cheek:146,298/-|nose:-/196,279
181 highlight:193,176/193,202
182 reflection:164,278/201,278
183 overlap:169,234
184 upper edge:135,229/133,240
185 tip:335,318/266,327
186 corners:141,388/135,360
187 head:200,129|legs:181,404/158,308
188 tip:92,360/68,485
189 overlap:184,308
190 face:200,185
191 diagonal boundary:202,264/166,234
192 ends:102,334/193,277
193 invisible point:132,277/276,194
194 leading end:343,159/349,386
195 hit:202,305/198,291
196 horizon:180,217|feet:83,529
197 near end:191,504/196,507
198 shoulder plane:190,192/190,169
199 empty gap:198,233/196,226
200 wide lower panel:207,382/-|wide top panel:-/207,210
201 tail:87,363/321,359
202 pouch:264,393/136,393|shoulder:116,164/284,164
203 largest area:200,273/200,374
`.trim().split('\n').map(line=>line.slice(line.indexOf(' ')+1))

function cuePlan(s){
 if(s.cues)return s.cues
 if(id===13&&s.original===1)return 'top edge:1|bottom edge:2|both sides:3-4|egg:190,225'
 if(id===4&&s.original===0)return 'top and bottom edges:1-2|both sides:3-4|nearer vertical edge:240,322'
 // Authored cue numbers refer to the original outlines.
 return outlineCues(s).replace(/:(\d+)(?:-(\d+))?(?=\||$)/g,(ref,a,b)=>{
  const start=s.edgeRanges?.[a-1]?.[0],end=s.edgeRanges?.[(b||a)-1]?.[1]
  return start&&end?':'+start+(start===end?'':'-'+end):ref
 })
}
function outlineCues(s){
 if(s.frame!==undefined)return frameLinks[s.frame%4]+'|near leg:1|near arm:2'
 if(s.label==='Compare both'){
  const [a,b]=applications[id]
  return a.label+':1-'+a.paths.length+'|'+b.label+':'+(a.paths.length+1)+'-'+s.paths.length
 }
 if(s.original!==undefined)return studyLinks[id+(s.original?'.'+s.original:'')]||''
 const variant=applications[id].findIndex(item=>s.label===item.label)
 if(variant>=0&&id>=36&&comparisonPoints[id-36]){
  return comparisonPoints[id-36].split('|').map(pair=>{
   const [word,coords]=pair.split(':')
   const choices=coords.split('/')
   const target=choices[variant]||choices[0]
   return target==='-'?'':word+':'+target
  }).filter(Boolean).join('|')
 }
 return variantLinks[id]?.[variant]||''
}
// Measurements live in the demo's 400 × 600 coordinate system. Each entry
// names a phrase, a caption, its position, then one or more measured spans.
// A span is [x,y] for a dot, or [x,y,endX,endY,divisions] for a ruler.
const measures={
 '41':[['lower tip','Tips',200,341,[154,306],[246,306]]],
 '41a':[['two corners','At rest',200,345,[151,308,249,308],[151,308],[249,308]]],
 '41b':[['two corners','Wider',200,327,[113,289,287,289],[113,289],[287,289]]],
 '1':[['height','Height',347,186,[320,89,320,283]],['width','Width',200,324,[103,302,297,302]]],
 '1.1':[['same width','Same width',200,514,[103,186,103,422],[297,186,297,422],[103,490,297,490]]],
 '1a':[['width','Same width',200,519,[82,148,82,449],[318,148,318,449],[82,490,318,490]]],
 '2.1':[['strip of air','Gap',324,329,[274,310,274,348]]],
 '3':[['same distance','Equal',324,145,[128,95,128,195],[272,95,272,195]]],
 '3.1':[['one unit wide','1 unit',200,555,[150,532,250,532]],['three high','3 units',72,360,[117,210,117,510,3]],['one third up','⅓ up',330,410,[150,410,287,410],[250,410],[250,310]],['middle','½',327,360,[200,360,307,360]]],
 '3a':[['twice its height','2 units',330,368,[282,252,282,484,2],[282,106,282,222]]],
 '3b':[['Three squares','3 units',200,431,[53,406,347,406,3],[53,118,151,118]]],
 '5':[['middle','Axis',200,87,[200,110,200,490],[200,152],[200,427]]],
 '5.1':[['widest point','Widest',200,487,[106,152,294,152],[106,427,294,427]]],
 '5a':[['centered','Axis',200,71,[200,93,200,481],[200,142],[200,441]]],
 '6b':[['above center','Center',200,327,[200,300]]],
 '9':[['center of mass','Balance',96,250,[171,250,171,532],[171,250]]],
 '10':[['two points','Hips',200,334,[145,275],[251,304]]],
 '10.1':[['gap','Short',67,220,[91,171,91,275]],['opposite side','Long',337,222,[302,140,302,304]]],
 '11':[['length of the step','Step length',201,576,[96,554,306,554]]],
 '12':[['first tick','Top',42,30,[89,30,200,30]],['last tick','Floor',39,555,[89,555,200,555]],['halfway','½',347,293,[118,292.5,323,292.5],[290,30,290,555,2]],['seven and a half heads','7½ heads',81,466,[73,30,73,555,7.5]]],
 '12.1':[['middle','½ leg',325,425,[293,295,293,555,2],[170,425,293,425]],['wrists','Wrists',335,312,[130,312],[270,312]]],
 '12a':[['same height','Height',42,290,[74,30,74,555]],['larger ruler','1 head',317,79,[266,30,266,128]]],
 '12b':[['head unit','1 head',318,61,[263,30,263,92]],['crown and floor marks','Height',42,290,[74,30,74,555]]],
 '13':[['waist','Waist',314,338,[115,338,264,338]]],
 '13.1':[['top edge','Top',324,355,[278,355]],['bottom edge','Base',306,423,[253,423]]],
 '13a':[['close to the ribs','Gap',54,280,[86,256,86,308]]],
 '13b':[['oval’s center','Center',311,209,[211,209,264,209],[211,209]]],
 '20':[['top of the ball','Top',319,97,[200,97,276,97]],['chin','Chin',200,486,[200,451]]],
 '20.1':[['jaw corners','Turn',200,404,[98,372],[302,372]]],
 '21':[['middle','½',38,274,[56,97,56,451,2],[56,274,329,274]],['one eye width','1 eye',200,332,[169,301,231,301],[107,301,169,301]],['skull top','Top',86,97,[114,97,200,97]],['chin','Chin',86,451,[121,451,200,451]]],
 '21.1':[['one third down','≈ ⅓',321,384,[271,349,271,451,3],[200,384,271,384]],['eyes','Eyes',333,273,[169,273,231,273]]],
 '21a':[['distance','Gap',302,340,[264,319,264,360]]],
 '21b':[['room','Gap',300,424,[264,397,264,451]]],
 '72':[['broad frame','Width',200,151,[117,177,283,177]]],
 '72a':[['shoulder width','Width',200,204,[109,179,291,179]],['knees','Knees',200,448,[127,423,273,423]]],
 '72b':[['shoulder width','Width',200,204,[145,179,255,179]],['knees','Knees',200,448,[157,423,243,423]]],
 '73a':[['total height','Height',39,300,[75,59,75,525]],['wrist','Wrist',324,316,[107,316,293,316]]],
 '73b':[['total height','Height',39,300,[75,59,75,525]],['wrist','Wrist',324,316,[107,316,293,316]]],
 '74':[['height','4 heads',324,266,[271,78,271,452,4]]],
 '74a':[['head height','1 head',228,263,[166,223,166,303]],['coat','≈ 1½',228,380,[166,318,166,442,1.55]]],
 '74b':[['head height','1 head',169,99,[211,60,211,138]],['coat','≈ 3',161,273,[198,155,198,391,3]]],
 '88a':[['both corners','Corners',200,370,[62,307],[338,282]]],
 '88b':[['both corners','Corners',200,383,[62,307],[338,282]]],
 '112':[['widest skull point','Width',200,246,[76,276,324,276]],['jaw corners','¾ as wide',200,356,[107,383,293,383]]],
 '112a':[['temple width','Width',200,211,[79,245,321,245]],['turns','Jaw',200,357,[142,386,258,386]]],
 '112b':[['temple width','Width',200,211,[79,245,321,245]],['turns','Jaw',200,370,[91,399,309,399]]],
 '116a':[['temple corners','Temples',200,235,[118,197],[282,197]],['center','Center',200,149,[198,180]]],
 '116b':[['temple corners','Temples',200,139,[111,157],[289,157]],['center','Center',200,225,[199,188]]],
 '160':[['pivot','Pivot',193,387,[193,346]]],
 '161':[['equal moments','Time',203,368,[60,300],[74,300],[105,300],[164,300],[251,300],[344,300]]],
 '163':[['resting height','Rest',333,340,[36,308,355,308]]],
 '165':[['five steps','⅕',80,179,[50,199,350,199,5]]],
 '165a':[['fifths','⅕',67,133,[97,93,97,493,5]]],
 '165b':[['fifths','⅕',30,220,[57,188,111,515,5]]],
 '196':[['eye height','Eyes',200,185,[111,218],[273,218]]],
 '196a':[['eyes','Eyes',205,180,[83,217],[207,217],[303,217]]],
 '196b':[['eye marker','Lower',85,320,[83,217,83,292]]]
}
const projectMeasures={
 'Standing':[['two heads wide','≈ 2 heads',200,226,[98,180,302,180,2],[152,105,248,105]],['small gap','Gap',319,343,[256,334,256,352]]],
 'Front view':[['halfway mark','½',347,294,[70,294,322,294],[293,34,293,554,2]],['seven and a half times','≈ 7½',40,284,[69,34,69,554,520/70]]],
 'Three-quarter turn':[['center line','Chest',321,211,[249,193]],['belt center','Belt',96,288,[130,288,182,290]]],
 'Side stride':[['same height','Height',43,294,[78,34,78,554]]],
 'Waiting':[['a third of a head width','≈ ⅓',315,74,[247,110,276,110],[147,123,247,123,3]],['hip height','Hips',64,339,[101,339,154,339]],['head width','Width',197,39,[147,57,247,57]]],
 'Compact child':[['head heights','4 heads',325,317,[276,87,276,551,4]]],
 'Extended':[['two joints','Joints',316,266,[250,227],[256,305]]],
 'Value strip':[['five equal steps','⅕',72,166,[40,199,360,199,5]]],
 'Tiny hero':[['same height','≈ ½',351,289,[347,37,347,537,2]]],
 'Low camera':[['knees','Knees',200,464,[79,431],[135,431]],['same line','Knees',290,403,[279,431],[304,431]]],
 'High camera':[['horizon','Horizon',202,98,[24,63,376,63]]],
 'Facing us':[['throat','Throat',200,229,[200,272]]],
 'Arms down':[['ridges','Ridges',200,246,[160,224],[240,224]]],
 'Bearing weight':[['hip socket','Hip',205,144,[136,149]]],
 'Heel strike':[['ankle','Ankle',226,329,[117,338],[179,301]]],
 'Toe off':[['ankle marks','Ankle',280,238,[113,242],[215,245]]],
 'Speeding up':[['three positions','1 → 3',99,393,[62,185],[74,229],[124,317]]],
 'Stopping':[['two short steps','Return',307,377,[322,311],[309,326]]]
}
function guideSets(s){
 if(s.view)return [[projectMeasures[s.view]||[],null]]
 if(s.label==='Compare both')return ['a','b'].map((suffix,j)=>[measures[id+suffix]||[],j])
 const index=applications[id].findIndex(a=>a.label===s.label)
 const key=s.original!==undefined?id+(s.original?'.'+s.original:''):id+['a','b'][index]
 return [[measures[key]||[],null]]
}
function drawMeasure(svg,spec,ink,comparison){
 const [phrase,caption,x,y,...spans]=spec
 const group=document.createElementNS(svg.namespaceURI,'g')
 group.setAttribute('class','measure')
 group.setAttribute('aria-label',phrase)
 group.style.color=ink
 if(comparison!==null)group.setAttribute('transform','translate(104 '+(6+comparison*300)+') scale(.48)')
 let marks=''
 for(const [a,b,c,d,n=1] of spans){
  if(c===undefined){
   marks+='<circle cx="'+a+'" cy="'+b+'" r="5" fill="currentColor" stroke="white" stroke-width="2"/>'
   continue
  }
  const length=Math.hypot(c-a,d-b),dx=6*(d-b)/length,dy=6*(a-c)/length
  marks+='<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke-dasharray="4 4"/>'
  for(let i=0;i<=Math.ceil(n);i++){
   const t=Math.min(1,i/n),u=a+t*(c-a),v=b+t*(d-b)
   marks+='<path d="M'+(u-dx)+' '+(v-dy)+'L'+(u+dx)+' '+(v+dy)+'"/>'
  }
 }
 group.innerHTML='<g stroke="currentColor" stroke-width="1.8" fill="none">'+marks+'</g>'
 const label=document.createElementNS(svg.namespaceURI,'text')
 label.textContent=caption
 label.setAttribute('x',x)
 label.setAttribute('y',y+5)
 label.setAttribute('font-size',comparison===null?15:22)
 group.append(label)
 svg.append(group)
 return group
}
function connectText(s){
 const root=by('teach'),svg=root.querySelector('.stage .figure svg')
 const parts=[...root.querySelectorAll('.notes p')]
 const paths=[...svg.querySelectorAll('.ink path')]
 const badges=[...svg.querySelectorAll('.badge')]
 const numbers=[...root.querySelectorAll('.strokeList button')]
 const cues=[],rulers=[]
 const find=(phrase)=>{
  for(const p of parts){
   const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT)
   while(walker.nextNode()){
    const node=walker.currentNode
    if(node.parentNode!==p)continue
    const lower=node.data.toLowerCase(),needle=phrase.toLowerCase()
    for(let pos=lower.indexOf(needle);pos>=0;pos=lower.indexOf(needle,pos+1)){
     if(!/[a-z]/i.test(node.data[pos-1]||'')&&!/[a-z]/i.test(node.data[pos+phrase.length]||''))return {node,pos}
    }
   }
  }
 }
 function link(phrase,ref,explicit,measure=false){
  const match=explicit||find(phrase)
  if(!match)return
  const {node,pos}=match
  const point=measure||ref.includes(',')
  const [start,end=start]=ref.split('-').map(Number)
  if(!point&&(!start||end>paths.length))return
  const btn=document.createElement('button')
  btn.className='cue'
  const ink=cueColors[(point?cues.filter(q=>q.point).length+3:cues.filter(q=>!q.point).length)%cueColors.length]
  btn.style.setProperty('--cue',ink)
  const word=node.splitText(pos)
  word.splitText(phrase.length)
  const tag=document.createElement('span')
  tag.textContent=point?'':start===end?String(start):start+'–'+end
  btn.append(tag,word.data)
  word.replaceWith(btn)
  const cue={btn,ink,point,items:[]}
  cues.push(cue)
  if(measure){
   btn.classList.add('dimension')
  }else if(point){
   const [x,y]=ref.split(',').map(Number)
   const pin=document.createElementNS('http://www.w3.org/2000/svg','g')
   pin.setAttribute('transform','translate('+x+' '+y+')')
   pin.innerHTML='<circle r="12" fill="'+ink+'" opacity=".2"/><circle r="6" fill="'+ink+'" stroke="white" stroke-width="2.4"/>'
   svg.append(pin)
   cue.pin=pin
  }else{
   btn.dataset.start=start
   btn.dataset.end=end
   for(let i=start-1;i<end;i++){
    const p=paths[i]
    p.style.stroke=ink
    badges[i].style.color=ink
    numbers[i].style.setProperty('--stroke',ink)
    cue.items.push(p)
   }
  }
  btn.onclick=()=>{
   const selected=btn.getAttribute('aria-pressed')==='true'
   clearFocus()
   if(selected)return
   btn.setAttribute('aria-pressed','true')
   for(const p of paths){
    p.getAnimations().forEach(a=>a.cancel())
    p.style.opacity=point?'.55':cue.items.includes(p)?'1':'.16'
   }
   svg.querySelectorAll('.ink circle').forEach(el=>el.remove())
   for(const other of cues)if(other.pin)other.pin.style.opacity=other===cue?'1':'.18'
   for(const r of rulers){
    r.group.style.opacity=r.cue===cue?'1':'.12'
    if(r.cue===cue)r.group.classList.add('selected')
   }
   if(cue.pin){
    cue.pin.firstElementChild.animate([{r:'10px',opacity:.55},{r:'28px',opacity:0}],{duration:850,iterations:3})
    cue.pin.lastElementChild.setAttribute('r','9')
   }else if(!measure){
    let delay=0
    for(const p of cue.items){
     const len=p.getTotalLength(),duration=Math.min(1450,400+len*2)
     p.animate([{strokeDasharray:String(len),strokeDashoffset:len},{strokeDasharray:String(len),strokeDashoffset:0}],{duration,delay,fill:'both'})
     delay+=duration+90
    }
   }
   const strokeIndex=cue.items.length===1?paths.indexOf(cue.items[0]):-1
   root.querySelector('.strokeText').textContent=(strokeIndex<0?word.data:task[2].strokeNames[strokeIndex])+' · Tap again to show all'
   numbers.forEach((n,i)=>n.classList.toggle('currentStroke',cue.items.includes(paths[i])))
  }
  return cue
 }
 function clearFocus(){
  for(const {group} of rulers){group.style.opacity='1';group.classList.remove('selected')}
  for(const {btn,pin} of cues){
   btn.setAttribute('aria-pressed','false')
   btn.classList.remove('following')
   if(pin){
    pin.style.opacity='1'
    pin.firstElementChild.getAnimations().forEach(a=>a.cancel())
    pin.lastElementChild.setAttribute('r','6')
   }
  }
  for(const p of paths){
   p.getAnimations().forEach(a=>a.cancel())
   p.style.opacity='1'
  }
  root.querySelector('.strokeText').textContent='Tap a number to replay that stroke.'
  numbers.forEach(el=>el.classList.remove('currentStroke'))
 }
 root.clearFocus=clearFocus
 const plan=cuePlan(s)
 if(plan)for(const mapping of plan.split('|')){
  const [phrase,ref]=mapping.split(':')
  link(phrase,ref)
 }
 if(!cues.some(q=>q.items.length)){
  // In a single-form study the example name refers to the whole stroke set.
  const phrase=s.label
  const p=parts[0]
  const lead=document.createTextNode(phrase+' · ')
  p.prepend(lead)
  link(phrase,'1-'+paths.length,{node:lead,pos:0})
  if(s.frame===undefined)root.querySelector('h2').textContent=s.label===c.name?'Follow the strokes':c.name
 }
 for(const [guides,comparison] of guideSets(s)){
  for(const spec of guides){
   const phrase=spec[0]
   const cue=cues.find(q=>q.btn.lastChild.textContent.toLowerCase()===phrase.toLowerCase())||link(phrase,'',null,true)
   if(cue)rulers.push({cue,group:drawMeasure(svg,spec,cue.ink,comparison)})
  }
 }
}

function strokeControls(root){
 const paths=[...root.querySelectorAll('.ink path')]
 if(!paths.length)return
 const controls=document.createElement('div')
 controls.className='strokeControls'
 controls.innerHTML='<div class="strokeList" aria-label="Stroke order">'+paths.map((_,i)=>'<button type="button" aria-label="Replay stroke '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div><div class="strokeText">Tap a number to replay that stroke.</div>'
 if(root===modal)root.querySelector('.figure').after(controls)
 else root.querySelector('.notes .row').before(controls)
 controls.querySelectorAll('button').forEach((b,i)=>{
  b.title=task[2].strokeNames[i]
  b.setAttribute('aria-label','Replay stroke '+(i+1)+' · '+b.title)
  b.onclick=()=>demo(root,i)
 })
 root.querySelectorAll('.badge').forEach((badge,i)=>badge.onclick=()=>demo(root,i))
 if(root===modal)highlight(root,0)
}
function highlight(root,i){
 const paths=[...root.querySelectorAll('.ink path')]
 const path=paths[i]
 if(!path)return
 root.querySelectorAll('.cue[data-start]').forEach(btn=>btn.classList.toggle('following',i+1>=+btn.dataset.start&&i+1<=+btn.dataset.end))
 const label=task[2].strokeNames[i]
 const dir=path.getPointAtLength(Math.min(12,path.getTotalLength()*.15)),from=path.getPointAtLength(0)
 const angle=Math.atan2(dir.y-from.y,(dir.x-from.x)*(task?.[6]?-1:1))
 const direction=['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(4*angle/Math.PI)+8)%8]
 root.querySelectorAll('.strokeList button,.badge').forEach(el=>{
  const match=+(el.dataset.number||el.textContent)===i+1
  el.classList.toggle('currentStroke',match)
 })
 root.querySelector('.strokeText').textContent=(i+1)+' / '+paths.length+' · '+label+' · Start '+direction
}
// Coordinates on LadyofHats' 436 × 842 front skeleton, with its labels layer hidden.
const bodyRegions={
 ribs:['Rib cage',203,225,72,80,'The egg stands for the whole cage of ribs. Its top sits between the shoulders. Its wide lower end stops above the waist.'],
 pelvis:['Pelvis',203,370,76,51,'The short box connects the spine to the legs. Its top edge follows the two bony points at your belt line.'],
 waist:['Waist',203,314,57,22,'The gap between the ribs and pelvis shortens on the inside of a bend.'],
 neck:['Neck',203,135,26,20,'The neck connects the base of the skull to the shoulder line.'],
 shoulder:['Shoulder',283,168,34,30,'Follow the collarbone out from the center of the chest to the top of the arm.'],
 elbow:['Elbow',84,306,24,24,'The elbow is the hinge between the single upper arm bone and the two forearm bones.'],
 arm:['Upper arm',103,238,28,66,'Follow the bone from the shoulder to the elbow to place the upper arm.'],
 forearm:['Forearm',80,363,22,53,'Two bones run from the elbow to the wrist. They cross when the palm turns down.'],
 hand:['Hand',90,452,33,47,'The wrist leads into a fan of long palm bones. The fingers begin at the far end of that fan.'],
 thigh:['Thigh',157,495,34,94,'The thigh bone angles inward from the outside of the hip toward the knee.'],
 knee:['Knee',174,593,26,27,'The kneecap sits on the front of the joint where the thigh meets the shin.'],
 shin:['Lower leg',169,687,24,85,'Trace the larger shin bone from the knee down to the inner ankle.'],
 foot:['Foot',162,791,39,31,'The ankle sits near the back of the wedge. The toes spread across its wide front.'],
 skull:['Skull',203,73,39,56,'The rounded skull sits above the narrower jaw. The neck supports it from underneath.']
}
function shoulderGuide(s){
 const button=document.createElement('button')
 button.className='bodyGuide'
 const side=push=>{
  const outline=[oval(133,88,38,48),'M156 70L186 102L167 108 M124 135Q81 199 101 304L105 376L166 377L174 265Q196 205 149 135']
  const arm=push?['M148 180L228 178L318 166L319 129 M152 205L229 201L338 189V129H319 M340 60V384']:['M123 177L128 284L146 392L168 435L178 419L168 385L153 284L154 176']
  return '<svg viewBox="0 0 400 465" width="100%" aria-hidden="true">'+art(outline,'#65758a',6)+art(arm,'#254ac6',7)+'</svg>'
 }
 button.innerHTML=side(s.label===pushing.label||s.label==='Compare both')+'Side view'
 button.setAttribute('aria-label','Compare arm positions from the side')
 button.onclick=()=>popup('Where are the hands?',
  '<div class="projectGallery"><div><b>Resting</b>'+side(false)+'<p>Hands beside the thighs. Let both shoulders drop.</p></div><div><b>Pushing a door</b>'+side(true)+'<p>Palms straight ahead at shoulder height. Keep the hands the same distance apart as the shoulders.</p></div></div><p>Both drawings show the arm nearest you. In the back view, watch the two lower tips move away from the backbone.</p>',[['Close']])
 by('teach').querySelector('.notes p').before(button)
}
function bodyGuide(s){
 if(c.views)return
 if(id===41)return shoulderGuide(s)
 let key
 if(id===13)key=s.original===1||s.label==='Side bend'?'pelvis':'ribs'
 else if(id===12)key=s.original===0?'skull':'pelvis'
 else if(id===15)key='ribs'
 else if(id===19)key=s.original===1?'shin':'thigh'
 else if([10,16,40,41,42,43].includes(id))key='shoulder'
 else if([14,45,46,47,68,69].includes(id))key='waist'
 else if([17,28,39,44,48,49,50,51].includes(id))key='ribs'
 else if([54,55,61,70].includes(id))key='pelvis'
 else if([36,37,38].includes(id))key='neck'
 else if([18,58,59].includes(id))key=id===18&&!s.original?'elbow':'forearm'
 else if([56,57].includes(id))key='arm'
 else if([60,62,63].includes(id))key='thigh'
 else if([30,64].includes(id))key='knee'
 else if([65,66,67].includes(id))key='shin'
 else if([24,25,27].includes(id)||/\b(palm|knuckles?|fingers?|thumb|wrist)\b/i.test(c.name))key='hand'
 else if(id===26||/\b(foot|toes?|ankle)\b/i.test(c.name))key='foot'
 else if([20,21,22,76,77,78,79,80,81,82,83].includes(id))key='skull'
 if(!key)return
 const [name,x,y,rx,ry,description]=bodyRegions[key]
 const figure=`<span class="bodyMap"><span style="left:${100*x/436}%;top:${100*y/842}%;width:${200*rx/436}%;height:${200*ry/842}%"></span></span>`
 const button=document.createElement('button')
 button.className='bodyGuide'
 button.setAttribute('aria-label','Locate on the body · '+name)
 button.textContent=name
 button.onclick=()=>popup(name,`<div class="bodyDetail">${figure}<div><p>${description}</p><small>Front view · <a href="https://commons.wikimedia.org/wiki/File:Human_skeleton_front_en.svg" target="_blank" rel="noopener">Mariana Ruiz Villarreal</a> · Public domain</small></div></div>`,[['Close']])
 by('teach').querySelector('.notes p').before(button)
}
function demo(root=by('teach'),single=null){
 root.clearFocus?.()
 const paths=[...root.querySelectorAll('.ink path')]
 root.querySelectorAll('.ink circle').forEach(dot=>dot.remove())
 let delay=single===null?250:0
 paths.forEach((p,i)=>{
  p.getAnimations().forEach(a=>a.cancel())
  p.style.opacity=single===null||single===i?'1':i<single?'.45':'.12'
  if(single!==null&&single!==i)return
  const length=p.getTotalLength(),duration=Math.min(2900,850+length*3)
  p.animate([{strokeDasharray:String(length),strokeDashoffset:length},{strokeDasharray:String(length),strokeDashoffset:0}],{duration,delay,fill:'both',easing:'ease-in-out'})
  const dot=document.createElementNS('http://www.w3.org/2000/svg','circle')
  dot.setAttribute('r',9);dot.setAttribute('stroke','white');dot.setAttribute('stroke-width',3);dot.setAttribute('fill',p.style.stroke||'#2554f6')
  p.parentNode.append(dot)
  const frames=Array.from({length:101},(_,j)=>{const {x,y}=p.getPointAtLength(length*j/100);return {transform:'translate('+x+'px,'+y+'px)',opacity:j===100?0:1}})
  dot.style.opacity=0
  if(i===0||single!==null)highlight(root,i)
  const animation=dot.animate(frames,{duration,delay,easing:'ease-in-out'})
  animation.onfinish=()=>{
   if(!dot.isConnected)return
   dot.remove()
   if(single===null&&i+1<paths.length)highlight(root,i+1)
  }
  delay+=duration+230
 })
}

function projectPreview(s){
 const strip=document.createElement('button')
 strip.className='projectPreview'
 strip.setAttribute('aria-label','Compare finished drawings')
 const views=tasks.filter(t=>t[2].teach&&t[2].parts).map(t=>t[2])
 strip.innerHTML=views.map(v=>`<span class="${v.label===s.view?'present':''}"><svg viewBox="0 0 400 600">${studyUnderlay(v)}${art(v.paths,'currentColor',11)}</svg>${v.label}</span>`).join('')
 strip.onclick=()=>{
  popup(c.name,'<div class="projectGallery">'+views.map(v=>`<div><b>${v.label}</b>${v.label===viewText(v)?"":" · "+viewText(v)}<svg viewBox="0 0 400 600">${studyUnderlay(v)}${art(v.paths,'#2451d9',5)}${sideMarks(v)}</svg><button class="referenceLabels">Line labels</button><p>${v.why}</p></div>`).join('')+'</div>',[['Close']])
  modal.querySelectorAll('.referenceLabels').forEach((button,k)=>button.onclick=()=>{
   modal.close()
   lineKey(views[k],strip.onclick)
  })
 }
 by('teach').querySelector('h2').after(strip)
}
function reasonFor(s){
 return s.why||(s.original?connections[id]:c.why)
}
function render(){
 resolveRecall()
 task=tasks[state.index]
 syncNav()
 by('teach').scrollTop=0
 const s=task[2]
 step=s.original??0
 const teaching=state.phase==='teach'
 by('teach').hidden=!teaching;by('work').hidden=teaching
 const progress=review?'Practice · '+(state.queue.length+1)+' left':(state.index+1)+' / '+tasks.length
 by('progress').innerHTML='<small>'+c.name+'</small> '+progress+meter(state.index+1,tasks.length)
 save()
 if(!teaching)return load()
 const examples=tasks.filter(t=>t[2].teach)
 const why=reasonFor(s)
 by('teach').innerHTML=`<div class="stage"><div class="viewLabel">${viewText(s)}</div>${picture(s.paths,s.base,true)}<button id="replay">${icon('rotate-ccw')}Replay</button><button id="labels">${icon('tags')}Line labels</button></div>
 <div class="notes"><div class="tag">${lessonLabel(id)} · Example ${examples.indexOf(task)+1} of ${examples.length}</div><h2>${s.label}</h2><p>${s.demoText||s.text}</p><h3>Why it matters</h3><p>${why}</p><div class="row"><button id="outline">${icon('book-open')}Studio notes</button><button id="try" class="primary">Try it ${icon('arrow-right')}</button></div></div>`
 by('try').onclick=()=>{state.phase='draw';restoreDraft();render()}
 if(s.frame!==undefined)$('#teach .notes h2').insertAdjacentHTML('afterend',strideStrip(s.frame))
 if(c.views)projectPreview(s)
 by('outline').onclick=fieldNotes
 strokeControls(by('teach'))
 connectText(s)
 bodyGuide(s)
 const note=by('teach').querySelector('.notes p')
 const rail=document.createElement('div')
 rail.className='contextRail'
 rail.append(fullReference(s))
 const locator=by('teach').querySelector('.bodyGuide')
 if(locator)rail.append(locator)
 note.before(rail)
 const ratio=proportions(id,s)
 if(ratio){const p=document.createElement('p');p.className='ratioNote';p.innerHTML='<b>Size & placement</b> '+ratio;by('teach').querySelector('.notes .row').before(p)}
 if(introductions[id]&&(s.original===0||s.frame===0)){
  const lead=document.createElement('span')
  lead.className='definition'
  lead.textContent=introductions[id]
  by('teach').querySelector('.notes p').prepend(lead)
 }
 by('labels').onclick=()=>lineKey(s)
 bindContext(s)
 by('replay').onclick=()=>demo()
 icons();demo()
}
function figureParts(reveal){
 const s=task[2],scores=graded?state.history.at(-1)?.parts:null
 const sections=s.groups.map(({name,why,start,count},j)=>
  '<details><summary>'+(j+1)+'. '+name+(scores?' · '+scores[j].value+'%':'')+'</summary><p>'+why+'</p>'+
  s.strokeNames.slice(start,start+count).map((n,k)=>'<button data-line="'+(k+start)+'">'+(k+start+1)+'. '+n+'</button>').join('')+'</details>').join('')
 const preview=reveal?'<div><svg viewBox="0 0 400 600">'+art(s.paths,'currentColor',2.3)+'</svg><button id="wholePose">Full study</button></div>':''
 popup(s.label+' · '+viewText(s),'<div class="poseParts">'+preview+'<div class="poseSteps">'+sections+'</div></div>',[[reveal?'Back to drawing':'Close']])
 const list=modal.querySelector('.poseSteps')
 if(reveal){const locate=document.createElement('button');locate.textContent='Full figure';locate.onclick=()=>{modal.close();fullReference(s).click()};modal.querySelector('.poseParts>div').append(locate)}
 if(!reveal){
  list.querySelectorAll('button').forEach(b=>b.onclick=()=>{b.classList.toggle('marked')})
  return
 }
 const svg=modal.querySelector('svg'),paths=[...svg.children]
 function focus(group,k=-1){
  const nodes=group?paths.slice(group.start,group.start+group.count):paths
  paths.forEach((p,i)=>{
   p.style.stroke=k===i?'#ec7835':group&&nodes.includes(p)?'var(--blue)':'currentColor'
   p.style.opacity=nodes.includes(p)?1:.22
   p.style.strokeWidth=k===i?3.5:group?1.7:s.groups.length>3&&i<s.groups[1].start+s.groups[1].count?1:2.5
  })
  list.querySelectorAll('button').forEach(b=>b.classList.toggle('marked',+b.dataset.line===k))
  svg.setAttribute('viewBox','0 0 400 600')
  if(!group)return
  const boxes=(k>=0?[paths[k]]:nodes).map(p=>p.getBBox())
  const x=Math.min(...boxes.map(b=>b.x)),y=Math.min(...boxes.map(b=>b.y))
  const w=Math.max(...boxes.map(b=>b.x+b.width))-x,h=Math.max(...boxes.map(b=>b.y+b.height))-y
  const span=Math.max(120,w+55,(h+65)*2/3)
  svg.setAttribute('viewBox',[x+w/2-span/2,y+h/2-span*.75,span,span*1.5].join(' '))
 }
 list.querySelectorAll('details').forEach((el,j)=>{
  el.ontoggle=()=>{
   if(!el.open)return
   for(const other of list.querySelectorAll('details'))if(other!==el)other.open=false
   focus(s.groups[j])
  }
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>focus(s.groups[j],+b.dataset.line))
 })
 by('wholePose').onclick=()=>focus(null)
 focus(null)
}
function reference(){
 const ref=by('ref')
 paintStar()
 by('memoryHint').hidden=(!c.cumulative&&!task[2].starKey)||graded
 ref.hidden=task[2].independent||task[4]==='memory'&&!graded
 ref.innerHTML=ref.hidden?'':picture(task[3],task[2].base)+icon('expand')
 const count=task[4]==='memory'?0:ref.querySelectorAll('.ink path').length
 if(count)ref.insertAdjacentHTML('beforeend','<span class="strokeCount">'+count+(count===1?' stroke':' strokes')+'</span>')
}
by('memoryHint').onclick=by('ref').onclick=()=>{
 if(task[2].groups)return figureParts(true)
 popup('','<div class="viewLabel">'+viewText(task[2])+'</div>'+picture(task[3],task[2].base),[['Close']])
 strokeControls(modal)
 const key=document.createElement('button')
 key.textContent='Line labels'
 key.className='referenceLabels'
 key.onclick=()=>{modal.close();lineKey(task[2],()=>by('ref').click())}
 modal.querySelector('.strokeControls').after(key)
}
function load(){
 lines=state.draft?.lines||[];future=[];active=null;activeType=null;graded=false
 const s=task[2]
 const memory=task[4]==='memory',description=memory?recallDescription(s.source??id,s):null
 by('brief').classList.toggle('isRecall',memory)
 by('mode').textContent=memory?s.heading:s.heading+' · '+viewText(s)
 by('title').textContent=description?.title||s.label
 by('instruction').hidden=memory
 by('instruction').textContent=memory?'':task[1]
 by('recallSteps').hidden=!memory
 if(memory)renderRecallSteps(description)
 document.querySelector('#brief .fullReference')?.remove()
 if(!s.groups&&!s.independent)by('mode').before(fullReference(s))
 by('regionPicker').hidden=!s.groups||!!daily||review||state.index>=tasks.length-1||state.index<state.unlocked
 by('regionPicker').onclick=arrangeRegion
 by('recallList').hidden=!memory||!s.groups&&!(s.guides.length||s.context.length)
 by('recallList').textContent=s.groups?'Parts':'Starter lines'
 by('recallList').onclick=()=>s.groups?figureParts(false):recallList(s)
 reference()
 by('guide').style.transform=''
 by('scaffold').innerHTML=studyUnderlay(s,null,true)+(task[4]==='memory'?'':sideMarks(s))
 by('underlay').hidden=!s.photo
 by('guide').innerHTML=task[4]==='trace'?graphic('trace')+badges(task[3]):''
 by('result').textContent='';by('retry').hidden=true
 by('check').innerHTML=(s.independent?'Assess character':'Check drawing')+icon('arrow-right')
 by('brush').hidden=true;select('pen');resizeCanvas();icons()
}
function draft(){
 if(!task||daily||state.phase!=='draw'||graded)return
 state.draft=lines.length?{lines:lines.map(({samples,...l})=>l)}:null
 save()
}
for(const key of ['undo','redo','clear'])by(key).addEventListener('click',draft)
by('back').onclick=()=>{draft();home()}
window.addEventListener('pagehide',draft)
function advance(){
 state.index=review?state.queue.shift():state.index+1
 if(!tasks[state.index])return overview()
 state.phase=!review&&tasks[state.index][2].teach?'teach':'draw'
 if(!review&&state.phase==='draw')restoreDraft()
 else state.draft=null
 render()
}
function atEnd(){
 return daily?daily.length===0:review?!state.queue.length:state.index===tasks.length-1
}
function record(value,tip,parts,self=false){
 graded=true;state.draft=null
 const attempt={i:state.index,value,date:Date.now()}
 if(self)attempt.self=true
 if(task[2].starKey)attempt.recall=task[2].starKey
 if(parts){
  attempt.parts=parts
  if(!daily)(state.parked??={})[state.index]={lines:lines.map(({samples,...l})=>l)}
 }
 state.history.push(attempt)
 if(daily)data.lessons[id].history.push({...attempt,i:dailyIndex,daily:true})
 if(!daily&&atEnd())state.complete=true
 state.phase=atEnd()?'done':'graded'
 syncNav()
 save()
 reference();by('guide').innerHTML=graphic('trace')
 by('result').textContent=self?tip:value+'% · '+tip
 by('retry').hidden=false
 by('check').innerHTML=(atEnd()?'Finish':'Next')+icon('arrow-right')
 paint();icons()
}
by('retry').onclick=()=>{state.phase='draw';state.draft=null;save();load()}
by('check').onclick=()=>{
 if(active!=null)return
 if(graded){
  if(daily)return nextDaily()
  if(atEnd())overview()
  else advance()
  return
 }
 if(task[2].independent){
  if(!lines.some(l=>l.pts.length>1)){by('result').textContent='Draw your character first.';return}
  const checks=[
   'My eye line and shoulders show different directions.',
   'The near hand overlaps the arm or torso and reads clearly at a small size.',
   'Hair and ribbon tips follow one wind direction and stay attached.',
   'The costume wraps the pose. The face has the strongest detail and clarity.'
  ]
  popup('Assess your character','<p>Check your silhouette at a small size, then verify each point.</p><div class="characterChecklist">'+checks.map(s=>'<label><input type="checkbox"> '+s+'</label>').join('')+'</div>',[['Save finished character',()=>{
   state.project={lines:lines.map(({samples,...line})=>line)}
   record(0,'Character saved',null,true)
  }],['Keep drawing']])
  const submit=modal.querySelector('button.primary')
  submit.disabled=true
  modal.querySelector('.characterChecklist').onchange=()=>submit.disabled=!!modal.querySelector('.characterChecklist input:not(:checked)')
  return
 }
 const result=score()
 if(!result){by('result').textContent='Draw a line first.';return}
 record(result.value,result.tip,result.parts)
}
function progress(){
 if(daily)return popup('Daily recall','<p>Redraw up to three past studies. Scores of 85% or better return after 3, 7, 14 and then 30 days. Other attempts return tomorrow.</p>',[['Continue']])
 popup(c.name,(state.complete?'<p>Lesson complete · All further practice is optional.</p>':'<p>Latest scores</p>')+tasks.map(([name,,info],i)=>{
  const a=state.history.findLast(x=>x.i===i&&!x.oldReview)
  return '<section><b>'+(a?.self?'Saved':a?a.value+'%':state.complete?'Optional':'—')+'</b>'+info.heading+' · '+name+'</section>'
 }).join(''),[['Restart lesson',()=>openLesson(id,true)],...(c.cumulative&&state.parked?[['Your studies',reviewGallery]]:[]),...(state.project?[['View saved project',()=>showArtwork(state.project.lines)]]:[]),['Close']])
}
function reviewGallery(){
 const drawings={...state.parked}
 if(state.draft?.lines?.length)drawings[state.index]=state.draft
 const saved=Object.entries(drawings).filter(([,d])=>d?.lines?.length)
 popup('Your studies',saved.length?'':'<p>No drawings saved yet.</p>',[['Close']])
 saved.forEach(([key,d])=>{
  const button=document.createElement('button')
  button.textContent=tasks[key]?tasks[key][0]+' · '+tasks[key][2].viewpoint:'Earlier drill '+(Number(key.slice(3))+1)
  button.onclick=()=>{modal.close();showArtwork(d.lines)}
  modal.lastElementChild.before(button)
 })
}
function showArtwork(strokes){
 const snapshot=document.createElement('canvas')
 snapshot.width=1000;snapshot.height=720
 const ctx=snapshot.getContext('2d')
 ctx.translate(300,60);ctx.lineCap=ctx.lineJoin='round'
 for(const l of strokes)drawStroke({...l},ctx)
 popup('Saved drawing','<img style="width:100%" src="'+snapshot.toDataURL()+'">',[['Close']])
}
by('progress').onclick=progress
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishStroke()})
restore()

const studies=[
 [436136,'Dancer with a Fan','Edgar Degas','Which foot supports the lean? Draw a line from the head to that foot.'],
 [409006,'Portrait of a Young Woman Wearing a Cloak and Bonnet','Théodore Chassériau','Compare the angle of the eyes with the brim of the bonnet.'],
 [655422,'Study of Hands','Charles Joseph Natoire','Block in the palm. Look for the gap between the thumb and index finger.'],
 [847080,'Study for a seated draped figure','Girolamo Genga','Locate the knees under the cloth. Follow the long folds back to their supports.']
]
function studyLibrary(){popup('Study collection','<p>Public domain works from The Met.</p>'+studies.map(([number,title,artist,question])=>'<section><a href="https://www.metmuseum.org/art/collection/search/'+number+'" target="_blank" rel="noopener">'+title+' ↗</a><p>'+artist+'</p>'+question+'</section>').join(''),[['Close']])

}
