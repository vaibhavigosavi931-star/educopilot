"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

const AIChatPreview = () => {
  return (
    <section className="relative overflow-hidden bg-[#051329] px-6 py-16 text-white sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <motion.div
          className="absolute left-[-80px] top-10 h-56 w-56 rounded-full bg-cyan-500 blur-3xl"
          animate={{ opacity: [0.6, 0.1, 0.6], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute right-[-60px] bottom-20 h-72 w-72 rounded-full bg-blue-500 blur-3xl"
          animate={{ opacity: [0.7, 0.2, 0.7], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 lg:grid lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center rounded-full border border-cyan-300/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200 shadow-sm shadow-cyan-500/20">
            AI Learning Assistant
          </div>
          <div className="space-y-6">
            <h2 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Your Personal AI Mentor for Engineering
            </h2>
            <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              EduCopilot provides instant help for coding, DSA, projects, resume building, interview preparation, and career guidance so you can learn faster and build with confidence.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:bg-cyan-300"
            >
              Start Chat
            </motion.button>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full border border-cyan-400/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:border-cyan-300 hover:bg-white/10"
            >
              Ask Anything
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-3xl"
        >
          <div className="absolute inset-x-0 top-0 h-24 rounded-b-[64px] bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-500 opacity-20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/80 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
            <div className="border-b border-white/10 bg-slate-950/80 px-6 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/90">EduCopilot Chat</p>
                  <p className="mt-1 text-sm text-slate-300">AI Mentor conversation preview</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                </div>
              </div>
            </div>

            <div className="space-y-5 px-6 py-6 sm:px-8">
              <div className="rounded-3xl bg-slate-950/70 p-5 shadow-inner shadow-black/10">
                <div className="space-y-4">
                  <div className="space-y-2 rounded-3xl bg-slate-900/90 p-4 shadow-sm shadow-cyan-500/10">
                    <p className="text-sm font-semibold text-cyan-300">Student</p>
                    <p className="text-base leading-7 text-slate-100">Explain Binary Search in simple terms.</p>
                  </div>
                  <div className="space-y-2 rounded-3xl bg-slate-800/90 p-4 shadow-sm shadow-blue-500/10">
                    <p className="text-sm font-semibold text-sky-300">EduCopilot AI</p>
                    <p className="text-base leading-7 text-slate-200">
                      Binary Search works on sorted arrays. It repeatedly divides the search space into half until the target element is found.
                    </p>
                  </div>
                  <div className="space-y-2 rounded-3xl bg-slate-900/90 p-4 shadow-sm shadow-cyan-500/10">
                    <p className="text-sm font-semibold text-cyan-300">Student</p>
                    <p className="text-base leading-7 text-slate-100">Can you also provide C++ code?</p>
                  </div>
                  <div className="space-y-2 rounded-3xl bg-slate-800/90 p-4 shadow-sm shadow-blue-500/10">
                    <p className="text-sm font-semibold text-sky-300">EduCopilot AI</p>
                    <p className="text-base leading-7 text-slate-200">
                      Absolutely! Here&apos;s a clean implementation with time complexity O(log n).
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4 shadow-xl shadow-slate-950/20">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="Ask EduCopilot anything..."
                    className="flex-1 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/80 focus:ring-2 focus:ring-cyan-400/20"
                  />
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:bg-cyan-300"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIChatPreview;
