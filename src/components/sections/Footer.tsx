'use client';

import React from 'react';
import { Mail, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#02050c] border-t border-white/10 py-12 text-sm text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Branding & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500 p-0.5">
            <div className="w-full h-full bg-[#030712] rounded-[6px] flex items-center justify-center font-mono font-bold text-cyan-400 text-xs">
              HK
            </div>
          </div>
          <div>
            <p className="font-bold text-white">
              {PORTFOLIO_DATA.developer.name} — Senior Software Engineer (5+ YOE)
            </p>
            <p className="text-xs text-slate-500">
              Senior Software Engineer | AI-Augmented Full Stack • Next.js • NestJS • AWS
            </p>
          </div>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={PORTFOLIO_DATA.developer.socials.github}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.developer.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.developer.socials.email}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: Copyright */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Globe className="w-3.5 h-3.5 text-emerald-400" />
          <span>
            © {currentYear} {PORTFOLIO_DATA.developer.name}. Crafted with Next.js
            15, Inspira UI & Lenis.
          </span>
        </div>
      </div>
    </footer>
  );
}
