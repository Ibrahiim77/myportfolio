import React from 'react';
import { ArrowRight, Download, GraduationCap, Mail, MapPin, Briefcase } from 'lucide-react';
import { personalInfo, education } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* subtle grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)]"
      />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to junior & internship roles
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {personalInfo.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {personalInfo.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90 dark:text-zinc-950"
            >
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download="Muhammad_Ibrahim_Shaikh_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            >
              <Download size={16} />
              Download résumé
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {personalInfo.stats.map((s) => (
              <div key={s.label} className="px-4 py-4 first:pl-0">
                <dt className="text-xs text-zinc-500">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Profile card */}
        <aside className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.12)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 text-xl font-semibold text-white dark:from-zinc-200 dark:to-white dark:text-zinc-900">
              MI
            </div>
            <div>
              <p className="font-semibold">{personalInfo.name}</p>
              <p className="text-sm text-zinc-500">{personalInfo.role}</p>
            </div>
          </div>

          <ul className="mt-6 space-y-3.5 border-t border-zinc-100 pt-6 text-sm dark:border-zinc-800">
            <li className="flex items-start gap-3">
              <Briefcase size={16} className="mt-0.5 shrink-0 text-zinc-400" />
              <span>
                Intern at <span className="font-medium">Alliancez (Pvt) Ltd</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <GraduationCap size={16} className="mt-0.5 shrink-0 text-zinc-400" />
              <span>
                {education.degree}, {education.school.split(',')[0]}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-zinc-400" />
              <span>{personalInfo.location}</span>
            </li>
          </ul>

          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-zinc-100 pt-6 dark:border-zinc-800">
            {[
              { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail },
              { label: 'GitHub', href: personalInfo.github, Icon: GithubIcon },
              { label: 'LinkedIn', href: personalInfo.linkedin, Icon: LinkedinIcon }
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex flex-col items-center gap-1.5 rounded-lg border border-zinc-200 py-3 text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <Icon size={17} />
                {label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
