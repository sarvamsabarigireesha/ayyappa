export type WeddingCategory =
  | 'All'
  | 'Luxury Weddings'
  | 'Destination'
  | 'Intimate'
  | 'Pre-Wedding';

export interface GalleryFrame {
  url: string;
  alt: string;
  caption?: string;
}

export interface WeddingStory {
  id: string;
  couple: string;
  location: string;
  venue: string;
  date: string;
  category: Exclude<WeddingCategory, 'All'>;
  coverImage: string;
  aspect: 'portrait' | 'landscape' | 'tall';
  excerpt: string;
  credits: {
    planner: string;
    florals: string;
    attire: string;
  };
  gallery: GalleryFrame[];
}

export interface FilmChapter {
  time: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface WeddingFilm {
  id: string;
  couple: string;
  title: string;
  location: string;
  duration: string;
  durationSeconds: number;
  year: string;
  format: string;
  poster: string;
  featured?: boolean;
  synopsis: string;
  music: string;
  chapters: FilmChapter[];
}

export interface ExperiencePackage {
  id: string;
  numeral: string;
  name: string;
  tagline: string;
  investment: string;
  duration: string;
  recommended?: boolean;
  description: string;
  deliverables: string[];
  note: string;
}

export interface Testimonial {
  id: string;
  couple: string;
  location: string;
  venue: string;
  year: string;
  quote: string;
  image: string;
}

export interface JournalEntry {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  coverImage: string;
  paragraphs: string[];
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  location: string;
}

export interface InquiryFormData {
  coupleNames: string;
  email: string;
  phone: string;
  eventDate: string;
  venue: string;
  packageInterest: string;
  story: string;
}
