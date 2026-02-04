export interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  semester?: string
  team?: string[]
  winner?: boolean
}

export interface InvestmentFund {
  id: string
  name: string
  description: string
  focus: string[]
  performance?: string // PLACEHOLDER
}

export const projectsIntro = {
  headline: 'Building the Future of Finance',
  description: `Our projects program gives members hands-on experience developing real-world fintech solutions. 
  Teams work on cutting-edge technologies including blockchain, algorithmic trading, machine learning, 
  and data analytics to create innovative financial applications.`,
}

export const featuredProjects: Project[] = [
  {
    id: 'project-1',
    title: 'Algorithmic Trading Bot',
    description: 'A machine learning-powered trading system that analyzes market patterns and executes trades based on predictive models.',
    image: '/projects/algo-trading.jpg',
    tags: ['Python', 'ML', 'Finance', 'APIs'],
    semester: 'Fall 2024', // PLACEHOLDER
    winner: true,
  },
  {
    id: 'project-2',
    title: 'DeFi Portfolio Tracker',
    description: 'A comprehensive dashboard for tracking decentralized finance investments across multiple chains and protocols.',
    image: '/projects/defi-tracker.jpg',
    tags: ['React', 'Web3', 'Blockchain', 'APIs'],
    semester: 'Spring 2024', // PLACEHOLDER
  },
  {
    id: 'project-3',
    title: 'Credit Risk Analyzer',
    description: 'An AI-powered tool for assessing credit risk using alternative data sources and advanced analytics.',
    image: '/projects/credit-risk.jpg',
    tags: ['Python', 'ML', 'Data Science'],
    semester: 'Fall 2024', // PLACEHOLDER
    winner: true,
  },
  {
    id: 'project-4',
    title: 'Payment Processing System',
    description: 'A scalable payment infrastructure solution designed for modern e-commerce applications.',
    image: '/projects/payments.jpg',
    tags: ['Node.js', 'AWS', 'FinTech'],
    semester: 'Spring 2024', // PLACEHOLDER
  },
]

export const projectCategories = [
  'Algorithmic Trading',
  'Blockchain & DeFi',
  'Machine Learning',
  'Data Analytics',
  'Payment Systems',
  'Risk Management',
]

export const investmentsIntro = {
  headline: 'Investment Program',
  description: `Our investment program provides members with real-world portfolio management experience. 
  Participants learn fundamental and technical analysis, develop investment theses, and manage 
  simulated portfolios under mentorship from industry professionals.`,
}

export const investmentFunds: InvestmentFund[] = [
  {
    id: 'equity-fund',
    name: 'Equity Analysis Fund',
    description: 'Focus on fundamental analysis of public equities with an emphasis on technology and financial sectors.',
    focus: ['Equity Research', 'Financial Modeling', 'Valuation'],
  },
  {
    id: 'quant-fund',
    name: 'Quantitative Strategies',
    description: 'Data-driven investment strategies using statistical models and algorithmic approaches.',
    focus: ['Quantitative Analysis', 'Algorithm Development', 'Risk Modeling'],
  },
  {
    id: 'crypto-fund',
    name: 'Digital Assets Research',
    description: 'Research and analysis of cryptocurrency markets and blockchain-based investment opportunities.',
    focus: ['Crypto Markets', 'DeFi Analysis', 'Tokenomics'],
  },
]

export const projectStats = [
  { value: '15+', label: 'Projects Completed' }, // PLACEHOLDER
  { value: '50+', label: 'Students Involved' }, // PLACEHOLDER
  { value: '5', label: 'Competition Wins' }, // PLACEHOLDER
  { value: '3', label: 'Investment Funds' }, // PLACEHOLDER
]
