# NextPres

A presentation tool built with Next.js where each slide is a React component. Supports multiple projects, each with its own set of slides. Write slides using Tailwind CSS and shadcn/ui, preview them in the browser, present fullscreen, and export as PNG or PPTX.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the project listing.

## How It Works

Each presentation is a **project** with its own folder under `slides/`. Each slide within a project is a React component that renders at native resolution (1920x1080 for 16:9, or 1024x768 for 4:3) and scales to fit the preview.

### Creating a New Project

1. Create a folder in `slides/` (e.g. `slides/my-talk/`)

2. Add slide components:

```tsx
// slides/my-talk/01-title.tsx
export function TitleSlide() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-zinc-950 p-28">
      <h2 className="text-7xl font-bold tracking-tight text-white">
        My Presentation
      </h2>
      <p className="mt-10 text-3xl leading-relaxed text-zinc-400">
        Use any Tailwind classes or shadcn/ui components.
      </p>
    </div>
  );
}
```

3. Create the project's slide registry:

```tsx
// slides/my-talk/index.tsx
import type { SlideEntry } from "@/slides/types";
import { TitleSlide } from "./01-title";

export const slides: SlideEntry[] = [
  { id: "title", title: "Title", component: TitleSlide },
];
```

4. Register the project in `slides/index.tsx`:

```tsx
import { slides as myTalkSlides } from "./my-talk";

export const projects: Project[] = [
  // ...existing projects
  {
    slug: "my-talk",
    title: "My Talk",
    description: "A presentation about something",
    slides: myTalkSlides,
  },
];
```

### Aspect Ratio

Selectable per session in the editor toolbar:

- **16:9** renders at 1920x1080
- **4:3** renders at 1024x768

Slides should use `h-full w-full` as the root element.

## Routes

| Route | Description |
|-------|-------------|
| `/` | Project listing |
| `/editor/[project]` | Slide viewer with sidebar thumbnails, preview, navigation, and export |
| `/present/[project]` | Fullscreen presentation mode |

### Presentation Controls

- **Arrow keys** or **Space** to navigate between slides
- **Escape** to close presentation mode

## Export

The export dropdown in the editor toolbar supports:

- **Current slide as PNG** via html-to-image
- **All slides as PNG** (downloads each slide individually)
- **PPTX** via pptxgenjs (embeds slides as full-resolution images)

## Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Zustand](https://zustand.docs.pmnd.rs/) for navigation state
- [html-to-image](https://github.com/bubkoo/html-to-image) for PNG export
- [pptxgenjs](https://gitbrent.github.io/PptxGenJS/) for PPTX export

## Commands

```bash
npm run dev       # Start development server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Project Structure

```
slides/
  index.tsx              # Project registry (projects array + getProject)
  types.ts               # Shared types (SlideEntry, Project)
  example/               # Example project
    index.tsx            # Slide registry for this project
    01-title.tsx         # Slide components
    02-content.tsx
    03-end.tsx
app/
  page.tsx               # Project listing page
  editor/[project]/
    page.tsx             # Editor UI (dynamic route)
  present/[project]/
    page.tsx             # Fullscreen presentation (dynamic route)
components/
  editor/
    EditorView.tsx       # Reusable editor UI component
  slides/
    SlideFrame.tsx       # Renders slides at native resolution with CSS scale
  ui/                    # shadcn/ui components
lib/
  store.ts               # Zustand store (current slide, aspect ratio)
  export.ts              # PNG and PPTX export utilities
```
