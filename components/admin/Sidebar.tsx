"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, MessageSquareQuote, Mail, Settings, LogOut, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { fetchMessages } from "@/lib/api";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
};

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/blog", label: "Blog Posts", icon: FileText },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

const navItemVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, duration: 0.2, ease: "easeOut" },
  }),
};

export function Sidebar({ isOpen, onClose, onLogout }: SidebarProps) {
  const pathname = usePathname();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const items = (await fetchMessages()) as { status?: string }[];
        setUnreadCount(items.filter((m) => m.status === "new").length);
      } catch {
        setUnreadCount(0);
      }
    };
    void load();
  }, [pathname]);

  const SidebarContent = () => (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      {/* Logo */}
      <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 dark:border-neutral-800/60">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md shadow-indigo-500/30">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-black text-neutral-900 dark:text-neutral-100">SaaSfolio</p>
            <p className="text-[10px] font-medium text-neutral-400 dark:text-neutral-500">Admin Panel</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 md:hidden dark:hover:bg-neutral-800"
          aria-label="Close sidebar"
        >
          <X size={14} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[0.15em] text-neutral-400 dark:text-neutral-600">
          Navigation
        </p>
        <ul className="space-y-0.5">
          {links.map(({ href, label, icon: Icon }, i) => {
            const isActive = href === "/admin"
              ? pathname === "/admin"
              : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <motion.li key={href} custom={i} variants={navItemVariants} initial="hidden" animate="visible">
                <Link
                  href={href}
                  onClick={onClose}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${isActive
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/25"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                    }`}
                >
                  <Icon size={16} className={isActive ? "opacity-100" : "opacity-60 group-hover:opacity-80"} />
                  <span className="flex flex-1 items-center justify-between">
                    {label}
                    {href === "/admin/messages" && unreadCount > 0 ? (
                      <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${isActive
                        ? "bg-white/25 text-white"
                        : "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                        }`}>
                        {unreadCount}
                      </span>
                    ) : null}
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom: user + logout */}
      <div className="border-t border-neutral-100 p-3 dark:border-neutral-800/60">
        <div className="mb-2 flex items-center gap-3 rounded-xl p-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
            AD
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-neutral-900 dark:text-white">Admin</p>
            <p className="truncate text-[10px] text-neutral-400 dark:text-neutral-500">admin@demo.com</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
        >
          <LogOut size={16} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <div className="hidden md:block">
        <SidebarContent />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-sidebar"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="md:hidden"
          >
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}