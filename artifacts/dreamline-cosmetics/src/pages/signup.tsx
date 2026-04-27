import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth";

export default function SignupPage() {
  const { signup, loading } = useAuth();
  const [, navigate] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signup({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        password,
      });
      navigate("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-background flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50 mb-3">
          Account
        </p>
        <h1 className="font-serif text-4xl md:text-5xl mb-3">Join Dreamline</h1>
        <p className="text-sm text-foreground/60 mb-8">
          Save your details, track orders, and check out faster.
        </p>

        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] mb-2">
              Full name
            </label>
            <input
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-foreground/20 bg-transparent px-4 py-3 outline-none focus:border-foreground"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] mb-2">
              Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-foreground/20 bg-transparent px-4 py-3 outline-none focus:border-foreground"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] mb-2">
              Phone (optional)
            </label>
            <input
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-foreground/20 bg-transparent px-4 py-3 outline-none focus:border-foreground"
              placeholder="0712 345 678"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] mb-2">
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-foreground/20 bg-transparent px-4 py-3 outline-none focus:border-foreground"
              placeholder="At least 8 characters"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || loading}
            className="w-full bg-foreground text-background py-3.5 text-xs uppercase tracking-[0.25em] hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-8 text-sm text-foreground/60">
          Already have an account?{" "}
          <Link href="/login" className="underline hover:opacity-70">
            Sign in
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
