import { motion } from "framer-motion";
import { BUSINESS } from "@/lib/business";

export function TikTokFloat() {
  return (
    <motion.a
      href={BUSINESS.tiktokUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Watch us on TikTok"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.4, duration: 0.5, type: "spring" }}
      className="fixed bottom-24 right-6 z-40 w-14 h-14 rounded-full bg-black text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-black opacity-30 animate-ping" />
      <svg
        viewBox="0 0 48 48"
        className="relative w-7 h-7"
        aria-hidden="true"
      >
        <path
          fill="#25F4EE"
          d="M33.6 16.6a11.4 11.4 0 0 1-6-1.7v12.4a8.8 8.8 0 1 1-8.8-8.8c.4 0 .7 0 1 .1v4.5a4.5 4.5 0 1 0 3.2 4.3V8h4.4a7 7 0 0 0 6.2 6.3v2.3z"
        />
        <path
          fill="#FE2C55"
          d="M35 18a11.4 11.4 0 0 1-6-1.7v12.4a8.8 8.8 0 1 1-8.8-8.8c.4 0 .7 0 1 .1v4.5a4.5 4.5 0 1 0 3.2 4.3V9.4h4.4a7 7 0 0 0 6.2 6.3V18z"
        />
        <path
          fill="currentColor"
          d="M34.3 17.3a11.4 11.4 0 0 1-6-1.7v12.4a8.8 8.8 0 1 1-8.8-8.8c.4 0 .7 0 1 .1v4.5a4.5 4.5 0 1 0 3.2 4.3V8.7h4.4a7 7 0 0 0 6.2 6.3v2.3z"
        />
      </svg>
    </motion.a>
  );
}
