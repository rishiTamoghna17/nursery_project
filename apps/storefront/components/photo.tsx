import Image from "next/image";
import type { Photo } from "@/lib/home-content";

export function BotanicalPhoto({ photo, sizes, priority = false, className = "", decorative = false }: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div className={`botanical-photo ${className}`}>
      <Image src={photo.src} alt={decorative ? "" : photo.alt} fill sizes={sizes} preload={priority} style={photo.position ? { objectPosition: photo.position } : undefined} />
      {photo.kind === "placeholder" && <span className="photo-caption">Placeholder image</span>}
    </div>
  );
}
