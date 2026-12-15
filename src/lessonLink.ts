export function initialLessonId(search: string, lessons: { lesson_id: string }[]) {
  const id = new URLSearchParams(search).get('lesson')
  return lessons.find(l => l.lesson_id === id)?.lesson_id ?? lessons[0].lesson_id
}
