"use client";

import { motion } from "framer-motion";
import {
    Search,
    Bell,
    Moon,
    Sun,
    ChevronDown,
    Home,
    MessageCircle,
    BookOpen,
    Layers,
    Code2,
    FileText,
    ShieldCheck,
    Activity,
    LogOut,
    CheckCircle2,
    ArrowRightCircle,
    Zap,
    TrendingUp,
    ArrowUpRight,
    CheckSquare,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const navItems: Array<{ label: string; icon: LucideIcon; active?: boolean }> = [
    { label: "Dashboard", icon: Home, active: true },
    { label: "AI Chat", icon: MessageCircle },
    { label: "Learning Roadmaps", icon: BookOpen },
    { label: "Resources", icon: Layers },
    { label: "Coding Practice", icon: Code2 },
    { label: "Resume Analyzer", icon: FileText },
    { label: "Interview Preparation", icon: ShieldCheck },
    { label: "Progress", icon: Activity },
    { label: "Settings", icon: CheckSquare },
    { label: "Logout", icon: LogOut },
];

const stats = [
    { label: "Courses Completed", value: "24", icon: BookOpen, trend: "+12%" },
    { label: "AI Chats", value: "152", icon: MessageCircle, trend: "+8%" },
    { label: "Daily Streak", value: "18 Days", icon: Zap, trend: "+4 days" },
    { label: "Overall Progress", value: "78%", icon: TrendingUp, trend: "+0.8%" },
];

const learningPaths = [
    { label: "Frontend Development", progress: 65, time: "12h left" },
    { label: "Backend Development", progress: 42, time: "18h left" },
    { label: "DSA", progress: 80, time: "8h left" },
    { label: "AI & ML", progress: 35, time: "22h left" },
];

const roadmaps = [
    { label: "Frontend", complete: 72, modules: 12 },
    { label: "Backend", complete: 44, modules: 9 },
    { label: "AI", complete: 28, modules: 7 },
    { label: "DSA", complete: 85, modules: 18 },
    { label: "Cloud", complete: 50, modules: 10 },
];

const todayGoals = [
    "Complete React Hooks",
    "Solve 2 LeetCode Problems",
    "Revise DBMS",
    "Take AI Quiz",
];

const recentActivity = [
    "Completed JavaScript Module",
    "Asked AI about Binary Search",
    "Finished Resume Review",
    "Started React Course",
];

const upcomingTasks = [
    "Upcoming Interview",
    "Resume Submission",
    "Mock Test",
    "Assignment Deadline",
];

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="flex">
                <Sidebar />
                <div className="flex-1 lg:ml-72">
                    <TopNavbar />
                    <main className="space-y-6 px-4 pb-10 pt-6 sm:px-6 lg:px-8">
                        <WelcomeCard />
                        <StatsCards />
                        <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
                            <ContinueLearning />
                            <RoadmapSection />
                        </div>
                        <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr_0.8fr]">
                            <GoalsCard />
                            <RecentActivity />
                            <AIAssistantCard />
                        </div>
                        <QuickActions />
                    </main>
                </div>
            </div>
        </div>
    );
}

function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 hidden h-full w-72 flex-col border-r border-slate-800 bg-slate-950/90 px-4 py-6 backdrop-blur-xl lg:flex">
            <div className="mb-10 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300 shadow-lg shadow-cyan-500/10">
                    <ArrowRightCircle className="h-6 w-6" />
                </div>
                <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">EduCopilot</p>
                    <p className="text-lg font-semibold text-slate-100">Student Hub</p>
                </div>
            </div>
            <nav className="space-y-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.label}
                            className={`group flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left text-sm transition hover:bg-slate-800/80 ${item.active ? "bg-cyan-500/10 text-cyan-300 shadow-lg shadow-cyan-500/10" : "text-slate-300"
                                }`}>
                            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900/80 text-slate-200 group-hover:bg-cyan-500/10">
                                <Icon className="h-5 w-5" />
                            </span>
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}

function TopNavbar() {
    return (
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                <div className="flex flex-1 items-center gap-3">
                    <div className="relative flex flex-1 items-center rounded-3xl border border-slate-800 bg-slate-900/80 p-2 shadow-lg shadow-slate-950/20">
                        <Search className="ml-3 h-5 w-5 text-slate-400" />
                        <input
                            type="search"
                            placeholder="Search courses, AI prompts..."
                            className="w-full bg-transparent pl-3 text-sm text-slate-100 outline-none placeholder:text-slate-500"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3 text-slate-300 transition hover:bg-slate-800">
                        <Bell className="h-5 w-5" />
                    </button>
                    <button className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3 text-slate-300 transition hover:bg-slate-800">
                        <Moon className="h-5 w-5" />
                    </button>
                    <div className="flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900/75 px-3 py-2 text-sm text-slate-100">
                        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">V</div>
                        <div className="hidden flex-col leading-none sm:flex">
                            <span className="text-sm font-semibold">Vaani</span>
                            <span className="text-[11px] text-slate-500">Student</span>
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                    </div>
                </div>
            </div>
        </header>
    );
}

function WelcomeCard() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 shadow-2xl shadow-cyan-500/20">
            <div className="flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-100/90">Good Morning 👋</p>
                    <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Welcome back, Vaani!</h1>
                    <p className="mt-3 max-w-xl text-sm text-cyan-100/90 sm:text-base">
                        Continue your learning journey today. Discover fresh recommendations, follow your roadmap, and keep the momentum going.
                    </p>
                </div>
                <button className="inline-flex items-center justify-center rounded-3xl bg-slate-950/95 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-white/10">
                    Continue Learning
                </button>
            </div>
        </motion.section>
    );
}

function StatsCards() {
    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => {
                const Icon = item.icon;
                return (
                    <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: index * 0.08 }}
                        whileHover={{ y: -4 }}
                        className="rounded-3xl border border-slate-800/80 bg-slate-900/85 p-5 shadow-lg shadow-slate-950/20 transition"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                                <Icon className="h-5 w-5" />
                            </div>
                            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">{item.trend}</span>
                        </div>
                        <p className="mt-6 text-sm uppercase tracking-[0.24em] text-slate-500">{item.label}</p>
                        <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                    </motion.div>
                );
            })}
        </section>
    );
}

function ContinueLearning() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-slate-800/80 bg-slate-900/85 p-6 shadow-2xl shadow-slate-950/20"
        >
            <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Continue Learning</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Your current study paths</h2>
                </div>
                <button className="rounded-3xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-500/20">
                    View All
                </button>
            </div>
            <div className="space-y-4">
                {learningPaths.map((item) => (
                    <div key={item.label} className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4 transition hover:-translate-y-0.5 hover:bg-slate-900/95">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">{item.label}</p>
                                <p className="mt-1 text-xs text-slate-400">Estimated {item.time}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-semibold text-cyan-300">{item.progress}%</span>
                                <button className="rounded-2xl bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20">
                                    Resume
                                </button>
                            </div>
                        </div>
                        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.progress}%` }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-400"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.section>
    );
}

function RoadmapSection() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="rounded-3xl border border-slate-800/80 bg-slate-900/85 p-6 shadow-2xl shadow-slate-950/20"
        >
            <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Learning Roadmaps</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Your path progress</h2>
                </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                {roadmaps.map((item) => (
                    <motion.div
                        key={item.label}
                        whileHover={{ y: -4 }}
                        className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-5 transition hover:bg-slate-900/95"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-semibold text-white">{item.label}</p>
                                <p className="mt-2 text-xs text-slate-400">{item.modules} modules completed</p>
                            </div>
                            <div className="rounded-3xl bg-slate-900/80 px-3 py-2 text-sm text-cyan-200">{item.complete}%</div>
                        </div>
                        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-800">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.complete}%` }}
                                transition={{ duration: 1.1, ease: "easeOut" }}
                                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-400"
                            />
                        </div>
                        <button className="mt-5 rounded-3xl bg-slate-950/95 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/15">
                            View Roadmap
                        </button>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}

function GoalsCard() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-slate-800/80 bg-slate-900/85 p-6 shadow-2xl shadow-slate-950/20"
        >
            <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Today's Goals</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Checklist</h2>
                </div>
            </div>
            <div className="space-y-4">
                {todayGoals.map((goal) => (
                    <div key={goal} className="flex items-start gap-3 rounded-3xl border border-slate-800/90 bg-slate-950/70 p-4">
                        <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 text-cyan-300">
                            <CheckCircle2 className="h-4 w-4" />
                        </div>
                        <p className="text-sm text-slate-200">{goal}</p>
                    </div>
                ))}
            </div>
        </motion.section>
    );
}

function RecentActivity() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="rounded-3xl border border-slate-800/80 bg-slate-900/85 p-6 shadow-2xl shadow-slate-950/20"
        >
            <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Recent Activity</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Timeline</h2>
                </div>
            </div>
            <div className="space-y-5">
                {recentActivity.map((activity, index) => (
                    <div key={activity} className="flex items-start gap-4">
                        <div className="mt-1 flex h-3 w-3 rounded-full bg-cyan-400" />
                        <div>
                            <p className="text-sm text-slate-200">{activity}</p>
                            <p className="mt-1 text-xs text-slate-500">{index === 0 ? "2 min ago" : index === 1 ? "10 min ago" : index === 2 ? "1h ago" : "Today"}</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.section>
    );
}

function AIAssistantCard() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="rounded-3xl bg-gradient-to-br from-slate-900 via-cyan-600 to-sky-500 p-6 text-white shadow-2xl shadow-cyan-500/20"
        >
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-cyan-100/80">Need help?</p>
                    <h2 className="mt-3 text-2xl font-semibold">Ask EduCopilot AI anything</h2>
                    <p className="mt-4 text-sm text-cyan-100/90">Get instant guidance for study plans, coding problems, interview prep, and resume polish.</p>
                </div>
            </div>
            <button className="mt-8 inline-flex w-full items-center justify-center rounded-3xl bg-slate-950/90 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-950/30 transition hover:bg-white/10">
                Open AI Chat
            </button>
        </motion.section>
    );
}

function QuickActions() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="rounded-3xl border border-slate-800/80 bg-slate-900/85 p-6 shadow-2xl shadow-slate-950/20"
        >
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Quick Actions</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Power up your workflow</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                    {upcomingTasks.map((action) => (
                        <button key={action} className="rounded-3xl border border-slate-800/90 bg-slate-950/70 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:bg-cyan-500/15">
                            {action}
                        </button>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
