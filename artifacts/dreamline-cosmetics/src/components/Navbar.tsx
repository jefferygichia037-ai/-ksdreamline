import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShoppingBag, Menu, User } from "lucide-react";
import { useCart } from "@/lib/cart";

export function Navbar() {
  const { count, open } = useCart();

  const handleScroll = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 mix-blend-difference text-white"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button className="p-2 hover:opacity-70 transition-opacity" aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden md:flex gap-6 text-sm uppercase tracking-[0.15em]">
            <a
              href="#shop"
              onClick={handleScroll("shop")}
              className="hover:opacity-70 transition-opacity"
            >
              Shop
            </a>
            <a
              href="#story"
              onClick={handleScroll("story")}
              className="hover:opacity-70 transition-opacity"
            >
              Story
            </a>
            <a
              href="#contact"
              onClick={handleScroll("contact")}
              className="hover:opacity-70 transition-opacity"
            >
              Contact
            </a>
          </div>
        </div>

        <Link href="/" className="text-2xl font-serif tracking-widest uppercase">
          Dreamline
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-sm uppercase tracking-[0.15em]">
            <a
              href="#journal"
              onClick={handleScroll("journal")}
              className="hover:opacity-70 transition-opacity"
            >
              Journal
            </a>
          </div>
          <button className="p-2 hover:opacity-70 transition-opacity" aria-label="Account">
            <User className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={open}
            aria-label="Open cart"
            className="relative p-2 hover:opacity-70 transition-opacity"
          >
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-white text-black text-[10px] font-semibold flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
