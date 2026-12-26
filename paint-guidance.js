// Derive the placement cue from visible paint, after clipping and occlusion.
// A guide based on an unrotated bounding box can label the wrong side of a form.
const described = new WeakSet()
const phases = {
 plan:'value block', ink:'ink contour', selection:'selected fill', flats:'flat color',
 form:'form shadow', cast:'cast shadow', bounce:'reflected light', light:'direct light',
 shine:'highlight', detail:'detail pass', bloom:'halo', blend:'soft edge'
}
const tools = {fill:'Fill',brush:'Brush',pen:'Pen',airbrush:'Airbrush',glow:'Bloom',blur:'Blend',lasso:'Lasso',eraser:'Eraser'}
const cues = {
 flats:['A gap in the base will show through every layer you clip to it.','Keep one color across the turn. The shadow pass will separate the planes.','Check the outer edge at small size. A clean silhouette makes this angle readable.'],
 form:['The edge of this shadow shows where the surface turns away from the lamp.','As the lamp changes sides, the dark shape changes too. Look for the widest part of the turn.','A narrow plane can almost disappear at this angle. Keep the large light and dark shapes separate.'],
 cast:['Look for the edge that blocks the lamp. The dark patch follows the surface underneath.','Keep the shadow sharpest where the two surfaces meet. A soft edge suggests more space between them.','Compare the dark overlap with the form shadow. The darker seam brings the nearer shape forward.'],
 bounce:['Let the surroundings tint the shadow. A thin strip is enough to suggest reflected light.','Keep this patch dimmer than the lit plane or it will look like a second lamp.','Leave a strip of the original shadow visible. That dark gap keeps the form round.'],
 light:['A gradual change in brightness helps the lit side look rounded.','Fade the patch as the surface turns. A hard stop can make the form look cut in half.','Leave some base color showing so the cool lamp changes the color without washing it out.'],
 shine:['A sharp spot suggests a smoother surface. Look at how much smaller it is than the direct light.','Compare the shape of the reflection with the turning edge. A long streak makes the surface feel curved.','The same bright mark reads more strongly against a dark patch. Check it at thumbnail size.'],
 detail:['A few grouped marks give the eye one place to stop. Leave open space around them.','Follow the local curve. A mark that crosses it at the wrong angle can flatten the surface.','Compare the spacing before adding another mark. At this angle the far edges crowd together.'],
 bloom:['Keep a bright center inside the halo so the viewer can locate the source.','Let the halo fade gradually. A sharp outline makes the glow look like a solid object.','Try hiding the halo briefly. The underlying highlight should still read clearly.']
}
function extent(canvas, threshold) {
 const {width:w,height:h}=canvas
 const pixels=canvas.getContext('2d').getImageData(0,0,w,h).data
 let left=w,right=-1,top=h,bottom=-1,xSum=0,ySum=0,mass=0
 for(let y=0;y<h;y++)for(let x=0,k=4*y*w+3;x<w;x++,k+=4){
  const a=pixels[k]
  if(a<threshold)continue
  left=Math.min(left,x);right=Math.max(right,x)
  top=Math.min(top,y);bottom=Math.max(bottom,y)
  xSum+=x*a;ySum+=y*a;mass+=a
 }
 return mass&&{left,top,w:right-left+1,h:bottom-top+1,x:xSum/mass,y:ySum/mass}
}
function ratio(n) {
 const steps=[[.075,'a twentieth'],[.145,'a tenth'],[.215,'a fifth'],[.29,'a quarter'],[.4,'a third'],[.59,'half'],[.71,'two thirds'],[.83,'three quarters'],[.96,'nine tenths']]
 return steps.find(([limit])=>n<limit)?.[1]||'the full span'
}
function location(p,m) {
 const x=(p.x-m.left)/m.w,y=(p.y-m.top)/m.h
 const row=y<.36?'upper':y>.64?'lower':'middle'
 const col=x<.37?'left':x>.63?'right':'center'
 return row==='middle'&&col==='center'?'center':row+' '+col
}
export function describe(example, surfaces, names) {
 if(described.has(example))return surfaces
 const {phase,tool,variant,topicId,kind}=example
 const mask=extent(surfaces.mask,100),target=extent(surfaces.target,55)
 if(!target||!mask)return surfaces
 const region=names.length>3?'whole character':names.join(' and ')
 const limb={hand:'left hand',finger:'left hand',arm:'right arm',leg:'right leg',foot:'right foot'}[kind]
 if(limb)example.view+=' · Character’s '+limb
 const position=location(target,mask)
 const width=target.w/mask.w,height=target.h/mask.h
 const vertical=height<width
 const size=vertical?height:width
 const extentName=vertical?'height':'width'
 const full=['selection','plan','ink','flats'].includes(phase)
 const where=full?'':(' Aim for the '+position+' of the shape (screen view).')
 const dim=size<.03?'a very thin line':size>1.05?'wider than the outline':'about '+ratio(size)+' of the marked area’s '+extentName
 const toolName=tools[tool]||tool
 const label=phases[phase]||phase
 const action=phase==='ink'?'Trace':tool==='fill'?'Fill':'Paint'
 const placement=full?'Check the outline for gaps where the edges meet.':
  'In this example the '+label+' is '+dim+'.'+where
 const subject='the '+region
 const cue=cues[phase]?.[variant]
 if(topicId>=0){
  example.instruction=action+' '+subject+' with '+toolName+'. '+(full?'Start inside the outline. Check narrow corners and any separate islands of color.':placement)
  if(cue)example.why=example.why.split(/[.!?]\s/)[0]+'. '+cue
  example.tip=full?'The prepared lines stay on top. Use Undo if the paint spills into a neighbor.':{
   form:'Start with the largest dark shape. Clean the outside edge with Eraser.',
   cast:'Trace the edge closest to the object first, then fill behind it.',
   bounce:'Start inside the dark side. Leave a little of the original shadow at the edge.',
   light:'Start with a wide, light touch. Lift the pen as you move away from the brightest point.',
   shine:'Try a short tap first. Drag only if the reflection needs to stretch.',
   detail:'Place the biggest mark first. Zoom in for the thinner accents.',
   bloom:'Use a brush wider than the bright spot. Tap once before building up the halo.'
  }[phase]
 }else{
  example.tip=full?'Use '+toolName+' on '+subject+'. '+placement:placement
 }
 example.prompt=action+' only the '+label+' on '+subject+'.'+where+' Use '+toolName+' and the lesson palette.'
 described.add(example)
 return surfaces
}
