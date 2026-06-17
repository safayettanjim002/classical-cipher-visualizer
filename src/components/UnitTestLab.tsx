/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { runTestSuite, TestSummary, CIPHER_TEST_SUITES } from '../utils/cipherTests';
import { CipherTestSuite, CipherId } from '../types';
import { Play, CheckCircle2, XCircle, Beaker, Terminal, Code, Cpu, Plus, Sparkles, RefreshCw } from 'lucide-react';
import { runEncryption, runDecryption } from '../utils/ciphers';

export default function UnitTestLab() {
  const [suiteResults, setSuiteResults] = useState<CipherTestSuite[]>([]);
  const [summary, setSummary] = useState<TestSummary>({ passed: 0, failed: 0, total: 0, durationMs: 0 });
  const [running, setRunning] = useState(false);
  
  // Custom interactive test lab state
  const [customCipherId, setCustomCipherId] = useState<CipherId>('caesar');
  const [customAction, setCustomAction] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [customInput, setCustomInput] = useState('INTERACTIVE TEST RUNNER');
  const [customKey, setCustomKey] = useState('3');
  const [customExpected, setCustomExpected] = useState('LQWHUDFWLYH WHVW UXQQHU');
  const [customActual, setCustomActual] = useState('');
  const [customPassed, setCustomPassed] = useState<boolean | null>(null);

  // Auto-run on mount
  useEffect(() => {
    executeSuite();
  }, []);

  const executeSuite = () => {
    setRunning(true);
    setTimeout(() => {
      const results = runTestSuite();
      setSuiteResults(results.suites);
      setSummary(results.summary);
      setRunning(false);
    }, 450); // slight delay for beautiful simulation feel
  };

  const handleVerifyCustom = () => {
    let resultText = '';
    const cleanKeyStr = String(customKey);
    
    if (customAction === 'encrypt') {
      const config: any = {};
      if (customCipherId === 'caesar' || customCipherId === 'rot13') config.shift = Number(customKey) || 3;
      if (customCipherId === 'railfence') config.rails = Number(customKey) || 3;
      if (customCipherId === 'vigenere' || customCipherId === 'playfair') config.key = customKey;

      resultText = runEncryption(customCipherId, customInput, config).text;
    } else {
      const config: any = {};
      if (customCipherId === 'caesar' || customCipherId === 'rot13') config.shift = Number(customKey) || 3;
      if (customCipherId === 'railfence') config.rails = Number(customKey) || 3;
      if (customCipherId === 'vigenere' || customCipherId === 'playfair') config.key = customKey;
      
      resultText = runDecryption(customCipherId, customInput, config).text;
    }

    setCustomActual(resultText);
    setCustomPassed(resultText.trim() === customExpected.trim());
  };

  // Adjust placeholder suggestions based on selected custom cipher
  useEffect(() => {
    if (customCipherId === 'rot13') {
      setCustomKey('13');
      if (customAction === 'encrypt') {
        setCustomExpected('VAGRENPGVIR GRFG EHARE');
      } else {
        setCustomExpected('INTERACTIVE TEST RUNNER');
      }
    } else if (customCipherId === 'caesar') {
      setCustomKey('3');
      if (customAction === 'encrypt') {
        setCustomExpected('LQWHUDFWLYH WHVW UXQQHU');
      } else {
        setCustomExpected('FASBOMZQSBS QBPQ ORKKBOM');
      }
    } else if (customCipherId === 'vigenere') {
      setCustomKey('KEY');
      setCustomExpected('SROIPEGTMZI XOSD PYXROB');
    } else if (customCipherId === 'railfence') {
      setCustomKey('3');
      setCustomExpected('ITCT RRNEATVEN ST UEAIU O');
    } else if (customCipherId === 'playfair') {
      setCustomKey('SECRETKEY');
      setCustomExpected('KPYWIDCYMZKWYKWPYWGZIV'); // Playfair strips spaces and capitalizes
    }
    setCustomActual('');
    setCustomPassed(null);
  }, [customCipherId, customAction, customInput]);

  return (
    <div id="unit-test-container" className="space-y-8 fade-in">
      
      {/* HEADER SECTION */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-900 pb-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Cpu className="h-6 w-6 text-emerald-500" />
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
              Cryptographic Assertion Lab
            </h2>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            A comprehensive suite of local unit tests verifying encoding boundaries, cipher edge-states, key transformations, and alphabetic wrap behaviors.
          </p>
        </div>
        
        <button
          onClick={executeSuite}
          disabled={running}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 transition-all cursor-pointer shadow-xs self-start"
        >
          <RefreshCw className={`h-4 w-4 ${running ? 'animate-spin' : ''}`} />
          <span>Execute Test Suite</span>
        </button>
      </section>

      {/* DASHBOARD STATS */}
      <section className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card relative overflow-hidden">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold mb-1">Status</div>
          <div className="text-2xl font-display font-black text-gray-950 dark:text-white flex items-center gap-2">
            {running ? (
              <span className="text-gray-400">Running...</span>
            ) : summary.failed === 0 && summary.passed > 0 ? (
              <span className="text-emerald-500">All Passed</span>
            ) : (
              <span className="text-rose-500">Failing</span>
            )}
          </div>
        </div>

        <div className="p-5 rounded-xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold mb-1">Test Assertions</div>
          <div className="text-3xl font-display font-bold text-gray-900 dark:text-white font-mono">
            {summary.passed} <span className="text-base text-gray-400">/ {summary.total}</span>
          </div>
        </div>

        <div className="p-5 rounded-xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold mb-1">Success Rate</div>
          <div className="text-3xl font-display font-bold text-emerald-500 font-mono">
            {summary.total > 0 ? Math.round((summary.passed / summary.total) * 100) : 0}%
          </div>
        </div>

        <div className="p-5 rounded-xl border border-gray-150 dark:border-brand-border bg-white dark:bg-brand-card">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold mb-1">Execution Speed</div>
          <div className="text-3xl font-display font-bold text-indigo-505 font-mono">
            {summary.durationMs} <span className="text-base text-gray-400">ms</span>
          </div>
        </div>

      </section>

      {/* DETAILED SUITE LOGS */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Unit Test Assertion Trees */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-gray-950 dark:text-white text-lg">Test Suite Breakdowns</h3>
            <span className="text-xs font-mono text-gray-400">{suiteResults.length} Suites Loaded</span>
          </div>

          <div className="space-y-4">
            {suiteResults.map((suite, sIdx) => {
              const suitePassed = suite.tests.every(t => t.passed);
              return (
                <div key={suite.cipherId} className="border border-gray-200 dark:border-gray-900 rounded-2xl bg-white dark:bg-gray-950 overflow-hidden">
                  
                  {/* Suite Accordion Head */}
                  <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-900 flex justify-between items-center bg-gray-50 dark:bg-gray-900/30">
                    <div className="flex items-center gap-2">
                      {suitePassed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-rose-500" />
                      )}
                      <div>
                        <span className="font-display font-bold text-sm text-gray-900 dark:text-white">{suite.cipherName} Suite</span>
                        <div className="text-[10px] text-gray-400 font-mono">DESC: /src/utils/ciphers.ts &rarr; {suite.cipherId}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-gray-200/55 dark:bg-gray-900 text-gray-500">
                      {suite.tests.filter(t => t.passed).length}/{suite.tests.length} OK
                    </span>
                  </div>

                  {/* Assertion Nodes */}
                  <div className="divide-y divide-gray-150 dark:divide-gray-900">
                    {suite.tests.map((test, tIdx) => (
                      <div key={tIdx} className="p-4 space-y-2 hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-colors">
                        <div className="flex justify-between items-start gap-4">
                          <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{test.name}</span>
                          <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded uppercase ${
                            test.passed 
                              ? 'bg-green-150 text-green-700 dark:bg-green-950/40 dark:text-green-400'
                              : 'bg-rose-150 text-rose-700 dark:bg-rose-955/40 dark:text-rose-455'
                          }`}>
                            {test.passed ? 'pass' : 'fail'}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] bg-gray-50 dark:bg-gray-900/50 p-2.5 rounded-lg border border-gray-100 dark:border-gray-900/40 font-mono">
                          <div className="space-y-0.5">
                            <div className="text-gray-400"><span className="text-zinc-500">INPUT:</span> "{test.input}"</div>
                            <div className="text-gray-400"><span className="text-zinc-500">PARAM:</span> {JSON.stringify(test.key)} | <span className="uppercase text-indigo-500">{test.action}</span></div>
                          </div>
                          <div className="space-y-0.5 border-t sm:border-t-0 sm:border-l border-gray-200 dark:border-gray-800 pt-1.5 sm:pt-0 sm:pl-2">
                            <div className="text-gray-400"><span className="text-zinc-500">EXPECT:</span> "{test.expected}"</div>
                            <div className="text-gray-400"><span className="text-zinc-500">ACTUAL:</span> "{test.actual}"</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* INTERACTIVE PLAYGROUND VERIFIER */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-gray-950 dark:text-white text-lg">Interactive Playpen</h3>
            <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Custom checks
            </span>
          </div>

          <div className="border border-gray-200 dark:border-gray-900 rounded-2xl bg-white dark:bg-gray-950 p-5 space-y-4">
            
            <div className="space-y-1">
              <label htmlFor="playpen-cipher-selector" className="text-xs font-mono text-gray-400 font-bold uppercase">Cipher Algorithm</label>
              <select
                id="playpen-cipher-selector"
                value={customCipherId}
                onChange={(e) => setCustomCipherId(e.target.value as CipherId)}
                className="w-full bg-gray-50 dark:bg-gray-900 text-sm border border-gray-255 dark:border-gray-800 rounded-xl px-3 py-2 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="caesar">Caesar Shift</option>
                <option value="rot13">ROT13 Standard</option>
                <option value="vigenere">Vigenère Polyalphabetic</option>
                <option value="railfence">Rail Fence Transpose</option>
                <option value="playfair">Playfair Grid Matrix</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-400 font-bold uppercase">Action</label>
                <div className="flex bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-1 gap-1">
                  <button
                    onClick={() => setCustomAction('encrypt')}
                    className={`flex-1 py-1 text-xs font-semibold rounded-lg text-center transition-all ${
                      customAction === 'encrypt'
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-500 hover:text-gray-850 dark:hover:text-white'
                    }`}
                  >
                    Encrypt
                  </button>
                  <button
                    onClick={() => setCustomAction('decrypt')}
                    className={`flex-1 py-1 text-xs font-semibold rounded-lg text-center transition-all ${
                      customAction === 'decrypt'
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-500 hover:text-gray-850 dark:hover:text-white'
                    }`}
                  >
                    Decrypt
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="playpen-key" className="text-xs font-mono text-gray-400 font-bold uppercase">Key Parameter</label>
                <input
                  type="text"
                  id="playpen-key"
                  value={customKey}
                  disabled={customCipherId === 'rot13'}
                  onChange={(e) => setCustomKey(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-250 dark:border-gray-805 disabled:opacity-50 text-sm rounded-xl px-3 py-2 text-gray-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="playpen-input" className="text-xs font-mono text-gray-400 font-bold uppercase">Input Message</label>
              <textarea
                rows={2}
                id="playpen-input"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-250 dark:border-gray-805 text-xs font-mono rounded-xl px-3 py-2 text-gray-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="playpen-expected" className="text-xs font-mono text-gray-400 font-bold uppercase">Expected Output</label>
              <textarea
                rows={2}
                id="playpen-expected"
                value={customExpected}
                onChange={(e) => setCustomExpected(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-250 dark:border-gray-850 text-xs font-mono rounded-xl px-3 py-2 text-gray-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
              />
            </div>

            <button
              onClick={handleVerifyCustom}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all cursor-pointer shadow-xs"
            >
              <Beaker className="h-4 w-4" /> Run Custom Assertion
            </button>

            {customActual && (
              <div className="space-y-2 border-t border-gray-200 dark:border-gray-900 pt-4">
                <div className="text-xs font-mono text-gray-400 font-bold uppercase">Assertion Result</div>
                <div className={`p-4 rounded-xl border flex flex-col gap-2 font-mono text-xs ${
                  customPassed 
                    ? 'bg-green-50/50 border-green-200 dark:bg-green-950/20 dark:border-green-900 text-green-700 dark:text-green-400'
                    : 'bg-rose-50/50 border-rose-200 dark:bg-rose-955/20 dark:border-rose-900 text-rose-700 dark:text-rose-400'
                }`}>
                  <div className="flex items-center gap-2">
                    {customPassed ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
                    <span className="font-bold uppercase tracking-wider">{customPassed ? 'Assertion Passed' : 'Assertion Failed'}</span>
                  </div>
                  <div>ACTUAL: "{customActual}"</div>
                  {!customPassed && <div className="text-[10px] text-rose-500 opacity-90 leading-tight">Mismatch: The expected output did not precisely match the generated cipher text. Check case padding, spacers, or key values.</div>}
                </div>
              </div>
            )}

          </div>

          {/* CODE REFERENCE PREVIEW */}
          <div className="border border-gray-200 dark:border-gray-900 rounded-2xl bg-gray-900 text-slate-350 p-5 space-y-3 font-mono text-[11px] leading-relaxed">
            <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-gray-800 pb-2">
              <span className="flex items-center gap-1.5"><Code className="h-3.5 w-3.5 text-indigo-400" /> ciphers.test.ts</span>
              <span>Jest/Vitest reference</span>
            </div>
            <pre className="overflow-x-auto text-slate-300">
{`describe('Caesar Shift Utility', () => {
  it('should encrypt shift +3 correctly', () => {
    const res = encryptCaesar('HELLO', 3);
    expect(res.text).toBe('KHOOR');
  });

  it('should preserve punctuation', () => {
    const res = encryptCaesar('A, B!', 3);
    expect(res.text).toBe('D, E!');
  });
});`}
            </pre>
          </div>
        </div>

      </section>

    </div>
  );
}
