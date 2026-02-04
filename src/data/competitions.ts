export interface Competition {
  id: string
  name: string
  description: string
  type: 'trading' | 'hackathon' | 'case' | 'pitch'
  external?: boolean
}

export const competitionsIntro = {
  headline: 'Compete & Excel',
  description: `Test your skills against the best. UTD FinTech members participate in prestigious 
  competitions ranging from trading challenges to fintech hackathons. We provide preparation, 
  mentorship, and team-building support to help you succeed.`,
}

export const competitionTypes = [
  {
    id: 'trading',
    title: 'Trading Competitions',
    description: 'Put your market analysis and trading strategies to the test in simulated and paper trading competitions.',
    examples: ['Stock Trading Simulation', 'Options Strategy Challenge', 'Crypto Trading Competition'],
  },
  {
    id: 'hackathons',
    title: 'Hackathons',
    description: 'Build innovative fintech solutions under time pressure and present to industry judges.',
    examples: ['Fintech Hackathon', 'Blockchain Build Challenge', 'AI in Finance Sprint'],
  },
  {
    id: 'case-studies',
    title: 'Case Competitions',
    description: 'Analyze real business problems and present strategic recommendations to panels of professionals.',
    examples: ['Consulting Case Competition', 'Investment Banking Case', 'Venture Capital Pitch'],
  },
]

export const pastCompetitions: Competition[] = [
  {
    id: 'comp-1',
    name: 'National Trading Competition', // PLACEHOLDER
    description: 'Achieved top 10 placement among 100+ university teams.',
    type: 'trading',
    external: true,
  },
  {
    id: 'comp-2',
    name: 'Fintech Hackathon', // PLACEHOLDER
    description: 'Built a blockchain-based payment solution in 48 hours.',
    type: 'hackathon',
    external: true,
  },
  {
    id: 'comp-3',
    name: 'Internal Trading Challenge', // PLACEHOLDER
    description: 'Semester-long competition among members with real-time leaderboards.',
    type: 'trading',
    external: false,
  },
]

export const preparationSupport = [
  {
    title: 'Technical Training',
    description: 'Workshops on financial modeling, coding, and analysis tools.',
  },
  {
    title: 'Mock Competitions',
    description: 'Practice rounds and simulations to prepare for the real thing.',
  },
  {
    title: 'Mentorship',
    description: 'Guidance from experienced members and industry professionals.',
  },
  {
    title: 'Team Building',
    description: 'Help forming balanced teams with complementary skills.',
  },
]

export const achievements = [
  { stat: '5+', label: 'Competition Wins' }, // PLACEHOLDER
  { stat: '20+', label: 'Competitions Entered' }, // PLACEHOLDER
  { stat: '50+', label: 'Participants' }, // PLACEHOLDER
  { stat: '10+', label: 'Top 10 Finishes' }, // PLACEHOLDER
]
