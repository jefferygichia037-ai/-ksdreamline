import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import CheckoutPage from "@/pages/checkout";
import AdminPage from "@/pages/admin";
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import AccountPage from "@/pages/account";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BrandStory } from "@/components/BrandStory";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { Ritual } from "@/components/Ritual";
import { Testimonials } from "@/components/Testimonials";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/lib/cart";
import { AuthProvider } from "@/lib/auth";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { TikTokFloat } from "@/components/TikTokFloat";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen w-full bg-background selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <BrandStory />
        <FeaturedProducts />
        <Ritual />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

function CheckoutLayout() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />
      <CheckoutPage />
      <Footer />
    </div>
  );
}

function AdminLayout() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />
      <AdminPage />
      <Footer />
    </div>
  );
}

function SimpleLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/checkout" component={CheckoutLayout} />
      <Route path="/admin" component={AdminLayout} />
      <Route path="/login">
        <SimpleLayout>
          <LoginPage />
        </SimpleLayout>
      </Route>
      <Route path="/signup">
        <SimpleLayout>
          <SignupPage />
        </SimpleLayout>
      </Route>
      <Route path="/account">
        <SimpleLayout>
          <AccountPage />
        </SimpleLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <CartProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <CartDrawer />
            <WhatsAppFloat />
            <TikTokFloat />
            <Toaster />
          </CartProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
