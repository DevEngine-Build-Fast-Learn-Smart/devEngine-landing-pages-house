import type { IconName } from '../components/art/Icon.tsx'
import type { LessonType } from '../data/courses.ts'

export const typeIcon: Record<LessonType, IconName> = { video: 'play', reading: 'read', practice: 'practice', quiz: 'quiz', project: 'project' }
export const typeLabel: Record<LessonType, string> = { video: 'Video', reading: 'Reading', practice: 'Practice', quiz: 'Knowledge check', project: 'Project' }
