'use client';

import React from 'react';
import { Settings, ShieldCheck, Zap, Database, Server, Key } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Settings className="w-6 h-6 mr-3 text-slate-400" />
          Settings & StartupOS Microservice Configuration
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Configure API endpoints, Gemini 2.5 LLM keys, Redis cache, and inter-agent authentication.
        </p>
      </div>

      <div className="p-6 rounded-2xl glass-card space-y-6 max-w-4xl">
        <h3 className="font-bold text-lg text-white border-b border-slate-800 pb-3 flex items-center">
          <Server className="w-5 h-5 mr-2 text-indigo-400" />
          StartupOS Inter-Agent REST Configuration
        </h3>

        <div className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">FastAPI Backend Service Endpoint</label>
            <input
              type="text"
              readOnly
              value="http://localhost:8000/api/v1"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 font-mono text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">Google Gemini LLM Model</label>
            <input
              type="text"
              readOnly
              value="gemini-2.5-flash"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 font-mono text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">LangGraph Memory Checkpointer</label>
            <input
              type="text"
              readOnly
              value="Redis / In-Memory MemorySaver Checkpoint"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 font-mono text-xs"
            />
          </div>

          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs flex items-center space-x-3">
            <ShieldCheck className="w-5 h-5 text-indigo-400 flex-shrink-0" />
            <span>FundFlow AI is ready to communicate with 5 upstream StartupOS agents via standard JSON schemas.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
