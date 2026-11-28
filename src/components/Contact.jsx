import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section id="contact" className="border-t border-zinc-200 py-20 sm:py-28 dark:border-zinc-800">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl bg-zinc-900 px-6 py-14 text-center sm:px-12 sm:py-20 dark:bg-zinc-900 dark:ring-1 dark:ring-zinc-800">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgb(37_99_235/0.35),transparent)]"
          />
          <div className="relative">
            <p className="text-sm font-medium text-blue-300">Contact</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              Let’s build something together
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              I’m open to internships and junior full-stack roles. Email is the quickest way to reach me.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
              >
                <Mail size={16} />
                {personalInfo.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy email'}
              </button>
            </div>

            <div className="mt-8 flex justify-center gap-6 text-sm">
              {[
                { label: 'LinkedIn', href: personalInfo.linkedin, Icon: LinkedinIcon },
                { label: 'GitHub', href: personalInfo.github, Icon: GithubIcon }
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-400 transition-colors hover:text-white"
                >
                  <Icon size={16} />
                  {label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
