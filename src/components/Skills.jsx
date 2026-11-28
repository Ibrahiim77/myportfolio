import React from 'react';
import { Award, Code2, Layers, Server, Wrench, GraduationCap } from 'lucide-react';
import Section from './Section';
import { skillGroups, tailwindNote, education, certificates } from '../data/portfolioData';

const groupIcons = [Code2, Server, Layers, Wrench];

function TailwindLogo({ className }) {
  return (
    <svg viewBox="0 0 54 33" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
      />
    </svg>
  );
}

const card = 'rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50';

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I work with"
      description="The stack I reach for day to day, plus the computer-science foundations behind it."
      className="border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => {
          const Icon = groupIcons[i] ?? Code2;
          return (
            <div key={group.title} className={card}>
              <div className="flex items-center gap-2.5">
                <Icon size={18} className="text-accent" />
                <h3 className="font-semibold">{group.title}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-[15px] text-zinc-600 dark:text-zinc-400">
                {group.items.map((item) => (
                  <li key={item} className={item === 'Tailwind CSS' ? 'font-medium text-zinc-900 dark:text-zinc-100' : ''}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Tailwind CSS spotlight */}
      <div className="mt-5 overflow-hidden rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-6 sm:p-8 dark:border-sky-900/60 dark:from-sky-950/40 dark:to-zinc-900/50">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-white shadow-sm ring-1 ring-sky-100 dark:bg-zinc-900 dark:ring-sky-900">
                <TailwindLogo className="h-4 w-auto text-sky-500" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{tailwindNote.title}</h3>
            </div>
            <p className="mt-4 max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-400">{tailwindNote.body}</p>
          </div>
          <ul className="grid grid-cols-2 gap-2 lg:w-80">
            {tailwindNote.points.map((p) => (
              <li
                key={p}
                className="rounded-lg border border-sky-100 bg-white/80 px-3 py-2 text-sm font-medium text-zinc-700 dark:border-sky-900/60 dark:bg-zinc-900/60 dark:text-zinc-300"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className={card}>
          <div className="flex items-center gap-2.5">
            <GraduationCap size={18} className="text-accent" />
            <h3 className="font-semibold">Education</h3>
          </div>
          <p className="mt-4 font-medium">{education.degree}</p>
          <p className="text-[15px] text-zinc-600 dark:text-zinc-400">{education.school}</p>
          <p className="mt-1 font-mono text-xs text-zinc-500">{education.period}</p>
        </div>
        <div className={card}>
          <div className="flex items-center gap-2.5">
            <Award size={18} className="text-accent" />
            <h3 className="font-semibold">Certifications</h3>
          </div>
          <ul className="mt-4 space-y-2 text-[15px]">
            {certificates.map((c) => (
              <li key={c} className="flex items-center justify-between gap-4">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
