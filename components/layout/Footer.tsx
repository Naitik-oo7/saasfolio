"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { FaLinkedin, FaTwitter } from "react-icons/fa";
import { FaGithub, FaInstagram } from "react-icons/fa6";
import { Zap } from "lucide-react";

const topContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const LINK_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#about" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#" },
      { label: "Roadmap", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Status", href: "#" },
      { label: "Support", href: "#contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
] as const;

const SOCIAL_LINKS = [
  { label: "Twitter", href: "https://twitter.com", Icon: FaTwitter },
  { label: "GitHub", href: "https://github.com", Icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedin },
  { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800/60 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-5 lg:gap-8"
          variants={topContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <Link href="#home" className="inline-flex items-center gap-2.5" aria-label="SaaSfolio home">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm">
                <Zap size={14} className="text-white" />
              </span>
              <span className="text-[17px] font-black tracking-tight text-zinc-900 dark:text-white">SaaSfolio</span>
            </Link>
            <p className="mt-4 max-w-[200px] text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              The all-in-one platform to build, launch, and scale your SaaS.
            </p>

            {/* Trust badge */}
            <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 dark:border-emerald-800/50 dark:bg-emerald-950/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">SOC 2 Certified</span>
            </div>
          </motion.div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-4">
            {LINK_COLUMNS.map(({ heading, links }) => (
              <motion.div key={heading} variants={fadeUp}>
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-white">
                  {heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col items-center justify-between gap-4 border-t border-zinc-200 py-6 sm:flex-row dark:border-zinc-800/60"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            © {year} SaaSfolio, Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-600 dark:hover:text-zinc-300"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}