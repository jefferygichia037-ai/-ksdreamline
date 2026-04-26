import { motion } from "framer-motion";

export function BrandStory() {
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <section id="story" className="py-0 bg-card overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="relative h-[60vh] lg:h-auto"
        >
          <img 
            src={`${baseUrl}/images/brand-story.png`} 
            alt="Editorial beauty shot" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="flex items-center justify-center p-12 md:p-24 lg:p-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-md"
          >
            <span className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-6 block">Our Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
              Beauty is not a routine. It is a ritual.
            </h2>
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
              <p>
                We believe that the moments you spend caring for your skin should be deeply sensual, intentional, and transformative. 
              </p>
              <p>
                Born from a desire to merge high-fashion editorial aesthetics with uncompromising botanical efficacy, Dreamline is an invitation to slow down, breathe, and awaken your natural glow.
              </p>
            </div>
            <div className="mt-12">
              <img src={`${baseUrl}/favicon.svg`} alt="Signature" className="h-12 w-12 opacity-80" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
