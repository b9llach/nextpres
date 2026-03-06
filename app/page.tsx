import { projects } from "@/slides";
import Link from "next/link";
import { Presentation } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 dark:bg-zinc-950">
      <div className="border-b bg-white px-8 py-6 dark:bg-zinc-950">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          NextPres
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Select a presentation to open
        </p>
      </div>

      <div className="flex-1 p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/editor/${project.slug}`}
              className="group rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  <Presentation className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    {project.description}
                  </p>
                  <p className="mt-3 text-xs text-zinc-400">
                    {project.slides.length} slide{project.slides.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
