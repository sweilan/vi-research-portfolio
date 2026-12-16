"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export default function CyberResearchShowcase() {
  const [anthropomorphism, setAnthropomorphism] = useState(65);
  const [disclosure, setDisclosure] = useState(70);
  const [activePlatform, setActivePlatform] = useState("Instagram");

  // 多模态数据模拟
  const platformData: Record<string, { samples: number; avgTrust: number; uncannyValley: number }> = {
    Instagram: { samples: 48200, avgTrust: 78.4, uncannyValley: 72 },
    TikTok: { samples: 93500, avgTrust: 84.1, uncannyValley: 68 },
    Bilibili: { samples: 31700, avgTrust: 71.9, uncannyValley: 75 },
  };

  // 生成非线性动态拟合曲线
  const generateCurveData = () => {
    const data = [];
    for (let x = 0; x <= 100; x += 4) {
      // 模拟三次非线性恐怖谷拟合曲线
      const base = 15 + 1.1 * x - 0.02 * Math.pow(x, 2) + 0.00012 * Math.pow(x, 3);
      const shift = (disclosure - 50) * 0.22;
      const y = Math.max(5, Math.min(98, base + shift));
      data.push([x, parseFloat(y.toFixed(2))]);
    }
    return data;
  };

  const currentData = generateCurveData();
  const currentY = currentData.find((d) => d[0] >= anthropomorphism)?.[1] || 60;

  // ECharts 赛博霓虹配置
  const lineOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(15, 23, 42, 0.85)",
      borderColor: "#38bdf8",
      borderWidth: 1,
      textStyle: { color: "#f8fafc", fontSize: 12 },
      formatter: "拟真度: {c0}%<br/><span style='color:#38bdf8;'>受众信任指数: {c1}</span>",
    },
    grid: { left: "8%", right: "8%", bottom: "12%", top: "15%", containLabel: true },
    xAxis: {
      type: "value",
      name: "拟真度 (Anthropomorphism %)",
      nameLocation: "middle",
      nameGap: 30,
      min: 0,
      max: 100,
      splitLine: { lineStyle: { color: "#1e293b", type: "dashed" } },
      axisLine: { lineStyle: { color: "#475569" } },
      axisLabel: { color: "#94a3b8" },
    },
    yAxis: {
      type: "value",
      name: "信任指数 (Trust Score)",
      min: 0,
      max: 100,
      splitLine: { lineStyle: { color: "#1e293b", type: "dashed" } },
      axisLine: { lineStyle: { color: "#475569" } },
      axisLabel: { color: "#94a3b8" },
    },
    series: [
      {
        data: currentData,
        type: "line",
        smooth: true,
        symbol: "none",
        lineStyle: {
          width: 4,
          color: {
            type: "linear",
            x: 0, y: 0, x2: 1, y2: 0,
            colorStops: [
              { offset: 0, color: "#06b6d4" },
              { offset: 0.5, color: "#3b82f6" },
              { offset: 1, color: "#ec4899" },
            ],
          },
          shadowColor: "rgba(59, 130, 246, 0.8)",
          shadowBlur: 14,
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(59, 130, 246, 0.35)" },
              { offset: 1, color: "rgba(15, 23, 42, 0.0)" },
            ],
          },
        },
        markPoint: {
          data: [
            {
              coord: [anthropomorphism, currentY],
              name: "实时锚点",
              symbol: "pin",
              symbolSize: 45,
              itemStyle: { color: "#ec4899", shadowBlur: 12, shadowColor: "#ec4899" },
            },
          ],
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 p-4 sm:p-8 relative overflow-hidden font-mono selection:bg-cyan-500 selection:text-black">
      {/* 霓虹发光流体背景 */}
      <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        {/* 顶部标题状态栏 */}
        <header className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800/80 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold">
                SYSTEM ONLINE // QUANTITATIVE LAB
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-pink-500 mt-2">
              Virtual Influencer Neural Dynamics
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl font-sans">
              虚拟数字人受众认知拐点与社会资本解构实证系统 —— 多模态计量模型动态交互沙盒
            </p>
          </div>

          {/* 实时动态指标卡 */}
          <div className="flex gap-4">
            <div className="bg-slate-900/80 border border-cyan-500/30 px-4 py-2 rounded-lg backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <span className="text-[10px] text-slate-400 uppercase block">Total Dataset</span>
              <span className="text-lg font-bold text-cyan-300">{platformData[activePlatform].samples.toLocaleString()}</span>
            </div>
            <div className="bg-slate-900/80 border border-pink-500/30 px-4 py-2 rounded-lg backdrop-blur-md shadow-[0_0_15px_rgba(236,72,153,0.15)]">
              <span className="text-[10px] text-slate-400 uppercase block">Trust Index</span>
              <span className="text-lg font-bold text-pink-400">{currentY}</span>
            </div>
          </div>
        </header>

        {/* 平台快捷切换胶囊 */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800 backdrop-blur-md">
            {["Instagram", "TikTok", "Bilibili"].map((platform) => (
              <button
                key={platform}
                onClick={() => setActivePlatform(platform)}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  activePlatform === platform
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {platform}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400">
            恐怖谷临界拐点阈值: <span className="text-pink-400 font-bold">{platformData[activePlatform].uncannyValley}%</span>
          </div>
        </div>

        {/* 核心赛博仪表盘 */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧控制滑块面板 */}
          <div className="lg:col-span-1 bg-slate-900/70 border border-slate-800 rounded-2xl p-5 backdrop-blur-md space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold border-b border-slate-800 pb-2">
                Variable Modulators
              </h3>

              {/* 拟真度滑块 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">拟真度</span>
                  <span className="text-cyan-400 font-bold">{anthropomorphism}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="2"
                  value={anthropomorphism}
                  onChange={(e) => setAnthropomorphism(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="text-[10px] text-slate-500 block">从二次元/卡通 到 超写实MetaHuman</span>
              </div>

              {/* 自显露程度滑块 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">自显露深度</span>
                  <span className="text-pink-400 font-bold">{disclosure}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="2"
                  value={disclosure}
                  onChange={(e) => setDisclosure(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                />
                <span className="text-[10px] text-slate-500 block">品牌商单展示 到 情感/真实生活投射</span>
              </div>
            </div>

            {/* 模型实时置信度说明 */}
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
              <div className="text-cyan-400 font-semibold">Model Metric: OLS + FE</div>
              <div>Adjusted R²: <span className="text-slate-200">0.428 (p &lt; 0.001)</span></div>
              <div>Inflection: <span className="text-pink-400">Non-linear dip detected</span></div>
            </div>
          </div>

          {/* 右侧主发光图表 */}
          <div className="lg:col-span-3 bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 backdrop-blur-md relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase text-slate-400 tracking-wider">
                Predicted Trust Surface (Non-Linear Regression)
              </span>
              <span className="text-xs text-cyan-400/80">LIVE COMPUTATION</span>
            </div>
            <ReactECharts option={lineOption} style={{ height: "380px", width: "100%" }} />
          </div>
        </div>
      </div>
    </main>
  );
}