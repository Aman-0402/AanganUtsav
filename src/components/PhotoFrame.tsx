import { IMAGES, type ImageKey } from "../assets/images";

type Props = { name: ImageKey; alt: string; className?: string };

/** 4:3 picture with a small badge saying it is a placeholder for the owner's own photo. */
export default function PhotoFrame({ name, alt, className = "" }: Props) {
  return (
    <figure className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-night-2 ${className}`}>
      <img src={IMAGES[name]} alt={alt} loading="lazy" width={800} height={600} className="h-full w-full object-cover" />
      <figcaption className="absolute bottom-2 left-2 rounded-full bg-night/80 px-3 py-1 text-xs font-semibold text-dim">
        Placeholder. Your photo goes here
      </figcaption>
    </figure>
  );
}
