"use client";

import React from "react";
import Link from "next/link";

export default function AcademicHub() {
  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black relative overflow-hidden">
      {/* 极光背景渐变光晕 */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-cyan-600/20 via-sky-500/15 to-pink-600/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 py-16 space-y-16 relative z-10">
        {/* 顶部导航与状态 */}
        <nav className="flex items-center justify-between border-b border-slate-800/80 pb-6 text-sm font-mono">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-semibold tracking-wide">WEILAN SHI // RESEARCH LAB</span>
          </div>
          <div className="flex gap-5 text-xs text-slate-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">ABOUT</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">RESEARCH</a>
            <a href="#publications" className="hover:text-cyan-400 transition-colors">PUBLICATIONS</a>
            <a href="#education" className="hover:text-cyan-400 transition-colors">EDUCATION</a>
          </div>
        </nav>

        {/* 个人简介 (Hero Section) */}
        <section id="about" className="space-y-4">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-950/60 border border-cyan-800/60">
            Quantitative Marketing • Human-AI Interaction • Computational Social Science
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-pink-400">Weilan Shi</span>.
          </h1>
          <p className="text-slate-400 leading-relaxed max-w-2xl text-base sm:text-lg">
            Ph.D. Applicant holding an MSc in Social Research Methods and Statistics from <span className="text-slate-200 font-medium">The University of Manchester</span> and an MSc in Management from <span className="text-slate-200 font-medium">Emlyon Business School</span>. My research bridges econometric causal inference, Bayesian modelling, and consumer psychology to uncover trust dynamics and decision-making in digital and AI-mediated markets.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs text-slate-300">
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800">R / Bayesian MCMC</span>
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800">Python / Machine Learning</span>
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800">Stata / Causal Inference</span>
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800">SEM &amp; Multilevel Modelling</span>
          </div>
        </section>

        {/* 精选研究作品集 (Featured Interactive Research) */}
        <section id="projects" className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
              <span className="text-cyan-400">#</span> FEATURED INTERACTIVE RESEARCH
            </h2>
            <span className="text-xs text-slate-500 font-mono">EXPLORABLE EXPLANATIONS</span>
          </div>

          <Link
            href="/projects/virtual-influencer"
            className="group block p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/90 transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    Interactive Sandbox
                  </span>
                  <span className="text-xs font-mono text-slate-400">Working Project (2026)</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Non-Linear Trust Inflection &amp; Uncanny Valley Dynamics in Virtual Influencers
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                  An empirical econometric simulation examining how anthropomorphism and self-disclosure shape audience trust across social media platforms, identifying critical inflection thresholds via non-linear fixed-effects modelling.
                </p>
              </div>
              <div className="text-slate-600 group-hover:text-cyan-400 transition-colors font-mono text-2xl">
                →
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 font-mono text-[11px] text-slate-400 border-t border-slate-800/60 pt-3">
              <span>● Non-Linear Regression</span>
              <span>● Multi-Platform Presets</span>
              <span>● Real-time ECharts</span>
            </div>
          </Link>
        </section>

        {/* 发表物与研究经历 (Publications & Research) */}
        <section id="publications" className="space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
              <span className="text-pink-400">#</span> PUBLICATIONS &amp; SELECTED RESEARCH
            </h2>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/80 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400">[Published • First Author]</span>
                <span className="text-xs font-mono text-slate-500">Dec 2023</span>
              </div>
              <h4 className="text-sm font-semibold text-slate-200">
                Virtual Human Influencer and Its Impact on Consumer Purchase Intention
              </h4>
              <p className="text-xs text-slate-400">
                <span className="text-slate-200 font-medium">Weilan Shi</span>. <em>Advances in Economics, Management and Political Sciences</em>, 47(1), 80–87. DOI: 10.54254/2754-1169/47/20230376
              </p>
              <p className="text-xs text-slate-500 pt-1">
                Method: Bayesian Probit modelling with MCMC (Metropolis-Hastings &amp; Gibbs sampling in R) across offline (N=400) and online (N=2,000) retail contexts.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/80 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400">[Research Program • Team Leader]</span>
                <span className="text-xs font-mono text-slate-500">2023</span>
              </div>
              <h4 className="text-sm font-semibold text-slate-200">
                Consumer Psychology, Persuasion, and Decision Journeys in Digital Markets
              </h4>
              <p className="text-xs text-slate-400">
                Supervised by Prof. Rajesh Bhargave (Imperial College London)
              </p>
            </div>
          </div>
        </section>

        {/* 教育背景 (Education) */}
        <section id="education" className="space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
              <span className="text-sky-400">#</span> EDUCATION
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/80 space-y-1">
              <div className="text-xs font-mono text-cyan-400">2025 – 2026 • United Kingdom</div>
              <h4 className="text-sm font-bold text-slate-200">The University of Manchester</h4>
              <p className="text-xs text-slate-300">MSc in Social Research Methods and Statistics</p>
              <p className="text-[11px] text-slate-500 pt-1">
                Distinctions in Data Science Modelling (78), Structural Equation Modelling (70), and Complex Survey Designs (70).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/80 space-y-1">
              <div className="text-xs font-mono text-pink-400">2016 – 2020 • France</div>
              <h4 className="text-sm font-bold text-slate-200">Emlyon Business School</h4>
              <p className="text-xs text-slate-300">MSc in Management – Grande École (GPA: B+ / UK 2:1)</p>
              <p className="text-[11px] text-slate-500 pt-1">
                Specialization in Quantitative Marketing &amp; Marketing Intelligence. Master Thesis Grade: A.
              </p>
            </div>
          </div>
        </section>

        {/* 底部信息与外链 */}
        <footer className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <span>© 2026 Weilan Shi • Manchester, UK</span>
          <div className="flex gap-4">
            <a href="mailto:weilan.shi@postgrad.manchester.ac.uk" className="hover:text-cyan-400 transition-colors">
              weilan.shi@postgrad.manchester.ac.uk
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
