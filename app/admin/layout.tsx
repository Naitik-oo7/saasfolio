"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";
import { Breadcrumbs } from "@/components/admin/Breadcrumbs";
import { useAdminAuth } from "@/lib/useAdminAuth";

const titleMap: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/blog": "Blog Posts",
  "/admin/blog/new": "Create Blog Post",
  "/admin/testimonials": "Testimonials",
  "/admin/messages": "Messages",
  "/admin/settings": "Settings",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isLoginPage = pathname === "/admin/login";
  const { isCheckingAuth, logout } = useAdminAuth({ requireAuth: !isLoginPage });

  const title = useMemo(() => {
    if (pathname.startsWith("/admin/blog/") && pathname.endsWith("/edit")) {
      return "Edit Blog Post";
    }
    return titleMap[pathname] ?? "Admin Panel";
  }, [pathname]);

  if (!isLoginPage && isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-300 border-t-indigo-600" />
          <p className="text-sm text-neutral-500">Checking session...</p>
        </div>
      </div>
    );
  }

  if (isLoginPage) {
    return (
      <>
        {children}
        <Toaster position="top-right" />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-[#0c0c0e] dark:text-neutral-100">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onLogout={logout}
      />

      {/* Main content — offset by sidebar width on md+ */}
      <div className="md:ml-64">
        <Header title={title} onMenuClick={() => setIsSidebarOpen(true)} />

        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="min-h-[calc(100vh-65px)] overflow-y-auto p-4 md:p-6 lg:p-8"
        >
          <Breadcrumbs />
          {children}
        </motion.main>
      </div>

      <Toaster position="top-right" />
    </div>
  );
}