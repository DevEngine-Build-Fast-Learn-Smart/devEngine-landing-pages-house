import type { DestinationId } from './destinations.ts'
import type { ImageKey } from './images.ts'

/** Destination "chapters" — atmospheric editorial writing, deliberately free of practical claims. */
export interface Chapter {
  id: string
  number: string
  title: string
  destinationId: DestinationId
  body: string
  image: ImageKey
}

export const chapters: Chapter[] = [
  {
    id: 'rhythm',
    number: 'I',
    title: 'The rhythm of the Maldives',
    destinationId: 'maldives',
    body: 'Here, time is kept by water. The lagoon brightens with the morning, softens at noon and turns to glass at dusk — and you find yourself keeping the same slow tempo.',
    image: 'azure3',
  },
  {
    id: 'timeless',
    number: 'II',
    title: 'The timeless beauty of the Amalfi Coast',
    destinationId: 'amalfi',
    body: 'Stairways instead of streets, terraces instead of gardens. The coast asks you to climb a little, then rewards you with a view and a table in the sun.',
    image: 'casa1',
  },
  {
    id: 'quiet',
    number: 'III',
    title: 'The quiet landscapes of Kyoto',
    destinationId: 'kyoto',
    body: 'A garden designed to be seen from one place, a path that turns just when you expect it to continue. Quiet, here, is something carefully made.',
    image: 'kiso1',
  },
  {
    id: 'spirit',
    number: 'IV',
    title: 'The spirit of Bali',
    destinationId: 'bali',
    body: 'Green light, warm rain and the sound of water everywhere. Architecture opens itself to the weather, and the boundary between inside and out simply disappears.',
    image: 'sereia1',
  },
  {
    id: 'colors',
    number: 'V',
    title: 'The colours of Marrakech',
    destinationId: 'marrakech',
    body: 'Ochre, rose and clay, deepening as the sun moves across the walls. Step through a doorway and the noise falls away into a courtyard of shade and still water.',
    image: 'alira1',
  },
  {
    id: 'stillness',
    number: 'VI',
    title: 'The stillness of the Dolomites',
    destinationId: 'dolomites',
    body: 'Morning mist in the valleys, peaks catching the last light of the day. Mountains have a way of making everything else feel wonderfully small.',
    image: 'valea1',
  },
]

export interface JournalStory {
  id: string
  category: string
  title: string
  description: string
  readTime: string
  cover: ImageKey
  body: string[]
}

export const journal: JournalStory[] = [
  {
    id: 'beyond-the-blue',
    category: 'Island Escapes',
    title: 'Beyond the Blue: A Guide to Island Escapes',
    description: 'What makes an island feel like a world of its own — and how to choose the one that suits you.',
    readTime: '4 min read',
    cover: 'destMaldives',
    body: [
      'An island escape is about more than the view. It is the feeling of arriving somewhere complete — a place with its own pace, its own light and a horizon in every direction.',
      'Choose by rhythm rather than by checklist. Some islands are made for doing very little; others invite you out onto the reef or across the water every day. Decide which kind of quiet you are looking for.',
      'Then let the island set the schedule: early swims, long lunches and evenings that start when the sky changes colour.',
    ],
  },
  {
    id: 'slow-travel',
    category: 'Perspective',
    title: 'The Beauty of Slow Travel',
    description: 'Fewer places, longer stays and the pleasure of really getting to know somewhere.',
    readTime: '5 min read',
    cover: 'kiso3',
    body: [
      'Slow travel begins with a simple decision: stay longer in fewer places. The first days are for arriving; the best ones usually come after.',
      'Give yourself unscheduled time. Return to the same café, walk the same street at different hours and let small routines form. A place reveals itself to the people who stay.',
      'You may see less, but you will remember more.',
    ],
  },
  {
    id: 'mediterranean',
    category: 'Destinations',
    title: 'A Different Perspective on the Mediterranean',
    description: 'Looking past the postcards toward the terraces, tables and quiet hours of the coast.',
    readTime: '4 min read',
    cover: 'casa3',
    body: [
      'The Mediterranean is famous for its views, but its real charm is in its rhythms — the long lunch, the late swim, the evening walk.',
      'Look up from the obvious viewpoints and you find the details: hand-painted tiles, lemon trees in courtyards, tables set in the shade of a vine.',
      'Travel here at a gentle pace, and let meals rather than sights shape your days.',
    ],
  },
  {
    id: 'mountains',
    category: 'Retreats',
    title: 'Finding Quiet in the Mountains',
    description: 'Why high places make such good places to rest — and how to make the most of them.',
    readTime: '3 min read',
    cover: 'valea3',
    body: [
      'Mountains change your sense of scale. A morning on the trail clears the mind in a way that is hard to find anywhere else.',
      'Balance active days with real rest: a slow breakfast, a sauna, an afternoon by the window with a book.',
      'The best mountain retreats are equally good in fog and in sunshine — that is when you know the place itself is the point.',
    ],
  },
  {
    id: 'architecture',
    category: 'Design',
    title: 'Travel Through Architecture and Design',
    description: 'How the buildings we stay in shape the way we experience a place.',
    readTime: '5 min read',
    cover: 'alira3',
    body: [
      'A well-designed place to stay does more than shelter you. It frames the landscape, filters the light and sets the pace of your day.',
      'Notice how a courtyard cools the air, how a veranda turns a garden into a room, how a window can make a mountain part of the interior.',
      'Travelling with an eye for design turns every stay into a small lesson in how to live well.',
    ],
  },
]

/** Clearly illustrative, anonymous travel notes — not reviews, not real guests. */
export const travelNotes = [
  { text: 'We stopped checking the time on the second day. The light told us everything we needed to know.', context: 'On island time' },
  { text: 'The best moment was the quietest one — tea on the veranda while the garden slowly woke up.', context: 'On stillness' },
  { text: 'Every meal seemed to come with a view, and every view seemed to call for another hour at the table.', context: 'On the coast' },
] as const

export const principles = [
  {
    number: '01',
    title: 'Carefully Curated Places',
    body: 'A small collection, chosen for character rather than size. Every place should feel like it could only exist where it is.',
  },
  {
    number: '02',
    title: 'Distinctive Experiences',
    body: 'Stays that open onto something more — a garden, a reef, a kitchen, a trail — so the journey continues beyond the room.',
  },
  {
    number: '03',
    title: 'Considered Hospitality',
    body: 'Warmth without fuss. Design, service and space shaped around the art of feeling at ease.',
  },
  {
    number: '04',
    title: 'Personal Travel Discovery',
    body: 'Tools that help you find your kind of escape — by mood, landscape and pace, not just by price and dates.',
  },
] as const
