import { BarChart3, Brain, Briefcase, Code2, Compass, FileText } from "lucide-react";

const features = [
  {
    title: "AI Learning Assistant",
    description: "Get instant AI explanations that make complex topics easy to understand.",
    icon: Brain,
  },
  {
    title: "Personalized Roadmaps",
    description: "Follow custom learning paths designed around your goals and timeline.",
    icon: Compass,
  },
  {
    title: "Coding Practice",
    description: "Practice coding with helpful AI hints and guided problem-solving support.",
    icon: Code2,
  },
  {
    title: "Progress Tracker",
    description: "Monitor your lessons, achievements, and milestones in one clear dashboard.",
    icon: BarChart3,
  },
  {
    title: "Resume Builder",
    description: "Create ATS-friendly resumes with polished templates and smart suggestions.",
    icon: FileText,
  },
  {
    title: "Placement Preparation",
    description: "Prepare for aptitude, interviews, and mock tests with confidence.",
    icon: Briefcase,
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-gradient-to-b from-slate-50 to-blue-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
            Built for modern learners
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything You Need to Learn Smarter
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            EduCopilot combines AI learning, career guidance, and progress tracking so you can grow faster,
            stay focused, and move confidently toward your goals.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
