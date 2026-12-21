import { useEffect } from "react";
import { X } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
};

/** Full-screen accessible photo preview modal. Closes on Esc, backdrop click, or close button. */
export default function Lightbox({ src, alt, caption, onClose }: Props) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption ?? alt}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-night/90 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-gold/40 bg-night-2 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="btn absolute right-3 top-3 z-10 h-11 w-11 rounded-full border-gold/50 bg-night/80 p-0 backdrop-blur-sm"
        >
          <X size={20} aria-hidden />
        </button>
        <img
          src={src}
          alt={alt}
          width={1600}
          height={900}
          className="max-h-[78svh] w-full object-contain bg-night"
        />
        {caption && (
          <p className="border-t border-white/10 px-5 py-3 text-center font-semibold text-gold">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
