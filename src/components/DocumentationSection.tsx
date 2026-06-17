/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HelpCircle, Key, KeySquare, Shuffle, ArrowRight, BookOpen, Layers } from 'lucide-react';

interface DocumentationSectionProps {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
}

export default function DocumentationSection({ selectedTab, setSelectedTab }: DocumentationSectionProps) {
  
  // Custom container animations for staggered entries
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  if (selectedTab === 'overview') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-12"
      >
        {/* HERO SECTION */}
        <motion.section variants={itemVariants} className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-brand-border bg-gradient-to-b from-slate-50 to-white dark:from-brand-card dark:to-brand-darkest p-8 md:p-12 shadow-xs">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 dark:bg-emerald-555/5 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />
          
          <div className="relative max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-brand-input/60 border border-indigo-100 dark:border-brand-border text-xs font-semibold text-indigo-600 dark:text-indigo-400 font-mono">
              <Key className="h-3 w-3" /> Historical Cipher Visualizer
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
              The Art of <span className="bg-gradient-to-r from-indigo-650 to-emerald-500 bg-clip-text text-transparent">Classical Cryptography</span>
            </h1>
            
            <p className="text-base md:text-lg text-gray-500 dark:text-slate-400 font-sans leading-relaxed">
              Before computer chips and binary bits, secure keys were physically written, shifted, and routed manually. Explore interactive mathematical formulas, grid rotations, and step-by-step visualizations of classical ciphers.
            </p>
            
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setSelectedTab('caesar')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs transition-all hover:translate-y-[-1px] cursor-pointer"
              >
                Launch Visualizer <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setSelectedTab('theory')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-100 dark:bg-brand-input hover:bg-gray-200 dark:hover:bg-brand-card text-gray-700 dark:text-slate-300 text-sm font-semibold transition-all border border-gray-200 dark:border-brand-border cursor-pointer"
              >
                Read Cryptology Guide
              </button>
            </div>
          </div>
        </motion.section>

        {/* INTRODUCTION CARDS */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card space-y-4">
            <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-indigo-650/10 text-indigo-655 dark:text-indigo-400 shrink-0">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white">Learn the History</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-sans">
              Discover how ancient rulers like Julius Caesar and Victorian inventors kept secrets during conflicts, pioneering original substitution and transposition rules.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card space-y-4">
            <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-indigo-655/10 text-indigo-655 dark:text-indigo-400 shrink-0">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white">Visualize Internals</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-sans">
              Interact with Caesar shift rings, Vigenère lookup coordinate mats, Rail Fence zigzag paths, and Playfair bigram matrix coordinates in real-time.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card space-y-4">
            <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white">Unit Test Verification</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-sans">
              We provide formal test cases and visual assertion grids for critical boundary states (like letter substitution shifts, string bounds, and key matrices).
            </p>
          </div>
        </motion.section>

        {/* RECENT ALGORITHMS LIST */}
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="border border-gray-200 dark:border-brand-border rounded-xl bg-white dark:bg-brand-card overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-brand-border flex justify-between items-center bg-gray-50 dark:bg-brand-input/40">
              <span className="font-display font-extrabold text-gray-900 dark:text-white">Featured Historical Ciphers</span>
              <span className="text-xs font-mono text-gray-500">Select to open visualizer</span>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-brand-border">
              
              <div onClick={() => setSelectedTab('caesar')} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-brand-input/40 cursor-pointer transition-colors group">
                <main className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-gray-900 dark:text-white group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors">Caesar Cipher</span>
                    <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 px-1.5 py-0.2 rounded font-mono text-indigo-650 dark:text-indigo-400 uppercase">Substitution</span>
                  </div>
                  <p className="text-xs text-gray-400">Shifts characters down the alphabet based on a standard numeric offset key.</p>
                </main>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 px-2 py-0.5 rounded">Easy</span>
                  <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors group-hover:translate-x-1 duration-200" />
                </div>
              </div>

              <div onClick={() => setSelectedTab('vigenere')} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-brand-input/40 cursor-pointer transition-colors group">
                <main className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Vigenère Cipher</span>
                    <span className="text-[10px] bg-amber-50 dark:bg-brand-input border border-amber-100 dark:border-brand-border px-1.5 py-0.2 rounded font-mono text-amber-700 dark:text-amber-400 uppercase">Polyalphabetic</span>
                  </div>
                  <p className="text-xs text-gray-400">Repeatedly enciphers text letters aligning with indices of a keyword string.</p>
                </main>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-955/20 px-2 py-0.5 rounded">Medium</span>
                  <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors group-hover:translate-x-1 duration-200" />
                </div>
              </div>

              <div onClick={() => setSelectedTab('playfair')} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-brand-input/40 cursor-pointer transition-colors group">
                <main className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-gray-900 dark:text-white group-hover:text-indigo-650 dark:group-hover:text-indigo-405 transition-colors">Playfair Cipher</span>
                    <span className="text-[10px] bg-red-50 dark:bg-brand-input border border-red-100 dark:border-brand-border px-1.5 py-0.2 rounded font-mono text-red-650 dark:text-red-400 uppercase">Bigram Substitution</span>
                  </div>
                  <p className="text-xs text-gray-450 dark:text-gray-400 md:text-slate-400">Encodes combinations of double bigram letters on a 5x5 lookup keyboard grid.</p>
                </main>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-955/30 px-2 py-0.5 rounded">Hard</span>
                  <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors group-hover:translate-x-1 duration-200" />
                </div>
              </div>

            </div>
          </div>
        </motion.section>
      </motion.div>
    );
  }

  if (selectedTab === 'theory') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-8 max-w-4xl"
      >
        <motion.div variants={itemVariants} className="space-y-4">
          <h2 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            What is Classical Cryptography?
          </h2>
          <p className="text-gray-550 dark:text-gray-400 leading-relaxed font-sans">
            Cryptography, stemming from the Greek *kryptós* ("hidden") and *graphein* ("writing"), is the practice and study of techniques for secure communication in the presence of third parties called adversaries. In classical cryptology, operations were done **manually** or with simple mechanical devices. This separates it from modern cryptography, which strictly uses computers, keys millions of bits long, and complex mathematics like prime factorization.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card space-y-3">
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <KeySquare className="h-5 w-5 text-indigo-550" /> 1. Substitution Ciphers
            </h3>
            <p className="text-sm text-gray-550 dark:text-slate-400 leading-relaxed font-sans">
              Substitution ciphers keep the alphabetical position of elements the same, but convert individual units of plaintext (e.g. letters, bigrams, strings) into substitute characters based on a lookup shift.
            </p>
            <div className="text-xs font-mono p-3 bg-gray-50 dark:bg-brand-input rounded-lg text-gray-500 space-y-1 border border-gray-100 dark:border-brand-border">
              <div>plaintext : <span className="text-indigo-600 dark:text-indigo-400 font-bold">H E L L O</span></div>
              <div>ciphertext: <span className="text-emerald-600 dark:text-emerald-450 font-bold">K H O O R</span> (shift=3)</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card space-y-3">
            <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Shuffle className="h-5 w-5 text-emerald-500" /> 2. Transposition Ciphers
            </h3>
            <p className="text-sm text-gray-555 dark:text-slate-400 leading-relaxed font-sans">
              Transposition ciphers do not alter the identity of characters. Instead, they shift the physical positions of letters according to a systematic spatial rearrangement or grid design.
            </p>
            <div className="text-xs font-mono p-3 bg-gray-50 dark:bg-brand-input rounded-lg text-gray-500 space-y-1 border border-gray-100 dark:border-brand-border">
              <div>plaintext : <span className="text-indigo-605 dark:text-indigo-405 font-bold">H E L L O</span></div>
              <div>ciphertext: <span className="text-emerald-605 dark:text-emerald-450 font-bold font-mono">H L E O L</span> (zigzag transpose)</div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 dark:border-brand-border space-y-4">
          <h3 className="text-lg font-display font-bold text-indigo-900 dark:text-indigo-300">
            Kerckhoffs's Principle of Cryptography
          </h3>
          <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
            Formulated in 1883 by Auguste Kerckhoffs, this fundamental rule states: <span className="italic font-medium">"A cryptographic system should be secure even if everything about the system, except the key, is public knowledge."</span>
          </p>
          <p className="text-xs text-gray-400 leading-relaxed">
            For ciphers in this app (e.g. Caesar, Vigenère), anyone who knows the cipher is active can easily break it by trying all 26 possible Caesar key shifts (known as **Brute Force** attacks) or analyzing letter frequencies (**Frequency Analysis**). Thus, while historically pioneering, classical ciphers are no longer used for genuine cybersecurity.
          </p>
        </motion.div>
      </motion.div>
    );
  }

  if (selectedTab === 'how-to') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-8 max-w-4xl animate-none"
      >
        <motion.div variants={itemVariants} className="space-y-3">
          <h2 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            How do I use this website?
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Follow this simple three-step walkthrough to customize shift grids, track substitution patterns, and export outputs!
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          <div className="flex gap-4 p-5 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card">
            <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 font-mono font-bold text-sm select-none shrink-0">
              1
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-gray-900 dark:text-white">Choose a Cipher of Interest</h4>
              <p className="text-sm text-gray-550 dark:text-slate-400">Select any cipher from the left sidebar navigation menu (e.g., Caesar to learn shift mechanics, Rail Fence to understand transposition paths, or Playfair to explore symmetric matrices).</p>
            </div>
          </div>

          <div className="flex gap-4 p-5 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card">
            <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 font-mono font-bold text-sm select-none shrink-0">
              2
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-gray-900 dark:text-white">Configure Key and Plaintext</h4>
              <p className="text-sm text-gray-550 dark:text-slate-400">Adjust active shifts, change alphanumeric key strings, write custom plaintexts. The interactive visualizer computes changes immediately in real-time, displaying interactive trace step boxes.</p>
            </div>
          </div>

          <div className="flex gap-4 p-5 rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card">
            <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 font-mono font-bold text-sm select-none shrink-0">
              3
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-gray-900 dark:text-white">Interact With the Visualizer and Export</h4>
              <p className="text-sm text-gray-550 dark:text-slate-400">Examine the graphical alphabet rings or tables. Track specific letters on the zigzag boards, run diagnostic logs, and click "Export text file" to save your encrypted ciphertext to a local text file.</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return null;
}
