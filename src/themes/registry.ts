import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type ThemeCategory =
  | 'Wedding'
  | 'Engagement'
  | 'Birthday'
  | 'Haldi & Mehendi'
  | 'Anniversary'
  | 'Baby Shower'
  | 'Celebration'

export interface ThemeMeta {
  /** URL slug — the invitation lives at /invite/:slug */
  slug: string
  title: string
  category: ThemeCategory
  description: string
  /** Short mood words shown as chips on the card */
  highlights: string[]
  /** Which preview artwork the theme card renders */
  preview: 'iron-man' | 'sakura' | 'bodhi' | 'royal-rose' | 'golden-moment'
  /** Lazily loaded so each theme ships as its own bundle */
  component: LazyExoticComponent<ComponentType>
}

/**
 * Every invitation theme is registered here.
 * To add a theme: create src/invites/<slug>/ with its own config + components,
 * then append an entry below. Nothing else in the app needs to change.
 */
export const themes: ThemeMeta[] = [
  {
    slug: 'iron-man-wedding',
    title: 'Iron Man',
    category: 'Wedding',
    description:
      'A cinematic, arc-reactor-lit wedding invitation in metallic red and gold — with hidden surprises for every Marvel fan on the guest list.',
    highlights: ['Cinematic intro', 'Hidden Easter eggs', 'Live countdown', 'RSVP'],
    preview: 'iron-man',
    component: lazy(() => import('../invites/iron-man-wedding/IronManInvite')),
  },
  {
    slug: 'sakura-wedding',
    title: 'Sakura',
    category: 'Wedding',
    description:
      'A hand-painted anime romance: dusk skies, endless sakura petals and an original film-style score — made for Anushka & Virat.',
    highlights: ['Anime romance', 'Sakura petals', 'Original score', 'English + Hindi'],
    preview: 'sakura',
    component: lazy(() => import('../invites/sakura-wedding/SakuraInvite')),
  },
  {
    slug: 'bodhi-wedding',
    title: 'Bodhi',
    category: 'Wedding',
    description:
      'Under the Bodhi tree: a serene, golden-hour invitation with a lotus-sealed envelope, falling pipal leaves and the Ashok Chakra — made for Aarti & Akhilesh.',
    highlights: ['Envelope opening', 'Pipal leaves', 'English + मराठी', 'RSVP'],
    preview: 'bodhi',
    component: lazy(() => import('../invites/bodhi-wedding/BodhiInvite')),
  },
  {
    slug: 'royal-rose-wedding',
    title: 'Royal Rose',
    category: 'Wedding',
    description:
      'A wine-velvet book that swings open in 3D, a pull-to-reveal Save the Date scroll, swipeable festivity cards and roses that bloom as you scroll — for Akhilesh & Aarti.',
    highlights: ['3D book opening', 'Pull-the-tassel scroll', 'Swipe carousels', 'English + मराठी'],
    preview: 'royal-rose',
    component: lazy(() => import('../invites/royal-rose-wedding/RoyalRoseInvite')),
  },
  {
    slug: 'golden-moment-wedding',
    title: 'Golden Moment',
    category: 'Wedding',
    description:
      'Red velvet curtains part over a gold Ganesh ji, temple bells you can ring, a three-day Golden Moment schedule and a Dhauladhar-hills venue map — made for Shabnam & Sunny.',
    highlights: ['Curtain opening', 'Ring the bells', 'Three-day schedule', 'English + हिंदी'],
    preview: 'golden-moment',
    component: lazy(() => import('../invites/golden-moment-wedding/GoldenMomentInvite')),
  },
]

export const getTheme = (slug: string | undefined) => themes.find((t) => t.slug === slug)
