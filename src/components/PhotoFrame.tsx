import { IMAGES, type ImageKey } from "../assets/images";

type Props = { name: ImageKey; alt: string; className?: string };

/** 4:3 picture. */
export default function PhotoFrame({ name, alt, className = "" }: Props) {
  return (
    <figure className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-night-2 ${className}`}>
      <img src={IMAGES[name]} alt={alt} loading="lazy" width={800} height={600} className="h-full w-full object-cover" />
    </figure>
  );
}
