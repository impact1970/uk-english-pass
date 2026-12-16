import tips from './data/listeningTips.json' with {type:'json'}
import notes from './data/answerNotes.json' with {type:'json'}

// Keep these permutations stable. Progress stores original IDs, never display letters.
function shuffleSeed(id) {
  let hash = 2166136261
  for (const char of id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b)
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35)
  return (hash ^ (hash >>> 16)) >>> 0
}

export function presentQuestion(q) {
  const ordered = [...q.options]
  let seed = shuffleSeed('options:' + q.id)
  for (let i = ordered.length - 1; i > 0; i--) {
    const j = seed % (i + 1)
    seed = Math.floor(seed / (i + 1))
    const item = ordered[i]
    ordered[i] = ordered[j]
    ordered[j] = item
  }
  const options = ordered.map((o,i) => ({...o, letter: String.fromCharCode(65+i)}))
  const answer = options.find(o => o.id === q.answer)
  if (!answer) throw new Error('Missing answer for ' + q.id)
  return {options, answerLetter: answer.letter, explanation: notes[q.id] ?? q.explanation_zh_hk}
}

export function listeningTip(lesson) {
  const tip = tips[lesson.lesson_id]
  if (!tip) throw new Error('Missing listening tip for ' + lesson.lesson_id)
  return tip
}
