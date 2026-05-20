"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { toast } from "sonner";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Enter a valid email address"),
  message: z.string().min(10, "Tell us a bit more (at least 10 characters)").max(1000, "Keep it under 1,000 characters"),
});
type FormData = z.infer<typeof schema>;

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const errorVariants: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: "auto", transition: { duration: 0.18 } },
  exit: { opacity: 0, height: 0, transition: { duration: 0.14 } },
};

function inputCls(hasError: boolean) {
  return [
    "w-full rounded-xl border px-4 py-3 text-sm outline-none bg-transparent",
    "text-zinc-900 dark:text-white",
    "placeholder-zinc-400 dark:placeholder-zinc-600",
    "transition-all duration-150",
    "focus:ring-2",
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-red-500/15"
      : "border-zinc-200 dark:border-zinc-700 focus:border-indigo-500 focus:ring-indigo-500/15",
  ].join(" ");
}

const BENEFITS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    title: "Email us directly",
    desc: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@saasfolio.com",
    link: `mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@saasfolio.com"}`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Response time",
    desc: "Within 24 hours on business days",
    link: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Safe & private",
    desc: "Your data is never shared with third parties",
    link: null,
  },
];

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  const msgLen = watch("message", "").length;

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const { error } = (await res.json()) as { error?: string };
        throw new Error(error ?? "Unknown error");
      }
      toast.success("Message sent!", { description: "We'll get back to you within 24 hours." });
      reset();
    } catch (err) {
      toast.error("Couldn't send message", { description: err instanceof Error ? err.message : "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left: info */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
              Contact
            </span>
            <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
              Let&apos;s build{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                something great
              </span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-500 dark:text-zinc-400">
              Have a question, project idea, or just want to say hello? Fill in the form and we&apos;ll be in touch.
            </p>

            <ul className="mt-10 space-y-5">
              {BENEFITS.map(({ icon, title, desc, link }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    {icon}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">{title}</p>
                    {link ? (
                      <a href={link} className="mt-0.5 text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">{desc}</a>
                    ) : (
                      <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{desc}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 inline-flex items-center gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex -space-x-1.5">
                {["bg-indigo-500", "bg-violet-500", "bg-pink-500"].map((c, i) => (
                  <div key={i} className={`h-7 w-7 rounded-full border-2 border-white ${c} dark:border-zinc-900`} />
                ))}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-semibold text-zinc-900 dark:text-white">12,000+</span> teams trust SaaSfolio
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1 }}
          >
            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">Name</label>
                  <input {...register("name")} type="text" placeholder="Jane Smith" className={inputCls(!!errors.name)} />
                  <AnimatePresence initial={false}>
                    {errors.name && (
                      <motion.p role="alert" variants={errorVariants} initial="hidden" animate="visible" exit="exit"
                        className="overflow-hidden text-xs text-red-500">{errors.name.message}</motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">Email</label>
                  <input {...register("email")} type="email" placeholder="jane@company.com" className={inputCls(!!errors.email)} />
                  <AnimatePresence initial={false}>
                    {errors.email && (
                      <motion.p role="alert" variants={errorVariants} initial="hidden" animate="visible" exit="exit"
                        className="overflow-hidden text-xs text-red-500">{errors.email.message}</motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300">Message</label>
                  <div className="relative">
                    <textarea {...register("message")} rows={5} placeholder="Tell us what you're working on…"
                      className={[inputCls(!!errors.message), "resize-none"].join(" ")} />
                    <span className={`absolute bottom-3 right-3.5 text-[11px] tabular-nums ${msgLen > 950 ? "text-red-500" : "text-zinc-400"}`}>
                      {msgLen}/1000
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {errors.message && (
                      <motion.p role="alert" variants={errorVariants} initial="hidden" animate="visible" exit="exit"
                        className="overflow-hidden text-xs text-red-500">{errors.message.message}</motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={submitting ? {} : { scale: 1.02 }}
                  whileTap={submitting ? {} : { scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Sending…
                    </>
                  ) : "Send message"}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}