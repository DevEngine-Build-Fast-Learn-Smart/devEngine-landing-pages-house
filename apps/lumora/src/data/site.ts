/**
 * Site configuration. `name` is used in the mandatory DevEngine licence notice.
 * Every DevEngine design must keep the licence notice (see memory.md §12 / LicenceNotice.tsx).
 */
export const site = {
  name: 'LUMORA',
  tagline: 'Learn Without Limits.',
  statement: 'Discover your potential. Build meaningful skills. Keep moving forward.',
  description:
    'A fictional online learning platform concept — structured courses, learning paths, practice and progress in one thoughtful experience.',
  legal: {
    owner: 'DevEngine',
    copyrightYear: 2026,
    /** Official DevEngine purchase/licensing page (supplied by the owner). Empty → plain text, never a dead link. */
    purchaseUrl: 'https://www.devenginehq.com/landing-page-designs',
    /** Official DevEngine contact page for licensing inquiries. Empty → plain text. */
    contactUrl: 'https://www.devenginehq.com/home#contact',
  },
  disclosure:
    'LUMORA is a fictional online learning platform concept developed for demonstration purposes. All courses, lessons, instructors, learning paths, progress data, achievements, and membership offers are illustrative and do not represent an accredited educational service.',
  announcements: ['Curiosity is the beginning of everything.', 'Your next skill starts here.'],
} as const

/** Primary navigation. `id` is the section anchor. */
export const nav = [
  { id: 'explore', label: 'Explore' },
  { id: 'paths', label: 'Learning Paths' },
  { id: 'teams', label: 'For Teams' },
  { id: 'instructors', label: 'Instructors' },
  { id: 'about', label: 'About' },
] as const

export const footerLinks = [
  { id: 'explore', label: 'Explore Courses' },
  { id: 'categories', label: 'Categories' },
  { id: 'paths', label: 'Learning Paths' },
  { id: 'instructors', label: 'Instructors' },
  { id: 'about', label: 'About' },
  { id: 'journal', label: 'Journal' },
  { id: 'faq', label: 'FAQ' },
] as const

export const footerProduct = [
  { id: 'lesson', label: 'Lesson preview' },
  { id: 'practice', label: 'Knowledge check' },
  { id: 'dashboard', label: 'Learning dashboard' },
  { id: 'projects', label: 'Practice projects' },
  { id: 'plans', label: 'Plans' },
  { id: 'community', label: 'Community' },
] as const

export const steps = [
  { n: '01', title: 'Explore', text: 'Discover topics and courses that match your interests.', target: 'categories' },
  { n: '02', title: 'Choose', text: 'Select a structured course or learning path.', target: 'paths' },
  { n: '03', title: 'Learn', text: 'Follow organized lessons and understand key concepts.', target: 'lesson' },
  { n: '04', title: 'Practice', text: 'Test your knowledge through exercises and practical projects.', target: 'practice' },
  { n: '05', title: 'Progress', text: 'Review your learning activity and continue developing your skills.', target: 'progress' },
] as const

export type PrincipleId = 'structured' | 'projects' | 'pace' | 'progress' | 'discovery' | 'accessible'

export const principles: readonly { id: PrincipleId; title: string; text: string }[] = [
  { id: 'structured', title: 'Structured Learning', text: 'Courses are organised into modules and short lessons, so you always know where you are and what comes next.' },
  { id: 'projects', title: 'Practical Projects', text: 'Each course ends in something you make — a site, an identity, an analysis — so ideas turn into work.' },
  { id: 'pace', title: 'Flexible Learning Pace', text: 'Lessons are sized for short sessions. Pause, return and pick up exactly where you left off.' },
  { id: 'progress', title: 'Clear Progress Tracking', text: 'Lesson, course and path progress update as you go, with a weekly rhythm you can see at a glance.' },
  { id: 'discovery', title: 'Thoughtful Course Discovery', text: 'Search, categories, levels and durations help you find a sensible next step instead of an endless list.' },
  { id: 'accessible', title: 'Accessible Learning Experiences', text: 'Readable lessons, keyboard-friendly controls and clear states are part of the design, not an afterthought.' },
]

export const faq: readonly { q: string; a: string }[] = [
  { q: 'What is LUMORA?', a: 'LUMORA is a fictional online learning platform concept. This page demonstrates how course discovery, learning paths, lessons, practice and progress could come together in one experience.' },
  { q: 'Who can use the platform?', a: 'The concept is designed for curious adults at any stage — people starting something new, building on existing skills or exploring a change of direction. In this demonstration, anyone can explore every feature.' },
  { q: 'What categories are available?', a: 'Six: Technology & Development, Design & Creativity, Business & Entrepreneurship, Data & AI, Marketing & Communication, and Personal & Professional Growth.' },
  { q: 'Do I need previous experience?', a: 'No. Many sample courses are marked Beginner, and each course lists its prerequisites. Use the level filter in the catalog to find a comfortable starting point.' },
  { q: 'What are learning paths?', a: 'A learning path is an ordered sequence of courses towards a broader skill area, such as frontend development or product design. Each step explains why it comes where it does.' },
  { q: 'How does course progress work?', a: 'Marking lessons complete updates the course’s progress, which also updates any path that includes the course, your dashboard and the skill-area views. In this demo it is all calculated in your browser.' },
  { q: 'Can I practice what I learn?', a: 'Yes. Lessons include short activities, modules end with a knowledge check, and every course includes a practical project brief.' },
  { q: 'Do all courses offer certificates?', a: 'No. LUMORA is a concept and does not issue certificates, credentials or qualifications of any kind.' },
  { q: 'Is LUMORA a real educational institution?', a: 'No. LUMORA is fictional and is not an accredited educational service. Courses, instructors and learning paths are illustrative.' },
  { q: 'Can I purchase a membership?', a: 'No. The plans shown are sample concepts with illustrative prices. Nothing can be purchased and no payment details are ever requested.' },
  { q: 'Does the learning dashboard store real progress?', a: 'Only on this device. Demo progress — completed lessons, quiz scores, your wishlist — is saved in your browser’s local storage so it survives a refresh. Nothing is sent anywhere, and you can reset it at any time.' },
  { q: 'How does the demonstration work?', a: 'The dashboard starts with a fictional sample learner. Complete a lesson, finish the knowledge check or enrol in a course, and the progress, mastery and achievements update immediately.' },
]
