/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sun, Moon, Shield, Search, Menu, X, Landmark } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export default function Navbar({
  searchQuery,
  setSearchQuery,
  darkMode,
  setDarkMode,
  mobileMenuOpen,
  setMobileMenuOpen
}: NavbarProps) {
  return (
    <header id="app-navbar" className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-brand-border bg-white/80 dark:bg-brand-darkest/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-brand-input transition-colors"
            aria-label="Toggle navigation drawer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white shadow-sm shadow-indigo-600/30">
              <Shield className="h-4.5 w-4.5 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display font-bold text-gray-900 dark:text-white tracking-tight text-sm uppercase">
                Cryptos
              </span>
              <span className="hidden sm:inline font-mono text-[9px] uppercase tracking-widest text-indigo-650 dark:text-indigo-400 font-bold ml-1.5 px-1.5 py-0.5 rounded bg-indigo-500/10 dark:bg-indigo-500/20">
                Visualizer
              </span>
            </div>
          </div>
        </div>

        {/* Search Bar - Center */}
        <div className="flex-1 max-w-md mx-4 relative hidden sm:block">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            id="nav-search-bar"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ciphers, features, docs..."
            className="w-full pl-9 pr-4 py-2 border border-gray-200 dark:border-brand-border rounded-lg bg-gray-50 dark:bg-brand-input text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-900 dark:text-slate-200"
          />
        </div>

        {/* Right Side: Options & Actions */}
        <div className="flex items-center gap-3">
          {/* Quick link button for mobile search */}
          <div className="flex sm:hidden relative w-36">
            <input
              type="text"
              id="nav-search-bar-mobile"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full pl-7 pr-2 py-1.5 border border-gray-200 dark:border-brand-border rounded-lg bg-gray-50 dark:bg-brand-input text-[11px] focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-900 dark:text-slate-200"
            />
            <div className="pointer-events-none absolute inset-y-0 left-2 flex items-center">
              <Search className="h-3.5 w-3.5 text-gray-400" />
            </div>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            id="theme-toggler"
            className="p-2 rounded-lg border border-gray-200 dark:border-brand-border text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-brand-card transition-all"
            aria-label="Toggle theme mode"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-650" />}
          </button>
        </div>
        
      </div>
    </header>
  );
}
