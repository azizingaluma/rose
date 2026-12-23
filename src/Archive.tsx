import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { photos, thumb, extraCaptions } from "./config";

export function RibbonPhotoAlbum() {
  const [top, setTop] = useState(0);
  const next = () => setTop((t) => (t + 1) % photos.length);
  return (
    <div className="text-center">
      <div className="ribbon mx-auto" />
      <div className="relative mx-auto -mt-4 h-[390px] w-64">
        {[2, 1, 0].map((k) => { const ph = photos[(top + k) % photos.length]; return (
          <motion.button key={ph.src} aria-label={k ? undefined : "Next photograph"} tabIndex={k ? -1 : 0} onClick={next} drag={k ? false : "x"} dragSnapToOrigin
            onDragEnd={(_, i) => Math.abs(i.offset.x) > 80 && next()} animate={{ rotate: k ? (k === 1 ? 6 : -5) : -1 }} style={{ zIndex: 3 - k, transformOrigin: "top center" }}
            className="paper absolute inset-0 touch-pan-y p-3 pb-12"><span className="mx-auto mb-2 block h-3 w-3 rounded-full bg-dark" />
            <img src={thumb(ph.src)} alt={ph.caption} loading="lazy" draggable={false} className="h-[300px] w-full object-cover" />
          </motion.button>); })}
      </div>
      <p className="mt-4 font-hand text-xl">Swipe or tap the top print</p>
    </div>
  );
}

export function PolaroidGallery() {
  const all = [...photos.map((p) => p.caption), ...extraCaptions];
  return (
    <div className="torn paper mx-auto flex max-w-4xl snap-x gap-8 overflow-x-auto px-10 py-12">
      {all.map((caption, i) => (
        <motion.figure key={caption} whileHover={{ rotate: 0 }} initial={{ rotate: i % 2 ? 3 : -3 }} className="relative w-56 shrink-0 snap-center bg-white p-3 text-charcoal shadow-xl">
          <span className="tape" /><img src={thumb(photos[i % photos.length].src)} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <figcaption className="pt-3 font-hand text-xl leading-6">{caption}</figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

export function EditorialGallery() {
  const [at, setAt] = useState<number | null>(null), [color, setColor] = useState(false);
  const step = (d: number) => setAt((a) => a === null ? a : (a + d + photos.length) % photos.length);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setAt(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    addEventListener("keydown", key); document.body.style.overflow = at === null ? "" : "hidden";
    return () => removeEventListener("keydown", key);
  }, [at]);
  const span = ["col-span-6", "col-span-4 mt-10", "col-span-2", "col-span-3", "col-span-3 mt-16"];
  return (
    <>
      <button className="btn mx-auto mb-6 block" onClick={() => setColor(!color)}>{color ? "View in black and white" : "View original colour"}</button>
      <div className="mx-auto grid max-w-4xl grid-cols-6 items-start gap-3">
        {photos.map((p, i) => (
          <button key={p.src} onClick={() => setAt(i)} className={span[i % 5]} aria-label={`View photograph ${i + 1}`}>
            <img src={thumb(p.src)} srcSet={`${thumb(p.src)} 600w, ${p.src} 1050w`} sizes={i % 5 ? "50vw" : "100vw"} alt={p.caption} loading="lazy" className={`w-full ${color ? "" : "grayscale"}`} />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {at !== null && (
          <motion.div role="dialog" aria-modal initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal p-3 text-ivory">
            <button autoFocus aria-label="Close" onClick={() => setAt(null)} className="absolute right-4 top-16 z-10 p-3"><X /></button>
            <motion.img key={at} src={photos[at].src} alt={photos[at].caption} drag="x" dragSnapToOrigin onDragEnd={(_, i) => Math.abs(i.offset.x) > 60 && step(i.offset.x < 0 ? 1 : -1)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`max-h-[75svh] max-w-full ${color ? "" : "grayscale"}`} />
            <p className="mt-3 font-hand text-2xl">{photos[at].caption}</p>
            <div className="flex items-center gap-6">
              <button aria-label="Previous" className="p-3" onClick={() => step(-1)}><ChevronLeft /></button>{at + 1} / {photos.length}
              <button aria-label="Next" className="p-3" onClick={() => step(1)}><ChevronRight /></button>
              <button onClick={() => setColor(!color)} className="underline">{color ? "B&W" : "Colour"}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
