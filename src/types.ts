export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  impact: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'Events' | 'Campaigns' | 'Volunteers';
  title: string;
}
