export interface SponsorTier {
  id: string
  name: string
  price: string
  description: string
  benefits: string[]
  highlighted?: boolean
}

export interface Sponsor {
  id: string
  name: string
  logo: string
  tier: string
  website?: string
}

export const sponsorshipIntro = {
  headline: 'Partner with UTD FinTech',
  description: `We are dedicated to the study and development of products & solutions in the financial technology space. 
  We aspire to accomplish this by enabling students to delve into the intricacies of capital markets, 
  contemporary digital payment infrastructure, and robo-advisors, thereby equipping them with valuable industry insights.`,
}

export const audienceStats = [
  { 
    metric: '43.2%', 
    label: 'Computer Science',
    description: 'Primary major among our members'
  },
  {
    metric: '27.8%',
    label: 'Finance',
    description: 'Strong finance representation'
  },
  {
    metric: '22.1%',
    label: 'IT & Systems',
    description: 'Information Technology majors'
  },
  {
    metric: '29.7%',
    label: 'Freshmen',
    description: 'Building future talent early'
  },
]

export const sponsorTiers: SponsorTier[] = [
  {
    id: 'gold',
    name: 'Gold',
    price: '$1,500/sem',
    description: 'Maximum visibility and engagement with exclusive benefits',
    benefits: [
      'Company logo on FinTech UTD merchandise and website',
      'Multiple networking, speaker, or workshop events per semester',
      'Priority access for events & workshops',
      '1 networking, speaker, or workshop event per semester',
      '1 additional event per semester open to ALL university students',
      'Special company recruitment/event announcements via all club channels',
      'Logo featured on all channels & the FinTech UTD website',
      'Social media posts highlighting the company\'s sponsorship',
      'Access to a resume bank of FinTech UTD club members',
    ],
    highlighted: true,
  },
  {
    id: 'silver',
    name: 'Silver',
    price: '$1,000/sem',
    description: 'Premium partnership with substantial brand exposure',
    benefits: [
      'Priority access for events & workshops',
      '1 networking, speaker, or workshop event per semester',
      '1 additional event per semester open to ALL university students',
      'Special company recruitment/event announcements via all club channels',
      'Logo featured on all channels & the FinTech UTD website',
      'Social media posts highlighting the company\'s sponsorship',
      'Access to a resume bank of FinTech UTD club members',
    ],
  },
  {
    id: 'bronze',
    name: 'Bronze',
    price: '$500/sem',
    description: 'Entry-level partnership with key benefits',
    benefits: [
      'Special company recruitment/event announcements via all club channels',
      'Logo featured on all channels & the FinTech UTD website',
      'Social media posts highlighting the company\'s sponsorship',
      'Access to a resume bank of FinTech UTD club members',
    ],
  },
]

export const currentSponsors: Sponsor[] = [
  // PLACEHOLDER sponsors - replace with actual sponsors
  {
    id: 'sponsor-1',
    name: 'Partner Company',
    logo: '/sponsors/placeholder-1.png',
    tier: 'platinum',
  },
  {
    id: 'sponsor-2',
    name: 'Partner Company',
    logo: '/sponsors/placeholder-2.png',
    tier: 'gold',
  },
  {
    id: 'sponsor-3',
    name: 'Partner Company',
    logo: '/sponsors/placeholder-3.png',
    tier: 'silver',
  },
]

export const partnerBenefits = [
  {
    title: 'Projects',
    description: 'Extensive full-stack & data science projects in the FinTech space. Your sponsorship helps fund cloud platforms and hosting services.',
  },
  {
    title: 'Speaker Series',
    description: 'Speaker and Q&A events hosted by speakers from various FinTech companies. Share your expertise with engaged students.',
  },
  {
    title: 'Workshops',
    description: 'Technical & non-technical workshops led by industry professionals & students. Train future talent in your tech stack.',
  },
  {
    title: 'Talent Pipeline',
    description: 'Connect with motivated students actively pursuing careers in fintech. Access our resume bank of qualified candidates.',
  },
]

export const areasOfUse = [
  {
    title: 'Merchandise & Club Events',
    description: 'To fund the purchase of merchandise that contain the FinTech UTD logo in order to boost the organization\'s spirit & reach on campus. Host events on campus & continuously provide educational resources to students.',
  },
  {
    title: 'Hosting Services',
    description: 'To fund the purchase of cloud platforms and other hosting services in order to improve the quality of our projects, and in effect, improve the learning experiences of our organization\'s members.',
  },
  {
    title: 'Cash Prizes',
    description: 'To host project-based competitions within the organization and reward the winners with a cash prize!',
  },
]
