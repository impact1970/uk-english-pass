import { expect, it } from 'vitest'
import { initialLessonId } from './lessonLink'
import lessons from './data/lessons.json'

it('opens the matching practice for every study page', () => {
  for (const { lesson_id } of lessons) {
    expect(initialLessonId('?lesson=' + lesson_id, lessons)).toBe(lesson_id)
  }
  for (const search of ['', '?lesson=unknown']) {
    expect(initialLessonId(search, lessons)).toBe(lessons[0].lesson_id)
  }
})
