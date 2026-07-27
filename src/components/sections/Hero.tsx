'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  ArrowRight,
  ShieldCheck,
  Globe2,
  Sparkles,
  Award,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { WordRotate } from '@/components/ui/WordRotate';
import { ShinyButton } from '@/components/ui/ShinyButton';
import { BackgroundBeams } from '@/components/ui/BackgroundBeams';

export function Hero() {
  const rotateTitles = [
    'Senior Software Engineer & SaaS Specialist',
    'AI-Augmented Full Stack Engineer',
    '5+ Years of Scalable Web & Cloud Engineering',
    'Next.js, NestJS, TypeScript & AWS Architect',
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-cyber-grid"
    >
      {/* Ambient Animated Inspira Background */}
      <BackgroundBeams />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-white/10 shadow-[0_0_20px_rgba(16,185,129,0.15)] mb-8 backdrop-blur-xl"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-200">
              Available for Indian & International Opportunities (Global Remote)
            </span>
          </motion.div>

          {/* Main Title & Dynamic Word Rotate */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6"
          >
            Architecting the Future of{' '}
            <span className="block mt-2">
              <WordRotate words={rotateTitles} duration={3500} />
            </span>
          </motion.h1>

          {/* Tagline / Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            5+ years of full software lifecycle ownership across React, Next.js,
            TypeScript, NestJS, and AWS cloud infrastructure. Proven success
            building scalable enterprise SaaS platforms and leveraging Claude,
            Codex, and agentic engineering workflows for both rapid-growth
            Indian startups and global enterprises.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a href="#terminal">
              <ShinyButton
                variant="primary"
                icon={<Terminal className="w-4 h-4" />}
                className="w-full sm:w-auto text-base"
              >
                Test My Skills Live (AI Terminal)
              </ShinyButton>
            </a>

            <a href="#timeline">
              <ShinyButton
                variant="secondary"
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto text-base"
              >
                View 5 YOE Career Timeline
              </ShinyButton>
            </a>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-white/10"
          >
            {PORTFOLIO_DATA.developer.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl bg-slate-900/50 border border-white/10 backdrop-blur-md transition-all hover:border-cyan-500/30 hover:bg-slate-900/70"
              >
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Key Differentiators / Enterprise Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>ACID / Prisma ORM & PostgreSQL</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-emerald-400" />
              <span>Remote Collaboration (US / EU / APAC)</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>AI-Led Development & Automation</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>5 Years Enterprise Production Uptime</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
