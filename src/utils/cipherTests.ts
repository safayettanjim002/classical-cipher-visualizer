/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CipherTestSuite, TestAssertion } from '../types';
import {
  encryptCaesar,
  decryptCaesar,
  encryptVigenere,
  decryptVigenere,
  encryptRailFence,
  decryptRailFence,
  encryptPlayfair,
  decryptPlayfair,
  encryptRot13,
  decryptRot13
} from './ciphers';

export const CIPHER_TEST_SUITES: CipherTestSuite[] = [
  {
    cipherId: 'caesar',
    cipherName: 'Caesar Cipher',
    tests: [
      {
        name: 'Standard Caesar encryption with shift +3',
        input: 'HELLO WORLD',
        key: 3,
        action: 'encrypt',
        expected: 'KHOOR ZRUOG'
      },
      {
        name: 'Standard Caesar decryption with shift +3',
        input: 'KHOOR ZRUOG',
        key: 3,
        action: 'decrypt',
        expected: 'HELLO WORLD'
      },
      {
        name: 'Handling lowercase and punctuation preservation',
        input: 'Hello, World!',
        key: 3,
        action: 'encrypt',
        expected: 'Khoor, Zruog!'
      },
      {
        name: 'Large shift wrapping (shift 29 is equivalent to 3)',
        input: 'HELLO',
        key: 29,
        action: 'encrypt',
        expected: 'KHOOR'
      },
      {
        name: 'Negative shift mapping (shift -3 behaves as +23)',
        input: 'KHOOR',
        key: -3,
        action: 'encrypt',
        expected: 'HELLO'
      }
    ]
  },
  {
    cipherId: 'rot13',
    cipherName: 'ROT13 Cipher',
    tests: [
      {
        name: 'Standard ROT13 encryption (shift +13)',
        input: 'HELLO WORLD',
        key: 13,
        action: 'encrypt',
        expected: 'URYYB JBEYQ'
      },
      {
        name: 'ROT13 decryption is self-inverting',
        input: 'URYYB JBEYQ',
        key: 13,
        action: 'decrypt',
        expected: 'HELLO WORLD'
      },
      {
        name: 'Mixed case with numbers and characters',
        input: 'Secret-123!',
        key: 13,
        action: 'encrypt',
        expected: 'Fgnelg-123!'
      }
    ]
  },
  {
    cipherId: 'vigenere',
    cipherName: 'Vigenère Cipher',
    tests: [
      {
        name: 'Standard Vigenère encryption',
        input: 'ATTACKATDAWN',
        key: 'LEMON',
        action: 'encrypt',
        expected: 'LXFOPVEOFMYR'
      },
      {
        name: 'Standard Vigenère decryption',
        input: 'LXFOPVEOFMYR',
        key: 'LEMON',
        action: 'decrypt',
        expected: 'ATTACKATDAWN'
      },
      {
        name: 'Vigenère skips non-alphabetic characters keeping case',
        input: 'Attack at Dawn!',
        key: 'lemon',
        action: 'encrypt',
        expected: 'Lxfopv eo Fmyr!'
      },
      {
        name: 'Single letter key wraps to a basic Caesar cipher',
        input: 'HELLO',
        key: 'D', // shift 3
        action: 'encrypt',
        expected: 'KHOOR'
      }
    ]
  },
  {
    cipherId: 'railfence',
    cipherName: 'Rail Fence Cipher',
    tests: [
      {
        name: 'Standard Rail Fence encryption (3 rails)',
        input: 'WEAREDISCOVEREDFLEEATONCE',
        key: 3,
        action: 'encrypt',
        expected: 'WECRUOERDSOEERFEAOCIVDEN'
      },
      {
        name: 'Standard Rail Fence decryption (3 rails)',
        input: 'WECRUOERDSOEERFEAOCIVDEN',
        key: 3,
        action: 'decrypt',
        expected: 'WEAREDISCOVEREDFLEEATONCE'
      },
      {
        name: 'Edge case: Rails count larger than text length config',
        input: 'HI',
        key: 5,
        action: 'encrypt',
        expected: 'HI'
      },
      {
        name: 'Single rail is a simple identity no-op',
        input: 'HELLO WORLD',
        key: 1,
        action: 'encrypt',
        expected: 'HELLO WORLD'
      }
    ]
  },
  {
    cipherId: 'playfair',
    cipherName: 'Playfair Cipher',
    tests: [
      {
        name: 'Standard Playfair encryption (duplicate letter and padding)',
        input: 'BALLOON',
        key: 'MONARCHY',
        action: 'encrypt',
        expected: 'IBSEDZPM' // BALLOON -> BA LX LO ON -> IB SE DZ PM
      },
      {
        name: 'Standard Playfair decryption',
        input: 'IBSEDZPM',
        key: 'MONARCHY',
        action: 'decrypt',
        expected: 'BALXLOON' // Decrypted text defaults to showing the padding 'X' (acceptable textbooks behavior)
      },
      {
        name: 'Playfair replaces J with I and filters characters',
        input: 'JAZZ FLUTE',
        key: 'KEYWORD',
        action: 'encrypt',
        expected: 'YGVVCOVA' // JAZZFLUTE -> IAZZFLUTE -> IA ZZ FL UT EY -> IAZXZFLUTEY -> YGVVCOVA
      }
    ]
  }
];

export interface TestSummary {
  passed: number;
  failed: number;
  total: number;
  durationMs: number;
}

export function runTestSuite(suiteId?: string): { suites: CipherTestSuite[]; summary: TestSummary } {
  const startTime = performance.now();
  let total = 0;
  let passedCount = 0;
  let failedCount = 0;

  const results: CipherTestSuite[] = CIPHER_TEST_SUITES.map((suite) => {
    if (suiteId && suite.cipherId !== suiteId) {
      return { ...suite, tests: [] };
    }

    const testedAssertions: TestAssertion[] = suite.tests.map((test) => {
      let actual = '';
      try {
        if (test.action === 'encrypt') {
          switch (suite.cipherId) {
            case 'caesar':
              actual = encryptCaesar(test.input, Number(test.key)).text;
              break;
            case 'rot13':
              actual = encryptRot13(test.input).text;
              break;
            case 'vigenere':
              actual = encryptVigenere(test.input, String(test.key)).text;
              break;
            case 'railfence':
              actual = encryptRailFence(test.input, Number(test.key)).text;
              break;
            case 'playfair':
              actual = encryptPlayfair(test.input, String(test.key)).text;
              break;
          }
        } else {
          switch (suite.cipherId) {
            case 'caesar':
              actual = decryptCaesar(test.input, Number(test.key)).text;
              break;
            case 'rot13':
              actual = decryptRot13(test.input).text;
              break;
            case 'vigenere':
              actual = decryptVigenere(test.input, String(test.key)).text;
              break;
            case 'railfence':
              actual = decryptRailFence(test.input, Number(test.key)).text;
              break;
            case 'playfair':
              actual = decryptPlayfair(test.input, String(test.key)).text;
              break;
          }
        }
      } catch (err) {
        actual = `Error: ${err instanceof Error ? err.message : String(err)}`;
      }

      const passed = actual === test.expected;
      total++;
      if (passed) {
        passedCount++;
      } else {
        failedCount++;
      }

      return {
        ...test,
        actual,
        passed
      };
    });

    return {
      ...suite,
      tests: testedAssertions
    };
  });

  const durationMs = Math.round((performance.now() - startTime) * 100) / 100;

  return {
    suites: suiteId ? results.filter((s) => s.cipherId === suiteId) : results,
    summary: {
      passed: passedCount,
      failed: failedCount,
      total,
      durationMs
    }
  };
}
