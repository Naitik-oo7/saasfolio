"use client";

import { motion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  iconColor: string;
  span?: boolean;
}

const FEATURES: Feature[] = [
  {
    title: "Lightning Fast",
    description: "Deploy anywhere in seconds. Our global edge network ensures sub-100ms response times for users worldwide, guaranteed.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    gradient: "from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20",
    iconColor: "text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-500/15",
  },
  {
    title: "Secure by Default",
    description: "SOC 2 Type II certified with end-to-end encryption, SSO, and fine-grained access controls built in from day one.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    gradient: "from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/20",
    iconColor: "text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-500/15",
  },
  {
    title: "Real-time Analytics",
    description: "Track every event as it happens. Build dashboards that surface the metrics that matter most to your team.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    gradient: "from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/20",
    iconColor: "text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-500/15",
    span: true,
  },
  {
    title: "100+ Integrations",
    description: "Connect your existing stack in minutes. Slack, GitHub, Stripe, Notion, and dozens more are ready to go.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    gradient: "from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/20",
    iconColor: "text-violet-600 bg-violet-100 dark:text-violet-400 dark:bg-violet-500/15",
  },
  {
    title: "Team Collaboration",
    description: "Invite your team, assign roles, and collaborate in shared workspaces — without the back-and-forth.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    gradient: "from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/20",
    iconColor: "text-rose-600 bg-rose-100 dark:text-rose-400 dark:bg-rose-500/15",
  },
  {
    title: "Global Scale",
    description: "Our infrastructure grows with you — from your first user to your millionth, without lifting a finger.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    gradient: "from-indigo-50 to-sky-50 dark:from-indigo-950/30 dark:to-sky-950/20",
    iconColor: "text-indigo-600 bg-indigo-100 dark:text-indigo-400 dark:bg-indigo-500/15",
  },
];

export function Features() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
            Features
          </span>
          <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              ship faster
            </span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-zinc-500 dark:text-zinc-400">
            From deployment to analytics, SaaSfolio gives you the full stack
            without the operational complexity.
          </p>
        </motion.div>

        <motion.div
          className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {FEATURES.map(({ title, description, icon, gradient, iconColor, span }) => (
            <motion.div
              key={title}
              variants={card}
              className={`group relative overflow-hidden rounded-2xl border border-zinc-200/70 bg-gradient-to-br ${gradient} p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/60 dark:border-zinc-800/70 dark:hover:shadow-zinc-950/60 ${span ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              {/* Subtle corner decoration */}
              <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-white/50 blur-xl dark:bg-white/5" />

              <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${iconColor}`}>
                {icon}
              </div>

              <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                {description}
              </p>

              <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-zinc-400 opacity-0 transition-all duration-200 group-hover:opacity-100 dark:text-zinc-500">
                Learn more
                <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}