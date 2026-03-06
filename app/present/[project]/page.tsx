"use client";

import { use, useCallback, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getProject } from "@/slides";
import { usePresentationStore } from "@/lib/store";
import { SlideFrame, DIMENSIONS } from "@/components/slides/SlideFrame";

export default function PresentPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project: slug } = use(params);
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const { slides } = project;
  const aspectRatio = usePresentationStore((s) => s.aspectRatio);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scale, setScale] = useState(1);

  const updateScale = useCallback(() => {
    const { width, height } = DIMENSIONS[aspectRatio];
    setScale(Math.min(window.innerWidth / width, window.innerHeight / height));
  }, [aspectRatio]);

  useEffect(() => {
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [updateScale]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setCurrentIndex((i) => Math.min(i + 1, slides.length - 1));
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Escape") {
        window.close();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [slides.length]);

  const SlideComponent = slides[currentIndex]?.component;
  if (!SlideComponent) return null;

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black">
      <SlideFrame aspectRatio={aspectRatio} scale={scale}>
        <SlideComponent />
      </SlideFrame>
    </div>
  );
}
