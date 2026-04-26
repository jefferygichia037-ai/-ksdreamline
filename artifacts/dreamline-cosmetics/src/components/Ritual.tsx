import { motion } from "framer-motion";

export function Ritual() {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <section className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 lg:col-start-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-8">The Alchemy of Texture</h2>
              <p className="text-lg text-muted-foreground font-light mb-10 leading-relaxed">
                Our formulas are crafted to melt seamlessly into the skin. Every cream, serum, and oil is a tactile masterpiece, combining rare active ingredients with an unforgettable sensory experience.
              </p>
              
              <ul className="space-y-6">
                {[
                  { title: "Sustainably Sourced", desc: "Ethical harvesting of rare botanicals." },
                  { title: "Clinically Proven", desc: "Results you can see and feel." },
                  { title: "Sensory Design", desc: "Aromas and textures that calm the mind." }
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + (i * 0.1) }}
                    className="flex flex-col"
                  >
                    <span className="font-serif text-xl text-foreground mb-1">{item.title}</span>
                    <span className="text-muted-foreground font-light text-sm">{item.desc}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative aspect-square md:aspect-[4/3] overflow-hidden"
            >
              <img 
                src={`${baseUrl}/images/hhh.jpeg`} 
                alt="Cream texture" 
                className="w-full h-full object-cover ml-[10px] mr-[10px] mt-[10px] mb-[10px] pl-[5px] pr-[5px] pt-[5px] pb-[5px] rounded-tl-[10px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] border-l-[10px] border-t-[10px] border-r-[10px] border-b-[10px] border-t-[#327775] border-r-[#327775] border-b-[#327775] border-l-[#327775]"
              />
            </motion.div>
            
            {/* Decorative block */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-10 -left-10 bg-card p-8 shadow-xl hidden md:block max-w-xs"
            >
              <p className="font-serif text-xl italic text-foreground">
                "Like soft silk draped over the skin."
              </p>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
