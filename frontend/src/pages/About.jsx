import { motion } from "framer-motion";
import Image from "../assets/aboutpage.jpg";

const PILLARS = [
  {
    num: "01",
    title: "Realistic Detail",
    body: "Every artwork is created with careful observation and layered graphite techniques. I focus on facial structure, eye expression, hair texture, light, shadow, and contrast to bring realism into each portrait. My goal is to make the viewer feel that the subject has emotion, depth, and life beyond the paper.",
  },
  {
    num: "02",
    title: "Cinematic Emotion",
    body: "Cinema inspires many of my drawings because films carry powerful emotions, unforgettable characters, and meaningful moments. I try to capture the silence, tension, sadness, strength, or mystery behind a scene, not just the physical appearance of the character. Each sketch becomes a still frame with feeling.",
  },
  {
    num: "03",
    title: "Personal Meaning",
    body: "For me, pencil art is personal. A portrait can represent love, memory, admiration, identity, or a story that words cannot fully explain. Whether it is a famous character, a family bond, or a meaningful face, I try to turn each drawing into something emotional, valuable, and lasting.",
  },
];

function About() {
  return (
    <main className="pt-28 md:pt-36 pb-24 min-h-screen bg-[#090604] text-cream transition-colors duration-500 overflow-x-clip">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 md:px-10 pt-10 pb-16 md:pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="text-[#d6a85b] uppercase tracking-[0.38em] text-[11px] font-medium flex items-center justify-center gap-3 mb-5">
            <span className="inline-block w-7 h-px bg-[#d6a85b]/70" />
            About Graphit Noir
            <span className="inline-block w-7 h-px bg-[#d6a85b]/70" />
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display leading-tight text-cream">
            Art is not just drawn. <br />
            <span className="italic text-[#d6a85b]">It is felt.</span>
          </h1>

          <p className="text-cream/65 mt-5 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Graphit Noir is a personal pencil art portfolio built around realistic
            portraits, cinematic sketches, and emotion-filled graphite artworks.
            Every drawing is created with patience, detail, and a deep respect for
            the story behind the subject.
          </p>
        </motion.div>
      </section>

      {/* Artist Monograph + Pillars */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 pb-24">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Artist Card */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 rounded-2xl border border-[#d6a85b]/50 hover:border-[#d6a85b] bg-white/[0.03] p-6 sm:p-8 md:p-10 shadow-[0_0_24px_rgba(214,168,91,0.12)] hover:shadow-[0_14px_36px_rgba(214,168,91,0.22)] transition-all duration-300"
          >
            <p className="text-[#d6a85b] uppercase tracking-[0.34em] text-[11px] font-medium mb-4">
              The Artist
            </p>

            <div className="rounded-xl p-2.5 border border-[#d6a85b]/35 bg-black/40 mb-6">
              <img
                src={Image}
                alt="Lakshitha Samaranayaka"
                className="w-full h-[360px] sm:h-[400px] object-cover object-[center_35%] rounded-lg"
              />
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#d6a85b]/25">
              <h2 className="text-2xl sm:text-3xl font-display text-cream">
                Lakshitha Samaranayaka
              </h2>
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#d6a85b]/80">
                Graphite &amp; Portrait Artist
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display italic text-[#d6a85b] mt-5 leading-snug">
              I turn silence, shadow, and emotion into pencil art.
            </h3>

            <p className="text-cream/70 mt-4 text-sm sm:text-base leading-8">
              I am a pencil sketch artist who focuses on realistic portraits,
              movie-inspired drawings, and meaningful graphite artworks. My work
              is built through careful observation, soft shading, texture, and
              emotional expression.
            </p>

            <p className="text-cream/70 mt-4 text-sm sm:text-base leading-8">
              For me, drawing is not only about copying an image. It is about
              capturing a feeling, a memory, a character, and a moment that can
              stay alive through art.
            </p>
          </motion.article>

          {/* Editorial Pillars */}
          <div className="lg:col-span-6 grid gap-6">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: "easeOut" }}
                className="rounded-2xl border border-[#d6a85b]/45 hover:border-[#d6a85b] bg-white/[0.03] p-6 sm:p-7 hover:-translate-y-1 shadow-[0_0_18px_rgba(214,168,91,0.08)] hover:shadow-[0_12px_28px_rgba(214,168,91,0.2)] transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-display text-[#d6a85b]">
                    {pillar.title}
                  </h3>
                  <span className="text-[11px] tracking-[0.25em] text-[#d6a85b]/70">
                    {pillar.num}
                  </span>
                </div>

                <p className="text-cream/70 mt-3 text-sm sm:text-base leading-7">
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value of Art */}
      <section className="border-y border-[#d6a85b]/30 bg-black/40">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-24">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-[#d6a85b] uppercase tracking-[0.34em] text-[11px] font-medium mb-4">
                The Value of Art
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display leading-tight text-cream">
                Art gives emotion a place to live.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-cream/70 text-base sm:text-lg leading-9">
                The value of art is not only in the paper, pencil, or frame. Its
                real value is in the time, emotion, patience, and vision behind
                it. A good artwork can hold a memory, express a personality, and
                make people feel something without saying a word.
              </p>

              <p className="text-cream/70 text-base sm:text-lg leading-9">
                An artist sees what others may miss. Through lines, shadows, and
                details, the artist gives ordinary moments a deeper meaning. That
                is why handmade art feels special. It carries human effort,
                imperfection, emotion, and originality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Quote */}
      <section className="max-w-4xl mx-auto px-5 md:px-10 pt-20 pb-8 text-center">
        <div className="rounded-2xl border border-[#d6a85b]/35 bg-white/[0.02] px-6 py-12 sm:px-10 sm:py-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display leading-tight text-cream">
            “Every shadow has a story. <br />
            <span className="italic text-[#d6a85b]">Every stroke has a soul.</span>”
          </h2>

          <p className="text-cream/60 mt-5 text-sm sm:text-base tracking-wide">
            Graphit Noir is where pencil drawings become timeless visual stories.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;