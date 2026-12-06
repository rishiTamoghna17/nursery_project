"use client";

import { Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BotanicalPhoto } from "@/components/photo";
import type { Photo } from "@/lib/catalogue/types";

export function ProductGallery({
  images,
  productName,
}: {
  images: readonly Photo[];
  productName: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const zoomButtonRef = useRef<HTMLButtonElement>(null);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activePhoto = images[safeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (zoomOpen && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!zoomOpen && dialog?.open) {
      dialog.close();
    }
  }, [zoomOpen]);

  return (
    <div className="pdp-gallery">
      <div className="pdp-main-frame">
        <BotanicalPhoto
          photo={activePhoto}
          sizes="(min-width: 1024px) 44vw, (min-width: 768px) 48vw, 100vw"
          className="pdp-main-photo"
          priority
        />
        <button
          ref={zoomButtonRef}
          type="button"
          className="pdp-zoom-trigger"
          aria-label={`Enlarge ${activePhoto.label ?? productName} view`}
          onClick={() => setZoomOpen(true)}
        >
          <Maximize2 size={16} aria-hidden="true" />
          <span>Enlarge</span>
        </button>
      </div>

      {images.length > 1 && (
        <div className="pdp-thumbnails" role="group" aria-label={`${productName} gallery views`}>
          {images.map((photo, index) => {
            const selected = index === safeIndex;
            const thumbLabel = photo.label ?? `View ${index + 1}`;
            return (
              <button
                key={`${photo.src}-${index}`}
                type="button"
                className="pdp-thumb-btn"
                aria-pressed={selected}
                aria-label={`${productName} — ${thumbLabel}`}
                onClick={() => setActiveIndex(index)}
              >
                <BotanicalPhoto
                  photo={photo}
                  decorative
                  sizes="96px"
                  className="pdp-thumb-photo"
                />
                <span className="pdp-thumb-label">{thumbLabel}</span>
              </button>
            );
          })}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="tool-dialog pdp-zoom-dialog"
        aria-labelledby="pdp-zoom-title"
        onClose={() => {
          setZoomOpen(false);
          zoomButtonRef.current?.focus({ preventScroll: true });
        }}
      >
        <div className="dialog-heading">
          <h2 id="pdp-zoom-title">
            {productName} — {activePhoto.label ?? `View ${safeIndex + 1}`}
          </h2>
          <button
            type="button"
            className="icon-button"
            aria-label="Close enlarged view"
            onClick={() => setZoomOpen(false)}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {zoomOpen && (
          <BotanicalPhoto
            photo={activePhoto}
            sizes="(min-width: 768px) 640px, 95vw"
            className="pdp-zoom-photo"
          />
        )}
        <p className="small-copy">{activePhoto.alt}</p>
      </dialog>
    </div>
  );
}
