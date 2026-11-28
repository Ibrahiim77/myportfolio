import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Section, { Tag } from './Section';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I’ve worked"
      description="Two internships building production software with real teams — from internal tools to client-facing interfaces."
      className="border-t border-zinc-200 dark:border-zinc-800"
    >
      <ol className="relative space-y-6 sm:before:absolute sm:before:top-2 sm:before:bottom-2 sm:before:left-7 sm:before:w-px sm:before:bg-zinc-200 dark:sm:before:bg-zinc-800">
        {experienceData.map((job) => (
          <li key={job.company} className="relative flex gap-6">
            <div className="relative z-10 hidden h-14 w-14 shrink-0 place-items-center rounded-xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-700 sm:grid dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              {job.initials}
            </div>

            <article className="flex-1 rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {job.company} · {job.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {job.current && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-600/20 ring-inset dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-400/20">
                      Current
                    </span>
                  )}
                  <span className="font-mono text-xs text-zinc-500">{job.period}</span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
                {job.link && (
                  <a
                    href={job.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                  >
                    View {job.link.label.toLowerCase()}
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
