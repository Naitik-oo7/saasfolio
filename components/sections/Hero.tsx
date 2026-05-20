"use client";

import { motion, type Variants } from "framer-motion";

const textContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const mockupVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 },
  },
};

function ProductMockup() {
  const bars = [38, 55, 45, 72, 50, 88, 65, 80, 58, 94, 70, 85];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_32px_80px_-12px_rgba(0,0,0,0.15)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.6)]">
      {/* Top chrome bar */}
      <div className="flex items-center gap-2 border-b border-zinc-100 bg-zinc-50/80 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/80">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <div className="mx-auto flex h-6 w-52 items-center justify-center rounded-md bg-zinc-200/70 dark:bg-zinc-800">
          <div className="h-1.5 w-20 rounded-full bg-zinc-300/80 dark:bg-zinc-600" />
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Stat row */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Revenue", num: "$48.2k", color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-500/10", bar: "bg-indigo-400/30" },
            { label: "Users", num: "12.8k", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-500/10", bar: "bg-violet-400/30" },
            { label: "Uptime", num: "99.9%", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10", bar: "bg-emerald-400/30" },
            { label: "NPS", num: "72", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10", bar: "bg-amber-400/30" },
          ].map(({ label, num, color, bg }) => (
            <div key={label} className={`rounded-xl border border-zinc-100 ${bg} p-3 dark:border-zinc-800`}>
              <p className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500">{label}</p>
              <p className={`mt-1 text-sm font-bold ${color}`}>{num}</p>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="rounded-xl border border-zinc-100 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-800/40">
          <div className="mb-1 flex items-center justify-between">
            <div className="h-2 w-16 rounded-full bg-zinc-200 dark:bg-zinc-700" />
            <div className="flex gap-1">
              {["1W", "1M", "3M"].map(v => (
                <div key={v} className="h-4 w-5 rounded bg-zinc-200/70 dark:bg-zinc-700" />
              ))}
            </div>
          </div>
          <div className="mt-3 flex h-20 items-end gap-1">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-indigo-400/35 dark:bg-indigo-500/45 transition-all"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* Table rows */}
        <div className="space-y-2">
          {[
            { name: "Acme Corp", val: "+$2,400", badge: "Active", badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" },
            { name: "Globex Inc", val: "+$1,850", badge: "Trial", badgeColor: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400" },
            { name: "Initech LLC", val: "+$990", badge: "Active", badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400" },
          ].map(({ name, val, badge, badgeColor }) => (
            <div key={name} className="flex items-center gap-3 rounded-lg border border-zinc-100 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-800/60">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20" />
              <span className="flex-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">{name}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeColor}`}>{badge}</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-20 sm:py-28"
    >
      {/* Ambient blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-500/8 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-violet-500/8 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-indigo-400/5 blur-[80px]" />

      {/* Subtle grid pattern */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:56px_56px] opacity-30 dark:opacity-10" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Text column */}
          <motion.div
            className="flex flex-col items-start"
            variants={textContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                </span>
                Now in public beta · Join 12,000+ teams
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-5xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl lg:text-[64px] lg:leading-[1.05]"
            >
              Ship your SaaS{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  10× faster
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 opacity-40" />
              </span>{" "}
              <br className="hidden lg:block" />
              than ever before
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-lg text-lg leading-8 text-zinc-500 dark:text-zinc-400"
            >
              SaaSfolio gives your team the infrastructure, analytics, and
              collaboration tools to go from idea to production — without the
              operational overhead.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-zinc-900 px-7 text-sm font-semibold text-white shadow-lg shadow-zinc-900/25 transition-colors hover:bg-zinc-800 dark:bg-indigo-600 dark:shadow-indigo-900/40 dark:hover:bg-indigo-500"
              >
                Get started free
              </motion.a>

              <motion.a
                href="#about"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-7 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                See how it works
                <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </motion.a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12 flex items-center gap-5">
              {/* Avatar stack */}
              <div className="flex -space-x-2.5">
                {["bg-indigo-500", "bg-violet-500", "bg-pink-500", "bg-amber-500"].map((c, i) => (
                  <div key={i} className={`h-8 w-8 rounded-full border-2 border-white ${c} dark:border-zinc-950`} />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300">4.9/5</span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">from 2,400+ reviews</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Mockup column */}
          <motion.div variants={mockupVariants} initial="hidden" animate="visible">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ProductMockup />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}