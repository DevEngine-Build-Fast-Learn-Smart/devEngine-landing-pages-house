/**
 * Knowledge check for module 3 of Designing Digital Experiences. Sample practice questions —
 * not an accredited exam. Each question has exactly one correct option and an explanation.
 */
export interface QuizQuestion {
  id: string
  question: string
  options: readonly string[]
  /** Index into `options`. */
  answer: number
  explanation: string
}

export const quiz: readonly QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the main purpose of user research in product design?',
    options: ['To select brand colors', 'To understand users and their needs', 'To add animations', 'To determine the hosting provider'],
    answer: 1,
    explanation: 'User research helps teams understand who they are designing for, what those people are trying to do and what gets in their way — so design decisions are based on evidence, not guesses.',
  },
  {
    id: 'q2',
    question: 'A screen has three buttons with identical styling. What is the most likely problem?',
    options: ['The screen will load slowly', 'People cannot tell which action matters most', 'The buttons are not accessible to screen readers', 'There is nothing wrong with it'],
    answer: 1,
    explanation: 'When every action has equal visual weight, people hesitate. Giving the primary action the strongest weight makes the next step obvious.',
  },
  {
    id: 'q3',
    question: 'Why should the space inside a group be smaller than the space between groups?',
    options: ['It saves screen space', 'It makes text easier to translate', 'Proximity tells people which items belong together', 'It improves loading performance'],
    answer: 2,
    explanation: 'People read items placed close together as related. Consistent, smaller inside-group gaps make the structure of a screen clear at a glance.',
  },
  {
    id: 'q4',
    question: 'Which is the strongest way to create visual hierarchy between a title and its description?',
    options: ['Use a different colour only', 'Change size and weight', 'Use capital letters for both', 'Add an underline to the description'],
    answer: 1,
    explanation: 'Size and weight are the most reliable hierarchy signals. Colour can support them but should not be the only difference.',
  },
  {
    id: 'q5',
    question: 'What makes an error state on a form field accessible to the most people?',
    options: ['A red border alone', 'Clearing the field automatically', 'A colour change plus an icon and a message explaining the fix', 'A sound effect'],
    answer: 2,
    explanation: 'Combining signals — colour, icon and text — ensures the error is noticed regardless of colour vision, and the message tells people how to recover.',
  },
]
