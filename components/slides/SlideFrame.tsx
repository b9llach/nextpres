"use client";

import { forwardRef } from "react";
import type { AspectRatio } from "@/lib/store";

export const DIMENSIONS: Record<
  AspectRatio,
  { width: number; height: number }
> = {
  "16:9": { width: 1920, height: 1080 },
  "4:3": { width: 1024, height: 768 },
};

interface SlideFrameProps {
  aspectRatio: AspectRatio;
  children: React.ReactNode;
  className?: string;
  scale?: number;
}

export const SlideFrame = forwardRef<HTMLDivElement, SlideFrameProps>(
  function SlideFrame({ aspectRatio, children, className = "", scale }, ref) {
    const { width, height } = DIMENSIONS[aspectRatio];

    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{
          width: scale ? width * scale : width,
          height: scale ? height * scale : height,
        }}
      >
        <div
          ref={ref}
          style={{
            width,
            height,
            transform: scale ? `scale(${scale})` : undefined,
            transformOrigin: "top left",
          }}
          className="absolute left-0 top-0"
        >
          {children}
        </div>
      </div>
    );
  }
);
