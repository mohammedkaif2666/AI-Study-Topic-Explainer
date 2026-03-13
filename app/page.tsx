import TopicInput from "@/components/TopicInput";

const suggestionTopics = ["Photosynthesis", "Newton's Laws", "Binary Search", "World War II", "Cell Division", "Fractions"];

const featureCards = [
  {
    title: "Simple language",
    description: "Every response is written to feel like a patient teacher, not a difficult textbook."
  },
  {
    title: "Helpful examples",
    description: "When a topic needs it, the explanation can include a short example to make it easier to understand."
  },
  {
    title: "Quick learning",
    description: "Students can type one topic, get a clear answer, and continue studying without wasting time."
  }
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden px-4 py-6 sm:px-6 lg:px-10 lg:py-12">
      <header className="mx-auto mb-10 max-w-7xl animate-fadeInUp" style={{ animationFillMode: "both" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white group-hover:scale-110 transition-transform shadow-float">
              <span className="font-display font-bold">A</span>
            </div>
            <span className="font-display text-xl font-bold text-ink">AI Assistant</span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span className="text-sm font-medium text-slate-500 hover:text-ink cursor-pointer transition-colors">Study Tools</span>
            <span className="text-sm font-medium text-slate-500 hover:text-ink cursor-pointer transition-colors">Examples</span>
            <span className="text-sm font-medium text-slate-500 hover:text-ink cursor-pointer transition-colors text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Pro Status</span>
          </div>
        </div>
      </header>

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 xl:gap-14">
        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-card animate-fadeInUp relative overflow-hidden p-7 duration-500 sm:p-10 lg:p-12" style={{ animationFillMode: "both" }}>
            <div className="absolute -right-12 top-8 h-36 w-36 rounded-full bg-sky-200/40 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-emerald-200/40 blur-3xl" />
            <span className="section-eyebrow">Study Helper</span>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Study tough topics without feeling stuck.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg lg:text-xl">
              Enter any topic or question and get a short, clear explanation written in student-friendly language. Perfect for revision, quick understanding, and last-minute preparation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="pill">Clear explanations</span>
              <span className="pill">Helpful examples</span>
              <span className="pill">Quick answers</span>
              <span className="pill">Easy to read</span>
            </div>
          </div>

          <div className="glass-card animate-fadeInUp p-7 duration-500 sm:p-8" style={{ animationDelay: "150ms", animationFillMode: "both" }}>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">How it works</p>
            <div className="mt-5 space-y-4">
              <div className="rounded-3xl border border-sky-100 bg-sky-50/90 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">1. Ask</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Type a topic like <span className="font-semibold">Photosynthesis</span> or ask a question like
                  <span className="font-semibold"> What is binary search?</span>
                </p>
              </div>
              <div className="rounded-3xl border border-emerald-100 bg-emerald-50/90 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">2. Explain</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  The app turns your topic into a simple explanation that is easy for students to understand.
                </p>
              </div>
              <div className="rounded-3xl border border-amber-100 bg-amber-50/90 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">3. Learn</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  You instantly see the explanation on screen with a clean layout that is easy to read.
                </p>
              </div>
            </div>
          </div>
        </section>

        <TopicInput suggestions={suggestionTopics} />

        <section className="grid gap-4 md:grid-cols-3">
          {featureCards.map((card, index) => (
            <div key={card.title} className="glass-card animate-fadeInUp p-6 duration-500 transition-all hover:-translate-y-1 hover:bg-white/90 hover:shadow-xl group" style={{ animationDelay: `${300 + index * 100}ms`, animationFillMode: "both" }}>
              <p className="font-display text-xl font-bold text-ink transition-colors group-hover:text-sky-700">{card.title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{card.description}</p>
            </div>
          ))}
        </section>

        <footer className="mt-12 mb-8 border-t border-slate-200/60 pt-10 pb-12 text-center animate-fadeInUp" style={{ animationDelay: "600ms", animationFillMode: "both" }}>
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium text-slate-500 sm:text-base">
              Developed by student of St. Martin`s Engineering College 4th year
            </p>
            <p className="mt-2 text-base font-bold tracking-wider text-slate-900 sm:text-lg">
              Roll number: 22K81A12G2 <span className="hidden sm:inline mx-3 text-slate-300">|</span> 
              <span className="block sm:inline mt-1 sm:mt-0">
                NAME : <a href="https://kaifwebsite666.netlify.app/" target="_blank" rel="noopener noreferrer" className="hover:text-sky-600 transition-colors underline decoration-sky-200 underline-offset-4">MOHAMMED KAIF</a>
              </span>
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <div className="h-1 w-12 rounded-full bg-sky-200" />
              <div className="h-1 w-4 rounded-full bg-emerald-200" />
              <div className="h-1 w-12 rounded-full bg-sky-200" />
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}