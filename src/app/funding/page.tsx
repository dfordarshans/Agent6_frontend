'use client';

import React from 'react';
import { Coins, CheckCircle, Shield, ArrowRight } from 'lucide-react';

export default function FundingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Coins className="w-6 h-6 mr-3 text-amber-400" />
          Optimal Funding Route & Capital Allocation
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Y Combinator & Sequoia recommended fundraising roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-6 rounded-2xl glass-card space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider block">Primary Funding Vehicle</span>
              <h3 className="text-2xl font-black text-white">Seed Venture Capital Round</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs">
              Target Ask: $1,500,000
            </span>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-sm text-slate-200">Recommended Capital Allocation Breakdown</h4>
            <div className="space-y-3">
              {[
                { label: 'Engineering & AI R&D (50%)', pct: 50, color: 'bg-indigo-500' },
                { label: 'Sales & GTM Acceleration (30%)', pct: 30, color: 'bg-emerald-500' },
                { label: 'Operations, Legal & Compliance (20%)', pct: 20, color: 'bg-purple-500' },
              ].map((alloc) => (
                <div key={alloc.label} className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>{alloc.label}</span>
                    <span className="font-bold text-white">${(1500000 * (alloc.pct / 100)).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className={`${alloc.color} h-full rounded-full`} style={{ width: `${alloc.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl glass-card space-y-4">
          <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3">
            Evaluated Funding Options
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { type: 'Seed VC Funds', score: 96, desc: 'Ideal fit for high-growth $45B TAM.' },
              { type: 'Angel Syndicate', score: 88, desc: 'Great for fast check closing and mentorship.' },
              { type: 'AI Grants (Non-dilutive)', score: 82, desc: '$150k grant eligibility without equity loss.' },
              { type: 'Accelerators (YC)', score: 95, desc: 'Fast-track to Tier-1 VC syndicate.' },
            ].map((f) => (
              <div key={f.type} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <div className="flex justify-between items-center font-semibold text-slate-200">
                  <span>{f.type}</span>
                  <span className="text-emerald-400 font-bold">{f.score}% Fit</span>
                </div>
                <p className="text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
