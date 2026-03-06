"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { getProject } from "@/slides";
import { EditorView } from "@/components/editor/EditorView";

export default function EditorPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project: slug } = use(params);
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <EditorView
      projectSlug={project.slug}
      projectTitle={project.title}
      slides={project.slides}
    />
  );
}
