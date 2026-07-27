'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Terminal,
  Cpu,
  Layers,
  Code2,
  Mail,
  X,
  Download,
  Globe,
  Menu,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#hero' },
    { label: 'Skills & Bento', href: '#skills' },
    { label: 'Live AI Terminal', href: '#terminal', highlight: true },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#030712]/80 backdrop-blur-xl border-b border-white/10 py-3 shadow-lg shadow-cyan-950/20'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Status Badge */}
          <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-purple-600 to-emerald-500 p-0.5 shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#030712] rounded-[10px] flex items-center justify-center font-mono font-bold text-cyan-400 text-lg">
                HK
              </div>
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-white flex items-center gap-2">
                {PORTFOLIO_DATA.developer.name}
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </span>
              <span className="text-xs text-slate-400 hidden sm:block">
                5+ YOE • Indian & Global Remote
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full bg-slate-900/60 border border-white/10 px-4 py-1.5 backdrop-blur-lg">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  link.highlight
                    ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions & Timezones Badge */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/10 text-xs text-slate-300">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>US • EU • APAC • IST Friendly</span>
            </div>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all text-sm font-medium shadow-[0_0_15px_rgba(6,182,212,0.15)] cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Resume / CV</span>
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#030712]/95 border-b border-white/10 px-4 py-4"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Interactive Resume Modal Preview */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setIsResumeOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#0b1329] border border-white/15 p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {PORTFOLIO_DATA.developer.name} — Resume / CV
                  </h3>
                  <p className="text-sm text-cyan-400">
                    5+ Years Experience • Senior Software Engineer | AI-Augmented Full Stack
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="#contact"
                    onClick={() => setIsResumeOpen(false)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white text-sm font-medium shadow-lg shadow-cyan-500/20"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Contact Me</span>
                  </a>
                  <button
                    onClick={() => setIsResumeOpen(false)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Resume Body */}
              <div className="space-y-6 text-slate-300 text-sm md:text-base">
                <div>
                  <h4 className="text-xs uppercase font-semibold text-cyan-400 tracking-wider mb-2">
                    Professional Summary
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    {PORTFOLIO_DATA.developer.bio}
                  </p>
                </div>

                {/* Key Skills */}
                <div>
                  <h4 className="text-xs uppercase font-semibold text-cyan-400 tracking-wider mb-2">
                    Technical Skills (5 YOE)
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Next.js (SSR/SSG/CSR)',
                      'React.js & Micro Frontends',
                      'TypeScript (ES6+)',
                      'Node.js & NestJS',
                      'Redux & State Management',
                      'Tailwind CSS & SCSS',
                      'TanStack Query & Router',
                      'Storybook & Design Systems',
                      'REST & GraphQL APIs',
                      'PostgreSQL & Prisma ORM',
                      'Redis & Socket.io',
                      'Multi-Tenant SaaS & RBAC',
                      'Interactive UI Modules',
                      'Gamification & Story UI',
                      'AWS (EC2/S3/SES/IAM)',
                      'GitHub Actions & CI/CD',
                      'Docker & PM2',
                      'Claude & OpenAI Codex',
                      'AI-Assisted Software Dev',
                      'Agentic Engineering Workflows',
                      'Jest & Cypress (95% Coverage)',
                      'Lighthouse 95+ Score',
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-cyan-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience Summary */}
                <div>
                  <h4 className="text-xs uppercase font-semibold text-cyan-400 tracking-wider mb-2">
                    Experience Highlights
                  </h4>
                  <div className="space-y-4">
                    {PORTFOLIO_DATA.timeline.map((item) => (
                      <div
                        key={item.year}
                        className="p-4 rounded-2xl bg-slate-900/60 border border-white/5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h5 className="font-bold text-white text-base">
                            {item.role} —{' '}
                            <span className="text-cyan-400">
                              {item.companyType}
                            </span>
                          </h5>
                          <span className="text-xs font-mono text-slate-400">
                            {item.year}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          {item.location}
                        </p>
                        <ul className="mt-2 space-y-1 list-disc list-inside text-xs text-slate-300">
                          {item.keyAchievements.map((ach, idx) => (
                            <li key={idx}>{ach}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education & Certifications */}
                <div>
                  <h4 className="text-xs uppercase font-semibold text-cyan-400 tracking-wider mb-2">
                    Global & Remote Ready
                  </h4>
                  <p className="text-xs text-slate-400">
                    Experienced collaborating asynchronously with engineering leaders across Silicon Valley, New York, London, Berlin, and Indian tech hubs.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
