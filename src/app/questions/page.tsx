'use client';

import React, { useState } from 'react';
import { HelpCircle, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

const categoryQuestions = [
  { category: 'Technical Questions', questions: [
    { q: 'How do you ensure zero data leak between multi-tenant AI agents?', a: 'We implement tenant-isolated database schemas, row-level security, and encrypted memory state checkpointers.', p: 'Sequoia Technical Partner' },
    { q: 'What is your API latency SLA under high load?', a: 'Sub-200ms p95 latency via Redis caching and async state execution in FastAPI.', p: 'VP Engineering Partner' }
  ]},
  { category: 'Business Questions', questions: [
    { q: 'What is your customer acquisition moat against incumbents?', a: 'Proprietary domain-specific VC models and seamless StartupOS incubator multi-agent integration.', p: 'Y Combinator Partner' },
    { q: 'Why will enterprise customers pay $1,999/mo instead of building internally?', a: 'Internal builds take 6 months and $150k in engineering salaries vs instant deployment with FundFlow AI.', p: 'Bessemer SaaS VC' }
  ]},
  { category: 'Financial Questions', questions: [
    { q: 'What is your net burn rate and monthly runway?', a: 'Monthly net burn is $28,000 giving us 22 months of runway before requiring Series A.', p: 'Startup CFO' },
    { q: 'How did you compute your $8.5M pre-money valuation?', a: 'Using Scorecard and Berkus methods backed by 14.4x LTV/CAC and 85% gross margins.', p: 'Shark Tank Judge' }
  ]}
];

export default function QuestionsPage() {
  const [openIdx, setOpenIdx] = useState<string | null>('Technical Questions-0');

  const toggle = (id: string) => {
    setOpenIdx(openIdx === id ? null : id);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <HelpCircle className="w-6 h-6 mr-3 text-rose-400" />
          VC Due Diligence Question Simulator
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Anticipated tough partner questions and high-impact responses formatted by VC personas.
        </p>
      </div>

      <div className="space-y-6">
        {categoryQuestions.map((cat) => (
          <div key={cat.category} className="p-6 rounded-2xl glass-card space-y-4">
            <h3 className="font-bold text-lg text-white border-b border-slate-800 pb-3">{cat.category}</h3>

            <div className="space-y-3">
              {cat.questions.map((item, idx) => {
                const id = `${cat.category}-${idx}`;
                const isOpen = openIdx === id;
                return (
                  <div key={idx} className="rounded-xl bg-slate-900/60 border border-slate-800 overflow-hidden">
                    <button
                      onClick={() => toggle(id)}
                      className="w-full p-4 flex justify-between items-center text-left text-sm font-semibold text-slate-200 hover:bg-slate-800/60 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-xs font-normal">{item.p}</span>
                        <span>{item.q}</span>
                      </div>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>

                    {isOpen && (
                      <div className="p-4 bg-slate-950/80 border-t border-slate-800/80 text-xs text-slate-300 space-y-2">
                        <span className="text-emerald-400 font-bold uppercase tracking-wider block text-[10px]">Ideal Partner Response:</span>
                        <p className="leading-relaxed">{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
