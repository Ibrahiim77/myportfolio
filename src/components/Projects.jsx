import React from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  CloudSun,
  MessagesSquare,
  Network,
  ShoppingBag,
  Stethoscope,
  Wallet
} from 'lucide-react';
import Section, { Tag } from './Section';
import { projectsData } from '../data/portfolioData';

const icons = {
  connecthub: MessagesSquare,
  netmanager: Network,
  medicare: Stethoscope,
  'alkhidmat-reservation': CalendarCheck,
  'crypto-wallet-ui': Wallet,
  'weather-forecast-app': CloudSun,
  'clothing-ecommerce': ShoppingBag
};

function ProjectCard({ project, className = '' }) {
  const Icon = icons[project.id] ?? Network;
  const primary = project.links[0];

  return (
    <article
      className={`group relative flex flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_8px_30px_-12px_rgb(0_0_0/0.15)] dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700 ${
        project.featured ? 'md:p-7' : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-accent-soft text-accent">
          <Icon size={20} />
        </div>
        {project.featured && (
          <span className="rounded-full border border-zinc-200 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
            Featured
          </span>
        )}
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight">{project.title}</h3>
      <p className="text-sm text-zinc-500">{project.kind}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{project.summary}</p>

      {project.featured && (
        <ul className="mt-4 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
          {project.details.map((d) => (
            <li key={d} className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {d}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 text-sm font-medium hover:underline ${
                  l === primary ? 'text-accent' : 'text-zinc-700 dark:text-zinc-300'
                }`}
              >
                {l.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projectsData.filter((p) => p.featured);
  const rest = projectsData.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="Full-stack platforms, mobile apps and interface design — a mix of academic, internship and personal projects."
      className="border-t border-zinc-200 bg-zinc-50/60 dark:border-zinc-800 dark:bg-zinc-900/20"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
      {/* 3 cards on the first row, 2 wider cards on the second, so the grid never has a hole */}
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {rest.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            className={`${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${
              rest.length % 2 === 1 && i === rest.length - 1 ? 'md:max-lg:col-span-2' : ''
            }`}
          />
        ))}
      </div>
    </Section>
  );
}
