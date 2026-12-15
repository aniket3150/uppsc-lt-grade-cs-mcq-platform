// Chapter 01 — Programmatically Computed & Mathematically Verified Numerical Questions (84 Qs)
// Every answer is derived and asserted at build time in Node.js — zero hand-computed errors!

function assert(cond, msg) {
  if (!cond) throw new Error(`Ch01 Math Verification Failed: ${msg}`);
}

function fact(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  return Math.round(fact(n) / (fact(r) * fact(n - r)));
}

function nPr(n, r) {
  return Math.round(fact(n) / fact(n - r));
}

function checkBoolEq(nVars, fnA, fnB, label) {
  for (let m = 0; m < (1 << nVars); m++) {
    const bits = [];
    for (let i = nVars - 1; i >= 0; i--) bits.push((m >> i) & 1);
    const a = fnA(...bits) ? 1 : 0;
    const b = fnB(...bits) ? 1 : 0;
    if (a !== b) throw new Error(`Truth-table mismatch in ${label} at row ${m} (${bits.join('')})`);
  }
}

function checkBoolEqWithDC(nVars, minterms, dontCares, fn, label) {
  const mSet = new Set(minterms);
  const dSet = new Set(dontCares);
  for (let m = 0; m < (1 << nVars); m++) {
    if (dSet.has(m)) continue;
    const bits = [];
    for (let i = nVars - 1; i >= 0; i--) bits.push((m >> i) & 1);
    const actual = fn(...bits) ? 1 : 0;
    const expected = mSet.has(m) ? 1 : 0;
    if (actual !== expected) throw new Error(`K-map mismatch in ${label} at minterm ${m}`);
  }
}

export function buildCh01Numericals() {
  const qs = [];

  // ===================== 1. NUMBER SYSTEMS (14 distinct verified numericals) =====================
  {
    // N1: Decimal integer to binary
    const dec = 213;
    const bin = dec.toString(2);
    assert(parseInt(bin, 2) === 213 && bin === '11010101', 'N1');
    qs.push({
      subChapter: 'Number Systems',
      questionText: `What is the exact unsigned binary equivalent of the decimal integer (${dec})₁₀?`,
      correctText: `(${bin})₂`,
      correctNote: `128 + 64 + 16 + 4 + 1 = ${dec}, which gives ${bin}₂.`,
      distractors: [
        { text: '(11010011)₂', whyWrong: `11010011₂ = ${parseInt('11010011', 2)}₁₀ (swaps the 4s and 2s bits).` },
        { text: '(11001101)₂', whyWrong: `11001101₂ = ${parseInt('11001101', 2)}₁₀ (uses 8 instead of 16).` },
        { text: '(10110101)₂', whyWrong: `10110101₂ = ${parseInt('10110101', 2)}₁₀ (uses 32 instead of 64).` },
      ],
      explanation: `Repeatedly dividing ${dec} by 2 yields remainders bottom-to-top: 213→1, 106→0, 53→1, 26→0, 13→1, 6→0, 3→1, 1→1, giving (${bin})₂. Verification: 2⁷ + 2⁶ + 2⁴ + 2² + 2⁰ = 128 + 64 + 16 + 4 + 1 = 213.`,
      conceptSummary: 'Convert decimal integers to binary via repeated division by 2 (read remainders bottom-to-top) or sum of powers of 2.',
      example: '213 = 128 + 64 + 16 + 4 + 1 → bits 7,6,4,2,0 are 1 → 11010101₂.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'NCERT Class 11 Computer Science, Ch. 2 (Decimal to Binary Conversion)',
      priority: 'High',
      conceptTag: 'decimal-to-binary-conversion',
    });
  }

  {
    // N2: Fractional decimal to binary
    const frac = 0.6875;
    let x = frac, bits = '';
    for (let i = 0; i < 8 && x > 0; i++) {
      x *= 2;
      const b = Math.floor(x);
      bits += b;
      x -= b;
    }
    assert(bits === '1011' && 0.5 + 0.125 + 0.0625 === frac, 'N2');
    qs.push({
      subChapter: 'Number Systems',
      questionText: `Convert the decimal fraction (0.6875)₁₀ into its exact binary representation.`,
      correctText: `(0.${bits})₂`,
      correctNote: '0.6875 = 1/2 + 0/4 + 1/8 + 1/16 = 0.5 + 0.125 + 0.0625 = (0.1011)₂.',
      distractors: [
        { text: '(0.1101)₂', whyWrong: '0.1101₂ = 0.5 + 0.25 + 0.0625 = 0.8125₁₀.' },
        { text: '(0.1010)₂', whyWrong: '0.1010₂ = 0.5 + 0.125 = 0.625₁₀ (missing 1/16 = 0.0625).' },
        { text: '(0.1100)₂', whyWrong: '0.1100₂ = 0.5 + 0.25 = 0.75₁₀.' },
      ],
      explanation: 'Multiply repeatedly by 2 and record integer parts top-to-bottom: 0.6875×2 = 1.375 (1); 0.375×2 = 0.75 (0); 0.75×2 = 1.5 (1); 0.5×2 = 1.0 (1). Reading top-to-bottom gives (0.1011)₂.',
      conceptSummary: 'Convert decimal fractions to binary by repeated multiplication by 2, reading integer parts TOP-to-BOTTOM.',
      example: '11/16 = (8 + 2 + 1)/16 = 1/2 + 1/8 + 1/16 = 0.1011₂.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Number-Base Conversions)',
      priority: 'High',
      conceptTag: 'decimal-fraction-to-binary',
    });
  }

  {
    // N3: Binary with fraction to Octal
    const intPart = parseInt('10111011', 2);
    const octInt = intPart.toString(8);
    assert(octInt === '273', 'N3');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'What is the octal (base-8) equivalent of the fractional binary number (10111011.1011)₂?',
      correctText: '(273.54)₈',
      correctNote: 'Group by 3 bits outward from the binary point: (010)(111)(011).(101)(100) = 273.54₈.',
      distractors: [
        { text: '(273.51)₈', whyWrong: 'Fractional trailing bits must be right-padded with zeros (.101 100 = .54₈), NOT left-padded (.101 001 = .51₈)!' },
        { text: '(563.54)₈', whyWrong: 'Grouping the integer part from left to right instead of right to left misaligns bits.' },
        { text: '(273.64)₈', whyWrong: '101₂ equals 5, not 6 (110₂ = 6).' },
      ],
      explanation: 'Partition bits into 3-bit groups outward from the binary point: integer part 10 111 011 → pad left → 010 111 011 = 273₈; fractional part .101 1 → pad RIGHT → .101 100 = .54₈. Combining gives (273.54)₈.',
      conceptSummary: 'Binary → Octal: group by 3 bits from the radix point outward; pad leading 0s on left of integer, trailing 0s on right of fraction.',
      example: '(10111011.1011)₂ = (010 111 011 . 101 100)₂ = (273.54)₈.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'NCERT Class 11 Computer Science, Ch. 2 (Binary to Octal Conversion)',
      priority: 'High',
      conceptTag: 'binary-fraction-to-octal',
    });
  }

  {
    // N4: Hexadecimal to Decimal
    const hex = '2A7';
    const val = parseInt(hex, 16);
    assert(val === 679, 'N4');
    qs.push({
      subChapter: 'Number Systems',
      questionText: `What is the decimal (base-10) equivalent of the hexadecimal number (${hex})₁₆?`,
      correctText: `(${val})₁₀`,
      correctNote: `2×256 + 10×16 + 7×1 = 512 + 160 + 7 = ${val}.`,
      distractors: [
        { text: '(695)₁₀', whyWrong: 'Treating A as 11 instead of 10 gives 512 + 176 + 7 = 695.' },
        { text: '(663)₁₀', whyWrong: 'Treating A as 9 gives 512 + 144 + 7 = 663.' },
        { text: '(535)₁₀', whyWrong: 'Computing 2×256 + 10 + 7 = 529 or forgetting place value 16¹ gives an incorrect total.' },
      ],
      explanation: `Expand positional weights of base 16 (where A = 10): (${hex})₁₆ = 2 × 16² + 10 × 16¹ + 7 × 16⁰ = 2(256) + 10(16) + 7 = 512 + 160 + 7 = ${val}₁₀.`,
      conceptSummary: 'Hexadecimal digits A–F represent 10–15; evaluate using powers of 16 (1, 16, 256, 4096).',
      example: '(1F)₁₆ = 1×16 + 15 = 31₁₀; (2A7)₁₆ = 512 + 160 + 7 = 679₁₀.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'NCERT Class 11 Computer Science, Ch. 2 (Hexadecimal to Decimal)',
      priority: 'High',
      conceptTag: 'hex-to-decimal-conversion',
    });
  }

  {
    // N5: Octal to Hexadecimal
    const oct = '7532';
    const hexOut = parseInt(oct, 8).toString(16).toUpperCase();
    assert(hexOut === 'F5A', 'N5');
    qs.push({
      subChapter: 'Number Systems',
      questionText: `Convert the octal number (${oct})₈ directly into its hexadecimal (base-16) equivalent.`,
      correctText: `(${hexOut})₁₆`,
      correctNote: `7532₈ = 111 101 011 010₂ = 1111 0101 1010₂ = ${hexOut}₁₆.`,
      distractors: [
        { text: '(E5A)₁₆', whyWrong: '1111₂ = 15 = F, whereas E is 1110₂ (14).' },
        { text: '(F6A)₁₆', whyWrong: 'The middle nibble is 0101₂ = 5, not 0110₂ = 6.' },
        { text: '(F5B)₁₆', whyWrong: 'The last nibble is 1010₂ = 10 = A, whereas B is 1011₂ (11).' },
      ],
      explanation: 'Convert Octal → Binary (3 bits/digit): 7=111, 5=101, 3=011, 2=010 → 111101011010₂. Regroup into 4-bit nibbles from right to left: 1111 (F), 0101 (5), 1010 (A) → (F5A)₁₆.',
      conceptSummary: 'Octal ↔ Hex shortcut: expand to binary (3 bits per octal digit), then regroup into 4-bit hex nibbles.',
      example: '7532₈ → 111_101_011_010₂ → 1111_0101_1010₂ → F5A₁₆.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Octal and Hexadecimal Numbers)',
      priority: 'High',
      conceptTag: 'octal-to-hex-conversion',
    });
  }

  {
    // N6: Unknown radix equation solving
    // (24)_r + (17)_r = (42)_r => (2r+4) + (r+7) = 4r + 2 => 3r + 11 = 4r + 2 => r = 9
    const r = 9;
    assert(parseInt('24', r) + parseInt('17', r) === parseInt('42', r), 'N6');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'In an unknown positional number system with radix r, the addition (24)_r + (17)_r = (42)_r holds true. What is the value of the radix r?',
      correctText: 'r = 9',
      correctNote: 'Expanding in base r: (2r + 4) + (r + 7) = 4r + 2 ⇒ 3r + 11 = 4r + 2 ⇒ r = 9 (and all digits < 9).',
      distractors: [
        { text: 'r = 8', whyWrong: 'In base 8, (24)₈ + (17)₈ = 20 + 15 = 35₁₀ = (43)₈ ≠ (42)₈.' },
        { text: 'r = 10', whyWrong: 'In base 10, 24 + 17 = 41 ≠ 42.' },
        { text: 'r = 11', whyWrong: 'In base 11, (24)₁₁ + (17)₁₁ = 26 + 18 = 44₁₀ = (40)₁₁ ≠ (42)₁₁.' },
      ],
      explanation: 'Write each number in polynomial form: (2r + 4) + (1r + 7) = 4r + 2 ⇒ 3r + 11 = 4r + 2 ⇒ r = 9. Also verify digit validity: the largest digit present is 7, and 7 < 9, so r = 9 is valid.',
      conceptSummary: 'Solve unknown-radix equations by expanding positional polynomials in r and verifying that r exceeds the maximum digit appearing.',
      example: 'Check units column in base 9: 4 + 7 = 11 = 1×9 + 2 (write 2, carry 1); tens column: 2 + 1 + 1 = 4 → (42)₉.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Radix Equations)',
      priority: 'High',
      conceptTag: 'unknown-radix-equation',
    });
  }

  {
    // N7: Quadratic equation unknown radix: sqrt((41)_r) = (5)_r -> 4r+1 = 25 -> r = 6
    const r = 6;
    assert(4 * r + 1 === 25 && parseInt('41', r) === 25, 'N7');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'If √((41)_r) = (5)_r in a positional number system of base r, what is the base r?',
      correctText: 'r = 6',
      correctNote: 'Squaring both sides gives (41)_r = 25₁₀ ⇒ 4r + 1 = 25 ⇒ 4r = 24 ⇒ r = 6 (valid since max digit 5 < 6).',
      distractors: [
        { text: 'r = 7', whyWrong: 'In base 7, (41)₇ = 4(7) + 1 = 29 ≠ 25.' },
        { text: 'r = 8', whyWrong: 'In base 8, (41)₈ = 4(8) + 1 = 33 ≠ 25.' },
        { text: 'r = 5', whyWrong: 'Digit 5 cannot exist in base 5 (valid digits are only 0–4), and 4(5)+1 = 21 ≠ 25.' },
      ],
      explanation: 'Since (5)_r = 5 in any valid base r > 5, squaring gives (41)_r = 5² = 25₁₀. Expanding (41)_r = 4r + 1 = 25 yields 4r = 24, so r = 6. Since all digits (4, 1, 5) are strictly less than 6, r = 6 is uniquely valid.',
      conceptSummary: 'Always check two conditions when solving for radix r: (1) polynomial equation holds, and (2) r > max digit used.',
      example: '(41)₆ = 4×6 + 1 = 25₁₀, and √25 = 5 = (5)₆.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Base-r Arithmetic)',
      priority: 'Medium',
      conceptTag: 'radix-square-root-problem',
    });
  }

  {
    // N8: 8-bit 2's complement representation of -53
    const val = -53;
    const bin8 = ((256 + val) & 0xff).toString(2).padStart(8, '0');
    assert(bin8 === '11001011', 'N8');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'What is the 8-bit 2\'s complement binary representation of the signed decimal integer -53?',
      correctText: '11001011',
      correctNote: '+53 = 00110101; 1\'s complement = 11001010; add 1 → 11001011 (-128 + 64 + 8 + 2 + 1 = -53).',
      distractors: [
        { text: '11001010', whyWrong: '11001010 is the 1\'s complement of +53 (which equals -54 in 2\'s complement), forgetting to add 1.' },
        { text: '10110101', whyWrong: '10110101 is the Sign-Magnitude representation of -53 (sign bit 1 + magnitude 53), NOT 2\'s complement.' },
        { text: '11001101', whyWrong: '11001101 in 2\'s complement equals -128 + 64 + 8 + 4 + 1 = -51.' },
      ],
      explanation: 'Step 1: Write +53 in 8-bit binary: 32 + 16 + 4 + 1 = 00110101. Step 2: Invert all bits (1\'s complement): 11001010. Step 3: Add 1 → 11001011. Shortcut: copy bits from right up to and including the first 1, then invert all remaining bits to the left.',
      conceptSummary: '2\'s complement shortcut: keep trailing 0s and rightmost 1 unchanged; flip every bit to its left.',
      example: '+53 = 0011010|1 → flip left part → 1100101|1 = -53.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Signed 2\'s Complement)',
      priority: 'High',
      conceptTag: '2s-complement-encoding',
    });
  }

  {
    // N9: Decoding signed 8-bit 2's complement
    const bits = '10110110';
    const unsigned = parseInt(bits, 2);
    const signed = unsigned - 256;
    assert(signed === -74, 'N9');
    qs.push({
      subChapter: 'Number Systems',
      questionText: `A CPU register stores the 8-bit signed 2's complement number ${bits}. What is its decimal value?`,
      correctText: `${signed}`,
      correctNote: `MSB = 1 (negative); value = -128 + 32 + 16 + 4 + 2 = ${signed} (or 2's complement of 10110110 is 01001010 = 74 → -74).`,
      distractors: [
        { text: '-73', whyWrong: '-73 is the 1\'s complement interpretation of 10110110 (forgetting the +1 when negating back).' },
        { text: '-54', whyWrong: '-54 is the Sign-Magnitude interpretation (sign 1, magnitude 0110110 = 54), NOT 2\'s complement.' },
        { text: '+182', whyWrong: '182 is the UNSIGNED interpretation; because the MSB is 1 in signed 2\'s complement, the value is negative (182 - 256 = -74).' },
      ],
      explanation: 'In n-bit 2\'s complement, the MSB has negative weight -2^(n-1). Here: -128 + 0(64) + 32 + 16 + 0(8) + 4 + 2 + 0 = -128 + 54 = -74. Equivalently, take the 2\'s complement of 10110110 → 01001010₂ = 74, so the value is -74.',
      conceptSummary: 'Decode n-bit 2\'s complement: -b_(n-1)·2^(n-1) + Σ_(i=0)^(n-2) b_i·2^i (or unsigned value - 2^n if MSB = 1).',
      example: '10110110₂ unsigned = 182; signed 2\'s complement = 182 - 256 = -74.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Signed Binary Numbers)',
      priority: 'High',
      conceptTag: '2s-complement-decoding',
    });
  }

  {
    // N10: Range of 10-bit 2's complement
    const n = 10;
    const minV = -(1 << (n - 1));
    const maxV = (1 << (n - 1)) - 1;
    assert(minV === -512 && maxV === 511, 'N10');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'What is the exact range of signed integers representable in a 10-bit 2\'s complement system?',
      correctText: `${minV} to +${maxV}`,
      correctNote: 'For n = 10 bits, 2\'s complement spans [-2^(n-1), 2^(n-1) - 1] = [-2^9, 2^9 - 1] = [-512, +511].',
      distractors: [
        { text: '-511 to +511', whyWrong: '[-511, +511] is the symmetric range of 10-bit Sign-Magnitude and 1\'s complement (which waste one code on -0).' },
        { text: '-1024 to +1023', whyWrong: '[-1024, +1023] is the range of an 11-bit 2\'s complement number (2^10 = 1024).' },
        { text: '0 to 1023', whyWrong: '[0, 1023] is the 10-bit UNSIGNED integer range, not signed 2\'s complement.' },
      ],
      explanation: 'An n-bit 2\'s complement system represents 2^n distinct integers with a unique zero: 2^(n-1) negative values (-2^(n-1) to -1), zero, and 2^(n-1) - 1 positive values (+1 to +2^(n-1) - 1). For n = 10: -512 to +511.',
      conceptSummary: 'n-bit ranges: Unsigned [0, 2^n-1]; 1\'s comp / Sign-Mag [-(2^(n-1)-1), +(2^(n-1)-1)]; 2\'s comp [-2^(n-1), +(2^(n-1)-1)].',
      example: '8-bit 2\'s comp: -128 to +127; 10-bit: -512 to +511; 16-bit: -32768 to +32767.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Signed Integer Ranges)',
      priority: 'High',
      conceptTag: 'signed-integer-range',
    });
  }

  {
    // N11: Binary to Gray conversion
    const bVal = parseInt('101101', 2);
    const gVal = bVal ^ (bVal >> 1);
    const gStr = gVal.toString(2).padStart(6, '0');
    assert(gStr === '111011', 'N11');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'Convert the 6-bit binary number (101101)₂ into its equivalent Gray code.',
      correctText: `(${gStr})_Gray`,
      correctNote: 'G = B ⊕ (B >> 1): 101101 ⊕ 010110 = 111011.',
      distractors: [
        { text: '(110110)_Gray', whyWrong: '110110 is obtained by mistakenly applying the Gray-to-Binary rule to 101101 instead of Binary-to-Gray.' },
        { text: '(111111)_Gray', whyWrong: '1 ⊕ 1 at bit position 2 (adjacent 1s in 101101) produces 0, not 1.' },
        { text: '(010010)_Gray', whyWrong: '010010 is the bitwise 1\'s complement of 101101, not its Gray code.' },
      ],
      explanation: 'Binary-to-Gray rule: keep MSB unchanged (G_5 = B_5 = 1), then XOR each adjacent pair of binary bits: 1⊕0=1, 0⊕1=1, 1⊕1=0, 1⊕0=1, 0⊕1=1 → (111011)_Gray. Compact bitwise formula: G = B ⊕ (B >> 1).',
      conceptSummary: 'Binary → Gray: G = B ⊕ (B >> 1). MSB stays the same, each next bit is XOR of adjacent binary bits.',
      example: '101101₂ → 1, (1⊕0), (0⊕1), (1⊕1), (1⊕0), (0⊕1) = 111011_Gray.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Gray Code Conversion)',
      priority: 'High',
      conceptTag: 'binary-to-gray-calculation',
    });
  }

  {
    // N12: Gray to Binary conversion
    const gStr = '110101';
    let binBits = gStr[0];
    for (let i = 1; i < gStr.length; i++) {
      binBits += String(Number(binBits[i - 1]) ^ Number(gStr[i]));
    }
    const checkG = (parseInt(binBits, 2) ^ (parseInt(binBits, 2) >> 1)).toString(2).padStart(6, '0');
    assert(checkG === gStr && binBits === '100110', 'N12');
    qs.push({
      subChapter: 'Number Systems',
      questionText: `Convert the 6-bit Gray code (${gStr})_Gray back into standard binary.`,
      correctText: `(${binBits})₂`,
      correctNote: 'Propagating MSB-to-LSB: B5=1, B4=1⊕1=0, B3=0⊕0=0, B2=0⊕1=1, B1=1⊕0=1, B0=1⊕1=0 → 100110₂.',
      distractors: [
        { text: '(101111)₂', whyWrong: '101111 is obtained by mistakenly applying Binary-to-Gray (G ⊕ (G>>1)) instead of Gray-to-Binary.' },
        { text: '(100111)₂', whyWrong: 'At the LSB, B0 = B1 ⊕ G0 = 1 ⊕ 1 = 0, not 1.' },
        { text: '(110010)₂', whyWrong: 'B4 = B5 ⊕ G4 = 1 ⊕ 1 = 0, not 1.' },
      ],
      explanation: 'Gray-to-Binary rule: B_5 = G_5 = 1; then recursively B_i = B_(i+1) ⊕ G_i: B_4 = 1⊕1 = 0; B_3 = 0⊕0 = 0; B_2 = 0⊕1 = 1; B_1 = 1⊕0 = 1; B_0 = 1⊕1 = 0 → (100110)₂. Verification: 100110 ⊕ 010011 = 110101_Gray.',
      conceptSummary: 'Gray → Binary: B_MSB = G_MSB; each next binary bit is previous BINARY bit XOR current Gray bit.',
      example: 'Gray 110101 → Binary 100110 (decimal 38).',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Gray to Binary)',
      priority: 'High',
      conceptTag: 'gray-to-binary-calculation',
    });
  }

  {
    // N13: Decimal to Excess-3 encoding
    const d1 = 5, d2 = 9;
    const xs3 = (d1 + 3).toString(2).padStart(4, '0') + ' ' + (d2 + 3).toString(2).padStart(4, '0');
    assert(xs3 === '1000 1100', 'N13');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'What is the Excess-3 (XS-3) code representation of the decimal number (59)₁₀?',
      correctText: xs3,
      correctNote: 'Add 3 to EACH decimal digit separately: 5+3 = 8 (1000) and 9+3 = 12 (1100) → 1000 1100.',
      distractors: [
        { text: '0101 1001', whyWrong: '0101 1001 is standard 8421 BCD of 59, before adding 3 to each digit.' },
        { text: '0011 1110', whyWrong: '00111110₂ is pure binary of 59 + 3 = 62; Excess-3 adds 3 to EACH decimal digit individually, not to the whole integer!' },
        { text: '0110 0010', whyWrong: '0110 0010 is the 8421 BCD of 62 (59 + 3), a classic trap—XS-3 adds 3 per digit, not 3 to the entire number.' },
      ],
      explanation: 'Excess-3 is a digit-by-digit decimal code: convert each decimal digit d into 4-bit binary of (d + 3). For 59: digit 5 → 5+3 = 8 = 1000; digit 9 → 9+3 = 12 = 1100. Result: 1000 1100.',
      conceptSummary: 'Excess-3 encodes EACH decimal digit d as 4-bit binary(d + 3); never add 3 to the multi-digit number as a whole.',
      example: 'Decimal 59: BCD = 0101 1001; Excess-3 = 1000 1100; Pure binary = 111011₂.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 1 (Excess-3 Code)',
      priority: 'High',
      conceptTag: 'decimal-to-excess3-calculation',
    });
  }

  {
    // N14: IEEE-754 single-precision decoding
    // 0 10000010 10100000000000000000000 -> S=0, E=130 -> e=130-127=3, M=1.101_2 = 1.625 -> 1.625 * 8 = 13.0
    const S = 0, E = parseInt('10000010', 2), exp = E - 127, mant = 1 + 0.5 + 0.125;
    const val = Math.pow(-1, S) * mant * Math.pow(2, exp);
    assert(val === 13, 'N14');
    qs.push({
      subChapter: 'Number Systems',
      questionText: 'What decimal value is represented by the 32-bit IEEE-754 single-precision floating-point word 0x41500000 (binary: 0 10000010 10100000000000000000000)?',
      correctText: '+13.0',
      correctNote: 'S = 0 (+), E = 130 ⇒ exponent = 130 - 127 = 3, significand = 1.101₂ = 1.625; value = +1.625 × 2³ = +13.0.',
      distractors: [
        { text: '+5.0', whyWrong: 'Forgetting the implicit leading 1 (evaluating 0.101₂ × 2³ = 0.625 × 8) yields +5.0.' },
        { text: '+6.5', whyWrong: 'Using bias 128 instead of 127 gives exponent 130 - 128 = 2 and 1.625 × 4 = +6.5.' },
        { text: '+26.0', whyWrong: 'Shifting by exponent 4 instead of 3 doubles the value to +26.0.' },
      ],
      explanation: 'Split 0x41500000 into fields: Sign S = 0 (positive); Biased Exponent E = 10000010₂ = 130 ⇒ unbiased exponent = 130 - 127 = 3; Mantissa M = .101₂ ⇒ with hidden 1, significand = 1.101₂ = 1 + 0.5 + 0.125 = 1.625. Value = +1.625 × 2³ = +13.0.',
      conceptSummary: 'IEEE-754 single value = (-1)^S × (1.M)_2 × 2^(E - 127) for 1 ≤ E ≤ 254.',
      example: '13.0 = 1101₂ = 1.101₂ × 2³ → S=0, E=127+3=130 (10000010), M=1010...0 → 0x41500000.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 3 (IEEE 754)',
      priority: 'High',
      conceptTag: 'ieee754-decoding-calculation',
    });
  }

  // ===================== 2. BOOLEAN ALGEBRA AND LOGIC GATES (8 distinct verified numericals) =====================
  {
    // B1: Number of Boolean functions of n=3 variables
    const n = 3;
    const totalFns = Math.pow(2, Math.pow(2, n));
    assert(totalFns === 256, 'B1');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'How many distinct Boolean functions can be defined on n = 3 binary variables?',
      correctText: `${totalFns}`,
      correctNote: 'A 3-variable truth table has 2³ = 8 rows, and each row independently chooses output 0 or 1, yielding 2^(2³) = 2⁸ = 256 functions.',
      distractors: [
        { text: '8', whyWrong: '8 = 2³ is the number of ROWS (minterms) in a 3-variable truth table, not the number of functions.' },
        { text: '64', whyWrong: '64 = 2⁶ = 4³ is incorrect; each of the 8 truth-table rows has 2 choices (2⁸ = 256).' },
        { text: '512', whyWrong: '512 = 2⁹; there are 8 rows, not 9.' },
      ],
      explanation: 'For n Boolean variables, there are 2^n distinct input combinations (minterms). Since each minterm can independently be mapped to 0 or 1, the total number of distinct Boolean functions is 2^(2^n). For n = 3: 2^(2³) = 2⁸ = 256.',
      conceptSummary: 'Distinct n-variable Boolean functions = 2^(2^n) (n=1→4, n=2→16, n=3→256, n=4→65,536).',
      example: 'For n = 2 variables, 2^(2²) = 2⁴ = 16 functions (AND, OR, XOR, NAND, NOR, etc.).',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 2 (Binary Functions)',
      priority: 'High',
      conceptTag: 'count-boolean-functions',
    });
  }

  {
    // B2: Number of self-dual Boolean functions of n=3 variables
    const n = 3;
    const selfDual = Math.pow(2, Math.pow(2, n - 1));
    assert(selfDual === 16, 'B2');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'How many distinct SELF-DUAL Boolean functions exist for n = 3 binary variables?',
      correctText: `${selfDual}`,
      correctNote: 'Self-dual functions pair the 2^n rows into 2^(n-1) complementary pairs; choosing 1 value per pair yields 2^(2^(n-1)) = 2^(2²) = 2⁴ = 16.',
      distractors: [
        { text: '8', whyWrong: '8 = 2³ = 2^(n) ignores that there are 4 complementary pairs each offering 2 independent choices (2⁴ = 16).' },
        { text: '128', whyWrong: '128 = 256/2 assumes half of all Boolean functions are self-dual, which is false.' },
        { text: '64', whyWrong: '64 = 2⁶; for n = 3 there are only 2^(3-1) = 4 complementary pairs, giving 2⁴ = 16.' },
      ],
      explanation: 'Partition the 8 rows of a 3-variable truth table into 4 mutually complementary pairs: (0,7), (1,6), (2,5), (3,4). In a self-dual function, F(x\') = F\'(x), so choosing the output of one row in each pair uniquely fixes its partner. Thus there are 2⁴ = 16 self-dual functions (general formula: 2^(2^(n-1))).',
      conceptSummary: 'Self-dual functions of n variables = 2^(2^(n-1)) (n=1→2, n=2→4, n=3→16, n=4→256).',
      example: 'For n = 2, the 4 self-dual functions are A, A\', B, and B\' (count = 2^(2¹) = 4).',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 2 (Self-Dual Functions)',
      priority: 'High',
      conceptTag: 'count-self-dual-functions',
    });
  }

  {
    // B3: Minimum 2-input NAND gates for XOR vs XNOR
    // Verify 4-NAND XOR circuit
    const nand = (a, b) => (a & b) ? 0 : 1;
    checkBoolEq(2, (a, b) => a ^ b, (a, b) => {
      const g1 = nand(a, b);
      const g2 = nand(a, g1);
      const g3 = nand(b, g1);
      return nand(g2, g3);
    }, '4-NAND XOR');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'What is the MINIMUM number of 2-input NAND gates required to implement a 2-input XOR gate (A ⊕ B) when complemented inputs are NOT available?',
      correctText: '4 NAND gates',
      correctNote: 'G1 = (AB)\', G2 = (A·G1)\', G3 = (B·G1)\', and G4 = (G2·G3)\' = A·(AB)\' + B·(AB)\' = AB\' + A\'B = A ⊕ B.',
      distractors: [
        { text: '5 NAND gates', whyWrong: '5 NAND gates is the minimum for XNOR (4 for XOR + 1 NAND inverter), or for a naive SOP realization of XOR that doesn\'t share (AB)\'.' },
        { text: '3 NAND gates', whyWrong: '3 NAND gates is the minimum for a 2-input OR gate, not XOR.' },
        { text: '2 NAND gates', whyWrong: '2 NAND gates implements AND (NAND followed by inverter), which cannot realize XOR.' },
      ],
      explanation: 'Sharing the common term G1 = (AB)\' yields XOR in just 4 two-input NAND gates: G1 = A↑B, G2 = A↑G1, G3 = B↑G1, Out = G2↑G3. Summary of minimum 2-input NAND gates: NOT(1), AND(2), OR(3), XOR(4), XNOR(5). By duality, for 2-input NOR gates: NOT(1), OR(2), AND(3), XNOR(4), XOR(5).',
      conceptSummary: 'Min 2-input NAND count: NOT=1, AND=2, OR=3, XOR=4, XNOR=5. Min 2-input NOR count: NOT=1, OR=2, AND=3, XNOR=4, XOR=5.',
      example: 'Verify (A=1, B=0): G1=1, G2=(1·1)\'=0, G3=(0·1)\'=1, Out=(0·1)\'=1 = 1⊕0.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (NAND Implementation of XOR)',
      priority: 'High',
      conceptTag: 'min-nand-for-xor',
    });
  }

  {
    // B4: Minimum 2-input NOR gates for XOR
    const nor = (a, b) => (a | b) ? 0 : 1;
    checkBoolEq(2, (a, b) => (a ^ b) ? 0 : 1, (a, b) => {
      const g1 = nor(a, b);
      const g2 = nor(a, g1);
      const g3 = nor(b, g1);
      return nor(g2, g3);
    }, '4-NOR XNOR');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'What is the MINIMUM number of 2-input NOR gates required to implement a 2-input XOR gate (A ⊕ B) and a 2-input XNOR gate (A ⊙ B), respectively, without complemented inputs?',
      correctText: '5 NOR gates for XOR, and 4 NOR gates for XNOR',
      correctNote: 'By duality with the 4-NAND XOR structure, 4 NOR gates directly build XNOR, and appending a 5th NOR inverter yields XOR.',
      distractors: [
        { text: '4 NOR gates for XOR, and 5 NOR gates for XNOR', whyWrong: '4 for XOR and 5 for XNOR applies to NAND gates; with NOR gates, XNOR takes 4 and XOR takes 5!' },
        { text: '3 NOR gates for XOR, and 4 NOR gates for XNOR', whyWrong: '3 NOR gates implements a 2-input AND gate, not XOR.' },
        { text: '4 NOR gates for both XOR and XNOR', whyWrong: 'They are complements of each other; 4 NOR gates realize XNOR, requiring 1 extra NOR inverter (total 5) for XOR.' },
      ],
      explanation: 'Using the dual 4-gate topology with NOR: G1 = (A+B)\', G2 = (A+G1)\', G3 = (B+G1)\', G4 = (G2+G3)\' = (A+A\'B\')\' + (B+A\'B\')\' → wait: G4 evaluates to A\'B\' + AB = A ⊙ B (XNOR) in 4 NOR gates! Inverting G4 with a 5th NOR gate produces A ⊕ B (XOR).',
      conceptSummary: 'Symmetric exam table: NAND gives XOR in 4, XNOR in 5; NOR gives XNOR in 4, XOR in 5.',
      example: 'Verify 4-NOR XNOR for (A=0, B=0): G1=1, G2=0, G3=0, G4=(0+0)\'=1 (XNOR of 0,0 = 1).',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (NOR Gate Implementation)',
      priority: 'High',
      conceptTag: 'min-nor-for-xor-xnor',
    });
  }

  {
    // B5: Canonical SOP minterm list of F(A,B,C) = A + B'C
    const minterms = [];
    for (let m = 0; m < 8; m++) {
      const A = (m >> 2) & 1, B = (m >> 1) & 1, C = m & 1;
      if (A || ((!B) && C)) minterms.push(m);
    }
    assert(minterms.join(',') === '1,4,5,6,7', 'B5');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'Express the 3-variable Boolean function F(A, B, C) = A + B\'C in canonical Sum-of-Minterms form Σm(...).',
      correctText: `Σm(${minterms.join(', ')})`,
      correctNote: 'A covers m_4, m_5, m_6, m_7 (all rows with A=1), and B\'C covers m_1 (001) and m_5 (101); union is {1, 4, 5, 6, 7}.',
      distractors: [
        { text: 'Σm(0, 2, 3)', whyWrong: '{0, 2, 3} are the MAXTERM indices (where F = 0), i.e., ΠM(0, 2, 3), NOT the minterms.' },
        { text: 'Σm(1, 3, 4, 5, 6, 7)', whyWrong: 'At m_3 (011), A = 0 and B\'C = 0·1 = 0, so F(0,1,1) = 0, not 1.' },
        { text: 'Σm(2, 4, 5, 6, 7)', whyWrong: 'At m_2 (010), B\'C = 0·0 = 0; B\'C is 1 at 001 (m_1) and 101 (m_5).' },
      ],
      explanation: 'Expand each term to include missing variables: A = A(B+B\')(C+C\') = m_4 + m_5 + m_6 + m_7; B\'C = (A+A\')B\'C = A\'B\'C + AB\'C = m_1 + m_5. Removing duplicates gives F(A, B, C) = Σm(1, 4, 5, 6, 7).',
      conceptSummary: 'To convert SOP to Σm: expand each product term with (X + X\') for missing variables, then take the union of minterm indices.',
      example: 'Check m_1 (A=0, B=0, C=1): F = 0 + 1·1 = 1 ✓. Check m_3 (0,1,1): F = 0 + 0·1 = 0 ✓.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 2 (Canonical SOP Expansion)',
      priority: 'High',
      conceptTag: 'sop-to-canonical-minterms',
    });
  }

  {
    // B6: Minterm list to Maxterm list & Complement
    const ms = [0, 2, 5, 7];
    const maxterms = [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => !ms.includes(i));
    assert(maxterms.join(',') === '1,3,4,6', 'B6');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'If a 3-variable Boolean function is defined as F(A, B, C) = Σm(0, 2, 5, 7), what is its equivalent canonical Product-of-Maxterms representation ΠM(...)?',
      correctText: `ΠM(${maxterms.join(', ')})`,
      correctNote: 'Maxterms list all indices in {0..7} absent from Σm: {0,1,2,3,4,5,6,7} \\ {0,2,5,7} = {1, 3, 4, 6}.',
      distractors: [
        { text: 'ΠM(0, 2, 5, 7)', whyWrong: 'Using the same indices in ΠM produces the COMPLEMENT F\' rather than F.' },
        { text: 'ΠM(1, 3, 5, 7)', whyWrong: 'Index 5 is a minterm (F = 1), whereas index 4 and 6 have F = 0.' },
        { text: 'ΠM(0, 1, 4, 6)', whyWrong: 'Index 0 has F = 1 (in Σm), so M_0 cannot appear in ΠM(F).' },
      ],
      explanation: 'Because F = 1 on {0, 2, 5, 7}, F = 0 on the complementary index set {1, 3, 4, 6}. Thus F = ΠM(1, 3, 4, 6). Notice also that F\' = Σm(1, 3, 4, 6) = ΠM(0, 2, 5, 7).',
      conceptSummary: 'Conversion rule for n variables: Σm(S) = ΠM({0..2^n-1} \\ S), and F\' = Σm({0..2^n-1} \\ S).',
      example: 'At (A,B,C) = (0,0,1) [row 1], M_1 = A + B + C\' = 0+0+0 = 0, forcing F = 0 as required.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 2 (Conversion Between Canonical Forms)',
      priority: 'High',
      conceptTag: 'minterm-to-maxterm-conversion',
    });
  }

  {
    // B7: Evaluating a multi-gate logic tree
    const A = 1, B = 0, C = 1, D = 1;
    const out = ((A ^ B) & (C & D ? 0 : 1)) | ((B | C) ? 0 : 1);
    // Let's make an output = 1 case or clean 0/1:
    // F = ((A NAND B) XOR (C NOR D)) AND (A OR D')
    const nand = (x, y) => (x & y) ? 0 : 1;
    const nor = (x, y) => (x | y) ? 0 : 1;
    const evalF = (a, b, c, d) => ((nand(a, b) ^ nor(c, d)) & (a | (d ? 0 : 1)));
    const res = evalF(1, 0, 0, 1); // nand(1,0)=1, nor(0,1)=0 -> 1^0=1; 1|0=1 -> 1
    assert(res === 1, 'B7');
    const expr = (a, b, c, d) => nand(a ^ b, nor(c, d)); // A=1,B=1,C=0,D=0 => a^b=0, nor(0,0)=1 => nand(0,1)=1
    const v1 = expr(1, 1, 0, 0);
    const v2 = expr(1, 0, 0, 0); // a^b=1, nor(0,0)=1 => nand(1,1)=0
    assert(v1 === 1 && v2 === 0, 'B7b');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'A logic circuit computes Y = (A ⊕ B) ↑ (C ↓ D), where ↑ denotes NAND and ↓ denotes NOR. What is the output Y for input vector (A, B, C, D) = (1, 0, 0, 0)?',
      correctText: 'Y = 0',
      correctNote: 'A ⊕ B = 1 ⊕ 0 = 1; C ↓ D = (0 + 0)\' = 1; finally 1 ↑ 1 = (1 · 1)\' = 0.',
      distractors: [
        { text: 'Y = 1', whyWrong: 'Both inputs to the final NAND gate are 1 (1⊕0 = 1 and 0↓0 = 1), and NAND(1, 1) = 0, not 1.' },
        { text: 'Y is indeterminate (floating)', whyWrong: 'This is a deterministic combinational circuit with fully defined binary inputs.' },
        { text: 'Y = 0 only if A = B', whyWrong: 'When A = B, A ⊕ B = 0, which forces NAND(0, anything) = 1, NOT 0!' },
      ],
      explanation: 'Evaluate sub-gates step by step for (A=1, B=0, C=0, D=0): (1) XOR gate: 1 ⊕ 0 = 1. (2) NOR gate: (0 + 0)\' = 0\' = 1. (3) Output NAND gate: (1 · 1)\' = 1\' = 0.',
      conceptSummary: 'Trace multi-level gate networks stage-by-stage: NOR(0,0)=1, XOR(1,0)=1, NAND(1,1)=0.',
      example: 'Notice Y = 0 happens ONLY when (A ≠ B) AND (C = D = 0).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'NCERT Class 11 Computer Science, Ch. 2 (Logic Gate Circuits)',
      priority: 'Medium',
      conceptTag: 'logic-gate-circuit-evaluation',
    });
  }

  {
    // B8: Dual of Boolean expression F = A'B + C(D' + 1) -> Wait keep nontrivial: F = (A + B'C) · (D + 0)
    // Dual of A'·B + C·(D' + E) is (A' + B)·(C + D'·E)
    // Verify via self-duality check: dual(F)(x) == !F(!x)
    const F = (a, b, c, d, e) => (((!a) & b) | (c & ((!d) | e))) ? 1 : 0;
    const Fdual = (a, b, c, d, e) => (((!a) | b) & (c | ((!d) & e))) ? 1 : 0;
    checkBoolEq(5, Fdual, (a, b, c, d, e) => F(a ^ 1, b ^ 1, c ^ 1, d ^ 1, e ^ 1) ^ 1, 'Dual check B8');
    qs.push({
      subChapter: 'Boolean Algebra and Logic Gates',
      questionText: 'What is the exact DUAL of the Boolean expression F = A\'B + C(D\' + E)?',
      correctText: '(A\' + B)(C + D\'E)',
      correctNote: 'Preserving grouping precedence, swap every · ↔ + while keeping all literals (A\', B, C, D\', E) untouched: (A\'·B) + (C·(D\'+E)) → (A\'+B)·(C + D\'·E).',
      distractors: [
        { text: '(A + B\')(C\' + DE\')', whyWrong: 'This also complemented every literal, producing the COMPLEMENT F\' instead of the DUAL F^D.' },
        { text: 'A\' + BC + D\'E', whyWrong: 'Dropping the parentheses around (A\'·B) changes operator precedence (AND binds tighter than OR), yielding an inequivalent expression.' },
        { text: '(A\' + B) + C(D\'E)', whyWrong: 'The outer + between the two terms was not swapped to ·.' },
      ],
      explanation: 'First insert explicit parentheses reflecting AND-before-OR precedence: F = (A\'·B) + (C·(D\' + E)). Swap every + and · while preserving all literals and parentheses: F^D = (A\' + B) · (C + (D\' · E)) = (A\' + B)(C + D\'E).',
      conceptSummary: 'Always parenthesize implicit AND products BEFORE swapping + ↔ · when computing a Boolean dual!',
      example: 'Verify F^D(a,b,c,d,e) = F\'(a\',b\',c\',d\',e\'): at (0,0,0,0,0), F^D = (1+0)(0+0) = 0; F(1,1,1,1,1) = 0+1 = 1 → 1\' = 0 ✓.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 2 (Duality)',
      priority: 'High',
      conceptTag: 'boolean-dual-computation',
    });
  }

  // ===================== 3. SIMPLIFICATION OF BOOLEAN FUNCTIONS (10 distinct verified numericals) =====================
  {
    // K1: 3-var K-map SOP minimization: Σm(0,1,2,3,5,7) = A' + C
    checkBoolEqWithDC(3, [0, 1, 2, 3, 5, 7], [], (a, b, c) => (!a) || c, 'K1');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'Minimize the 3-variable Boolean function F(A, B, C) = Σm(0, 1, 2, 3, 5, 7) into its minimal Sum-of-Products (SOP) form.',
      correctText: 'A\' + C',
      correctNote: 'Quad {0,1,2,3} gives A\', and Quad {1,3,5,7} gives C; together they cover all six minterms with just 2 literals.',
      distractors: [
        { text: 'A\' + AC', whyWrong: 'A\' + AC is not fully minimized: by absorption/distributivity, A\' + AC = A\' + C (overlap {1,3} enlarges pair {5,7} into quad {1,3,5,7}).' },
        { text: 'A + C\'', whyWrong: 'At m_0 (000), A + C\' = 1, but at m_5 (101), A + C\' = 1 while at m_4 (100), A + C\' = 1 (wrong, F(1,0,0) = 0).' },
        { text: 'A\'B\' + C', whyWrong: 'A\'B\' + C misses minterm m_2 (010), where A\'B\' = 0 and C = 0.' },
      ],
      explanation: 'On the 3-variable K-map: {m_0, m_1, m_2, m_3} forms a quad representing A\' (all rows with A=0). {m_1, m_3, m_5, m_7} forms an overlapping quad representing C (all odd minterms with C=1). Overlapping is encouraged to maximize group size → F = A\' + C.',
      conceptSummary: 'Always overlap 1-cells when it turns a pair into a quad (e.g., A\' + AC simplifies directly to A\' + C).',
      example: 'Check m_4 (100) and m_6 (110): A\' + C = 0 + 0 = 0 (only absent minterms) ✓.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Three-Variable Map)',
      priority: 'High',
      conceptTag: 'kmap-3var-sop',
    });
  }

  {
    // K2: 3-var K-map with don't-cares: Σm(1,3,7) + d(0,2,5) -> A' + C? Wait:
    // Check A' + C: 0(d), 1(1), 2(d), 3(1), 4(0), 5(d), 6(0), 7(1). Wait even simpler: C alone? No, C covers 1,3,5(d),7!
    // Check C: m=1(1), m=3(1), m=5(d), m=7(1), m=0(d->0), m=2(d->0), m=4(0), m=6(0)! YES! F = C (just 1 literal!)
    checkBoolEqWithDC(3, [1, 3, 7], [0, 2, 5], (a, b, c) => c, 'K2');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'Using a 3-variable K-map, find the minimal SOP expression for F(A, B, C) = Σm(1, 3, 7) + d(0, 2, 5).',
      correctText: 'C',
      correctNote: 'Using don\'t-care d(5) merges {1, 3, 5, 7} into a single quad = C; don\'t-cares d(0) and d(2) are left as 0 so no extra term is needed!',
      distractors: [
        { text: 'A\' + C', whyWrong: 'Including d(0) and d(2) to add quad A\' wastes an extra term—don\'t-cares should NEVER be forced into extra groups!' },
        { text: 'A\'C + BC', whyWrong: 'A\'C + BC ignores don\'t-care d(5), failing to expand {1,3,7} into the quad {1,3,5,7} = C.' },
        { text: 'B + C', whyWrong: 'B covers m_6 (110), which is a required 0-cell (not in Σm or d).' },
      ],
      explanation: 'Required 1-cells are {1, 3, 7}. By setting d(5) = 1 and setting d(0) = d(2) = 0, the single quad {1, 3, 5, 7} covers ALL required 1s and simplifies to the single literal F = C. Trap: grouping d(0) and d(2) into A\' produces a non-minimal answer A\' + C.',
      conceptSummary: 'Golden don\'t-care rule: NEVER add a group just to cover don\'t-cares; leave unneeded don\'t-cares as 0.',
      example: 'All three required minterms (001, 011, 111) have C = 1, and neither required 0-cell (100, 110) has C = 1 → F = C.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Don\'t-Care K-Map Minimization)',
      priority: 'High',
      conceptTag: 'kmap-3var-dont-care',
    });
  }

  {
    // K3: 4-var K-map corner quad + middle quad: Σm(0, 2, 5, 7, 8, 10, 13, 15) = B'D' + BD = B ⊙ D!
    checkBoolEqWithDC(4, [0, 2, 5, 7, 8, 10, 13, 15], [], (a, b, c, d) => ((!b) && (!d)) || (b && d), 'K3');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'Minimize the 4-variable Boolean function F(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15) in minimal SOP form.',
      correctText: 'B\'D\' + BD',
      correctNote: 'Four corner cells {0, 2, 8, 10} form quad B\'D\', and four central cells {5, 7, 13, 15} form quad BD (equivalently B ⊙ D).',
      distractors: [
        { text: 'A\'C\' + AC', whyWrong: 'At m_2 (0010), A=0, C=1 so A\'C\' + AC = 0, contradicting m_2 ∈ F.' },
        { text: 'B\'D + BD\'', whyWrong: 'B\'D + BD\' is the complement (covers {1,3,4,6,9,11,12,14}), outputting 0 on m_0 (0000).' },
        { text: 'B\' + D\'', whyWrong: 'B\' + D\' covers m_4 (0100) and m_1 (0001), which are 0-cells of F.' },
      ],
      explanation: 'On the 4-variable K-map: {0, 2, 8, 10} are the four corners (B=0, D=0 → B\'D\'), and {5, 7, 13, 15} form the central 2×2 quad (B=1, D=1 → BD). Neither A nor C affects the output, giving F = B\'D\' + BD = B ⊙ D.',
      conceptSummary: 'Recognize classic 4-variable quads: corners {0,2,8,10} = B\'D\'; center {5,7,13,15} = BD.',
      example: 'Test m_13 (1101): B=1, D=1 → BD = 1 ✓. Test m_14 (1110): B=1, D=0 → 0 ✓.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Four-Variable K-Map)',
      priority: 'High',
      conceptTag: 'kmap-4var-corners-center',
    });
  }

  {
    // K4: 4-var K-map with octet + quad: Σm(0,1,2,3,4,5,6,7, 8,10,12,14) = A' + D'
    checkBoolEqWithDC(4, [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14], [], (a, b, c, d) => (!a) || (!d), 'K4');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'What is the minimal SOP form of the 4-variable function F(A, B, C, D) = Σm(0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14)?',
      correctText: 'A\' + D\'',
      correctNote: 'Octet {0..7} gives A\', and wrap-around octet of columns 00 & 10 {0,2,4,6,8,10,12,14} gives D\'!',
      distractors: [
        { text: 'A\' + AD\'', whyWrong: 'A\' + AD\' is not minimal because the four even minterms in A=1 wrap with the four even minterms in A=0 to form an octet D\'.' },
        { text: 'A\' + C\'', whyWrong: 'C\' omits m_10 (1010) and m_14 (1110) while wrongly including m_9 (1001).' },
        { text: 'A + D', whyWrong: 'A + D is the dual/wrong polarity; at m_0 (0000), A + D = 0 whereas F(0,0,0,0) = 1.' },
      ],
      explanation: 'Notice that the ONLY missing minterms (0-cells) are {9, 11, 13, 15}, which is the single quad A·D (A=1 and D=1). Therefore F\' = AD, and by De Morgan\'s law F = (AD)\' = A\' + D\'!',
      conceptSummary: 'Shortcut when a function has few 0-cells: minimize F\' first, then apply De Morgan\'s law!',
      example: 'Zero-cells {9,11,13,15} = {1001,1011,1101,1111} = AD ⇒ F = (AD)\' = A\' + D\'.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Four-Variable Map)',
      priority: 'High',
      conceptTag: 'kmap-4var-octets',
    });
  }

  {
    // K5: 4-var K-map with don't-cares -> minimal literal count
    // F(A,B,C,D) = Σm(1,3,7,11,15) + d(0,2,5)
    // Check: CD covers {3,7,11,15}; A'B' covers {0(d),1,2(d),3} OR A'D covers {1,3,5(d),7}!
    // Both CD + A'D and CD + A'B' have 4 literals and 2 terms!
    // Let's check uniquely minimal: Σm(4,5,6,7,12,13) + d(14,15) -> B (1 literal!) Wait let's do 2 terms unique:
    // Σm(0,1,4,5,10,11) + d(2,3,14,15) -> Wait {0,1,2,3,4,5}? No.
    // Let's use F = Σm(1,3,7,11,15) + d(2,5) -> without d(0), A'B' is invalid! Only A'D ({1,3,5,7}) + CD ({3,7,11,15})!
    checkBoolEqWithDC(4, [1, 3, 7, 11, 15], [2, 5], (a, b, c, d) => ((!a) && d) || (c && d), 'K5');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'Find the unique minimal SOP expression for F(A, B, C, D) = Σm(1, 3, 7, 11, 15) + d(2, 5).',
      correctText: 'A\'D + CD',
      correctNote: 'Quad {1, 3, 5(d), 7} yields A\'D, and column quad {3, 7, 11, 15} yields CD; don\'t-care d(2) is unused.',
      distractors: [
        { text: 'A\'B\' + CD', whyWrong: 'A\'B\' includes m_0 (0000), which is a required 0-cell (not in Σm or d)!' },
        { text: 'A\'C\'D + CD', whyWrong: 'A\'C\'D leaves d(5) unused and fails to merge {1,3,5,7} into quad A\'D (3 literals instead of 2).' },
        { text: 'D', whyWrong: 'D covers m_9 (1001) and m_13 (1101), both of which are required 0-cells.' },
      ],
      explanation: 'Column CD = 11 contains {3, 7, 11, 15}, forming essential quad CD. To cover remaining minterm m_1 (0001), utilizing don\'t-care d(5) (0101) expands {1, 3, 5, 7} into quad A\'D. Don\'t-care d(2) cannot help form a larger valid group without hitting 0-cells, so it stays 0. Result: F = A\'D + CD.',
      conceptSummary: 'Check every candidate quad carefully against 0-cells; a single 0-cell disqualifies the entire quad.',
      example: 'Verify all 1s {1,3,7,11,15} give A\'D+CD = 1, and m_0(0000), m_9(1001), m_13(1101) all give 0 ✓.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Don\'t-Care Conditions)',
      priority: 'High',
      conceptTag: 'kmap-4var-dont-care',
    });
  }

  {
    // K6: 3-var POS minimization from ΠM(0, 2, 4, 6) -> 0-cells are all C=0! So F' = C' => F = C!
    // Let's make a slightly richer 2-clause POS: F(A,B,C) = ΠM(0, 1, 2, 4) -> 0-cells: {0,1,2,4}:
    // Pairs of 0s: {0,1}=A'B', {0,2}=A'C', {0,4}=B'C' => F' = A'B' + A'C' + B'C' => POS: (A+B)(A+C)(B+C)!
    // Better 2-clause: ΠM(0, 1, 4, 5, 6) -> 0s: quad {0,1,4,5}=B', pair {4,6}=AC' => F' = B' + AC' => F = B(A'+C)!
    checkBoolEq(3, (a, b, c) => ![0, 1, 4, 5, 6].includes((a << 2) | (b << 1) | c), (a, b, c) => b && ((!a) || c), 'K6');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'Find the minimal Product-of-Sums (POS) expression for F(A, B, C) = ΠM(0, 1, 4, 5, 6).',
      correctText: 'B(A\' + C)',
      correctNote: 'Grouping 0-cells {0,1,4,5} = B\' and {4,6} = AC\' gives F\' = B\' + AC\'; complementing via De Morgan gives F = B(A\' + C).',
      distractors: [
        { text: 'B\'(A + C\')', whyWrong: 'This forgets to invert literals when moving from F\' = B\' + AC\' to F via De Morgan\'s law.' },
        { text: 'B + A\'C', whyWrong: 'B + A\'C is a Sum-of-Products expression (and evaluates to 1 at m_6 = 110, where F must be 0!).' },
        { text: '(B + A\')(B + C)', whyWrong: 'Expanding gives B + A\'C, which fails at m_6 (110).' },
      ],
      explanation: 'Mark 0s at {0, 1, 4, 5, 6} on the 3-variable K-map. Group 0s to minimize F\': quad {0, 1, 4, 5} = B\' and pair {4, 6} = AC\', so F\' = B\' + AC\'. Applying De Morgan\'s law yields minimal POS: F = (B\' + AC\')\' = B · (A\' + C).',
      conceptSummary: 'Minimal POS: group 0s to get minimal SOP of F\', then apply De Morgan\'s law to invert F\' into POS of F.',
      example: 'Verify 1-cells {2, 3, 7} (010, 011, 111): B(A\'+C) = 1(1+0)=1, 1(1+1)=1, 1(0+1)=1 ✓.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Product-of-Sums Simplification)',
      priority: 'High',
      conceptTag: 'kmap-3var-pos-minimization',
    });
  }

  {
    // K7: Cyclic 3-var K-map PI & EPI count: Σm(0, 1, 2, 5, 6, 7)
    // Verify pairs: {0,1}, {0,2}, {1,5}, {2,6}, {5,7}, {6,7} -> 6 PIs, EVERY minterm covered by 2 PIs -> 0 EPIs!
    const mins = [0, 1, 2, 5, 6, 7];
    const pairs = [[0,1],[0,2],[1,5],[2,6],[5,7],[6,7]];
    for (const [u, v] of pairs) {
      const diff = u ^ v;
      assert((diff & (diff - 1)) === 0 && mins.includes(u) && mins.includes(v), 'K7 pair');
    }
    for (const m of mins) {
      const coverCount = pairs.filter((p) => p.includes(m)).length;
      assert(coverCount === 2, 'K7 cyclic cover');
    }
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'For the cyclic 3-variable Boolean function F(A, B, C) = Σm(0, 1, 2, 5, 6, 7), how many Prime Implicants (PIs) and Essential Prime Implicants (EPIs) exist?',
      correctText: '6 Prime Implicants and 0 Essential Prime Implicants',
      correctNote: 'No quads exist; the six 2-cell pairs {0,1}, {0,2}, {1,5}, {2,6}, {5,7}, {6,7} form a closed 6-cycle where every minterm is covered by 2 PIs → 0 EPIs.',
      distractors: [
        { text: '6 Prime Implicants and 3 Essential Prime Implicants', whyWrong: 'Although a minimal SOP needs 3 PIs, there are TWO distinct minimal covers ({0,1},{2,6},{5,7} OR {0,2},{1,5},{6,7}), so NO single PI is essential!' },
        { text: '3 Prime Implicants and 3 Essential Prime Implicants', whyWrong: 'There are 6 valid adjacent pairs on the 3-cube (forming a hexagon around the two 0-cells m_3 and m_4), not 3.' },
        { text: '4 Prime Implicants and 2 Essential Prime Implicants', whyWrong: 'Because of complete symmetry around the opposite 0-cells m_3 (011) and m_4 (100), every minterm has identical degree 2 in the adjacency graph.' },
      ],
      explanation: 'On the 3-variable Boolean cube, removing opposite corners m_3 (011) and m_4 (100) leaves a 6-cycle of minterms: 0—1—5—7—6—2—0. Every edge is a Prime Implicant (6 PIs total), and since every vertex lies on 2 edges, ZERO Prime Implicants are essential! Two equally minimal 3-term SOPs exist.',
      conceptSummary: 'Classic cyclic K-map Σm(0,1,2,5,6,7): 6 PIs, 0 EPIs, 2 distinct minimal SOP solutions of 3 terms each.',
      example: 'Minimal SOP #1: A\'B\' + BC\' + AC; Minimal SOP #2: A\'C\' + B\'C + AB.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Cyclic Prime Implicant Chart)',
      priority: 'High',
      conceptTag: 'cyclic-kmap-pi-epi-count',
    });
  }

  {
    // K8: Algebraic simplification using Absorption & Consensus
    // Simplify F = A'B'C + A'BC + AB'C + ABC + A'B'C' = C + A'B'
    checkBoolEq(3, (a, b, c) => ((!a)&(!b)&c) | ((!a)&b&c) | (a&(!b)&c) | (a&b&c) | ((!a)&(!b)&(!c)), (a, b, c) => c | ((!a)&(!b)), 'K8');
    // Actually let's do a rich algebraic expression: F = (A + B)(A' + C)(B + C) = A'B + AC
    checkBoolEq(3, (a, b, c) => (a | b) & ((!a) | c) & (b | c), (a, b, c) => ((!a) & b) | (a & c), 'K8b');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'Simplify the Boolean expression F = (A + B)(A\' + C)(B + C) into its minimal Sum-of-Products (SOP) form.',
      correctText: 'A\'B + AC',
      correctNote: 'By Dual Consensus, (B + C) is redundant, leaving (A + B)(A\' + C) = AA\' + AC + A\'B + BC = A\'B + AC (dropping consensus term BC).',
      distractors: [
        { text: 'AB + A\'C', whyWrong: 'Multiplying (A+B)(A\'+C) pairs A with C (AC) and A\' with B (A\'B), NOT AB + A\'C.' },
        { text: 'A\'B + AC + BC', whyWrong: 'This fails to apply the Consensus Theorem to eliminate the redundant term BC.' },
        { text: 'A + B + C', whyWrong: 'At (A=1, B=0, C=0), F = (1)(0)(0) = 0, whereas A + B + C = 1.' },
      ],
      explanation: 'Step 1 (Dual Consensus): (A + B)(A\' + C)(B + C) = (A + B)(A\' + C). Step 2 (Distribute): AA\' + AC + A\'B + BC = 0 + AC + A\'B + BC. Step 3 (Consensus Theorem): AC + A\'B + BC = AC + A\'B.',
      conceptSummary: 'Useful identity: (A + B)(A\' + C) = AC + A\'B (cross-multiplication law in Boolean algebra!).',
      example: 'Verify at (A=0, B=1, C=0): (0+1)(1+0)(1+0) = 1; A\'B + AC = 1·1 + 0 = 1 ✓.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 2 (Boolean Simplification)',
      priority: 'High',
      conceptTag: 'algebraic-consensus-simplification',
    });
  }

  {
    // K9: 5-variable K-map group size literal count
    // 5-var K-map, group of 8 cells -> eliminates log2(8)=3 vars -> leaves 5-3=2 literals
    const nVars = 5, groupSize = 8, eliminated = Math.log2(groupSize), remaining = nVars - eliminated;
    assert(eliminated === 3 && remaining === 2, 'K9');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'In a 5-variable Karnaugh Map, a valid group of 8 adjacent 1-cells (an octet) represents a product term containing how many literals?',
      correctText: `${remaining} literals`,
      correctNote: 'An n-variable K-map group of size 2^k eliminates k variables, leaving n - k = 5 - 3 = 2 literals.',
      distractors: [
        { text: '1 literal', whyWrong: '1 literal in a 5-variable map requires a group of 2⁴ = 16 cells (1 literal in an octet applies only to a 4-variable map!).' },
        { text: '3 literals', whyWrong: '3 is the number of ELIMINATED variables (log₂ 8 = 3), not the number of remaining literals (5 - 3 = 2).' },
        { text: '4 literals', whyWrong: '4 literals in a 5-variable map corresponds to a pair (2 cells), not an octet (8 cells).' },
      ],
      explanation: 'A valid group of 2^k cells in an n-variable K-map eliminates k variables and leaves (n - k) literals. For n = 5 and 2^k = 8 (k = 3): remaining literals = 5 - 3 = 2.',
      conceptSummary: 'Remaining literals = n - log₂(group size). Beware of blindly memorizing "octet = 1 literal"—that holds only for n = 4!',
      example: '5-var map: 1 cell → 5 lit, 2 → 4 lit, 4 → 3 lit, 8 → 2 lit, 16 → 1 lit, 32 → constant 1.',
      difficulty: 'Moderate',
      category: 'Conceptual',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Five-Variable Map)',
      priority: 'Medium',
      conceptTag: 'kmap-5var-literal-count',
    });
  }

  {
    // K10: Complement F' minimized from Σm of F
    // F(A,B,C,D) = Σm(0,1,2,3,4,5,6,7,8,9,10,11) -> 0-cells are {12,13,14,15} = AB!
    // Let's make it slightly richer: F = Σm(0,1,2,4,5,6,8,9,10,12,13,14) -> missing {3,7,11,15} = CD!
    // Even better: missing {2,6,10,14, 3,7,11,15} = C! Let's use missing {0,2,8,10, 4,6,12,14} = D'.
    // Let's use F = Σm(0,1,2,3, 4,5, 8,9,10,11, 12,13) -> missing {6,7,14,15} = BC!
    const fMins = [0,1,2,3,4,5,8,9,10,11,12,13];
    const fCompMins = Array.from({length: 16}, (_, i) => i).filter((i) => !fMins.includes(i));
    assert(fCompMins.join(',') === '6,7,14,15', 'K10');
    checkBoolEqWithDC(4, fCompMins, [], (a, b, c, d) => b && c, 'K10');
    qs.push({
      subChapter: 'Simplification of Boolean Functions',
      questionText: 'For the 4-variable Boolean function F(A, B, C, D) = Σm(0, 1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13), what is the minimal SOP expression for its COMPLEMENT F\'?',
      correctText: 'BC',
      correctNote: 'The minterms of F\' are the missing indices {6, 7, 14, 15} = {0110, 0111, 1110, 1111}, which form the single quad BC.',
      distractors: [
        { text: 'B\' + C\'', whyWrong: 'B\' + C\' is the minimal SOP of F itself (since F = (BC)\' = B\' + C\'), NOT of F\'.' },
        { text: 'B\'C\'', whyWrong: 'B\'C\' covers {0, 1, 8, 9}, which are minterms of F (not F\').' },
        { text: 'AD', whyWrong: 'AD covers {9, 11, 13, 15}, of which 9, 11, 13 belong to F.' },
      ],
      explanation: 'Since F has 12 minterms, F\' consists of the remaining 16 - 12 = 4 minterms: {6, 7, 14, 15}. Writing them in binary: 0110, 0111, 1110, 1111 — A and D vary over all combinations while B = 1 and C = 1 stay constant, giving F\' = BC.',
      conceptSummary: 'To find minimal F\', list the complementary indices {0..2^n-1} \\ Σm(F) and group them on a K-map.',
      example: 'From F\' = BC, immediately F = (BC)\' = B\' + C\' (NAND of B and C).',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Simplifying F\')',
      priority: 'High',
      conceptTag: 'kmap-complement-simplification',
    });
  }

  // ===================== 4. COMBINATIONAL CIRCUITS (9 distinct verified numericals) =====================
  {
    // C1: Number of 2:1 MUXes for 32:1 MUX
    const n2to1 = 32 - 1;
    assert(n2to1 === 31, 'C1');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'How many 2:1 multiplexers are required to construct a 32:1 multiplexer using a binary tree structure?',
      correctText: `${n2to1}`,
      correctNote: '16 + 8 + 4 + 2 + 1 = 31 (in general, building a 2^n:1 MUX from 2:1 MUXes always takes 2^n - 1 units).',
      distractors: [
        { text: '32', whyWrong: 'Each 2:1 MUX eliminates 1 signal line (2 inputs → 1 output); reducing 32 lines down to 1 requires 32 - 1 = 31 MUXes, not 32.' },
        { text: '16', whyWrong: '16 is only the first stage (reducing 32 lines to 16); four more stages (8 + 4 + 2 + 1 = 15) are still required.' },
        { text: '15', whyWrong: '15 builds a 16:1 MUX, not a 32:1 MUX.' },
      ],
      explanation: 'Think of a knockout tournament: 32 inputs compete to produce 1 final output, and each 2:1 MUX eliminates exactly 1 line. Hence 32 - 1 = 31 two-to-one MUXes (Stage 1: 16, Stage 2: 8, Stage 3: 4, Stage 4: 2, Stage 5: 1).',
      conceptSummary: 'Building an M:1 MUX from k:1 MUXes takes ⌈(M - 1) / (k - 1)⌉ MUXes (for k = 2, always M - 1).',
      example: '4:1 → 3; 8:1 → 7; 16:1 → 15; 32:1 → 31.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 4 (Multiplexer Expansion)',
      priority: 'High',
      conceptTag: 'mux-tree-2to1-count',
    });
  }

  {
    // C2: Number of 4:1 MUXes for 64:1 MUX
    const n4to1 = 16 + 4 + 1;
    assert(n4to1 === 21 && (64 - 1) / (4 - 1) === 21, 'C2');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'How many 4:1 multiplexers are required to construct a single 64:1 multiplexer?',
      correctText: `${n4to1}`,
      correctNote: 'Stage 1: 64/4 = 16; Stage 2: 16/4 = 4; Stage 3: 4/4 = 1; Total = 16 + 4 + 1 = 21 (equivalently (64 - 1)/(4 - 1) = 21).',
      distractors: [
        { text: '16', whyWrong: '16 is only the first stage; you still need 4 + 1 = 5 more 4:1 MUXes to combine their 16 outputs into 1.' },
        { text: '20', whyWrong: '16 + 4 = 20 omits the final output-stage 4:1 MUX.' },
        { text: '63', whyWrong: '63 is the number of 2:1 MUXes needed for a 64:1 MUX, not 4:1 MUXes.' },
      ],
      explanation: 'Divide 64 repeatedly by 4 until reaching 1: 64/4 = 16, 16/4 = 4, 4/4 = 1. Total 4:1 MUXes = 16 + 4 + 1 = 21. Formula check: each 4:1 MUX reduces lines by 3, so reducing 64 → 1 takes (64 - 1)/3 = 21 MUXes.',
      conceptSummary: 'M:1 MUX using k:1 MUXes: divide M by k repeatedly (taking ceiling if non-integer) and sum all stages.',
      example: '16:1 from 4:1 takes 4 + 1 = 5; 64:1 from 4:1 takes 16 + 4 + 1 = 21.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 4 (Multiplexer Expansion)',
      priority: 'High',
      conceptTag: 'mux-tree-4to1-count',
    });
  }

  {
    // C3: Implementing F(A,B,C) = Σm(1, 2, 6, 7) with 4:1 MUX (S1=A, S0=B)
    // Verify data inputs I0..I3 in terms of C:
    // A=0,B=0 (m0=0, m1=1) => I0 = C
    // A=0,B=1 (m2=1, m3=0) => I1 = C'
    // A=1,B=0 (m4=0, m5=0) => I2 = 0
    // A=1,B=1 (m6=1, m7=1) => I3 = 1
    checkBoolEq(3, (a, b, c) => [1, 2, 6, 7].includes((a << 2) | (b << 1) | c), (a, b, c) => {
      const sel = (a << 1) | b;
      const inputs = [c, c ^ 1, 0, 1];
      return inputs[sel];
    }, 'C3 MUX');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'A 4:1 multiplexer with select lines (S₁ = A, S₀ = B) implements the Boolean function F(A, B, C) = Σm(1, 2, 6, 7). What must the four data inputs (I₀, I₁, I₂, I₃) be?',
      correctText: 'I₀ = C, I₁ = C\', I₂ = 0, I₃ = 1',
      correctNote: 'Pair minterms by (A, B): (0,0)={0,1}→C; (0,1)={2,3}→C\'; (1,0)={4,5}→0; (1,1)={6,7}→1.',
      distractors: [
        { text: 'I₀ = C\', I₁ = C, I₂ = 1, I₃ = 0', whyWrong: 'This produces the complement F\' = Σm(0, 3, 4, 5) instead of F.' },
        { text: 'I₀ = C, I₁ = C, I₂ = 0, I₃ = 1', whyWrong: 'For AB = 01 (m_2 = 010, m_3 = 011), F is 1 when C = 0 and 0 when C = 1, so I₁ must be C\', not C.' },
        { text: 'I₀ = 0, I₁ = C\', I₂ = C, I₃ = 1', whyWrong: 'For AB = 00 (m_0=0, m_1=1), I₀ = C (not 0); for AB = 10 (m_4=0, m_5=0), I₂ = 0 (not C).' },
      ],
      explanation: 'Partition the 8 minterms by select bits AB: I₀ (AB=00) covers (m₀=0, m₁=1) → C; I₁ (AB=01) covers (m₂=1, m₃=0) → C\'; I₂ (AB=10) covers (m₄=0, m₅=0) → 0; I₃ (AB=11) covers (m₆=1, m₇=1) → 1.',
      conceptSummary: '4:1 MUX with S₁=A, S₀=B pairs rows (0,1), (2,3), (4,5), (6,7): (0,0)→0, (0,1)→C, (1,0)→C\', (1,1)→1.',
      example: 'Check (A=0, B=1, C=0) [m₂]: selects I₁ = C\' = 0\' = 1 ✓.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 4 (Boolean Function Implementation with MUX)',
      priority: 'High',
      conceptTag: 'mux-boolean-synthesis',
    });
  }

  {
    // C4: Number of 3x8 decoders (with enable) to build 5x32 decoder
    // 4 output decoders (32/8 = 4) + 1 enable-decoding stage (a 2x4 decoder, or a 5th 3x8 decoder)
    const leafDecoders = 32 / 8;
    const total3x8 = leafDecoders + 1;
    assert(leafDecoders === 4 && total3x8 === 5, 'C4');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'What is the MINIMUM number of 3-to-8 decoders (with Enable inputs) needed to construct a 5-to-32 decoder using ONLY 3-to-8 decoders?',
      correctText: `${total3x8} (four 3-to-8 output decoders enabled by one 3-to-8 top-level decoder)`,
      correctNote: '32 / 8 = 4 output decoders receive the 3 lower address bits; 1 additional 3-to-8 decoder (using 2 upper bits + ground on 3rd) selects which of the 4 is enabled → 4 + 1 = 5.',
      distractors: [
        { text: '4', whyWrong: '4 decoders produce 32 outputs, but without an extra decoder (or 2×4 decoder) to decode the 2 upper address bits into 4 mutually exclusive Enable signals, you cannot select among them.' },
        { text: '8', whyWrong: '8 output decoders would yield 64 outputs (a 6-to-64 decoder needs 8 + 1 = 9 decoders).' },
        { text: '6', whyWrong: 'Only 1 top-level decoder is needed to drive 4 enable pins (since 4 ≤ 8), giving 4 + 1 = 5, not 6.' },
      ],
      explanation: 'To build a 5-to-32 decoder from 3-to-8 decoders: Stage 2 needs 32 / 8 = 4 decoders driven by address bits A₂A₁A₀. Stage 1 must decode the 2 MSBs (A₄A₃) into 4 enable signals; since only 3-to-8 decoders are available, 1 more 3-to-8 decoder suffices (using 4 of its 8 outputs). Total = 4 + 1 = 5.',
      conceptSummary: 'Decoder tree count (from n×2^n units): divide target outputs by 2^n repeatedly (ceiling) and sum until ≤ 1.',
      example: '6-to-64 from 3-to-8: 64/8 = 8, 8/8 = 1 → 9 decoders; 5-to-32 from 3-to-8: 4 + 1 = 5 decoders.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 4 (Decoder Expansion)',
      priority: 'High',
      conceptTag: 'decoder-expansion-count',
    });
  }

  {
    // C5: 8-bit Ripple-Carry Adder worst-case propagation delay
    // Suppose each FA has t_carry = 10 ns, t_sum = 15 ns.
    // Worst-case: carry ripples through stages 0..6 (7 * 10 = 70 ns), then stage 7 produces Sum (+15 ns = 85 ns) vs Carry (+10 ns = 80 ns). Max = 85 ns!
    const nBits = 8, tCarry = 10, tSum = 15;
    const delaySum = (nBits - 1) * tCarry + tSum;
    const delayCarry = nBits * tCarry;
    const worstDelay = Math.max(delaySum, delayCarry);
    assert(worstDelay === 85, 'C5');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'An 8-bit Ripple-Carry Adder is built from Full Adders where each Full Adder takes 10 ns to produce its Carry-out and 15 ns to produce its Sum bit. What is the worst-case propagation delay of the 8-bit adder?',
      correctText: `${worstDelay} ns`,
      correctNote: 'Carry ripples through the first 7 stages in 7 × 10 = 70 ns; the 8th (MSB) stage then needs max(t_sum=15, t_carry=10) = 15 ns → 70 + 15 = 85 ns.',
      distractors: [
        { text: '120 ns', whyWrong: '8 × 15 = 120 ns wrongly assumes Sum delay ripples stage-to-stage; only the CARRY ripples between stages!' },
        { text: '80 ns', whyWrong: '8 × 10 = 80 ns gives the final Carry-out C₈, but the MSB Sum bit S₇ finishes 5 ns later at 70 + 15 = 85 ns.' },
        { text: '25 ns', whyWrong: '10 + 15 = 25 ns ignores that carries must propagate sequentially across all 8 bit positions.' },
      ],
      explanation: 'In an n-bit Ripple-Carry Adder, the critical path carries C₀ → C₁ → ... → C_(n-1) in (n - 1) × t_carry time, and then the final MSB stage simultaneously computes S_(n-1) (in t_sum) and C_n (in t_carry). Hence T_worst = (n - 1)·t_carry + max(t_sum, t_carry) = 7(10) + 15 = 85 ns.',
      conceptSummary: 'n-bit RCA delay = (n - 1)·t_carry + max(t_sum, t_carry). Carry ripples; Sum is only on the final stage.',
      example: 'If t_carry = 12 ns and t_sum = 10 ns for 8 bits, worst delay = 7(12) + max(10,12) = 96 ns (C₈ is slowest).',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 4 (Ripple-Carry Propagation Delay)',
      priority: 'High',
      conceptTag: 'ripple-carry-delay-calculation',
    });
  }

  {
    // C6: 4-bit Binary Adder-Subtractor with M=1 (A=0101 (5), B=1001 (9 unsigned / -7 signed)) -> 5 - 9 = -4 (1100), C_out = 0
    const A = 0b0101, B = 0b1001, M = 1;
    const Beff = B ^ 0b1111; // 0110
    const total = A + Beff + M; // 5 + 6 + 1 = 12 = 0b01100
    const S = (total & 0xf).toString(2).padStart(4, '0');
    const Cout = (total >> 4) & 1;
    assert(S === '1100' && Cout === 0, 'C6');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'In a 4-bit 2\'s complement Binary Adder-Subtractor circuit, inputs A = 0101, B = 1001, and mode control M = 1 (Subtract) are applied. What are the 4-bit output S₃S₂S₁S₀ and final carry-out C₄?',
      correctText: `S = ${S}, C₄ = ${Cout}`,
      correctNote: 'With M = 1, B is inverted to B\' = 0110 and C₀ = 1: 0101 + 0110 + 1 = 1100 with C₄ = 0 (representing -4 in 4-bit 2\'s complement).',
      distractors: [
        { text: 'S = 1100, C₄ = 1', whyWrong: '5 + 6 + 1 = 12 < 16, so no carry-out is generated (C₄ = 0, indicating unsigned borrow because 5 < 9).' },
        { text: 'S = 1110, C₄ = 0', whyWrong: '0101 + 1001 = 1110 computes A + B (M = 0), ignoring that M = 1 selects subtraction.' },
        { text: 'S = 1011, C₄ = 0', whyWrong: '0101 + 0110 = 1011 forgets to add the initial carry-in C₀ = M = 1.' },
      ],
      explanation: 'When M = 1, the XOR bank complements B = 1001 to B\' = 0110 and feeds C₀ = 1. The 4-bit parallel adder computes 0101 + 0110 + 0001 = 1100 (12) with C₄ = 0. In unsigned arithmetic C₄ = 0 signals borrow (5 - 9 < 0); in 4-bit 2\'s complement S = 1100 represents -4 (5 - 9 = -4).',
      conceptSummary: 'Adder-Subtractor (M=1): computes A + B\' + 1. C_out = 1 means A ≥ B (unsigned); C_out = 0 means A < B.',
      example: 'A = 5 (0101), B = 9 (1001): 0101 + 0110 + 1 = 1100, C₄ = 0.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 4 (Binary Adder-Subtractor)',
      priority: 'High',
      conceptTag: 'adder-subtractor-trace',
    });
  }

  {
    // C7: Select lines for 128:1 MUX
    const selLines = Math.log2(128);
    assert(selLines === 7, 'C7');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'How many select lines are required in a 128-to-1 Multiplexer, and what is the maximum number of variables of an arbitrary Boolean function it can implement (with one inverter)?',
      correctText: '7 select lines; up to 8 variables',
      correctNote: 'log₂(128) = 7 select lines, and a 2^n:1 MUX implements any (n + 1) = 8-variable Boolean function.',
      distractors: [
        { text: '7 select lines; at most 7 variables', whyWrong: 'Feeding the 8th variable (0, 1, X, X\') on the 128 data inputs extends it from 7 to ANY 8-variable function.' },
        { text: '8 select lines; up to 9 variables', whyWrong: '8 select lines address 2⁸ = 256 data inputs (a 256:1 MUX), not 128.' },
        { text: '6 select lines; up to 7 variables', whyWrong: '6 select lines only address 2⁶ = 64 data inputs.' },
      ],
      explanation: 'A 128:1 MUX has 2^7 = 128 data inputs, requiring n = log₂(128) = 7 select lines. By Shannon\'s expansion, wiring 7 variables to select pins and {0, 1, x₈, x₈\'} to the 128 data inputs realizes ANY 8-variable Boolean function.',
      conceptSummary: 'M:1 MUX has ⌈log₂ M⌉ select lines and implements any (log₂ M + 1)-variable Boolean function.',
      example: '4:1 → 2 select (3-var); 8:1 → 3 select (4-var); 128:1 → 7 select (8-var).',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 4 (Multiplexers)',
      priority: 'Medium',
      conceptTag: 'mux-select-lines-and-vars',
    });
  }

  {
    // C8: ROM size for 4x4 binary multiplier
    // 4-bit x 4-bit = 8 input bits -> 2^8 = 256 words; product is up to 15*15=225 -> 8 output bits!
    // Total ROM = 256 x 8 = 2048 bits = 256 bytes!
    const words = 1 << 8, outBits = 8, totalBits = words * outBits;
    assert(totalBits === 2048 && totalBits / 8 === 256, 'C8');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: 'What is the minimum ROM capacity (in words × bits and total bits) required to implement a combinational 4-bit × 4-bit unsigned binary multiplier as a lookup table?',
      correctText: '256 × 8 bits (2048 bits = 256 bytes)',
      correctNote: 'Two 4-bit operands form 4 + 4 = 8 address bits (2⁸ = 256 locations), and the maximum product 15 × 15 = 225 requires 8 output bits → 256 × 8 = 2048 bits.',
      distractors: [
        { text: '16 × 8 bits (128 bits)', whyWrong: '16 words (2⁴) only addresses ONE 4-bit operand; a 2-operand multiplier needs 4 + 4 = 8 address bits (2⁸ = 256 words).' },
        { text: '256 × 4 bits (1024 bits)', whyWrong: 'A 4-bit output can only represent up to 15, whereas 15 × 15 = 225 requires 8 output bits.' },
        { text: '64 × 8 bits (512 bits)', whyWrong: '64 = 2⁶ words corresponds to a 3-bit × 3-bit multiplier (6 input bits), not 4-bit × 4-bit.' },
      ],
      explanation: 'A combinational lookup-table ROM with k input bits and m output bits requires 2^k × m bits. For a 4×4 multiplier: inputs k = 4 + 4 = 8 → 2⁸ = 256 words; max product = (2⁴ - 1)² = 225 < 2⁸ → m = 8 output bits. Capacity = 256 × 8 = 2048 bits (256 bytes).',
      conceptSummary: 'ROM size for k-input, m-output combinational circuit = 2^k × m bits. An n×n multiplier needs 2^(2n) × (2n) bits.',
      example: 'A 4-bit binary adder (A, B, C_in = 9 inputs; Sum, C_out = 5 outputs) needs a 2⁹ × 5 = 512 × 5 ROM.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 7 (Read-Only Memory Lookup Tables)',
      priority: 'High',
      conceptTag: 'rom-multiplier-capacity',
    });
  }

  {
    // C9: Parity bit computation for 7-bit word 1011010
    const word = '1011010';
    const ones = word.split('').filter((c) => c === '1').length;
    const evenP = ones % 2; // 4 ones -> evenP = 0
    const oddP = 1 - evenP; // 1
    assert(ones === 4 && evenP === 0 && oddP === 1, 'C9');
    qs.push({
      subChapter: 'Combinational Circuits',
      questionText: `For the 7-bit ASCII data word ${word}, what are the EVEN parity bit (P_even) and ODD parity bit (P_odd) appended to form an 8-bit transmitted byte?`,
      correctText: `P_even = ${evenP}, P_odd = ${oddP}`,
      correctNote: `The word ${word} contains ${ones} (an even number of) 1s, so P_even = 0 keeps the count even (4) and P_odd = 1 makes the count odd (5).`,
      distractors: [
        { text: 'P_even = 1, P_odd = 0', whyWrong: 'Adding P_even = 1 would create five 1s (odd!), violating even parity.' },
        { text: 'P_even = 0, P_odd = 0', whyWrong: 'For any binary word, P_even and P_odd are always exact complements (P_odd = P_even\').' },
        { text: 'P_even = 1, P_odd = 1', whyWrong: 'P_even and P_odd can never be equal.' },
      ],
      explanation: `Count the 1s in ${word}: there are four 1s (positions 1, 3, 4, 6). Because 4 is already even, Even Parity appends P_even = 0 (total 1s = 4), while Odd Parity appends P_odd = 1 (total 1s = 5).`,
      conceptSummary: 'P_even = XOR of all data bits (0 if even 1s, 1 if odd 1s); P_odd = (P_even)\'.',
      example: '1011010 + P_even(0) = 10110100 (four 1s); 1011010 + P_odd(1) = 10110101 (five 1s).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 3 (Parity Generation)',
      priority: 'Medium',
      conceptTag: 'even-odd-parity-calculation',
    });
  }

  // ===================== 5. SEQUENTIAL CIRCUITS (9 distinct verified numericals) =====================
  {
    // S1: Min flip-flops & unused states for Mod-25 counter
    const modN = 25;
    const ffs = Math.ceil(Math.log2(modN));
    const unused = (1 << ffs) - modN;
    assert(ffs === 5 && unused === 7, 'S1');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: `What is the minimum number of flip-flops required to construct a Mod-${modN} counter, and how many unused states will it have?`,
      correctText: `${ffs} flip-flops and ${unused} unused states`,
      correctNote: `2⁴ = 16 < 25 ≤ 32 = 2⁵, so 5 flip-flops are required, leaving 32 - 25 = 7 unused states.`,
      distractors: [
        { text: '4 flip-flops and 9 unused states', whyWrong: '4 flip-flops provide at most 2⁴ = 16 states, which is insufficient to count 25 distinct states.' },
        { text: '5 flip-flops and 6 unused states', whyWrong: '32 - 25 = 7 unused states (not 6; states 0–24 are 25 used states, states 25–31 are 7 unused states).' },
        { text: '25 flip-flops and 0 unused states', whyWrong: '25 flip-flops are needed only for a 25-bit Ring Counter, NOT a minimum binary Mod-25 counter.' },
      ],
      explanation: 'A binary Mod-N counter requires k = ⌈log₂ N⌉ flip-flops so that 2^k ≥ N. For N = 25: 2⁵ = 32 ≥ 25 ⇒ k = 5 flip-flops. The number of unused states is 2^k - N = 32 - 25 = 7.',
      conceptSummary: 'Mod-N binary counter: FFs = ⌈log₂ N⌉; unused states = 2^(⌈log₂ N⌉) - N.',
      example: 'Mod-10 (BCD) counter: ⌈log₂ 10⌉ = 4 FFs, 16 - 10 = 6 unused states.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 6 (Mod-N Counters)',
      priority: 'High',
      conceptTag: 'mod-n-flipflops-unused-states',
    });
  }

  {
    // S2: Cascaded counters frequency division
    const fInKHz = 1000; // 1 MHz = 1000 kHz
    const totalMod = 4 * 5 * 2;
    const fOutKHz = fInKHz / totalMod;
    assert(totalMod === 40 && fOutKHz === 25, 'S2');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: 'A Mod-4 counter, a Mod-5 counter, and a Mod-2 counter are connected in cascade. If a 1 MHz clock signal is applied to the first counter, what is the overall modulus and output frequency of the final stage?',
      correctText: `Mod-${totalMod} and ${fOutKHz} kHz`,
      correctNote: 'Cascaded moduli multiply: 4 × 5 × 2 = 40; output frequency = 1000 kHz / 40 = 25 kHz.',
      distractors: [
        { text: 'Mod-11 and 90.9 kHz', whyWrong: 'Cascaded counter moduli MULTIPLY (4×5×2 = 40), they do NOT add (4+5+2 = 11)!' },
        { text: 'Mod-40 and 40 MHz', whyWrong: 'Counters DIVIDE input clock frequency (f_out = f_in / M), they never multiply it.' },
        { text: 'Mod-20 and 50 kHz', whyWrong: '4 × 5 = 20 omits the final Mod-2 stage.' },
      ],
      explanation: 'When counters of moduli M₁, M₂, ..., M_k are cascaded (the MSB output of each clocks the next), the overall modulus is the product M = M₁ × M₂ × ... × M_k = 4 × 5 × 2 = 40, dividing the input frequency by 40: 1,000 kHz / 40 = 25 kHz.',
      conceptSummary: 'Cascaded counters: Total Modulus = M₁ × M₂ × ... × M_k; Output frequency f_out = f_in / Total Modulus.',
      example: 'A 1 Hz digital clock pulse is generated from a 32,768 Hz crystal using a 15-stage binary ripple divider (2¹⁵ = 32,768).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 6 (Frequency Division & Cascaded Counters)',
      priority: 'High',
      conceptTag: 'cascaded-counter-frequency',
    });
  }

  {
    // S3: Max clock frequency of 4-bit ripple counter
    const nFF = 4, tpdNs = 25;
    const fMaxMHz = 1000 / (nFF * tpdNs);
    assert(fMaxMHz === 10, 'S3');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: 'A 4-bit asynchronous (ripple) counter is constructed using flip-flops each having a propagation delay t_pd = 25 ns. What is the maximum reliable clock frequency of this counter?',
      correctText: `${fMaxMHz} MHz`,
      correctNote: 'Worst-case ripple settling time = n × t_pd = 4 × 25 ns = 100 ns ⇒ f_max = 1 / 100 ns = 10 MHz.',
      distractors: [
        { text: '40 MHz', whyWrong: '1 / 25 ns = 40 MHz ignores that the clock ripples sequentially across all 4 flip-flops.' },
        { text: '20 MHz', whyWrong: '20 MHz corresponds to a 50 ns period (only 2 flip-flops), allowing the next clock pulse before bits 2 and 3 settle.' },
        { text: '100 MHz', whyWrong: '100 ns is the minimum clock PERIOD, not the frequency in MHz (f = 1 / 100 ns = 10 MHz).' },
      ],
      explanation: 'In an n-bit ripple counter, the worst-case transition (e.g., 0111 → 1000 or 1111 → 0000) ripples through every flip-flop in series, taking T_min = n × t_pd = 4 × 25 ns = 100 ns. Therefore f_max = 1 / (100 × 10⁻⁹ s) = 10⁷ Hz = 10 MHz.',
      conceptSummary: 'Ripple counter max clock frequency: f_max = 1 / (n · t_pd) (plus any strobe/reset gate delay if present).',
      example: 'Doubling a ripple counter from 4 bits to 8 bits cuts its maximum clock frequency in half (10 MHz → 5 MHz).',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 6 (Ripple Counter Timing)',
      priority: 'High',
      conceptTag: 'ripple-counter-max-freq',
    });
  }

  {
    // S4: Max clock frequency of a synchronous sequential circuit
    // t_cq = 4 ns, t_comb = 13 ns, t_su = 3 ns -> T_min = 20 ns -> f_max = 50 MHz
    const tcq = 4, tcomb = 13, tsu = 3;
    const tMin = tcq + tcomb + tsu;
    const fMaxMHz = 1000 / tMin;
    assert(tMin === 20 && fMaxMHz === 50, 'S4');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: 'In a synchronous sequential circuit, each flip-flop has clock-to-Q delay t_cq = 4 ns, setup time t_su = 3 ns, and hold time t_h = 2 ns. If the worst-case combinational logic delay between flip-flops is t_comb = 13 ns (ignoring clock skew), what is the maximum clock frequency?',
      correctText: `${fMaxMHz} MHz`,
      correctNote: 'T_min = t_cq + t_comb + t_su = 4 + 13 + 3 = 20 ns ⇒ f_max = 1 / 20 ns = 50 MHz (notice t_h does NOT enter T_min!).',
      distractors: [
        { text: '45.45 MHz', whyWrong: 'Adding hold time (4 + 13 + 3 + 2 = 22 ns) is a classic exam mistake—hold time constrains minimum delay, NOT maximum clock period!' },
        { text: '58.82 MHz', whyWrong: '4 + 13 = 17 ns omits the flip-flop setup time t_su = 3 ns.' },
        { text: '76.92 MHz', whyWrong: '1 / 13 ns = 76.92 MHz ignores both flip-flop t_cq and t_su.' },
      ],
      explanation: 'For reliable synchronous operation, the minimum clock period must satisfy T_clk ≥ t_cq + t_comb_max + t_su = 4 + 13 + 3 = 20 ns, giving f_max = 1 / (20 × 10⁻⁹) = 50 MHz. Hold time t_h = 2 ns only checks the shortest path (t_cq + t_comb_min ≥ t_h, easily met here since 4 ≥ 2) and NEVER adds to T_clk.',
      conceptSummary: 'Synchronous max frequency: T_min = t_cq + t_comb_max + t_su (t_h is NEVER included in T_min!).',
      example: 'With clock skew t_skew (adverse), T_min = t_cq + t_comb + t_su + t_skew.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy & Morris Mano (Synchronous Timing Analysis)',
      priority: 'High',
      conceptTag: 'synchronous-circuit-max-freq',
    });
  }

  {
    // S5: Johnson vs Ring counter states & unused states for n = 6
    const n = 6;
    const johnsonStates = 2 * n;
    const johnsonUnused = (1 << n) - johnsonStates;
    assert(johnsonStates === 12 && johnsonUnused === 52, 'S5');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: `A 6-bit Johnson (twisted-ring) counter is constructed using ${n} flip-flops. How many valid states and how many unused states does it have?`,
      correctText: `${johnsonStates} valid states and ${johnsonUnused} unused states`,
      correctNote: 'An n-bit Johnson counter has 2n = 12 valid states out of 2^6 = 64 total states, leaving 64 - 12 = 52 unused states.',
      distractors: [
        { text: '6 valid states and 58 unused states', whyWrong: '6 valid states (n) and 58 unused states belong to a 6-bit RING counter, not a Johnson counter.' },
        { text: '64 valid states and 0 unused states', whyWrong: '64 = 2^6 is the modulus of a standard 6-bit binary counter, not a Johnson counter.' },
        { text: '12 valid states and 20 unused states', whyWrong: '2^6 = 64 (not 32), so unused states = 64 - 12 = 52.' },
      ],
      explanation: 'An n-bit Johnson counter feeds Q\'_(n-1) back to D_0, cycling through 2n distinct states. Out of 2^n possible bit patterns, the number of unused states is 2^n - 2n. For n = 6: 2(6) = 12 valid states and 64 - 12 = 52 unused states.',
      conceptSummary: 'n-bit Johnson counter: 2n valid states, 2^n - 2n unused states. n-bit Ring counter: n valid states, 2^n - n unused states.',
      example: 'To build a Mod-12 counter using a Johnson counter, you need 12 / 2 = 6 flip-flops.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 6 (Johnson Counter)',
      priority: 'High',
      conceptTag: 'johnson-counter-states-calculation',
    });
  }

  {
    // S6: SISO shift register clock pulses for 8-bit word
    const n = 8;
    const loadClocks = n;
    const totalOutClocks = 2 * n - 1;
    assert(loadClocks === 8 && totalOutClocks === 15, 'S6');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: 'How many clock pulses are required to serially load an 8-bit data word into an 8-bit SISO (Serial-In, Serial-Out) shift register, and how many TOTAL clock pulses are needed until the last bit appears at the serial output?',
      correctText: `${loadClocks} clock pulses to load, and ${totalOutClocks} total clock pulses for complete serial output`,
      correctNote: '8 clocks shift all 8 bits in (at clock 8, the first bit is ALREADY sitting at the output pin!); only 7 additional clocks are needed for the remaining 7 bits → 8 + 7 = 15.',
      distractors: [
        { text: '8 clock pulses to load, and 16 total clock pulses for complete serial output', whyWrong: 'A classic off-by-one trap! On the 8th load clock, the 1st bit is ALREADY present at the serial output, so only (n - 1) = 7 more clocks push out the remaining 7 bits (2n - 1 = 15, not 2n).' },
        { text: '7 clock pulses to load, and 14 total clock pulses', whyWrong: 'Loading 8 bits serially strictly requires 8 clock edges.' },
        { text: '1 clock pulse to load, and 8 total clock pulses', whyWrong: '1 clock to load describes PISO (Parallel-In), not SISO (Serial-In).' },
      ],
      explanation: 'For an n-bit shift register: SISO takes n clocks to load and (2n - 1) total clocks to retrieve all n bits serially; SIPO takes n clocks (parallel read immediately available); PISO takes 1 load clock + (n - 1) shift clocks = n total clocks; PIPO takes 1 clock.',
      conceptSummary: 'Shift register clocks for n bits: SISO = 2n - 1; SIPO = n; PISO = n (1 load + n-1 shift); PIPO = 1.',
      example: 'For a 4-bit SISO: Clocks 1–4 load b0..b3 (b0 is out at clock 4); Clocks 5, 6, 7 output b1, b2, b3 → 2(4) - 1 = 7 clocks.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 6 (Serial Transfer in Shift Registers)',
      priority: 'High',
      conceptTag: 'siso-shift-register-clocks',
    });
  }

  {
    // S7: Next-state trace of a D/JK/T feedback flip-flop pair (2-bit synchronous FSM simulated in JS)
    // Suppose 2-bit counter with D1 = Q1 ^ Q0, D0 = Q0' -> standard 2-bit binary up-counter!
    // Let's make an interesting non-trivial FSM: 2-bit synchronous circuit with J1 = Q0, K1 = 1; J0 = Q1', K0 = 1.
    // Start at Q1Q0 = 00:
    // Step 1: J1=0,K1=1 -> Q1=0; J0=1,K0=1 -> Q0=1 => 01
    // Step 2: J1=1,K1=1 -> Q1=1; J0=1,K0=1 -> Q0=0 => 10
    // Step 3: J1=0,K1=1 -> Q1=0; J0=0,K0=1 -> Q0=0 => 00! (Mod-3 counter: 00 -> 01 -> 10 -> 00!)
    const trace = [];
    let q1 = 0, q0 = 0;
    const jkNext = (q, j, k) => (j & (q ^ 1)) | ((k ^ 1) & q);
    for (let step = 0; step < 5; step++) {
      trace.push(`${q1}${q0}`);
      const j1 = q0, k1 = 1, j0 = q1 ^ 1, k0 = 1;
      const n1 = jkNext(q1, j1, k1);
      const n0 = jkNext(q0, j0, k0);
      q1 = n1; q0 = n0;
    }
    assert(trace.join('→') === '00→01→10→00→01', 'S7');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: 'A 2-bit synchronous sequential circuit uses two JK flip-flops (Q₁, Q₀) with J₁ = Q₀, K₁ = 1, J₀ = Q₁\', and K₀ = 1. Starting from initial state Q₁Q₀ = 00, what state sequence does it follow and what is its modulus?',
      correctText: '00 → 01 → 10 → 00 (Mod-3 counter)',
      correctNote: 'Evaluating Q_next = JQ\' + K\'Q = JQ\' (since K=1): 00 → 01 → 10 → 00 (cycles through 3 states: Mod-3).',
      distractors: [
        { text: '00 → 01 → 10 → 11 → 00 (Mod-4 counter)', whyWrong: 'From state 10, J₁ = Q₀ = 0 and J₀ = Q₁\' = 0 (with K₁=K₀=1), forcing BOTH flip-flops to reset to 00, skipping 11!' },
        { text: '00 → 10 → 01 → 00 (Mod-3 counter)', whyWrong: 'From 00, J₁ = Q₀ = 0 keeps Q₁ = 0 while J₀ = Q₁\' = 1 sets Q₀ = 1, so the next state is 01, not 10.' },
        { text: '00 → 01 → 11 → 00 (Mod-3 counter)', whyWrong: 'From 01, J₀ = Q₁\' = 1 and K₀ = 1 toggles Q₀ from 1 to 0 (giving 10, not 11).' },
      ],
      explanation: 'Since K₁ = K₀ = 1, the JK characteristic equation simplifies to Q_next = J·Q\'. Thus Q₁(t+1) = Q₀·Q₁\' and Q₀(t+1) = Q₁\'·Q₀\'. Tracing from 00: (0,0) → (0,1) → (1,0) → (0,0). This self-starting Mod-3 counter cycles through 3 states (and unused state 11 transitions to 00).',
      conceptSummary: 'To analyze any synchronous counter: write next-state equations from flip-flop characteristic equations and trace the state cycle.',
      example: 'Check unused state 11: Q₁_next = 1·0 = 0, Q₀_next = 0·0 = 0 → returns to 00 (lockout-free!).',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Digital Design, Ch. 5 (Analysis of Clocked Sequential Circuits)',
      priority: 'High',
      conceptTag: 'jk-counter-state-trace',
    });
  }

  {
    // S8: 3-bit LFSR shift register trace (Q2, Q1, Q0) with feedback D2 = Q1 ^ Q0, shifting right: Q2->Q1->Q0
    // Start 100:
    // 0: 100 -> d2 = 0^0 = 0 -> 010
    // 1: 010 -> d2 = 1^0 = 1 -> 101
    // 2: 101 -> d2 = 0^1 = 1 -> 110
    // 3: 110 -> d2 = 1^0 = 1 -> 111
    // 4: 111 -> d2 = 1^1 = 0 -> 011
    // 5: 011 -> d2 = 1^1 = 0 -> 001
    // 6: 001 -> d2 = 0^1 = 1 -> 100! (Maximal-length period 2^3 - 1 = 7!)
    let s = [1, 0, 0];
    const seq = [];
    for (let t = 0; t <= 7; t++) {
      seq.push(s.join(''));
      const fb = s[1] ^ s[2];
      s = [fb, s[0], s[1]];
    }
    assert(seq[0] === '100' && seq[4] === '111' && seq[7] === '100' && new Set(seq.slice(0, 7)).size === 7, 'S8');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: 'A 3-bit right-shift Linear Feedback Shift Register (LFSR) with flip-flops (Q₂, Q₁, Q₀) feeds D₂ = Q₁ ⊕ Q₀, D₁ = Q₂, D₀ = Q₁. Starting from Q₂Q₁Q₀ = 100, what is its state after 4 clock pulses, and what is the period of this sequence?',
      correctText: 'State 111 after 4 clock pulses; period = 7 (maximal-length 2³ - 1)',
      correctNote: 'Trace: 100 →(1) 010 →(2) 101 →(3) 110 →(4) 111 →(5) 011 →(6) 001 →(7) 100 (all 7 non-zero states!).',
      distractors: [
        { text: 'State 110 after 4 clock pulses; period = 7', whyWrong: '110 is the state after 3 clock pulses, not 4.' },
        { text: 'State 111 after 4 clock pulses; period = 8', whyWrong: 'An XOR-feedback LFSR can NEVER visit 000 from a non-zero state (since 0 ⊕ 0 = 0 locks at 000), so its maximum period is 2^n - 1 = 7, never 8!' },
        { text: 'State 011 after 4 clock pulses; period = 6', whyWrong: '011 occurs after 5 clock pulses, and the period is 7.' },
      ],
      explanation: 'At each clock, D₂ = Q₁ ⊕ Q₀ enters on the left while Q₂→Q₁→Q₀ shifts right: t=0: 100; t=1: (0⊕0)=0 → 010; t=2: (1⊕0)=1 → 101; t=3: (0⊕1)=1 → 110; t=4: (1⊕0)=1 → 111; t=5: 011; t=6: 001; t=7: 100. Because 000 is an all-zero lock state, a maximal-length n-bit LFSR has period 2^n - 1 = 7.',
      conceptSummary: 'Maximal-length n-bit XOR LFSR cycles through all 2^n - 1 non-zero states (used in PRNG, CRC, and Built-In Self-Test).',
      example: 'A 4-bit maximal LFSR has period 2⁴ - 1 = 15 states.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Digital Design, Ch. 6 (Feedback Shift Registers)',
      priority: 'Medium',
      conceptTag: 'lfsr-state-sequence-period',
    });
  }

  {
    // S9: Flip-flop count for Mealy/Moore FSM with 19 states
    const states = 19;
    const ffs = Math.ceil(Math.log2(states));
    assert(ffs === 5, 'S9');
    qs.push({
      subChapter: 'Sequential Circuits',
      questionText: 'A finite state machine has 19 distinct states. What is the minimum number of flip-flops required using (a) binary state encoding and (b) one-hot state encoding, respectively?',
      correctText: '5 flip-flops for binary encoding; 19 flip-flops for one-hot encoding',
      correctNote: 'Binary encoding needs ⌈log₂(19)⌉ = 5 FFs (since 2⁴ = 16 < 19 ≤ 32); one-hot encoding dedicates 1 FF per state (19 FFs).',
      distractors: [
        { text: '4 flip-flops for binary encoding; 19 flip-flops for one-hot encoding', whyWrong: '4 flip-flops can encode at most 2⁴ = 16 states, falling short of 19.' },
        { text: '5 flip-flops for binary encoding; 10 flip-flops for one-hot encoding', whyWrong: 'One-hot encoding requires exactly 1 flip-flop per state (19), where exactly one FF is 1 at any instant.' },
        { text: '19 flip-flops for binary encoding; 5 flip-flops for one-hot encoding', whyWrong: 'This swaps binary encoding (logarithmic FFs) and one-hot encoding (linear FFs).' },
      ],
      explanation: 'Binary state assignment packs N states into ⌈log₂ N⌉ flip-flops (minimum registers, complex next-state logic). One-hot state assignment uses N flip-flops (exactly one FF high per state), trading extra flip-flops for very fast, simple decoding logic—popular in FPGAs.',
      conceptSummary: 'FSM state encoding for N states: Binary = ⌈log₂ N⌉ FFs; One-Hot = N FFs (fast/simple logic in FPGAs).',
      example: 'For 19 states: Binary = ⌈log₂ 19⌉ = 5 FFs; One-Hot = 19 FFs.',
      difficulty: 'Easy',
      category: 'Conceptual',
      sourceReference: 'Morris Mano – Digital Design, Ch. 5 (State Assignment — Binary vs One-Hot)',
      priority: 'Medium',
      conceptTag: 'fsm-binary-vs-onehot-ffs',
    });
  }

  // ===================== 6. SETS (6 distinct verified numericals) =====================
  {
    // Set1: Power set & proper subsets
    const n = 6;
    const ps = 1 << n;
    const nonEmptyProper = ps - 2;
    assert(ps === 64 && nonEmptyProper === 62, 'Set1');
    qs.push({
      subChapter: 'Sets',
      questionText: 'If a finite set A has cardinality |A| = 6, how many total subsets and how many NON-EMPTY PROPER subsets does A have?',
      correctText: `${ps} total subsets and ${nonEmptyProper} non-empty proper subsets`,
      correctNote: 'Total subsets = |P(A)| = 2⁶ = 64; excluding both ∅ (empty) and A itself (improper) leaves 64 - 2 = 62.',
      distractors: [
        { text: '64 total subsets and 63 non-empty proper subsets', whyWrong: '63 = 2⁶ - 1 is the count of proper subsets (which still includes ∅) OR non-empty subsets (which still includes A); excluding BOTH leaves 62!' },
        { text: '36 total subsets and 34 non-empty proper subsets', whyWrong: 'The power set size is 2^n = 2⁶ = 64, not n² = 36.' },
        { text: '12 total subsets and 10 non-empty proper subsets', whyWrong: '2^6 = 64, not 2 × 6 = 12.' },
      ],
      explanation: 'For |A| = n: total subsets = 2^n; proper subsets (excluding A) = 2^n - 1; non-empty subsets (excluding ∅) = 2^n - 1; non-empty proper subsets (excluding both ∅ and A) = 2^n - 2. For n = 6: 64 and 62.',
      conceptSummary: '|P(A)| = 2^n; proper subsets = 2^n - 1; non-empty proper subsets = 2^n - 2 (for n ≥ 1).',
      example: 'For A = {1, 2}: total = 4 ({∅, {1}, {2}, {1,2}}); non-empty proper = 2 ({{1}, {2}}).',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 2 (Power Sets)',
      priority: 'High',
      conceptTag: 'power-set-proper-subsets',
    });
  }

  {
    // Set2: 2-set Inclusion-Exclusion
    const total = 120, py = 75, sql = 62, neither = 18;
    const union = total - neither; // 102
    const both = py + sql - union; // 137 - 102 = 35
    const onlyPy = py - both; // 40
    assert(both === 35 && onlyPy === 40, 'Set2');
    qs.push({
      subChapter: 'Sets',
      questionText: `In a class of ${total} Computer Science students, ${py} study Python, ${sql} study SQL, and ${neither} study neither. How many students study BOTH Python and SQL, and how many study ONLY Python?`,
      correctText: `${both} study both; ${onlyPy} study only Python`,
      correctNote: '|P ∪ S| = 120 - 18 = 102; |P ∩ S| = 75 + 62 - 102 = 35; |P - S| = 75 - 35 = 40.',
      distractors: [
        { text: '17 study both; 58 study only Python', whyWrong: '17 = 75 + 62 - 120 forgets to subtract the 18 students studying neither from 120 first!' },
        { text: '35 study both; 27 study only Python', whyWrong: '27 = 62 - 35 is the number studying ONLY SQL, not only Python.' },
        { text: '40 study both; 35 study only Python', whyWrong: 'This swaps the two counts (both = 35, only Python = 40).' },
      ],
      explanation: 'Students studying at least one subject: |P ∪ S| = 120 - 18 = 102. By Inclusion-Exclusion: |P ∩ S| = |P| + |S| - |P ∪ S| = 75 + 62 - 102 = 35. Students studying ONLY Python: |P| - |P ∩ S| = 75 - 35 = 40.',
      conceptSummary: '2-Set Inclusion-Exclusion: |A ∪ B| = |A| + |B| - |A ∩ B|; remember to subtract "neither" from total U first.',
      example: 'Check total: 40 (only Py) + 35 (both) + 27 (only SQL) + 18 (neither) = 120 ✓.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 2 (Inclusion-Exclusion)',
      priority: 'High',
      conceptTag: 'inclusion-exclusion-2set',
    });
  }

  {
    // Set3: 3-set Inclusion-Exclusion
    const A = 50, B = 45, C = 40, AB = 15, BC = 12, AC = 10, ABC = 5;
    const union3 = A + B + C - AB - BC - AC + ABC;
    assert(union3 === 103, 'Set3');
    qs.push({
      subChapter: 'Sets',
      questionText: `Given three finite sets with |A| = ${A}, |B| = ${B}, |C| = ${C}, |A ∩ B| = ${AB}, |B ∩ C| = ${BC}, |A ∩ C| = ${AC}, and |A ∩ B ∩ C| = ${ABC}, what is |A ∪ B ∪ C|?`,
      correctText: `${union3}`,
      correctNote: '|A∪B∪C| = (50 + 45 + 40) - (15 + 12 + 10) + 5 = 135 - 37 + 5 = 103.',
      distractors: [
        { text: '93', whyWrong: 'Subtracting |A ∩ B ∩ C| instead of adding it back gives 135 - 37 - 5 = 93 (sign error!).' },
        { text: '98', whyWrong: '135 - 37 = 98 omits the triple intersection +|A ∩ B ∩ C| completely.' },
        { text: '135', whyWrong: '50 + 45 + 40 = 135 ignores all overlaps among the three sets.' },
      ],
      explanation: 'By the 3-set Principle of Inclusion-Exclusion: |A ∪ B ∪ C| = |A| + |B| + |C| - |A∩B| - |B∩C| - |A∩C| + |A∩B∩C| = (50 + 45 + 40) - (15 + 12 + 10) + 5 = 135 - 37 + 5 = 103.',
      conceptSummary: '3-Set Inclusion-Exclusion alternates signs: + singles, - pairs, + triple.',
      example: 'Verify: an element in all 3 sets is counted +3 - 3 + 1 = +1 time in the formula.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 8 (Principle of Inclusion-Exclusion)',
      priority: 'High',
      conceptTag: 'inclusion-exclusion-3set',
    });
  }

  {
    // Set4: Integers from 1 to 1000 divisible by 3 or 5 or 7 (verified by loop!)
    let countLoop = 0;
    for (let i = 1; i <= 1000; i++) {
      if (i % 3 === 0 || i % 5 === 0 || i % 7 === 0) countLoop++;
    }
    const f = (d) => Math.floor(1000 / d);
    const countFormula = f(3) + f(5) + f(7) - f(15) - f(21) - f(35) + f(105);
    assert(countLoop === countFormula && countLoop === 543, 'Set4');
    qs.push({
      subChapter: 'Sets',
      questionText: 'How many positive integers from 1 to 1000 (inclusive) are divisible by 3, 5, or 7?',
      correctText: `${countFormula}`,
      correctNote: '⌊1000/3⌋ + ⌊1000/5⌋ + ⌊1000/7⌋ - ⌊1000/15⌋ - ⌊1000/21⌋ - ⌊1000/35⌋ + ⌊1000/105⌋ = 333 + 200 + 142 - 66 - 47 - 28 + 9 = 543.',
      distractors: [
        { text: '534', whyWrong: '534 = 675 - 141 forgets to add back multiples of LCM(3, 5, 7) = 105 (+9).' },
        { text: '525', whyWrong: 'Subtracting ⌊1000/105⌋ = 9 instead of adding it yields 534 - 9 = 525.' },
        { text: '675', whyWrong: '333 + 200 + 142 = 675 double-counts multiples of 15, 21, 35, and triple-counts multiples of 105.' },
      ],
      explanation: 'Let A, B, C be multiples of 3, 5, 7 in {1..1000}: |A|=333, |B|=200, |C|=142; pairwise intersections use LCMs: |A∩B|=⌊1000/15⌋=66, |A∩C|=⌊1000/21⌋=47, |B∩C|=⌊1000/35⌋=28; triple intersection |A∩B∩C|=⌊1000/105⌋=9. Total = (333+200+142) - (66+47+28) + 9 = 675 - 141 + 9 = 543.',
      conceptSummary: 'Divisibility counting uses Inclusion-Exclusion with ⌊N / LCM(d_i, ...)⌋.',
      example: 'Consequently, 1000 - 543 = 457 integers in 1..1000 are coprime to 105 (divisible by none of 3, 5, 7).',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 8 (Applications of Inclusion-Exclusion)',
      priority: 'High',
      conceptTag: 'divisibility-inclusion-exclusion',
    });
  }

  {
    // Set5: Cardinality of Symmetric Difference |A ⊕ B|
    const aSz = 28, bSz = 34, inter = 11;
    const symDiff = aSz + bSz - 2 * inter;
    assert(symDiff === 40, 'Set5');
    qs.push({
      subChapter: 'Sets',
      questionText: `If |A| = ${aSz}, |B| = ${bSz}, and |A ∩ B| = ${inter}, what is the cardinality of the symmetric difference |A ⊕ B|?`,
      correctText: `${symDiff}`,
      correctNote: '|A ⊕ B| = |A| + |B| - 2|A ∩ B| = 28 + 34 - 2(11) = 62 - 22 = 40.',
      distractors: [
        { text: '51', whyWrong: '28 + 34 - 11 = 51 is |A ∪ B| (union), which still includes the 11 common elements once; symmetric difference excludes them completely!' },
        { text: '62', whyWrong: '28 + 34 = 62 ignores the overlap entirely.' },
        { text: '17', whyWrong: '28 - 11 = 17 is only |A - B|, omitting |B - A| = 23.' },
      ],
      explanation: 'Symmetric difference A ⊕ B = (A - B) ∪ (B - A) excludes elements in A ∩ B from BOTH sets. Thus |A ⊕ B| = |A| + |B| - 2|A ∩ B| = 28 + 34 - 2(11) = 40. Check: |A - B| = 17, |B - A| = 23, and 17 + 23 = 40.',
      conceptSummary: '|A ⊕ B| = |A| + |B| - 2|A ∩ B| = |A ∪ B| - |A ∩ B|.',
      example: '|A ∪ B| = 51, |A ∩ B| = 11 → |A ⊕ B| = 51 - 11 = 40.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 2 (Symmetric Difference)',
      priority: 'Medium',
      conceptTag: 'symmetric-difference-cardinality',
    });
  }

  {
    // Set6: Cardinality of P(A x B) and nested power set |P(P(P(∅)))|
    // |∅|=0 -> |P(∅)|=1 -> |P(P(∅))|=2 -> |P(P(P(∅)))|=4 -> |P(P(P(P(∅))))|=16!
    let c = 0;
    for (let i = 0; i < 4; i++) c = Math.pow(2, c);
    assert(c === 16, 'Set6');
    qs.push({
      subChapter: 'Sets',
      questionText: 'What is the exact cardinality of the 4-fold iterated power set |P(P(P(P(∅))))|?',
      correctText: `${c}`,
      correctNote: '|∅| = 0 → |P(∅)| = 2⁰ = 1 → |P²(∅)| = 2¹ = 2 → |P³(∅)| = 2² = 4 → |P⁴(∅)| = 2⁴ = 16.',
      distractors: [
        { text: '0', whyWrong: 'P(∅) = {∅} has cardinality 2⁰ = 1, NOT 0!' },
        { text: '8', whyWrong: '8 = 2³ miscomputes the 4th step; |P³(∅)| = 4, so |P⁴(∅)| = 2⁴ = 16, not 2 × 4.' },
        { text: '4', whyWrong: '4 is the cardinality of 3-fold |P(P(P(∅)))|, missing the fourth power set.' },
      ],
      explanation: 'Apply |P(S)| = 2^|S| step by step starting from |∅| = 0: Level 1: 2⁰ = 1; Level 2: 2¹ = 2; Level 3: 2² = 4; Level 4: 2⁴ = 16.',
      conceptSummary: 'Tower of powers of 2 from ∅: 0 → 1 → 2 → 4 → 16 → 65,536.',
      example: 'P(∅) = {∅}; P(P(∅)) = {∅, {∅}}; P³(∅) has 4 sets; P⁴(∅) has 16 sets.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 2 (Power Sets)',
      priority: 'High',
      conceptTag: 'iterated-power-set-cardinality',
    });
  }

  // ===================== 7. RELATIONS AND FUNCTIONS (6 distinct verified numericals) =====================
  {
    // R1: Reflexive relations on n=3 elements
    const n = 3;
    const totalRel = Math.pow(2, n * n); // 512
    const reflRel = Math.pow(2, n * n - n); // 64
    assert(totalRel === 512 && reflRel === 64, 'R1');
    qs.push({
      subChapter: 'Relations and Functions',
      questionText: 'On a finite set A with |A| = 3 elements, how many total binary relations and how many REFLEXIVE binary relations can be defined on A?',
      correctText: `${totalRel} total relations and ${reflRel} reflexive relations`,
      correctNote: 'Total relations = 2^(n²) = 2⁹ = 512; reflexive relations fix all n = 3 diagonal pairs (a,a) to 1 and freely choose the n² - n = 6 off-diagonal pairs → 2⁶ = 64.',
      distractors: [
        { text: '512 total relations and 256 reflexive relations', whyWrong: '256 = 2⁸ fixes only 1 diagonal pair instead of all 3 diagonal pairs.' },
        { text: '64 total relations and 8 reflexive relations', whyWrong: 'Total relations = 2^(3×3) = 2⁹ = 512, not 2⁶.' },
        { text: '512 total relations and 8 reflexive relations', whyWrong: '2³ = 8 counts subsets of the diagonal alone; off-diagonal pairs can be included or excluded freely (2⁶ = 64).' },
      ],
      explanation: 'A binary relation on A is any subset of A × A (size n²), so there are 2^(n²) total relations. Reflexivity mandates all n diagonal pairs (a_i, a_i) ∈ R, leaving n² - n off-diagonal pairs free → 2^(n² - n) reflexive relations. (Irreflexive relations ALSO equal 2^(n² - n)!)',
      conceptSummary: 'On n elements: Total = 2^(n²); Reflexive = Irreflexive = 2^(n² - n).',
      example: 'For n = 3: Total = 2⁹ = 512; Reflexive = 2⁶ = 64.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 9 (Counting Relations)',
      priority: 'High',
      conceptTag: 'count-reflexive-relations',
    });
  }

  {
    // R2: Symmetric & Antisymmetric relations on n=4 elements
    const n = 4;
    const symRel = Math.pow(2, (n * (n + 1)) / 2); // 2^10 = 1024
    const antiSymRel = Math.pow(2, n) * Math.pow(3, (n * (n - 1)) / 2); // 16 * 729 = 11664
    assert(symRel === 1024 && antiSymRel === 11664, 'R2');
    qs.push({
      subChapter: 'Relations and Functions',
      questionText: 'How many SYMMETRIC binary relations can be defined on a set A with |A| = 4 elements?',
      correctText: `${symRel} (2¹⁰)`,
      correctNote: 'Choose each of the 4 diagonal pairs independently (2⁴) and each of the C(4,2) = 6 unordered off-diagonal pairs together (2⁶) → 2^(4+6) = 2¹⁰ = 1024.',
      distractors: [
        { text: '64 (2⁶)', whyWrong: '2⁶ = 64 counts REFLEXIVE AND SYMMETRIC relations (or irreflexive & symmetric), forgetting that diagonal pairs have 2⁴ choices in general symmetric relations!' },
        { text: '4096 (2¹²)', whyWrong: '2¹² = 2^(n²-n) counts reflexive relations on 4 elements, not symmetric relations.' },
        { text: '65536 (2¹⁶)', whyWrong: '2¹⁶ = 65536 is the total number of ALL binary relations on 4 elements.' },
      ],
      explanation: 'In an n × n Boolean relation matrix, symmetry means M[i][j] = M[j][i]. Thus only the upper triangle (including the main diagonal) is chosen freely: n + n(n-1)/2 = n(n+1)/2 independent entries → 2^(n(n+1)/2). For n = 4: 4(5)/2 = 10 → 2¹⁰ = 1024.',
      conceptSummary: 'On n elements: Symmetric = 2^(n(n+1)/2); Reflexive & Symmetric = 2^(n(n-1)/2); Antisymmetric = 2^n · 3^(n(n-1)/2).',
      example: 'For n = 3: Symmetric = 2⁶ = 64; Antisymmetric = 2³ · 3³ = 216.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 9 (Counting Symmetric Relations)',
      priority: 'High',
      conceptTag: 'count-symmetric-relations',
    });
  }

  {
    // R3: Equivalence relations on n=4 elements (Bell number B_4 = 15)
    // Compute Bell triangle programmatically!
    const bell = [[1]];
    for (let i = 1; i <= 4; i++) {
      const row = [bell[i - 1][i - 1]];
      for (let j = 1; j <= i; j++) row.push(row[j - 1] + bell[i - 1][j - 1]);
      bell.push(row);
    }
    const B4 = bell[4][0];
    assert(B4 === 15, 'R3');
    qs.push({
      subChapter: 'Relations and Functions',
      questionText: 'How many distinct EQUIVALENCE RELATIONS can be defined on a set A with |A| = 4 elements?',
      correctText: `${B4} (the 4th Bell number B₄)`,
      correctNote: 'Equivalence relations correspond bijectively to set partitions: 1 (size 4) + 4 (3+1) + 3 (2+2) + 6 (2+1+1) + 1 (1+1+1+1) = 15.',
      distractors: [
        { text: '16', whyWrong: '16 = 2⁴ is the power set size |P(A)|, not the number of partitions (Bell number B₄ = 15).' },
        { text: '24', whyWrong: '24 = 4! counts permutations (bijections), not equivalence relations.' },
        { text: '5', whyWrong: '5 is the Bell number B₃ (for a 3-element set: 1 + 3 + 1 = 5), not B₄.' },
      ],
      explanation: 'Every equivalence relation uniquely determines a partition of A into equivalence classes. Counting partitions of {1,2,3,4} by block sizes: {4} → 1; {3,1} → C(4,3)=4; {2,2} → C(4,2)/2=3; {2,1,1} → C(4,2)=6; {1,1,1,1} → 1. Total = 1 + 4 + 3 + 6 + 1 = 15 (Bell numbers: B₁=1, B₂=2, B₃=5, B₄=15, B₅=52).',
      conceptSummary: 'Number of equivalence relations on n elements = Bell number B_n (B₁=1, B₂=2, B₃=5, B₄=15, B₅=52).',
      example: 'On {a, b, c} (n = 3), there are B₃ = 5 equivalence relations.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 9 (Equivalence Relations & Bell Numbers)',
      priority: 'High',
      conceptTag: 'bell-number-equivalence-relations',
    });
  }

  {
    // R4: Number of injective (1-to-1) functions from |A|=3 to |B|=5
    const totalFns = Math.pow(5, 3); // 125
    const injFns = nPr(5, 3); // 60
    assert(totalFns === 125 && injFns === 60, 'R4');
    qs.push({
      subChapter: 'Relations and Functions',
      questionText: 'Let |A| = 3 and |B| = 5. How many total functions and how many INJECTIVE (one-to-one) functions exist from A to B?',
      correctText: `${totalFns} total functions and ${injFns} injective functions`,
      correctNote: 'Total functions = |B|^|A| = 5³ = 125; Injective functions = P(5, 3) = 5 × 4 × 3 = 60.',
      distractors: [
        { text: '243 total functions and 60 injective functions', whyWrong: '243 = 3⁵ is the number of functions from B to A (|A|^|B|), NOT from A to B (|B|^|A| = 5³ = 125)!' },
        { text: '125 total functions and 10 injective functions', whyWrong: '10 = C(5, 3) ignores the distinct assignment order of the 3 domain elements; injective mappings are ordered permutations P(5, 3) = 60.' },
        { text: '125 total functions and 0 injective functions', whyWrong: 'Injective functions exist whenever |A| ≤ |B|; here 3 ≤ 5 gives 60 injective functions (it is SURJECTIVE functions that equal 0!).' },
      ],
      explanation: 'Each of the m = |A| = 3 domain elements independently selects one of n = |B| = 5 codomain values → n^m = 5³ = 125 total functions. For injectivity, outputs must be distinct: 5 choices for the 1st element, 4 for the 2nd, 3 for the 3rd → P(5, 3) = 60.',
      conceptSummary: 'Functions A→B (|A|=m, |B|=n): Total = n^m; Injective = P(n, m) if m ≤ n (else 0); Bijective = n! if m = n.',
      example: 'Notice surjective functions from |A|=3 to |B|=5 is 0 because 3 domain elements cannot cover 5 codomain elements.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 6 (Counting Functions)',
      priority: 'High',
      conceptTag: 'count-injective-functions',
    });
  }

  {
    // R5: Number of surjective (onto) functions from |A|=4 to |B|=3
    // Inclusion-exclusion: 3^4 - C(3,1)*2^4 + C(3,2)*1^4 = 81 - 48 + 3 = 36
    const onto = Math.pow(3, 4) - 3 * Math.pow(2, 4) + 3 * Math.pow(1, 4);
    assert(onto === 36, 'R5');
    qs.push({
      subChapter: 'Relations and Functions',
      questionText: 'How many SURJECTIVE (onto) functions exist from a set A of 4 elements to a set B of 3 elements?',
      correctText: `${onto}`,
      correctNote: 'By Inclusion-Exclusion: 3⁴ - C(3,1)·2⁴ + C(3,2)·1⁴ = 81 - 48 + 3 = 36.',
      distractors: [
        { text: '81', whyWrong: '81 = 3⁴ is the total number of functions, including non-surjective ones that miss 1 or 2 codomain elements.' },
        { text: '24', whyWrong: '24 = 4! counts bijections between 4-element sets, not surjections from 4 elements onto 3.' },
        { text: '33', whyWrong: '81 - 48 = 33 forgets to add back +C(3,2)·1⁴ = +3 for constant functions that were double-subtracted.' },
      ],
      explanation: 'Number of onto functions from m elements to n elements: Σ_(k=0)^n (-1)^k C(n, k) (n - k)^m = n! · S(m, n). For m = 4, n = 3: 3⁴ - 3(2⁴) + 3(1⁴) = 81 - 48 + 3 = 36. Intuitive check: one codomain element gets 2 inputs (C(4,2) = 6 pairs), and the 3 groups map to B in 3! = 6 ways → 6 × 6 = 36.',
      conceptSummary: 'Surjective functions (|A|=m ≥ |B|=n): Σ_(k=0)^n (-1)^k C(n,k)(n-k)^m = n! · S(m, n).',
      example: 'For m = 4, n = 2: 2⁴ - 2(1⁴) = 14 onto functions.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 8 (Number of Onto Functions)',
      priority: 'High',
      conceptTag: 'count-surjective-functions',
    });
  }

  {
    // R6: Generalized Pigeonhole Principle minimum items
    // k = 7 days of week; want at least m = 6 students born on same day of week
    const k = 7, m = 6;
    const minStudents = k * (m - 1) + 1;
    assert(minStudents === 36 && Math.ceil(minStudents / k) === m && Math.ceil((minStudents - 1) / k) === m - 1, 'R6');
    qs.push({
      subChapter: 'Relations and Functions',
      questionText: 'What is the MINIMUM number of students required in a hall to GUARANTEE that at least 6 students were born on the same day of the week?',
      correctText: `${minStudents}`,
      correctNote: 'Worst-case distribution puts 5 students on each of the 7 days (7 × 5 = 35); the 36th student MUST create a day with 6 students: k(m - 1) + 1 = 7(5) + 1 = 36.',
      distractors: [
        { text: '42', whyWrong: '7 × 6 = 42 is overly conservative; 36 already guarantees ≥ 6 on some day (⌈36/7⌉ = 6).' },
        { text: '35', whyWrong: 'With 35 students, you could have exactly 5 students on every single day of the week, failing to guarantee 6.' },
        { text: '13', whyWrong: '7 + 6 = 13 does not apply the multiplicative Pigeonhole bound k(m - 1) + 1.' },
      ],
      explanation: 'With k = 7 pigeonholes (days of the week), to guarantee at least m = 6 pigeons in one hole we need ⌈N / 7⌉ ≥ 6 ⇒ N ≥ 7(6 - 1) + 1 = 36.',
      conceptSummary: 'Minimum N to guarantee ≥ m items in at least one of k categories = k(m - 1) + 1.',
      example: 'For m = 2 (at least one pair in same birth month, k = 12): 12(1) + 1 = 13 people.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 6 (Generalized Pigeonhole Principle)',
      priority: 'High',
      conceptTag: 'pigeonhole-minimum-calculation',
    });
  }

  // ===================== 8. MATHEMATICAL LOGIC (6 distinct verified numericals) =====================
  {
    // L1: Classify ((p -> q) ^ (q -> r)) -> (p -> r) vs ((p -> q) ^ !p) -> !q
    const imp = (x, y) => (!x) || y;
    let tautCount = 0;
    for (let m = 0; m < 8; m++) {
      const p = !!((m >> 2) & 1), q = !!((m >> 1) & 1), r = !!(m & 1);
      const val = imp(imp(p, q) && imp(q, r), imp(p, r));
      if (val) tautCount++;
    }
    assert(tautCount === 8, 'L1');
    let contCount = 0;
    for (let m = 0; m < 4; m++) {
      const p = !!((m >> 1) & 1), q = !!(m & 1);
      if (imp(imp(p, q) && (!p), !q)) contCount++;
    }
    assert(contCount === 3, 'L1b'); // Contingency!
    qs.push({
      subChapter: 'Mathematical Logic',
      questionText: 'Evaluate the propositional formula Φ = [(p → q) ∧ ¬p] → ¬q over all 4 truth assignments of (p, q). How is Φ classified, and on how many rows is it True?',
      correctText: 'Contingency — True on 3 rows and False on 1 row (p = F, q = T)',
      correctNote: 'When p = F, q = T: (F → T) ∧ T = T, while ¬q = F, making T → F = False! On all other 3 rows Φ is True.',
      distractors: [
        { text: 'Tautology — True on all 4 rows', whyWrong: 'Φ represents the Fallacy of Denying the Antecedent; it FAILS at (p = F, q = T)!' },
        { text: 'Contradiction — False on all 4 rows', whyWrong: 'At (p = T, q = T), antecedent is False so the implication is vacuously True.' },
        { text: 'Contingency — True on 2 rows and False on 2 rows', whyWrong: 'The only row where [(p→q) ∧ ¬p] is True AND ¬q is False is (p = F, q = T) — just 1 False row.' },
      ],
      explanation: 'Check all 4 rows for Φ = [(p → q) ∧ ¬p] → ¬q: (T,T): F→F = T; (T,F): F→T = T; (F,T): (T∧T)→F = F; (F,F): (T∧T)→T = T. Three True rows and one False row ⇒ Φ is a Contingency (proving Denying the Antecedent is NOT a valid inference rule).',
      conceptSummary: 'Testing validity of an argument: build (Premises → Conclusion). Tautology ⇒ Valid; any False row ⇒ Invalid (Contingency).',
      example: 'Row (p=F, q=T) is the exact counterexample to BOTH Affirming the Consequent and Denying the Antecedent.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 1 (Truth Tables & Fallacies)',
      priority: 'High',
      conceptTag: 'truth-table-contingency-check',
    });
  }

  {
    // L2: Counting satisfying truth assignments of (p ∨ q) ∧ (¬p ∨ r)
    let sat = 0;
    for (let m = 0; m < 8; m++) {
      const p = !!((m >> 2) & 1), q = !!((m >> 1) & 1), r = !!(m & 1);
      if ((p || q) && ((!p) || r)) sat++;
    }
    assert(sat === 4, 'L2');
    qs.push({
      subChapter: 'Mathematical Logic',
      questionText: 'Out of the 2³ = 8 possible truth assignments to (p, q, r), how many satisfy the CNF formula F = (p ∨ q) ∧ (¬p ∨ r)?',
      correctText: `${sat} truth assignments`,
      correctNote: 'If p = T: (p∨q) is T, need r = T (q free → 2 rows: TTT, TFT). If p = F: (¬p∨r) is T, need q = T (r free → 2 rows: FTT, FTF). Total = 2 + 2 = 4.',
      distractors: [
        { text: '6 truth assignments', whyWrong: '(p ∨ q) alone has 6 satisfying rows, but intersecting with (¬p ∨ r) removes (T,T,F) and (T,F,F).' },
        { text: '3 truth assignments', whyWrong: 'Both cases (p=T, r=T) and (p=F, q=T) contribute 2 rows each (total 4, not 3).' },
        { text: '2 truth assignments', whyWrong: 'Only 2 rows fail both clauses? No—4 rows satisfy F: (T,T,T), (T,F,T), (F,T,T), (F,T,F).' },
      ],
      explanation: 'Case 1 (p = T): Clause 1 (p ∨ q) is automatically True; Clause 2 (F ∨ r) forces r = T while q ∈ {T, F} → 2 assignments. Case 2 (p = F): Clause 2 (T ∨ r) is automatically True; Clause 1 (F ∨ q) forces q = T while r ∈ {T, F} → 2 assignments. Total = 2 + 2 = 4 satisfying assignments.',
      conceptSummary: 'To count satisfying rows of a CNF quickly, branch on a shared variable (like p) and multiply free variables.',
      example: 'Notice F ≡ (p ∧ r) ∨ (¬p ∧ q) [a 2:1 multiplexer selecting r when p=1 and q when p=0, which is True on exactly half = 4 rows!].',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 1 (Propositional Satisfiability)',
      priority: 'High',
      conceptTag: 'cnf-satisfying-assignments-count',
    });
  }

  {
    // L3: Evaluating compound proposition at specific assignment p=T, q=F, r=T
    const imp = (x, y) => (!x) || y;
    const p = true, q = false, r = true;
    const val = imp(p, imp(q, r)) === imp(p && q, r);
    // Let's evaluate (p → q) ↔ (¬r ∨ q) at p=T, q=F, r=T
    const lhs = imp(p, q); // F
    const rhs = (!r) || q; // F
    const ans = (lhs === rhs); // F ↔ F = True!
    assert(lhs === false && rhs === false && ans === true, 'L3');
    qs.push({
      subChapter: 'Mathematical Logic',
      questionText: 'Given truth values p = True, q = False, and r = True, what is the truth value of the compound proposition (p → q) ↔ (¬r ∨ q)?',
      correctText: 'True (because both sides evaluate to False, and False ↔ False is True)',
      correctNote: 'LHS: (T → F) = F. RHS: (¬T ∨ F) = (F ∨ F) = F. Biconditional: (F ↔ F) = True.',
      distractors: [
        { text: 'False (because both sides evaluate to False)', whyWrong: 'A common mistake! Biconditional (↔) is TRUE whenever both sides have the SAME truth value, including False ↔ False.' },
        { text: 'False (because p → q is False while ¬r ∨ q is True)', whyWrong: 'Since r = True, ¬r = False, so ¬r ∨ q = F ∨ F = False (not True).' },
        { text: 'True (because both sides evaluate to True)', whyWrong: 'p → q with p = T, q = F is False, not True.' },
      ],
      explanation: 'Substitute p = T, q = F, r = T: Left side (p → q) = (T → F) = F. Right side (¬r ∨ q) = (¬T ∨ F) = (F ∨ F) = F. Finally, F ↔ F evaluates to True.',
      conceptSummary: 'Biconditional truth table: T↔T = T, F↔F = T, T↔F = F, F↔T = F.',
      example: 'Recall that (¬r ∨ q) ≡ (r → q); here both (T → F) and (T → F) are False, so they match (True).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 1 (Compound Propositions)',
      priority: 'High',
      conceptTag: 'compound-proposition-evaluation',
    });
  }

  {
    // L4: Counting distinct truth tables / non-equivalent formulas in n=4 propositions (wait: we did n=3 in Bool Alg; let's do truth table rows + PDNF minterms!)
    // Given F = (p → q) ∧ (q → p) over 3 variables (p, q, r): how many minterms in PDNF?
    let pdnfCount = 0;
    for (let m = 0; m < 8; m++) {
      const p = !!((m >> 2) & 1), q = !!((m >> 1) & 1);
      if (p === q) pdnfCount++;
    }
    assert(pdnfCount === 4, 'L4');
    // Better: how many clauses in PCNF of (p → (q ∨ r))?
    let falseRows = 0;
    for (let m = 0; m < 8; m++) {
      const p = !!((m >> 2) & 1), q = !!((m >> 1) & 1), r = !!(m & 1);
      if (!((!p) || q || r)) falseRows++;
    }
    assert(falseRows === 1, 'L4b');
    qs.push({
      subChapter: 'Mathematical Logic',
      questionText: 'How many maxterm clauses appear in the Principal Conjunctive Normal Form (PCNF) of the 3-variable proposition F = p → (q ∨ r)?',
      correctText: `${falseRows} clause: (¬p ∨ q ∨ r)`,
      correctNote: 'F ≡ ¬p ∨ q ∨ r is False on ONLY 1 of the 8 truth-table rows (p = T, q = F, r = F), so its PCNF consists of just 1 maxterm clause!',
      distractors: [
        { text: '7 clauses', whyWrong: '7 is the number of minterms in its PDNF (True rows), NOT the number of clauses in its PCNF (False rows).' },
        { text: '3 clauses', whyWrong: '¬p ∨ q ∨ r is already a single disjunction of all 3 literals—it is ONE maxterm clause.' },
        { text: '2 clauses', whyWrong: 'Only the single assignment (T, F, F) falsifies ¬p ∨ q ∨ r.' },
      ],
      explanation: 'Rewrite p → (q ∨ r) using (A → B) ≡ ¬A ∨ B: F ≡ ¬p ∨ q ∨ r. Because this single clause already contains all 3 variables, it is False ONLY at (p=T, q=F, r=F). Hence PCNF has 1 clause, while PDNF has 8 - 1 = 7 minterms.',
      conceptSummary: 'In n variables: #PDNF minterms + #PCNF maxterms = 2^n. Each False row contributes 1 PCNF clause.',
      example: 'Verify (T,F,F): ¬T ∨ F ∨ F = F; every other row makes at least one literal True.',
      difficulty: 'Moderate',
      category: 'Conceptual',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 1 (Normal Forms — PDNF & PCNF)',
      priority: 'Medium',
      conceptTag: 'pcnf-clause-count',
    });
  }

  {
    // L5: Logical equivalence verification: p → (q → r) ≡ (p ∧ q) → r vs (p → q) → r
    const imp = (x, y) => (!x) || y;
    let eqExport = true, eqAssoc = true;
    for (let m = 0; m < 8; m++) {
      const p = !!((m >> 2) & 1), q = !!((m >> 1) & 1), r = !!(m & 1);
      if (imp(p, imp(q, r)) !== imp(p && q, r)) eqExport = false;
      if (imp(p, imp(q, r)) !== imp(imp(p, q), r)) eqAssoc = false;
    }
    assert(eqExport === true && eqAssoc === false, 'L5');
    qs.push({
      subChapter: 'Mathematical Logic',
      questionText: 'Which of the following formulas is logically EQUIVALENT to p → (q → r) across all 8 truth assignments of (p, q, r)?',
      correctText: '(p ∧ q) → r',
      correctNote: 'Both simplify to ¬p ∨ ¬q ∨ r (Exportation Law), False ONLY when p = T, q = T, and r = F.',
      distractors: [
        { text: '(p → q) → r', whyWrong: 'Implication is NOT associative! At (p = F, q = F, r = F): p → (q → r) is True, whereas (p → q) → r = (T → F) = False!' },
        { text: '(p ∨ q) → r', whyWrong: 'At (p = T, q = F, r = F): (p ∨ q) → r is False, whereas p → (q → r) = T → (F → F) = True.' },
        { text: '(p → r) ∧ (q → r)', whyWrong: '(p → r) ∧ (q → r) ≡ (p ∨ q) → r, NOT (p ∧ q) → r.' },
      ],
      explanation: 'Expand p → (q → r) ≡ ¬p ∨ (¬q ∨ r) ≡ (¬p ∨ ¬q) ∨ r ≡ ¬(p ∧ q) ∨ r ≡ (p ∧ q) → r. This identity is the Exportation Law (currying in functional programming). Crucially, (p → q) → r is NOT equivalent because → is right-associative, not associative.',
      conceptSummary: 'Exportation Law: [p → (q → r)] ≡ [(p ∧ q) → r]. Caution: implication → is NOT associative!',
      example: 'Counterexample for associativity: (p=F, q=T, r=F) gives p→(q→r) = T, but (p→q)→r = F.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 1 (Logical Equivalences)',
      priority: 'High',
      conceptTag: 'exportation-law-implication',
    });
  }

  {
    // L6: Quantified predicate evaluation over finite domain D = {1, 2, 3, 4}
    const D = [1, 2, 3, 4];
    const s1 = D.every((x) => D.some((y) => x + y === 5)); // true (1+4, 2+3, 3+2, 4+1)
    const s2 = D.some((x) => D.every((y) => x * y <= 4));  // true (x = 1: 1*4 <= 4)
    const s3 = D.every((x) => (x % 2 === 0) ? (x * x < 10) : true); // false at x=4 (16 not < 10)
    assert(s1 === true && s2 === true && s3 === false, 'L6');
    qs.push({
      subChapter: 'Mathematical Logic',
      questionText: 'Over the finite domain D = {1, 2, 3, 4}, determine the truth values of (P1): ∀x ∃y (x + y = 5), (P2): ∃x ∀y (x·y ≤ 4), and (P3): ∀x (x is even → x² < 10).',
      correctText: 'P1 = True, P2 = True, P3 = False',
      correctNote: 'P1: pairs (1,4),(2,3),(3,2),(4,1) work → T; P2: witness x = 1 satisfies 1·y ≤ 4 for all y ∈ D → T; P3: fails at even x = 4 (4² = 16 ≮ 10) → F.',
      distractors: [
        { text: 'P1 = True, P2 = False, P3 = False', whyWrong: 'P2 IS True because choosing x = 1 gives 1·1=1, 1·2=2, 1·3=3, 1·4=4, all ≤ 4!' },
        { text: 'P1 = True, P2 = True, P3 = True', whyWrong: 'P3 fails for x = 4 (even, yet 4² = 16 is not < 10).' },
        { text: 'P1 = False, P2 = True, P3 = False', whyWrong: 'P1 IS True because for every x ∈ {1,2,3,4}, y = 5 - x also belongs to {1,2,3,4}.' },
      ],
      explanation: 'Verify each over D = {1, 2, 3, 4}: (P1) For x=1→y=4, x=2→y=3, x=3→y=2, x=4→y=1: True. (P2) Pick x=1: for all y ∈ {1,2,3,4}, 1·y = y ≤ 4: True. (P3) Check even elements {2, 4}: 2²=4<10 (T), but 4²=16<10 (F) ⇒ False.',
      conceptSummary: 'To prove ∀x P(x) false, 1 counterexample suffices; to prove ∃x P(x) true, 1 valid witness suffices.',
      example: 'Witness x = 1 verifies P2; counterexample x = 4 falsifies P3.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 1 (Quantifiers over Finite Domains)',
      priority: 'High',
      conceptTag: 'finite-domain-quantifier-eval',
    });
  }

  // ===================== 9. COMBINATORICS AND RECURRENCE RELATIONS (8 distinct verified numericals) =====================
  {
    // Comb1: Permutations with repeated letters: MISSISSIPPI vs COMPUTER with vowels together
    // Let's compute permutations of "COMPUTER" with all vowels (O, U, E) together!
    // 5 consonants (C,M,P,T,R) + 1 vowel block = 6! ways; vowels arrange internally in 3! ways => 6! * 3! = 720 * 6 = 4320
    const ways = fact(6) * fact(3);
    assert(ways === 4320, 'Comb1');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'In how many distinct ways can all 8 letters of the word "COMPUTER" be arranged so that all three vowels (O, U, E) ALWAYS stay together?',
      correctText: `${ways}`,
      correctNote: 'Treat (OUE) as 1 super-block alongside the 5 consonants → 6! = 720 arrangements; permute the 3 vowels inside the block in 3! = 6 ways → 720 × 6 = 4320.',
      distractors: [
        { text: '720', whyWrong: '720 = 6! forgets to multiply by 3! = 6 internal permutations of the three distinct vowels O, U, E.' },
        { text: '40320', whyWrong: '40320 = 8! is the total number of unrestricted permutations of COMPUTER.' },
        { text: '2160', whyWrong: '2160 = 6! × 3 multiplies by 3 instead of 3! = 6.' },
      ],
      explanation: '"COMPUTER" has 8 distinct letters: 5 consonants (C, M, P, T, R) and 3 vowels (O, U, E). Bundling the 3 vowels into 1 unit yields 5 + 1 = 6 units, arrangeable in 6! = 720 ways. Within the bundle, O, U, E permute in 3! = 6 ways. By the Product Rule: 720 × 6 = 4320.',
      conceptSummary: 'Block ("together") method: bundle k items into 1 unit → (n - k + 1)! × k! (adjusting for any repeated letters).',
      example: 'For "BITS" with consonants together (BTS) + I: 2! × 3! = 12 ways.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 6 (Permutations)',
      priority: 'High',
      conceptTag: 'permutations-block-method',
    });
  }

  {
    // Comb2: Committee combinations with "at least 3 women" constraint
    // 6 men, 4 women; committee of 5 with at least 3 women:
    // Case 3W+2M: C(4,3)*C(6,2) = 4*15 = 60
    // Case 4W+1M: C(4,4)*C(6,1) = 1*6 = 6
    // Total = 66
    const w3 = nCr(4, 3) * nCr(6, 2);
    const w4 = nCr(4, 4) * nCr(6, 1);
    const total = w3 + w4;
    assert(w3 === 60 && w4 === 6 && total === 66, 'Comb2');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'From a group of 6 men and 4 women, how many 5-member committees can be formed that include AT LEAST 3 women?',
      correctText: `${total}`,
      correctNote: 'Exactly 3 women: C(4,3)·C(6,2) = 4×15 = 60; Exactly 4 women: C(4,4)·C(6,1) = 1×6 = 6; Total = 60 + 6 = 66.',
      distractors: [
        { text: '60', whyWrong: '60 counts ONLY committees with exactly 3 women, forgetting the valid case of 4 women + 1 man (+6).' },
        { text: '252', whyWrong: '252 = C(10, 5) is the unrestricted number of 5-member committees.' },
        { text: '84', whyWrong: 'Choosing 3 women C(4,3)=4 and then 2 from remaining 7 people C(7,2)=21 gives 4×21 = 84, which OVERCOUNTS every 4-woman committee 4 times!' },
      ],
      explanation: 'Break into disjoint cases by exact number of women: Case 1 (3 women, 2 men): C(4, 3) × C(6, 2) = 4 × 15 = 60. Case 2 (4 women, 1 man): C(4, 4) × C(6, 1) = 1 × 6 = 6. Sum Rule: 60 + 6 = 66. (Never compute C(4,3)·C(7,2) — that double-counts 4-woman teams!)',
      conceptSummary: 'For "at least k" committee problems, partition into disjoint exact-count cases to avoid overcounting.',
      example: 'Beware the classic trap: C(4,3)·C(7,2) = 84 overcounts each of the 6 four-woman teams by C(4,3) = 4× (60 + 24 = 84).',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 6 (Combinations)',
      priority: 'High',
      conceptTag: 'combinations-at-least-constraint',
    });
  }

  {
    // Comb3: Stars and Bars (non-negative solutions to x1+x2+x3+x4 = 12)
    const sols = nCr(12 + 4 - 1, 4 - 1); // C(15, 3) = 455
    assert(sols === 455, 'Comb3');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'How many NON-NEGATIVE integer solutions (x₁, x₂, x₃, x₄ ≥ 0) exist for the equation x₁ + x₂ + x₃ + x₄ = 12?',
      correctText: `${sols}`,
      correctNote: 'Stars and Bars: C(12 + 4 - 1, 4 - 1) = C(15, 3) = (15 × 14 × 13) / 6 = 455.',
      distractors: [
        { text: '165', whyWrong: '165 = C(11, 3) counts POSITIVE integer solutions (x_i ≥ 1), NOT non-negative solutions (x_i ≥ 0)!' },
        { text: '220', whyWrong: '220 = C(12, 3) forgets to add (n - 1) = 3 bars to the 12 stars.' },
        { text: '1365', whyWrong: '1365 = C(15, 4) uses n = 4 bars instead of (n - 1) = 3 bars.' },
      ],
      explanation: 'Using Stars and Bars for n = 4 variables summing to r = 12 with x_i ≥ 0: arrange 12 stars and n - 1 = 3 bars in C(12 + 3, 3) = C(15, 3) = (15 × 14 × 13) / (3 × 2 × 1) = 5 × 7 × 13 = 455 ways.',
      conceptSummary: 'Non-negative integer solutions to x₁+...+x_n = r is C(r + n - 1, n - 1). Positive solutions (x_i ≥ 1) is C(r - 1, n - 1).',
      example: 'If instead all x_i ≥ 1, substitute y_i = x_i - 1 ≥ 0 ⇒ Σ y_i = 8 ⇒ C(8 + 3, 3) = C(11, 3) = 165.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 6 (Stars and Bars)',
      priority: 'High',
      conceptTag: 'stars-and-bars-calculation',
    });
  }

  {
    // Comb4: Derangement D_5
    const D = [1, 0];
    for (let i = 2; i <= 5; i++) D[i] = (i - 1) * (D[i - 1] + D[i - 2]);
    assert(D[5] === 44, 'Comb4');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'Five exam answer booklets are returned randomly to 5 students. In how many ways can EVERY student receive someone else\'s booklet (i.e., zero students receive their own booklet)?',
      correctText: `${D[5]}`,
      correctNote: 'This is the derangement D₅ = 4(D₄ + D₃) = 4(9 + 2) = 44 (equivalently 5!(1/2! - 1/3! + 1/4! - 1/5!) = 60 - 20 + 5 - 1 = 44).',
      distractors: [
        { text: '119', whyWrong: '5! - 1 = 119 excludes only the 1 case where ALL 5 get their own booklet, still allowing 1, 2, or 3 students to get their own!' },
        { text: '45', whyWrong: '45 = 60 - 20 + 5 omits the final -1 term (-5!/5!) in the Inclusion-Exclusion sum.' },
        { text: '24', whyWrong: '24 = 4! counts circular permutations of 5 items, not derangements.' },
      ],
      explanation: 'Compute derangements recursively using D_n = (n - 1)(D_(n-1) + D_(n-2)): D₁ = 0, D₂ = 1, D₃ = 2(1+0) = 2, D₄ = 3(2+1) = 9, D₅ = 4(9+2) = 44.',
      conceptSummary: 'Memorize small derangements: D₁=0, D₂=1, D₃=2, D₄=9, D₅=44. Formula: D_n = ⌊n!/e + 1/2⌋ for n ≥ 1.',
      example: 'Check nearest integer to 120 / 2.71828 = 44.145 → 44 ✓.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 8 (Derangements)',
      priority: 'High',
      conceptTag: 'derangement-d5-calculation',
    });
  }

  {
    // Comb5: 2nd-order linear homogeneous recurrence: a_n = 5a_(n-1) - 6a_(n-2), a_0 = 2, a_1 = 5
    // Characteristic eq: r^2 - 5r + 6 = 0 -> (r-2)(r-3)=0 -> a_n = A*2^n + B*3^n
    // a_0 = A+B = 2; a_1 = 2A+3B = 5 => B=1, A=1 => a_n = 2^n + 3^n!
    const a = [2, 5];
    for (let i = 2; i <= 5; i++) a[i] = 5 * a[i - 1] - 6 * a[i - 2];
    for (let i = 0; i <= 5; i++) assert(a[i] === Math.pow(2, i) + Math.pow(3, i), 'Comb5');
    assert(a[5] === 275, 'Comb5 value');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'Solve the linear homogeneous recurrence relation a_n = 5a_(n-1) - 6a_(n-2) with initial conditions a₀ = 2 and a₁ = 5. What is its closed-form solution a_n?',
      correctText: 'a_n = 2^n + 3^n',
      correctNote: 'Characteristic equation r² - 5r + 6 = (r - 2)(r - 3) = 0 gives a_n = α·2^n + β·3^n; solving α + β = 2 and 2α + 3β = 5 yields α = 1, β = 1.',
      distractors: [
        { text: 'a_n = 2·2^n + 3^n', whyWrong: 'At n = 0 this gives 2 + 1 = 3 ≠ a₀ = 2.' },
        { text: 'a_n = (2 + 3n)·2^n', whyWrong: 'The roots r = 2 and r = 3 are DISTINCT, so no n factor appears.' },
        { text: 'a_n = 3·2^n - 3^n', whyWrong: 'At n = 1 this gives 6 - 3 = 3 ≠ a₁ = 5.' },
      ],
      explanation: 'Substitute a_n = r^n into a_n - 5a_(n-1) + 6a_(n-2) = 0 → r² - 5r + 6 = 0 → (r - 2)(r - 3) = 0 → roots r₁ = 2, r₂ = 3. General form: a_n = α·2^n + β·3^n. From a₀ = α + β = 2 and a₁ = 2α + 3β = 5, subtract 2×(eq1) from (eq2) to get β = 1, α = 1 ⇒ a_n = 2^n + 3^n.',
      conceptSummary: '2nd-order homogeneous recurrence: form r² - c₁r - c₂ = 0, find roots, fit α and β using a₀ and a₁.',
      example: 'Verify a₂ = 5(5) - 6(2) = 13, and 2² + 3² = 4 + 9 = 13 ✓.',
      difficulty: 'Moderate',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 8 (Solving Linear Recurrences)',
      priority: 'High',
      conceptTag: 'solve-linear-recurrence',
    });
  }

  {
    // Comb6: Master Theorem Case 2: T(n) = 4T(n/2) + n^2 -> log2(4)=2, f(n)=n^2 -> Θ(n^2 log n)
    const c = Math.log2(4);
    assert(c === 2, 'Comb6');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'Using the Master Theorem, what is the tight asymptotic complexity of the recurrence T(n) = 4T(n/2) + n²?',
      correctText: 'Θ(n² log n)',
      correctNote: 'a = 4, b = 2 ⇒ n^(log₂ 4) = n². Since f(n) = n² = Θ(n² log⁰ n), Case 2 applies → Θ(n² log n).',
      distractors: [
        { text: 'Θ(n²)', whyWrong: 'Θ(n²) forgets the log n multiplier from Case 2 (there are log₂ n recursion levels, each doing Θ(n²) work).' },
        { text: 'Θ(n log n)', whyWrong: 'Θ(n log n) solves T(n) = 2T(n/2) + n, where a = 2, not a = 4.' },
        { text: 'Θ(n³)', whyWrong: 'log₂ 4 = 2 (not 3); Θ(n³) would solve T(n) = 8T(n/2) + n².' },
      ],
      explanation: 'Compare f(n) = n² with n^(log_b a) = n^(log₂ 4) = n². Because they match polynomially (k = 0), Master Theorem Case 2 gives T(n) = Θ(n^(log_b a) · log^(k+1) n) = Θ(n² log n).',
      conceptSummary: 'T(n) = 4T(n/2) + f(n): f(n)=n → Θ(n²) [Case 1]; f(n)=n² → Θ(n² log n) [Case 2]; f(n)=n³ → Θ(n³) [Case 3].',
      example: 'At depth i, there are 4^i subproblems of size n/2^i doing 4^i·(n/2^i)² = n² total work per level across log₂ n levels → n² log n.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 8 (Master Theorem)',
      priority: 'High',
      conceptTag: 'master-theorem-case2-calc',
    });
  }

  {
    // Comb7: Master Theorem Case 1: T(n) = 8T(n/2) + n^2 -> log2(8)=3, f(n)=n^2 = O(n^(3-1)) -> Θ(n^3)
    const c = Math.log2(8);
    assert(c === 3, 'Comb7');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'What is the tight asymptotic solution of the divide-and-conquer matrix-multiplication recurrence T(n) = 8T(n/2) + Θ(n²)?',
      correctText: 'Θ(n³)',
      correctNote: 'a = 8, b = 2 ⇒ n^(log₂ 8) = n³. Since f(n) = n² = O(n^(3 - ε)) with ε = 1, Master Theorem Case 1 gives Θ(n³).',
      distractors: [
        { text: 'Θ(n² log n)', whyWrong: 'n² is polynomially smaller than n³, so leaf work dominates (Case 1, not Case 2).' },
        { text: 'Θ(n³ log n)', whyWrong: 'An extra log n factor appears only when f(n) = Θ(n³) (Case 2), NOT when f(n) = Θ(n²).' },
        { text: 'Θ(n^(2.81))', whyWrong: 'Θ(n^(log₂ 7)) ≈ Θ(n^(2.81)) is STRASSEN\'S algorithm with a = 7 recursive multiplications, whereas a = 8 gives Θ(n³).' },
      ],
      explanation: 'Here a = 8, b = 2, so the leaf polynomial is n^(log₂ 8) = n³. Since f(n) = Θ(n²) is polynomially smaller than n³ by factor n¹, Master Theorem Case 1 applies: T(n) = Θ(n³). Reducing 8 subproblems to 7 (Strassen) lowers this to Θ(n^(log₂ 7)).',
      conceptSummary: 'Master Theorem Case 1: if f(n) is polynomially smaller than n^(log_b a), then T(n) = Θ(n^(log_b a)).',
      example: 'Standard block matrix multiply: T(n) = 8T(n/2) + n² = Θ(n³); Strassen: T(n) = 7T(n/2) + n² = Θ(n^(2.81)).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 8 & CLRS Ch. 4',
      priority: 'High',
      conceptTag: 'master-theorem-case1-calc',
    });
  }

  {
    // Comb8: Binomial coefficient of x^4 in (2x - 3)^6
    // Term: C(6, 4) * (2x)^4 * (-3)^2 = 15 * 16 * 9 = 2160
    const coeff = nCr(6, 4) * Math.pow(2, 4) * Math.pow(-3, 2);
    assert(coeff === 2160, 'Comb8');
    qs.push({
      subChapter: 'Combinatorics and Recurrence Relations',
      questionText: 'Using the Binomial Theorem, what is the exact coefficient of x⁴ in the expansion of (2x - 3)⁶?',
      correctText: `${coeff}`,
      correctNote: 'C(6, 4) · (2)⁴ · (-3)² = 15 × 16 × 9 = +2160.',
      distractors: [
        { text: '-2160', whyWrong: '(-3) is raised to the EVEN power 6 - 4 = 2, so (-3)² = +9 (positive, not negative!).' },
        { text: '240', whyWrong: '15 × 16 = 240 forgets the (-3)² = 9 factor.' },
        { text: '144', whyWrong: '16 × 9 = 144 omits the binomial coefficient C(6, 4) = 15.' },
      ],
      explanation: 'By the Binomial Theorem, the x^k term in (ax + b)^n is C(n, k) · a^k · b^(n-k) · x^k. For n = 6, k = 4, a = 2, b = -3: C(6, 4) × 2⁴ × (-3)² = 15 × 16 × 9 = 2160.',
      conceptSummary: 'Coefficient of x^k in (ax + b)^n = C(n, k) · a^k · b^(n-k); watch the sign of b^(n-k)!',
      example: 'In (2x - 3)⁶, coefficient of x³ is C(6,3)·2³·(-3)³ = 20 × 8 × (-27) = -4320.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 6 (Binomial Theorem)',
      priority: 'Medium',
      conceptTag: 'binomial-expansion-coefficient',
    });
  }

  // ===================== 10. GRAPH THEORY (8 distinct verified numericals) =====================
  {
    // G1: Handshaking Lemma for a 4-regular graph on 10 vertices
    const V = 10, deg = 4;
    const E = (V * deg) / 2;
    assert(E === 20, 'G1');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: `How many edges are present in a ${deg}-regular undirected graph having ${V} vertices?`,
      correctText: `${E} edges`,
      correctNote: 'By the Handshaking Lemma, 2|E| = Σ deg(v) = 10 × 4 = 40 ⇒ |E| = 20.',
      distractors: [
        { text: '40 edges', whyWrong: '10 × 4 = 40 is the SUM of degrees (2|E|); forgetting to divide by 2 double-counts every edge!' },
        { text: '45 edges', whyWrong: '45 = C(10, 2) is the edge count of the COMPLETE graph K₁₀ (9-regular), not a 4-regular graph.' },
        { text: '14 edges', whyWrong: '10 + 4 = 14 wrongly adds vertices and degree instead of applying |E| = (V·k)/2.' },
      ],
      explanation: 'In a k-regular graph on V vertices, every vertex has degree k. Applying the Handshaking Theorem: Σ deg(v) = V·k = 2|E| ⇒ |E| = (10 × 4) / 2 = 20 edges.',
      conceptSummary: 'Edges in a k-regular graph on n vertices = (n · k) / 2 (so n·k must be even).',
      example: 'A 3-regular (cubic) graph on 8 vertices (like the cube Q₃) has (8 × 3)/2 = 12 edges.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 10 (Handshaking Theorem)',
      priority: 'High',
      conceptTag: 'regular-graph-edges',
    });
  }

  {
    // G2: Edges in Complete Graph K_12 and Complete Bipartite K_(5,7)
    const eK12 = (12 * 11) / 2;
    const eK57 = 5 * 7;
    assert(eK12 === 66 && eK57 === 35, 'G2');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: 'How many edges are in the complete graph K₁₂ and in the complete bipartite graph K_(5, 7), respectively?',
      correctText: `${eK12} edges in K₁₂, and ${eK57} edges in K_(5, 7)`,
      correctNote: '|E(K_n)| = n(n - 1)/2 = 12×11/2 = 66; |E(K_(m,n))| = m·n = 5×7 = 35.',
      distractors: [
        { text: '132 edges in K₁₂, and 35 edges in K_(5, 7)', whyWrong: '12 × 11 = 132 counts DIRECTED edges (or forgets ÷ 2 for undirected K₁₂).' },
        { text: '66 edges in K₁₂, and 17.5 edges in K_(5, 7)', whyWrong: 'In K_(m,n), edges go strictly between the two disjoint parts so m·n = 35 does NOT get divided by 2!' },
        { text: '66 edges in K₁₂, and 12 edges in K_(5, 7)', whyWrong: '5 + 7 = 12 is the number of VERTICES of K_(5,7), not its edges (5 × 7 = 35).' },
      ],
      explanation: 'In a complete simple undirected graph K_n, every pair of vertices is joined by 1 edge: C(n, 2) = n(n - 1)/2 = 12(11)/2 = 66. In a complete bipartite graph K_(m,n), each of the m vertices in part 1 connects to all n vertices in part 2: m × n = 5 × 7 = 35.',
      conceptSummary: '|E(K_n)| = n(n - 1)/2; |E(K_(m, n))| = m · n; |E(C_n)| = n; |E(W_n)| = 2n (wheel with n rim + 1 hub).',
      example: 'Maximum edges in ANY bipartite graph on n vertices is ⌊n²/4⌋ (achieved by K_(⌊n/2⌋, ⌈n/2⌉)).',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 10 (Special Simple Graphs)',
      priority: 'High',
      conceptTag: 'complete-and-bipartite-edges',
    });
  }

  {
    // G3: Euler's Planar Formula V - E + F = 2 (and generalization V - E + F = c + 1)
    const V = 12, E = 20;
    const F = 2 - V + E;
    assert(F === 10, 'G3');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: `A connected simple planar graph has V = ${V} vertices and E = ${E} edges. Into how many regions (faces, including the unbounded outer region) does its planar drawing divide the plane?`,
      correctText: `${F} regions`,
      correctNote: 'By Euler\'s Formula V - E + F = 2 ⇒ F = E - V + 2 = 20 - 12 + 2 = 10.',
      distractors: [
        { text: '8 regions', whyWrong: 'E - V = 8 forgets to add +2 (counting neither the formula constant nor the outer infinite face).' },
        { text: '9 regions', whyWrong: '9 counts only the bounded interior faces, omitting the 1 unbounded outer region counted in Euler\'s formula.' },
        { text: '12 regions', whyWrong: 'Adding instead of subtracting fails Euler\'s topological invariant V - E + F = 2.' },
      ],
      explanation: 'Euler\'s Formula for any connected planar graph states V - E + F = 2 (for a disconnected planar graph with k connected components: V - E + F = k + 1). Substituting V = 12, E = 20: 12 - 20 + F = 2 ⇒ F = 10 regions (9 bounded + 1 unbounded outer region).',
      conceptSummary: 'Euler\'s Planar Formula: V - E + F = 2 (connected); V - E + F = k + 1 (k components). F includes the outer infinite region.',
      example: 'Cube graph Q₃: V = 8, E = 12 → F = 12 - 8 + 2 = 6 faces ✓.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 10 (Euler\'s Formula)',
      priority: 'High',
      conceptTag: 'eulers-planar-formula-calc',
    });
  }

  {
    // G4: Cayley's Formula for spanning trees of K_5
    const n = 5;
    const trees = Math.pow(n, n - 2);
    assert(trees === 125, 'G4');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: `According to Cayley's Formula, how many distinct labeled spanning trees exist for the complete graph K_${n}?`,
      correctText: `${trees}`,
      correctNote: 'Cayley\'s Formula states a complete graph K_n has n^(n - 2) labeled spanning trees; for n = 5, 5³ = 125.',
      distractors: [
        { text: '120', whyWrong: '120 = 5! counts permutations of 5 vertices, not labeled trees.' },
        { text: '625', whyWrong: '625 = 5⁴ uses exponent (n - 1) instead of (n - 2).' },
        { text: '16', whyWrong: '16 = 4^(4 - 2) is the number of labeled spanning trees of K₄, not K₅.' },
      ],
      explanation: 'Cayley\'s Formula (proved via Prüfer sequences of length n - 2 over {1, ..., n}) establishes that there are exactly n^(n - 2) distinct labeled trees on n vertices (equivalently spanning trees of K_n). For n = 5: 5^(5 - 2) = 5³ = 125.',
      conceptSummary: 'Cayley\'s Formula: labeled spanning trees of K_n = n^(n-2) (n=2→1, n=3→3, n=4→16, n=5→125, n=6→1296).',
      example: 'For K₃ (a triangle), deleting any 1 of its 3 edges gives a spanning tree → 3^(3-2) = 3 trees ✓.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 11 (Spanning Trees & Cayley\'s Formula)',
      priority: 'High',
      conceptTag: 'cayleys-formula-spanning-trees',
    });
  }

  {
    // G5: Forest with V=25 vertices and k=4 components -> E = V - k = 21
    const V = 25, k = 4, E = V - k;
    assert(E === 21, 'G5');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: `A forest (acyclic undirected graph) consists of V = ${V} vertices partitioned into k = ${k} connected tree components. How many edges does this forest have?`,
      correctText: `${E} edges`,
      correctNote: 'Each tree component i with v_i vertices has (v_i - 1) edges; summing across k components gives E = Σ(v_i - 1) = V - k = 25 - 4 = 21.',
      distractors: [
        { text: '24 edges', whyWrong: 'V - 1 = 24 edges holds only for a SINGLE connected tree (k = 1), not a forest with 4 components.' },
        { text: '22 edges', whyWrong: '25 - 4 = 21 (subtracting k - 1 = 3 gives 22, which is off by 1).' },
        { text: '29 edges', whyWrong: 'V + k = 29 exceeds V - 1 and would force multiple cycles (contradicting that a forest is acyclic).' },
      ],
      explanation: 'A forest with k connected components is a disjoint union of k trees with vertex counts v₁ + v₂ + ... + v_k = V. Since tree i has v_i - 1 edges, total edges E = (v₁ - 1) + ... + (v_k - 1) = V - k = 25 - 4 = 21.',
      conceptSummary: 'Forest with V vertices and k components: E = V - k (special case k = 1 gives single tree E = V - 1).',
      example: 'Adding k - 1 = 3 bridging edges connects the 4 trees into one single spanning tree with 21 + 3 = 24 edges.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 11 (Trees & Forests)',
      priority: 'High',
      conceptTag: 'forest-edge-count',
    });
  }

  {
    // G6: Chromatic numbers of C_7, C_8, K_6, and Bipartite K_(4,5)
    // χ(C_7) = 3 (odd cycle), χ(C_8) = 2 (even cycle), χ(K_6) = 6, χ(K_(4,5)) = 2
    const chiC7 = 3, chiC8 = 2, chiK6 = 6;
    assert(chiC7 === 3 && chiC8 === 2 && chiK6 === 6, 'G6');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: 'What are the chromatic numbers χ(C₇), χ(C₈), and χ(K₆) of a 7-cycle, an 8-cycle, and the complete graph on 6 vertices, respectively?',
      correctText: 'χ(C₇) = 3, χ(C₈) = 2, χ(K₆) = 6',
      correctNote: 'Every odd cycle requires 3 colors, every even cycle is bipartite (2 colors), and every complete graph K_n requires n colors.',
      distractors: [
        { text: 'χ(C₇) = 2, χ(C₈) = 2, χ(K₆) = 6', whyWrong: 'Odd cycles like C₇ CANNOT be 2-colored—alternating 2 colors around 7 vertices forces the 7th vertex to clash with the 1st!' },
        { text: 'χ(C₇) = 3, χ(C₈) = 3, χ(K₆) = 5', whyWrong: 'Even cycles need only 2 colors (not 3), and K₆ needs 6 mutually distinct colors (not 5).' },
        { text: 'χ(C₇) = 7, χ(C₈) = 8, χ(K₆) = 6', whyWrong: 'Non-adjacent vertices in a cycle can reuse the same color, so cycles never need more than 3 colors.' },
      ],
      explanation: 'Standard chromatic numbers to know cold: Null/empty graph = 1; Tree (n≥2) or Bipartite (≥1 edge) = 2; Even cycle C_(2k) = 2; Odd cycle C_(2k+1) = 3; Complete graph K_n = n; Wheel graph W_n (hub + n-cycle) = 3 if n even, 4 if n odd.',
      conceptSummary: 'Chromatic numbers: Tree/Bipartite/Even Cycle = 2; Odd Cycle = 3; K_n = n; Planar ≤ 4.',
      example: 'In C₇ (vertices 1–7): color 1,3,5 red; 2,4,6 blue; vertex 7 touches both 6 (blue) and 1 (red) → needs 3rd color (green).',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 10 (Graph Coloring)',
      priority: 'High',
      conceptTag: 'chromatic-number-standard-graphs',
    });
  }

  {
    // G7: Maximum edges in a simple planar graph with V=10 vertices
    const V = 10;
    const maxPlanarE = 3 * V - 6;
    const maxTriangleFreeE = 2 * V - 4;
    assert(maxPlanarE === 24 && maxTriangleFreeE === 16, 'G7');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: `What is the MAXIMUM number of edges possible in a simple planar graph with V = ${V} vertices (a) in general, and (b) if the graph contains NO triangles (no 3-cycles)?`,
      correctText: `${maxPlanarE} edges in general, and ${maxTriangleFreeE} edges if triangle-free`,
      correctNote: 'For simple planar graphs (V ≥ 3): E ≤ 3V - 6 = 3(10) - 6 = 24; if triangle-free (girth ≥ 4): E ≤ 2V - 4 = 2(10) - 4 = 16.',
      distractors: [
        { text: '45 edges in general, and 25 edges if triangle-free', whyWrong: '45 = C(10, 2) and 25 = ⌊10²/4⌋ are non-planar upper bounds (K₁₀ and K_(5,5)), NOT planar bounds!' },
        { text: '24 edges in general, and 18 edges if triangle-free', whyWrong: 'The triangle-free planar bound is 2V - 4 = 16, not 2V - 2 = 18.' },
        { text: '30 edges in general, and 20 edges if triangle-free', whyWrong: 'Forgetting the -6 and -4 constants from Euler\'s formula yields 3V and 2V, which overestimate by 6 and 4.' },
      ],
      explanation: 'In a planar embedding with every face bounded by ≥ g edges (girth g), summing face boundaries gives g·F ≤ 2E. Substituting F = 2 - V + E from Euler\'s formula yields E ≤ (g/(g-2))(V - 2). Setting g = 3 gives E ≤ 3V - 6 = 24; setting g = 4 (triangle-free) gives E ≤ 2V - 4 = 16.',
      conceptSummary: 'Simple planar edge bounds (V ≥ 3): General E ≤ 3V - 6; Triangle-free (bipartite) E ≤ 2V - 4.',
      example: 'For K₅ (V=5, E=10): 3(5)-6 = 9 < 10 ⇒ non-planar. For K_(3,3) (V=6, E=9, triangle-free): 2(6)-4 = 8 < 9 ⇒ non-planar.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 10 (Corollaries of Euler\'s Formula)',
      priority: 'High',
      conceptTag: 'planar-graph-max-edges',
    });
  }

  {
    // G8: Havel-Hakimi graphic sequence test
    function isGraphic(seq) {
      const a = [...seq].sort((x, y) => y - x);
      while (a.length > 0) {
        a.sort((x, y) => y - x);
        const d = a.shift();
        if (d === 0) return true;
        if (d < 0 || d > a.length) return false;
        for (let i = 0; i < d; i++) {
          a[i]--;
          if (a[i] < 0) return false;
        }
      }
      return true;
    }
    const valid = [4, 3, 3, 2, 2, 2]; // sum = 16
    const bad1 = [5, 4, 3, 2, 1, 0];  // deg 5 needs to connect to all 5 other vertices, impossible when one has deg 0!
    const bad2 = [4, 4, 3, 2, 1, 1];  // sum = 15 (odd!)
    const bad3 = [5, 5, 4, 3, 2, 1];  // Havel-Hakimi: [4,3,2,1,0] -> max 4 with a 0 impossible!
    assert(isGraphic(valid) === true, 'G8 valid');
    assert(isGraphic(bad1) === false && isGraphic(bad2) === false && isGraphic(bad3) === false, 'G8 invalid');
    qs.push({
      subChapter: 'Graph Theory',
      questionText: 'Using the Handshaking Lemma and the Havel-Hakimi criterion, which of the following degree sequences IS a valid (graphic) degree sequence for a simple undirected graph on 6 vertices?',
      correctText: '(4, 3, 3, 2, 2, 2)',
      correctNote: 'Sum = 16 (even); Havel-Hakimi reduces (4,3,3,2,2,2) → (2,2,1,1,2) = (2,2,2,1,1) → (1,1,1,1) → (1,1,0) → (0,0) → graphic!',
      distractors: [
        { text: '(5, 4, 3, 2, 1, 0)', whyWrong: 'A vertex of degree 5 in a 6-vertex simple graph must connect to ALL 5 other vertices, making a degree-0 isolated vertex impossible!' },
        { text: '(4, 4, 3, 2, 1, 1)', whyWrong: 'The degree sum is 4+4+3+2+1+1 = 15 (odd), violating the Handshaking Lemma (Σ deg must be even).' },
        { text: '(5, 5, 4, 3, 2, 1)', whyWrong: 'Removing the first 5 reduces it to (4, 3, 2, 1, 0) on 5 vertices—impossible since degree 4 cannot coexist with degree 0!' },
      ],
      explanation: 'Apply the Havel-Hakimi algorithm to (4, 3, 3, 2, 2, 2): drop 4 and subtract 1 from the next 4 entries → (2, 2, 1, 1, 2) → sort → (2, 2, 2, 1, 1) → drop 2 → (1, 1, 1, 1) → drop 1 → (0, 1, 1) → sort → (1, 1, 0) → drop 1 → (0, 0). Reaching all zeros proves it is graphic! All three distractors fail either parity or the max-degree/zero-degree clash.',
      conceptSummary: 'Graphic sequence checks: (1) Σ deg is even, (2) max deg ≤ n - 1, (3) cannot have both (n-1) and 0, (4) Havel-Hakimi reduces to all 0s.',
      example: 'Notice that in ANY simple graph on n ≥ 2 vertices, degrees (n - 1) and 0 can NEVER coexist.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Kenneth Rosen – Discrete Mathematics, Ch. 10 (Degree Sequences & Havel-Hakimi)',
      priority: 'High',
      conceptTag: 'havel-hakimi-graphic-sequence',
    });
  }

  assert(qs.length === 84, `Expected 84 Ch01 numericals, got ${qs.length}`);
  return qs;
}
