const Hero = () => {
  return (
    <section id="home" className="bg-slate-950 text-slate-100 py-16 px-6 md:px-12">
      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-[1.3fr_0.9fr] items-center">
        <div className="space-y-8">
          <span className="inline-flex items-center rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-500/20">
            🚀 AI Powered Learning Platform
          </span>

          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Learn Smarter. Build Faster. Get Placed.
            </h1>
            <p className="text-lg leading-8 text-slate-300">
              EduCopilot helps engineering students learn, build real projects, prepare for interviews, and track progress with AI-driven guidance so every step feels clear and confident.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Get Started
            </button>
            <button className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-500 hover:text-cyan-300">
              Watch Demo
            </button>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-between rounded-3xl bg-slate-950/80 px-5 py-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Dashboard Preview</p>
              <h2 className="text-xl font-semibold text-white">Student Success Hub</h2>
            </div>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
              Live AI
            </span>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm font-medium text-slate-400">AI Chat</p>
              <p className="mt-2 text-base font-semibold text-white">Instant help with learning, projects, and interview prep.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm font-medium text-slate-400">Personalized Roadmap</p>
              <p className="mt-2 text-base font-semibold text-white">Curated milestones and goals based on your skills.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Coding Progress</span>
                <span className="font-semibold text-white">85%</span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-slate-800">
                <div className="h-3 w-5/6 rounded-full bg-cyan-500" />
              </div>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5">
              <p className="text-sm font-medium text-slate-400">Resume Score</p>
              <p className="mt-2 text-base font-semibold text-white">Optimize your resume with AI feedback for stronger interview chances.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero;
