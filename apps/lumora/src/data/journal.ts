/**
 * LUMORA Journal — short original essays shown in a local reading preview. Reflections, not
 * research: no scientific or statistical claims are made.
 */
import type { ImageKey } from './images.ts'

export interface Article {
  id: string
  title: string
  category: string
  intro: string
  minutes: number
  image: ImageKey
  body: readonly string[]
}

export const articles: readonly Article[] = [
  {
    id: 'never-stop',
    title: 'Why Learning Should Never Stop',
    category: 'Perspective',
    intro: 'Learning is less a stage of life than a habit of attention — a way of staying open to what you do not yet know.',
    minutes: 4,
    image: 'journalNeverStop',
    body: [
      'We often talk about education as something that happens early and then ends. But the most interesting people we know treat learning as an ongoing practice — a small, steady habit rather than a single chapter.',
      'Continuing to learn does not require big commitments. It can be a short lesson on the way to work, a question you finally look up, or a project you return to on weekends.',
      'What matters is momentum. Each new idea makes the next one easier to understand, and curiosity tends to grow the more it is used.',
    ],
  },
  {
    id: 'practical-projects',
    title: 'The Value of Building Practical Projects',
    category: 'Practice',
    intro: 'Watching and reading build familiarity. Making something is where understanding becomes your own.',
    minutes: 5,
    image: 'journalProjects',
    body: [
      'There is a moment in every course when the ideas stop being abstract — usually when you try to make something with them and it does not work the first time.',
      'Projects reveal the gaps that explanations hide. They force small decisions, and those decisions are where real understanding forms.',
      'Start smaller than feels necessary. A finished small project teaches more than an ambitious one abandoned halfway.',
    ],
  },
  {
    id: 'creative-mindset',
    title: 'Developing a Creative Mindset',
    category: 'Creativity',
    intro: 'Creativity is not a rare talent reserved for a few. It is a set of habits anyone can practise.',
    minutes: 4,
    image: 'journalMindset',
    body: [
      'A creative mindset begins with permission — to explore, to make rough first attempts and to change direction when something better appears.',
      'Collect references, notice what moves you and ask why. Constraints help too: a limited palette or a strict brief often sparks more ideas than a blank page.',
      'Most of all, keep making. Ideas improve through iteration far more often than they arrive fully formed.',
    ],
  },
  {
    id: 'new-skill',
    title: 'How to Approach a New Skill',
    category: 'Learning',
    intro: 'Beginning something new can feel overwhelming. A little structure turns a big subject into a series of clear steps.',
    minutes: 6,
    image: 'journalNewSkill',
    body: [
      'Start by deciding what you want to be able to do, not just what you want to know. A concrete goal makes it easier to choose what to learn first.',
      'Break the skill into small parts and practise each one on its own before combining them. Short, regular sessions usually feel more sustainable than occasional long ones.',
      'Expect the middle to feel slow. Progress is rarely a straight line, and the plateau is often where the foundations are setting.',
    ],
  },
  {
    id: 'changing-world',
    title: 'Learning Technology in a Changing World',
    category: 'Technology',
    intro: 'Tools change quickly. The underlying ideas change much more slowly — and they are worth learning well.',
    minutes: 5,
    image: 'journalTechnology',
    body: [
      'It is tempting to chase every new tool. A steadier approach is to learn the concepts underneath: how information is structured, how systems communicate, how people actually use what we build.',
      'Fundamentals transfer. Someone who understands layout, logic or data can pick up a new framework far more easily than someone who only memorised the old one.',
      'Stay curious about the new, but anchor your learning in ideas that last.',
    ],
  },
  {
    id: 'practice-progress',
    title: 'The Relationship Between Practice and Progress',
    category: 'Growth',
    intro: 'Progress is not only about time spent. It depends on how you practise — and how you notice what is changing.',
    minutes: 4,
    image: 'journalPractice',
    body: [
      'Repeating what you can already do feels productive but teaches little. Useful practice sits just beyond your comfort zone, where mistakes are likely and feedback is clear.',
      'Keep a simple record: what you tried, what worked and what to try next. Looking back over a few weeks often reveals progress you could not feel day to day.',
      'Be patient with yourself. Consistency compounds quietly, and small steps add up to genuine change.',
    ],
  },
]
