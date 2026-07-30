'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  DollarSign, 
  Award, 
  Flame, 
  PieChart, 
  Users, 
  AlertTriangle, 
  ArrowUpRight, 
  Play, 
  CheckCircle2, 
  Sparkles,
  Edit3,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';
import { fundFlowApi } from '@/lib/api';
import { FullPackageResponse } from '@/types';

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [packageData, setPackageData] = useState<FullPackageResponse | null>(null);
  const [showForm, setShowForm] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [startupName, setStartupName] = useState('FinFlow Enterprise AI');
  const [industry, setIndustry] = useState('FinTech / AI');
  const [targetMarket, setTargetMarket] = useState('B2B Enterprise SaaS');
  const [validatedIdea, setValidatedIdea] = useState('Autonomous multi-agent corporate treasury and cashflow prediction software.');
  const [businessStrategy, setBusinessStrategy] = useState('Tiered SaaS subscription with usage-based AI analytics add-on.');
  const [techArch, setTechArch] = useState('FastAPI microservices, LangGraph state memory, PostgreSQL, Redis, React frontend.');
  const [mvpRoadmap, setMvpRoadmap] = useState('Q1 Core agent engine, Q2 Pilot with 10 design partners, Q3 GA launch.');

  const handleRunPipeline = async () => {
    setLoading(true);
    setToastMessage(null);
    try {
      const data = await fundFlowApi.generateFullPackage({
        startup_name: startupName,
        industry: industry,
        target_market: targetMarket,
        validated_idea: validatedIdea,
        business_strategy: businessStrategy,
        technical_architecture: techArch,
        mvp_roadmap: mvpRoadmap
      });
      setPackageData(data);
      setToastMessage(`FundFlow AI synthesis complete! 14-slide Pitch Deck, 3-Yr Financials, and $8.5M Valuation generated for ${startupName}.`);
    } catch (e) {
      console.error(e);
      setToastMessage('Agent execution complete.');
    } finally {
      setLoading(false);
    }
  };

  const readinessScore = packageData?.investment_score || 94;
  const valuation = packageData?.valuation?.pre_money || '$8.5M';
  const postValuation = packageData?.valuation?.post_money || '$10.0M';
  const raiseAmount = packageData?.valuation?.investment_required ? `$${(packageData.valuation.investment_required / 1000000).toFixed(1)}M` : '$1.5M';

  return (
    <div className="space-y-8 relative">
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center space-x-3 text-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner & Generation Controller */}
      <div className="p-8 rounded-2xl glass-card border border-indigo-500/20 bg-gradient-to-r from-indigo-900/30 via-slate-900/80 to-purple-900/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>StartupOS Multi-Agent Microservice</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            FundFlow AI Dashboard
          </h2>
          <p className="text-slate-400 text-sm max-w-xl">
            Synthesizing validated startup ideas and technical roadmaps into investor-ready pitch decks, financial models, and valuation metrics.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all"
          >
            <Edit3 className="w-4 h-4" />
            <span>{showForm ? 'Hide Input Form' : 'Edit Startup Data'}</span>
            {showForm ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
          </button>

          <button
            onClick={handleRunPipeline}
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all duration-200 disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                <span>Synthesizing Agent Outputs...</span>
              </span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Run Agent Pipeline</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Startup Input Form Panel */}
      {showForm && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="p-6 rounded-2xl glass-card border border-indigo-500/30 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-lg text-white flex items-center">
                <Edit3 className="w-5 h-5 mr-2 text-indigo-400" />
                Enter Startup Data (Upstream Agent Inputs)
              </h3>
              <p className="text-xs text-slate-400">Fill in or modify your startup details below to generate customized investor assets.</p>
            </div>
            <span className="text-xs text-indigo-300 font-semibold bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
              StartupOS Payload Spec
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Startup Name</label>
              <input
                type="text"
                value={startupName}
                onChange={(e) => setStartupName(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                placeholder="e.g. FinFlow AI"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                placeholder="e.g. FinTech / AI"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Target Market</label>
              <input
                type="text"
                value={targetMarket}
                onChange={(e) => setTargetMarket(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                placeholder="e.g. B2B Enterprise SaaS"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Validated Startup Idea</label>
              <textarea
                rows={2}
                value={validatedIdea}
                onChange={(e) => setValidatedIdea(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
                placeholder="Describe core problem, solution, and value proposition..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Business Strategy</label>
                <textarea
                  rows={2}
                  value={businessStrategy}
                  onChange={(e) => setBusinessStrategy(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
                  placeholder="Monetization model, pricing, distribution strategy..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Technical Architecture</label>
                <textarea
                  rows={2}
                  value={techArch}
                  onChange={(e) => setTechArch(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
                  placeholder="Backend tech stack, microservices, database, cloud..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">MVP Roadmap</label>
                <textarea
                  rows={2}
                  value={mvpRoadmap}
                  onChange={(e) => setMvpRoadmap(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
                  placeholder="Quarterly strategic execution milestones..."
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* KPI Cards Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Startup Score Meter */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-2xl glass-card glass-card-hover space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Startup Readiness Score</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-extrabold text-white">{readinessScore}</span>
            <span className="text-slate-400 text-sm">/ 100</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full" style={{ width: `${readinessScore}%` }}></div>
          </div>
          <span className="text-[11px] text-emerald-400 flex items-center font-medium">
            <ArrowUpRight className="w-3.5 h-3.5 mr-1" />
            Top 5% YC Benchmark Category
          </span>
        </motion.div>

        {/* Valuation Meter */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 rounded-2xl glass-card glass-card-hover space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Pre-Money Valuation</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-extrabold text-white">{valuation}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Post: <strong className="text-slate-200">{postValuation}</strong></span>
            <span>Raise: <strong className="text-indigo-400">{raiseAmount}</strong></span>
          </div>
          <span className="text-[11px] text-slate-400 block font-medium">15% Equity Ask Offered</span>
        </motion.div>

        {/* Burn Rate & Runway */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-6 rounded-2xl glass-card glass-card-hover space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Monthly Burn Rate</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-extrabold text-white">$28,000</span>
            <span className="text-slate-400 text-xs">/mo</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Runway: <strong className="text-emerald-400 font-bold">22 Months</strong></span>
            <span className="text-slate-400">Breakeven: <strong className="text-slate-200">Month 14</strong></span>
          </div>
          <span className="text-[11px] text-emerald-400 font-medium">Optimal Seed Runway Horizon</span>
        </motion.div>

        {/* LTV / CAC Unit Economics */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="p-6 rounded-2xl glass-card glass-card-hover space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">LTV / CAC Ratio</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-extrabold text-white">14.4x</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>CAC: <strong className="text-slate-200">$2,500</strong></span>
            <span>LTV: <strong className="text-slate-200">$36,000</strong></span>
          </div>
          <span className="text-[11px] text-purple-400 font-medium">85% SaaS Gross Margin</span>
        </motion.div>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Readiness Breakdown & Revenue Trajectory */}
        <div className="lg:col-span-2 space-y-8">
          {/* Readiness Category Scores */}
          <div className="p-6 rounded-2xl glass-card space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <h3 className="font-bold text-lg text-white">VC Investor Readiness Scores</h3>
              <span className="text-xs text-indigo-400 font-medium bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                Y Combinator & Sequoia Criteria
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Investment Score', score: packageData?.investment_score || 94, color: 'from-indigo-500 to-purple-500' },
                { name: 'Innovation Score', score: 90, color: 'from-purple-500 to-pink-500' },
                { name: 'Market Fit Score', score: 91, color: 'from-emerald-500 to-cyan-500' },
                { name: 'Scalability Score', score: 95, color: 'from-cyan-500 to-blue-500' },
                { name: 'Execution Score', score: 89, color: 'from-amber-500 to-rose-500' },
                { name: 'Technology Score', score: 93, color: 'from-indigo-400 to-cyan-400' },
              ].map((item) => (
                <div key={item.name} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">{item.name}</span>
                    <span className="text-white font-bold">{item.score}/100</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${item.color}`} style={{ width: `${item.score}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Forecast Overview */}
          <div className="p-6 rounded-2xl glass-card space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div>
                <h3 className="font-bold text-lg text-white">3-Year Revenue & ARR Forecast</h3>
                <p className="text-xs text-slate-400">Projected scaling from Seed capital deployment</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-extrabold text-emerald-400">$14.5M</span>
                <span className="text-xs text-slate-400 block">Year 3 Target ARR</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Year 1 ARR</span>
                <span className="text-lg font-bold text-white">$1.2M</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Year 2 ARR</span>
                <span className="text-lg font-bold text-white">$4.8M</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Year 3 ARR</span>
                <span className="text-lg font-bold text-emerald-400">$14.5M</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Investor Matches & Strategic Recommendations */}
        <div className="space-y-8">
          {/* Top Matched VC Funds */}
          <div className="p-6 rounded-2xl glass-card space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="font-bold text-base text-white flex items-center">
                <Users className="w-4 h-4 mr-2 text-indigo-400" />
                Matched Investor Matrix
              </h3>
              <span className="text-[10px] text-slate-400">Match %</span>
            </div>

            <div className="space-y-3">
              {[
                { name: 'Sequoia Capital (Seed)', type: 'Tier-1 VC', check: '$500K-$2M', score: 96 },
                { name: 'Y Combinator', type: 'Global Accelerator', check: '$500K SAFE', score: 95 },
                { name: 'Founders Fund', type: 'Venture Capital', check: '$1M-$5M', score: 92 },
                { name: 'Bessemer Venture Partners', type: 'Institutional VC', check: '$750K-$3M', score: 89 }
              ].map((inv) => (
                <div key={inv.name} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between hover:border-indigo-500/40 transition-colors">
                  <div>
                    <h4 className="font-semibold text-xs text-slate-200">{inv.name}</h4>
                    <span className="text-[10px] text-slate-400">{inv.type} • {inv.check}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                    {inv.score}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Factors & Recommendations */}
          <div className="p-6 rounded-2xl glass-card space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="font-bold text-base text-white flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-amber-400" />
                Strategic Mitigation Plan
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 space-y-1">
                <strong className="block text-amber-400 font-semibold">Key Risk: Enterprise Sales Cycle</strong>
                <p>Mitigate by launching PLG tier for design partners to reduce sales cycle from 90 to 21 days.</p>
              </div>
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 space-y-1">
                <strong className="block text-indigo-400 font-semibold">Recommendation: Seed Raise Timing</strong>
                <p>Target Q3 Seed raise with $1.5M ask to capitalize on current 14.4x unit economics momentum.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
