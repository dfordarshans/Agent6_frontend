'use client';

import React from 'react';
import { Search, ShieldCheck, Zap } from 'lucide-react';
import { NotificationPopover } from './NotificationPopover';

export const Header: React.FC = () => {
  return (
    <header className="h-16 bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-800/80 px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center space-x-4 w-96">
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search pitch decks, valuations, investors..."
            className="w-full bg-slate-900/80 border border-slate-800 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden sm:flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-lg text-xs text-indigo-300">
          <Zap className="w-3.5 h-3.5 text-indigo-400" />
          <span>Gemini 2.5 Flash Connected</span>
        </div>

        {/* Interactive Real-Time Notification Center */}
        <NotificationPopover />

        <div className="h-6 w-px bg-slate-800"></div>

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-xs text-white shadow-md">
            VC
          </div>
          <div className="hidden md:block">
            <div className="text-xs font-semibold text-slate-200">Startup Founder</div>
            <div className="text-[10px] text-slate-400">StartupOS Partner</div>
          </div>
        </div>
      </div>
    </header>
  );
};
