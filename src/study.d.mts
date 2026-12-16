import type { Lesson, Question, Option } from './types'
export function presentQuestion(q: Question): {
  options: (Option & {letter: string})[]
  answerLetter: string
  explanation: string
}
export function listeningTip(lesson: Lesson): string
