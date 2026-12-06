/**
 * Full written content for the interactive lesson preview — module 3 ("Interface design")
 * of Designing Digital Experiences (c03). Lesson ids match the course curriculum, so marking
 * a lesson complete here updates course, path, dashboard and mastery progress everywhere.
 * All copy is original, written for this fictional course.
 */
export type LessonVisual = 'first-ui' | 'grid' | 'hierarchy' | 'states'

export interface ChoiceActivity {
  kind: 'choice'
  prompt: string
  options: readonly { id: string; label: string; correct: boolean; feedback: string }[]
}

export interface SpacingActivity {
  kind: 'spacing'
  prompt: string
  /** Spacing (px) between groups that reads clearly; values inside the range are "good". */
  goodMin: number
  goodMax: number
}

export interface LessonContent {
  id: string
  objectives: readonly string[]
  intro: string
  sections: readonly { heading: string; body: readonly string[] }[]
  example: { title: string; caption: string; visual: LessonVisual }
  concepts: readonly { term: string; definition: string }[]
  takeaways: readonly string[]
  activity: ChoiceActivity | SpacingActivity
  resources: readonly string[]
}

export const PLAYER_COURSE = 'c03'
export const PLAYER_MODULE = 'c03-m3'
/** The module's final lesson is the knowledge check (rendered by the quiz block). */
export const QUIZ_LESSON = 'c03-m3-l5'

export const lessonContent: Record<string, LessonContent> = {
  'c03-m3-l1': {
    id: 'c03-m3-l1',
    objectives: [
      'Describe what a user interface needs to do before it looks good',
      'Identify the primary action on a screen',
      'Sketch a first screen using content blocks instead of decoration',
    ],
    intro:
      'Your first user interface does not need to be beautiful. It needs to be clear. Before choosing colours or icons, decide what the screen is for, who is using it and what they most need to do next.',
    sections: [
      {
        heading: 'Start with the job of the screen',
        body: [
          'Every screen exists to help someone complete a task — find a class, pay a bill, send a message. Write that task down as one sentence. If you cannot, the screen is probably trying to do too much.',
          'Next, list the content the person needs to complete the task. Keep only what supports the decision they are making right now; move everything else to another screen or a secondary area.',
        ],
      },
      {
        heading: 'Find the primary action',
        body: [
          'Most screens have one action that matters more than the rest. Make it the easiest thing to find: give it the strongest visual weight and place it where the eye arrives after reading the key content.',
          'Secondary actions are still available, but quieter. When two buttons look equally important, people hesitate.',
        ],
      },
      {
        heading: 'Sketch with boxes, not details',
        body: [
          'Draw the screen as simple labelled boxes: heading, supporting text, list, primary button. This keeps attention on structure and makes it cheap to try three different arrangements before committing to one.',
        ],
      },
    ],
    example: {
      title: 'Example: a class booking screen',
      caption: 'Content blocks first — title, essential details, one clear primary action, then quieter secondary options.',
      visual: 'first-ui',
    },
    concepts: [
      { term: 'Primary action', definition: 'The single most important thing a person can do on a screen.' },
      { term: 'Content block', definition: 'A labelled rectangle representing a piece of content in an early sketch.' },
      { term: 'Wireframe', definition: 'A low-detail layout that shows structure and priority, not visual style.' },
    ],
    takeaways: ['Write the screen’s job in one sentence', 'Give one action clear priority', 'Sketch structure before style'],
    activity: {
      kind: 'choice',
      prompt: 'A booking screen shows class details. Which arrangement makes the primary action clearest?',
      options: [
        { id: 'a', label: 'Three equally styled buttons: Book, Share, Save', correct: false, feedback: 'Equal weight makes people hesitate — nothing tells them which action matters most.' },
        { id: 'b', label: 'One solid “Book this class” button below the details, with Share and Save as quiet text links', correct: true, feedback: 'Yes. The primary action is strongest and arrives after the information needed to decide.' },
        { id: 'c', label: 'The Book button at the very top, before the class details', correct: false, feedback: 'Asking for a decision before showing the information needed to make it adds friction.' },
      ],
    },
    resources: ['Screen-job worksheet (sample)', 'Wireframe block kit (sample)', 'Reading: “Clarity before style” notes'],
  },
  'c03-m3-l2': {
    id: 'c03-m3-l2',
    objectives: ['Use a simple grid to align content', 'Apply a consistent spacing scale', 'Group related items with proximity'],
    intro:
      'Layout is how an interface tells people what belongs together. A grid gives elements something to align to; a spacing scale gives the gaps between them a rhythm people can feel even if they never notice it.',
    sections: [
      {
        heading: 'Grids give you edges to share',
        body: [
          'A grid is a set of columns and gutters. When elements share edges, a screen looks calm and intentional. On phones a four-column grid is often enough; wider screens may use eight or twelve.',
          'You do not need to fill every column. Empty columns create breathing room and help the important content stand out.',
        ],
      },
      {
        heading: 'Choose a spacing scale',
        body: [
          'Pick a small set of spacing values — for example 4, 8, 16, 24, 32 and 48 pixels — and use only those. Consistent gaps make an interface feel organised and make decisions faster for you.',
        ],
      },
      {
        heading: 'Proximity creates groups',
        body: [
          'Items that are close together are read as related. Keep the space inside a group smaller than the space between groups. If a label sits halfway between two fields, people cannot tell which one it describes.',
        ],
      },
    ],
    example: { title: 'Example: a four-column mobile grid', caption: 'Cards share column edges; space inside each group is smaller than space between groups.', visual: 'grid' },
    concepts: [
      { term: 'Gutter', definition: 'The fixed gap between grid columns.' },
      { term: 'Spacing scale', definition: 'A limited set of spacing values used consistently across an interface.' },
      { term: 'Proximity', definition: 'The principle that items placed close together are perceived as related.' },
    ],
    takeaways: ['Align elements to shared edges', 'Use a small, consistent spacing scale', 'Inside-group gaps < between-group gaps'],
    activity: {
      kind: 'spacing',
      prompt: 'Drag the slider until the two groups of fields read as separate groups, while each group still holds together.',
      goodMin: 24,
      goodMax: 40,
    },
    resources: ['Grid starter file (sample)', 'Spacing scale reference (sample)'],
  },
  'c03-m3-l3': {
    id: 'c03-m3-l3',
    objectives: ['Create visual hierarchy with size, weight and colour', 'Build a small type scale', 'Keep body text comfortable to read'],
    intro:
      'Hierarchy is the order in which people notice things. You create it with contrast — in size, weight, colour and space. Good hierarchy lets someone understand a screen in a two-second glance.',
    sections: [
      {
        heading: 'Contrast creates order',
        body: [
          'If everything is bold, nothing is. Decide what should be read first, second and third, then make each level clearly different from the next. Size and weight do most of the work; colour should support, not replace them.',
        ],
      },
      {
        heading: 'A small type scale',
        body: [
          'Most interfaces need only four or five text styles: a page title, a section heading, body text, a small label and perhaps a large display style. Fewer styles make each one more meaningful.',
          'Keep body text at a comfortable size with generous line height, and limit line length so the eye can find the next line easily.',
        ],
      },
    ],
    example: { title: 'Example: three levels of hierarchy', caption: 'Title, supporting text and metadata are distinguished by size and weight first, colour second.', visual: 'hierarchy' },
    concepts: [
      { term: 'Visual hierarchy', definition: 'The arrangement of elements to show their order of importance.' },
      { term: 'Type scale', definition: 'A defined set of text sizes and weights used throughout a product.' },
      { term: 'Line length', definition: 'The number of characters per line; roughly 45–75 is comfortable for reading.' },
    ],
    takeaways: ['Decide the reading order first', 'Use size and weight before colour', 'Keep a small, consistent type scale'],
    activity: {
      kind: 'choice',
      prompt: 'Which change best clarifies hierarchy on a card where the title and description look the same?',
      options: [
        { id: 'a', label: 'Make the description a brighter colour', correct: false, feedback: 'Colour alone is a weak signal and can hurt readability; it also pulls focus to the less important text.' },
        { id: 'b', label: 'Make the title larger and heavier than the description', correct: true, feedback: 'Right — size and weight create a clear first and second level.' },
        { id: 'c', label: 'Put both in capital letters', correct: false, feedback: 'All-caps reduces readability and does not distinguish the two levels.' },
      ],
    },
    resources: ['Type scale worksheet (sample)', 'Hierarchy critique checklist (sample)'],
  },
  'c03-m3-l4': {
    id: 'c03-m3-l4',
    objectives: ['Break a screen into reusable components', 'Design the states a component can be in', 'Communicate state without relying on colour alone'],
    intro:
      'Components are the reusable building blocks of an interface — buttons, inputs, cards. Each one lives in several states, and designing those states is what makes an interface feel trustworthy.',
    sections: [
      {
        heading: 'Spot the repeating pieces',
        body: [
          'Look across your screens for elements that repeat with small variations. Designing them once as components keeps the product consistent and lets you improve every instance at the same time.',
        ],
      },
      {
        heading: 'Design every state',
        body: [
          'A button is not one design but several: default, hover, focus, pressed, loading and disabled. An input adds filled, error and success. Missing states are where interfaces feel broken.',
          'Make focus states clearly visible for keyboard users, and pair colour changes with another signal — an icon, text or outline — so state is clear to everyone.',
        ],
      },
    ],
    example: { title: 'Example: one button, five states', caption: 'Default, hover, focus, loading and disabled — each distinct without relying on colour alone.', visual: 'states' },
    concepts: [
      { term: 'Component', definition: 'A reusable interface element designed once and used many times.' },
      { term: 'State', definition: 'A condition a component can be in, such as hover, focus, error or disabled.' },
      { term: 'Focus indicator', definition: 'The visible outline that shows which element keyboard input will affect.' },
    ],
    takeaways: ['Design components, not one-off screens', 'List every state before polishing', 'Never signal state with colour alone'],
    activity: {
      kind: 'choice',
      prompt: 'How should an input show an error so that everyone notices it?',
      options: [
        { id: 'a', label: 'Turn the border red', correct: false, feedback: 'Colour alone can be missed by people with colour-vision differences.' },
        { id: 'b', label: 'Red border plus an icon and a short message explaining how to fix it', correct: true, feedback: 'Yes — several signals, and the message tells people what to do next.' },
        { id: 'c', label: 'Clear the field so they can start again', correct: false, feedback: 'Removing what someone typed makes errors more frustrating, not clearer.' },
      ],
    },
    resources: ['Component state matrix (sample)', 'Accessible states checklist (sample)'],
  },
}
