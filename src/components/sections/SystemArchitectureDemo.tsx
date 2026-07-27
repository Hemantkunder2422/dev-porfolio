'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Server,
  Database,
  Cpu,
  Cloud,
  ShieldCheck,
  Zap,
  Layers,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ArchNode {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  category: string;
  tech: string[];
  rationale: string;
  benchmark: string;
}

export function SystemArchitectureDemo() {
  const nodes: ArchNode[] = [
    {
      id: 'frontend',
      name: 'Next.js 15 App Router',
      subtitle: 'Edge SSR & Dynamic Glassmorphism UI',
      icon: <Layout className="w-6 h-6 text-cyan-400" />,
      category: 'Frontend Tier',
      tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      rationale:
        'App Router with Server Components and Edge caching ensures instant First Contentful Paint (FCP) and optimal SEO for both international and Indian networks.',
      benchmark: 'LCP < 0.8s across global CDNs • 100/100 Lighthouse Performance',
    },
    {
      id: 'gateway',
      name: 'NestJS REST & GraphQL Gateway',
      subtitle: 'Rate-Limited & Bearer Token Auth Layer',
      icon: <Server className="w-6 h-6 text-purple-400" />,
      category: 'API Gateway',
      tech: ['NestJS', 'Node.js', 'TypeScript', 'JWT/OAuth2', 'Swagger OpenAPI'],
      rationale:
        'NestJS provides enterprise-grade dependency injection, custom guards, and strict DTO validation to handle high concurrency with zero unhandled exceptions.',
      benchmark: '10,000+ Requests/Sec (TPS) • < 15ms overhead per request',
    },
    {
      id: 'cache',
      name: 'Redis Pub/Sub & Sharded Cache',
      subtitle: 'Event Broker & Sub-Millisecond Store',
      icon: <Zap className="w-6 h-6 text-yellow-400" />,
      category: 'Caching & Events',
      tech: ['Redis 7', 'BullMQ', 'Pub/Sub', 'Distributed Locking'],
      rationale:
        'Decouples heavy asynchronous tasks (e.g. LLM calls, email alerts) and caches database queries, reducing PostgreSQL connection pressure by 75%.',
      benchmark: '< 1.2ms cache hit latency • 99.999% availability',
    },
    {
      id: 'database',
      name: 'PostgreSQL & Prisma ORM',
      subtitle: 'ACID Transactional Data Layer + pgvector',
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      category: 'Database Tier',
      tech: ['PostgreSQL 16', 'Prisma ORM', 'pgvector', 'ACID Transactions'],
      rationale:
        'Prisma guarantees type-safe database queries from NestJS down to PostgreSQL schemas. pgvector enables native vector embeddings for RAG AI search.',
      benchmark: 'Zero dirty reads • Serializable transaction isolation',
    },
    {
      id: 'ai-engine',
      name: 'Claude, Codex & AI Agent Cluster',
      subtitle: 'Agentic Engineering & LLM API Workflows',
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      category: 'AI / LLM Tier',
      tech: ['Claude', 'OpenAI Codex', 'OpenAI APIs', 'Prompt Engineering', 'Agentic Workflows'],
      rationale:
        'AI-assisted software development using Claude and Codex agentic engineering workflows, integrating LLM APIs and designing scalable cloud-native systems.',
      benchmark: '2x-3x developer velocity acceleration • Sub-3s LLM API reasoning loops',
    },
    {
      id: 'cloud',
      name: 'AWS EKS Kubernetes Cluster',
      subtitle: 'Zero-Downtime Container Orchestration',
      icon: <Cloud className="w-6 h-6 text-cyan-400" />,
      category: 'Cloud Infrastructure',
      tech: ['AWS EKS', 'Docker', 'Kubernetes (K8s)', 'Terraform', 'CI/CD'],
      rationale:
        'Horizontal Pod Autoscaling (HPA) automatically provisions container replicas during traffic bursts from US, European, or Indian time zones.',
      benchmark: '99.98% Multi-Region Uptime • Auto-scaling in < 45 seconds',
    },
  ];

  const [selectedNode, setSelectedNode] = useState<ArchNode>(nodes[0]);

  return (
    <section
      id="architecture"
      className="relative py-24 bg-[#030712] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Enterprise System Blueprint</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Interactive System Architecture
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            How I architect scalable, fault-tolerant web platforms and AI-led
            applications for international enterprises and high-growth Indian startups.
            Click any component below to inspect senior engineering decisions.
          </p>
        </div>

        {/* Interactive Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left/Top: Clickable Diagram Nodes */}
          <div className="lg:col-span-7 space-y-3">
            {nodes.map((node, index) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <motion.div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  whileHover={{ scale: 1.01 }}
                  className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-500/20 via-purple-500/10 to-transparent border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.18)]'
                      : 'bg-slate-900/60 border-white/10 hover:border-white/30 hover:bg-slate-900/90'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-cyan-500/20 border border-cyan-400/40'
                          : 'bg-white/5 border border-white/5'
                      }`}
                    >
                      {node.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-cyan-400 uppercase tracking-wide">
                          {node.category}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">
                          #{index + 1}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                        {node.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400">
                        {node.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isSelected
                          ? 'bg-cyan-400 animate-ping'
                          : 'bg-slate-600'
                      }`}
                    />
                    <ArrowRight
                      className={`w-5 h-5 transition-transform ${
                        isSelected
                          ? 'text-cyan-400 translate-x-1'
                          : 'text-slate-500'
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right/Bottom: Interactive Specs & Rationale Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl bg-slate-900/80 border border-white/15 p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden"
              >
                {/* Decorative spotlight */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                      {selectedNode.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-1">
                      {selectedNode.name}
                    </h3>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                    {selectedNode.icon}
                  </div>
                </div>

                {/* Technical Rationale */}
                <div className="mb-6">
                  <h4 className="text-xs uppercase font-mono font-semibold text-slate-400 tracking-wider mb-2">
                    Senior Architectural Rationale
                  </h4>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {selectedNode.rationale}
                  </p>
                </div>

                {/* Production Benchmark */}
                <div className="mb-6 p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/20">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Production Benchmark (5 YOE Standard)</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {selectedNode.benchmark}
                  </p>
                </div>

                {/* Associated Technologies */}
                <div>
                  <h4 className="text-xs uppercase font-mono font-semibold text-slate-400 tracking-wider mb-3">
                    Technologies & Libraries
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
