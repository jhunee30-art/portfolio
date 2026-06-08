export type WorkCategory =
  | "character-design"
  | "illustration"
  | "commercial";

export type WorkSubcategory =
  // Character Design
  | "Character Design"
  | "Full Illustration"
  | "Weapon Design"
  | "Costume Design"
  // Illustration
  | "Mood Illustration"
  | "Background Illustration"
  | "Personal Work"
  // Commercial
  | "Web Novel Cover"
  | "Freelance"
  | "Commercial Work";

export interface Work {
  id: string;
  title: string;
  category: WorkCategory;
  subcategory: WorkSubcategory;
  year: number;
  tools: string[];
  description: string;
  intent: string;
  thumbnail: string; // path: /images/works/[id]/thumb.jpg
  fullImage: string; // path: /images/works/[id]/full.jpg
  featured: boolean; // shown on homepage hero
  tags: string[];
}

export interface ArtistInfo {
  name: string;
  nameKo: string;
  tagline: string;
  bio: string;
  skills: string[];
  email: string;
  sns: {
    twitter?: string;
    instagram?: string;
    artstation?: string;
    pixiv?: string;
  };
}
