'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Layout,
  Server,
  Cloud,
  Database,
  Cpu,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Marquee } from '@/components/ui/Marquee';

export function BentoSkills() {
  const iconMap: Record<string, React.ReactNode> = {
    Layout: <Layout className="w-6 h-6 text-cyan-400" />,
    Server: <Server className="w-6 h-6 text-purple-400" />,
    Cloud: <Cloud className="w-6 h-6 text-emerald-400" />,
    Database: <Database className="w-6 h-6 text-cyan-400" />,
    Cpu: <Cpu className="w-6 h-6 text-purple-400" />,
  };

  const allSkillsList = [
    'Next.js (SSR/SSG)',
    'React.js & Micro Frontends',
    'TypeScript (ES6+)',
    'NestJS',
    'Node.js',
    'TanStack Query & Router',
    'Redux',
    'Tailwind CSS',
    'Storybook',
    'REST & GraphQL APIs',
    'PostgreSQL & Prisma ORM',
    'Redis & Socket.io',
    'AWS (EC2/S3/SES/IAM)',
    'GitHub Actions & CI/CD',
    'Docker & PM2',
    'Claude & OpenAI Codex',
    'Agentic AI Workflows',
    'Multi-Tenant SaaS & RBAC',
    'Interactive UI & Gamification',
    'Story-Driven UI Modules',
    'Jest & Cypress',
    '95+ Lighthouse Score',
  ];

  return (
    <section id="skills" className="relative py-24 bg-[#030712] overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Mastery — 5 Years Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Bento Grid Skills Architecture
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Structured for high-concurrency cloud systems, type-safe full-stack web
            applications, and AI-led automation across global production environments.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {PORTFOLIO_DATA.skillsCategories.map((category, idx) => {
            const isWide = idx === 0 || idx === 2; // Make 1st and 3rd category span more nicely on large screens
            return (
              <SpotlightCard
                key={category.title}
                className={`flex flex-col justify-between ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
                spotlightColor={
                  idx % 2 === 0
                    ? 'rgba(6, 182, 212, 0.15)'
                    : 'rgba(139, 92, 246, 0.15)'
                }
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-white/10 flex items-center justify-center shadow-lg">
                      {iconMap[category.iconName] || (
                        <Cpu className="w-6 h-6 text-cyan-400" />
                      )}
                    </div>
                    <span className="text-xs font-mono text-slate-500 bg-slate-950 px-3 py-1 rounded-full border border-white/5">
                      5 YOE Domain
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Skill Chips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                        skill.highlight
                          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                          : 'bg-white/5 border-white/5 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            skill.highlight
                              ? 'text-cyan-400'
                              : 'text-emerald-400'
                          }`}
                        />
                        <span className="text-xs sm:text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Infinite Marquee of All Tech Stack Badges */}
        <div className="mt-12 py-6 border-y border-white/10 bg-slate-950/50 backdrop-blur-md">
          <p className="text-center text-xs font-mono text-slate-500 uppercase tracking-widest mb-6">
            Production Skills & Tooling (Infinite Scroll)
          </p>
          <Marquee speed="normal" pauseOnHover={true}>
            {allSkillsList.map((skill, i) => (
              <div
                key={i}
                className="px-5 py-2.5 rounded-2xl bg-slate-900/80 border border-white/10 text-xs sm:text-sm font-mono text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors shadow-sm"
              >
                {skill}
              </div>
            ))}
          </Marquee>
          <div className="mt-4">
            <Marquee speed="normal" pauseOnHover={true} reverse={true}>
              {allSkillsList.slice().reverse().map((skill, i) => (
                <div
                  key={i}
                  className="px-5 py-2.5 rounded-2xl bg-slate-900/80 border border-white/10 text-xs sm:text-sm font-mono text-slate-300 hover:text-purple-400 hover:border-purple-500/40 transition-colors shadow-sm"
                >
                  {skill}
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
