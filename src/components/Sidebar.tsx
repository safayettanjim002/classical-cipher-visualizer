/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, HelpCircle, Terminal, Cpu, Info, Search, ListFilter, Play, Flame } from 'lucide-react';
import { CipherId } from '../types';
import { CIPHERS_METADATA } from '../utils/ciphers';

interface SidebarProps {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  searchQuery: string;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Sidebar({
  selectedTab,
  setSelectedTab,
  searchQuery,
  mobileMenuOpen,
  setMobileMenuOpen
}: SidebarProps) {
  
  const docSections = [
    { id: 'overview', name: 'Introduction & History', icon: BookOpen },
    { id: 'theory', name: 'What is Cryptography?', icon: Info },
    { id: 'how-to', name: 'How to Use Ciphers', icon: HelpCircle }
  ];

  const algorithms = Object.values(CIPHERS_METADATA);

  // Filter based on search query
  const filteredDocs = docSections.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAlgos = algorithms.filter(algo => 
    algo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    algo.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    algo.creator.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const testLabMatches = 'unit test lab'.includes(searchQuery.toLowerCase()) || 'tests'.includes(searchQuery.toLowerCase());

  const handleSelect = (tabId: string) => {
    setSelectedTab(tabId);
    setMobileMenuOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full py-4 text-gray-700 dark:text-slate-300">
      
      {/* Search status if any */}
      {searchQuery && (
        <div className="px-4 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-indigo-650 dark:text-indigo-400 font-mono bg-indigo-50 dark:bg-[#1A1D26] p-2 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
            <ListFilter className="h-3.5 w-3.5" />
            <span>Filtering by "{searchQuery}"</span>
          </div>
        </div>
      )}

      {/* Group: Documentation Guides */}
      {filteredDocs.length > 0 && (
        <div className="mb-6 px-3">
          <h3 className="px-3 mb-2 text-[10px] font-mono uppercase tracking-wider text-gray-400 dark:text-slate-505 font-bold">
            Guides & Theory
          </h3>
          <ul className="space-y-1">
            {filteredDocs.map((doc) => {
              const Icon = doc.icon;
              const isActive = selectedTab === doc.id;
              return (
                <li key={doc.id}>
                  <button
                    onClick={() => handleSelect(doc.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-450 font-semibold border-l-2 border-indigo-500'
                        : 'hover:bg-gray-100 dark:hover:bg-brand-input text-gray-600 dark:text-slate-400'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'}`} />
                    <span>{doc.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Group: Classical Algorithms */}
      <div className="mb-6 px-3 flex-1 overflow-y-auto">
        <h3 className="px-3 mb-2 text-[10px] font-mono uppercase tracking-wider text-gray-400 dark:text-slate-505 font-bold flex items-center justify-between">
          <span>Algorithms</span>
          <span className="font-mono text-[9px] bg-gray-100 dark:bg-brand-input border border-gray-200 dark:border-brand-border px-1.5 py-0.2 rounded font-normal text-gray-500">
            {filteredAlgos.length}
          </span>
        </h3>
        {filteredAlgos.length === 0 ? (
          <p className="px-3 py-2 text-xs text-gray-400 dark:text-slate-500">No matching ciphers found.</p>
        ) : (
          <ul className="space-y-1">
            {filteredAlgos.map((algo) => {
              const isActive = selectedTab === algo.id;
              return (
                <li key={algo.id}>
                  <button
                    onClick={() => handleSelect(algo.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold border-l-2 border-indigo-500'
                        : 'hover:bg-gray-100 dark:hover:bg-brand-input text-gray-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Terminal className={`h-4 w-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'}`} />
                      <span className="truncate">{algo.name}</span>
                    </div>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                      algo.difficulty === 'Easy' 
                        ? 'bg-green-100 text-green-750 dark:bg-green-950/30 dark:text-green-400'
                        : algo.difficulty === 'Medium'
                          ? 'bg-amber-100 text-amber-750 dark:bg-amber-955/30 dark:text-amber-400'
                          : 'bg-rose-100 text-rose-750 dark:bg-rose-955/30 dark:text-rose-405'
                    }`}>
                      {algo.difficulty}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Group: Testing Section */}
      {(testLabMatches || !searchQuery) && (
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-brand-border px-3">
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => handleSelect('test-lab')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  selectedTab === 'test-lab'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border-l-2 border-emerald-500'
                    : 'hover:bg-gray-100 dark:hover:bg-brand-input text-gray-600 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Cpu className={`h-4 w-4 ${selectedTab === 'test-lab' ? 'text-emerald-500' : 'text-gray-400'}`} />
                  <span>Interactive Test Lab</span>
                </div>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </button>
            </li>
          </ul>
          
          <div className="mt-4 px-3 py-3 rounded-lg bg-gray-50 dark:bg-brand-input/40 border border-gray-100 dark:border-brand-border">
            <div className="flex gap-2">
              <Flame className="h-4 w-4 text-orange-500 shrink-0" />
              <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
                Deciphering the puzzles of antiquity. 100% locally computed.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 h-[calc(100vh-4rem)] sticky top-16 border-r border-gray-200 dark:border-brand-border bg-white dark:bg-brand-card overflow-y-auto shrink-0 pb-10">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 top-16 z-30 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Mobile Drawer Panel */}
      <aside
        className={`fixed top-16 bottom-0 left-0 z-35 w-64 bg-white dark:bg-brand-card border-r border-gray-200 dark:border-brand-border shadow-xl transition-transform duration-300 transform md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
