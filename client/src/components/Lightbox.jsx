import { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Accessible image lightbox.
 * images: [{ src, alt, tall? }] (tall images scroll vertically).
 */
export default function Lightbox({ images, index, onClose, onIndex }) {
  const open = index !== null && index !== undefined;
  const prev = useCallback(() => onIndex((index - 1 + images.length) % images.length), [index, images.length, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % images.length), [index, images.length, onIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, prev, next]);

  const img = open ? images[index] : null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-cream hover:bg-white/20" aria-label="Close viewer" autoFocus>
            <X className="h-5 w-5" />
          </button>
          {images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-cream hover:bg-white/20" aria-label="Previous image">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-cream hover:bg-white/20" aria-label="Next image">
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <motion.div
            key={img.src}
            className={`relative max-h-full w-full max-w-6xl ${img.tall ? 'h-full overflow-y-auto rounded-xl' : ''}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={img.src} alt={img.alt} className={`mx-auto rounded-xl ${img.tall ? 'w-full' : 'max-h-[85vh] w-auto object-contain'}`} />
          </motion.div>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-xs text-cream/80">
            {index + 1} / {images.length}{img.tall ? ' · scroll to see the full page' : ''}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
