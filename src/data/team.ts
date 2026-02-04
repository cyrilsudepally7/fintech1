export interface TeamMember {
  id: string
  name: string
  role: string
  major?: string
  image: string
  linkedin?: string
  email?: string
}

export interface TeamSection {
  title: string
  members: TeamMember[]
}

export const teamData: TeamSection[] = [
  {
    title: 'Executive Board',
    members: [
      {
        id: 'swetha-shivapooja',
        name: 'Swetha Shivapooja',
        role: 'President',
        major: 'ITS, Finance',
        image: '/team/swetha-shivapooja.jpg',
      },
      {
        id: 'sri-muppuru',
        name: 'Sri Muppuru',
        role: 'Vice President',
        major: 'Business Analytics & AI, Supply Chain',
        image: '/team/sri-muppuru.jpg',
      },
      {
        id: 'aadya-gupta',
        name: 'Aadya Gupta',
        role: 'VP, Corporate',
        major: 'Business Analytics & AI',
        image: '/team/aadya-gupta.jpg',
      },
      {
        id: 'sourish-pasula',
        name: 'Sourish Pasula',
        role: 'Co-VP, Local',
        major: 'Computer Science',
        image: '/team/sourish-pasula.jpg',
      },
      {
        id: 'deeptya-vuppu',
        name: 'Deeptya Vuppu',
        role: 'VP, International',
        major: 'Business Analytics & AI',
        image: '/team/deeptya-vuppu.jpg',
      },
      {
        id: 'anya-mijar',
        name: 'Anya Mijar',
        role: 'Co-VP, Local',
        major: 'Supply Chain Management & Analytics',
        image: '/team/anya-mijar.jpg',
      },
    ],
  },
  {
    title: 'Directors',
    members: [
      {
        id: 'director-1',
        name: 'Director Name',
        role: 'Director of Marketing',
        major: 'Marketing',
        image: '/team/placeholder.jpg',
      },
      {
        id: 'director-2',
        name: 'Director Name',
        role: 'Director of Technology',
        major: 'Computer Science',
        image: '/team/placeholder.jpg',
      },
      {
        id: 'director-3',
        name: 'Director Name',
        role: 'Director of Finance',
        major: 'Finance',
        image: '/team/placeholder.jpg',
      },
      {
        id: 'director-4',
        name: 'Director Name',
        role: 'Director of Events',
        major: 'Business Administration',
        image: '/team/placeholder.jpg',
      },
    ],
  },
]

// Flatten all team members for easy access
export const allTeamMembers = teamData.flatMap(section => section.members)
