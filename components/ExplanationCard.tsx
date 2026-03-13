import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type ExplanationCardProps = {
  topic?: string;
  explanation?: string;
  error?: string;
  isLoading?: boolean;
};

const placeholderExamples = ["Photosynthesis", "The water cycle", "How binary search works"];

export default function ExplanationCard({
  topic = "",
  explanation = "",
  error = "",
  isLoading = false
}: ExplanationCardProps) {
  return (
    <section className="glass-card min-h-[320px] p-6 sm:p-10 lg:p-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Explanation Output</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink lg:text-4xl">Your explanation appears here</h2>
        </div>
        {topic ? <span className="pill py-2 px-5">Topic: {topic}</span> : null}
      </div>

      {isLoading ? (
        <div className="mt-8 rounded-[28px] border border-sky-100 bg-sky-50/80 p-6">
          <p className="text-base font-semibold text-sky-800">Generating explanation...</p>
          <div className="mt-5 space-y-3">
            <div className="h-4 w-full animate-pulse rounded-full bg-sky-100" />
            <div className="h-4 w-11/12 animate-pulse rounded-full bg-sky-100" />
            <div className="h-4 w-10/12 animate-pulse rounded-full bg-sky-100" />
            <div className="h-4 w-8/12 animate-pulse rounded-full bg-sky-100" />
          </div>
        </div>
      ) : null}

      {!isLoading && error ? (
        <div className="mt-8 rounded-[28px] border border-rose-200 bg-rose-50/90 p-6 text-rose-700">
          <p className="text-base font-semibold">Something needs attention</p>
          <p className="mt-2 text-sm leading-7">{error}</p>
        </div>
      ) : null}

      {!isLoading && !error && explanation ? (
        <div className="mt-8 animate-fadeInUp rounded-[28px] border border-emerald-100 bg-white/85 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Student-friendly answer</p>
          <div className="prose prose-slate mt-4 max-w-none text-base leading-8 prose-p:my-2 prose-headings:mb-2 prose-headings:mt-4 prose-a:text-sky-600 prose-li:my-0">
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                code({ inline, className, children, ...props }: any) {
                  return (
                    <code
                      className={`${className} ${
                        inline 
                          ? "bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded" 
                          : "block bg-slate-900 text-slate-100 p-4 rounded-2xl my-4 overflow-x-auto shadow-inner"
                      }`}
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                pre({ children }: any) {
                  return <pre className="bg-transparent p-0 m-0">{children}</pre>;
                }
              }}
            >
              {explanation}
            </ReactMarkdown>
          </div>
        </div>
      ) : null}

      {!isLoading && !error && !explanation ? (
        <div className="mt-8 grid gap-5 rounded-[28px] border border-slate-200 bg-slate-50/70 p-6 md:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="font-display text-2xl font-bold text-ink">Ready when the student is ready</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Enter a topic above and the explanation will appear here in a clear, readable format.
            </p>
          </div>

          <div className="rounded-[24px] border border-dashed border-slate-300 bg-white/75 p-5">
            <p className="text-sm font-semibold text-slate-700">Example topics</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {placeholderExamples.map((example) => (
                <span key={example} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                  {example}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
