"use client";
import { motion } from "framer-motion";
import {
    Home,
    BarChart3,
    Sparkles,
    Activity,
    CalendarCheck,
    Lightbulb,
    BookOpen,
    ArrowRight,
    Star,
    TrendingUp,
    ClipboardCheck,
    Clock3,
    CheckCircle2,
} from "lucide-react";

const DashboardPreview = () => {
    return (
        <section className="bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="grid gap-8 lg:gap-10"
                >
                    <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
                            EduCopilot
                        </p>
                        <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
                            Your Learning Dashboard
                        </h2>
                        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                            View your progress, set goals, and stay on track with an AI-powered student dashboard built for modern learning.
                        </p>
                    </div>

                    <div className="grid gap-6 xl:grid-cols-[300px_1fr]">
                        <motion.aside
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Sidebar</p>
                                    <p className="mt-1 text-sm text-slate-500">Fast access to your study essentials.</p>
                                </div>
                                <div className="rounded-2xl bg-sky-50 p-3 text-sky-600">
                                    <Home className="h-5 w-5" />
                                </div>
                            </div>

                            <div className="mt-8 space-y-3">
                                {[
                                    { label: "Overview", icon: BarChart3, active: true },
                                    { label: "Study Sessions", icon: Activity, active: false },
                                    { label: "Curriculum", icon: BookOpen, active: false },
                                    { label: "Insights", icon: Sparkles, active: false },
                                ].map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <button
                                            key={item.label}
                                            className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${item.active
                                                    ? "bg-sky-100 text-sky-700 shadow-sm"
                                                    : "text-slate-600 hover:bg-slate-100"
                                                }`}
                                        >
                                            <span className="rounded-xl bg-slate-100 p-2 text-slate-700">
                                                <Icon className="h-4 w-4" />
                                            </span>
                                            <span className="text-sm font-medium">{item.label}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="mt-8 rounded-[2rem] bg-slate-50 p-5">
                                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Today</p>
                                <p className="mt-3 text-3xl font-semibold text-slate-900">4.7h</p>
                                <p className="mt-2 text-sm text-slate-500">Study time logged</p>
                                <div className="mt-4 flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm">
                                    <span className="inline-flex items-center gap-2 text-sm text-slate-700">
                                        <Star className="h-4 w-4 text-amber-500" />
                                        Streak 11 days
                                    </span>
                                    <TrendingUp className="h-4 w-4 text-sky-600" />
                                </div>
                            </div>
                        </motion.aside>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="space-y-6"
                        >
                            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                {[
                                    {
                                        title: "Weekly Progress",
                                        value: "78%",
                                        description: "Complete",
                                        accent: "bg-sky-500/10 text-sky-700",
                                        icon: BarChart3,
                                    },
                                    {
                                        title: "AI Guidance",
                                        value: "18 Tips",
                                        description: "Useful insights",
                                        accent: "bg-cyan-500/10 text-cyan-700",
                                        icon: Lightbulb,
                                    },
                                    {
                                        title: "Active Modules",
                                        value: "12",
                                        description: "Currently learning",
                                        accent: "bg-indigo-500/10 text-indigo-700",
                                        icon: BookOpen,
                                    },
                                ].map((card) => {
                                    const Icon = card.icon;
                                    return (
                                        <div key={card.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                            <div className={`inline-flex items-center justify-center rounded-3xl px-3 py-2 ${card.accent}`}>
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <p className="mt-6 text-sm text-slate-500">{card.title}</p>
                                            <p className="mt-2 text-3xl font-semibold text-slate-900">{card.value}</p>
                                            <p className="mt-3 text-sm text-slate-500">{card.description}</p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
                                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">Learning Streak</p>
                                            <p className="mt-1 text-sm text-slate-500">Keep the momentum going</p>
                                        </div>
                                        <div className="rounded-3xl bg-sky-50 p-3 text-sky-600">
                                            <Sparkles className="h-5 w-5" />
                                        </div>
                                    </div>
                                    <div className="mt-6 flex items-end gap-4">
                                        <div className="rounded-3xl bg-slate-100 px-5 py-4 text-center">
                                            <p className="text-3xl font-semibold text-slate-900">11</p>
                                            <p className="text-sm text-slate-500">Days</p>
                                        </div>
                                        <div className="flex-1">
                                            <div className="h-3 rounded-full bg-slate-100">
                                                <div className="h-3 w-3/4 rounded-full bg-sky-600" />
                                            </div>
                                            <p className="mt-3 text-sm text-slate-500">You are on track for your monthly target.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">AI Usage</p>
                                            <p className="mt-1 text-sm text-slate-500">Study assistant insights</p>
                                        </div>
                                        <div className="rounded-3xl bg-cyan-50 p-3 text-cyan-700">
                                            <Lightbulb className="h-5 w-5" />
                                        </div>
                                    </div>
                                    <div className="mt-6 space-y-4">
                                        <div className="flex items-center justify-between rounded-3xl bg-slate-100 p-4">
                                            <span className="text-sm text-slate-500">Sessions suggested</span>
                                            <span className="text-sm font-semibold text-slate-900">5</span>
                                        </div>
                                        <div className="flex items-center justify-between rounded-3xl bg-slate-100 p-4">
                                            <span className="text-sm text-slate-500">Feedback received</span>
                                            <span className="text-sm font-semibold text-slate-900">3</span>
                                        </div>
                                        <div className="flex items-center justify-between rounded-3xl bg-slate-100 p-4">
                                            <span className="text-sm text-slate-500">Quiz boosts</span>
                                            <span className="text-sm font-semibold text-slate-900">2</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.9fr]">
                                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">Today’s Goals</p>
                                            <p className="mt-1 text-sm text-slate-500">Focus on the most important tasks.</p>
                                        </div>
                                        <CalendarCheck className="h-5 w-5 text-sky-600" />
                                    </div>
                                    <ul className="mt-6 space-y-4">
                                        {[
                                            { label: "Complete algebra practice", done: true },
                                            { label: "Review tomorrow’s quiz material", done: false },
                                            { label: "Ask AI for essay tips", done: false },
                                        ].map((goal) => (
                                            <li key={goal.label} className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4">
                                                <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${goal.done ? "bg-sky-600 text-white" : "bg-slate-200 text-slate-600"}`}>
                                                    <CheckCircle2 className="h-4 w-4" />
                                                </span>
                                                <span className={`text-sm ${goal.done ? "text-slate-900" : "text-slate-600"}`}>{goal.label}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">Recent Activity</p>
                                            <p className="mt-1 text-sm text-slate-500">Review what you’ve completed.</p>
                                        </div>
                                        <Clock3 className="h-5 w-5 text-slate-500" />
                                    </div>
                                    <div className="mt-6 space-y-4">
                                        {[
                                            "Completed 3 practice questions",
                                            "Scored 92% on last quiz",
                                            "Saved an AI study plan",
                                        ].map((item) => (
                                            <div key={item} className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {[
                                    { label: "Start new lesson", icon: ArrowRight },
                                    { label: "Ask Copilot", icon: Lightbulb },
                                    { label: "Review notes", icon: ClipboardCheck },
                                ].map((action) => {
                                    const Icon = action.icon;
                                    return (
                                        <button
                                            key={action.label}
                                            className="flex items-center justify-between rounded-[2rem] border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-700 transition hover:-translate-y-1 hover:bg-slate-50"
                                        >
                                            <span>{action.label}</span>
                                            <Icon className="h-4 w-4 text-slate-500" />
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DashboardPreview;
