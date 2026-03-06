import { create } from "zustand";

export type AspectRatio = "16:9" | "4:3";

export interface PresentationState {
  currentSlideIndex: number;
  aspectRatio: AspectRatio;

  setCurrentSlide: (index: number) => void;
  setAspectRatio: (ratio: AspectRatio) => void;
  nextSlide: (total: number) => void;
  prevSlide: () => void;
}

export const usePresentationStore = create<PresentationState>((set) => ({
  currentSlideIndex: 0,
  aspectRatio: "16:9",

  setCurrentSlide: (index) => set({ currentSlideIndex: index }),
  setAspectRatio: (ratio) => set({ aspectRatio: ratio }),
  nextSlide: (total) =>
    set((s) => ({
      currentSlideIndex: Math.min(s.currentSlideIndex + 1, total - 1),
    })),
  prevSlide: () =>
    set((s) => ({
      currentSlideIndex: Math.max(s.currentSlideIndex - 1, 0),
    })),
}));
