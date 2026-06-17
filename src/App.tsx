/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DocumentationSection from './components/DocumentationSection';
import CipherInteractive from './components/CipherInteractive';
import UnitTestLab from './components/UnitTestLab';
import { CipherId } from './types';
import { Shield } from 'lucide-react';

export default function App() {
  const [selectedTab, setSelectedTab] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [darkMode, setDarkMode] = useState<boolean>(true); // default to dark-mode for cool minimal tech theme!
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Synchronize Dark Mode Class with state
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Is candidate active a classical cipher?
  const isCipherTab = ['caesar', 'vigenere', 'railfence', 'playfair', 'rot13'].includes(selectedTab);

  return (
    <div id="visualizer-root" className="min-h-screen flex flex-col bg-slate-50 dark:bg-brand-darkest font-sans text-slate-800 dark:text-slate-300 transition-colors duration-300">
      
      {/* 1. Header Toolbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <div className="flex flex-1 max-w-7xl w-full mx-auto relative px-4 sm:px-6 lg:px-8">
        
        {/* 2. Left Side Menu Drawer */}
        <Sidebar
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          searchQuery={searchQuery}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        {/* 3. Main Center Workspace Content Pane */}
        <main id="app-workspace" className="flex-1 min-w-0 py-8 md:pl-8 pb-20 select-text overflow-x-hidden">
          
          {/* Dynamic Render tabs */}
          {selectedTab === 'test-lab' ? (
            <UnitTestLab />
          ) : isCipherTab ? (
            <CipherInteractive cipherId={selectedTab as CipherId} />
          ) : (
            <DocumentationSection 
              selectedTab={selectedTab} 
              setSelectedTab={setSelectedTab} 
            />
          )}

        </main>

      </div>

      {/* Persistent global small footer */}
      <footer className="w-full border-t border-gray-200 dark:border-brand-border bg-white dark:bg-brand-darkest py-4 text-center text-[10px] font-mono text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p>Classical Cipher Visualizer Documentation Suite. Local WASM-equivalent encryption computations.</p>
          <p className="text-slate-400 font-bold flex items-center gap-1 justify-center">
            <Shield className="h-3 w-3" /> SECURE LOCAL CLIENT CONTEXT
          </p>
        </div>
      </footer>

    </div>
  );
}
