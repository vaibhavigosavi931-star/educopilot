"use client";
import { motion } from 'framer-motion';
import { Code2, Server, Cpu, Brain } from 'lucide-react';

const roadmaps = [
  {
    title: 'Frontend Development',
    percent: 65,
    description: 'Build sleek UI, master modern frameworks, and deliver polished web experiences.',
    icon: Code2,
    color: 'from-sky-500 to-blue-600',
  },
  {
    title: 'Backend Development',
    percent: 45,
    description: 'Design APIs, manage databases, and power reliable server-side systems.',
    icon: Server,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    title: 'DSA & Placement',
    percent: 80,
    description: 'Sharpen algorithms, ace interviews, and land your next tech role with confidence.',
    icon: Cpu,
    color: 'from-indigo-500 to-violet-600',
  },
  {
    title: 'AI & Machine Learning',
    percent: 30,
    description: 'Explore intelligent systems, data modeling, and next-gen AI workflows.',
    icon: Brain,
    color: 'from-blue-500 to-cyan-500',
  },
];

export default function RoadmapPreview() {
  return (
    <section id="roadmap" className="mx-auto max-w-6xl px-4 py-16 text-slate-900">
      <div className="mb-10 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-200/80 backdrop-blur-xl">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Learning Roadmaps</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Personalized Learning Roadmaps</h2>
          <p className="text-base text-slate-600 sm:text-lg">Choose your career path and let AI guide every step of your journey.</p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {roadmaps.map((roadmap) => {
          const Icon = roadmap.icon;
          return (
            <motion.div
              key={roadmap.title}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-sky-600 transition duration-300 group-hover:bg-sky-50">
                  <Icon className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">{roadmap.percent}%</span>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{roadmap.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{roadmap.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>Progress</span>
                    <span>{roadmap.percent}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${roadmap.percent}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${roadmap.color}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition duration-200 hover:bg-sky-700"
        >
          View All Roadmaps
        </motion.button>
      </div>
    </section>
  );
}
