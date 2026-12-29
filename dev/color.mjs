const paper = '#f0eae0'
const apricot = {color: '#e6bb93', label: 'Light apricot'}
const clay = {color: '#bb8276', label: 'Rose clay'}
const warm = {color: '#a48395', label: 'Rose violet'}
const neutral = {color: '#92869e', label: 'Neutral violet'}
const cool = {color: '#7a8ca6', label: 'Blue violet'}
const ink = {color: '#57546e', label: 'Deep violet'}
const palette = [apricot, clay, warm, neutral, cool, ink]

function board(art) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640">
    <rect width="960" height="640" fill="${paper}"/>
    ${art}
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function match(right, {partial = false, isolate = false} = {}) {
  return board(`
    <rect x="42" y="123" width="386" height="390" rx="14" fill="${isolate ? '#c4bab3' : '#394c4e'}"/>
    <rect x="531" y="123" width="386" height="390" rx="14" fill="${isolate ? '#c4bab3' : '#d6dfbf'}"/>
    <rect x="142" y="249" width="184" height="138" rx="9" fill="${clay.color}"/>
    <rect x="632" y="249" width="184" height="138" rx="9" fill="${right}"/>
    ${partial ? `<path d="M674 296h99m-99 23h99m-99 23h99" stroke="${clay.color}" stroke-width="56" stroke-linecap="round"/>` : ''}
  `)
}

function temperature(left, right) {
  return board(`
    <rect x="55" y="174" width="850" height="294" rx="14" fill="#d0c8c2"/>
    <rect x="120" y="255" width="190" height="132" rx="9" fill="${left}"/>
    <rect x="385" y="255" width="190" height="132" rx="9" fill="${neutral.color}"/>
    <rect x="650" y="255" width="190" height="132" rx="9" fill="${right}"/>
  `)
}

function block(top, front, side) {
  return board(`
    <path d="M240 435 461 361 807 383 845 418 678 505 489 541Z" fill="#d3c1b9"/>
    <path d="M240 251 462 137 711 223 489 349V541L240 435Z" fill="${front}"/>
    <path d="M489 349 711 223V404L489 541Z" fill="${side}"/>
    <path d="M240 251 462 137 711 223 489 349Z" fill="${top}"/>
  `)
}

const firstSwatch = '#ab7376'
const topStart = '#bea88c'
const frontStart = '#ad9293'
const sideStart = '#a18e9b'

export const colorJudgment = {
  id: 'color-judgment',
  background: paper,
  palette,
  segments: [
    {
      id: 'swatch-match',
      title: 'Match a swatch',
      canvasLabel: 'Two rose swatches on dark teal and pale green',
      objective: 'Paint the right swatch to match the left, then see how its surround changes the way it looks.',
      start: match(firstSwatch),
      target: match(clay.color),
      analysis: [{label: 'Same surround', image: match(clay.color, {isolate: true})}],
      actions: [
        {
          title: 'Match the middle',
          copy: 'Use Rose clay on the right swatch. Make three overlapping passes through its middle, leaving a narrow rim of the starting color.',
          tool: 'pen', size: 'large', diameter: 56, color: clay.color,
          halfway: {image: match(firstSwatch, {partial: true}), caption: 'The middle now uses the same paint as the swatch on the left.'},
        },
        {
          title: 'Finish the rim',
          copy: 'Cover the remaining rim with the smaller brush. Keep the pale green around the swatch so you can see how it affects the rose.',
          tool: 'pen', size: 'small', diameter: 22, color: clay.color,
        },
      ],
      why: 'The two swatches use the same paint. The dark teal can make the rose look brighter, while pale green can make it look darker. Open Same surround to see the pair against matching backgrounds.',
      lookFor: 'A flat right swatch that matches the instructor’s rose in Compare.',
      avoid: 'Adding lighter paint just because the rose on pale green appears darker.',
      finishedWhen: 'The right swatch is evenly covered and both surrounding colors remain clear.',
      repairs: [{
        title: 'The right swatch became too light',
        image: match('#d5a48d'),
        copy: 'Tap Match the middle to get Rose clay back. Cover the lighter paint, then compare against the target on the same pale green.',
      }],
    },
    {
      id: 'temperature-shift',
      title: 'Shift warm and cool',
      canvasLabel: 'Three violet swatches arranged left to right',
      objective: 'Shift two violet swatches toward rose and blue while keeping their lightness close.',
      start: temperature(neutral.color, neutral.color),
      target: temperature(warm.color, cool.color),
      actions: [
        {
          title: 'Warm the left violet',
          copy: 'Cover the left swatch with Rose violet. Sweep across its middle, then trail the brush just inside the edges. Keep the center swatch as your anchor.',
          tool: 'pen', size: 'medium', diameter: 34, color: warm.color,
          halfway: {image: temperature(warm.color, neutral.color), caption: 'The left swatch leans toward rose. The center and right still share the starting violet.'},
        },
        {
          title: 'Cool the right violet',
          copy: 'Cover the right swatch with Blue violet. Open Compare and tap Grayscale to check that both shifts are close in value to the center.',
          tool: 'pen', size: 'medium', diameter: 34, color: cool.color,
        },
      ],
      why: 'The rose and blue change the temperature relative to the center violet. Their values are close, so the biggest change is in the hue.',
      lookFor: 'Rose on the left and blue on the right in color, with three similar grays when you turn on Grayscale.',
      avoid: 'Reaching for a darker violet to make the right swatch cooler.',
      finishedWhen: 'The outer swatches lean in opposite directions in color and read at nearly the same lightness as the center in Grayscale.',
      repairs: [{
        title: 'The cool swatch reads much darker',
        image: temperature(warm.color, ink.color),
        copy: 'Tap Cool the right violet to recover Blue violet. Cover the dark patch and check Grayscale again.',
      }],
    },
    {
      id: 'limited-palette',
      title: 'Paint with three colors',
      canvasLabel: 'Three faces of a clay block with a cast shadow',
      objective: 'Use one color per plane to show how light falls across a simple block.',
      start: block(topStart, frontStart, sideStart),
      target: block(apricot.color, clay.color, ink.color),
      actions: [
        {
          title: 'Light the top',
          copy: 'Fill the top diamond with Light apricot. Use broad strokes through the center and smaller strokes near the points. Keep the face edges crisp.',
          tool: 'pen', size: 'large', diameter: 58, color: apricot.color,
          halfway: {image: block(apricot.color, frontStart, sideStart), caption: 'The top catches the most light. Leave both upright faces as they are for now.'},
        },
        {
          title: 'Set the front plane',
          copy: 'Fill the left face with Rose clay. Switch to the small size near the diagonal top edge and the base. Leave the cast shadow alone.',
          tool: 'pen', size: 'large', diameter: 54, color: clay.color,
          halfway: {image: block(apricot.color, clay.color, sideStart), caption: 'The top and front separate into light and middle values.'},
        },
        {
          title: 'Turn the right side away',
          copy: 'Fill the right face with Deep violet. Use the small size along the upright join to keep it crisp. Check the three faces at thumbnail size in Compare.',
          tool: 'pen', size: 'large', diameter: 54, color: ink.color,
        },
      ],
      why: 'Each plane faces the light differently. Here the top gets the most light, the front gets less, and the right side turns furthest away.',
      lookFor: 'A light, middle and dark value in three clear shapes, even at thumbnail size.',
      avoid: 'Blending across the upright corner or adding extra shades inside a flat plane.',
      finishedWhen: 'The block reads as three connected faces with a clean turn at each edge.',
      repairs: [{
        title: 'The two upright faces flatten into one',
        image: block(apricot.color, clay.color, warm.color),
        copy: 'Paint Deep violet into the right face to bring back the darker value. Switch to the small brush for a clean meeting line.',
      }],
    },
  ],
}
