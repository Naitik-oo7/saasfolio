"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FileText, Mail, MessageSquareQuote, Users, TrendingUp, ArrowUpRight } from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { motion } from "framer-motion";
import { StatCard } from "@/components/admin/StatCard";
import { fetchDashboardStats, fetchMessages } from "@/lib/api";

type MessageItem = {
  _id: string;
  name: string;
  email: string;
  status: "new" | "read";
  createdAt?: string;
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">{label}</p>
        <p className="text-sm font-bold text-neutral-900 dark:text-white">{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBlogs: 0,
    totalMessages: 0,
    totalTestimonials: 0,
    unreadMessages: 0,
  });
  const [recentMessages, setRecentMessages] = useState<MessageItem[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [dashboard, messages] = await Promise.all([
          fetchDashboardStats(),
          fetchMessages(),
        ]);
        setStats({
          totalBlogs: dashboard.totalBlogs,
          totalMessages: dashboard.totalMessages,
          totalTestimonials: dashboard.totalTestimonials,
          unreadMessages: dashboard.unreadMessages,
        });
        setRecentMessages((messages as MessageItem[]).slice(0, 6));
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const visitorsData = useMemo(() => [
    { day: "Mon", visitors: Math.max(stats.totalBlogs * 6, 80) },
    { day: "Tue", visitors: Math.max(stats.totalBlogs * 7, 95) },
    { day: "Wed", visitors: Math.max(stats.totalMessages * 5, 108) },
    { day: "Thu", visitors: Math.max(stats.totalMessages * 6, 132) },
    { day: "Fri", visitors: Math.max(stats.totalTestimonials * 20, 148) },
    { day: "Sat", visitors: Math.max(stats.totalTestimonials * 22, 165) },
    { day: "Sun", visitors: Math.max((stats.totalBlogs + stats.totalMessages) * 4, 182) },
  ], [stats]);

  const monthMap = new Map<string, number>();
  recentMessages.forEach((item) => {
    const date = item.createdAt ? new Date(item.createdAt) : new Date();
    const month = date.toLocaleString("en-US", { month: "short" });
    monthMap.set(month, (monthMap.get(month) ?? 0) + 1);
  });
  const messagesData = Array.from(monthMap.entries()).map(([month, total]) => ({ month, total }));

  const statCards = [
    { label: "Total Blog Posts", value: String(stats.totalBlogs), change: "+12%", icon: <FileText size={18} />, accent: "bg-indigo-600", light: "bg-indigo-50 dark:bg-indigo-500/10", text: "text-indigo-600 dark:text-indigo-400" },
    { label: "Total Messages", value: String(stats.totalMessages), change: "+18%", icon: <Mail size={18} />, accent: "bg-violet-600", light: "bg-violet-50 dark:bg-violet-500/10", text: "text-violet-600 dark:text-violet-400" },
    { label: "Testimonials", value: String(stats.totalTestimonials), change: "+9%", icon: <MessageSquareQuote size={18} />, accent: "bg-amber-500", light: "bg-amber-50 dark:bg-amber-500/10", text: "text-amber-600 dark:text-amber-400" },
    { label: "Monthly Visitors", value: (stats.totalBlogs * 320).toLocaleString(), change: "+24%", icon: <Users size={18} />, accent: "bg-emerald-600", light: "bg-emerald-50 dark:bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Good morning, Admin 👋</h2>
          <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">Here's what's happening with SaaSfolio today.</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
        >
          <FileText size={15} />
          New Blog Post
        </Link>
      </div>

      {/* Stat cards */}
      <motion.section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
      >
        {statCards.map((card) => (
          <motion.div
            key={card.label}
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
          >
            <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
              <div className={`absolute right-0 top-0 h-px w-full ${card.accent}`} />
              <div className="flex items-start justify-between">
                <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{card.label}</p>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.light} ${card.text}`}>
                  {card.icon}
                </div>
              </div>
              <p className="mt-3 text-3xl font-black text-neutral-900 dark:text-white">{card.value}</p>
              <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <TrendingUp size={12} />
                {card.change} this month
              </div>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* Charts */}
      <section className="grid gap-4 xl:grid-cols-5">
        <div className="xl:col-span-3 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-neutral-900 dark:text-white">Visitors</h2>
              <p className="text-xs text-neutral-400 dark:text-neutral-500">Last 7 days</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              <TrendingUp size={11} />
              +24%
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visitorsData}>
                <defs>
                  <linearGradient id="visitorsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="stroke-neutral-100 dark:stroke-neutral-800" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={35} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="visitors" stroke="#4f46e5" strokeWidth={2.5} fill="url(#visitorsGrad)" dot={false} activeDot={{ r: 5, fill: "#4f46e5" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-2 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-5">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">Messages</h2>
            <p className="text-xs text-neutral-400 dark:text-neutral-500">Per month</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={messagesData.length ? messagesData : [{ month: "N/A", total: 0 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="stroke-neutral-100 dark:stroke-neutral-800" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={30} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="total" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Recent messages */}
      <section className="rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4 dark:border-neutral-800">
          <div>
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">Recent Messages</h2>
            {stats.unreadMessages > 0 && (
              <p className="text-xs text-neutral-400">{stats.unreadMessages} unread</p>
            )}
          </div>
          <Link href="/admin/messages" className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            View all <ArrowUpRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-11 animate-pulse rounded-xl bg-neutral-100 dark:bg-neutral-800" />
            ))}
          </div>
        ) : recentMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <Mail size={32} className="text-neutral-300 dark:text-neutral-700" />
            <p className="mt-3 text-sm font-medium text-neutral-400 dark:text-neutral-500">No messages yet</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {recentMessages.map((msg) => (
              <div key={msg._id} className="flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  {msg.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">{msg.name}</p>
                  <p className="truncate text-xs text-neutral-400">{msg.email}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${msg.status === "new"
                  ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                  : "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
                  }`}>
                  {msg.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}