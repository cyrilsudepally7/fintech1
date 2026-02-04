export interface Pillar {
  id: string
  title: string
  description: string
  icon: 'education' | 'innovation' | 'community' | 'leadership' | 'experience'
}

export interface AboutSlide {
  id: string
  image: string
  alt: string
}

export const missionStatement = {
  headline: 'Bridging Finance & Technology',
  statement: `UT Dallas FinTech is a student-led organization at the forefront of financial technology innovation. 
  We empower students to explore, understand, and build the future of finance through hands-on projects, 
  industry connections, and collaborative learning experiences.`,
  subtext: `Our mission is to cultivate the next generation of fintech leaders by providing practical experience, 
  fostering innovation, and building a community that bridges the gap between traditional finance and emerging technologies.`,
}

export const pillars: Pillar[] = [
  {
    id: 'education',
    title: 'Education',
    description: 'We provide comprehensive learning opportunities through workshops, seminars, and hands-on training covering blockchain, algorithmic trading, machine learning in finance, and more.',
    icon: 'education',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Through our projects and investment programs, members develop real-world applications and strategies that push the boundaries of what technology can achieve in financial services.',
    icon: 'innovation',
  },
  {
    id: 'community',
    title: 'Community',
    description: 'We foster a supportive network of like-minded individuals passionate about fintech, creating lasting connections between students, alumni, and industry professionals.',
    icon: 'community',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    description: 'Our organization provides opportunities for members to develop leadership skills through project management, team collaboration, and organizational roles.',
    icon: 'leadership',
  },
  {
    id: 'experience',
    title: 'Experience',
    description: 'Members gain practical, resume-building experience through competitions, corporate partnerships, and industry events that prepare them for careers in fintech.',
    icon: 'experience',
  },
]

// Slideshow images for the About hero
export const aboutSlides: AboutSlide[] = [
  {
    id: 'slide-1',
    image: '/about/slide-1.jpg',
    alt: 'UTD FinTech members at a conference',
  },
  {
    id: 'slide-2',
    image: '/about/slide-2.jpg',
    alt: 'FinTech workshop session',
  },
  {
    id: 'slide-3',
    image: '/about/slide-3.jpg',
    alt: 'Team collaboration meeting',
  },
  {
    id: 'slide-4',
    image: '/about/slide-4.jpg',
    alt: 'Networking event',
  },
  {
    id: 'slide-5',
    image: '/about/slide-5.jpg',
    alt: 'Competition winners',
  },
]

export const stats = [
  { label: 'Active Members', value: '200+' }, // PLACEHOLDER
  { label: 'Projects Completed', value: '15+' }, // PLACEHOLDER
  { label: 'Industry Partners', value: '10+' }, // PLACEHOLDER
  { label: 'Events Per Year', value: '20+' }, // PLACEHOLDER
]
