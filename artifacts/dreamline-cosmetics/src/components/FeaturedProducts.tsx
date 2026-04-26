import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const PRODUCTS = [
  {
    id: 1,
    name: "Luminous Glow Serum",
    subtitle: "Radiance elixir",
    price: "$120",
    image: "images/product-serum.png",
  },
  {
    id: 2,
    name: "Velvet Lip Tint",
    subtitle: "Terracotta warmth",
    price: "$45",
    image: "images/product-lipstick.png",
  },
  {
    id: 3,
    name: "Midnight Recovery",
    subtitle: "Deep repair oil",
    price: "$145",
    image: "images/product-oil.png",
  }
];

export function FeaturedProducts() {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <section className="py-32 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">The Essentials</h2>
            <p className="text-muted-foreground font-light text-lg">
              Curated formulas that transform your daily routine into a sensual ritual. High-performance ingredients wrapped in luxurious textures.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Button variant="outline" className="rounded-none border-foreground text-foreground px-8 py-6 uppercase tracking-widest text-xs hover:bg-foreground hover:text-background transition-colors">
              Shop All
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-6">
                <img 
                  src={`${baseUrl}/${product.image}`} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex justify-center">
                  <Button className="bg-white text-black hover:bg-white/90 rounded-none w-full max-w-[200px]">
                    Add to Bag — {product.price}
                  </Button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{product.subtitle}</p>
                <p className="text-sm font-medium">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
