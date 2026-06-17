/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Define structures for visualizing steps of classical ciphers
export interface VisualStep {
  index: number;
  char: string;
  processed: string;
  explanation: string;
  meta?: Record<string, any>; // Arbitrary visual props to display dynamically
}

export type CipherId = 'caesar' | 'vigenere' | 'railfence' | 'playfair' | 'rot13';

export interface CipherMetadata {
  id: CipherId;
  name: string;
  category: 'Substitution' | 'Transposition' | 'Polyalphabetic' | 'Bigram Substitution';
  history: string;
  workingPrinciple: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  security: 'Very Low' | 'Low' | 'Medium';
  year: string;
  creator: string;
  exampleKey: string;
}

export interface EncryptionResult {
  text: string;
  steps: VisualStep[];
  debugGrid?: any; // e.g. Playfair matrix, Railfence rails, Vigenère grid pointers
}

// Unit Test specifications
export interface TestAssertion {
  name: string;
  input: string;
  key: any;
  action: 'encrypt' | 'decrypt';
  expected: string;
  actual?: string;
  passed?: boolean;
}

export interface CipherTestSuite {
  cipherId: CipherId;
  cipherName: string;
  tests: TestAssertion[];
}
