"use client";
import { Code2, Sparkles, UserCheck, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserCheck,
    title: "Create Your Account",
    description: "Sign up and personalise your profile.",
    color: "bg-blue-500/15 text-blue-600",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Choose Your Learning Goal",
    description: "Select your branch, skills, or career target.",
    color: "bg-cyan-500/15 text-cyan-600",
  },
  {
    number: "03",
    icon: Code2,
    title: "Learn with AI",
    description: "Get personalised roadmaps, AI explanations, and coding assistance.",
    color: "bg-indigo-500/15 text-indigo-600",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Track Progress & Get Placed",
    description: "Monitor progress, prepare for interviews, and achieve your career goals.",
    color: "bg-sky-500/15 text-sky-600",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 py-16 text-slate-900">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-sky-600">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">How EduCopilot Works</h2>
          <p className="mt-4 text-slate-600 sm:text-lg">
            A modern learning journey designed to help you set goals, learn with AI, and launch your career.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="hidden lg:block absolute left-0 right-0 top-1/2 h-px bg-slate-200" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group relative overflow-hidden rounded-[2rem] border border-white bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="flex items-center gap-4">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-3xl ${step.color}`}>
                      <span className="text-sm font-semibold">{step.number}</span>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-slate-700">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-4 text-slate-600 leading-7">{step.description}</p>
                  <div className="pointer-events-none absolute bottom-6 left-6 h-10 w-10 rounded-full bg-slate-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
