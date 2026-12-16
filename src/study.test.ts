import { expect, it } from 'vitest'
import data from './data/lessons.json'
import tips from './data/listeningTips.json'
import notes from './data/answerNotes.json'
import { listeningTip, presentQuestion } from './study.mjs'
import type { Lesson } from './types'

const lessons = data as Lesson[]
const questions = lessons.flatMap(l => l.questions)

it('keeps the original choice IDs, grading and text for every stored answer', () => {
  for (const q of questions) {
    const view = presentQuestion(q)
    expect(presentQuestion(structuredClone(q))).toEqual(view)
    expect(view.options.map(o => o.letter)).toEqual(['A','B','C'])
    for (const saved of q.options) {
      const displayed = view.options.find(o => o.id === saved.id)!
      expect(displayed.text).toBe(saved.text)
      expect(displayed.letter === view.answerLetter).toBe(saved.id === q.answer)
    }
  }
})

for (const level of ['B1','B2']) {
  it(level + ' varies answer positions from the first lessons onwards', () => {
    const triples = lessons.filter(l => l.level === level)
      .sort((a,b) => Number(a.lesson_id.slice(3)) - Number(b.lesson_id.slice(3)))
      .map(l => l.questions.map(q => presentQuestion(q).answerLetter).join(''))
    expect(new Set(triples.slice(0,20)).size).toBeGreaterThan(8)
    expect(new Set(triples).size).toBe(27)
    for (const letter of 'ABC') {
      const count = [...triples.join('')].filter(x => x === letter).length
      expect(count).toBeGreaterThanOrEqual(165)
      expect(count).toBeLessThanOrEqual(235)
    }
  })
}

it('covers each lesson and replaces short explanations without orphan notes', () => {
  expect(Object.keys(tips)).toHaveLength(lessons.length)
  expect(new Set(lessons.map(listeningTip)).size).toBe(lessons.length)
  expect(questions.filter(q => Object.hasOwn(notes,q.id))).toHaveLength(Object.keys(notes).length)
  for (const q of questions) expect(presentQuestion(q).explanation.length).toBeGreaterThan(10)
})
