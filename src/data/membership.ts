export interface Benefit {
  id: string
  title: string
  description: string
  icon: 'project' | 'workshop' | 'network' | 'competition' | 'career' | 'community'
}

export interface Step {
  number: number
  title: string
  description: string
}

export const membershipIntro = {
  headline: 'Join the Future of Finance',
  description: `Become part of a community that's shaping the intersection of finance and technology. 
  As a UTD FinTech member, you'll gain access to exclusive resources, hands-on projects, 
  and connections that will accelerate your career.`,
}

export const benefits: Benefit[] = [
  {
    id: 'projects',
    title: 'Hands-On Projects',
    description: 'Work on real fintech applications including trading algorithms, blockchain solutions, and data analytics tools.',
    icon: 'project',
  },
  {
    id: 'workshops',
    title: 'Technical Workshops',
    description: 'Learn from industry experts and gain practical skills in Python, machine learning, and financial modeling.',
    icon: 'workshop',
  },
  {
    id: 'networking',
    title: 'Industry Networking',
    description: 'Connect with professionals from leading financial institutions and tech companies through our sponsor events.',
    icon: 'network',
  },
  {
    id: 'competitions',
    title: 'Competitions',
    description: 'Participate in trading competitions, hackathons, and case studies to test and showcase your skills.',
    icon: 'competition',
  },
  {
    id: 'career',
    title: 'Career Development',
    description: 'Access exclusive job postings, resume reviews, and interview preparation resources.',
    icon: 'career',
  },
  {
    id: 'community',
    title: 'Supportive Community',
    description: 'Join a diverse group of passionate students who support each other in learning and professional growth.',
    icon: 'community',
  },
]

export const joinSteps: Step[] = [
  {
    number: 1,
    title: 'Complete Application',
    description: 'Fill out our membership form with your information and interests.',
  },
  {
    number: 2,
    title: 'Attend Event',
    description: 'Join one of our events to learn about opportunities and meet the team.',
  },
  {
    number: 3,
    title: 'Get Involved',
    description: 'Start attending events, join a project team, and become an active member.',
  },
]

export const testimonials = [
  {
    id: 'testimonial-1',
    quote: 'FinTech gave me the hands-on experience I needed to land my dream internship at a major bank.',
    author: 'Former Member', // PLACEHOLDER
    role: 'Software Engineer', // PLACEHOLDER
  },
  {
    id: 'testimonial-2',
    quote: 'The projects and workshops prepared me better than any class for a career in quantitative finance.',
    author: 'Former Member', // PLACEHOLDER
    role: 'Quant Analyst', // PLACEHOLDER
  },
  {
    id: 'testimonial-3',
    quote: 'The network I built through FinTech has been invaluable throughout my career.',
    author: 'Former Member', // PLACEHOLDER
    role: 'Product Manager', // PLACEHOLDER
  },
]

export const faqs = [
  {
    question: 'Who can join UTD FinTech?',
    answer: 'Any UTD student interested in finance and technology is welcome to join, regardless of major or experience level.',
  },
  {
    question: 'Is there a membership fee?',
    answer: 'We have a nominal semester dues that help fund our events and activities. Contact us for current pricing.',
  },
  {
    question: 'Do I need coding experience?',
    answer: 'No prior coding experience is required. We offer workshops for all skill levels and have roles for various interests.',
  },
  {
    question: 'How much time commitment is expected?',
    answer: 'Members typically spend 2-5 hours per week on FinTech activities, depending on their involvement level.',
  },
]
