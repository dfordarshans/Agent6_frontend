'use client';

import React, { useState } from 'react';
import { Presentation, ChevronLeft, ChevronRight, Download, Sparkles } from 'lucide-react';
import { fundFlowApi } from '@/lib/api';

const sampleSlides = [
  { slide_number: 1, title: 'FundFlow AI - Autonomous Enterprise Engine', subtitle: 'Transforming Startup Pitch Decks with Multi-Agent Intelligence', bullet_points: ['Production-grade FastAPI Microservice', 'LangGraph State Memory Integration', '14-Slide Investor Ready Structure'], visual_cue: 'Hero graphic displaying autonomous AI nodes connecting into investor deliverables.' },
  { slide_number: 2, title: 'The Problem', subtitle: 'Manual Pitch Deck & Valuation Creation is Broken', bullet_points: ['Founders waste 200+ hours on financial formatting', 'High consultancy fees ($25k-$50k)', 'Inconsistent VC due diligence readiness'], visual_cue: 'Split contrast graphic highlighting traditional manual bottlenecks.' },
  { slide_number: 3, title: 'The Solution', subtitle: 'Autonomous AI Incubator Microservice', bullet_points: ['Instant pitch deck & financial model synthesis', 'Integrated with YC & Sequoia partner prompts', 'Real-time multi-format exports (PPTX, PDF, MD)'], visual_cue: '3D workflow diagram showing multi-agent inputs converting into structured outputs.' },
  { slide_number: 4, title: 'Product Architecture', subtitle: 'Built on Enterprise-Grade Tech Stack', bullet_points: ['FastAPI REST API & Async SQLAlchemy', 'Next.js 15 App Router & Tailwind CSS', 'ChromaDB Vector Store & Redis Memory'], visual_cue: 'Clean system architecture diagram showing microservice boundaries.' },
  { slide_number: 5, title: 'Market Opportunity', subtitle: '$45 Billion Global AI Software Market', bullet_points: ['TAM: $45.0 Billion Global Market', 'SAM: $8.0 Billion Enterprise Automation', 'SOM: $650 Million initial segment'], visual_cue: 'Concentric market sizing circles showing TAM, SAM, SOM numbers.' },
  { slide_number: 6, title: 'Business Model', subtitle: 'High Margin B2B SaaS Subscriptions', bullet_points: ['Starter Tier: $499/mo', 'Pro Tier: $1,999/mo', 'Enterprise Tier: $5,000+/mo custom SLA'], visual_cue: 'Pricing matrix tier table with highlighted enterprise tier.' },
  { slide_number: 7, title: 'Revenue Trajectory', subtitle: 'Rapid Path to $14.5M ARR', bullet_points: ['Year 1 ARR: $1.2M', 'Year 2 ARR: $4.8M', 'Year 3 ARR: $14.5M'], visual_cue: 'Ascending bar chart illustrating 3-year revenue scaling.' },
  { slide_number: 8, title: 'Competitive Advantage', subtitle: 'Unfair Moat in Startup OS Ecosystem', bullet_points: ['Seamless inter-agent REST communication', 'Domain-specific VC prompt personas', 'Instant PPTX slide generation engine'], visual_cue: '2x2 quadrant positioning FundFlow AI at top right.' },
  { slide_number: 9, title: 'Technology Moat', subtitle: 'LangGraph StateGraph Engine', bullet_points: ['Stateful multi-step execution graphs', 'Zero data leak multi-tenant security', 'Google Cloud Run microservice deployment'], visual_cue: 'Interactive node graph highlighting stateful execution.' },
  { slide_number: 10, title: 'Go-To-Market Strategy', subtitle: 'Incubator Partnership Funnel', bullet_points: ['Direct enterprise accelerator partnerships', 'PLG free tier for early-stage founders', 'Strategic API distribution via StartupOS'], visual_cue: 'Funnel diagram showing incubator to enterprise conversion.' },
  { slide_number: 11, title: 'Financial Unit Economics', subtitle: 'Best-in-Class SaaS Metrics', bullet_points: ['CAC: $2,500 per enterprise account', 'LTV: $36,000 per account', 'LTV / CAC Ratio: 14.4x'], visual_cue: 'High-contrast unit economics metric cards.' },
  { slide_number: 12, title: 'The Investment Ask', subtitle: '$1.5M Seed Capital Raise', bullet_points: ['Pre-Money Valuation: $8.5M', 'Post-Money Valuation: $10.0M', 'Equity Ask Offered: 15.0%'], visual_cue: 'Pie chart showing capital allocation breakdown.' },
  { slide_number: 13, title: 'Strategic Execution Roadmap', subtitle: '18-Month Operational Milestones', bullet_points: ['Q1: Core Microservice GA Launch', 'Q2: SOC2 Type II Audit & Enterprise Pilots', 'Q3-Q4: Series A Scale to $4.8M ARR'], visual_cue: 'Gantt timeline chart with quarterly milestone markers.' },
  { slide_number: 14, title: 'Vision & Leadership Team', subtitle: 'Building the Operating System for Venture Creation', bullet_points: ['Mission: Empower 100k founders globally', 'Veteran team of AI engineers and VC partners', 'Join us in shaping the future of venture incubators'], visual_cue: 'Executive leadership team cards with StartupOS badge.' }
];

export default function PitchDeckPage() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [exporting, setExporting] = useState(false);

  const activeSlide = sampleSlides[currentSlideIndex];

  const handleExportPPTX = async () => {
    setExporting(true);
    try {
      const res = await fundFlowApi.exportDeliverable('current_submission', 'pptx');
      if (res.download_url) {
        window.open(`http://localhost:8000${res.download_url}`, '_blank');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Presentation className="w-6 h-6 mr-3 text-indigo-400" />
            Interactive 14-Slide Pitch Deck Studio
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Sequoia & Y Combinator structured investor presentation deck.
          </p>
        </div>

        <button
          onClick={handleExportPPTX}
          disabled={exporting}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/20 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>{exporting ? 'Generating PPTX...' : 'Export PowerPoint (.pptx)'}</span>
        </button>
      </div>

      {/* Slide Presentation Canvas */}
      <div className="p-8 rounded-2xl glass-card border border-indigo-500/20 bg-gradient-to-b from-[#111827] to-[#0F172A] min-h-[460px] flex flex-col justify-between relative shadow-2xl">
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
              Slide {activeSlide.slide_number} of 14
            </span>
            <span className="text-xs text-slate-500 font-medium">Dark Premium Theme</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl font-black text-white tracking-tight">{activeSlide.title}</h3>
            {activeSlide.subtitle && (
              <p className="text-lg text-indigo-300 font-medium">{activeSlide.subtitle}</p>
            )}
          </div>

          <div className="space-y-3 py-4">
            {activeSlide.bullet_points.map((bp, i) => (
              <div key={i} className="flex items-start space-x-3 text-slate-200 text-base">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0"></span>
                <span>{bp}</span>
              </div>
            ))}
          </div>

          {activeSlide.visual_cue && (
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400 italic flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-400 flex-shrink-0" />
              <span>Recommended Visual Asset: {activeSlide.visual_cue}</span>
            </div>
          )}
        </div>

        {/* Slide Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800/80 mt-6">
          <button
            onClick={() => setCurrentSlideIndex((prev) => Math.max(prev - 1, 0))}
            disabled={currentSlideIndex === 0}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-30 text-xs font-semibold transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Slide</span>
          </button>

          <div className="flex items-center space-x-1.5">
            {sampleSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentSlideIndex ? 'bg-indigo-400 w-6' : 'bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlideIndex((prev) => Math.min(prev + 1, sampleSlides.length - 1))}
            disabled={currentSlideIndex === sampleSlides.length - 1}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-30 text-xs font-semibold transition-all"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
