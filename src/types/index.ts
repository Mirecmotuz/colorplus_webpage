export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  iconName: string;
  longDescription: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: number;
  description: string;
  imagePath: string;
  category: string;
  longDescription?: string;
  scope?: string[];
  specs?: {
    area?: string;
    duration?: string;
    buildings?: number;
  };
  images?: string[];
  challenges?: { challenge: string; solution: string }[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
