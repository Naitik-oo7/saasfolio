"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, Zap } from "lucide-react";
import { useAdminAuth } from "@/lib/useAdminAuth";
import { LS_TOKEN_KEY, LS_USER_TYPE_KEY } from "@/lib/localStorageAdmin";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  useAdminAuth({ requireAuth: false });

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { success?: boolean; token?: string; userType?: string; error?: string };
      if (!res.ok || !data.success) {
        toast.error(data.error ?? "Invalid credentials");
        return;
      }
      const token = data.token ?? "admin-token";
      const userType = data.userType ?? "static";
      localStorage.setItem(LS_TOKEN_KEY, token);
      localStorage.setItem(LS_USER_TYPE_KEY, userType);
      if ("cookieStore" in window) {
        await window.cookieStore.set({ name: LS_TOKEN_KEY, value: token, path: "/" });
      }
      toast.success("Welcome back!");
      router.push("/admin");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 px-4">
      {/* Background effects */}
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 -z-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/12 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 right-0 -z-0 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[100px]" />
      {/* Grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px]" />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Card */}
        <div className="rounded-2xl border border-white/8 bg-white/5 p-8 backdrop-blur-xl">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center gap-4 text-center">
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 20 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-xl shadow-indigo-500/30"
            >
              <Zap size={24} className="text-white" />
            </motion.div>
            <div>
              <h1 className="text-2xl font-black text-white">SaaSfolio Admin</h1>
              <p className="mt-1 text-sm text-zinc-400">Sign in to your dashboard</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Email
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...register("email")}
                  placeholder="admin@example.com"
                  className="w-full rounded-xl border border-white/8 bg-white/6 py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Password
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  {...register("password")}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/8 bg-white/6 py-3 pl-10 pr-10 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-400">{errors.password.message}</p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </motion.button>
          </form>

          {/* Demo creds */}
          <div className="mt-6 rounded-xl border border-white/6 bg-white/4 p-3 text-center">
            <p className="text-xs text-zinc-500">
              <span className="font-semibold text-zinc-400">Demo:</span>{" "}
              admin@demo.com&nbsp;/&nbsp;admin123
            </p>
          </div>
        </div>

        {/* Back link */}
        <p className="mt-5 text-center text-xs text-zinc-600">
          <a href="/" className="hover:text-zinc-400 transition-colors">← Back to SaaSfolio</a>
        </p>
      </motion.div>
    </div>
  );
}