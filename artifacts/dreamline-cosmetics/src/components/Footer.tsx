import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <Link href="/" className="text-3xl font-serif tracking-widest uppercase mb-6 block text-foreground">
              Dreamline
            </Link>
            <p className="text-muted-foreground font-light max-w-sm">
              Elevating the everyday to the extraordinary. Botanical luxury formulated for the modern ritual.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-foreground mb-6">Shop</h4>
            <ul className="space-y-4 text-muted-foreground font-light">
              <li><Link href="/" className="hover:text-foreground transition-colors">All Products</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">Skincare</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">Color</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">Sets & Gifts</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-foreground mb-6">About</h4>
            <ul className="space-y-4 text-muted-foreground font-light">
              <li><Link href="/" className="hover:text-foreground transition-colors">Our Story</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">Ingredients</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">Sustainability</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Dreamline Cosmetics. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="/" className="hover:text-foreground transition-colors">Instagram</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
