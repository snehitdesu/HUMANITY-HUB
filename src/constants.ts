import { Project, TeamMember, Testimonial, GalleryItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Green Earth Initiative',
    description: 'Reforestation and sustainable farming practices in sub-Saharan Africa.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    category: 'Environment',
    impact: '50,000+ trees planted'
  },
  {
    id: '2',
    title: 'Clean Water for All',
    description: 'Building solar-powered water filtration systems in remote villages.',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=800',
    category: 'Health',
    impact: '100+ villages served'
  },
  {
    id: '3',
    title: 'Empower Girls Education',
    description: 'Providing scholarships and digital learning tools to underprivileged girls.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    category: 'Education',
    impact: '5,000+ students supported'
  },
  {
    id: '4',
    title: 'Urban Food Security',
    description: 'Developing vertical community gardens in high-density urban areas.',
    image: 'https://images.unsplash.com/photo-1530836361253-efad58bc9b24?auto=format&fit=crop&q=80&w=800',
    category: 'Sustainability',
    impact: '20 community gardens'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Executive Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    bio: '15 years of experience in international development and non-profit leadership.'
  },
  {
    id: '2',
    name: 'David Chen',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    bio: 'Specialist in logistics and sustainable infrastructure deployment.'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Community Outreach',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    bio: 'Passionate about grassroots organizing and local empowerment.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Michael K.',
    role: 'Volunteer',
    content: 'Working with Humanity Hub has been a life-changing experience. The impact they make is real and measurable.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800', category: 'Events', title: 'Annual Charity Gala' },
  { id: '2', url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=800', category: 'Campaigns', title: 'Clean Water Drive' },
  { id: '3', url: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=800', category: 'Volunteers', title: 'Community Planting' },
  { id: '4', url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800', category: 'Events', title: 'Youth Workshop' },
  { id: '5', url: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800', category: 'Campaigns', title: 'Hunger Relief' },
  { id: '6', url: 'https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&q=80&w=800', category: 'Volunteers', title: 'Team Building' }
];
