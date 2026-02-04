export interface Event {
  id: string
  title: string
  type: 'workshop' | 'speaker' | 'social' | 'competition' | 'networking'
  description: string
  date?: string
}

export const eventsIntro = {
  headline: 'Experience FinTech',
  subheadline: 'Workshops • Speakers • Networking • Competitions',
  description: `From industry speakers to hands-on workshops, our events bring the world of fintech to life. 
  Stay connected with our community and never miss an opportunity to learn and grow.`,
}

export const eventTypes = [
  {
    id: 'workshops',
    title: 'Workshops',
    description: 'Hands-on technical sessions covering trading algorithms, blockchain development, and more.',
    icon: 'code',
  },
  {
    id: 'speakers',
    title: 'Speaker Series',
    description: 'Industry leaders share insights on the latest trends and career opportunities in fintech.',
    icon: 'mic',
  },
  {
    id: 'networking',
    title: 'Networking',
    description: 'Connect with fellow members, alumni, and industry professionals at our social events.',
    icon: 'users',
  },
  {
    id: 'competitions',
    title: 'Competitions',
    description: 'Test your skills in trading competitions, hackathons, and case study challenges.',
    icon: 'trophy',
  },
]

// Sample upcoming events - these would be replaced with real data
export const upcomingEvents: Event[] = [
  {
    id: 'event-1',
    title: 'Intro to Algorithmic Trading',
    type: 'workshop',
    description: 'Learn the basics of building trading algorithms with Python.',
    date: 'Coming Soon', // PLACEHOLDER
  },
  {
    id: 'event-2',
    title: 'Industry Speaker: Goldman Sachs',
    type: 'speaker',
    description: 'Hear from professionals about careers in fintech.',
    date: 'Coming Soon', // PLACEHOLDER
  },
  {
    id: 'event-3',
    title: 'Spring Social Mixer',
    type: 'social',
    description: 'Network with fellow members and enjoy refreshments.',
    date: 'Coming Soon', // PLACEHOLDER
  },
]

export const eventHighlights = [
  'Weekly technical workshops',
  'Monthly industry speaker events',
  'Semester-long project showcases',
  'Annual fintech competition',
  'Networking mixers with sponsors',
  'Career development sessions',
]
