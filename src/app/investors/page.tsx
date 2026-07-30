'use client';

import React from 'react';
import { Users, CheckCircle, ExternalLink, ShieldAlert } from 'lucide-react';

export default function InvestorsPage() {
  const investors = [
    { name: 'Sequoia Capital (Seed)', type: 'Tier-1 VC', stage: 'Seed', check: '$500K - $2M', score: 96, reasoning: 'Strong alignment with B2B SaaS and enterprise AI automation thesis.', portfolio: ['OpenAI', 'Linear', 'Harvey AI'] },
    { name: 'Y Combinator', type: 'Global Accelerator', stage: 'Pre-Seed / Seed', check: '$500,000 SAFE', score: 95, reasoning: 'High founder execution score and immediate global network deployment.', portfolio: ['Stripe', 'Airbnb', 'Scale AI'] },
    { name: 'Founders Fund', type: 'Venture Capital', stage: 'Seed to Series A', check: '$1M - $5M', score: 92, reasoning: 'Appetite for high-conviction proprietary AI technology platforms.', portfolio: ['Palantir', 'Anduril', 'Flexport'] },
    { name: 'Bessemer Venture Partners', type: 'Institutional VC', stage: 'Seed', check: '$750K - $3M', score: 89, reasoning: 'Deep cloud and developer software focus with dedicated AI roadmap.', portfolio: ['Twilio', 'Shopify', 'Zapier'] },
    { name: 'SaaS Ventures & Angel Syndicate', type: 'Angel Group', stage: 'Seed', check: '$250K - $500K', score: 87, reasoning: 'High value add from former B2B SaaS founders and CROs.', portfolio: ['Gong', 'Notion', 'Ramp'] },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Users className="w-6 h-6 mr-3 text-cyan-400" />
          Investor Match Matrix & Due Diligence Target List
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Top-tier venture funds matched to your startup domain, check size, and thesis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {investors.map((inv) => (
          <div key={inv.name} className="p-6 rounded-2xl glass-card space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg text-white">{inv.name}</h3>
                <span className="text-xs text-indigo-400 font-medium">{inv.type} • {inv.stage}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs">
                {inv.score}% Match
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              {inv.reasoning}
            </p>

            <div className="flex items-center justify-between text-xs border-t border-slate-800 pt-3">
              <span className="text-slate-400">Typical Check: <strong className="text-slate-200">{inv.check}</strong></span>
              <div className="flex space-x-1">
                {inv.portfolio.map((p) => (
                  <span key={p} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">{p}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
