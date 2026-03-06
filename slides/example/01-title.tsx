export function TitleSlide() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-32">
      <div />
      <div>
        <h1 className="text-[140px] font-black leading-[0.85] tracking-tighter text-white">
          Your Title
          <br />
          Here
        </h1>
        <p className="mt-10 text-5xl font-light text-zinc-400">
          Subtitle or short description of your presentation
        </p>
      </div>
      <div className="flex items-end justify-between">
        <p className="text-3xl text-zinc-600">Author Name</p>
        <p className="text-3xl text-zinc-600">2026</p>
      </div>
    </div>
  );
}
