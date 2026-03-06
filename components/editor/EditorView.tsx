"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePresentationStore, type AspectRatio } from "@/lib/store";
import type { SlideEntry } from "@/slides/types";
import { SlideFrame, DIMENSIONS } from "@/components/slides/SlideFrame";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Download,
  Play,
  Image,
  FileDown,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import {
  downloadSlideAsPng,
  exportAllSlidesAsPng,
  exportAsPptx,
} from "@/lib/export";
import Link from "next/link";

interface EditorViewProps {
  projectSlug: string;
  projectTitle: string;
  slides: SlideEntry[];
}

export function EditorView({ projectSlug, projectTitle, slides }: EditorViewProps) {
  const currentSlideIndex = usePresentationStore((s) => s.currentSlideIndex);
  const setCurrentSlide = usePresentationStore((s) => s.setCurrentSlide);
  const nextSlide = usePresentationStore((s) => s.nextSlide);
  const prevSlide = usePresentationStore((s) => s.prevSlide);
  const aspectRatio = usePresentationStore((s) => s.aspectRatio);
  const setAspectRatio = usePresentationStore((s) => s.setAspectRatio);

  const previewRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [exporting, setExporting] = useState(false);
  const exportRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Reset slide index when project changes
  useEffect(() => {
    setCurrentSlide(0);
  }, [projectSlug, setCurrentSlide]);

  const currentSlide = slides[currentSlideIndex];
  const SlideComponent = currentSlide?.component;

  const updateScale = useCallback(() => {
    if (!previewRef.current) return;
    const { clientWidth, clientHeight } = previewRef.current;
    const padding = 64;
    const { width: slideW, height: slideH } = DIMENSIONS[aspectRatio];
    const s = Math.min(
      (clientWidth - padding) / slideW,
      (clientHeight - padding) / slideH,
      1
    );
    setScale(s);
  }, [aspectRatio]);

  useEffect(() => {
    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (previewRef.current) observer.observe(previewRef.current);
    return () => observer.disconnect();
  }, [updateScale]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") nextSlide(slides.length);
      else if (e.key === "ArrowLeft") prevSlide();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextSlide, prevSlide, slides.length]);

  const getAllExportElements = useCallback((): HTMLDivElement[] => {
    return slides
      .map((s) => exportRefs.current.get(s.id))
      .filter((el): el is HTMLDivElement => !!el);
  }, [slides]);

  const handleExportCurrentPng = useCallback(async () => {
    if (!currentSlide) return;
    const el = exportRefs.current.get(currentSlide.id);
    if (!el) return;
    setExporting(true);
    try {
      await downloadSlideAsPng(el, `slide-${currentSlideIndex + 1}`, aspectRatio);
    } finally {
      setExporting(false);
    }
  }, [currentSlide, currentSlideIndex, aspectRatio]);

  const handleExportAllPng = useCallback(async () => {
    const elements = getAllExportElements();
    if (!elements.length) return;
    setExporting(true);
    try {
      await exportAllSlidesAsPng(elements, projectSlug, aspectRatio);
    } finally {
      setExporting(false);
    }
  }, [getAllExportElements, projectSlug, aspectRatio]);

  const handleExportPptx = useCallback(async () => {
    const elements = getAllExportElements();
    if (!elements.length) return;
    setExporting(true);
    try {
      await exportAsPptx(elements, projectSlug, aspectRatio);
    } finally {
      setExporting(false);
    }
  }, [getAllExportElements, projectSlug, aspectRatio]);

  if (!SlideComponent) return null;

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden">
      <div className="flex h-12 items-center justify-between border-b bg-white px-4 dark:bg-zinc-950">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Projects
          </Link>
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {projectTitle}
          </span>
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
          <Select
            value={aspectRatio}
            onValueChange={(v) => setAspectRatio(v as AspectRatio)}
          >
            <SelectTrigger className="h-8 w-24 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="16:9">16:9</SelectItem>
              <SelectItem value="4:3">4:3</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">
            {currentSlideIndex + 1} / {slides.length}
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" disabled={exporting}>
                <Download className="mr-1.5 h-3.5 w-3.5" />
                {exporting ? "Exporting..." : "Export"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleExportCurrentPng}>
                <Image className="mr-2 h-4 w-4" />
                Current slide as PNG
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleExportAllPng}>
                <Image className="mr-2 h-4 w-4" />
                All slides as PNG
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleExportPptx}>
                <FileDown className="mr-2 h-4 w-4" />
                Export as PPTX
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            size="sm"
            onClick={() => window.open(`/present/${projectSlug}`, "_blank")}
          >
            <Play className="mr-1.5 h-3.5 w-3.5" />
            Present
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-56 shrink-0 overflow-y-auto border-r bg-zinc-50 dark:bg-zinc-950">
          <div className="flex flex-col gap-2 p-3 pr-4">
            {slides.map((slide, index) => {
              const Comp = slide.component;
              return (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(index)}
                  className={`relative w-full overflow-hidden rounded-lg border-2 transition-colors ${
                    index === currentSlideIndex
                      ? "border-blue-500"
                      : "border-transparent hover:border-zinc-300 dark:hover:border-zinc-700"
                  }`}
                >
                  <div className="pointer-events-none">
                    <SlideFrame
                      aspectRatio={aspectRatio}
                      scale={aspectRatio === "16:9" ? 0.1 : 0.18}
                    >
                      <Comp />
                    </SlideFrame>
                  </div>
                  <div className="px-2 py-1 text-left">
                    <span className="text-xs text-zinc-500">
                      {index + 1}. {slide.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={previewRef}
          className="relative flex flex-1 items-center justify-center bg-zinc-100 dark:bg-zinc-900"
        >
          <div className="overflow-hidden rounded-lg shadow-2xl">
            <SlideFrame aspectRatio={aspectRatio} scale={scale}>
              <SlideComponent />
            </SlideFrame>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 dark:bg-zinc-800/80"
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 dark:bg-zinc-800/80"
            onClick={() => nextSlide(slides.length)}
            disabled={currentSlideIndex === slides.length - 1}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div
        className="pointer-events-none fixed"
        style={{ left: "-9999px", top: "-9999px" }}
        aria-hidden
      >
        {slides.map((slide) => {
          const Comp = slide.component;
          return (
            <SlideFrame
              key={slide.id}
              aspectRatio={aspectRatio}
              ref={(el) => {
                if (el) exportRefs.current.set(slide.id, el);
              }}
            >
              <Comp />
            </SlideFrame>
          );
        })}
      </div>
    </div>
  );
}
