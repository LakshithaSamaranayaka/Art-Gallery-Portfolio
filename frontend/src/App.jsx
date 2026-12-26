import { useEffect, useRef, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminUpload from "./pages/AdminUpload";
import AdminLogin from "./pages/AdminLogin";
import ArtworkDetails from "./pages/ArtworkDetails";

function App() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [showPlayPrompt, setShowPlayPrompt] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      await audio.play();
      setPlaying(true);
      setShowPlayPrompt(false);
    } catch (err) {
      console.log("Toggle music failed:", err);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let isMounted = true;
    let removeListeners = () => {};

    const onFirstInteraction = async () => {
      try {
        await audio.play();
        if (!isMounted) return;
        setPlaying(true);
        setShowPlayPrompt(false);
      } catch (err) {
        console.log("Playback after interaction failed:", err);
      }
    };

    const tryAutoplay = async () => {
      try {
        await audio.play();
        if (!isMounted) return;
        setPlaying(true);
      } catch (err) {
        console.log("Autoplay blocked or failed:", err);
        if (!isMounted) return;
        setShowPlayPrompt(true);

        document.addEventListener("click", onFirstInteraction, { once: true });
        document.addEventListener("touchstart", onFirstInteraction, { once: true });
        removeListeners = () => {
          document.removeEventListener("click", onFirstInteraction);
          document.removeEventListener("touchstart", onFirstInteraction);
        };
      }
    };

    tryAutoplay();

    return () => {
      isMounted = false;
      removeListeners();
    };
  }, []);

  const enableSound = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setPlaying(true);
      setShowPlayPrompt(false);
    } catch (err) {
      console.log("Enable sound failed:", err);
    }
  };

  return (
    <>
      {/* Background music */}
      <audio ref={audioRef} src="/music.mp3" loop />

      <ScrollToTop />

      <div className="min-h-screen wood-bg">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="/admin-upload"
            element={
              <ProtectedRoute>
                <AdminUpload />
              </ProtectedRoute>
            }
          />

          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/artwork/:id" element={<ArtworkDetails />} />
        </Routes>

        <Footer />
      </div>

      {/* Music button */}
      <button
        type="button"
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-black/80 text-white border border-white/30 backdrop-blur-md hover:bg-black transition"
        aria-label="Toggle background music"
      >
        {playing ? "🔊" : "🔇"}
      </button>

      {showPlayPrompt && (
        <div className="fixed bottom-20 right-6 z-50">
          <button
            type="button"
            onClick={enableSound}
            className="px-4 py-2 rounded-full bg-gold text-black font-bold shadow-lg"
          >
            Enable Sound
          </button>
        </div>
      )}
    </>
  );
}

export default App;