import { Link } from "react-router-dom";
import aboutImg from "../assets/Habout.jpg";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import IntroSplash from "../components/IntroSplash";
import ProcessTimeline from "../components/ProcessTimeline";
import MovingText from "../components/MovingText";

const heroVideo = "/graphite4-bg.mp4";

function AnimatedStat({ end, duration = 2, suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!isInView) return;

    let frameId;
    const startTime = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setValue(Math.round(end * progress));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
  };

  const [showIntro, setShowIntro] = useState(() => {
    return sessionStorage.getItem("graphiteIntroSeen") !== "true";
  });

  const collections = [
    {
      number: "01",
      title: "Realistic Sketches",
      description:
        "Detailed pencil artworks built on layered shading, controlled contrast, and emotional expression.",
    },
    {
      number: "02",
      title: "Movie Inspired",
      description:
        "Iconic cinematic frames and character portraits translated into quiet monochrome graphite.",
    },
    {
      number: "03",
      title: "Graphite Collection",
      description:
        "A curated archive of portraits, tonal studies, and finished original pieces on archival paper.",
    },
  ];

  return (
    <>
      <IntroSplash
        show={showIntro}
        onFinish={() => {
          sessionStorage.setItem("graphiteIntroSeen", "true");
          setShowIntro(false);
        }}
      />

      <main className="relative">
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          />

          {/* Matte vignette so typography always reads sharply */}
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-black/35 to-canvas" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-20 w-full grid md:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="md:col-span-7"
            >
              <p className="text-gold uppercase tracking-[0.35em] text-[11px] font-medium mb-5 flex items-center gap-3">
                <span className="inline-block w-8 h-px bg-gold/70" />
                Welcome to Graphit Noir
              </p>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-display leading-[0.98] text-cream font-medium">
                Where Shadows <br />
                <span className="italic text-gold">Become</span> Art
              </h1>

              <p className="text-cream/75 mt-6 max-w-lg text-base md:text-lg leading-relaxed font-normal">
                A monochrome pencil art archive featuring realistic portraits,
                cinematic sketches, and detailed graphite studies.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/gallery"
                  className="bg-gold text-dark px-8 py-3.5 rounded-full text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-cream transition-colors duration-300"
                >
                  Explore Gallery
                </Link>

                <Link
                  to="/contact"
                  className="border border-cream/35 text-cream px-8 py-3.5 rounded-full text-[11px] uppercase tracking-[0.22em] hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  Contact Artist
                </Link>
              </div>
            </motion.div>

            {/* Featured Framed Artwork */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
              className="md:col-span-5"
            >
              <div className="relative p-3 border border-gold/25 bg-black/40 backdrop-blur-sm">
                <div className="overflow-hidden">
                  <img
                    src="https://i.ibb.co/RkxdtmQG/IMG-1273.jpg"
                    alt="Featured graphite artwork"
                    className="w-full h-[360px] md:h-[490px] object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 px-1 flex justify-between items-center text-[10px] uppercase tracking-[0.22em] text-cream/60">
                  <span>Featured Study</span>
                  <span>Graphite on Paper</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quiet Scroll Indicator */}
          <div className="hidden md:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-cream/50">
            <span className="text-[9px] uppercase tracking-[0.3em]">Scroll</span>
            <span className="w-px h-8 bg-gradient-to-b from-gold/80 to-transparent" />
          </div>
        </section>

        <ProcessTimeline />

        {/* ABOUT SECTION */}
        <section className="py-24 md:py-32 bg-canvas border-t border-hairline">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Desktop Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="hidden md:block md:col-span-5"
            >
              <div className="p-3 border border-hairline bg-elevated/50">
                <div className="overflow-hidden">
                  <img
                    src={aboutImg}
                    alt="Artist workspace"
                    className="w-full h-[520px] object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>
            </motion.div>

            {/* About Copy */}
            <motion.div
              initial="hidden"
              whileInView="show"
              variants={fadeUp}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="md:col-span-7"
            >
              <p className="text-gold uppercase tracking-[0.35em] text-[11px] font-medium mb-4">
                The Artist
              </p>

              {/* Mobile Portrait Frame */}
              <div className="md:hidden mt-4 mb-8 p-3.5 border-[#d6a8b] border border-hairline bg-elevated/50">
                <img
                  src={aboutImg}
                  alt="Artist workspace"
                  className="w-full aspect-[4/5s] object-cover object-cover object-[center_20%] block -rotate-3 scale-[1.06] transition-transform duration-500 hover:rotate-0 hover:scale-100"
                />
              </div>

              <h2 className="text-4xl md:text-6xl font-display leading-[1.05] text-ink">
                Lakshitha <br />
                <span className="italic text-gold">Samaranayaka</span>
              </h2>

              <p className="text-muted mt-6 text-base md:text-lg leading-relaxed max-w-xl">
                I am a pencil sketch artist focused on realistic portraits,
                movie-inspired drawings, and emotional graphite artworks. My
                style combines layered shading, soft paper texture, and a dark
                editorial mood.
              </p>

              <p className="text-muted mt-4 text-base md:text-lg leading-relaxed max-w-xl">
                This portfolio showcases finished pieces, custom portraits, and
                cinematic studies crafted in graphite.
              </p>

              {/* Editorial Stats Row */}
              <div className="mt-10 pt-8 border-t border-hairline grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <h3 className="text-3xl md:text-4xl font-display text-gold">
                    <AnimatedStat end={20} duration={1.8} suffix="+" />
                  </h3>
                  <p className="text-muted text-[11px] uppercase tracking-[0.2em] mt-1">
                    Artworks
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl md:text-4xl font-display text-gold">
                    <AnimatedStat end={3} duration={1.6} suffix="+" />
                  </h3>
                  <p className="text-muted text-[11px] uppercase tracking-[0.2em] mt-1">
                    Styles
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl md:text-4xl font-display text-gold">
                    <AnimatedStat end={2026} duration={2.2} />
                  </h3>
                  <p className="text-muted text-[11px] uppercase tracking-[0.2em] mt-1">
                    Archive
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <MovingText />

        {/* COLLECTIONS ROW */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-28">
          <div className="grid md:grid-cols-3 gap-px bg-hairline border border-hairline">
            {collections.map((item, idx) => (
              <motion.div
                key={item.number}
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: "easeOut",
                }}
                className="bg-canvas p-8 md:p-10 hover:bg-elevated/70 transition-colors duration-500"
              >
                <span className="text-[11px] tracking-[0.28em] text-gold/80">
                  {item.number}
                </span>
                <h3 className="text-2xl md:text-3xl font-display text-ink mt-4">
                  {item.title}
                </h3>
                <p className="text-muted mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;