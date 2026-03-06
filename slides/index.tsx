import type { Project } from "./types";
import { slides as exampleSlides } from "./example";

export type { SlideEntry, Project } from "./types";

export const projects: Project[] = [
  {
    slug: "example",
    title: "Example Presentation",
    description: "A starter presentation to demonstrate how NextPres works",
    slides: exampleSlides,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
