"use client";

import { useState } from "react";
import ExplanationCard from "@/components/ExplanationCard";

type TopicInputProps = {
  suggestions: string[];
};

type ExplainResponse = {
  topic: string;
  explanation: string;
};

export default function TopicInput({ suggestions }: TopicInputProps) {
  const [topic, setTopic] = useState("");
  const [currentTopic, setCurrentTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const explainTopic = async (nextTopic?: string) => {
    const topicToExplain = (nextTopic ?? topic).trim();

    if (!topicToExplain) {
      setError("Please enter a topic to continue.");
      setExplanation("");
      setCurrentTopic("");
      return;
    }

    setIsLoading(true);
    setError("");
    setCurrentTopic(topicToExplain);
    setExplanation("");

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ topic: topicToExplain })
      });

      const data = (await response.json()) as Partial<ExplainResponse> & { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong while generating the explanation.");
      }

      if (!data.explanation) {
        throw new Error("The AI response was empty. Please try again.");
      }

      setExplanation(data.explanation);
      setTopic(topicToExplain);
    } catch (requestError) {
      setExplanation("");
      setError(requestError instanceof Error ? requestError.message : "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      {/* Quick Examples - First on mobile, second on desktop */}
      <div className="glass-card animate-fadeInUp p-6 duration-500 sm:p-10 lg:p-12 lg:order-2" style={{ animationDelay: "200ms", animationFillMode: "both" }}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quick Examples</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-ink lg:text-4xl">Tap a topic to test the app</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setTopic(suggestion);
                void explainTopic(suggestion);
              }}
              className="rounded-full border border-slate-200 bg-white/85 px-5 py-2.5 text-sm font-medium text-slate-700 transition-all hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 hover:shadow-md hover:scale-105 active:scale-95"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-[24px] border border-slate-200 bg-slate-50/80 p-5">
          <p className="text-sm font-semibold text-slate-700">Why this is useful</p>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            Students do not need to open many websites. They can type one topic and get a direct explanation in seconds.
          </p>
        </div>
      </div>

      {/* Topic Input - Second on mobile, first on desktop */}
      <div className="glass-card animate-fadeInUp p-6 duration-500 sm:p-10 lg:p-12 lg:order-1" style={{ animationDelay: "100ms", animationFillMode: "both" }}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Topic Input</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-ink lg:text-4xl">Ask for a simple explanation</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 lg:text-base">
          Enter a topic or question below. The app will generate a student-friendly explanation in clear and simple words.
        </p>

        <form
          className="mt-8"
          onSubmit={(event) => {
            event.preventDefault();
            void explainTopic();
          }}
        >
          <label htmlFor="topic" className="mb-3 block text-sm font-semibold text-slate-700">
            Study topic or question
          </label>
          <textarea
            id="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="Try: Photosynthesis, Newton's Laws, Binary Search, or What caused World War II?"
            className="min-h-32 w-full rounded-[24px] border border-slate-200 bg-white/90 px-6 py-5 text-base text-slate-800 outline-none transition-all focus:border-sky-400 focus:ring-4 focus:ring-sky-100 hover:border-slate-300 shadow-sm"
          />
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500 italic">Tip: short topics work best, but full questions are also supported.</p>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-slate-800 hover:scale-[1.02] hover:shadow-xl active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Generating...
                </span>
              ) : "Explain Topic"}
            </button>
          </div>
        </form>
      </div>

      <div className="lg:col-span-2 lg:order-3">
        <ExplanationCard topic={currentTopic} explanation={explanation} error={error} isLoading={isLoading} />
      </div>
    </section>
  );
}
