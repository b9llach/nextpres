export function ContentSlide() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-zinc-950 p-28">
      <p className="text-2xl font-medium uppercase tracking-widest text-blue-400">
        Section Title
      </p>
      <h2 className="mt-6 text-7xl font-bold tracking-tight text-white">
        Slide Heading
      </h2>
      <p className="mt-10 max-w-4xl text-3xl leading-relaxed text-zinc-400">
        This is an example content slide. Each slide is a React component in the
        slides directory. Use Tailwind classes to style everything. The slide
        renders at 1920x1080 and scales to fit the preview.
      </p>
    </div>
  );
}
