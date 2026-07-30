'use client';

import React from 'react';
import { Mic, Clock, Sparkles, Award } from 'lucide-react';

export default function DemoPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Mic className="w-6 h-6 mr-3 text-pink-400" />
          Demo Day Presentation Coach & Pitch Script
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          3-Minute Demo Day script, slide timing, speaker notes, and judge tactics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-6 rounded-2xl glass-card space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <h3 className="font-bold text-lg text-white">Full Presentation Script</h3>
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-bold text-xs">
              Target Time: 3 Minutes (180s)
            </span>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-200 text-sm leading-relaxed space-y-4 font-mono">
            <p>
              "Good morning investors! I am presenting FinFlow Enterprise AI. Legacy startup valuation and investor readiness 
              processes take weeks and cost tens of thousands in advisory fees."
            </p>
            <p>
              "Today, FundFlow AI changes everything. Our autonomous multi-agent engine transforms raw startup data into investor-ready pitch decks, financial models, and valuation metrics in seconds."
            </p>
            <p>
              "With an 85% gross margin SaaS model, $540K ARR trajectory, and a $45B market, we are raising $1.5M Seed capital to lead the enterprise AI incubator revolution. Join us!"
            </p>
          </div>
        </div>

        <div className="p-6 rounded-2xl glass-card space-y-4">
          <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3 flex items-center">
            <Award className="w-4 h-4 mr-2 text-amber-400" />
            Judge Winning Strategy
          </h3>

          <div className="space-y-3 text-xs">
            {[
              "Lead with unit economics and 14.4x LTV/CAC ratio immediately.",
              "Demonstrate total confidence in technical architecture & SOC2 readiness.",
              "Keep answers under 20 seconds during live Q&A to maximize judge interactions.",
            ].map((tip, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300">
                • {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
