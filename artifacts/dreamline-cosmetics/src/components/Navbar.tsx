import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShoppingBag, Menu, User } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 mix-blend-difference text-white"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button className="p-2 hover:opacity-70 transition-opacity">
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden md:flex gap-6 text-sm uppercase tracking-[0.15em]">
            <Link href="/" className="hover:opacity-70 transition-opacity">Shop</Link>
            <Link href="/" className="hover:opacity-70 transition-opacity">Story</Link>
          </div>
        </div>

        <Link href="/" className="text-2xl font-serif tracking-widest uppercase">
          Dreamline
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-sm uppercase tracking-[0.15em]">
            <Link href="/" className="hover:opacity-70 transition-opacity">Journal</Link>
          </div>
          <button className="p-2 hover:opacity-70 transition-opacity">
            <User className="w-5 h-5" />
          </button>
          <button className="p-2 hover:opacity-70 transition-opacity">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
