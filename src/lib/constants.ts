// External Links
export const LINKS = {
  // Social Media
  instagram: 'https://www.instagram.com/fintechutd/',
  linkedin: 'https://www.linkedin.com/company/utdfintech/',
  email: 'utdallasfintech@gmail.com',
  
  // Forms
  joinForm: 'https://docs.google.com/forms/d/e/1FAIpQLScJXAtaQO5xqnQUDoklZHI0dQENjLvljTdVhVEdWFf_hycRdw/viewform',
  projectsApplication: 'https://docs.google.com/forms/d/e/1FAIpQLSfYEKdc56Nn39LY05pUGxFkfB1-1GEcrqjCmhS0vIzhSEtcGw/viewform',
  investmentsApplication: 'https://docs.google.com/forms/d/e/1FAIpQLSeN-gwMh5-eI7AkP0VyH0pkJtDwey1R_QU5mLaMTFxG9kIsdw/viewform',
}

// Navigation Items
export const NAV_ITEMS = [
  { label: 'About Us', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Membership', href: '/membership' },
  { label: 'Events', href: '/events' },
  { 
    label: 'Projects', 
    href: '/projects',
    dropdown: [
      { label: 'Projects', href: '/projects' },
      { label: 'Investments', href: '/projects#investments' },
    ]
  },
  { label: 'Sponsorships', href: '/sponsorships' },
  { label: 'Competitions', href: '/competitions' },
  { label: 'Contact', href: '/contact' },
]

// Site metadata
export const SITE_CONFIG = {
  name: 'FinTech at UTD',
  description: 'UT Dallas FinTech is a student-led organization dedicated to helping students gain practical experience at the intersection of finance and technology.',
  url: 'https://utdfintech.org',
}
