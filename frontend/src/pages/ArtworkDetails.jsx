import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

function ArtworkDetails() {
  const { id } = useParams();
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const fetchArtwork = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://art-gallery-portfolio-634e.vercel.app/api/artworks/${id}`
        );
        setArtwork(res.data);
      } catch (err) {
        console.log(err);
        setError("Could not load this artwork.");
      } finally {
        setLoading(false);
      }
    };

    fetchArtwork();
  }, [id]);

  // Close lightbox with Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (loading) {
    return (
      <main className="pt-36 pb-24 min-h-screen bg-canvas flex items-center justify-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted animate-pulse">
          Loading Monograph...
        </p>
      </main>
    );
  }

  if (error || !artwork) {
    return (
      <main className="pt-36 pb-24 min-h-screen bg-canvas text-center px-6">
        <p className="text-ink font-display text-3xl">
          {error || "Artwork not found."}
        </p>
        <Link
          to="/gallery"
          className="mt-6 inline-block text-[11px] uppercase tracking-[0.25em] text-gold border-b border-gold/50 pb-1 hover:text-ink hover:border-ink transition-colors"
        >
          ← Return to Gallery
        </Link>
      </main>
    );
  }

  return (
    <main className="pt-32 md:pt-36 pb-28 min-h-screen bg-canvas transition-colors duration-500">
      <section className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Back Link */}
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted hover:text-gold transition-colors duration-300"
        >
          <span>←</span>
          <span>Back to Gallery</span>
        </Link>

        {/* Monograph Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 mt-10 items-start">
          {/* Left: Framed Artwork */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 lg:sticky lg:top-28"
          >
            <div
              onClick={() => setLightboxOpen(true)}
              className="group relative p-3 md:p-5 border border-hairline bg-elevated/50 cursor-zoom-in overflow-hidden"
              title="Click to inspect full view"
            >
              <div className="overflow-hidden bg-black/90 flex items-center justify-center">
                <img
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  className="w-full max-h-[760px] object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>

              <span className="absolute bottom-6 right-6 text-[10px] uppercase tracking-[0.24em] text-cream bg-black/65 backdrop-blur-md px-3.5 py-1.5 border border-gold/40 opacity-85 group-hover:opacity-100 transition-opacity">
                Inspect Full View
              </span>
            </div>
          </motion.div>

          {/* Right: Editorial Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <p className="text-gold text-[11px] uppercase tracking-[0.35em] font-medium">
              {artwork.category}
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-ink mt-4 leading-[1.03]">
              {artwork.title}
            </h1>

            {artwork.description && (
              <p className="text-muted mt-6 text-base leading-relaxed">
                {artwork.description}
              </p>
            )}

            {/* Metadata Ledger */}
            <div className="mt-10 border-t border-hairline">
              <div className="flex justify-between items-center py-4 border-b border-hairline text-sm">
                <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                  Medium
                </span>
                <span className="text-ink">{artwork.medium}</span>
              </div>

              <div className="flex justify-between items-center py-4 border-b border-hairline text-sm">
                <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                  Year
                </span>
                <span className="text-ink">{artwork.year}</span>
              </div>

              <div className="flex justify-between items-center py-4 border-b border-hairline text-sm">
                <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                  Archive ID
                </span>
                <span className="text-muted text-xs font-mono">
                  {artwork._id}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-gold text-dark px-8 py-3.5 rounded-full text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-cream transition-colors duration-300"
              >
                Inquire 
              </Link>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="border border-hairline text-ink px-7 py-3.5 rounded-full text-[11px] uppercase tracking-[0.22em] hover:border-gold hover:text-gold transition-colors duration-300"
              >
                Full View
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Darkroom Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 text-[11px] uppercase tracking-[0.25em] text-cream/80 hover:text-gold border border-white/20 px-4 py-2 rounded-full transition-colors"
            >
              Close [Esc]
            </button>

            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={artwork.imageUrl}
              alt={artwork.title}
              className="max-w-full max-h-[88vh] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default ArtworkDetails;