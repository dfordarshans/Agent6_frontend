'use client';

import React from 'react';
import { FileText, Download, Printer } from 'lucide-react';
import { fundFlowApi } from '@/lib/api';

export default function ReportsPage() {
  const handleDownloadPDF = async () => {
    try {
      const res = await fundFlowApi.exportDeliverable('current_submission', 'pdf');
      if (res.download_url) {
        window.open(`http://localhost:8000${res.download_url}`, '_blank');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <FileText className="w-6 h-6 mr-3 text-indigo-400" />
            One-Page Executive Investment Summary
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Condensed tear-sheet for angel networks and institutional VC due diligence.
          </p>
        </div>

        <button
          onClick={handleDownloadPDF}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/20 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Export PDF Report</span>
        </button>
      </div>

      <div className="p-8 rounded-2xl glass-card border border-indigo-500/20 bg-gradient-to-b from-[#111827] to-[#0F172A] text-slate-200 space-y-6">
        <div className="border-b border-slate-800 pb-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-white">EXECUTIVE INVESTMENT TEAR-SHEET</h1>
            <span className="text-xs text-indigo-400">StartupOS Multi-Agent Incubator Verification</span>
          </div>
          <div className="text-right text-xs">
            <span className="text-slate-400 block">Date: July 2026</span>
            <span className="text-emerald-400 font-bold">Status: Investor Ready</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-semibold">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block">Pre-Money Valuation</span>
            <span className="text-white text-base font-extrabold">$8,500,000</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block">Target Capital Ask</span>
            <span className="text-indigo-400 text-base font-extrabold">$1,500,000</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block">Overall Score</span>
            <span className="text-emerald-400 text-base font-extrabold">92 / 100</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 block">LTV / CAC</span>
            <span className="text-purple-400 text-base font-extrabold">14.4x Ratio</span>
          </div>
        </div>

        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
          <h3 className="font-bold text-sm text-white uppercase tracking-wider">Executive Overview</h3>
          <p>
            FundFlow AI is an autonomous AI microservice operating within the StartupOS incubator ecosystem. 
            It converts raw validated startup submissions into complete investor packages including 14-slide decks, 
            3-year financial models, and valuation metrics in seconds.
          </p>

          <h3 className="font-bold text-sm text-white uppercase tracking-wider">Investment Recommendation</h3>
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200">
            <strong>VERDICT: HIGH CONVICTION SEED ALLOCATION</strong> — Recommend immediate term sheet issuance with $1.5M check allocation for 15% equity.
          </div>
        </div>
      </div>
    </div>
  );
}
