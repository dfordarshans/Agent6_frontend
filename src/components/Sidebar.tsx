'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Presentation, 
  TrendingUp, 
  Calculator, 
  Coins, 
  Users, 
  HelpCircle, 
  Mic, 
  FileText, 
  History, 
  Settings,
  Sparkles
} from 'lucide-react';

const navigationItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Pitch Deck', href: '/pitch-deck', icon: Presentation },
  { name: 'Financial Projection', href: '/financials', icon: TrendingUp },
  { name: 'Valuation', href: '/valuation', icon: Calculator },
  { name: 'Funding', href: '/funding', icon: Coins },
  { name: 'Investor Match', href: '/investors', icon: Users },
  { name: 'VC Questions', href: '/questions', icon: HelpCircle },
  { name: 'Demo Coach', href: '/demo', icon: Mic },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'History & Exports', href: '/history', icon: History },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#0F172A] border-r border-slate-800/80 flex flex-col justify-between h-screen sticky top-0 z-40">
      <div>
        {/* Brand Logo & Microservice Header */}
        <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-xl shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-white tracking-tight">FundFlow AI</h1>
              <span className="text-xs text-indigo-400 font-medium">StartupOS Microservice</span>
            </div>
          </div>
        </div>

        {/* Navigation Link List */}
        <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-160px)]">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Incubator Status Badge */}
      <div className="p-4 border-t border-slate-800/80">
        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300 font-medium">Agent Active</span>
          </div>
          <span className="text-slate-500 text-[10px]">v1.0.0</span>
        </div>
      </div>
    </aside>
  );
};
