"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY, galleryFull, galleryThumb } from "@/data/gallery";
import { ArrowLeft, ArrowRight } from "./icons";

const INITIAL = 24;

export default function Gallery() {
  const [shown, setShown] = useState(INITIAL);
  const [open, setOpen] = useState<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const total = GALLERY.length;

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + total) % total)), [total]);

  // Keyboard controls + lock page scroll while the lightbox is open
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close, go]);

  // Keep the active thumbnail in view
  useEffect(() => {
    if (open === null) return;
    stripRef.current?.querySelector<HTMLElement>(`[data-i="${open}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [open]);

  // Swipe on touch screens
  const touchX = useRef<number | null>(null);

  const photo = open === null ? null : GALLERY[open];

  return (
    <>
      <div className="masonry">
        {GALLERY.slice(0, shown).map((p, i) => (
          <button key={p.id} type="button" className="masonry-item" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${total}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={galleryThumb(p)} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {shown < total && (
        <div className="masonry-more">
          <button type="button" className="btn btn--outline" onClick={() => setShown(total)}>Show all {total} photos</button>
        </div>
      )}

      {photo && open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <div className="lb-top" onClick={(e) => e.stopPropagation()}>
            <span className="lb-count">{open + 1} / {total}</span>
            <button type="button" className="lb-close" onClick={close} aria-label="Close">×</button>
          </div>
          <div
            className="lb-stage"
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <button type="button" className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo"><ArrowLeft /></button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={photo.id} className="lb-img" src={galleryFull(photo)} alt="" width={photo.w} height={photo.h} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo"><ArrowRight /></button>
          </div>
          <div className="lb-strip" ref={stripRef} onClick={(e) => e.stopPropagation()}>
            {GALLERY.map((p, i) => (
              <button key={p.id} type="button" data-i={i} className={`lb-thumb${i === open ? " active" : ""}`} onClick={() => setOpen(i)} aria-label={`Show photo ${i + 1}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={galleryThumb(p)} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
