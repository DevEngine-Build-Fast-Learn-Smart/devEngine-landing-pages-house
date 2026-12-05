/** Editorial copy for the studio sections. All content describes a fictional studio. */

export const services = [
  {
    id: 'architecture',
    title: 'Architecture & Planning',
    body: 'New houses and residences conceived from the site outward — orientation, topography and climate before form.',
    scope: ['Site studies', 'Concept & masterplan', 'Planning strategy'],
    cta: 'Discuss architecture',
    icon: 'plan',
  },
  {
    id: 'interiors',
    title: 'Interior Architecture',
    body: 'Interiors designed as part of the architecture, not applied to it: proportion, joinery, light and the quiet details in between.',
    scope: ['Spatial planning', 'Joinery & finishes', 'Lighting design'],
    cta: 'Discuss interiors',
    icon: 'section',
  },
  {
    id: 'landscape',
    title: 'Landscape Design',
    body: 'Gardens, courtyards and terraces that extend the house into its setting, planted for the local climate and the passing seasons.',
    scope: ['Courtyards & terraces', 'Planting strategy', 'Water & stone'],
    cta: 'Discuss landscape',
    icon: 'landscape',
  },
  {
    id: 'bespoke',
    title: 'Bespoke Environments',
    body: 'Singular places — retreats, pavilions, hospitality suites — where a brief calls for something without precedent.',
    scope: ['Pavilions & retreats', 'Hospitality concepts', 'Custom objects'],
    cta: 'Discuss a bespoke brief',
    icon: 'bespoke',
  },
] as const

export type ServiceIcon = (typeof services)[number]['icon']

export const processSteps = [
  {
    title: 'Discover',
    body: 'We listen before we draw. Time on the site, conversations about how you live, and an honest reading of aspirations and constraints.',
  },
  {
    title: 'Concept',
    body: 'A single architectural idea takes shape — the gesture that will organise every room, view and threshold that follows.',
  },
  {
    title: 'Design',
    body: 'Materials, proportions, light and detail are refined together, tested in models and drawings until nothing feels arbitrary.',
  },
  {
    title: 'Realize',
    body: 'The design is translated into a precise, buildable vision, with drawings and specifications that protect its intent at every scale.',
  },
  {
    title: 'Complete',
    body: 'A finished place, handed over with care — and a house that will feel more like itself in ten years than it does on the first day.',
  },
] as const

export const principles = [
  {
    word: 'Light',
    title: 'Light is the first material.',
    body: 'Every plan begins with the sun’s path. We place rooms where morning and evening light will find them, and shape openings to hold the light rather than flood the space.',
    image: 'philosophyLight',
  },
  {
    word: 'Material',
    title: 'Fewer materials, used honestly.',
    body: 'Stone, timber, lime and bronze — chosen for how they age, how they feel underfoot and how they catch the light. Nothing pretends to be something else.',
    image: 'detailMaterial',
  },
  {
    word: 'Proportion',
    title: 'Calm comes from proportion.',
    body: 'Heights, widths and thresholds are tuned to the human body. Well-proportioned rooms need very little decoration to feel generous.',
    image: 'intro',
  },
  {
    word: 'Nature',
    title: 'The landscape completes the house.',
    body: 'Views are framed, not maximised. Gardens, courtyards and terraces are designed alongside the architecture so inside and outside read as one composition.',
    image: 'courtyard',
  },
  {
    word: 'Experience',
    title: 'Designed for the life inside.',
    body: 'We think about the walk from the door to the kitchen, the sound of the rooms at night, the place where you read in winter. Architecture is measured in moments.',
    image: 'interiorExtra',
  },
] as const

export type PrincipleImage = (typeof principles)[number]['image']

export const values = [
  {
    title: 'Purposeful Design',
    body: 'Every line on the drawing has a reason. If an element does not serve the light, the structure or the people inside, it does not belong.',
  },
  {
    title: 'Material Honesty',
    body: 'We let materials be what they are: stone that weathers, timber that silvers, plaster that holds the marks of the hand that laid it.',
  },
  {
    title: 'Timeless Spaces',
    body: 'We design against fashion. The measure of a good house is that, decades later, it still feels inevitable.',
  },
] as const
