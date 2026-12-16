"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import * as echarts from "echarts";

type PlatformKey = "instagram" | "tiktok" | "xiaohongshu";

interface PlatformConfig {
  name: string;
  beta1: number; // Linear anthropomorphism effect
  beta2: number; // Quadratic uncanny valley penalty
  beta3: number; // Cubic recovery / hyper-realism effect
  gamma: number; // Self-disclosure moderator
  description: string;
}

const PLATFORMS: Record<PlatformKey, PlatformConfig> = {
  instagram: {
    name: "Instagram (Visual Aesthetic)",
    beta1: 1.85,
    beta2: -2.4,
    beta3: 0.95,
    gamma: 0.35,
    description: "Visual-centric environment exhibiting a pronounced Uncanny Valley dip between 55% and 78% anthropomorphism.",
  },
  tiktok: {
    name: "TikTok / Douyin (Short-Video)",
    beta1: 2.1,
    beta2: -2.15,
    beta3: 0.85,
    gamma: 0.45,
    description: "High algorithmic velocity amplifies early engagement, while transparent AI self-disclosure mitigates mid-tier trust erosion.",
  },
  xiaohongshu: {
    name: "RED / Xiaohongshu (Lifestyle Review)",
    beta1: 1.6,
    beta2: -2.75,
    beta3: 1.05,
    gamma: 0.55,
    description: "Peer-review norms impose steeper authenticity penalties when hyper-realistic avatars omit explicit AI disclosure.",
  },
};

export default function VirtualInfluencerSandbox() {
  const [platform, setPlatform] = useState<PlatformKey>("instagram");
  const [anthropomorphism, setAnthropomorphism] = useState<number>(65);
  const [disclosure, setDisclosure] = useState<number>(50);
  const chartRef = useRef<HTMLDivElement | null>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  const config = PLATFORMS[platform];

  const computeTrust = (anthroPct: number, discPct: number, cfg: PlatformConfig) => {
    const x = anthroPct / 100;
    const d = discPct / 100;
    const base = 35;
    const raw =
      base +
      55 * (cfg.beta1 * x + cfg.beta2 * Math.pow(x, 2) + cfg.beta3 * Math.pow(x, 3)) +
      22 * cfg.gamma * d * (1 - 0.3 * x);
    return Math.max(0, Math.min(100, Number(raw.toFixed(1))));
  };

  const currentTrust = computeTrust(anthropomorphism, disclosure, config);

  const getRegimeLabel = (anthro: number) => {
    if (anthro < 40) return { label: "Stylized / Mascot Regime", color: "text-sky-400" };
    if (anthro <= 78) return { label: "Uncanny Valley Inflection Zone", color: "text-pink-400" };
    return { label: "Hyper-Realistic Threshold", color: "text-emerald-400" };
  };

  const regime = getRegimeLabel(anthropomorphism);

  useEffect(() => {
    if (!chartRef.current) return;
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const xValues = Array.from({ length: 101 }, (_, i) => i);
    const yValues = xValues.map((x) => computeTrust(x, disclosure, config));

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        backgroundColor: "#0f172a",
        borderColor: "#334155",
        textStyle: { color: "#f8fafc", fontFamily: "monospace", fontSize: 12 },
        formatter: (params: unknown) => {
          const arr = params as Array<{ axisValue: number; data: number }>;
          const pt = arr[0];
          return `Anthropomorphism: <b>${pt.axisValue}%</b><br/>Predicted Trust Index: <b>${pt.data} / 100</b>`;
        },
      },
      grid: { left: 48, right: 24, top: 28, bottom: 42 },
      xAxis: {
        type: "category",
        data: xValues,
        name: "Anthropomorphism Level (%)",
        nameLocation: "middle",
        nameGap: 26,
        nameTextStyle: { color: "#94a3b8", fontSize: 11, fontFamily: "monospace" },
        axisLine: { lineStyle: { color: "#334155" } },
        axisLabel: { color: "#64748b", fontSize: 10, interval: 19 },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 100,
        name: "Audience Trust Index",
        nameTextStyle: { color: "#94a3b8", fontSize: 11, fontFamily: "monospace" },
        splitLine: { lineStyle: { color: "#1e293b", type: "dashed" } },
        axisLabel: { color: "#64748b", fontSize: 10 },
      },
      series: [
        {
          name: "Trust Curve",
          type: "line",
          smooth: true,
          showSymbol: false,
          data: yValues,
          lineStyle: { width: 3, color: "#22d3ee" },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(34, 211, 238, 0.25)" },
              { offset: 1, color: "rgba(34, 211, 238, 0.0)" },
            ]),
          },
          markPoint: {
            symbol: "circle",
            symbolSize: 12,
            itemStyle: { color: "#f472b6", borderColor: "#fff", borderWidth: 2 },
            data: [{ coord: [anthropomorphism, currentTrust], name: "Current State" }],
          },
        },
      ],
    };

    chartInstance.current.setOption(option);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [platform, anthropomorphism, disclosure, config, currentTrust]);

  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-10">
        {/* Top Navigation */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-5 font-mono text-xs">
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            ← BACK TO RESEARCH LAB
          </Link>
          <span className="text-slate-500">INTERACTIVE ECONOMETRIC SIMULATION</span>
        </div>

        {/* Header */}
        <header className="space-y-3">
          <div className="inline-block px-2.5 py-1 rounded text-xs font-mono bg-cyan-950/70 text-cyan-300 border border-cyan-800/60">
            Working Paper Sandbox • Non-Linear Fixed-Effects Model
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Non-Linear Trust Inflection &amp; Uncanny Valley Dynamics in Virtual Influencers
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Explore how visual anthropomorphism and algorithmic AI self-disclosure interact to shape consumer trust across social media ecosystems. Adjust the structural parameters below to observe non-linear inflection thresholds.
          </p>
        </header>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Panel */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                1. Platform Ecosystem Preset
              </label>
              <div className="grid grid-cols-1 gap-2">
                {(Object.keys(PLATFORMS) as PlatformKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setPlatform(key)}
                    className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-mono border transition-all ${
                      platform === key
                        ? "bg-cyan-500/15 border-cyan-400 text-cyan-200"
                        : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    {PLATFORMS[key].name}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 pt-1 leading-relaxed">{config.description}</p>
            </div>

            {/* Slider 1: Anthropomorphism */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">2. Anthropomorphism Level</span>
                <span className="text-cyan-400 font-bold">{anthropomorphism}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={anthropomorphism}
                onChange={(e) => setAnthropomorphism(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0% (Abstract / Anime)</span>
                <span>100% (Photorealistic)</span>
              </div>
            </div>

            {/* Slider 2: AI Self-Disclosure */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">3. AI Transparency &amp; Self-Disclosure</span>
                <span className="text-pink-400 font-bold">{disclosure}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={disclosure}
                onChange={(e) => setDisclosure(Number(e.target.value))}
                className="w-full accent-pink-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0% (Ambiguous Identity)</span>
                <span>100% (Explicit AI Label)</span>
              </div>
            </div>
          </div>

          {/* Chart & Metrics Panel */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="grid grid-cols-2 gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="text-[11px] font-mono text-slate-500">PREDICTED AUDIENCE TRUST</div>
                <div className="text-3xl font-extrabold text-white font-mono mt-1">
                  {currentTrust} <span className="text-xs font-normal text-slate-500">/ 100</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-slate-500">BEHAVIORAL REGIME</div>
                <div className={`text-sm font-bold font-mono mt-2 ${regime.color}`}>
                  {regime.label}
                </div>
              </div>
            </div>

            <div ref={chartRef} className="w-full h-[300px]" />

            <div className="text-[11px] font-mono text-slate-500 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
              Specification: Trust_i = α + β₁(Anthro) + β₂(Anthro²) + β₃(Anthro³) + γ(Disclosure × Anthro) + ε_i
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
