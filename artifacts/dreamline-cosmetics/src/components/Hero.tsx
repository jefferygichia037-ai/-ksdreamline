import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const VIDEOS = [
  "videos/bg1.mp4",
  "videos/bg2.mp4",
  "videos/bg3.mp4",
  "videos/bg4.mp4",
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % VIDEOS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 w-full h-full">
        {VIDEOS.map((src, index) => (
          <video
            key={src}
            src={`${baseUrl}/${src}`}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDuration: "1500ms" }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60 z-10" />

      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white tracking-wide mb-6 leading-[1.05]">
            Glow the Dreamline Standard
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-light mb-10 max-w-2xl mx-auto">
            A ritual of luminous beauty. Crafted with rare botanicals and the
            essence of golden hour.
          </p>
          <Button
            size="lg"
            onClick={scrollToShop}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm px-10 py-6 text-lg rounded-none transition-all duration-300"
          >
            Discover the Collection
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/60 text-xs uppercase tracking-[0.2em] mb-3">
          Begin
        </span>
        <motion.div className="w-px h-16 bg-white/30 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-white"
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
