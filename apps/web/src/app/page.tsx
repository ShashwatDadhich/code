const capabilities = [
  {
    title: "Student workspace",
    description: "Notebook-first coding with inline guidance, run status, and intervention prompts.",
  },
  {
    title: "Teacher dashboard",
    description: "Live classroom context, lesson signals, and one-click interventions.",
  },
  {
    title: "AI analytics layer",
    description: "FastAPI-driven scoring, hints, and LLM agents for help when learners get stuck.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#e0f2fe_0%,_#f8fafc_45%,_#eef2ff_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 lg:px-10">
        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_30px_120px_rgba(15,23,42,0.12)] backdrop-blur">
            <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
              AI-assisted classroom coding
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Teach, code, and intervene in real time.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              A collaborative platform that connects Jupyter notebooks, a Go API gateway, a FastAPI
              analytics service, and modern React experiences for both teachers and students.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Gateway</p>
                <p className="mt-2 text-sm text-slate-800">Go server</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Insights</p>
                <p className="mt-2 text-sm text-slate-800">Python + FastAPI</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Frontend</p>
                <p className="mt-2 text-sm text-slate-800">Next.js + Tailwind</p>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-glow">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-300">Live loop</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-300">Student signal</p>
                <p className="mt-1 text-lg font-semibold">Run request detected</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-300">AI response</p>
                <p className="mt-1 text-lg font-semibold">Hint generated and queued</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-300">Teacher view</p>
                <p className="mt-1 text-lg font-semibold">Intervention recommended</p>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {capabilities.map((item) => (
            <article key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur">
              <h2 className="text-lg font-semibold text-slate-950">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}