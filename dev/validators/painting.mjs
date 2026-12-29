import { paintingProgressKey, paintingStudySegments } from '../pilot.mjs'

export function validatePainting(readText, fail) {
  const studies = Object.entries(paintingStudySegments)
  let total = 0
  for (const [study, ids] of studies) {
    if (!study || !ids.length || new Set(ids).size !== ids.length || ids.some(id => !id || id === 'earlier-blend')) {
      fail(`Painting: invalid or duplicate segment ID for ${study}`)
    }
    total += ids.length
  }
  if (!paintingStudySegments.nose?.length || paintingStudySegments.foundation?.join() !== 'foundation') {
    fail('Painting: missing profile nose or Blend two colors progress IDs')
  }
  if (!readText('paint.html').includes('data-painting="course"')) fail('Painting: missing production entry')
  const otherStudies = Object.fromEntries(studies.filter(([study]) => study !== 'nose' && study !== 'foundation')
    .map(([study, completed]) => [study, {completed}]))
  return {
    summary: `Painting: ${studies.length} studies, ${total} painting segments`,
    progress: {
      path: 'paint.html', key: paintingProgressKey, total,
      data: {completed: [...paintingStudySegments.nose, ...paintingStudySegments.foundation], otherStudies},
    },
  }
}
