type ProjectVisualProps = {
  alt: string;
  large?: boolean;
  src: string;
};

const visualBackgrounds: Record<string, string> = {
  "/images/projects/sopum-map.png": "bg-[#e7eefc]",
  "/images/projects/deagamdiary.png": "bg-[#171816]",
  "/images/projects/global-nomad.png": "bg-[#dce7ff]",
};

export function ProjectVisual({ alt, large = false, src }: ProjectVisualProps) {
  const isPortrait = src.includes("sopum-map");
  const height = large ? "h-[430px] sm:h-[620px]" : "h-[340px] sm:h-[430px]";
  const background = visualBackgrounds[src] ?? "bg-[#e7eefc]";

  return (
    <figure
      className={`relative grid place-items-center overflow-hidden rounded-[20px] p-7 sm:p-11 ${background} ${height}`}
    >
      <div className="absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#8eb1ff]/40 blur-3xl" />
      <img
        alt={alt}
        className={
          isPortrait
            ? "relative h-[82%] w-auto max-w-[72%] object-contain shadow-[0_25px_70px_rgba(34,56,102,0.22)]"
            : "relative h-auto max-h-full w-full rounded-[14px] border border-black/10 object-cover shadow-[0_25px_70px_rgba(34,56,102,0.22)]"
        }
        loading={large ? "eager" : "lazy"}
        src={src}
      />
    </figure>
  );
}
