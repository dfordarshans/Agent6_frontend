'use client';

import React from 'react';
import { TrendingUp, DollarSign, Flame, Clock, RefreshCw, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const chartData = [
  { month: 'Q1 Y1', Revenue: 150, Expenses: 220, NetProfit: -70 },
  { month: 'Q2 Y1', Revenue: 280, Expenses: 240, NetProfit: 40 },
  { month: 'Q3 Y1', Revenue: 420, Expenses: 260, NetProfit: 160 },
  { month: 'Q4 Y1', Revenue: 650, Expenses: 310, NetProfit: 340 },
  { month: 'Q1 Y2', Revenue: 950, Expenses: 450, NetProfit: 500 },
  { month: 'Q2 Y2', Revenue: 1350, Expenses: 620, NetProfit: 730 },
  { month: 'Q3 Y2', Revenue: 1850, Expenses: 810, NetProfit: 1040 },
  { month: 'Q4 Y2', Revenue: 2450, Expenses: 1020, NetProfit: 1430 },
];

export default function FinancialsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center">
          <TrendingUp className="w-6 h-6 mr-3 text-emerald-400" />
          Financial Projection Suite & Unit Economics
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          CFO-grade financial forecast, runway metrics, CAC/LTV economics, and breakeven timelines.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { title: 'MRR', val: '$45,000', icon: DollarSign, color: 'text-emerald-400' },
          { title: 'ARR', val: '$540,000', icon: TrendingUp, color: 'text-indigo-400' },
          { title: 'Monthly Burn', val: '$28,000', icon: Flame, color: 'text-amber-400' },
          { title: 'Runway', val: '22 Months', icon: Clock, color: 'text-cyan-400' },
          { title: 'Breakeven', val: 'Month 14', icon: RefreshCw, color: 'text-purple-400' },
          { title: 'LTV / CAC', val: '14.4x', icon: BarChart2, color: 'text-pink-400' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="p-4 rounded-xl glass-card space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span>{card.title}</span>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
              <div className={`text-xl font-black ${card.color}`}>{card.val}</div>
            </div>
          );
        })}
      </div>

      {/* Financial Projection Area Chart */}
      <div className="p-6 rounded-2xl glass-card space-y-6">
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <div>
            <h3 className="font-bold text-lg text-white">Quarterly Revenue vs Expense Trajectory ($K)</h3>
            <p className="text-xs text-slate-400">Crossing breakeven milestone in Q2 Y1</p>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <span className="flex items-center"><span className="w-3 h-3 rounded bg-emerald-500 mr-1.5"></span>Revenue</span>
            <span className="flex items-center"><span className="w-3 h-3 rounded bg-rose-500 mr-1.5"></span>Expenses</span>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#F43F5E" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
              <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
              <YAxis stroke="#64748B" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="Revenue" stroke="#10B981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
              <Area type="monotone" dataKey="Expenses" stroke="#F43F5E" fillOpacity={1} fill="url(#colorExp)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
