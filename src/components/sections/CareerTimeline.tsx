'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Briefcase,
  CheckCircle2,
  Award,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export function CareerTimeline() {
  return (
    <section
      id="timeline"
      className="relative py-24 bg-[#030712] border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>5 Years of Progressive Technical Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Professional Experience Timeline
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            5+ years of full software lifecycle ownership across Bix Bytes
            Solutions AG and Nablasol Digital Services, building enterprise
            React & Next.js micro-frontends and AWS cloud infrastructure.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-cyan-500/20 ml-4 sm:ml-32 space-y-12">
          {PORTFOLIO_DATA.timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Node Bullet */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#030712] border-2 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.8)]" />

              {/* Year badge for Desktop */}
              <div className="hidden sm:block absolute -left-32 top-1 w-24 text-right">
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
                  {item.year}
                </span>
              </div>

              {/* Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 backdrop-blur-xl hover:border-cyan-500/30 transition-all">
                {/* Year for Mobile */}
                <div className="sm:hidden text-xs font-mono font-bold text-cyan-400 mb-2">
                  {item.year}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {item.role}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-medium">
                    <Briefcase className="w-3.5 h-3.5" />
                    {item.companyType}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{item.location}</span>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Key Achievements */}
                <div className="space-y-2 mb-6">
                  <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                    Key Technical Impact:
                  </h4>
                  {item.keyAchievements.map((ach, aIdx) => (
                    <div
                      key={aIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 border border-white/10 text-xs font-mono text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
