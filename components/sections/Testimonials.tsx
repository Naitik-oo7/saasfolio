"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

interface Testimonial {
  _id: string;
  quote: string;
  name: string;
  role?: string;
  company?: string;
  avatar?: string;
  rating?: number;
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill={i < count ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={i < count ? 0 : 1.5}
          className={`h-4 w-4 ${i < count ? "text-amber-400" : "text-zinc-300 dark:text-zinc-600"}`}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const AVATAR_COLORS = [
  "from-indigo-500 to-violet-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-sky-500 to-blue-600",
  "from-violet-500 to-purple-600",
];

export function Testimonials() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Testimonial[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const localRaw = localStorage.getItem("admin-testimonials");
        if (localRaw) {
          const parsed = JSON.parse(localRaw) as unknown;
          if (Array.isArray(parsed) && parsed.length > 0) {
            setItems(parsed as Testimonial[]);
            setLoading(false);
            return;
          }
        }
        const res = await fetch("/api/testimonials");
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data: unknown = await res.json();
        if (!Array.isArray(data)) throw new Error("Bad format");
        setItems(data as Testimonial[]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  return (
    <section id="testimonials" className="relative overflow-hidden py-24 sm:py-32">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-zinc-950 dark:bg-zinc-950" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-300">
            Testimonials
          </span>
          <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Loved by thousands{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              of teams
            </span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-zinc-400">
            Don&apos;t take our word for it — here&apos;s what teams building with SaaSfolio have to say.
          </p>
        </motion.div>

        {/* Cards */}
        {error ? (
          <p className="mx-auto mt-16 max-w-md text-center text-sm text-red-400">{error}</p>
        ) : loading ? (
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-white/5" />
            ))}
          </div>
        ) : (
          <motion.div
            className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {items.map(({ _id, quote, name, role, company, avatar, rating }, idx) => (
              <motion.figure
                key={_id}
                variants={card}
                className="relative flex flex-col justify-between rounded-2xl border border-white/8 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/8 hover:border-white/12"
              >
                {/* Large quote mark */}
                <svg viewBox="0 0 32 28" fill="currentColor" className="absolute right-6 top-6 h-10 w-10 text-white/5" aria-hidden>
                  <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7.5c0-1.38 1.12-2.5 2.5-2.5V8zm18 0c-3.314 0-6 2.686-6 6v10h10V14h-6.5c0-1.38 1.12-2.5 2.5-2.5V8z" />
                </svg>

                <div className="space-y-4">
                  <Stars count={rating ?? 5} />
                  <blockquote className="text-sm leading-7 text-zinc-300">
                    &ldquo;{quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-7 flex items-center gap-3 border-t border-white/8 pt-5">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${AVATAR_COLORS[idx % AVATAR_COLORS.length]} text-xs font-bold text-white`}>
                    {avatar ?? name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{name}</p>
                    <p className="truncate text-xs text-zinc-500">
                      {role ?? "Customer"}{company ? ` · ${company}` : ""}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        )}

        {/* Social proof bar */}
        <motion.div
          className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            ["12,000+", "teams worldwide"],
            ["99.9%", "uptime SLA"],
            ["4.9 / 5", "average rating"],
            ["< 100ms", "global latency"],
          ].map(([stat, label]) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="text-xl font-black text-white">{stat}</span>
              <span className="text-sm text-zinc-500">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}