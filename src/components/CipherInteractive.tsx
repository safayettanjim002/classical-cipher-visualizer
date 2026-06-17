/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CipherId, VisualStep, EncryptionResult } from '../types';
import { 
  runEncryption, 
  runDecryption, 
  generatePlayfairMatrix,
  CIPHERS_METADATA as METADATA_CATALOG 
} from '../utils/ciphers';
import { 
  Download, 
  Layers, 
  Sliders, 
  BookOpen, 
  CheckCircle, 
  AlertCircle, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause,
  Key,
  ShieldAlert,
  ArrowRightLeft,
  Copy,
  Info
} from 'lucide-react';

interface CipherInteractiveProps {
  cipherId: CipherId;
}

export default function CipherInteractive({ cipherId }: CipherInteractiveProps) {
  const metadata = METADATA_CATALOG[cipherId];
  
  // App workspace states
  const [inputText, setInputText] = useState('EXPLORE CLASSICAL CRYPTOGRAPHY');
  const [caesarShift, setCaesarShift] = useState(3);
  const [vigenereKey, setVigenereKey] = useState('LEM');
  const [railFenceRails, setRailFenceRails] = useState(3);
  const [playfairKey, setPlayfairKey] = useState('MONARCHY');
  
  const [action, setAction] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [outputResult, setOutputResult] = useState<EncryptionResult>({ text: '', steps: [] });
  const [copied, setCopied] = useState(false);
  const [activeStepTab, setActiveStepTab] = useState(0);
  const [stepPlaybackRunning, setStepPlaybackRunning] = useState(false);

  // Sync inputs to defaults on select
  useEffect(() => {
    if (cipherId === 'caesar') {
      setInputText('JULIUS CAESAR WAS A GENERAL');
    } else if (cipherId === 'vigenere') {
      setInputText('ATTACK AT DAWN');
    } else if (cipherId === 'railfence') {
      setInputText('WE ARE DISCOVERED FLEE AT ONCE');
    } else if (cipherId === 'playfair') {
      setInputText('BALLOON');
    } else if (cipherId === 'rot13') {
      setInputText('SECRET SPOILER REVEALED IN THE FINALE');
    }
    setActiveStepTab(0);
    setStepPlaybackRunning(false);
  }, [cipherId]);

  // Recalculate encryption/decryption in real-time
  useEffect(() => {
    let result: EncryptionResult;
    const config: any = {};

    if (action === 'encrypt') {
      if (cipherId === 'caesar' || cipherId === 'rot13') {
        config.shift = cipherId === 'rot13' ? 13 : caesarShift;
      } else if (cipherId === 'vigenere') {
        config.key = vigenereKey || 'KEY';
      } else if (cipherId === 'railfence') {
        config.rails = railFenceRails || 3;
      } else if (cipherId === 'playfair') {
        config.key = playfairKey || 'SECRET';
      }
      result = runEncryption(cipherId, inputText, config);
    } else {
      if (cipherId === 'caesar' || cipherId === 'rot13') {
        config.shift = cipherId === 'rot13' ? 13 : caesarShift;
      } else if (cipherId === 'vigenere') {
        config.key = vigenereKey || 'KEY';
      } else if (cipherId === 'railfence') {
        config.rails = railFenceRails || 3;
      } else if (cipherId === 'playfair') {
        config.key = playfairKey || 'SECRET';
      }
      result = runDecryption(cipherId, inputText, config);
    }

    setOutputResult(result);
    // Reset stepper index if index out of bounds
    if (result.steps.length > 0 && activeStepTab >= result.steps.length) {
      setActiveStepTab(0);
    }
  }, [cipherId, inputText, caesarShift, vigenereKey, railFenceRails, playfairKey, action]);

  // Handle auto-playing visual steps
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (stepPlaybackRunning && outputResult.steps.length > 0) {
      interval = setInterval(() => {
        setActiveStepTab((prev) => (prev + 1) % outputResult.steps.length);
      }, 2000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [stepPlaybackRunning, outputResult.steps.length]);

  const copyToClipboard = () => {
    if (outputResult.text) {
      navigator.clipboard.writeText(outputResult.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExportToFile = () => {
    if (!outputResult.text) return;

    // Build elegant export payload with metadata logs
    const fileContent = `===========================================
CLASSICAL CIPHER DECK EXPORT
Cipher ID: ${cipherId.toUpperCase()}
Cipher Name: ${metadata.name}
Category: ${metadata.category}
Action Mode: ${action.toUpperCase()}
Key Parameter: ${
      cipherId === 'caesar' ? caesarShift :
      cipherId === 'rot13' ? '13' :
      cipherId === 'vigenere' ? vigenereKey :
      cipherId === 'railfence' ? railFenceRails :
      playfairKey
    }
Timestamp (ISO): ${new Date().toISOString()}
===========================================

INPUT PLAINTEXT/CIPHERTEXT:
${inputText}

OUTPUT TRANSLATION:
${outputResult.text}

===========================================
Step Trace logs:
${outputResult.steps.map(s => `[Step ${s.index + 1}] '${s.char}' -> '${s.processed}' : ${s.explanation}`).join('\n')}
===========================================
`;

    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cipher-${cipherId}-${action}-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Helper alphabet list for slider visualizing
  const standardAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // active highlighted step details
  const currentStep = outputResult.steps[activeStepTab];

  return (
    <div className="space-y-8 fade-in">
      
      {/* 1. CIPHER META & DOCUMENT CARD */}
      <section className="relative overflow-hidden rounded-2xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card p-6 md:p-8 shadow-xs">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-505/5 dark:bg-indigo-505/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wide px-2.5 py-1 rounded bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900 text-indigo-650 dark:text-indigo-400">
              {metadata.category}
            </span>
            <span className="inline-flex items-center text-xs font-mono px-2.5 py-1 rounded bg-gray-100 dark:bg-gray-900 text-gray-500">
              Security Level: <strong className={`ml-1 ${metadata.security === 'Medium' ? 'text-amber-500' : 'text-rose-500'}`}>{metadata.security}</strong>
            </span>
            <span className="inline-flex items-center text-xs font-mono px-2.5 py-1 rounded bg-gray-100 dark:bg-gray-900 text-gray-500">
              Year Raised: <strong className="ml-1 text-gray-700 dark:text-gray-300">{metadata.year}</strong>
            </span>
          </div>

          <h2 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            {metadata.name}
          </h2>

          <p className="text-sm text-gray-505 dark:text-gray-400 leading-relaxed font-sans">
            {metadata.history}
          </p>

          <div className="pt-2 border-t border-gray-100 dark:border-brand-border flex items-start gap-2.5">
            <Info className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold">Working Technique</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{metadata.workingPrinciple}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE ENCRYPT / DECRYPT WORKSPACE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Sidebar Column - Settings & Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card rounded-xl p-5 space-y-6">
            
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-brand-border pb-3">
              <span className="font-display font-bold text-gray-950 dark:text-white flex items-center gap-2">
                <Sliders className="h-4.5 w-4.5 text-indigo-650" /> Configuration
              </span>
              
              <div className="flex bg-gray-50 dark:bg-brand-input border border-gray-200 dark:border-brand-border rounded-xl p-1 gap-1">
                <button
                  onClick={() => setAction('encrypt')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg text-center transition-all cursor-pointer ${
                    action === 'encrypt'
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-500 hover:text-gray-800 dark:hover:text-white'
                  }`}
                >
                  Encrypt
                </button>
                <button
                  onClick={() => setAction('decrypt')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg text-center transition-all cursor-pointer ${
                    action === 'decrypt'
                      ? 'bg-indigo-650 text-white'
                      : 'text-gray-505 hover:text-gray-800 dark:hover:text-white'
                  }`}
                >
                  Decrypt
                </button>
              </div>
            </div>

            {/* DYNAMIC CONFIG INPUTS BASED ON CIPHER TYPE */}
            <div className="space-y-4">
              {/* Caesar cipher shifts */}
              {cipherId === 'caesar' && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-gray-500">
                    <label htmlFor="caesar-shift-slider" className="font-bold uppercase">Shift Value</label>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">Shift: +{caesarShift}</span>
                  </div>
                  <input
                    type="range"
                    id="caesar-shift-slider"
                    min="1"
                    max="25"
                    value={caesarShift}
                    onChange={(e) => setCaesarShift(Number(e.target.value))}
                    className="w-full accent-indigo-650 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>A &rarr; B (+1)</span>
                    <span>A &rarr; Z (+25)</span>
                  </div>
                </div>
              )}

              {/* ROT13 Lock Status */}
              {cipherId === 'rot13' && (
                <div className="p-3.5 rounded-xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 font-mono text-xs text-gray-500 space-y-1">
                  <span className="font-bold text-indigo-755 dark:text-indigo-300">ROTIPPED LOCK (SHIFT=13)</span>
                  <p className="text-[11px] leading-relaxed">Rot13 locks translation mechanics at an offset of exactly half the alphabets (13). It is completely symmetric.</p>
                </div>
              )}

              {/* Vigenere String Key */}
              {cipherId === 'vigenere' && (
                <div className="space-y-2 select-none">
                  <label htmlFor="vigenere-key-input" className="text-xs font-mono text-gray-500 font-bold uppercase block">Keyword string</label>
                  <div className="relative">
                    <input
                      type="text"
                      id="vigenere-key-input"
                      value={vigenereKey}
                      onChange={(e) => setVigenereKey(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                      placeholder="e.g. SECRET"
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-sm text-gray-800 dark:text-white font-mono uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <Key className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
                  </div>
                  <p className="text-[10px] text-gray-400 font-mono">Alphabetic letters only. Symbols and spaces are removed.</p>
                </div>
              )}

              {/* Railfence Rails Count */}
              {cipherId === 'railfence' && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label htmlFor="railfence-rails-input" className="text-xs font-mono text-gray-500 font-bold uppercase">Rails Count (Rows)</label>
                    <span className="text-xs font-mono font-bold text-indigo-605 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded">{railFenceRails} Rails</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setRailFenceRails(Math.max(2, railFenceRails - 1))}
                      className="px-3.5 py-1.5 border border-gray-205 dark:border-gray-800 hover:bg-gray-55 dark:hover:bg-gray-900 rounded-lg text-sm text-gray-800 dark:text-white transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      id="railfence-rails-input"
                      min="2"
                      max="10"
                      value={railFenceRails}
                      onChange={(e) => setRailFenceRails(Math.max(2, Math.min(10, Number(e.target.value))))}
                      className="flex-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-1.5 text-center text-sm font-mono text-gray-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <button
                      onClick={() => setRailFenceRails(Math.min(10, railFenceRails + 1))}
                      className="px-3.5 py-1.5 border border-gray-205 dark:border-gray-800 hover:bg-gray-55 dark:hover:bg-gray-900 rounded-lg text-sm text-gray-800 dark:text-white transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-400 font-mono">Define standard heights of zigzag paths. Min 2, Max 10.</p>
                </div>
              )}

              {/* Playfair 5x5 Key Matrix */}
              {cipherId === 'playfair' && (
                <div className="space-y-2">
                  <label htmlFor="playfair-key-input" className="text-xs font-mono text-gray-500 font-bold uppercase block">Playfair Key Matrix</label>
                  <div className="relative">
                    <input
                      type="text"
                      id="playfair-key-input"
                      value={playfairKey}
                      onChange={(e) => setPlayfairKey(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                      placeholder="e.g. PLAYFAIR"
                      className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 text-sm text-gray-850 dark:text-white font-mono uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                    <Key className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
                  </div>
                  <p className="text-[10px] text-gray-450 leading-relaxed font-mono">This key forms the indices of the 5x5 lookup grid workspace, replacing J with I.</p>
                </div>
              )}

              {/* Plaintext Area */}
              <div className="space-y-1.5 pt-3 border-t border-gray-100 dark:border-gray-900">
                <label htmlFor="workspace-input-text" className="text-xs font-mono text-gray-500 font-bold uppercase block">
                  {action === 'encrypt' ? 'Input Plaintext' : 'Input Ciphertext'}
                </label>
                <textarea
                  id="workspace-input-text"
                  rows={4}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Write your text to ${action} here...`}
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-205 dark:border-gray-800 text-sm text-gray-850 dark:text-white rounded-xl px-3.5 py-3 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none leading-relaxed"
                />
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                  <span>Characters: {inputText.length}</span>
                  <span>Alphabetical Only</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Right Output Column - Logs & Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card rounded-xl p-5 space-y-4">
            
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-brand-border pb-3">
              <span className="font-display font-bold text-gray-950 dark:text-white flex items-center gap-2">
                <Layers className="h-4.5 w-4.5 text-emerald-500" /> Complete Workspace Output
              </span>
              
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  disabled={!outputResult.text}
                  className="p-2 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-indigo-950/20 text-gray-500 hover:text-gray-800 dark:hover:text-indigo-400 disabled:opacity-50 transition-colors cursor-pointer"
                  title="Copy output text"
                >
                  <Copy className="h-4 w-4" />
                </button>
                <button
                  onClick={handleExportToFile}
                  disabled={!outputResult.text}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 dark:border-gray-800 rounded-lg text-xs font-semibold text-gray-650 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-indigo-950/20 disabled:opacity-50 transition-all cursor-pointer"
                  title="Export results"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              
              {/* Copied visual feedback alert */}
              {copied && (
                <div className="p-2.5 rounded-xl bg-green-50 dark:bg-green-950/30 font-mono text-[11px] text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  <span>Text copied to clipboards successfully!</span>
                </div>
              )}

              {/* Translation Text area */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider font-bold">
                  {action === 'encrypt' ? 'Output Ciphertext' : 'Plaintext Restored'}
                </span>
                <div className="w-full min-h-[110px] bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 font-mono text-sm dark:text-white select-all whitespace-pre-wrap break-all leading-relaxed relative">
                  {outputResult.text ? outputResult.text : (
                    <span className="text-gray-400 italic">No letters produced yet. Adjust inputs.</span>
                  )}
                </div>
              </div>

              {/* Warning on Playfair decryptions displaying padding */}
              {cipherId === 'playfair' && action === 'decrypt' && (
                <div className="flex gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10 dark:border-amber-900/50 text-[10px] text-gray-500/90 leading-normal">
                  <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
                  <p>Playfair operates on pairs. Decrypted results naturally retain filler letter "X" buffers inserted when processing duplicates or odd lengths. This is standard textbook behavior!</p>
                </div>
              )}

            </div>

          </div>
        </div>

      </section>

      {/* 3. DIAGNOSTIC STEP-BY-STEP PLAYER */}
      {outputResult.steps.length > 0 && (
        <section className="border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card rounded-xl p-6 space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-brand-border pb-3">
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-gray-900 dark:text-white text-lg flex items-center gap-2">
                <ArrowRightLeft className="h-5 w-5 text-indigo-505" /> Step-by-Step Diagnostic Player
              </h3>
              <p className="text-xs text-gray-400">Step through the classical cryptographic logic letter-by-letter in real-time.</p>
            </div>

            {/* Stepper controls */}
            <div className="flex items-center gap-2 self-start font-mono text-xs">
              <button
                onClick={() => setStepPlaybackRunning(!stepPlaybackRunning)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  stepPlaybackRunning 
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-955/40 dark:text-amber-400' 
                    : 'bg-indigo-650 text-white'
                }`}
              >
                {stepPlaybackRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{stepPlaybackRunning ? 'Pause autoplay' : 'Autoplay'}</span>
              </button>

              <div className="flex border border-gray-200 dark:border-gray-800 rounded-lg p-0.5 ml-1">
                <button
                  onClick={() => {
                    setStepPlaybackRunning(false);
                    setActiveStepTab((prev) => (prev - 1 + outputResult.steps.length) % outputResult.steps.length);
                  }}
                  className="p-1 px-1.5 text-gray-500 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-900 rounded cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 py-1 text-gray-650 dark:text-gray-300 font-bold select-none h-6 flex items-center justify-center">
                  {activeStepTab + 1} / {outputResult.steps.length}
                </span>
                <button
                  onClick={() => {
                    setStepPlaybackRunning(false);
                    setActiveStepTab((prev) => (prev + 1) % outputResult.steps.length);
                  }}
                  className="p-1 px-1.5 text-gray-500 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-900 rounded cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Visual description bubble */}
            <div className="md:col-span-4 p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/60 flex flex-col gap-3 min-h-[140px] justify-center">
              <div className="text-xs font-mono text-indigo-755 dark:text-indigo-400 font-bold uppercase tracking-widest">
                Active Step #{activeStepTab + 1}
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-3xl font-display font-black text-gray-400 font-mono">"{currentStep?.char}"</div>
                <div className="p-1 bg-indigo-100 dark:bg-indigo-900 rounded-lg text-indigo-650 text-xs font-bold">&rarr;</div>
                <div className="text-3xl font-display font-black text-emerald-500 font-mono">"{currentStep?.processed}"</div>
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400 font-mono leading-relaxed bg-white dark:bg-gray-950/40 p-2.5 rounded-lg border border-gray-150 dark:border-gray-900 mt-1">
                {currentStep?.explanation}
              </div>
            </div>

            {/* Visualizer output tracks */}
            <div className="md:col-span-8 overflow-x-auto py-2 flex gap-1 bg-gray-50 dark:bg-gray-900/30 p-4 rounded-2xl border border-gray-200 dark:border-gray-905">
              {outputResult.steps.map((step, idx) => {
                const isActive = idx === activeStepTab;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setStepPlaybackRunning(false);
                      setActiveStepTab(idx);
                    }}
                    className={`flex flex-col items-center justify-center p-2 rounded-lg font-mono text-xs cursor-pointer select-none transition-all duration-200 shrink-0 w-11 ${
                      isActive 
                        ? 'bg-indigo-605 text-white border-2 border-indigo-500 font-bold shadow-md scale-108'
                        : 'bg-white dark:bg-gray-900 border border-gray-202 dark:border-gray-805 text-gray-500 hover:border-gray-300 dark:hover:border-gray-700'
                    }`}
                  >
                    <span className="text-[10px] text-gray-400 mb-1">#{idx + 1}</span>
                    <span className="text-sm border-b border-gray-100 dark:border-gray-800 pb-1 w-full text-center block font-black">{step.char === ' ' ? '␣' : step.char}</span>
                    <span className="text-sm pt-1 font-bold block text-emerald-500 dark:text-emerald-400">{step.processed === ' ' ? '␣' : step.processed}</span>
                  </button>
                );
              })}
            </div>

          </div>

        </section>
      )}

      {/* 4. HIGHLY DESIGNED VISUALIZATION AREA */}
      <section className="border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card rounded-xl p-6 space-y-6">
        
        <div className="border-b border-gray-100 dark:border-brand-border pb-3">
          <h3 className="font-display font-extrabold text-gray-900 dark:text-white text-lg flex items-center gap-2">
            <Layers className="h-5 w-5 text-indigo-505" /> Graphical Mechanics Simulator
          </h3>
          <p className="text-xs text-gray-400">Visualize spatial transformations and mathematical grids in real-time.</p>
        </div>

        {/* 4a. CAESAR & ROT13 SHIFT BANDS */}
        {(cipherId === 'caesar' || cipherId === 'rot13') && (
          <div className="space-y-6 flex flex-col justify-center items-center py-4">
            
            {/* Visual slider ribbons */}
            <div className="w-full max-w-2xl space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Plaintext Alphabet Index Row</span>
                <div className="flex overflow-x-auto pb-1 gap-1 leading-none">
                  {standardAlphabet.map((letter) => {
                    const stepChar = currentStep?.char?.toUpperCase();
                    const isSelected = stepChar === letter;
                    return (
                      <div
                        key={letter}
                        className={`flex-1 text-center font-mono py-2 px-1 rounded-md text-xs border shrink-0 min-w-8 ${
                          isSelected 
                            ? 'bg-indigo-650 text-white font-bold border-indigo-500 scale-105 shadow-md'
                            : 'bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-450 border-gray-202 dark:border-gray-800'
                        }`}
                      >
                        <div>{letter}</div>
                        <div className="text-[8px] opacity-60 mt-1">{(letter.charCodeAt(0) - 65)}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Offset Visual Cipher alphabets */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Shifted Ciphertext Alphabet Row</span>
                <div className="flex overflow-x-auto pb-1 gap-1 leading-none">
                  {standardAlphabet.map((letter, idx) => {
                    const activeShiftValue = cipherId === 'rot13' ? 13 : caesarShift;
                    const shiftedIdx = (idx + activeShiftValue) % 26;
                    const shiftedLetter = standardAlphabet[shiftedIdx];
                    
                    const stepProcessed = currentStep?.processed?.toUpperCase();
                    const isSelected = stepProcessed === shiftedLetter;
                    return (
                      <div
                        key={letter}
                        className={`flex-1 text-center font-mono py-2 px-1 rounded-md text-xs border shrink-0 min-w-8 transition-colors duration-300 ${
                          isSelected
                            ? 'bg-emerald-500 text-white font-bold border-emerald-400 scale-105 shadow-md'
                            : 'bg-indigo-500/5 text-indigo-650 dark:text-indigo-400 border-indigo-150 dark:border-indigo-950'
                        }`}
                      >
                        <div>{shiftedLetter}</div>
                        <div className="text-[8px] opacity-60 mt-1">{shiftedIdx}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-405 leading-relaxed text-center font-mono max-w-md">
              Each plain letter directly substitutes to the letter offset row below it. Autoplay steps to observe index movements.
            </p>

          </div>
        )}

        {/* 4b. VIGENERE TABLE VIEWER INTERCEPT */}
        {cipherId === 'vigenere' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50 dark:bg-gray-900/40 p-4 rounded-xl border border-gray-150 dark:border-gray-905">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-605 dark:text-indigo-400 block">Tabula Recta Look-Up Intersections</span>
                <p className="text-[11px] text-gray-400 font-mono">
                  Rows represent key letter index offsets; columns represent plaintext letters.
                </p>
              </div>

              {/* Locator output parameters */}
              {currentStep?.meta && (
                <div className="flex gap-4 font-mono text-xs bg-white dark:bg-gray-950 p-2.5 rounded-lg border border-gray-150 dark:border-gray-900 shrink-0">
                  <div>
                    <span className="text-zinc-500">PLAIN COL:</span> <strong className="text-indigo-650 dark:text-indigo-455">"{currentStep.char}"</strong>
                  </div>
                  <div>
                    <span className="text-zinc-500">KEY ROW:</span> <strong className="text-indigo-650 dark:text-indigo-455">"{currentStep.meta.keyChar}" (shift +{currentStep.meta.shift})</strong>
                  </div>
                  <div>
                    <span className="text-zinc-500">RESULT:</span> <strong className="text-emerald-500">"{currentStep.processed}"</strong>
                  </div>
                </div>
              )}
            </div>

            {/* Crosshair table visualizer (compact representation showing cross sections) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Detailed intersecting formula card */}
              <div className="p-5 rounded-2xl border border-indigo-100 dark:border-indigo-950 bg-white dark:bg-gray-950 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold">Mathematical Model</h4>
                
                {currentStep?.meta ? (
                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-901">
                      <span className="text-gray-400">Formula:</span> 
                      <span className="font-bold text-gray-800 dark:text-white">C[i] = (P[i] + K[i]) % 26</span>
                    </div>

                    <div className="space-y-1.5 p-1 text-[11px] text-gray-500">
                      <div className="flex justify-between">
                        <span>Plaintext (P) letter "{currentStep.char}":</span> 
                        <strong className="text-gray-700 dark:text-gray-300">{currentStep.meta.originalCode}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Key letter "{currentStep.meta.keyChar}" (K offset):</span> 
                        <strong className="text-gray-700 dark:text-gray-300">+{currentStep.meta.shift}</strong>
                      </div>
                      <div className="flex justify-between text-emerald-500 font-bold border-t border-gray-100 dark:border-gray-800 pt-1">
                        <span>Result Code [(val) % 26]:</span> 
                        <span>{currentStep.meta.newCode} &rarr; "{currentStep.processed}"</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-gray-400 italic">Autoplay or step to a letter step above to analyze cross sections.</div>
                )}
              </div>

              {/* Miniature Tabula Recta viewport */}
              <div className="p-5 rounded-2xl border border-gray-150 dark:border-gray-900 bg-gray-50 dark:bg-gray-900 space-y-3 font-mono text-[11px]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold mb-1">Intersection Grid</h4>
                {currentStep?.meta ? (
                  <div className="space-y-2 leading-none p-1.5 bg-white dark:bg-gray-950 rounded-xl border border-gray-150 dark:border-gray-900">
                    <div className="flex justify-between text-gray-400 border-b border-gray-50 dark:border-gray-900 pb-1.5">
                      <span>Column (Plaintext)</span>
                      <span className="font-bold text-indigo-650 dark:text-indigo-400">col: "{currentStep.char}"</span>
                    </div>
                    <div className="flex justify-between text-gray-400 border-b border-gray-50 dark:border-gray-900 pb-1.5">
                      <span>Row (Key letter offset)</span>
                      <span className="font-bold text-indigo-650 dark:text-indigo-400">row: "{currentStep.meta.keyChar}"</span>
                    </div>
                    <div className="flex justify-between text-emerald-500 font-bold pt-1">
                      <span>Interception point</span>
                      <span className="bg-emerald-500/10 px-2 py-0.5 rounded">char: "{currentStep.processed}"</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-gray-400 italic">No segment loaded. Step through elements.</div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* 4c. RAIL FENCE ZIGZAG GRID BOARD */}
        {cipherId === 'railfence' && (
          <div className="space-y-6 overflow-x-auto pb-2">
            
            <div className="bg-indigo-50/20 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900 flex justify-between gap-4 font-mono text-xs text-gray-500">
              <div>
                <span>Zigzag Board representation: Height = </span> <strong className="text-indigo-605 dark:text-indigo-400">{railFenceRails} Rails</strong>
              </div>
              {currentStep?.meta && (
                <div>
                  <span>ACTIVE: </span> <strong className="text-indigo-605 dark:text-indigo-400">"{currentStep.char}" at Rail {currentStep.meta.rail}, Col {currentStep.meta.column}</strong>
                </div>
              )}
            </div>

            {currentStep?.meta?.gridCoordinates ? (
              <div className="p-6 rounded-2xl bg-white dark:bg-gray-950 border border-gray-150 dark:border-gray-900 space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block mb-3 font-bold">Zigzag Path visualization</p>
                
                <div className="space-y-1.5 min-w-[500px]">
                  {currentStep.meta.gridCoordinates.map((railRow: string[], rIdx: number) => {
                    const isActiveRow = currentStep?.meta?.rail === rIdx;
                    return (
                      <div key={rIdx} className="flex gap-1.5 items-center">
                        {/* Rail heading indicator */}
                        <div className={`w-14 font-mono text-[10px] shrink-0 font-bold p-1 rounded-md ${
                          isActiveRow 
                            ? 'bg-indigo-500 text-white' 
                            : 'bg-gray-100 dark:bg-gray-900 text-gray-450'
                        }`}>
                          Rail {rIdx} &rarr;
                        </div>

                        {/* Zigzag cells */}
                        <div className="flex-1 flex gap-1 font-mono text-xs">
                          {railRow.map((cellChar: string, cIdx: number) => {
                            const isCellActive = cellChar !== '';
                            const isExactSelected = currentStep?.meta?.rail === rIdx && currentStep?.meta?.column === cIdx;
                            
                            return (
                              <div
                                key={cIdx}
                                className={`h-8 w-8 rounded-md flex items-center justify-center font-bold text-center border shrink-0 ${
                                  isExactSelected
                                    ? 'bg-emerald-500 text-white border-emerald-450 scale-110 shadow-md ring-2 ring-emerald-300'
                                    : isCellActive
                                      ? 'bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900'
                                      : 'bg-gray-50/50 dark:bg-gray-900/20 text-transparent border-gray-100 dark:border-gray-950'
                                }`}
                              >
                                {cellChar || '.'}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 flex justify-center text-xs font-mono text-gray-400 italic">
                Step-by-step diagnostic player is required to calculate spatial rails.
              </div>
            )}

            <p className="text-xs text-gray-400 leading-normal font-mono max-w-lg">
              Text letters lay diagonally downwards and bounce upwards continuously. Cipher output reads rail strings from left to right sequentially.
            </p>

          </div>
        )}

        {/* 4d. PLAYFAIR 5X5 GRID MATRIX */}
        {cipherId === 'playfair' && (
          <div className="space-y-6">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50 dark:bg-gray-900/40 p-4 rounded-xl border border-gray-150 dark:border-gray-905">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-605 dark:text-indigo-400 block">5x5 Playfair Cell Layout Matrix</span>
                <p className="text-[11px] text-gray-400 font-mono">
                  Characters J are merged into the I index cell space.
                </p>
              </div>

              {/* Active elements locator */}
              {currentStep?.meta && (
                <div className="flex gap-4 font-mono text-xs bg-white dark:bg-gray-950 p-2.5 rounded-lg border border-gray-150 dark:border-gray-900 shrink-0">
                  <div>
                    <span className="text-zinc-500">PAIR:</span> <strong className="text-indigo-605 dark:text-indigo-455">"{currentStep.char}"</strong>
                  </div>
                  <div>
                    <span className="text-zinc-500">SUB VALUE:</span> <strong className="text-emerald-500">"{currentStep.processed}"</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Actual computed 5x5 layout matrix element */}
              <div className="p-6 rounded-2xl border border-gray-205 dark:border-gray-900 bg-white dark:bg-gray-950 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold block mb-1">Matrix Coordinate lookup spaces</span>
                
                <div className="grid grid-cols-5 gap-2 max-w-[280px] mx-auto font-mono text-base">
                  {generatePlayfairMatrix(playfairKey).map((rowArr: string[], rIdx: number) => {
                    return rowArr.map((cellVal: string, cIdx: number) => {
                      // Check if cell is active in the current step bigram
                      const isPos1 = currentStep?.meta?.pos1?.r === rIdx && currentStep?.meta?.pos1?.c === cIdx;
                      const isPos2 = currentStep?.meta?.pos2?.r === rIdx && currentStep?.meta?.pos2?.c === cIdx;
                      const activeInBigram = isPos1 || isPos2;

                      return (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          className={`h-11 w-11 rounded-lg flex flex-col items-center justify-center border font-bold text-center transition-all duration-300 relative ${
                            isPos1
                              ? 'bg-indigo-655 text-white border-indigo-500 scale-108 shadow-md ring-2 ring-indigo-200'
                              : isPos2
                                ? 'bg-indigo-655 text-white border-indigo-500 scale-108 shadow-md ring-2 ring-indigo-200'
                                : 'bg-gray-50/50 dark:bg-gray-900/30 text-gray-700 dark:text-gray-305 border-gray-150 dark:border-gray-850'
                          }`}
                        >
                          <span className="text-xs">{cellVal}</span>
                          <span className="text-[8px] opacity-40 absolute bottom-0.5 right-1">{rIdx},{cIdx}</span>
                        </div>
                      );
                    });
                  })}
                </div>
              </div>

              {/* Dynamic steps detail description */}
              <div className="p-5 rounded-2xl bg-gray-50/60 dark:bg-gray-900/50 border border-gray-150 dark:border-gray-900 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold block">Bigram Transformation Logic</span>
                
                {currentStep?.meta ? (
                  <div className="space-y-4 leading-relaxed font-mono text-xs">
                    <div className="space-y-1 p-2.5 bg-white dark:bg-gray-950 rounded-xl border border-gray-150 dark:border-gray-900 text-[11px] text-gray-500">
                      <div>Pair coordinates:</div>
                      <div className="font-bold flex items-center gap-1.5 text-gray-800 dark:text-white mt-1">
                        <span>"{currentStep.meta.pair[0]}" &rarr; ({currentStep.meta.pos1.r}, {currentStep.meta.pos1.c})</span>
                        <span>|</span>
                        <span>"{currentStep.meta.pair[1]}" &rarr; ({currentStep.meta.pos2.r}, {currentStep.meta.pos2.c})</span>
                      </div>
                    </div>

                    <div className="space-y-2 p-1 text-[11px] text-gray-500">
                      <div className="font-bold text-indigo-650 dark:text-indigo-400">
                        {currentStep.meta.ruleType === 'row' && 'SAME ROW RULE APPLIED:'}
                        {currentStep.meta.ruleType === 'col' && 'SAME COLUMN RULE APPLIED:'}
                        {currentStep.meta.ruleType === 'rect' && 'RECTANGLE INTERSECT RULE APPLIED:'}
                      </div>
                      
                      <p className="text-[11px] leading-relaxed">
                        {currentStep.meta.ruleType === 'row' && 'Both letter positions exist on row number ' + currentStep.meta.pos1.r + '. They substitute to the cell immediately to their right, wrapping around indexes where needed.'}
                        {currentStep.meta.ruleType === 'col' && 'Both letter positions exist on column number ' + currentStep.meta.pos1.c + '. They substitute to the cells immediately below them (downwards index), wrapping around indices where needed.'}
                        {currentStep.meta.ruleType === 'rect' && 'Positions form a rectangle bounds. They swap horizontal column coordinates, replacing indexes with same-row corners.'}
                      </p>
                      
                      <div className="mt-2 text-emerald-500 font-black">
                        Result: "{currentStep.meta.pair}" &rarr; "{currentStep.processed || currentStep.meta.processedPair}"
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-gray-400 italic font-mono leading-relaxed">Step through or autoplay the bigram player above to evaluate the exact cellular coordinate transformation path.</div>
                )}
              </div>

            </div>

          </div>
        )}

      </section>

    </div>
  );
}
