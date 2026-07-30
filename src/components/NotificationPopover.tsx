'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle2, Sparkles, AlertCircle, X, ShieldCheck } from 'lucide-react';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'success' | 'info' | 'warning';
  read: boolean;
}

const initialNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'Pipeline Synthesized Successfully',
    message: 'Generated 14-slide Pitch Deck, 3-Yr Financials & $8.5M Valuation.',
    timestamp: '2 mins ago',
    type: 'success',
    read: false,
  },
  {
    id: '2',
    title: 'StartupOS Inter-Agent Sync',
    message: 'Connected with upstream Market Research & Architecture agents.',
    timestamp: '15 mins ago',
    type: 'info',
    read: false,
  },
  {
    id: '3',
    title: 'Tier-1 Investor Matches Ready',
    message: 'Sequoia Capital & Y Combinator matched with 96% fit score.',
    timestamp: '1 hour ago',
    type: 'success',
    read: true,
  },
];

export const NotificationPopover: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="relative">
      {/* Bell Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-400 hover:text-slate-200 rounded-xl hover:bg-slate-800 transition-colors relative focus:outline-none"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
        )}
      </button>

      {/* Notification Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl glass-card border border-indigo-500/30 bg-[#0F172A] shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <h4 className="font-bold text-sm text-white">Notifications</h4>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold text-[10px]">
                    {unreadCount} new
                  </span>
                )}
              </div>

              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-[11px] text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  Mark all as read
                </button>
              )}
            </div>

            {/* Notification List */}
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  No notifications yet
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 flex items-start space-x-3 transition-colors ${
                      !item.read ? 'bg-indigo-500/5' : 'hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      {item.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : item.type === 'warning' ? (
                        <AlertCircle className="w-4 h-4 text-amber-400" />
                      ) : (
                        <ShieldCheck className="w-4 h-4 text-indigo-400" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h5 className="font-semibold text-xs text-slate-200 truncate">{item.title}</h5>
                        <span className="text-[10px] text-slate-500 ml-2 flex-shrink-0">{item.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-normal">{item.message}</p>
                    </div>

                    <button
                      onClick={() => removeNotification(item.id)}
                      className="text-slate-500 hover:text-slate-300 p-0.5 rounded transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-800 text-center bg-slate-950/60">
              <span className="text-[10px] text-slate-500">
                FundFlow AI System Notifications
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
