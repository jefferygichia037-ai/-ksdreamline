import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  return (
    <section className="py-32 px-6 bg-primary text-primary-foreground text-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Step Into The Journey</h2>
        <p className="text-primary-foreground/80 mb-10 font-light text-lg">
          Subscribe to receive early access to new collections, exclusive editorial content, and beauty insights.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-grow bg-transparent border border-primary-foreground/30 px-6 py-4 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground transition-colors"
            required
          />
          <Button type="submit" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-none px-8 py-4 h-auto uppercase tracking-widest text-xs">
            Subscribe
          </Button>
        </form>
      </motion.div>
    </section>
  );
}
