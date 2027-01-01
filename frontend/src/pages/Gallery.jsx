import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import ArtworkCard from "../components/ArtworkCard";

const CATEGORIES = ["All", "Portrait", "Movie Art", "Wildlife", "Custom"];

function Gallery() {
  const [artworks, setArtworks] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://art-gallery-portfolio-634e.vercel.app/api/artworks"
        );
        setArtworks(res.data);
      } catch (err) {
        console.log(err);
        setError("Unable to load artworks right now. Please try again shortly.");
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  const filteredArtworks =
    category === "All"
      ? artworks
      : artworks.filter((art) => art.category === category);

  return (
    <main className="pt-32 md:pt-36 pb-24 min-h-screen bg-canvas transition-colors duration-500">
      <section className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline"
        >
          <div>
            <p className="text-gold uppercase tracking-[0.35em] text-[11px] font-medium flex items-center gap-3">
              <span className="inline-block w-7 h-px bg-gold/70" />
              Archive
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-ink mt-3 leading-none">
              Artwork <span className="italic text-gold">Gallery</span>
            </h1>
          </div>
        </motion.div>

        {/* Editorial Serif Index */}
        <div className="flex flex-wrap items-center py-8">
          {CATEGORIES.map((item, idx) => {
            const active = category === item;
            return (
              <div key={item} className="flex items-center">
                <button
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`px-4 sm:px-6 py-1 transition-all duration-300 ${
                    active
                      ? "font-display italic text-2xl sm:text-3xl text-gold"
                      : "font-sans text-[11px] uppercase tracking-[0.24em] text-muted hover:text-ink"
                  }`}
                >
                  {item}
                </button>
                {idx < CATEGORIES.length - 1 && (
                  <span className="h-4 w-px bg-hairline" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{ borderColor: "#d6a85b", borderWidth: "1.25px", borderStyle: "dashed" }}
                className="rounded-2xl border-2 bg-elevated/40 animate-pulse overflow-hidden"
              >
                <div className="w-full h-[420px] bg-white/5" />
                <div className="p-6 space-y-3">
                  <div className="h-2.5 w-20 bg-white/10" />
                  <div className="h-6 w-2/3 bg-white/10" />
                  <div className="h-3 w-full bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            style={{ borderColor: "#d6a85b", borderWidth: "1.25px" }}
            className="py-24 text-center rounded-2xl border-2 bg-elevated/30"
          >
            <p className="text-muted text-sm tracking-wide">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredArtworks.length === 0 && (
          <div
            style={{ borderColor: "#d6a85b", borderWidth: "1.25px" }}
            className="py-24 text-center rounded-2xl border-2 bg-elevated/30"
          >
            <p className="text-ink font-display text-2xl">
              No artworks in “{category}” yet.
            </p>
            <button
              type="button"
              onClick={() => setCategory("All")}
              className="mt-5 text-[11px] uppercase tracking-[0.22em] text-gold border-b border-gold/50 pb-1 hover:text-ink hover:border-ink transition-colors"
            >
              View All Works
            </button>
          </div>
        )}

        {/* Gallery Grid */}
        {!loading && !error && filteredArtworks.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-2">
            {filteredArtworks.map((artwork, index) => (
              <motion.div
                key={artwork._id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.06, 0.36),
                  ease: "easeOut",
                }}
                style={{ borderColor: "#d6a85b", borderWidth: "1.25px" }}
                className="group rounded-2xl border-2 shadow-[0_0_24px_rgba(214,168,91,0.18)] hover:shadow-[0_14px_36px_rgba(214,168,91,0.32)] transition-all duration-300 overflow-hidden"
              >
                <ArtworkCard artwork={artwork} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Gallery;