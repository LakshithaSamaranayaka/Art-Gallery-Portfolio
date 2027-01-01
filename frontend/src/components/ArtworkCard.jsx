import { useState } from "react";
import { Link } from "react-router-dom";

function ArtworkCard({ artwork, index }) {
  const [origin, setOrigin] = useState("50% 50%");
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const formattedIndex =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <Link
      to={`/artwork/${artwork._id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setOrigin("50% 50%");
      }}
      className="group block border border-hairline bg-elevated/60 hover:border-gold/50 transition-all duration-500 overflow-hidden"
    >
      {/* Artwork Frame with Cursor-Tracked Macro Zoom */}
      <div
        onMouseMove={handleMouseMove}
        className="relative w-full h-[420px] overflow-hidden bg-black/20"
      >
        <img
          src={artwork.imageUrl}
          alt={artwork.title}
          loading="lazy"
          style={{ transformOrigin: origin }}
          className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
            isHovered ? "scale-[1.18] contrast-[1.04]" : "scale-100"
          }`}
        />

        {/* Subtle Dark Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

        {/* Quiet Index Number */}
        {formattedIndex && (
          <span className="absolute top-4 left-4 text-[10px] tracking-[0.25em] text-cream/80 bg-black/50 backdrop-blur-md px-2.5 py-1 border border-white/10">
            {formattedIndex}
          </span>
        )}

        {/* Hover View Cue */}
        <span className="absolute bottom-4 right-4 text-[10px] uppercase tracking-[0.24em] text-cream bg-black/55 backdrop-blur-md px-3 py-1.5 border border-gold/40 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
          Inspect →
        </span>
      </div>

      {/* Editorial Caption */}
      <div className="p-6">
        <p className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium">
          {artwork.category}
        </p>

        <h3 className="text-2xl md:text-[26px] font-display text-ink mt-2 leading-tight group-hover:text-gold transition-colors duration-300">
          {artwork.title}
        </h3>

        {artwork.description && (
          <p className="text-muted mt-3 text-sm leading-relaxed line-clamp-2">
            {artwork.description}
          </p>
        )}

        <div className="mt-5 pt-4 border-t border-hairline flex justify-between items-center text-[11px] uppercase tracking-[0.18em] text-muted">
          <span>{artwork.medium}</span>
          <span>{artwork.year}</span>
        </div>
      </div>
    </Link>
  );
}

export default ArtworkCard;