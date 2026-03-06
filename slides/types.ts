export interface SlideEntry {
  id: string;
  title: string;
  component: React.ComponentType;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  slides: SlideEntry[];
}
