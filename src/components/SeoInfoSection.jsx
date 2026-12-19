import React from 'react';
import { BookOpen, Cpu, Code2, HelpCircle } from 'lucide-react';

export default function SeoInfoSection() {
  return (
    <section
      aria-labelledby="recursion-guide-heading"
      className="mt-2 rounded-2xl border border-slate-800/80 bg-slate-900/45 px-5 py-6 sm:px-7 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-800/70 pb-4">
        <div>
          <h2
            id="recursion-guide-heading"
            className="text-base sm:text-lg font-bold text-slate-100 tracking-tight"
          >
            Interactive Recursion Tree &amp; Call Stack Visualizer
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-3xl">
            Understand how recursive functions execute under the hood—watch stack frames push and pop in
            LIFO order while tracking every node in the recursion tree across Java, C, C++, JavaScript, and Python.
          </p>
        </div>
        <span className="text-[11px] font-mono text-slate-500 shrink-0">
          Java · C · C++ · JS · Python
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-[13px] text-slate-300 leading-relaxed">
        <article className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-indigo-300 font-semibold">
            <Cpu className="w-4 h-4 shrink-0" />
            <h3>Synchronized LIFO Call Stack</h3>
          </div>
          <p className="text-slate-400">
            Every recursive invocation pushes a new stack frame onto the LIFO call stack and marks its parent
            waiting until base cases return and frames unwind in reverse order.
          </p>
        </article>

        <article className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-sky-300 font-semibold">
            <BookOpen className="w-4 h-4 shrink-0" />
            <h3>Pre-order, In-order &amp; Post-order</h3>
          </div>
          <p className="text-slate-400">
            Compare how moving a print statement before, between, or after recursive calls changes console output
            and traversal order on the exact same binary recursion tree.
          </p>
        </article>

        <article className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-emerald-300 font-semibold">
            <Code2 className="w-4 h-4 shrink-0" />
            <h3>Run Your Own Recursive Code</h3>
          </div>
          <p className="text-slate-400">
            Use the built-in Custom Recursion Editor to trace Fibonacci, Factorial, multi-argument functions,
            or 3-way recursion in Java, C, C++, JavaScript, or Python with instant forward/back scrubbing.
          </p>
        </article>
      </div>

      <div className="pt-2 border-t border-slate-800/70">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200 mb-3">
          <HelpCircle className="w-4 h-4 text-indigo-400" />
          <h3>Frequently Asked Questions</h3>
        </div>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <dt className="font-semibold text-slate-200">
              How do I step backward or scrub to a specific recursive call?
            </dt>
            <dd className="mt-1 text-slate-400">
              All execution states are pre-computed deterministically, so the Back button, Left Arrow key, and
              timeline scrubber jump instantaneously to any step without re-running code.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-200">
              What do the recursion tree node colors mean?
            </dt>
            <dd className="mt-1 text-slate-400">
              Indigo shows the active frame, amber marks parent calls waiting for children, rose highlights
              base cases, emerald indicates completed subtrees, and slate shows unvisited calls.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
