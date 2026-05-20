"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardV: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

interface Plan {
  name: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    monthlyPrice: 0,
    annualPrice: 0,
    description: "Perfect for side projects and early-stage startups.",
    features: ["1 project", "Up to 5 team members", "1 GB storage", "Basic analytics", "Community support"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    annualPrice: 24,
    description: "For growing teams that need power without the complexity.",
    features: ["Unlimited projects", "Up to 25 team members", "50 GB storage", "Advanced analytics", "Priority support", "Custom domains"],
    cta: "Get started",
    highlighted: true,
    badge: "Most popular",
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    annualPrice: null,
    description: "Custom contracts, dedicated infrastructure, and full SLA.",
    features: ["Unlimited projects", "Unlimited team members", "Custom storage", "SSO & SAML", "Dedicated account manager", "99.99% uptime SLA"],
    cta: "Contact sales",
    highlighted: false,
  },
];

function Check() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 16 16" aria-hidden>
      <polyline points="2 8 6 12 14 4" />
    </svg>
  );
}

function PriceDisplay({ plan, annual }: { plan: Plan; annual: boolean }) {
  const price = annual ? plan.annualPrice : plan.monthlyPrice;
  if (price === null) {
    return (
      <div className="mt-5">
        <p className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white">Custom</p>
        <p className="mt-1 text-sm text-zinc-400">Contact us for a quote</p>
      </div>
    );
  }
  return (
    <div className="mt-5">
      <div className="flex items-end gap-1">
        <span className="text-2xl font-bold text-zinc-900 dark:text-white">$</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={annual ? "a" : "m"}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="text-5xl font-black tracking-tight text-zinc-900 dark:text-white"
          >
            {price}
          </motion.span>
        </AnimatePresence>
        <span className="mb-2 text-sm text-zinc-400">/mo</span>
      </div>
      <div className="mt-1 h-5">
        {plan.monthlyPrice !== null && plan.annualPrice !== null && plan.monthlyPrice > 0 && annual && (
          <AnimatePresence>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400"
            >
              Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/yr
            </motion.p>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
            Pricing
          </span>
          <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Simple,{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              transparent
            </span>{" "}
            pricing
          </h2>
          <p className="mt-5 text-lg leading-8 text-zinc-500 dark:text-zinc-400">
            No hidden fees, no surprise overages. Pick a plan and start building today.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="relative inline-flex items-center rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800/80">
            {(["monthly", "annual"] as const).map((period) => {
              const isActive = annual === (period === "annual");
              return (
                <button
                  key={period}
                  onClick={() => setAnnual(period === "annual")}
                  className="relative rounded-lg px-5 py-2 text-sm font-semibold transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-zinc-700"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 transition-colors ${isActive ? "text-zinc-900 dark:text-white" : "text-zinc-500"}`}>
                    {period === "monthly" ? "Monthly" : (
                      <span className="flex items-center gap-1.5">
                        Annual
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
                          SAVE 17%
                        </span>
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {PLANS.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardV}
              className={`relative flex flex-col rounded-2xl p-8 transition-all duration-300 ${plan.highlighted
                ? "bg-zinc-900 ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/20 dark:bg-zinc-900"
                : "border border-zinc-200 bg-white hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/50"
                }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-1 text-xs font-bold text-white shadow-lg">
                  {plan.badge}
                </span>
              )}

              <div>
                <h3 className={`text-sm font-bold uppercase tracking-widest ${plan.highlighted ? "text-indigo-400" : "text-zinc-500 dark:text-zinc-400"
                  }`}>
                  {plan.name}
                </h3>

                <PriceDisplay plan={plan} annual={annual} />

                <p className={`mt-4 text-sm ${plan.highlighted ? "text-zinc-400" : "text-zinc-500 dark:text-zinc-400"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className={`mt-0.5 ${plan.highlighted ? "text-indigo-400" : "text-indigo-500"}`}>
                      <Check />
                    </span>
                    <span className={`text-sm ${plan.highlighted ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-400"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`mt-8 block rounded-xl px-4 py-3 text-center text-sm font-bold transition-colors ${plan.highlighted
                  ? "bg-indigo-600 text-white hover:bg-indigo-500"
                  : "border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
                  }`}
              >
                {plan.cta}
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="mt-10 text-center text-sm text-zinc-400 dark:text-zinc-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}