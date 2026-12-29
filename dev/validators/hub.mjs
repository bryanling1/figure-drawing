import { updateStudioProgress } from '../../hub.mjs'

export async function validateHub(readText, progress, fail) {
  const html = readText('index.html')
  const cards = new Map()
  for (const [, path, contents] of html.matchAll(/<a\b[^>]*?\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    if (!/<progress\b/i.test(contents)) continue
    if (cards.has(path)) fail(`Hub: multiple progress cards link to ${path}`)
    cards.set(path, {})
  }
  const data = new Map(progress.map(({ key, data }) => [key, JSON.stringify(data)]))
  const document = {
    querySelector(selector) {
      const path = selector.match(/^a\[href="([^"]+)"\] article$/)?.[1]
      const card = cards.get(path)
      if (!card) throw new Error(`No card matches ${selector}`)
      card.setAttribute = () => {}
      return { querySelector: (selector) => selector === 'progress' ? card : { textContent: '' } }
    },
  }
  await updateStudioProgress(document, key => data.get(key) ?? null)

  for (const { path, total } of progress) {
    const card = cards.get(path)
    if (!card) fail(`Hub: missing course card for ${path}`)
    else if (card.max !== total || card.value !== total) {
      fail(`Hub: ${path} card shows ${card.value} of ${card.max} for a complete course of ${total} items`)
    }
  }
  return `Hub: ${cards.size} course cards, ${progress.length} progress totals checked`
}
