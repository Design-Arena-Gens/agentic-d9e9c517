"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { pages } from "@/data/pages";

const totalPages = pages.length;

export default function Home() {
  const [pageIndex, setPageIndex] = useState(0);
  const page = pages[pageIndex];
  const progress = useMemo(
    () => Math.round(((pageIndex + 1) / totalPages) * 100),
    [pageIndex]
  );

  const goTo = (index: number) => {
    setPageIndex(Math.min(Math.max(index, 0), totalPages - 1));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#1f2937,_#0b1120)]" />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-24 pt-12 sm:px-8">
        <header className="mb-8 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300/80">
              Inspired by Dr. Sweta Adatia on Raj Shamani Clips
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              The Morning Routine That Can Change Your Life — 15 Page Ebook
            </h1>
            <p className="max-w-2xl text-sm text-slate-200/85 sm:text-base">
              A MOVERS-based dawn protocol that translates Dr. Adatia&apos;s
              neuroscience insights into daily action steps you can begin
              tomorrow morning.
            </p>
          </div>
          <div className="flex h-full w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/40 p-4 sm:w-auto sm:flex-col">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-slate-400">
              Progress
            </span>
            <span className="text-4xl font-semibold text-amber-300">
              {progress}
              <span className="text-lg text-slate-400">%</span>
            </span>
            <span className="text-xs text-slate-400">
              Page {pageIndex + 1} of {totalPages}
            </span>
          </div>
        </header>

        <div className="grid flex-1 gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="hidden h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur lg:flex">
            <p className="px-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Table of Contents
            </p>
            <nav className="mt-4 flex-1 space-y-1 overflow-y-auto pr-1 text-sm">
              {pages.map((entry, index) => {
                const isActive = index === pageIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => goTo(index)}
                    className={`flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition ${
                      isActive
                        ? "bg-amber-300 text-slate-900 shadow-lg shadow-amber-500/30"
                        : "bg-transparent text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wide text-slate-400">
                        {entry.subtitle}
                      </span>
                      <span className="block font-semibold leading-tight">
                        {entry.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>
            <div className="mt-3 rounded-2xl bg-black/40 p-4 text-xs text-slate-400">
              Video reference:{" "}
              <Link
                href="https://youtu.be/0GjbIOS9Q90"
                target="_blank"
                className="font-semibold text-amber-300 hover:underline"
              >
                The Morning Routine That Can Change Your Life
              </Link>
            </div>
          </aside>

          <article className="flex flex-col rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-lg sm:p-10">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-300/80">
              Page {page.id}
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              {page.title}
            </h2>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.25em] text-slate-300">
              {page.subtitle}
            </p>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-8">
              {page.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-amber-400/40 bg-amber-300/10 p-6 text-slate-100 shadow-inner shadow-amber-500/20">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
                Key Takeaway
              </p>
              <p className="mt-3 text-base font-medium leading-relaxed sm:text-lg">
                {page.takeaway}
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <span>Navigate pages:</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(pageIndex - 1)}
                    disabled={pageIndex === 0}
                    className="rounded-xl border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:border-amber-300 hover:text-amber-300 disabled:cursor-not-allowed disabled:border-white/10 disabled:text-slate-500"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(pageIndex + 1)}
                    disabled={pageIndex === totalPages - 1}
                    className="rounded-xl border border-white/20 bg-amber-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-900 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
                  >
                    Next
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-48 rounded-full bg-black/30">
                  <div
                    className="h-full rounded-full bg-amber-300 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
                  {progress}%
                </span>
              </div>
            </div>
          </article>
        </div>

        <footer className="mt-8 rounded-3xl border border-white/10 bg-black/40 p-6 text-xs leading-relaxed text-slate-400">
          Content compiled from the YouTube episode{" "}
          <Link
            href="https://youtu.be/0GjbIOS9Q90"
            target="_blank"
            className="text-amber-300 hover:underline"
          >
            &ldquo;The Morning Routine That Can Change Your Life&rdquo;
          </Link>{" "}
          featuring neurologist Dr. Sweta Adatia and host Raj Shamani. This
          ebook reframes their conversation into a practical, web-deliverable
          guide ready for deployment on Vercel.
        </footer>
      </div>
    </div>
  );
}
