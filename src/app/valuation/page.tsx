'use client';

import React from 'react';
import { Calculator, PieChart, ShieldCheck, Scale, Award } from 'lucide-react';

export default function ValuationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Calculator className="w-6 h-6 mr-3 text-purple-400" />
          Startup Valuation & Equity Offer Matrix
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Estimated Valuation based on Berkus, Scorecard, and VC Market Multiples.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-6 rounded-2xl glass-card space-y-6">
          <h3 className="font-bold text-lg text-white border-b border-slate-800 pb-4">
            Valuation Summary & Terms
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400 font-medium">Pre-Money Valuation</span>
              <div className="text-3xl font-extrabold text-white">$8,500,000</div>
              <span className="text-[11px] text-indigo-400 font-medium">Based on 14.4x LTV/CAC benchmark</span>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400 font-medium">Post-Money Valuation</span>
              <div className="text-3xl font-extrabold text-emerald-400">$10,000,000</div>
              <span className="text-[11px] text-emerald-400 font-medium">Post Seed Investment Raise</span>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400 font-medium">Target Capital Ask</span>
              <div className="text-3xl font-extrabold text-indigo-400">$1,500,000</div>
              <span className="text-[11px] text-slate-400">18-Month Runway Horizon</span>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400 font-medium">Equity Offered</span>
              <div className="text-3xl font-extrabold text-purple-400">15.0%</div>
              <span className="text-[11px] text-purple-400 font-medium">Standard VC Seed Dilution</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 space-y-2">
            <strong className="text-xs text-slate-200 font-semibold block">Valuation Methodology Explanation</strong>
            <p className="text-xs text-slate-400 leading-relaxed">
              Combination of the Berkus Early-Stage Method ($2.5M base for execution + $2M for technology IP) 
              and Scorecard Method comparing 15 recent AI microservice rounds.
            </p>
          </div>
        </div>

        {/* Comparable VC Benchmarks */}
        <div className="p-6 rounded-2xl glass-card space-y-4">
          <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3 flex items-center">
            <Scale className="w-4 h-4 mr-2 text-cyan-400" />
            Comparable VC Benchmarks
          </h3>

          <div className="space-y-3">
            {[
              { company: 'SaaS Agent Alpha', stage: 'Seed', val: '$9.0M', mult: '16x ARR' },
              { company: 'DevTools AI', stage: 'Seed', val: '$10.5M', mult: '18x ARR' },
              { company: 'Workflow Engine Beta', stage: 'Seed', val: '$8.0M', mult: '14x ARR' },
            ].map((b) => (
              <div key={b.company} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs flex justify-between items-center">
                <div>
                  <div className="font-semibold text-slate-200">{b.company}</div>
                  <div className="text-[10px] text-slate-400">{b.stage} Round</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-emerald-400">{b.val}</div>
                  <div className="text-[10px] text-slate-400">{b.mult}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
