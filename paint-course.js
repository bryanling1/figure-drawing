import { anatomy } from './paint-data.js'
import { foundations } from './paint-data-foundations.js'
import { getScene, focusParts, passNames, lightNames, swatches, renderLayers } from './paint-art.js'

import {describe} from './paint-guidance.js'
export function renderStudy(example){
 return describe(example,renderLayers(example),example.regions)
}
const stage = {
 plan:['fill','Block the large swatches first. Compare them at thumbnail size before committing to the full study.','The plan decides how the major color families read together.'],
 ink:['pen','Trace the outer contours and use a lighter touch for the inside edges. Close shapes that you want to fill.','A clean, closed contour makes the fill tool predictable.'],
 selection:['lasso','Select the shape and use Fill inside it. Check that the selection edge lands inside the outline.','A selection lets you replace a whole color region while protecting its neighbors.'],
 flats:['fill','Fill the assigned region with its local color. Check the joints and the narrow corners for gaps.','A solid flat makes a dependable mask for the later passes.'],
 form:['brush','Block in the side that turns away from the light as one clean shape. Check where the boundary wraps around the volume.','A cel shadow describes the way a form turns, even when it has only two values.'],
 cast:['brush','Place the dark shape on the receiving surface, following the reference edge where the forms overlap.','Cast shadows show what blocks the light. Contact shadows are usually darkest where two forms touch.'],
 bounce:['brush','Add the reserved lighter tone inside the shadow, along the edge facing the surrounding surface.','Light bouncing off nearby surfaces lifts part of the shadow. Keep it darker than the directly lit side.'],
 light:['airbrush','Glaze the reserved light color onto the lit plane. Use less pressure as it approaches the shadow boundary.','A small halftone ramp can turn a sharp cel block into a softer form while preserving the big value groups.'],
 shine:['pen','Place a small bright accent on the plane facing the light. Compare its length and sharpness with the example.','Specular reflections help distinguish glossy surfaces from matte ones.'],
 detail:['pen','Use the dark accent to describe the small marks. Compare where they cluster and where the surface stays quiet.','A few placed accents describe texture and volume without competing with the silhouette.'],
 bloom:['glow','Add the soft halo around the bright source. Keep enough contrast to see a bright core within the glow.','Bloom spreads from an especially bright source and fades gradually into the surrounding values.'],
 blend:['blur','Soften the prepainted shadow boundary with the Blend brush, preserving the outer silhouette.','Selective blending gives you a softer edge without making every edge equally blurry.'],
}
const views = {
 arm:['Open elbow','Bend toward the viewer','Profile curl'],leg:['Straight leg','Weight on a bent knee','Deep side bend'],
 hand:['Palm open','Hand partly closed','Three-quarter hand'],finger:['Extended finger','Bent knuckle','Three-quarter flex'],
 foot:['Front view','Side view','Three-quarter view'],back:['Back view','Rear three-quarter view','Side view'],
 eye:['Front view','Three-quarter view','Side view'],
}
const objects=new Set(['ball','metal','glass','cube','cylinder','gem','swatches','material'])
const subjectKind = {16:'neck',18:'arm',19:'leg',25:'finger',26:'foot',27:'hand',30:'leg',31:'cloth',146:'foot',147:'foot',180:'face',181:'hair',182:'metal',183:'cloth',184:'eye',185:'nose',186:'mouth',187:'figure',210:'foot',208:'figure',251:'arm',259:'back',260:'arm',261:'leg'}
const withBloom=new Set([95,118,181,182,183,233,234,249])
const allPasses=['flats','form','cast','bounce','light','shine','detail']

function lesson(topic,kind,phase,topicId,anatomyWhy,customInstruction){
 const [tool,operation,reason]=stage[phase]
 const examples=lightNames.map((lighting,variant)=>{
  const plannedView={80:['Front view from below','Three-quarter view from below','Profile from below'],81:['Front view from above','Three-quarter view from above','Profile from above'],82:['Tilt to one side','Turn and tilt','Tilt in profile'],83:['Back view','Rear three-quarter view','Rear profile']}[topicId]
  const view=(plannedView||views[kind]||(objects.has(kind)?['Front light study','Turned light study','Side light study']:['Front view','Three-quarter view','Side view']))[variant]
  const parts=getScene(kind,variant,topicId)
  const selected=focusParts(parts,kind,topicId).map(i=>parts[i])
  const colors=[...new Set(selected.map(p=>swatches(p.material,variant)[phase]))]
  const palette=[...new Set([...colors,...selected.flatMap(p=>{
   const swatch=swatches(p.material,variant)
   return [swatch.flats,swatch.form,swatch.cast,swatch.light,swatch.detail]
  })])].slice(0,12)
  const region=[...new Set(selected.map(p=>p.name))].join(', ')
  const focus=objects.has(kind)?'the '+region:topic.toLowerCase()+' · '+region
  return {
   title:topic,kind,variant,topicId,phase,view,lighting:topicId===179?['Warm key from below left','Soft key from below right','Cool side key from below'][variant]:lighting,tool,color:colors[0],palette,blend:phase==='bloom'?'screen':topic==='Mix colors with Soft light'?'soft-light':'source-over',
   why:[anatomyWhy,reason].filter(Boolean).join(' '),
   regions:[...new Set(selected.map(p=>p.name))],
   instruction:customInstruction||operation,
   prompt:'Paint '+passNames[phase].toLowerCase()+' for '+focus+' using the supplied colors.',
   tip:'Find '+region+' first and compare the reference against the starter. '+operation,
  }
 })
 return {id:topicId+'-'+phase,title:topic+' · '+passNames[phase],topic,phase,examples}
}

export const chapters=[
 ...foundations.map(([title,items],chapter)=>({
  title,lessons:items.map(([topic,kind,phase,why,instruction],index)=>lesson(topic,kind,phase,-((chapter+1)*100+index),why,instruction))
 })),
 ...anatomy.map(([title,kind,topics])=>({
  title,lessons:topics.flatMap(([id,topic,why])=>
   (withBloom.has(id)?[...allPasses,'bloom']:allPasses).map(phase=>lesson(topic,subjectKind[id]||kind,phase,id,why))
  ),
 })),
]
