/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VisualStep, EncryptionResult, CipherMetadata, CipherId } from '../types';

// ==========================================
// Metadata for the Ciphers
// ==========================================
export const CIPHERS_METADATA: Record<CipherId, CipherMetadata> = {
  caesar: {
    id: 'caesar',
    name: 'Caesar Cipher',
    category: 'Substitution',
    history: 'One of the earliest and simplest ciphers. Named after Julius Caesar, who used it with a shift of 3 to communicate securely with his generals in around 100 BC.',
    workingPrinciple: 'Each letter in the plaintext is shifted down the alphabet by a fixed number of positions. It wraps around from Z to A. Non-alphabetical characters remain unchanged.',
    difficulty: 'Easy',
    security: 'Very Low',
    year: 'approx. 100 BC',
    creator: 'Julius Caesar',
    exampleKey: '3'
  },
  vigenere: {
    id: 'vigenere',
    name: 'Vigenère Cipher',
    category: 'Polyalphabetic',
    history: 'First described by Giovan Battista Bellaso in 1553, but misattributed to Blaise de Vigenère in the 19th century who later designed a stronger version. Widely known as "le chiffre indéchiffrable" (the indecipherable cipher) for over 300 years.',
    workingPrinciple: 'A method of encrypting alphabetic text by using a series of interwoven Caesar ciphers based on the letters of a keyword. The key shifts letters repeatedly, aligning with each character in the message.',
    difficulty: 'Medium',
    security: 'Low',
    year: '1553',
    creator: 'Giovan Battista Bellaso',
    exampleKey: 'KEY'
  },
  railfence: {
    id: 'railfence',
    name: 'Rail Fence Cipher',
    category: 'Transposition',
    history: 'A classical transposition cipher that has been used historically for physical messages, such as during the American Civil War where operators used variations for quick military handovers.',
    workingPrinciple: 'The plaintext is written downwards diagonally on successive "rails" of an imaginary fence, then moving upwards back to the top. The message is read off row by row as ciphertext.',
    difficulty: 'Easy',
    security: 'Very Low',
    year: 'Antiquity',
    creator: 'Unknown',
    exampleKey: '3'
  },
  playfair: {
    id: 'playfair',
    name: 'Playfair Cipher',
    category: 'Bigram Substitution',
    history: 'Invented by Charles Wheatstone in 1854, but popularized by Lord Playfair who promoted its use for military purposes. It was the first practical symmetric bigram cipher, serving the British in WWI and WWII.',
    workingPrinciple: 'Text is split into pairs of letters (bigrams) and processed using a 5x5 letter grid containing a keyword. Letters are replaced based on three main geometric rules: same row, same column, or rectangle corners.',
    difficulty: 'Hard',
    security: 'Medium',
    year: '1854',
    creator: 'Charles Wheatstone',
    exampleKey: 'SECRETKEY'
  },
  rot13: {
    id: 'rot13',
    name: 'ROT13',
    category: 'Substitution',
    history: 'A simple variation of the Caesar cipher, popping up in early internet Usenet groups in the early 1980s as a mechanism to hide spoilers, punchlines, and offensive content from casual reading.',
    workingPrinciple: 'Plaintext is shifted by exactly 13 places. Since the English alphabet has 26 letters, ROT13 is its own inverse; encrypting a message twice restores the original text.',
    difficulty: 'Easy',
    security: 'Very Low',
    year: '1980s',
    creator: 'Usenet Community',
    exampleKey: '13'
  }
};

// ==========================================
// 1. Caesar Cipher Implementation
// ==========================================
export function encryptCaesar(text: string, shift: number): EncryptionResult {
  const steps: VisualStep[] = [];
  let result = '';
  const cleanShift = ((shift % 26) + 26) % 26;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[a-zA-Z]/.test(char)) {
      const isUpper = char === char.toUpperCase();
      const base = isUpper ? 65 : 97;
      const originalCode = char.charCodeAt(0) - base;
      const newCode = (originalCode + cleanShift) % 26;
      const cipherChar = String.fromCharCode(base + newCode);

      result += cipherChar;
      steps.push({
        index: i,
        char,
        processed: cipherChar,
        explanation: `'${char}' (${originalCode}) shifted by +${cleanShift} is '${cipherChar}' (${newCode})`,
        meta: { shift: cleanShift, baseCode: originalCode, nextCode: newCode }
      });
    } else {
      result += char;
      steps.push({
        index: i,
        char,
        processed: char,
        explanation: `'${char}' is an unchanged non-alphabetic character.`,
        meta: { shift: cleanShift, isSpecial: true }
      });
    }
  }

  return { text: result, steps };
}

export function decryptCaesar(text: string, shift: number): EncryptionResult {
  const steps: VisualStep[] = [];
  let result = '';
  const cleanShift = ((shift % 26) + 26) % 26;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[a-zA-Z]/.test(char)) {
      const isUpper = char === char.toUpperCase();
      const base = isUpper ? 65 : 97;
      const originalCode = char.charCodeAt(0) - base;
      const prevCode = (originalCode - cleanShift + 26) % 26;
      const plainChar = String.fromCharCode(base + prevCode);

      result += plainChar;
      steps.push({
        index: i,
        char,
        processed: plainChar,
        explanation: `'${char}' (${originalCode}) reversed by -${cleanShift} is '${plainChar}' (${prevCode})`,
        meta: { shift: cleanShift, baseCode: originalCode, nextCode: prevCode }
      });
    } else {
      result += char;
      steps.push({
        index: i,
        char,
        processed: char,
        explanation: `'${char}' is an unchanged non-alphabetic character.`,
        meta: { shift: cleanShift, isSpecial: true }
      });
    }
  }

  return { text: result, steps };
}

// ==========================================
// 2. Vigenère Cipher Implementation
// ==========================================
export function encryptVigenere(text: string, key: string): EncryptionResult {
  const steps: VisualStep[] = [];
  let result = '';
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
  
  if (cleanKey.length === 0) {
    // If key has no letters, default to shift 0 (no-op)
    return {
      text,
      steps: text.split('').map((char, index) => ({
        index,
        char,
        processed: char,
        explanation: `Key is empty. Character is unchanged.`
      }))
    };
  }

  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[a-zA-Z]/.test(char)) {
      const isUpper = char === char.toUpperCase();
      const base = isUpper ? 65 : 97;
      
      const keyChar = cleanKey[keyIndex % cleanKey.length];
      const shift = keyChar.charCodeAt(0) - 65;
      
      const originalCode = char.charCodeAt(0) - base;
      const newCode = (originalCode + shift) % 26;
      const cipherChar = String.fromCharCode(base + newCode);

      result += cipherChar;
      steps.push({
        index: i,
        char,
        processed: cipherChar,
        explanation: `Aligned with key letter '${keyChar}' (shift +${shift}). '${char}' (${originalCode}) shifted is '${cipherChar}' (${newCode})`,
        meta: { keyChar, shift, keyIndex: keyIndex % cleanKey.length, originalCode, newCode }
      });
      keyIndex++;
    } else {
      result += char;
      steps.push({
        index: i,
        char,
        processed: char,
        explanation: `'${char}' is non-alphabetic; key skips this letter.`,
        meta: { isSpecial: true }
      });
    }
  }

  return { text: result, steps, debugGrid: { cleanKey } };
}

export function decryptVigenere(text: string, key: string): EncryptionResult {
  const steps: VisualStep[] = [];
  let result = '';
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');

  if (cleanKey.length === 0) {
    return {
      text,
      steps: text.split('').map((char, index) => ({
        index,
        char,
        processed: char,
        explanation: `Key is empty. Character is unchanged.`
      }))
    };
  }

  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (/[a-zA-Z]/.test(char)) {
      const isUpper = char === char.toUpperCase();
      const base = isUpper ? 65 : 97;

      const keyChar = cleanKey[keyIndex % cleanKey.length];
      const shift = keyChar.charCodeAt(0) - 65;

      const originalCode = char.charCodeAt(0) - base;
      const prevCode = (originalCode - shift + 26) % 26;
      const plainChar = String.fromCharCode(base + prevCode);

      result += plainChar;
      steps.push({
        index: i,
        char,
        processed: plainChar,
        explanation: `Aligned with key letter '${keyChar}' (shift -${shift}). '${char}' (${originalCode}) restored to '${plainChar}' (${prevCode})`,
        meta: { keyChar, shift, keyIndex: keyIndex % cleanKey.length, originalCode, prevCode }
      });
      keyIndex++;
    } else {
      result += char;
      steps.push({
        index: i,
        char,
        processed: char,
        explanation: `'${char}' is non-alphabetic; key skips this letter.`,
        meta: { isSpecial: true }
      });
    }
  }

  return { text: result, steps, debugGrid: { cleanKey } };
}

// ==========================================
// 3. Rail Fence Cipher Implementation
// ==========================================
export function encryptRailFence(text: string, rails: number): EncryptionResult {
  const steps: VisualStep[] = [];
  if (rails <= 1 || text.length <= rails) {
    return {
      text,
      steps: text.split('').map((c, i) => ({
        index: i,
        char: c,
        processed: c,
        explanation: `Number of rails (${rails}) is low; text is not rearranged.`
      }))
    };
  }

  // Create a grid of empty slots to visualize
  const grid: string[][] = Array.from({ length: rails }, () => Array(text.length).fill(''));
  let row = 0;
  let directionDown = false;

  // Map each character to its location on the rails
  const charactersPlacement: { char: string; r: number; c: number }[] = [];

  for (let col = 0; col < text.length; col++) {
    grid[row][col] = text[col];
    charactersPlacement.push({ char: text[col], r: row, c: col });

    // Reverse direction if we hit top or bottom rail
    if (row === 0 || row === rails - 1) {
      directionDown = !directionDown;
    }
    row += directionDown ? 1 : -1;
  }

  // Read off the rails to construct ciphertext
  let result = '';
  const railStringMap: string[] = [];
  for (let r = 0; r < rails; r++) {
    let rString = '';
    for (let c = 0; c < text.length; c++) {
      if (grid[r][c] !== '') {
        result += grid[r][c];
        rString += grid[r][c];
      }
    }
    railStringMap.push(rString);
  }

  // Generate visual steps
  // Explain the path of each character chronologically
  for (let i = 0; i < text.length; i++) {
    const placement = charactersPlacement[i];
    steps.push({
      index: i,
      char: placement.char,
      processed: placement.char,
      explanation: `Letter '${placement.char}' placed on Rail ${placement.r} at Column ${placement.c}`,
      meta: { rail: placement.r, column: placement.c, gridCoordinates: grid }
    });
  }

  return { text: result, steps, debugGrid: { grid, rails, railStringMap } };
}

export function decryptRailFence(text: string, rails: number): EncryptionResult {
  const steps: VisualStep[] = [];
  if (rails <= 1 || text.length <= rails) {
    return {
      text,
      steps: text.split('').map((c, i) => ({
        index: i,
        char: c,
        processed: c,
        explanation: `Number of rails (${rails}) is low; text is not rearranged.`
      }))
    };
  }

  // We write the grid identifying where the characters are written in zigzag pattern markers (flagged with '*')
  const grid: string[][] = Array.from({ length: rails }, () => Array(text.length).fill(''));
  let row = 0;
  let directionDown = false;

  for (let col = 0; col < text.length; col++) {
    grid[row][col] = '*';
    if (row === 0 || row === rails - 1) {
      directionDown = !directionDown;
    }
    row += directionDown ? 1 : -1;
  }

  // Now, populate the marked coordinates row by row with letters from the ciphertext
  let cipherIndex = 0;
  for (let r = 0; r < rails; r++) {
    for (let c = 0; c < text.length; c++) {
      if (grid[r][c] === '*' && cipherIndex < text.length) {
        grid[r][c] = text[cipherIndex];
        cipherIndex++;
      }
    }
  }

  // Now read the original text along the zigzag pattern
  let result = '';
  row = 0;
  directionDown = false;
  const decodedPlacements: { char: string; r: number; c: number }[] = [];

  for (let col = 0; col < text.length; col++) {
    const char = grid[row][col];
    result += char;
    decodedPlacements.push({ char, r: row, c: col });

    if (row === 0 || row === rails - 1) {
      directionDown = !directionDown;
    }
    row += directionDown ? 1 : -1;
  }

  // Trace steps of reading along the rail fence
  for (let i = 0; i < text.length; i++) {
    const dp = decodedPlacements[i];
    steps.push({
      index: i,
      char: text[i], // Text in index i was at some position, but wait!
      processed: dp.char,
      explanation: `Read character '${dp.char}' from Rail ${dp.r} at Column ${dp.c} along the zigzag path.`,
      meta: { rail: dp.r, column: dp.c, gridCoordinates: grid }
    });
  }

  return { text: result, steps, debugGrid: { grid, rails } };
}

// ==========================================
// 4. Playfair Cipher Implementation
// ==========================================
export function generatePlayfairMatrix(key: string): string[][] {
  const cleanKey = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // No J
  const used = new Set<string>();
  const list: string[] = [];

  for (const char of cleanKey) {
    if (!used.has(char)) {
      used.add(char);
      list.push(char);
    }
  }
  for (const char of alphabet) {
    if (!used.has(char)) {
      used.add(char);
      list.push(char);
    }
  }

  const matrix: string[][] = [];
  for (let i = 0; i < 5; i++) {
    matrix.push(list.slice(i * 5, i * 5 + 5));
  }
  return matrix;
}

// Find positions on 5x5 matrix
function findMatrixPosition(matrix: string[][], char: string): { r: number; c: number } {
  // J is treated as I
  const searchChar = char === 'J' ? 'I' : char;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (matrix[r][c] === searchChar) {
        return { r, c };
      }
    }
  }
  return { r: 0, c: 0 };
}

export function encryptPlayfair(text: string, key: string): EncryptionResult {
  const matrix = generatePlayfairMatrix(key);
  const steps: VisualStep[] = [];
  
  // Clean Plaintext: uppercase, replace J with I, strip non-A-Z
  let rawLetters = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');

  if (!rawLetters) {
    return { text: '', steps: [] };
  }

  // Preprocess into bigrams
  const pairs: string[] = [];
  let idx = 0;
  while (idx < rawLetters.length) {
    const char1 = rawLetters[idx];
    let char2 = '';
    
    if (idx + 1 < rawLetters.length) {
      const nextChar = rawLetters[idx + 1];
      if (char1 === nextChar) {
        // If contiguous characters are the same, insert filler 'X'
        char2 = 'X';
        idx++;
      } else {
        char2 = nextChar;
        idx += 2;
      }
    } else {
      // Pad single odd letters with 'X'
      char2 = 'X';
      idx++;
    }
    pairs.push(char1 + char2);
  }

  let cipherText = '';

  for (let p = 0; p < pairs.length; p++) {
    const pair = pairs[p];
    const c1 = pair[0];
    const c2 = pair[1];

    const pos1 = findMatrixPosition(matrix, c1);
    const pos2 = findMatrixPosition(matrix, c2);

    let encryptedPair = '';
    let rule = '';

    if (pos1.r === pos2.r) {
      // Same Row: move right (wrap col)
      const ec1 = matrix[pos1.r][(pos1.c + 1) % 5];
      const ec2 = matrix[pos2.r][(pos2.c + 1) % 5];
      encryptedPair = ec1 + ec2;
      rule = 'Same Row Rule: Shift right (wrap enabled)';
    } else if (pos1.c === pos2.c) {
      // Same Column: move down (wrap row)
      const ec1 = matrix[(pos1.r + 1) % 5][pos1.c];
      const ec2 = matrix[(pos2.r + 1) % 5][pos2.c];
      encryptedPair = ec1 + ec2;
      rule = 'Same Column Rule: Shift down (wrap enabled)';
    } else {
      // Rectangle: Swap columns
      const ec1 = matrix[pos1.r][pos2.c];
      const ec2 = matrix[pos2.r][pos1.c];
      encryptedPair = ec1 + ec2;
      rule = 'Rectangle Rule: Swap columns of both positions';
    }

    cipherText += encryptedPair;

    steps.push({
      index: p,
      char: pair,
      processed: encryptedPair,
      explanation: `Bigram [${c1}, ${c2}] placed at (${pos1.r}, ${pos1.c}) and (${pos2.r}, ${pos2.c}). Applied ${rule} -> [${encryptedPair[0]}, ${encryptedPair[1]}]`,
      meta: {
        pair,
        processedPair: encryptedPair,
        pos1,
        pos2,
        ruleType: pos1.r === pos2.r ? 'row' : pos1.c === pos2.c ? 'col' : 'rect',
        matrix
      }
    });
  }

  return { text: cipherText, steps, debugGrid: { matrix, pairs } };
}

export function decryptPlayfair(text: string, key: string): EncryptionResult {
  const matrix = generatePlayfairMatrix(key);
  const steps: VisualStep[] = [];
  
  // Clean Ciphertext: uppercase, replace J with I, strip non-A-Z
  let rawLetters = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');

  if (!rawLetters) {
    return { text: '', steps: [] };
  }

  // Playfair is bigram-based; if cipher text is odd, pad with X (though valid Playfair cipher text is always even)
  if (rawLetters.length % 2 !== 0) {
    rawLetters += 'X';
  }

  const pairs: string[] = [];
  for (let i = 0; i < rawLetters.length; i += 2) {
    pairs.push(rawLetters.substring(i, i + 2));
  }

  let plainText = '';

  for (let p = 0; p < pairs.length; p++) {
    const pair = pairs[p];
    const c1 = pair[0];
    const c2 = pair[1];

    const pos1 = findMatrixPosition(matrix, c1);
    const pos2 = findMatrixPosition(matrix, c2);

    let decryptedPair = '';
    let rule = '';

    if (pos1.r === pos2.r) {
      // Same Row: move left (subtract col index)
      const ec1 = matrix[pos1.r][(pos1.c - 1 + 5) % 5];
      const ec2 = matrix[pos2.r][(pos2.c - 1 + 5) % 5];
      decryptedPair = ec1 + ec2;
      rule = 'Same Row Rule: Shift left (wrap enabled)';
    } else if (pos1.c === pos2.c) {
      // Same Column: move up (subtract row index)
      const ec1 = matrix[(pos1.r - 1 + 5) % 5][pos1.c];
      const ec2 = matrix[(pos2.r - 1 + 5) % 5][pos2.c];
      decryptedPair = ec1 + ec2;
      rule = 'Same Column Rule: Shift up (wrap enabled)';
    } else {
      // Rectangle: Swap columns in same way (columns stay the same relative corners)
      const ec1 = matrix[pos1.r][pos2.c];
      const ec2 = matrix[pos2.r][pos1.c];
      decryptedPair = ec1 + ec2;
      rule = 'Rectangle Rule: Swap columns of both positions';
    }

    plainText += decryptedPair;

    steps.push({
      index: p,
      char: pair,
      processed: decryptedPair,
      explanation: `Bigram [${c1}, ${c2}] placed at (${pos1.r}, ${pos1.c}) and (${pos2.r}, ${pos2.c}). Applied reverse ${rule} -> [${decryptedPair[0]}, ${decryptedPair[1]}]`,
      meta: {
        pair,
        processedPair: decryptedPair,
        pos1,
        pos2,
        ruleType: pos1.r === pos2.r ? 'row' : pos1.c === pos2.c ? 'col' : 'rect',
        matrix
      }
    });
  }

  return { text: plainText, steps, debugGrid: { matrix, pairs } };
}

// ==========================================
// 5. ROT13 Cipher Implementation
// ==========================================
export function encryptRot13(text: string): EncryptionResult {
  return encryptCaesar(text, 13);
}

export function decryptRot13(text: string): EncryptionResult {
  return decryptCaesar(text, 13);
}

// ==========================================
// Universal Interface for convenience
// ==========================================
export function runEncryption(cipherId: CipherId, text: string, config: { shift?: number; key?: string; rails?: number }): EncryptionResult {
  switch (cipherId) {
    case 'caesar':
      return encryptCaesar(text, config.shift ?? 3);
    case 'vigenere':
      return encryptVigenere(text, config.key ?? 'KEY');
    case 'railfence':
      return encryptRailFence(text, config.rails ?? 3);
    case 'playfair':
      return encryptPlayfair(text, config.key ?? 'SECRETKEY');
    case 'rot13':
      return encryptRot13(text);
    default:
      return { text: '', steps: [] };
  }
}

export function runDecryption(cipherId: CipherId, text: string, config: { shift?: number; key?: string; rails?: number }): EncryptionResult {
  switch (cipherId) {
    case 'caesar':
      return decryptCaesar(text, config.shift ?? 3);
    case 'vigenere':
      return decryptVigenere(text, config.key ?? 'KEY');
    case 'railfence':
      return decryptRailFence(text, config.rails ?? 3);
    case 'playfair':
      return decryptPlayfair(text, config.key ?? 'SECRETKEY');
    case 'rot13':
      return decryptRot13(text);
    default:
      return { text: '', steps: [] };
  }
}
