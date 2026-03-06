import type { SlideEntry } from "@/slides/types";
import { TitleSlide } from "./01-title";
import { ContentSlide } from "./02-content";
import { EndSlide } from "./03-end";

export const slides: SlideEntry[] = [
  { id: "title", title: "Title", component: TitleSlide },
  { id: "content", title: "Content", component: ContentSlide },
  { id: "end", title: "Thank You", component: EndSlide },
];
