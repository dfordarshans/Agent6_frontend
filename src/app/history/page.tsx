'use client';

import React from 'react';
import { History, Download, FileCode, FileText, Presentation, Code } from 'lucide-react';
import { fundFlowApi } from '@/lib/api';

export default function HistoryPage() {
  const exportItems = [
    { format: 'PowerPoint (.pptx)', ext: 'pptx', icon: Presentation, color: 'text-amber-400', desc: '14-Slide investor pitch deck ready for presentation.' },
    { format: 'PDF Document (.pdf)', ext: 'pdf', icon: FileText, color: 'text-rose-400', desc: 'One-page executive summary and financial report.' },
    { format: 'Markdown (.md)', ext: 'markdown', icon: FileCode, color: 'text-cyan-400', desc: 'Formatted markdown document for GitHub and Notion.' },
    { format: 'JSON Package (.json)', ext: 'json', icon: Code, color: 'text-emerald-400', desc: 'Raw structured JSON for inter-agent StartupOS communication.' },
  ];

  const handleExport = async (fmt: string) => {
    try {
      const res = await fundFlowApi.exportDeliverable('current_submission', fmt);
      if (res.download_url) {
        window.open(`http://localhost:8000${res.download_url}`, '_blank');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <History className="w-6 h-6 mr-3 text-indigo-400" />
          Export Center & Asset Deliverables
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Download generated pitch decks, financial models, executive summaries, and raw JSON packages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exportItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.format} className="p-6 rounded-2xl glass-card space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <h3 className="font-bold text-base text-white">{item.format}</h3>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    Ready
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>

              <button
                onClick={() => handleExport(item.ext)}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-semibold transition-all mt-4"
              >
                <Download className="w-4 h-4" />
                <span>Download Asset</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
