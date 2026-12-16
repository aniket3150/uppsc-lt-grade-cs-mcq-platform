// Builder for Chapter 01: Digital Logic Circuits & Discrete Mathematical Structures
// Strictly grounded in all 381 original PDF MCQs (public/data/chapters/ch-01.json)
// and standard CS textbooks (M. Morris Mano, Kenneth H. Rosen, Floyd).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH01_REFERENCES = [
  'M. Morris Mano & Michael D. Ciletti, Digital Design: With an Introduction to the Verilog HDL, 5th/6th Ed., Pearson.',
  'Kenneth H. Rosen, Discrete Mathematics and Its Applications, 7th/8th Ed., McGraw-Hill.',
  'Thomas L. Floyd, Digital Fundamentals, 11th Ed., Pearson.',
  'NCERT Class XI Computer Science — Chapter 2: Encoding Schemes and Number System.',
  'J. P. Tremblay & R. Manohar, Discrete Mathematical Structures with Applications to Computer Science, McGraw-Hill.',
];

const topics = [
  // =========================================================================
  // SUBCHAPTER 01-01: NUMBER SYSTEMS (104 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-01',
    title: 'Positional Number Systems, Radix Conversions & Arbitrary-Base Arithmetic',
    summaryIntro:
      'Every digital computer represents numbers, instructions, and symbols using positional number systems. Mastering radix-r conversions (Binary, Octal, Decimal, Hexadecimal, and arbitrary bases), fractional conversions, unknown-base equations, and binary arithmetic is the highest-weightage skill in Chapter 01.',
    definitions: [
      {
        term: 'Positional Number System (Radix / Base b)',
        englishDefinition:
          'A weighted numeral system in which the value of each digit depends on both its face value and its position, multiplied by a power of the base (radix) b, using b independent symbols {0, 1, ..., b - 1}.',
        hinglishExplanation:
          'Positional system mein har digit ki value uski position ke hisaab se badalti hai — jaise decimal (base 10) mein 523 ka matlab 5×10² + 2×10¹ + 3×10⁰ hota hai. Base b mein hamesha 0 se lekar (b - 1) tak total b unique symbols hote hain.',
      },
      {
        term: 'Non-Positional Number System',
        englishDefinition:
          'A numeral system where each symbol carries an essentially fixed value independent of strict positional weights (for example, Roman numerals I, V, X, L, C, D, M).',
        hinglishExplanation:
          'Non-positional system jaise Roman numerals mein har symbol ki fixed value hoti hai (X = 10, V = 5), isliye arithmetic calculations karna mushkil hota hai aur computers isey use nahi karte.',
      },
      {
        term: 'Radix Point',
        englishDefinition:
          'The symbol (.) separating the integer part (non-negative powers b⁰, b¹, b², ...) from the fractional part (negative powers b⁻¹, b⁻², ...) of a number in base b.',
        hinglishExplanation:
          'Radix point ke left side mein integer part hota hai (positive powers of base) aur right side mein fractional part (negative powers). Decimal mein isey decimal point aur binary mein binary point kehte hain.',
      },
    ],
    detailedContent: `### 1. Standard & Arbitrary Number Systems
A number in base (radix) \`b\` with \`n\` integer digits and \`m\` fractional digits is written as:
\`(d_{n-1} ... d_1 d_0 . d_{-1} ... d_{-m})_b = Σ d_i × b^i\`

Digital systems primarily use four bases:
- **Binary (Base 2)**: Symbols \`{0, 1}\`. Native language of digital hardware because transistors have two stable states (ON/OFF).
- **Octal (Base 8)**: Symbols \`{0, 1, 2, 3, 4, 5, 6, 7}\`. Since \`8 = 2^3\`, each octal digit maps cleanly to **3 binary bits**.
- **Decimal (Base 10)**: Symbols \`{0..9}\`. Human-friendly arithmetic base.
- **Hexadecimal (Base 16)**: Symbols \`{0..9, A=10, B=11, C=12, D=13, E=14, F=15}\`. Since \`16 = 2^4\`, each hex digit maps cleanly to **4 binary bits** (1 nibble).

Exam questions also test **arbitrary bases** such as Base 3 (ternary: \`0, 1, X\`), Base 4 (\`4 = 2^2\`, 2 bits per digit), Base 7, Base 11, or Base 12 (duodecimal, where \`A = 10, B = 11\`).

### 2. Complete Conversion Playbook
1. **Any Base \`b\` → Decimal (Base 10)**: Multiply each digit by \`b^i\` and sum. Integer positions start at \`b^0\` from right; fractional positions start at \`b^{-1}\` from left.
2. **Decimal → Any Base \`b\`**:
   - *Integer part*: Repeatedly divide by \`b\` and record remainders; read remainders **bottom-to-top** (last remainder is MSB).
   - *Fractional part*: Repeatedly multiply by \`b\` and record the integer carry; read carries **top-to-bottom**. Stop when fraction becomes 0 or required precision is reached.
3. **Fast Grouping Shortcuts (Powers of 2)**:
   - **Binary ↔ Octal**: Group bits in **3s** outward from the binary point (pad 0s on left for integer, on right for fraction).
   - **Binary ↔ Hexadecimal**: Group bits in **4s** outward from the binary point.
   - **Octal ↔ Hexadecimal**: Always go via **Binary** (Octal → 3-bit Binary → 4-bit Hex), never waste time converting through Decimal!
   - **Binary ↔ Base 4**: Group bits in **2s**.

### 3. Finding an Unknown Base (Radix) from Equations
Exams frequently give an equation like \`(142)_b + (112)_{b-2} = (75)_8\` or a quadratic equation whose roots are given in base \`r\`, e.g., \`x² - 10x + 26 = 0\` having roots \`x = 4\` and \`x = 7\`.
- **Method**: Expand every numeral into base 10 using positional weights (\`(10)_r = 1·r + 0 = r\`, \`(26)_r = 2r + 6\`), apply Vieta's formulas (sum of roots \`= -b/a\`, product \`= c/a\`) or solve the linear/quadratic equation in \`r\`, and verify that every digit in the equation is strictly less than \`r\`.

### 4. Binary & Multi-Base Arithmetic
- **Binary Addition**: \`0+0=0\`, \`0+1=1\`, \`1+0=1\`, \`1+1=10\` (sum 0, carry 1), \`1+1+1=11\` (sum 1, carry 1).
- **Octal / Base-4 Addition**: Whenever column sum \`S ≥ b\`, write \`S mod b\` and propagate carry \`floor(S / b)\` to the next column. For example, \`(12)_8 + (17)_8\`: units \`2 + 7 = 9 = 8 + 1\` (write 1, carry 1); tens \`1 + 1 + 1 = 3\` → \`(31)_8\`.
- **Subtraction Terminology**: In \`A - B\`, \`A\` is the **Minuend** (jisme se ghataya jaata hai) and \`B\` is the **Subtrahend** (jo ghataya jaata hai).
- **Binary Multiplication & Division**: Standard shift-and-add (multiply multiplicand by each multiplier bit starting from LSB) and restoring long division (yields quotient and remainder).
- **Bit Count Formula**: Representing unsigned decimal integers \`0\` to \`2^n - 1\` requires \`n\` bits. Representing an arbitrary positive integer \`N\` requires \`floor(log_2 N) + 1\` bits. Trap: \`4096 = 2^{12}\` requires \`12 + 1 = 13\` bits (not 12!), because 12 bits only reach \`4095\`.`,
    keyPoints: [
      'A positional system of radix b has b unique symbols ranging from 0 to (b - 1). Roman numerals are non-positional.',
      'Number of bits required to represent an unsigned integer N is floor(log2(N)) + 1. Thus 4096 = 2^12 needs 13 bits.',
      'Convert Octal <-> Hexadecimal via Binary (3-bit and 4-bit grouping) instead of Decimal to save time and avoid arithmetic errors.',
      'In subtraction A - B, A is the minuend and B is the subtrahend.',
      'To find an unknown base r from a quadratic equation with given roots, convert coefficients to base 10 and apply sum/product of roots.',
    ],
    formulas: [
      {
        name: 'Positional Expansion Formula',
        formula: '(d_{n-1}...d_0 . d_{-1}...d_{-m})_b = Σ_{i=-m}^{n-1} d_i · b^i',
        variables: 'b = radix/base, d_i ∈ {0, ..., b-1}',
        derivationOrNote: 'Universal formula converting any base b number into decimal (base 10).',
        example: '(127.54)_8 = 1×64 + 2×8 + 7×1 + 5/8 + 4/64 = 87.6875_10',
      },
      {
        name: 'Minimum Bits for Unsigned Integer N',
        formula: 'bits(N) = ⌊log₂(N)⌋ + 1  (for N ≥ 1)',
        variables: 'N = positive integer',
        derivationOrNote: 'n bits can represent 2^n distinct values: 0 through 2^n - 1.',
        example: 'For N = 4096 = 2^12, bits = 12 + 1 = 13 bits.',
      },
      {
        name: 'Time Unit Prefixes (Digital Electronics)',
        formula: '1 ms = 10⁻³ s | 1 μs = 10⁻⁶ s | 1 ns = 10⁻⁹ s | 1 ps = 10⁻¹² s | 1 fs = 10⁻¹⁵ s',
        variables: 's = seconds',
        derivationOrNote: 'Frequently asked in propagation delay & clock period questions.',
        example: '1 picosecond (ps) = 10⁻¹² seconds.',
      },
    ],
    tables: [
      {
        title: 'Binary, Octal, Decimal & Hexadecimal Mapping Table (0–15)',
        headers: ['Decimal', '4-Bit Binary', 'Octal', 'Hexadecimal'],
        rows: [
          ['0', '0000', '0', '0'],
          ['1', '0001', '1', '1'],
          ['2', '0010', '2', '2'],
          ['3', '0011', '3', '3'],
          ['4', '0100', '4', '4'],
          ['5', '0101', '5', '5'],
          ['6', '0110', '6', '6'],
          ['7', '0111', '7', '7'],
          ['8', '1000', '10', '8'],
          ['9', '1001', '11', '9'],
          ['10', '1010', '12', 'A'],
          ['11', '1011', '13', 'B'],
          ['12', '1100', '14', 'C'],
          ['13', '1101', '15', 'D'],
          ['14', '1110', '16', 'E'],
          ['15', '1111', '17', 'F'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Direct Grouping Shortcut: Octal ↔ Binary ↔ Hexadecimal',
        caption: 'Converting (651.124)_8 to Hexadecimal via Binary grouping',
        ascii: `Octal:     6     5     1   .   1     2     4
3-bit:   110   101   001   .  001   010   100
Regroup: 0001  1010  1001  .  0010  1010  0000
Hex:       1     A     9   .    2     A        => (1A9.2A)_16`,
      },
    ],
    workedExamples: [
      {
        title: 'Finding Unknown Radix from Quadratic Roots (PDF Pattern)',
        problem:
          'What is the radix r of the number system if the quadratic equation x² - 10x + 26 = 0 has roots x = 4 and x = 7?',
        steps: [
          'Convert the base-r coefficients to base 10: (1)_r = 1, (10)_r = 1·r + 0 = r, (26)_r = 2r + 6.',
          'The roots 4 and 7 are single digits, so (4)_r = 4 and (7)_r = 7 (meaning r > 7).',
          'By Vieta’s formula, sum of roots = -(-r)/1 = r => 4 + 7 = 11.',
          'Verify using product of roots: 4 × 7 = 28. Check (26)_11 = 2(11) + 6 = 28. Exact match!',
        ],
        finalAnswer: 'r = 11',
      },
      {
        title: 'Decimal with Fraction to Binary Conversion',
        problem: 'Convert (25.625)_10 to Binary.',
        steps: [
          'Integer part (25): 25÷2 = 12 R1, 12÷2 = 6 R0, 6÷2 = 3 R0, 3÷2 = 1 R1, 1÷2 = 0 R1. Reading bottom-to-top: 11001.',
          'Fractional part (0.625): 0.625×2 = 1.25 (carry 1); 0.25×2 = 0.50 (carry 0); 0.50×2 = 1.00 (carry 1). Reading top-to-bottom: .101.',
          'Combine integer and fractional parts: (11001.101)_2.',
        ],
        finalAnswer: '(11001.101)_2',
      },
      {
        title: 'Finding Unknown Base b in Multi-Base Equation',
        problem: 'Solve for base b: (142)_b + (112)_{b-2} = (75)_8.',
        steps: [
          'Convert RHS to decimal: (75)_8 = 7×8 + 5 = 61.',
          'Expand LHS in decimal: (b² + 4b + 2) + ((b-2)² + (b-2) + 2) = 61.',
          'Simplify: (b² + 4b + 2) + (b² - 4b + 4 + b - 2 + 2) = 2b² + b + 6 = 61.',
          'Rearrange: 2b² + b - 55 = 0 => (2b + 11)(b - 5) = 0 => b = 5 (positive integer). Check digits: max digit in (142)_5 is 4 < 5, and in (112)_3 is 2 < 3. Valid!',
        ],
        finalAnswer: 'b = 5',
      },
    ],
    exceptionsAndSpecialCases: [
      'A decimal fraction with denominator not a power of 2 (like 0.36 or 0.1) produces a repeating non-terminating binary fraction — causing rounding errors in floating-point arithmetic.',
      'For fractional binary-to-octal/hex grouping, always pad trailing zeros on the RIGHT (e.g., .101 in hex is .1010 = .A, not .0101 = .5!).',
      'Always verify digit validity in unknown-base problems: every digit d must satisfy 0 ≤ d ≤ b - 1.',
    ],
    commonMisconceptions: [
      'Thinking 4096 takes 12 bits: 12 bits only cover 0 to 4095 (2^12 - 1), so 4096 requires 13 bits.',
      'Reading fractional conversion carries bottom-to-top like integer remainders — integer remainders are read bottom-to-top, whereas fractional carries are read top-to-bottom.',
      'Padding zeros on the wrong side of the radix point during Binary → Octal/Hex grouping.',
    ],
    examTips: [
      'For "how many 1s in binary representation of 16³×9 + 16²×7 + 16×5 + 3", directly read it as hexadecimal (9753)_16 and count 1s per hex digit: 9(1001:2) + 7(0111:3) + 5(0101:2) + 3(0011:2) = 9 ones!',
      'Memorize powers of 2 up to 2^16 (65,536) and hex values A=10..F=15 to solve conversions in under 20 seconds.',
      'Check the last digit (mod base) first to eliminate wrong MCQ options instantly.',
    ],
    realWorldApplications: [
      'Hexadecimal is universally used for memory addresses (0x7FFF), MAC addresses, IPv6 addresses, and RGB color codes (#FF5733).',
      'Octal is used in Unix/Linux file permissions (chmod 755 = rwxr-xr-x, 3 bits per group).',
    ],
    connectionsToOtherTopics: [
      'Forms the mathematical base for Signed Complements, IEEE 754 Floating-Point, Memory Addressing (Ch 02), and IP Subnetting (Ch 09).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0004', 'ch01-q0008', 'ch01-q0010', 'ch01-q0011', 'ch01-q0014', 'ch01-q0015',
      'ch01-q0016', 'ch01-q0017', 'ch01-q0018', 'ch01-q0019', 'ch01-q0033', 'ch01-q0035',
      'ch01-q0040', 'ch01-q0044', 'ch01-q0045', 'ch01-q0049', 'ch01-q0051', 'ch01-q0056',
      'ch01-q0063', 'ch01-q0068', 'ch01-q0069', 'ch01-q0072', 'ch01-q0073', 'ch01-q0074',
      'ch01-q0075', 'ch01-q0076', 'ch01-q0077', 'ch01-q0083', 'ch01-q0086', 'ch01-q0097',
    ],
  },
  {
    subChapterId: '01-01',
    title: 'Signed Number Representations, Complements & IEEE 754 Floating-Point',
    summaryIntro:
      'Computers have no minus sign (-) wire — they encode negative numbers using Sign-Magnitude, 1’s Complement, or 2’s Complement, and real numbers using IEEE 754 Floating-Point format. Understanding general r’s/(r-1)’s complements, asymmetric 2’s complement ranges, and IEEE 754 decoding is mandatory for CS exams.',
    definitions: [
      {
        term: "(r - 1)'s Complement (Diminished Radix Complement)",
        englishDefinition:
          'For an n-digit number N in base r, its (r - 1)’s complement is (r^n - 1) - N, obtained by subtracting every digit from (r - 1).',
        hinglishExplanation:
          'Base r mein (r-1)’s complement nikalne ke liye har digit ko (r-1) se subtract kar do. Jaise binary (r=2) mein 1’s complement (0↔1 flip), base 7 mein 6’s complement, decimal mein 9’s complement, aur hex mein 15’s complement (F se subtract).',
      },
      {
        term: "r's Complement (Radix Complement)",
        englishDefinition:
          'For an n-digit non-zero number N in base r, its r’s complement is r^n - N, equivalently (r - 1)’s complement + 1.',
        hinglishExplanation:
          '(r-1)’s complement mein 1 add kar dene par r’s complement milta hai — jaise binary mein 2’s complement aur decimal mein 10’s complement. Computers mein subtraction aur signed integers ke liye 2’s complement hi standard hai.',
      },
      {
        term: 'IEEE 754 Single-Precision Floating-Point (32-bit)',
        englishDefinition:
          'An international standard representing real numbers in 32 bits: 1 Sign bit (S), 8 Biased Exponent bits (E, bias = 127), and 23 Mantissa/Fraction bits (M) with an implicit leading 1 for normalized numbers.',
        hinglishExplanation:
          'Real/fractional numbers (bohot bade ya bohot chhote) ko store karne ka standard IEEE 754 hai. 32-bit single precision mein 1 bit sign, 8 bits biased exponent (actual exponent + 127), aur 23 bits mantissa hote hain (normalized value = (-1)^S × 1.M × 2^(E-127)).',
      },
      {
        term: 'Guard Bits',
        englishDefinition:
          'Extra low-order bits retained temporarily during floating-point arithmetic intermediate steps to preserve precision and avoid unnecessary loss of least significant bits (LSB) before rounding.',
        hinglishExplanation:
          'Floating-point calculation ke beech mein rounding se pehle extra bits rakhe jaate hain jinhe guard bits kehte hain, taaki LSB (least significant bit) ka unnecessary precision loss na ho.',
      },
    ],
    detailedContent: `### 1. Diminished Radix (r-1)'s & Radix (r's) Complements in Any Base
Complements allow hardware to perform **subtraction using only an adder circuit** (\`A - B = A + (-B)\`).
- **Base 2**: \`1's complement\` (flip every bit); \`2's complement\` (\`1's complement + 1\`, or shortcut: copy bits from right up to and including the first \`1\`, then flip all remaining bits to the left!).
- **Base 7**: \`6's complement\` of \`(1543)_7\` = \`6666 - 1543 = (5123)_7\`.
- **Base 10**: \`9's complement\` (subtract each digit from 9); \`10's complement\` (\`9's comp + 1\`, e.g., 10's complement of \`20100\` is \`79899 + 1 = 79900\`).
- **Base 16**: \`15's complement\` of \`(C00D0)_16\` = \`FFFFF - C00D0 = (3FF2F)_16\`; \`16's complement\` = \`15's comp + 1\`.

### 2. Comparing Signed Binary Representations (n bits)
In all three systems, MSB = \`0\` means positive (\`+\`) and MSB = \`1\` means negative (\`-\`).
- **Sign-Magnitude**: Simple human concept, but has **two representations of zero** (\`+0 = 0000\`, \`-0 = 1000\`) and complex addition/subtraction hardware. Range: \`-(2^{n-1} - 1)\` to \`+(2^{n-1} - 1)\`.
- **1's Complement**: Negative number is bitwise inverse of positive. Still suffers from **two zeros** (\`0000\` and \`1111\`) and requires **end-around carry** during addition. Range: \`-(2^{n-1} - 1)\` to \`+(2^{n-1} - 1)\`.
- **2's Complement (Universal Industry Standard)**:
  - **Unique representation of zero** (\`0000...0\`).
  - **Asymmetric range**: \`-2^{n-1}\` to \`+(2^{n-1} - 1)\`. For 8-bit: \`-128\` to \`+127\`. For 4-bit: \`-8\` to \`+7\`.
  - **No end-around carry**: Discard carry out of MSB; check **overflow** via \`C_{in}(MSB) ⊕ C_{out}(MSB) = 1\` (or adding two same-sign numbers yielding opposite sign).
  - **Self-Complementing Special Number**: The most negative number \`1000...0\` (\`-2^{n-1}\`) equals its **own 2's complement**! For 4-bit, \`1000\` (\`-8\`) has 2's complement \`0111 + 1 = 1000\`.
  - **Sign Extension**: To widen a 2's complement number from 8-bit to 16-bit, replicate the MSB (sign bit) to all new upper bits. E.g., \`-28\` in 8-bit is \`1110 0100\`, so in 16-bit it is \`1111 1111 1110 0100\`.

### 3. Fixed-Point vs Floating-Point (IEEE 754)
- **Fixed-Point (m + f bits)**: Binary point is fixed after \`m\` integer bits and \`f\` fraction bits. E.g., in \`(4+4)\`-bit 2's complement fixed point, represent \`+3.72\` then take 2's complement for \`-3.72\`.
- **IEEE 754 Single Precision (32-bit)** vs **Double Precision (64-bit)**:
  - Single (32-bit, two 16-bit words): \`1\` sign + \`8\` exponent (bias \`127\`) + \`23\` mantissa → **~6 to 7 decimal digits** of accuracy (\`23 + 1 = 24\` bits of significand, \`24 × log_{10}(2) ≈ 7.22\`, ~6–7 significant digits).
  - Double (64-bit): \`1\` sign + \`11\` exponent (bias \`1023\`) + \`52\` mantissa → ~15–17 decimal digits.
  - **Special IEEE 754 Cases**:
    - \`E = 0, M = 0\`: Zero (\`±0\`).
    - \`E = 0, M ≠ 0\`: Subnormal (Denormalized) number \`(-1)^S × 0.M × 2^{-126}\`.
    - \`E = 255 (all 1s), M = 0\`: \`±Infinity\`.
    - \`E = 255 (all 1s), M ≠ 0\`: \`NaN\` (Not a Number).`,
    keyPoints: [
      '2’s complement is universally used in computers because it has a single representation for zero and allows subtraction via addition without end-around carry.',
      '8-bit 2’s complement range is -128 to +127; 10000000 represents -128.',
      'In n-bit 2’s complement, the bit pattern 1000...0 (-2^(n-1)) is equal to its own 2’s complement.',
      'IEEE 754 32-bit single precision uses 1 sign bit, 8 exponent bits (bias 127), and 23 mantissa bits, giving approximately 6–7 decimal digits of precision.',
      'Guard bits prevent unnecessary precision loss of least significant bits (LSB) during intermediate floating-point operations.',
    ],
    formulas: [
      {
        name: '2’s Complement Range (n-bit)',
        formula: '[-2^(n-1),  +(2^(n-1) - 1)]',
        variables: 'n = word size in bits',
        derivationOrNote: 'Asymmetric by 1 because 0 takes one positive-side slot while 1000...0 gives -2^(n-1).',
        example: 'For n = 8: [-128, +127]. For n = 16: [-32768, +32767].',
      },
      {
        name: 'Sign-Magnitude & 1’s Complement Range (n-bit)',
        formula: '[-(2^(n-1) - 1),  +(2^(n-1) - 1)]',
        variables: 'n = word size in bits',
        derivationOrNote: 'Symmetric range because zero has two representations (+0 and -0).',
        example: 'For n = 8: [-127, +127].',
      },
      {
        name: 'IEEE 754 Single Precision Normalized Value',
        formula: 'V = (-1)^S × (1.M)_2 × 2^(E - 127)',
        variables: 'S = 1-bit sign, E = 8-bit unsigned exponent (1 ≤ E ≤ 254), M = 23-bit mantissa',
        derivationOrNote: 'Implicit leading 1 gives 24 bits of effective precision.',
        example: '0 10000000 1100...0 => (+1) × (1.11)_2 × 2^(128-127) = 1.75 × 2 = 3.5.',
      },
    ],
    tables: [
      {
        title: 'Comparison of 8-Bit Signed Integer Representations',
        headers: ['Feature', 'Sign-Magnitude', "1's Complement", "2's Complement"],
        rows: [
          ['Range (8-bit)', '-127 to +127', '-127 to +127', '-128 to +127'],
          ['Zero Representations', 'Two (+0, -0)', 'Two (+0, -0)', 'Unique (00000000)'],
          ['Representation of -5', '10000101', '11111010', '11111011'],
          ['Representation of 10000000', '-0', '-127', '-128'],
          ['Arithmetic Hardware', 'Complex', 'Needs end-around carry', 'Simplest (Standard ALU)'],
        ],
      },
      {
        title: 'IEEE 754 Floating-Point Formats',
        headers: ['Precision', 'Total Bits', 'Sign (S)', 'Exponent (E)', 'Bias', 'Mantissa (M)'],
        rows: [
          ['Single (float)', '32 bits', '1 bit', '8 bits', '127', '23 bits'],
          ['Double (double)', '64 bits', '1 bit', '11 bits', '1023', '52 bits'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'IEEE 754 32-Bit Single-Precision Bit Layout',
        caption: 'Decoded example for hex 0x40600000 = +3.5',
        ascii: `+---+----------------+-----------------------------------------------+
| S |   Exponent E   |                 Mantissa M                    |
| 1 |    8 bits      |                  23 bits                      |
+---+----------------+-----------------------------------------------+
| 0 |   1000 0000    | 110 0000 0000 0000 0000 0000                  |
+---+----------------+-----------------------------------------------+
  +   E = 128 -> 2^1   1.11_2 = 1 + 0.5 + 0.25 = 1.75  => 1.75 × 2 = 3.5`,
      },
    ],
    workedExamples: [
      {
        title: 'IEEE 754 Hex Decoding — Extracting Exponent & Value (PDF Pattern)',
        problem:
          'Find the binary exponent field and decimal value of IEEE 754 single-precision hex C1C00000.',
        steps: [
          'Convert hex C1C00000 to 32-bit binary: 1100 0001 1100 0000 0000 0000 0000 0000.',
          'Split into S (1 bit) | E (8 bits) | M (23 bits): S = 1, E = 10000011, M = 1000...0.',
          'Evaluate exponent: E = (10000011)_2 = 128 + 2 + 1 = 131. Unbiased exponent = 131 - 127 = 4.',
          'Evaluate mantissa: (1.1)_2 = 1.5. Value = (-1)^1 × 1.5 × 2^4 = -1.5 × 16 = -24.0.',
        ],
        finalAnswer: 'Binary exponent = 1000 0011; Value = -24.0',
      },
      {
        title: '8-Bit 2’s Complement Addition of Negative Numbers',
        problem: 'Compute (-14)_10 + (-15)_10 in 8-bit 2’s complement representation.',
        steps: [
          '+14 = 0000 1110 => 2’s complement (-14) = 1111 0010.',
          '+15 = 0000 1111 => 2’s complement (-15) = 1111 0001.',
          'Add: 1111 0010 + 1111 0001 = (1) 1110 0011. Discard carry-out 1.',
          'Verify result 1110 0011: MSB = 1 (negative); 2’s complement magnitude = 0001 1101 = 29 => -29. Correct (-14 + -15 = -29)!',
        ],
        finalAnswer: '11100011 (-29)',
      },
    ],
    exceptionsAndSpecialCases: [
      'In 2’s complement, taking the 2’s complement of -2^(n-1) (e.g., -128 in 8-bit) overflows and returns the exact same bit pattern 10000000 because +128 cannot be represented in 8 bits.',
      'Be careful when exams ask for "2’s complement of +28 in 16-bit" vs "2’s complement representation of -28": taking the 2’s complement of +28 gives the bit pattern of -28 (1111 1111 1110 0100).',
    ],
    commonMisconceptions: [
      'Confusing carry-out with signed overflow: in 2’s complement addition of (-14)+(-15), there IS a carry-out of 1, yet NO overflow because -29 fits in [-128, +127].',
      'Forgetting the implicit leading 1 in normalized IEEE 754 mantissa (writing 0.M instead of 1.M).',
      'Using bias 128 instead of 127 for IEEE 754 single precision.',
    ],
    examTips: [
      'Fast 2’s complement trick: scan from rightmost bit (LSB), copy all 0s and the first 1 unchanged, then invert all remaining bits to the left. Example: 101100 -> copy 100, flip 101 -> 010100!',
      'Memorize quick hex prefixes for IEEE 754: 0x3F800000 = +1.0, 0x40000000 = +2.0, 0xBF800000 = -1.0.',
    ],
    realWorldApplications: [
      'Every modern CPU ALU (x86, ARM, RISC-V) uses 2’s complement for signed integers (int32/int64) and IEEE 754 for float/double in FPU/GPU hardware.',
    ],
    connectionsToOtherTopics: [
      'Directly powers Binary Adder-Subtractor circuits (Topic 01-04) and ALU Arithmetic Shift / Booth Multiplication (Chapter 02).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0020', 'ch01-q0030', 'ch01-q0046', 'ch01-q0047', 'ch01-q0048', 'ch01-q0053',
      'ch01-q0054', 'ch01-q0060', 'ch01-q0062', 'ch01-q0067', 'ch01-q0079', 'ch01-q0080',
      'ch01-q0084', 'ch01-q0085', 'ch01-q0088', 'ch01-q0090', 'ch01-q0099', 'ch01-q0100',
      'ch01-q0102', 'ch01-q0103', 'ch01-q0104',
    ],
  },
  {
    subChapterId: '01-01',
    title: 'Binary Codes, Character Encodings & Error Detection/Correction',
    summaryIntro:
      'Beyond pure binary numbers, digital systems use specialized binary codes for decimal digits (BCD, Excess-3, 2421), glitch-free rotary encoders (Gray code), text characters (ASCII, EBCDIC, ISCII, Unicode), and reliable transmission/memory (Parity, Hamming codes).',
    definitions: [
      {
        term: 'BCD (8421 Binary Coded Decimal)',
        englishDefinition:
          'A weighted binary code that encodes each individual decimal digit (0–9) into its 4-bit binary equivalent; the 6 combinations 1010–1111 are invalid.',
        hinglishExplanation:
          'BCD mein poore decimal number ko ek saath binary mein nahi badalte — balki HAR decimal digit ko alag se 4-bit binary mein likhte hain. Jaise 473 ka BCD = 0100 0111 0011 (12 bits).',
      },
      {
        term: 'Self-Complementing Code',
        englishDefinition:
          'A decimal binary code in which the bitwise 1’s complement of the code for digit d equals the code for its 9’s complement (9 - d). Examples: Excess-3 and 2421 code.',
        hinglishExplanation:
          'Aisa code jisme kisi digit ke code ke saare bits flip (1’s complement) kar dene par uske 9’s complement (9 - d) ka code mil jaaye! Excess-3 aur 2421 self-complementing codes hain (8421 BCD nahi hai).',
      },
      {
        term: 'Gray Code (Reflected / Unit-Distance Code)',
        englishDefinition:
          'An unweighted binary code in which any two consecutive codewords differ in exactly one bit position (Hamming distance = 1), preventing transient multi-bit switching errors.',
        hinglishExplanation:
          'Gray code ek unweighted aur unit-distance code hai jisme do lagataar numbers ke beech sirf EK bit badalta hai. Is wajah se mechanical shaft encoders aur K-map labeling mein glitches nahi aate.',
      },
      {
        term: 'Hamming Distance',
        englishDefinition:
          'The number of bit positions in which two equal-length binary strings differ, computed as the count of 1s in their bitwise XOR (w1 ⊕ w2).',
        hinglishExplanation:
          'Do binary words ke beech kitni positions par bits alag-alag hain, usi ginti ko Hamming Distance kehte hain. Dono words ka XOR karo aur jitne 1 aayein wahi Hamming distance hai.',
      },
    ],
    detailedContent: `### 1. Weighted, Unweighted & Self-Complementing Codes
- **8421 BCD**: Weighted (weights 8, 4, 2, 1), **NOT self-complementing**. Representing a \`d\`-digit decimal number needs \`4d\` bits (e.g., \`(1000)_10\` has 4 digits → \`16 bits\` in BCD, whereas pure binary needs only 10 bits).
- **Excess-3 (XS-3)**: Obtained by adding \`3 (0011)\` to each 8421 BCD digit. Unweighted, **self-complementing** (because \`XS3(d) + XS3(9-d) = (d+3) + (9-d+3) = 15 = 1111_2\`). E.g., \`1000\` (8 in 8421) becomes \`1011\` (11) in Excess-3.
- **2421 Code**: Weighted (weights 2, 4, 2, 1; sum = 9) and **self-complementing**. Rule of thumb: a weighted 4-bit code is self-complementing only if the sum of its weights equals **9** (e.g., 2421, 5211, 3321, 4221).

### 2. Gray Code Conversions (Using XOR Gates)
- **Binary (\`B_{n-1}...B_0\`) → Gray (\`G_{n-1}...G_0\`)**:
  - \`G_{n-1} = B_{n-1}\` (MSB remains unchanged)
  - \`G_i = B_{i+1} ⊕ B_i\` for \`i = n-2\` down to \`0\`.
  - Requires \`(n - 1)\` two-input XOR gates! (e.g., 6-bit binary \`110011\` needs **5 XOR gates**).
- **Gray (\`G_{n-1}...G_0\`) → Binary (\`B_{n-1}...B_0\`)**:
  - \`B_{n-1} = G_{n-1}\` (MSB remains unchanged)
  - \`B_i = B_{i+1} ⊕ G_i\` (XOR previously decoded binary bit with current Gray bit).

### 3. Alphanumeric Character Encoding Standards
- **ASCII (American Standard Code for Information Interchange)**:
  - **ASCII-7**: 7 bits → \`2^7 = 128\` characters. Memorize anchor codes: \`'0' = 48\`, \`'A' = 65 (1000001)\`, \`'a' = 97 (1100001)\`, \`Space = 32\`. Difference between lowercase and uppercase is \`97 - 65 = 32\` (just bit 5 flipped!).
  - **Extended ASCII**: 8 bits → 256 characters. Handles English/Latin scripts only (1–2 languages).
- **EBCDIC (Extended Binary Coded Decimal Interchange Code)**: 8-bit (256 characters) encoding developed by IBM, traditionally used in **IBM Mainframe computers**.
- **ISCII (Indian Script / Standard Code for Information Interchange)**: 8-bit standard developed by Bureau of Indian Standards (BIS) to represent Indian scripts alongside ASCII.
- **Unicode (UTF-8 / UTF-16 / UTF-32)**: Universal global standard supporting virtually all world scripts and emojis.

### 4. Error Detection & Correction (Parity & Hamming Code)
- **Parity Bit**: Appends 1 bit so total 1s are even (Even Parity) or odd (Odd Parity). Detects any **odd** number of single-bit errors, cannot correct errors.
- **Hamming Code (SEC — Single-Error Correcting)**:
  - For \`m\` data bits and \`r\` redundant check/parity bits placed at powers of 2 (\`1, 2, 4, 8, ...\`), the condition is: \`2^r ≥ m + r + 1\`.
  - For \`m = 8\` data bits, \`r = 4\` check bits (\`2^4 = 16 ≥ 8 + 4 + 1 = 13\`).
  - **Syndrome Calculation**: Recompute check bits \`C_stored ⊕ C_read\`. If syndrome \`= 0000\`, no error; otherwise, the binary value of the syndrome directly gives the **exact bit position** of the single-bit error — flip that bit to correct it!`,
    keyPoints: [
      'Excess-3 and 2421 are self-complementing codes; 8421 BCD is weighted but NOT self-complementing.',
      'Converting an n-bit binary number to Gray code requires (n - 1) XOR gates; MSB stays identical.',
      'ASCII anchors: Space = 32, digit "0" = 48, "A" = 65, "a" = 97. EBCDIC is 8-bit and used in IBM Mainframes.',
      'Hamming distance = number of differing bits (count of 1s in A XOR B). For unequal-length strings, pad leading zeros first!',
      'Hamming code syndrome (stored check bits XOR recomputed check bits) directly points to the flipped bit position.',
    ],
    formulas: [
      {
        name: 'Binary to Gray & Gray to Binary',
        formula: 'G_msb = B_msb,  G_i = B_{i+1} ⊕ B_i  |  B_msb = G_msb,  B_i = B_{i+1} ⊕ G_i',
        variables: 'B = binary bits, G = Gray bits',
        derivationOrNote: 'XOR operation implements both directions; n-bit conversion uses (n - 1) XOR gates.',
        example: 'Gray 11100 -> B4=1, B3=1⊕1=0, B2=0⊕1=1, B1=1⊕0=1, B0=1⊕0=1 => Binary 10111.',
      },
      {
        name: 'Hamming Code Parity Bit Requirement',
        formula: '2^r ≥ m + r + 1',
        variables: 'm = data bits, r = check (parity) bits',
        derivationOrNote: 'r parity bits must distinguish (m + r) single-bit error positions plus 1 no-error state.',
        example: 'For m = 4 data bits, r = 3 (7,4 Hamming code). For m = 8 data bits, r = 4.',
      },
      {
        name: 'Error Detection & Correction Capability',
        formula: 'Detect up to s errors: d_min ≥ s + 1  |  Correct up to t errors: d_min ≥ 2t + 1',
        variables: 'd_min = minimum Hamming distance of the code',
        derivationOrNote: 'A code with d_min = 3 can detect 2-bit errors OR correct 1-bit errors.',
        example: 'Single parity has d_min = 2 (detects 1 error, corrects 0).',
      },
    ],
    tables: [
      {
        title: 'Comparison of 4-Bit Binary Codes for Decimal Digits 0–9',
        headers: ['Decimal', '8421 BCD', 'Excess-3', '2421 Code', '4-Bit Gray'],
        rows: [
          ['0', '0000', '0011', '0000', '0000'],
          ['1', '0001', '0100', '0001', '0001'],
          ['2', '0010', '0101', '0010', '0011'],
          ['3', '0011', '0110', '0011', '0010'],
          ['4', '0100', '0111', '0100', '0110'],
          ['5', '0101', '1000', '1011', '0111'],
          ['6', '0110', '1001', '1100', '0101'],
          ['7', '0111', '1010', '1101', '0100'],
          ['8', '1000', '1011', '1110', '1100'],
          ['9', '1001', '1100', '1111', '1101'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Binary ↔ Gray Code Conversion & Hamming Distance (Bitwise Pseudocode)',
        language: 'c',
        code: `unsigned int binToGray(unsigned int b) {
    return b ^ (b >> 1);          // MSB unchanged; G_i = B_{i+1} XOR B_i
}
unsigned int grayToBin(unsigned int g) {
    unsigned int b = g;
    while (g >>= 1) b ^= g;       // B_i = B_{i+1} XOR G_i
    return b;
}
int hammingDistance(unsigned int x, unsigned int y) {
    return __builtin_popcount(x ^ y); // Count of 1s in (x XOR y)
}`,
        output: 'binToGray(0b10111) = 0b11100; grayToBin(0b11100) = 0b10111',
        explanation:
          'Single-line bitwise XOR-shift computes Binary-to-Gray in O(1); counting set bits in (x ^ y) yields exact Hamming distance.',
      },
    ],
    diagrams: [
      {
        title: '4-Bit Binary-to-Gray Code Converter Circuit',
        caption: 'Uses 3 XOR gates; MSB passes straight through',
        ascii: `B3 ────────────────────────► G3 = B3
     │
     └─►[XOR]──────────────► G2 = B3 ⊕ B2
B2 ─────┘  │
           └─►[XOR]────────► G1 = B2 ⊕ B1
B1 ───────────┘  │
                 └─►[XOR]──► G0 = B1 ⊕ B0
B0 ─────────────────┘`,
      },
    ],
    workedExamples: [
      {
        title: 'Gray Code to Binary Conversion (PDF Pattern)',
        problem: 'Convert the 5-bit Gray code 11100 to its binary equivalent.',
        steps: [
          'Copy MSB directly: B4 = G4 = 1.',
          'B3 = B4 ⊕ G3 = 1 ⊕ 1 = 0.',
          'B2 = B3 ⊕ G2 = 0 ⊕ 1 = 1.',
          'B1 = B2 ⊕ G1 = 1 ⊕ 0 = 1.',
          'B0 = B1 ⊕ G0 = 1 ⊕ 0 = 1.',
        ],
        finalAnswer: '10111',
      },
      {
        title: 'Hamming Distance & ASCII-7 Encoding',
        problem: 'Find (a) the Hamming distance between 1101 and 110, and (b) ASCII-7 binary for "EXAM" (given A = 65).',
        steps: [
          '(a) Pad 110 to 4 bits: 0110. XOR 1101 ⊕ 0110 = 1011. Count of 1s = 3. So Hamming distance = 3.',
          '(b) E = 65 + 4 = 69 = 1000101; X = 65 + 23 = 88 = 1011000; A = 65 = 1000001; M = 65 + 12 = 77 = 1001101.',
          'Concatenate the four 7-bit codes: 1000101 1011000 1000001 1001101.',
        ],
        finalAnswer: '(a) 3 | (b) 1000101101100010000011001101',
      },
    ],
    exceptionsAndSpecialCases: [
      'When computing Hamming distance between strings of different lengths (like 1101 and 110), left-pad the shorter binary number with zeros (0110) before XORing.',
      'In BCD, decimal 1000 has 4 digits so it takes 4 × 4 = 16 bits, even though (1000)_10 in pure binary only takes 10 bits.',
    ],
    commonMisconceptions: [
      'Calling Gray code a weighted code — Gray code is UNWEIGHTED (bits do not have fixed positional weights).',
      'Thinking 8421 BCD is self-complementing — flipping 0000 (0) gives 1111 (invalid in BCD!), NOT 1001 (9).',
    ],
    examTips: [
      'Look at adjacent codewords in a sequence like "1010, 1011, 1001, 1000": exactly 1 bit changes at every step => immediately identify it as Gray Code!',
      'Remember full forms: ASCII (American Standard Code for Information Interchange), EBCDIC (Extended Binary Coded Decimal Interchange Code), ISCII (Indian Standard/Script Code for Information Interchange).',
    ],
    realWorldApplications: [
      'ECC RAM in servers uses SECDED (Single-Error-Correcting, Double-Error-Detecting) Extended Hamming Codes to prevent silent data corruption.',
      'Gray code is used in optical rotary encoders and asynchronous FIFO clock-domain crossing pointers in VLSI.',
    ],
    connectionsToOtherTopics: [
      'Gray code ordering is the backbone of Karnaugh Maps (Topic 01-03); BCD leads to BCD Adder design (Topic 01-04).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0001', 'ch01-q0002', 'ch01-q0003', 'ch01-q0005', 'ch01-q0006', 'ch01-q0007',
      'ch01-q0009', 'ch01-q0024', 'ch01-q0026', 'ch01-q0029', 'ch01-q0031', 'ch01-q0032',
      'ch01-q0039', 'ch01-q0050', 'ch01-q0057', 'ch01-q0064', 'ch01-q0065', 'ch01-q0066',
      'ch01-q0071', 'ch01-q0081', 'ch01-q0091', 'ch01-q0092', 'ch01-q0098',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 01-02: BOOLEAN ALGEBRA AND LOGIC GATES (57 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-02',
    title: 'Logic Gates, Universal Gates, Truth Tables & Digital Logic Families',
    summaryIntro:
      'Logic gates are the physical silicon realizations of Boolean operators. Every digital processor is built from basic gates (AND, OR, NOT), universal gates (NAND, NOR), special parity gates (XOR, XNOR), and transistor logic families (ECL, TTL, CMOS).',
    definitions: [
      {
        term: 'Universal Gate (NAND & NOR)',
        englishDefinition:
          'A logic gate from which any Boolean function or any other logic gate (NOT, AND, OR, XOR, XNOR) can be constructed without using any other gate type.',
        hinglishExplanation:
          'NAND aur NOR ko Universal Gates kehte hain kyunki sirf NAND gates (ya sirf NOR gates) ko jodkar duniya ka koi bhi logic gate ya digital circuit banaya ja sakta hai.',
      },
      {
        term: 'Exclusive-OR (XOR) Gate',
        englishDefinition:
          'A logic gate whose output is HIGH (1) if and only if an ODD number of its inputs are HIGH (1). For 2 inputs: Y = A ⊕ B = A’B + AB’.',
        hinglishExplanation:
          'XOR gate ko odd-1s detector bhi kehte hain: agar inputs mein 1s ki ginti odd ho (jaise 2-input mein dono alag hon: 0,1 ya 1,0) tab output 1 aata hai; same inputs (0,0 ya 1,1) par output 0 hota hai.',
      },
      {
        term: 'Exclusive-NOR (XNOR / Equivalence) Gate',
        englishDefinition:
          'The complement of XOR; for 2 inputs, output is HIGH (1) when both inputs are equal (Y = A ⊙ B = AB + A’B’). For n inputs, it outputs 1 when an even number of inputs are 1 (for even n) or acts as complement of n-input XOR.',
        hinglishExplanation:
          '2-input XNOR gate ko equality detector kehte hain kyunki dono inputs same hone par (0,0 ya 1,1) output HIGH (1) deta hai.',
      },
      {
        term: 'Figure of Merit (Speed-Power Product)',
        englishDefinition:
          'A standard IC performance metric defined as the product of propagation delay time (t_pd) and power dissipation (P), measured in picojoules (pJ). Lower is better.',
        hinglishExplanation:
          'Kisi digital IC family ki overall quality naapne ke liye Figure of Merit = Propagation Delay × Power Dissipation nikalte hain — jitna kam ho, IC utni fast aur energy-efficient hoti hai.',
      },
    ],
    detailedContent: `### 1. Basic, Universal & Special Logic Gates
A standard logic gate can have \`n ≥ 1\` inputs, but **always has exactly ONE output signal** (\`2^n\` rows in its truth table; e.g., a 4-input OR gate has \`2^4 = 16\` rows).
- **NOT (Inverter)**: Solitary purpose is to invert input (\`Y = A'\`).
- **AND (\`·\` or \`*\`)**: Output is \`1\` iff ALL inputs are \`1\`.
- **OR (\`+\`)**: Output is \`1\` iff AT LEAST ONE input is \`1\` (e.g., railway crossing alarm closes if a train arrives on any of 4 tracks).
- **NAND**: Equivalent to a **Bubbled OR gate** by De Morgan's Law (\`(AB)' = A' + B'\`). Connecting all inputs of a NAND gate together gives a **NOT gate**.
- **NOR**: Equivalent to a **Bubbled AND gate** (\`(A + B)' = A'B'\`). Preferred for implementing **Product of Sums (POS)** directly in 2-level NOR-NOR form (just as NAND-NAND directly implements SOP).
- **XOR (\`⊕\`)**:
  - Properties: \`A ⊕ 0 = A\`, \`A ⊕ 1 = A'\` (controlled inverter!), \`A ⊕ A = 0\`, \`A ⊕ A' = 1\`.
  - Cancellation: If \`A ⊕ B = C\`, then \`B ⊕ C = A\` and \`A ⊕ C = B\`.
  - Multi-input XOR: Outputs \`1\` iff an **odd number of inputs are 1**! Example: for 4 inputs \`(X,Y,Z,W) = (1,0,1,1)\`, there are three 1s (odd) → output \`= 1\`.
  - **2-Way Staircase Switch**: Both ON = light OFF, both OFF = light OFF, one ON & one OFF = light ON → exact **XOR** behavior!

### 2. Linear Separability & Single-Layer Perceptrons (Exam Favorite!)
A 2-input Boolean function is **linearly separable** if a single straight line can separate the \`1\` outputs from the \`0\` outputs on the 2D input plane \`(x_1, x_2)\`.
- **Linearly Separable** (representable by a single perceptron): **AND, OR, NAND, NOR, NOT**.
- **Linearly INSEPARABLE** (cannot be solved by a single-layer perceptron; requires a multi-layer neural network): **XOR and XNOR**!

### 3. Digital IC Logic Families
- **ECL (Emitter-Coupled Logic)**: **Fastest** logic family (transistors never enter deep saturation → sub-nanosecond delay), but highest power dissipation.
- **CMOS (Complementary MOS)**: Lowest static power consumption, highest packing density & noise immunity — dominates modern CPUs/SoCs. Basic gates in MOS logic family are **NAND and NOR**.
- **TTL (Transistor-Transistor Logic)**: Classic 7400-series standard (good balance of speed and cost).
- **DCTL**: **Direct-Coupled Transistor Logic** (early bipolar family suffering from current hogging).`,
    keyPoints: [
      'A logic gate always produces ONE output signal; an n-input gate has 2^n rows in its truth table.',
      'By De Morgan’s law: NAND ≡ Bubbled OR, and NOR ≡ Bubbled AND. Shorting all inputs of a NAND or NOR gate yields a NOT gate.',
      'Multi-input XOR outputs 1 if and only if an ODD number of inputs are 1. Also A ⊕ A = 0 and A ⊕ B = C => B ⊕ C = A.',
      'XOR and XNOR are linearly inseparable and CANNOT be implemented by a single-layer perceptron (unlike AND, OR, NAND, NOR).',
      'ECL is the fastest logic family; CMOS has the lowest power; Figure of Merit = Propagation Delay × Power Dissipation.',
    ],
    formulas: [
      {
        name: 'Truth Table Size',
        formula: 'Rows = 2^n',
        variables: 'n = number of binary input variables',
        derivationOrNote: 'Each input takes 2 values (0 or 1).',
        example: '4-input OR gate has 2^4 = 16 rows.',
      },
      {
        name: 'Figure of Merit (FOM) of an IC',
        formula: 'FOM = t_pd × P_avg',
        variables: 't_pd = propagation delay (ns), P_avg = average power dissipation (mW)',
        derivationOrNote: 'Measured in picojoules (pJ); lower FOM indicates a superior logic family.',
        example: 'If t_pd = 10 ns and P = 2 mW, FOM = 20 pJ.',
      },
    ],
    tables: [
      {
        title: 'Complete 2-Input Logic Gate Truth Table & Properties',
        headers: ['A', 'B', 'AND (AB)', 'OR (A+B)', 'NAND', 'NOR', 'XOR (A⊕B)', 'XNOR (A⊙B)'],
        rows: [
          ['0', '0', '0', '0', '1', '1', '0', '1'],
          ['0', '1', '0', '1', '1', '0', '1', '0'],
          ['1', '0', '0', '1', '1', '0', '1', '0'],
          ['1', '1', '1', '1', '0', '0', '0', '1'],
        ],
      },
      {
        title: 'Minimum Universal Gates Needed to Build Other Gates',
        headers: ['Target Gate', 'Using NAND Only', 'Using NOR Only'],
        rows: [
          ['NOT', '1', '1'],
          ['AND', '2', '3'],
          ['OR', '3', '2'],
          ['XOR', '4', '5'],
          ['XNOR', '5', '4'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'De Morgan Gate Equivalences (Bubbled Gates)',
        caption: 'NAND is equivalent to Bubbled OR; NOR is equivalent to Bubbled AND',
        ascii: `NAND Gate:   A ──┐               A ──o─┐
                 |D o── (AB)'  ≡       )OR── A' + B'
             B ──┘               B ──o─┘

NOR Gate:    A ──┐               A ──o─┐
                 )ORo── (A+B)' ≡       |D─── A' · B'
             B ──┘               B ──o─┘`,
      },
    ],
    workedExamples: [
      {
        title: '4-Input XOR Output & Algebraic Cancellation (PDF Pattern)',
        problem:
          '(a) Evaluate 4-input XOR for X=1, Y=0, Z=1, W=1. (b) If A ⊕ B = C, prove B ⊕ C = A.',
        steps: [
          '(a) Count number of 1s in (1, 0, 1, 1): there are three 1s (odd). Since XOR outputs 1 for odd parity, output = 1.',
          '(b) Substitute C = A ⊕ B into B ⊕ C: B ⊕ (A ⊕ B) = A ⊕ (B ⊕ B) [associative & commutative].',
          'Since B ⊕ B = 0 and A ⊕ 0 = A, we get B ⊕ C = A.',
        ],
        finalAnswer: '(a) 1 | (b) A',
      },
    ],
    exceptionsAndSpecialCases: [
      'For 3 or more inputs, XNOR is NOT "all inputs equal": a 3-input XNOR defined as (A ⊕ B ⊕ C)’ outputs 1 when an EVEN number of inputs are 1 (000, 011, 101, 110 — note 111 gives 0!). For 2 inputs only, XNOR equals exact equality.',
      'In neural networks, single perceptron cannot compute XOR or XNOR, whereas AND, OR, NAND, NOR are all linearly separable.',
    ],
    commonMisconceptions: [
      'Thinking 3 NOR gates build an OR gate: OR needs 2 NOR gates, while AND needs 3 NOR gates (the exact dual of NAND!).',
      'Assuming TTL is faster than ECL — ECL is the fastest bipolar family, though CMOS dominates VLSI for low power.',
    ],
    examTips: [
      'Memorize the NAND/NOR count table (NOT:1/1, AND:2/3, OR:3/2, XOR:4/5, XNOR:5/4) — directly answers multiple PYQs in 3 seconds!',
      'Remember: NAND-NAND directly realizes SOP; NOR-NOR directly realizes POS.',
    ],
    realWorldApplications: [
      'XOR gates implement binary adders, Gray code converters, parity generators, CRC checksums, and stream-cipher encryption.',
      'CMOS NAND/NOR standard cells form the physical foundation of billions of transistors inside modern microprocessors.',
    ],
    connectionsToOtherTopics: [
      'Connects to Boolean Simplification (Topic 01-03), Combinational Adders (Topic 01-04), and Perceptron limits in AI/ML.',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0105', 'ch01-q0106', 'ch01-q0107', 'ch01-q0108', 'ch01-q0111', 'ch01-q0112',
      'ch01-q0120', 'ch01-q0124', 'ch01-q0126', 'ch01-q0127', 'ch01-q0129', 'ch01-q0131',
      'ch01-q0132', 'ch01-q0133', 'ch01-q0136', 'ch01-q0140', 'ch01-q0142', 'ch01-q0143',
      'ch01-q0147', 'ch01-q0148', 'ch01-q0149', 'ch01-q0152', 'ch01-q0156', 'ch01-q0159',
      'ch01-q0161',
    ],
  },
  {
    subChapterId: '01-02',
    title: 'Boolean Algebra Axioms, Laws, Duality & Boolean Functions',
    summaryIntro:
      'Formulated by George Boole and applied to switching circuits by Claude Shannon, Boolean algebra provides the formal axioms, duality principle, and function-counting laws needed to analyze and prove digital circuit equivalence.',
    definitions: [
      {
        term: 'Boolean Algebra (Two-Valued Switching Algebra)',
        englishDefinition:
          'An algebraic structure (B, +, ·, \', 0, 1) where B = {0, 1} satisfying closure, identity, commutativity, distributivity (of both + over · and · over +), and complement axioms.',
        hinglishExplanation:
          'Boolean Algebra logic ka algebra hai jisme variables sirf do values (0 ya 1 / False ya True) le sakte hain. Iska use digital computer circuits ko mathematically design aur simplify karne mein hota hai.',
      },
      {
        term: 'Principle of Duality',
        englishDefinition:
          'Every valid Boolean identity remains valid if we interchange all OR (+) with AND (·) operators and all 0s with 1s, while keeping all variables and their complements untouched.',
        hinglishExplanation:
          'Kisi bhi Boolean equation ka Dual nikalne ke liye + ko · se, · ko + se, 0 ko 1 se, aur 1 ko 0 se swap kar do — lekin variables (A ya A’) ko BILKUL mat badlo! Jo law true hai, uska dual bhi hamesha true hota hai.',
      },
      {
        term: 'Boolean Function of n Variables',
        englishDefinition:
          'A mapping f: {0, 1}^n → {0, 1}. Because each of the 2^n input combinations independently maps to 0 or 1, there are exactly 2^(2^n) distinct Boolean functions of n variables.',
        hinglishExplanation:
          'n variables ke liye truth table mein 2^n rows hoti hain, aur har row ka output 0 ya 1 ho sakta hai — isliye total alag-alag Boolean functions 2^(2^n) bante hain (n=2 par 2^4 = 16 functions).',
      },
    ],
    detailedContent: `### 1. Core Boolean Laws (Huntington's Postulates & Theorems)
Unlike ordinary algebra, Boolean algebra obeys two extraordinary laws that students must master:
1. **Idempotent Law**: \`A + A = A\` and \`A · A = A\` (no coefficients like 2A or powers like A²!).
2. **Bounded / Annulment / Null Law**: \`A + 1 = 1\` and \`A · 0 = 0\`.
3. **Identity Law**: \`A + 0 = A\` and \`A · 1 = A\`.
4. **Complement Law**: \`A + A' = 1\` and \`A · A' = 0\`. (Trap: \`A + A' = A\` is **INVALID**!).
5. **Involution (Double Negation)**: \`(A')' = A\`. Even number of complements cancels out: \`((((x')')')') = x\`.
6. **Absorption Law**: \`A + AB = A\` and \`A(A + B) = A\`.
7. **Redundancy (Covering) Law**: \`A + A'B = A + B\` and \`A(A' + B) = AB\`.
8. **Second Distributive Law** (unique to Boolean algebra!): \`A + BC = (A + B)(A + C)\`.
9. **De Morgan's Laws**: \`(A + B)' = A' · B'\` and \`(A · B)' = A' + B'\`.

### 2. Duality vs Complement (Crucial Distinction!)
Students routinely confuse Dual (\`F^D\`) with Complement (\`F'\`):
- **Dual (\`F^D\`)**: Swap \`+ ↔ ·\` and \`0 ↔ 1\`. **Do NOT complement variables!** Example: Dual of \`A + B'·0\` is \`A · (B' + 1)\`.
- **Complement (\`F'\`)**: Swap \`+ ↔ ·\`, swap \`0 ↔ 1\`, **AND complement every literal** (\`A ↔ A'\`). Example: Complement of \`(a + bc)(pq + r)\` is \`a'(b' + c') + (p' + q')r'\`.

### 3. Finite Boolean Algebra Structure Theorem (Stone's Theorem)
A classic GATE / UGC-NET / BPSC theorem tested directly in the PDF:
- Every **finite Boolean algebra** has cardinality \`|B| = 2^k\` for some integer \`k ≥ 1\` (2, 4, 8, 16, ... elements).
- Therefore, **NO Boolean algebra can have 5, 6, or 10 elements**!
- Every element in a Boolean algebra has a **unique complement**.
- Logic networks correspond to **labeled acyclic digraphs (DAGs)** where gates are internal nodes and wires are directed edges.

### 4. Counting Boolean Functions
For \`n\` binary variables:
- Total input combinations (minterms) = \`2^n\`.
- Total distinct Boolean functions = \`2^{2^n}\`:
  - \`n = 1\`: \`2^2 = 4\` functions (\`0, 1, A, A'\`).
  - \`n = 2\`: \`2^4 = 16\` functions (includes AND, OR, NAND, NOR, XOR, XNOR, etc.).
  - \`n = 3\`: \`2^8 = 256\` functions.
  - \`n = 4\`: \`2^{16} = 65,536\` functions.`,
    keyPoints: [
      'Maximum number of Boolean functions of n variables is 2^(2^n): for n = 2 it is 16; for n = 3 it is 256.',
      'Every finite Boolean algebra must have 2^k elements — a 5-element Boolean algebra cannot exist!',
      'Duality swaps + with · and 0 with 1 without complementing variables; Complement ALSO complements every variable.',
      'Second distributive law A + BC = (A + B)(A + C) holds in Boolean algebra even though it fails in ordinary arithmetic.',
      'Absorption laws A + AB = A and A(A + B) = A eliminate redundant terms immediately.',
    ],
    formulas: [
      {
        name: 'Number of Boolean Functions of n Variables',
        formula: 'N(n) = 2^(2^n)',
        variables: 'n = number of Boolean variables',
        derivationOrNote: 'Each of the 2^n truth-table rows independently chooses 0 or 1.',
        example: 'n = 2 => 2^(2^2) = 2^4 = 16 functions.',
      },
      {
        name: 'Second Distributive Law',
        formula: 'A + BC = (A + B)(A + C)',
        variables: 'A, B, C ∈ {0, 1}',
        derivationOrNote: 'Proof: (A+B)(A+C) = AA + AC + AB + BC = A(1 + C + B) + BC = A + BC.',
        example: 'X + X’Y = (X + X’)(X + Y) = 1·(X + Y) = X + Y.',
      },
    ],
    tables: [
      {
        title: 'Summary of Boolean Algebra Laws & Their Duals',
        headers: ['Law Name', 'OR Form', 'AND Form (Dual)'],
        rows: [
          ['Identity', 'A + 0 = A', 'A · 1 = A'],
          ['Bounded / Null', 'A + 1 = 1', 'A · 0 = 0'],
          ['Idempotent', 'A + A = A', 'A · A = A'],
          ['Complement', "A + A' = 1", "A · A' = 0"],
          ['Absorption', 'A + AB = A', 'A(A + B) = A'],
          ['Distributive', 'A + BC = (A+B)(A+C)', 'A(B + C) = AB + AC'],
          ['De Morgan', "(A + B)' = A'B'", "(AB)' = A' + B'"],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Evaluating Complement vs Dual (PDF Pattern)',
        problem: 'Find the complement f’ of f = (a + bc)(pq + r).',
        steps: [
          'Apply De Morgan’s law to the outer product: f’ = (a + bc)’ + (pq + r)’.',
          'Apply De Morgan to each sum: (a + bc)’ = a’·(bc)’ = a’(b’ + c’).',
          'Similarly, (pq + r)’ = (pq)’·r’ = (p’ + q’)r’.',
          'Combine: f’ = a’(b’ + c’) + (p’ + q’)r’.',
        ],
        finalAnswer: "f' = a'(b' + c') + (p' + q')r'",
      },
    ],
    exceptionsAndSpecialCases: [
      'Decision trees converted to logical rules connect internal nodes along a single root-to-leaf branch by AND (conjunction), and combine multiple branches for the same class by OR (disjunction).',
      'Watch operator precedence: NOT (\') > AND (·) > XOR (⊕) > OR (+). Always preserve parentheses when taking duals or complements!',
    ],
    commonMisconceptions: [
      'Believing A + A’ = A (false! A + A’ = 1, while A + A = A).',
      'Complementing variables when asked only for the Dual of an expression.',
    ],
    examTips: [
      'When simplifying complex expressions in MCQs, test quick truth-table substitutions (like A=0 or A=1) to verify your reduced answer in seconds.',
      'Remember Stone’s theorem: valid finite Boolean algebra sizes are strictly powers of 2 (2, 4, 8, 16, ...).',
    ],
    realWorldApplications: [
      'Boolean algebra drives compiler dead-code optimization, SQL WHERE-clause query optimization, and RTL synthesis in Verilog/VHDL.',
    ],
    connectionsToOtherTopics: [
      'Directly mirrors Propositional Logic laws (Topic 01-08) and Set Algebra laws (Topic 01-06) — all three are isomorphic Boolean algebras!',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0109', 'ch01-q0114', 'ch01-q0115', 'ch01-q0116', 'ch01-q0117', 'ch01-q0118',
      'ch01-q0119', 'ch01-q0121', 'ch01-q0123', 'ch01-q0128', 'ch01-q0135', 'ch01-q0139',
      'ch01-q0141', 'ch01-q0144', 'ch01-q0153', 'ch01-q0155', 'ch01-q0157', 'ch01-q0158',
      'ch01-q0160',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 01-03: SIMPLIFICATION OF BOOLEAN FUNCTIONS (78 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-03',
    title: 'Canonical Forms (SOP/POS), Algebraic Simplification & Universal Gate Realization',
    summaryIntro:
      'Minimizing Boolean expressions reduces silicon area, gate count, power consumption, and propagation delay. This topic covers canonical SOP/POS forms, algebraic reduction tricks (Consensus & Absorption), self-dual functions, and minimum NAND/NOR gate realizations.',
    definitions: [
      {
        term: 'Minterm (Standard Product Term) & Canonical SOP (SOM)',
        englishDefinition:
          'A product (AND) term containing every variable of the function in either true (1) or complemented (0) form. Canonical SOP (Sum of Minterms, Σm) ORs all minterms where F = 1.',
        hinglishExplanation:
          'Minterm aisa AND term hai jisme function ke saare variables aate hain (1 ke liye normal, 0 ke liye complement). Jahan output 1 ho un saare minterms ka OR karne par Canonical SOP (Sum of Minterms) milta hai.',
      },
      {
        term: 'Maxterm (Standard Sum Term) & Canonical POS (POM)',
        englishDefinition:
          'A sum (OR) term containing every variable of the function (0 = true variable, 1 = complemented variable). Canonical POS (Product of Maxterms, ΠM) ANDs all maxterms where F = 0.',
        hinglishExplanation:
          'Maxterm minterm ka exact ulta (complement) hota hai: isme 0 par normal variable aur 1 par complement likhte hain. Jahan output 0 ho un maxterms ka AND karne par Canonical POS (Product of Maxterms) milta hai.',
      },
      {
        term: 'Self-Dual Boolean Function',
        englishDefinition:
          'A Boolean function F satisfying F(x_1, ..., x_n) = F^D(x_1, ..., x_n), equivalently F(x_1\', ..., x_n\') = F\'(x_1, ..., x_n). There are exactly 2^(2^(n-1)) self-dual functions of n variables.',
        hinglishExplanation:
          'Jis function ka Dual khud wahi function ban jaaye usey Self-Dual kehte hain. Iske truth table mein opposite rows (jaise m_0 aur m_7) ke outputs hamesha opposite hote hain, isliye total self-dual functions 2^(2^(n-1)) hote hain.',
      },
    ],
    detailedContent: `### 1. Canonical vs Standard SOP & POS
- **SOP (Sum of Products)**: OR of several AND terms, e.g., \`Y = AB + BC + AC\`.
  - Canonical SOP (SOM): Every term contains ALL variables (minterms), written \`F(A,B,C) = Σm(0, 1, 3, 7)\`.
- **POS (Product of Sums)**: AND of several OR terms, e.g., \`Y = (A + B)(B' + C)\`.
  - Canonical POS (POM): Every term contains ALL variables (maxterms), written \`F(A,B,C) = ΠM(2, 4, 5, 6)\`.
- **Conversion Between Σm and ΠM**: The minterm indices and maxterm indices are **exact complements** within \`{0, 1, ..., 2^n - 1}\`!
  - Example: If \`F(A,B,C) = Σm(0, 1, 3, 7)\`, then \`F(A,B,C) = ΠM(2, 4, 5, 6)\`, and \`F'(A,B,C) = Σm(2, 4, 5, 6)\`.

### 2. High-Yield Algebraic Simplification Theorems
1. **Consensus Theorem (Redundancy)**:
   - SOP Form: \`AB + A'C + BC = AB + A'C\` (Look for one variable appearing uncomplemented \`A\` and complemented \`A'\` in two terms; the third term \`BC\` formed by their remaining literals is redundant!).
   - POS Dual: \`(A + B)(A' + C)(B + C) = (A + B)(A' + C)\`.
2. **Variable Elimination / Adjacency**: \`AB + AB' = A\`. Example: \`AB + AB' + A'C + AC = A(B+B') + C(A'+A) = A + C\` — completely **independent of variable B**!
3. **Classic PDF Identities**:
   - \`x'y' + x'y + xy' = x' + y'\` (all combinations except \`xy\`, i.e., NAND!).
   - \`(AB)'(A' + B)(B' + B) = (A' + B')(A' + B)(1) = A' + B'B = A'\`.
   - \`(X + Y + XY)(X + Z) = (X + Y)(X + Z) = X + YZ\`.
   - \`E(E + F) + DE + D(E + F) = E + DE + DE + DF = E + DF\`.

### 3. Minimum Universal Gate Realization (NAND-only & NOR-only)
- **SOP → NAND-NAND**: Replace every AND and the final OR with NAND gates (using bubble cancellation: \`(X'Y')' = X + Y\`).
  - **Example 1**: \`F = A + BC\`. Rewrite via double negation: \`F = ((A + BC)')' = (A' · (BC)')'\`. Needs: 1 NAND for \`A'\`, 1 NAND for \`(BC)'\`, 1 NAND to combine them = **3 NAND gates** if complemented inputs aren't free? Wait: check carefully! If \`A'\` is NOT available, \`(BC)'\` takes 1 NAND, \`A'\` takes 1 NAND, final NAND takes 1 NAND = **3 NAND gates**! Why does \`ch01-q0169\` say **4 NAND gates** for \`A + BC\`? When implementing \`BC\` using 2 NANDs (AND = 2 NANDs) and \`A + (BC)\` using OR = 3 NANDs, bubble cancellation cancels 1 pair of inverters, leaving **3 NANDs**; however, some textbooks implement \`BC\` with 1 NAND (giving \`(BC)'\`) and \`A'\` with 1 NAND, then combine — wait: if inputs are active high and you only have 2-input NANDs, \`F = (A'·(BC)')'\` uses **3 NAND gates** (G1: \`(BC)'\`, G2: \`A'\`, G3: \`(G1·G2)' = A + BC\`). If the PDF key uses 4 gates (via standard unoptimized OR+AND), always check whether \`A'\` or literal inversion is counted separately, and note that **XOR (\`x'y + xy'\`) ALWAYS takes a minimum of 4 two-input NAND gates**!
  - **Minimum 4 NAND gates for XOR**:
    1. \`G1 = (xy)'\`
    2. \`G2 = (x · G1)' = (x · (xy)')' = x' + xy = x' + y\`
    3. \`G3 = (y · G1)' = y' + x\`
    4. \`G4 = (G2 · G3)' = x'y + xy' = x ⊕ y\`. (Exact minimum = **4 NAND gates**!).

### 4. Bitwise Power-of-2 Trick & Boolean Matrix Product
- **Power of 2 Check**: If \`X > 0\` is a power of 2 (e.g., \`1000_2 = 8\`), then \`X - 1\` is \`0111_2 = 7\`, so bitwise AND \`X & (X - 1) == 0\`!
- **Boolean Matrix Product (\`A ⊙ B\`)**: Just like matrix multiplication, except numerical multiplication \`×\` is replaced by logical **AND (\`∧\`)** and addition \`+\` is replaced by logical **OR (\`∨\`)**: \`(A ⊙ B)_{ij} = ⋁_k (A_{ik} ∧ B_{kj})\`.`,
    keyPoints: [
      'Canonical forms are Sum of Minterms (SOM / Σm) and Product of Maxterms (POM / ΠM); minterm and maxterm index sets are exact complements.',
      'Consensus Theorem: AB + A’C + BC = AB + A’C (dual: (A+B)(A’+C)(B+C) = (A+B)(A’+C)).',
      'Minimum 2-input NAND gates to implement XOR (x’y + xy’) is 4; minimum NOR gates for XOR is 5.',
      'Number of self-dual Boolean functions of n variables is 2^(2^(n-1)). For n = 3, there are 2^4 = 16 self-dual functions.',
      'If X is a positive power of 2 in binary, then X & (X - 1) always equals 0.',
    ],
    formulas: [
      {
        name: 'Consensus Theorem',
        formula: "AB + A'C + BC = AB + A'C",
        variables: 'A, B, C ∈ {0, 1}',
        derivationOrNote: "Multiply BC by (A + A'): AB + A'C + ABC + A'BC = AB(1+C) + A'C(1+B) = AB + A'C.",
        example: "Eliminates hazard-free redundant term BC in algebraic minimization.",
      },
      {
        name: 'Number of Self-Dual Boolean Functions',
        formula: 'N_SD(n) = 2^(2^(n-1))',
        variables: 'n = number of variables',
        derivationOrNote: 'Truth table splits into 2^(n-1) mutually complementary pairs; choosing 0/1 for one row fixes its dual row.',
        example: 'n = 2 => 2^2 = 4; n = 3 => 2^4 = 16.',
      },
    ],
    tables: [
      {
        title: 'Minterms vs Maxterms for 3 Variables (A, B, C)',
        headers: ['Index', 'A B C', 'Minterm (m_i)', 'Maxterm (M_i)'],
        rows: [
          ['0', '0 0 0', "A'B'C'", 'A + B + C'],
          ['1', '0 0 1', "A'B'C", "A + B + C'"],
          ['2', '0 1 0', "A'BC'", "A + B' + C"],
          ['3', '0 1 1', "A'BC", "A + B' + C'"],
          ['4', '1 0 0', "AB'C'", "A' + B + C"],
          ['5', '1 0 1', "AB'C", "A' + B + C'"],
          ['6', '1 1 0', "ABC'", "A' + B' + C"],
          ['7', '1 1 1', 'ABC', "A' + B' + C'"],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Bitwise Power-of-2 Check & Boolean Matrix Product Pseudocode',
        language: 'python',
        code: `def is_power_of_two(x: int) -> bool:
    return x > 0 and (x & (x - 1)) == 0   # Clears lowest set bit!

def bool_matrix_product(A, B):
    m, p, n = len(A), len(B), len(B[0])
    return [[int(any(A[i][k] and B[k][j] for k in range(p)))
             for j in range(n)] for i in range(m)]`,
        output: 'is_power_of_two(16) -> True; is_power_of_two(12) -> False',
        explanation:
          'Demonstrates the O(1) X & (X - 1) power-of-2 identity (ch01-q0235) and Boolean matrix multiplication A ⊙ B replacing (+, ×) with (OR, AND).',
      },
    ],
    diagrams: [
      {
        title: '4-NAND Gate Implementation of XOR (x ⊕ y)',
        caption: 'Classic GATE/BPSC minimum NAND gate circuit',
        ascii: `x ──┬──────────►[NAND 2]──┐
    │     ┌────►          ├──►[NAND 4]──► x ⊕ y
    ├─►[NAND 1]─┤         │
y ──┼─►   └────►[NAND 3]──┘
    └──────────►`,
      },
    ],
    workedExamples: [
      {
        title: 'Algebraic Simplification & Variable Independence (PDF Pattern)',
        problem: 'Simplify F = A’C + A’B + AB’C + BC and check which variable disappears from G = AB + AB’ + A’C + AC.',
        steps: [
          'For F: Group C terms: F = C(A’ + AB’ + B) + A’B.',
          'Inside parentheses: A’ + AB’ = A’ + B’ (redundancy law). Then A’ + B’ + B = A’ + 1 = 1.',
          'Thus F = C(1) + A’B = C + A’B.',
          'For G: G = A(B + B’) + C(A’ + A) = A(1) + C(1) = A + C. Variable B completely vanishes!',
        ],
        finalAnswer: "F = C + A'B; G is independent of B",
      },
    ],
    exceptionsAndSpecialCases: [
      'A canonical form (SOM/POM) is UNIQUE for every Boolean function, whereas a minimal SOP or POS form is NOT always unique (e.g., cyclic K-maps have multiple minimal covers).',
      'Watch out for POS vs SOP complementation: F = Σm(0,2,5,7) equals ΠM(1,3,4,6), NOT ΠM(0,2,5,7).',
    ],
    commonMisconceptions: [
      'Using 0 for complemented variables in Maxterms — in Maxterms, 0 = uncomplemented (A) and 1 = complemented (A’), the exact opposite of Minterms!',
      'Confusing Standard SOP (terms may miss variables, like AB + C) with Canonical SOP (every term must contain ALL variables).',
    ],
    examTips: [
      'Whenever an expression has 3 terms like XY + X’Z + YZ, immediately spot the Consensus Theorem and drop YZ!',
      'Check if a question says "independent of variable B": factor out B and B’ to see if (B + B’) = 1 collapses it.',
    ],
    realWorldApplications: [
      'Logic synthesis tools (Synopsys Design Compiler, Yosys) convert RTL to canonical forms and apply algebraic factoring + NAND/NOR technology mapping.',
    ],
    connectionsToOtherTopics: [
      'Leads straight into visual minimization via Karnaugh Maps and algorithmic minimization via Quine-McCluskey (next topic).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0163', 'ch01-q0165', 'ch01-q0166', 'ch01-q0168', 'ch01-q0169', 'ch01-q0174',
      'ch01-q0175', 'ch01-q0176', 'ch01-q0178', 'ch01-q0180', 'ch01-q0181', 'ch01-q0183',
      'ch01-q0187', 'ch01-q0190', 'ch01-q0191', 'ch01-q0193', 'ch01-q0194', 'ch01-q0197',
      'ch01-q0200', 'ch01-q0205', 'ch01-q0206', 'ch01-q0209', 'ch01-q0210', 'ch01-q0213',
      'ch01-q0214', 'ch01-q0215', 'ch01-q0220', 'ch01-q0226', 'ch01-q0228', 'ch01-q0229',
      'ch01-q0231', 'ch01-q0233', 'ch01-q0235', 'ch01-q0237',
    ],
  },
  {
    subChapterId: '01-03',
    title: 'Karnaugh Maps (K-Maps), Don’t-Care Conditions & Quine-McCluskey Method',
    summaryIntro:
      'Karnaugh Maps turn algebraic Boolean minimization into fast visual pattern matching using Gray-code adjacency. Alongside Don’t-Care conditions (d) and the tabular Quine-McCluskey algorithm (for ≥5 variables), K-Maps are one of the highest-scoring topics in Digital Logic.',
    definitions: [
      {
        term: 'Karnaugh Map (K-Map)',
        englishDefinition:
          'A 2D Gray-code ordered grid of 2^n cells representing all minterms of an n-variable Boolean function so that geometrically adjacent cells (including wrap-around edges) differ in exactly one bit.',
        hinglishExplanation:
          'K-Map ek graphical grid hai jisme rows aur columns Gray code order (00, 01, 11, 10) mein lagte hain. Isse padosi cells (aur top-bottom / left-right wrap-around cells) mein sirf 1 bit ka farq hota hai, jisse grouping karke turant simplified expression mil jaata hai.',
      },
      {
        term: "Don't-Care Condition (X or d)",
        englishDefinition:
          'An input combination that either never occurs in practice (such as 1010–1111 in BCD) or whose output does not affect circuit operation; it may be freely treated as 1 or 0 to form larger K-map groups.',
        hinglishExplanation:
          'Don’t-care (X ya d) aise inputs hain jo kabhi aate hi nahi (jaise BCD mein 10 se 15) ya unke output se hume farq nahi padta. Inhe zaroorat padne par 1 (ya POS mein 0) maankar bade group bana sakte hain, par zabardasti cover karna zaroori nahi hota!',
      },
      {
        term: 'Prime Implicant (PI) & Essential Prime Implicant (EPI)',
        englishDefinition:
          'A Prime Implicant is a maximal valid K-map group (cannot be absorbed into a larger power-of-2 group). An Essential Prime Implicant is a PI that covers at least one minterm (1) not covered by any other PI.',
        hinglishExplanation:
          'Prime Implicant sabse bada possible valid group hota hai. Aur agar us group mein kam se kam ek aisa 1 (minterm) ho jo kisi aur PI mein na aata ho, toh wo Essential Prime Implicant (EPI) kehlata hai — EPI ko final answer mein lena 100% compulsory hota hai.',
      },
    ],
    detailedContent: `### 1. Step-by-Step K-Map Minimization Procedure (Exact Exam Sequence!)
1. **Construct the K-Map** with Gray-code labels (\`00, 01, 11, 10\`) and plot \`1\`s for minterms (SOP) or \`0\`s for maxterms (POS), plus \`d\`/\`X\` for don't-cares.
2. **Identify and form the largest possible groups** of size \`2^k\` (Octets = 8, Quads = 4, Pairs = 2, Singles = 1), remembering that top/bottom rows, left/right columns, and all four corners wrap around!
3. **Select Essential Prime Implicants (EPIs)** first, then pick the minimum number of remaining PIs to cover any uncovered \`1\`s. Never form a group consisting *only* of don't-cares!
4. **Write the simplified expression**: Inside each group, discard variables that change (\`0\` and \`1\`) and keep only variables that stay constant. A group of \`2^k\` cells in an \`n\`-variable K-map eliminates \`k\` variables and leaves \`(n - k)\` literals!

### 2. SOP vs POS Minimization on a K-Map
- **Minimal SOP**: Group \`1\`s (plus helpful \`d\`s). Constant \`1\` → uncomplemented variable (\`A\`); constant \`0\` → complemented (\`A'\`). Combine literals with AND, combine groups with OR.
- **Minimal POS**: Group \`0\`s (plus helpful \`d\`s). Constant \`0\` → uncomplemented (\`A\`); constant \`1\` → complemented (\`A'\`). Combine literals with OR, combine groups with AND.
  - Example: \`F(A,B,C) = ΠM(0, 3, 4, 7)\`: \`0\`s at \`000, 011, 100, 111\`. Pair \`(0,4)\` eliminates \`A\` leaving \`B=0, C=0\` → \`(B + C)\`; pair \`(3,7)\` eliminates \`A\` leaving \`B=1, C=1\` → \`(B' + C')\`. Minimal POS = \`(B + C)(B' + C')\`.

### 3. Special K-Map Patterns to Recognize Instantly
- **Four Corners (\`m_0, m_2, m_8, m_{10}\`)** in a 4-var \`(A,B,C,D)\` K-map form a **Quad** giving \`B'D'\`!
- **Column \`00\` (\`m_0, m_4, m_8, m_{12}\`)** in \`(W,X,Y,Z)\` forms a vertical Quad giving \`Y'Z'\`!
- **Checkerboard Pattern**: Alternating \`1\`s and \`0\`s with no adjacent pairs (e.g., \`Σm(1,2,4,7)\` in 3-var = \`A ⊕ B ⊕ C\`) cannot be reduced by standard K-map grouping — it signals an **XOR / XNOR** function!

### 4. Quine-McCluskey (Tabulation) Method
K-maps become visually impractical beyond 4–5 variables. The **Quine-McCluskey algorithm** provides an exact, computer-automatable tabular method for any number of variables:
1. Group minterms (and don't-cares) by the **number of 1s** in their binary representation.
2. Compare adjacent groups; whenever two terms differ in **exactly 1 bit**, merge them replacing the differing bit with a dash (\`-\`). Repeat until no further merges are possible — unmerged terms are all **Prime Implicants**.
3. Build a **Prime Implicant Chart** (rows = PIs, columns = required minterms ONLY — exclude don't-cares!), select all **EPIs** (columns with a single \`×\`), and cover remaining columns with minimal PIs (Petrick's method for cyclic charts).`,
    keyPoints: [
      'K-Map row/column headers MUST follow Gray code order (00, 01, 11, 10) so adjacent cells differ by 1 bit.',
      'A valid K-map group of size 2^k in an n-variable map eliminates k variables and yields a term with (n - k) literals.',
      'Don’t-care (d) cells are optional: include them only if they enlarge a group of 1s (SOP) or 0s (POS); never create a group of only don’t-cares.',
      'All four corners of a 4-variable K-map (0, 2, 8, 10) wrap around to form a single quad: B’D’.',
      'Quine-McCluskey is the exact tabular minimization algorithm preferred for 5 or more variables and computer automation.',
    ],
    formulas: [
      {
        name: 'Literals Remaining After Grouping',
        formula: 'Literals in term = n - k  (for group size 2^k)',
        variables: 'n = total variables, 2^k = number of cells in group',
        derivationOrNote: 'Each doubling of group size eliminates 1 variable.',
        example: 'In a 4-var K-map, an octet (2^3 = 8 cells) leaves 4 - 3 = 1 literal.',
      },
    ],
    tables: [
      {
        title: '4-Variable K-Map Cell Index Layout (A, B rows; C, D columns)',
        headers: ['AB \\ CD', '00 (C’D’)', '01 (C’D)', '11 (CD)', '10 (CD’)'],
        rows: [
          ["00 (A'B')", 'm0', 'm1', 'm3', 'm2'],
          ["01 (A'B)", 'm4', 'm5', 'm7', 'm6'],
          ['11 (AB)', 'm12', 'm13', 'm15', 'm14'],
          ["10 (AB')", 'm8', 'm9', 'm11', 'm10'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '4-Variable K-Map Example: F(A,B,C,D) = Σm(0,2,5,7,8,10,13,15)',
        caption: '4-corner quad (0,2,8,10) = B’D’ and center quad (5,7,13,15) = BD',
        ascii: `        CD
AB     00  01  11  10
     +---+---+---+---+
  00 | 1 | 0 | 0 | 1 |  <- m0, m2 (wrap with m8, m10 -> B'D')
     +---+---+---+---+
  01 | 0 | 1 | 1 | 0 |  <- m5, m7 ┐
     +---+---+---+---+            ├─ Center Quad -> BD
  11 | 0 | 1 | 1 | 0 |  <- m13,m15┘
     +---+---+---+---+
  10 | 1 | 0 | 0 | 1 |  <- m8, m10
     +---+---+---+---+
Simplified F = BD + B'D' (which is B ⊙ D, XNOR!)`,
      },
    ],
    workedExamples: [
      {
        title: '4-Variable K-Map Simplification (PDF Pattern)',
        problem: 'Simplify F(A, B, C, D) = Σm(3, 4, 5, 6, 7, 11, 15) using a K-Map.',
        steps: [
          'Plot 1s in cells: row 01 (A’B) is completely filled (m4, m5, m6, m7) -> Quad 1 = A’B.',
          'Column 11 (CD) is completely filled (m3, m7, m11, m15) -> Quad 2 = CD.',
          'Every plotted minterm (3, 4, 5, 6, 7, 11, 15) is covered by these two essential quads (m7 is shared).',
          'Combine terms: F = A’B + CD.',
        ],
        finalAnswer: "F = A'B + CD",
      },
      {
        title: '3-Variable K-Map Simplification (PDF Pattern)',
        problem: 'Simplify F(x, y, z) = Σm(0, 2, 4, 5, 6) using a K-Map.',
        steps: [
          'Plot minterms: m0(000), m2(010), m4(100), m5(101), m6(110).',
          'Cells m0, m2, m4, m6 all have z = 0 -> wrap-around Quad = z’.',
          'Remaining uncovered minterm m5(101) pairs with m4(100) -> Pair (4,5) has x=1, y=0 -> xy’.',
          'Combined minimal SOP: F = z’ + xy’.',
        ],
        finalAnswer: "F = z' + xy'",
      },
    ],
    exceptionsAndSpecialCases: [
      'Diagonal cells are NEVER adjacent in a K-map because they differ in 2 bits.',
      'If a K-map has all 1s (every cell = 1 or d), the simplified function is simply F = 1; if no 1s exist, F = 0.',
    ],
    commonMisconceptions: [
      'Labeling K-map rows/columns in binary order (00, 01, 10, 11) instead of Gray order (00, 01, 11, 10) — breaks adjacency and gives wrong answers!',
      'Including a redundant group whose 1s are already completely covered by other groups.',
      'Treating don’t-cares as mandatory 1s in the Quine-McCluskey PI chart columns.',
    ],
    examTips: [
      'Always check wrap-around groups (top-bottom, left-right, 4 corners) before settling for smaller pairs!',
      'In MCQs asking for the simplified K-map expression, plug in 1 or 2 minterms from Σm into the candidate options to verify 100% accuracy.',
    ],
    realWorldApplications: [
      'Used in ASIC/FPGA combinational logic minimization and Espresso heuristic logic minimizer (industrial successor to Quine-McCluskey).',
    ],
    connectionsToOtherTopics: [
      'Used directly to minimize Sum/Carry, Borrow, BCD-to-7-Segment, and Flip-Flop excitation equations in Topics 01-04 and 01-05.',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0162', 'ch01-q0186', 'ch01-q0188', 'ch01-q0195', 'ch01-q0203', 'ch01-q0204',
      'ch01-q0219', 'ch01-q0223', 'ch01-q0225', 'ch01-q0227', 'ch01-q0232', 'ch01-q0236',
      'ch01-q0238', 'ch01-q0239',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 01-04: COMBINATIONAL CIRCUITS (47 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-04',
    title: 'Arithmetic Combinational Circuits: Adders, Subtractors, BCD Adders & Multipliers',
    summaryIntro:
      'Combinational circuits are memoryless digital networks whose output depends strictly on present inputs. Arithmetic combinational blocks — Half/Full Adders, Subtractors, Ripple-Carry & Carry-Lookahead Adders, Controlled Adder-Subtractors, BCD Adders, and Parallel Multipliers — form the heart of every CPU ALU.',
    definitions: [
      {
        term: 'Combinational Circuit',
        englishDefinition:
          'A time-independent digital logic circuit without memory elements or feedback paths whose outputs at any instant are purely Boolean functions of the present inputs.',
        hinglishExplanation:
          'Combinational circuit mein koi memory (flip-flop) ya feedback loop nahi hota — iska output sirf aur sirf PRESENT inputs par depend karta hai (jaise Adder, MUX, Decoder).',
      },
      {
        term: 'Half Adder (HA) & Full Adder (FA)',
        englishDefinition:
          'A Half Adder adds two 1-bit inputs (A, B) producing Sum = A ⊕ B and Carry = AB. A Full Adder adds three 1-bit inputs (A, B, Cin) producing Sum = A ⊕ B ⊕ Cin and Cout = AB + (A ⊕ B)Cin.',
        hinglishExplanation:
          'Half Adder 2 bits jodta hai (previous carry nahi leta), jabki Full Adder 3 bits (A, B aur pichhla Carry-in) jodta hai. Ek Full Adder ko 2 Half Adders + 1 OR gate (yaani 2 XOR, 2 AND, 1 OR) se banaya jaata hai.',
      },
      {
        term: 'Carry-Lookahead Adder (CLA)',
        englishDefinition:
          'A fast parallel adder that computes carry bits in advance using Carry Generate (G_i = A_i B_i) and Carry Propagate (P_i = A_i ⊕ B_i) signals, eliminating ripple-carry delay.',
        hinglishExplanation:
          'Normal Ripple Carry Adder mein carry ek stage se agli stage tak dheere-dheere ripple hoti hai (O(n) delay). Carry-Lookahead Adder Generate (G) aur Propagate (P) equations se sabhi carries parallel mein turant nikal leta hai.',
      },
    ],
    detailedContent: `### 1. Half Adder, Full Adder & n-Bit Parallel Adders
- **Half Adder (2 inputs, 2 outputs)**: \`S = A ⊕ B\`, \`C = A · B\`. (Requires 1 XOR + 1 AND; or 5 NAND / 5 NOR gates).
- **Full Adder (3 inputs, 2 outputs)**:
  - \`S = A ⊕ B ⊕ C_{in} = Σm(1, 2, 4, 7)\`
  - \`C_{out} = AB + BC_{in} + AC_{in} = AB + (A ⊕ B)C_{in} = Σm(3, 5, 6, 7)\`.
  - Built from **2 Half Adders + 1 OR gate** (= **2 XOR, 2 AND, 1 OR** gates), or **9 NAND / 9 NOR** gates.
- **n-Bit Parallel Binary Adder**:
  - General n-bit adder (with input carry \`C_0\`): requires **\`n\` Full Adders**.
  - Without initial input carry (\`C_0 = 0\`): requires **1 Half Adder + \`(n - 1)\` Full Adders**.
  - For \`n = 4\` bits without \`C_0\`: **1 HA + 3 FAs** = \`1 HA + 3(2 HA + 1 OR)\` = **7 Half Adders + 3 OR gates**! (Directly tested in PDF \`ch01-q0242\` & \`ch01-q0246\`!).

### 2. Half Subtractor, Full Subtractor & Adder-Subtractor
- **Half Subtractor (\`A - B\`)**: \`Difference D = A ⊕ B\`, \`Borrow B_{out} = A'B\`.
- **Full Subtractor (\`A - B - B_{in}\`)**:
  - \`D = A ⊕ B ⊕ B_{in} = Σm(1, 2, 4, 7)\`
  - \`B_{out} = A'B + (A ⊕ B)'B_{in} = A'B + A'B_{in} + BB_{in} = Σm(1, 2, 3, 7)\`.
  - Can be built with **2 Half Subtractors + 1 OR gate**, OR a **3-to-8 Decoder + 2 OR gates** (one OR combines minterms 1,2,4,7 for \`D\`; second OR combines 1,2,3,7 for \`B_{out}\`).
- **4-Bit Binary Adder-Subtractor (Controlled Inverter)**:
  - Uses **XOR gates** on the \`B\` inputs with a Mode control bit \`M\`:
    - When \`M = 0\`: \`B_i ⊕ 0 = B_i\`, \`C_0 = 0\` → computes \`A + B\` (**Addition**).
    - When \`M = 1\`: \`B_i ⊕ 1 = B_i'\`, \`C_0 = 1\` → computes \`A + B' + 1 = A - B\` (**2's Complement Subtraction**).

### 3. BCD Adder & Parallel Array Multiplier
- **BCD Adder**: Adds two 4-bit BCD digits (0–9) + \`C_{in}\`. Maximum binary sum is \`9 + 9 + 1 = 19\`.
  - If binary sum \`> 9\` (i.e., \`C_{out} = 1\` OR \`S_3 S_2 = 1\` OR \`S_3 S_1 = 1\`), add correction **\`+6 (0110)\`** using a second 4-bit adder to skip the 6 invalid BCD states!
  - Minimum hardware for 1-digit BCD adder: first 4-bit adder (**4 Full Adders**) + correction adder (only bits 1, 2, 3 need adding since bit 0 adds 0 → **3 Half Adders** or 2 FAs + 1 HA; PDF \`ch01-q0279\` highlights **4 Full Adders + 3 Half Adders**).
- **n × n Parallel Binary Multiplier**:
  - To multiply an \`m\`-bit number by an \`n\`-bit number: requires **\`m × n\` 2-input AND gates** to form partial products, and \`(n - 1)\` \`m\`-bit adders.
  - For a **4 × 4 parallel multiplier**: **\`4 × 4 = 16\` two-input AND gates**!`,
    keyPoints: [
      'A Full Adder requires 2 Half Adders + 1 OR gate (equivalently 2 XOR, 2 AND, 1 OR gates).',
      'A 4-bit binary adder without Cin uses 1 Half Adder + 3 Full Adders (= 7 Half Adders + 3 OR gates).',
      'Half Subtractor borrow is A’B (order matters: A is minuend, B is subtrahend!).',
      'Including XOR gates (controlled inverter) lets a single binary adder perform both addition (M=0) and 2’s complement subtraction (M=1).',
      'A 4×4 parallel multiplier requires 16 two-input AND gates; a BCD adder adds +6 (0110) whenever sum > 9 or carry = 1.',
    ],
    formulas: [
      {
        name: 'Full Adder Equations',
        formula: 'S = A ⊕ B ⊕ C_in  |  C_out = AB + (A ⊕ B)C_in',
        variables: 'A, B = augend/addend bits, C_in = carry input',
        derivationOrNote: 'S = Σm(1,2,4,7), C_out = Σm(3,5,6,7) (majority function).',
        example: 'For A=1, B=0, C_in=0: S = 1, C_out = 0.',
      },
      {
        name: 'Full Subtractor Equations',
        formula: "D = A ⊕ B ⊕ B_in  |  B_out = A'B + (A ⊕ B)'B_in",
        variables: 'A = minuend, B = subtrahend, B_in = borrow input',
        derivationOrNote: 'D = Σm(1,2,4,7), B_out = Σm(1,2,3,7).',
        example: 'For A=0, B=1, B_in=0: D = 1, B_out = 1.',
      },
      {
        name: 'BCD Adder Correction Condition',
        formula: 'Correction (+0110) needed iff: K = C_out + S_3·S_2 + S_3·S_1 = 1',
        variables: 'C_out = 4-bit adder carry, S_3..S_0 = 4-bit binary sum',
        derivationOrNote: 'Detects sums 10..19 and converts binary sum to valid BCD digit + decimal carry.',
        example: 'BCD 7 + 8 = 15 (1111) -> add 0110 -> 1 0101 (BCD 15).',
      },
    ],
    tables: [
      {
        title: 'Half Adder & Full Adder vs Half Subtractor & Full Subtractor',
        headers: ['Circuit', 'Inputs', 'Primary Output', 'Carry / Borrow Output', 'Decoder Realization'],
        rows: [
          ['Half Adder', 'A, B', 'S = A ⊕ B', 'C = AB', '2:4 Decoder'],
          ['Full Adder', 'A, B, Cin', 'S = A ⊕ B ⊕ Cin', 'Cout = AB + (A⊕B)Cin', '3:8 Decoder + 2 OR'],
          ['Half Subtractor', 'A, B', 'D = A ⊕ B', "Bout = A'B", '2:4 Decoder'],
          ['Full Subtractor', 'A, B, Bin', 'D = A ⊕ B ⊕ Bin', "Bout = A'B + (A⊕B)'Bin", '3:8 Decoder + 2 OR'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '4-Bit Binary Adder-Subtractor Using XOR Controlled Inverter',
        caption: 'M = 0 performs A + B; M = 1 performs A + B’ + 1 = A - B',
        ascii: `    B3  M      B2  M      B1  M      B0  M
     │  │       │  │       │  │       │  │
   [XOR ]     [XOR ]     [XOR ]     [XOR ]
     │  A3      │  A2      │  A1      │  A0
     ▼  ▼       ▼  ▼       ▼  ▼       ▼  ▼
   +------+   +------+   +------+   +------+
C4◄┤ FA 3 │◄──┤ FA 2 │◄──┤ FA 1 │◄──┤ FA 0 │◄── Cin = M
   +------+   +------+   +------+   +------+
      │          │          │          │
      S3         S2         S1         S0`,
      },
    ],
    workedExamples: [
      {
        title: 'Gate Count for 4-Bit Parallel Adder Without Input Carry (PDF Pattern)',
        problem: 'How many Half Adders and OR gates are needed to build a 4-bit parallel binary adder with C0 = 0?',
        steps: [
          'Bit 0 has no input carry, so it needs 1 Half Adder.',
          'Bits 1, 2, and 3 each receive a carry from the previous bit, so they need 3 Full Adders.',
          'Each Full Adder consists of 2 Half Adders + 1 OR gate.',
          'Total Half Adders = 1 + 3(2) = 7 HA. Total OR gates = 3(1) = 3 OR gates.',
        ],
        finalAnswer: '1 HA + 3 FAs (equivalently 7 HA and 3 OR gates)',
      },
    ],
    exceptionsAndSpecialCases: [
      'In a ripple-carry adder of n bits, worst-case delay is proportional to n (carry must propagate through all n full adders), whereas in a Carry-Lookahead Adder carry generation takes constant O(1) gate levels (2 levels) at the cost of higher fan-in.',
      'In a 2’s complement Adder-Subtractor, signed overflow is detected by V = C_n ⊕ C_{n-1} (XOR of carry-out and carry-into the sign bit).',
    ],
    commonMisconceptions: [
      'Writing Half Subtractor borrow as AB’ instead of A’B — borrow occurs when subtracting 1 from 0 (A=0, B=1), which is A’B!',
      'Assuming a 4-bit parallel binary adder always needs 4 Full Adders — without an external Cin, LSB only needs 1 Half Adder.',
    ],
    examTips: [
      'Read carefully whether the question asks "how many HA and FA" (1 HA, 3 FA) OR "how many HA and OR gates" (7 HA, 3 OR) for a 4-bit adder!',
      'Any 3-input, 2-output combinational circuit (Full Adder OR Full Subtractor) can be implemented using a single 3-to-8 Decoder and 2 OR gates.',
    ],
    realWorldApplications: [
      'Carry-Lookahead and Kogge-Stone parallel prefix adders power the 64-bit integer ALUs in Intel, AMD, and Apple Silicon CPUs.',
    ],
    connectionsToOtherTopics: [
      'Directly underpins the ALU design in Chapter 02 (Topic 02-07) and 2’s Complement Arithmetic (Topic 01-01).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0240', 'ch01-q0242', 'ch01-q0244', 'ch01-q0246', 'ch01-q0247', 'ch01-q0250',
      'ch01-q0254', 'ch01-q0255', 'ch01-q0256', 'ch01-q0260', 'ch01-q0264', 'ch01-q0269',
      'ch01-q0278', 'ch01-q0279', 'ch01-q0280', 'ch01-q0282', 'ch01-q0283',
    ],
  },
  {
    subChapterId: '01-04',
    title: 'Data Routing & Programmable Logic: MUX, DEMUX, Decoders, Encoders & PLDs',
    summaryIntro:
      'MSI (Medium-Scale Integration) combinational building blocks — Multiplexers, Demultiplexers, Decoders, Encoders, Comparators, and Programmable Logic Devices (PROM, PAL, PLA) — let engineers implement arbitrary Boolean functions cleanly without discrete gate clutter.',
    definitions: [
      {
        term: 'Multiplexer (MUX / Data Selector)',
        englishDefinition:
          'A combinational circuit with n = 2^m data inputs, m select lines, and 1 output that routes the selected input line to the output.',
        hinglishExplanation:
          'Multiplexer (Many-to-One) ek digital switch hai jo 2^m inputs mein se select lines (m) ke hisaab se kisi ek input ko single output line par bhejta hai. Isey Universal Logic Circuit bhi kehte hain.',
      },
      {
        term: 'Demultiplexer (DEMUX / Data Distributor)',
        englishDefinition:
          'A combinational circuit that accepts 1 data input and routes it to one of n = 2^m output lines based on m select inputs.',
        hinglishExplanation:
          'Demultiplexer (One-to-Many) MUX ka ulta hai: ek single input ko m select lines ki madad se 2^m output lines mein se kisi ek par distribute karta hai.',
      },
      {
        term: 'Decoder & Encoder',
        englishDefinition:
          'An n-to-2^n Decoder converts an n-bit binary code into 2^n mutually exclusive minterm output lines. An Encoder performs the inverse, compressing 2^n (or 10 for Decimal-to-BCD) input lines into n binary output bits.',
        hinglishExplanation:
          'Decoder n input bits se 2^n minterm lines mein se ek line active karta hai (jaise 3:8 decoder ya 7-segment display decoder). Encoder iska ulta hai (jaise 10:4 Decimal-to-BCD encoder).',
      },
      {
        term: 'PLA (Programmable Logic Array) vs PAL vs PROM',
        englishDefinition:
          'Programmable combinational ICs built from an AND array followed by an OR array: PROM has Fixed AND + Programmable OR; PAL has Programmable AND + Fixed OR; PLA has BOTH Programmable AND and Programmable OR arrays.',
        hinglishExplanation:
          'Teeno PLD devices AND-OR plane par bante hain: PROM mein AND fixed aur OR programmable; PAL mein AND programmable aur OR fixed; aur PLA mein DONO (AND aur OR) programmable hote hain.',
      },
    ],
    detailedContent: `### 1. Multiplexer (MUX) & Universal Logic Implementation
- **Relation**: \`n\` data inputs, \`m\` select lines → **\`n = 2^m\`** (e.g., 16:1 MUX has 4 select lines).
- **Advantages**: Simplifies logic design, minimizes IC package count, reduces cost & PCB complexity.
- **Implementing Boolean Functions with MUX**:
  - Any \`n\`-variable Boolean function can be implemented directly using a \`2^n : 1\` MUX (tie inputs to \`0/1\`), OR with a **\`2^{n-1} : 1\` MUX** using \`(n - 1)\` variables as select lines and feeding \`{0, 1, x, x'}\` into the data inputs!
- **Combinational Shifter**: A 4-bit combinational shifter (left/right shift) is built using **four 2-to-1 multiplexers** (1 MUX per output bit choosing left neighbor or right neighbor).
- **TDM Bit Rate**: A multiplexer combining \`k\` channels of rate \`R\` each outputs an aggregate bit rate of \`k × R\` (e.g., four 100-Kbps channels → **400 Kbps**, regardless of whether time slot is 1 bit or 2 bits!).

### 2. Demultiplexer, Decoder & Encoder
- **DEMUX**: \`1\` input, \`m\` select lines, \`n = 2^m\` outputs. Note: a **Decoder with an Enable input** acts directly as a **Demultiplexer**!
- **Decoder (\`n\` to \`2^n\`)**: Each output corresponds to one minterm. Real ICs like 74LS138 (3-to-8 decoder) have active-high/active-low enable pins (\`G1 = 1, G2A' = 0, G2B' = 0\`) and active-low outputs (only the selected output pin goes LOW while all others stay HIGH).
- **Seven-Segment Decoder**: Converts 4-bit BCD into 7 LED segment drives (a–g) — used in digital clocks, calculators, and **railway station time displays**!
- **Encoder**:
  - **Decimal-to-BCD Encoder**: **10 inputs → 4 outputs** (10 : 4).
  - **Priority Encoder**: Resolves simultaneous active inputs by outputting the binary code of the highest-priority active input (plus a Valid bit \`V\`).
- **Magnitude Comparator**: Compares two \`n\`-bit numbers \`A\` and \`B\` producing 3 outputs: \`A > B\`, \`A = B\`, \`A < B\`. (1-bit comparator: \`A=B\` is \`A ⊙ B\` XNOR, \`A>B\` is \`AB'\`, \`A<B\` is \`A'B\`).

### 3. Programmable Logic Devices (PROM, PAL, PLA) & ROM Sizing
- **ROM / PROM Size Formula**: A combinational circuit with \`n\` total input lines and \`m\` output lines requires a ROM/PROM of size **\`2^n × m\` bits**!
  - **PDF Example 1 (16-to-1 MUX in PROM)**: Inputs = \`16\` data lines + \`4\` select lines = **\`20\` inputs**; Outputs = **\`1\`**. PROM size = \`2^{20} × 1\` = **\`1M × 1\`**!
  - **PDF Example 2 (8-bit Adder/Subtractor in ROM)**: Inputs = \`8\` (A) + \`8\` (B) + \`1\` (Mode) + \`1\` (Carry-in) = **\`18\` inputs**; Outputs = \`8\` (Sum/Diff) + \`1\` (Carry-out) + \`1\` (2's comp Overflow) = **\`10\` outputs**. ROM size = **\`2^{18} × 10\`**!
- **PAL Programmable Interconnections**: For a PAL with \`N\` inputs (giving \`2N\` true + complemented lines into the AND array) and \`P\` product (AND) terms, the number of programmable fuses = \`2N × P\`. E.g., 8 inputs (\`16\` lines) and 16 AND gates → \`16 × 16 = 256\` programmable interconnections!`,
    keyPoints: [
      'MUX: n = 2^m inputs, m select lines, 1 output. DEMUX: 1 input, m select lines, n = 2^m outputs.',
      'A Decoder with an Enable pin functions identically to a Demultiplexer; a 7-segment decoder drives digital displays at railway stations.',
      'Decimal-to-BCD Encoder has 10 inputs and 4 outputs.',
      'PROM = Fixed AND, Programmable OR; PAL = Programmable AND, Fixed OR; PLA = Programmable AND & Programmable OR.',
      'ROM size for an n-input, m-output combinational circuit is strictly 2^n × m bits (e.g., 16:1 MUX needs 2^20 × 1 = 1M × 1 PROM).',
    ],
    formulas: [
      {
        name: 'ROM / PROM Size for Combinational Logic',
        formula: 'ROM Size = 2^(total inputs) × (total outputs)',
        variables: 'total inputs = address lines, total outputs = word width',
        derivationOrNote: 'ROM stores the entire truth table directly as a lookup table.',
        example: '16:1 MUX has 16 + 4 = 20 inputs, 1 output => 2^20 × 1 = 1M × 1.',
      },
      {
        name: 'Cascading Smaller MUXes to Build Larger MUX',
        formula: 'Number of k:1 MUXes to build N:1 MUX = ⌈(N - 1) / (k - 1)⌉',
        variables: 'N = target inputs, k = available MUX inputs',
        derivationOrNote: 'Each k:1 MUX reduces inputs by (k - 1) lines.',
        example: '16:1 MUX using 4:1 MUXes = (16 - 1)/(4 - 1) = 15/3 = 5 MUXes (4 in stage 1 + 1 in stage 2).',
      },
    ],
    tables: [
      {
        title: 'Comparison of Programmable Logic Devices (PROM vs PAL vs PLA)',
        headers: ['Device', 'AND Array', 'OR Array', 'Flexibility & Cost'],
        rows: [
          ['PROM', 'Fixed (Decoder)', 'Programmable', 'Implements full truth table; high fuse count'],
          ['PAL', 'Programmable', 'Fixed', 'Faster, cheaper, moderate flexibility'],
          ['PLA', 'Programmable', 'Programmable', 'Most flexible; shares product terms across outputs'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '4-to-1 Multiplexer & PLD AND-OR Architecture',
        caption: 'MUX selects 1 of 4 inputs via S1, S0; PLA programs both AND and OR planes',
        ascii: `I0 ──┐                       Inputs (A, A', B, B'...)
I1 ──┤   4:1 MUX                     │
I2 ──┤────────────► Y        +-------+-------+
I3 ──┘                       |   AND Array   | (Fixed in PROM; Prog in PAL/PLA)
        ▲    ▲               +-------+-------+
       S1   S0                       │ Product Terms
                             +-------+-------+
                             |   OR  Array   | (Fixed in PAL; Prog in PROM/PLA)
                             +-------+-------+
                                     │ Outputs`,
      },
    ],
    workedExamples: [
      {
        title: 'ROM Sizing for 8-Bit Adder-Subtractor (PDF Pattern)',
        problem:
          'Find the ROM size required to build an 8-bit adder/subtractor with mode control, carry input, carry output, and 2’s complement overflow.',
        steps: [
          'Count ALL input pins: Operand A (8) + Operand B (8) + Mode M (1) + Carry-in Cin (1) = 18 inputs.',
          'Count ALL output pins: Result S (8) + Carry-out Cout (1) + Overflow V (1) = 10 outputs.',
          'Apply ROM sizing formula: 2^18 × 10 bits.',
        ],
        finalAnswer: '2^18 × 10',
      },
      {
        title: 'TDM Multiplexer Aggregate Bit Rate (PDF Pattern)',
        problem: 'A multiplexer combines four 100-Kbps channels using a time slot of 2 bits. What is the output bit rate?',
        steps: [
          'Each of the 4 input channels generates 100,000 bits per second.',
          'By conservation of data rate in synchronous TDM, the output line must carry all 4 streams: 4 × 100 Kbps = 400 Kbps.',
          'Note: The 2-bit time slot determines the frame duration (8 bits / 400 Kbps = 20 μs), NOT the bit rate!',
        ],
        finalAnswer: '400 Kbps',
      },
    ],
    exceptionsAndSpecialCases: [
      'A 16-to-1 MUX implemented in PROM needs 20 address inputs (16 data + 4 select), NOT 4 inputs!',
      'Active-low output decoders (like 74138) pull ONLY the selected output pin LOW (0) while keeping all other 7 pins HIGH (1).',
    ],
    commonMisconceptions: [
      'Confusing PAL and PLA: remember "PAL = Programmable AND, fixed OR" (the L stands for Array Logic where only AND is programmable), while PLA programs BOTH.',
      'Multiplying the TDM bit rate by the time-slot size (2 bits) — slot size only changes frame size, not aggregate bit rate.',
    ],
    examTips: [
      'Memory trick for PLDs: alphabetically **P-A-L** has only **A**ND programmable; **P-R-O-M** has only **O**R programmable; **P-L-A** has **ALL** (both) programmable!',
      'For cascading MUXes, use (N - 1)/(k - 1) — works instantly for any power-of-2 sizes.',
    ],
    realWorldApplications: [
      'FPGA Look-Up Tables (LUTs) are essentially tiny configurable SRAM-based PROMs (e.g., 6-input LUT = 64×1 memory) combined with MUXes.',
      'Address decoders select which RAM chip or I/O port responds to a CPU memory address.',
    ],
    connectionsToOtherTopics: [
      'Decoders and MUXes directly build CPU Register Files, Bus Arbiters, and Control Units in Chapter 02.',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0241', 'ch01-q0243', 'ch01-q0245', 'ch01-q0248', 'ch01-q0251', 'ch01-q0261',
      'ch01-q0262', 'ch01-q0266', 'ch01-q0267', 'ch01-q0270', 'ch01-q0271', 'ch01-q0273',
      'ch01-q0274', 'ch01-q0281', 'ch01-q0284', 'ch01-q0285', 'ch01-q0286',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 01-05: SEQUENTIAL CIRCUITS (36 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-05',
    title: 'Latches, Flip-Flops, Characteristic/Excitation Tables & Race-Around Condition',
    summaryIntro:
      'Unlike combinational circuits, sequential circuits contain memory elements (latches and flip-flops) and feedback paths so their outputs depend on BOTH present inputs and past state history. Mastering SR, JK, D, and T flip-flops, excitation tables, and the race-around condition is essential for digital design.',
    definitions: [
      {
        term: 'Sequential Circuit',
        englishDefinition:
          'A digital circuit with memory elements whose output depends on both the present inputs and the previous state (history of past inputs).',
        hinglishExplanation:
          'Sequential circuit mein combinational logic ke saath memory (flip-flops) aur feedback hota hai, isliye iska output sirf present input par nahi balki pichhle state (past inputs) par bhi depend karta hai.',
      },
      {
        term: 'Flip-Flop (Bistable Multivibrator)',
        englishDefinition:
          'A 1-bit edge-triggered binary storage element having two stable states (Q = 0 and Q = 1) that changes state only at a clock transition (rising or falling edge).',
        hinglishExplanation:
          'Flip-Flop 1 bit data (0 ya 1) store karne wala basic memory element hai. Isey Bistable Multivibrator bhi kehte hain kyunki iske 2 permanent stable states hote hain. Latch level-triggered hota hai, jabki Flip-Flop edge-triggered.',
      },
      {
        term: 'Race-Around Condition',
        englishDefinition:
          'An uncontrolled repeated toggling of output Q in a level-triggered JK flip-flop when J = K = 1 and the clock pulse width (t_p) exceeds the flip-flop propagation delay (t_pd).',
        hinglishExplanation:
          'Level-triggered JK flip-flop mein jab J = K = 1 ho aur clock pulse ka duration propagation delay se zyada ho, toh ek hi clock pulse mein output baar-baar 0→1→0→1 toggle karne lagta hai — isey Race-Around Condition kehte hain. Isey Master-Slave JK ya Edge-Triggering se khatam kiya jaata hai.',
      },
    ],
    detailedContent: `### 1. Multivibrators & Latches vs Flip-Flops
- **Bistable Multivibrator**: **2 stable states** (0 and 1) → **Flip-Flop / Latch** (memory element).
- **Monostable Multivibrator (One-Shot)**: **1 stable state** and 1 quasi-stable state → pulse timer/delay.
- **Astable Multivibrator (Free-Running Oscillator)**: **0 stable states** and **2 quasi-stable states** → generates continuous square-wave **clock pulses**! (Trap in PDF \`ch01-q0302\`: Flip-Flop is Bistable, NOT Astable; Free-running oscillator is Astable, NOT Bistable!).
- **Latch vs Flip-Flop**:
  - **Latch** is **level-triggered** (transparent while clock/enable is active; used to hold/read multiple bytes of a row simultaneously).
  - **Flip-Flop** is **edge-triggered** (updates only on rising/positive edge \`↑\` or falling/negative edge \`↓\`).
- **Active-High NOR SR Latch**: \`S=0, R=0\` → Hold; \`S=1, R=0\` → Set (\`Q=1, Q'=0\`); \`S=0, R=1\` → Reset (\`Q=0, Q'=1\`); \`S=1, R=1\` → **Invalid/Forbidden** (both \`Q = Q' = 0\`!). (Active-low NAND SR latch has invalid state at \`S'=0, R'=0\` where both outputs become 1).

### 2. The Four Standard Flip-Flops (SR, JK, D, T)
1. **SR (Set-Reset) Flip-Flop**:
   - \`S=0, R=0\`: No change (\`Q_{n+1} = Q_n\`). \`S=0, R=1\`: Reset (\`0\`). \`S=1, R=0\`: Set (\`1\`). \`S=1, R=1\`: **Invalid/Indeterminate**.
   - Characteristic equation: \`Q_{n+1} = S + R'Q_n\` (with constraint \`SR = 0\`).
2. **JK Flip-Flop (Universal Flip-Flop)**:
   - Eliminates SR's invalid state! \`J=0, K=0\`: No change; \`J=0, K=1\`: Reset (\`0\`); \`J=1, K=0\`: Set (\`1\`); \`J=1, K=1\`: **Toggle** (\`Q_{n+1} = Q_n'\`).
   - Characteristic equation: \`Q_{n+1} = JQ_n' + K'Q_n\`.
   - **Conversions**: Connecting \`J = K = T\` turns JK into a **T Flip-Flop**! Connecting \`K = J' = D'\` turns JK into a **D Flip-Flop**!
3. **D (Data / Delay) Flip-Flop**:
   - Single input \`D\` (built from SR/JK with inverter between inputs). \`Q_{n+1} = D\` (transparently stores 1 if D=1, 0 if D=0).
   - **Free from race-around condition** and invalid states — ideal for registers and shift registers!
4. **T (Toggle) Flip-Flop**:
   - Single input \`T\`. If \`T = 0\`, output holds (\`Q_{n+1} = Q_n\`); if \`T = 1\`, output **toggles** (\`Q_{n+1} = Q_n'\`).
   - Characteristic equation: \`Q_{n+1} = T ⊕ Q_n = TQ_n' + T'Q_n\`. Basic building block of binary counters!

### 3. Eliminating the Race-Around Condition
Race-around occurs ONLY in a level-triggered JK flip-flop when \`J = K = 1\` and \`t_{pulse} > t_{pd}\`. Three cures:
1. Keep clock pulse width \`t_p < t_{pd}\` (hard in practice).
2. Use **Edge-Triggered JK Flip-Flop** (responds only during tiny rising/falling transition).
3. Use **Master-Slave JK Flip-Flop**: Two cascaded latches driven by complementary clocks (\`CLK\` for Master, \`CLK'\` for Slave). Master samples inputs when \`CLK = 1\`, Slave updates final output when \`CLK = 0\`, breaking the feedback loop completely!`,
    keyPoints: [
      'A Flip-Flop stores 1 bit of information and is a Bistable Multivibrator (2 stable states); an Astable Multivibrator has 2 quasi-stable states (0 stable) and acts as a clock generator.',
      'In JK Flip-Flop: J=K=0 is Hold (No Change), J=K=1 is Toggle (NOT D flip-flop!). Setting J = K converts JK into a T Flip-Flop.',
      'In a NOR SR latch, (S=0, R=1) sets Q=0, Q’=1 (or Q1=1, Q2=0 depending on pin labels), and (S=1, R=1) forces BOTH outputs to 0 (invalid state).',
      'Race-around condition in level-triggered JK flip-flop is eliminated by Master-Slave JK or Edge-Triggered JK; Clocked D flip-flop never suffers from race-around.',
      'Excitation tables map (Present State Q_n -> Next State Q_{n+1}) to required inputs (S,R / J,K / D / T) and are used to design synchronous counters.',
    ],
    formulas: [
      {
        name: 'Flip-Flop Characteristic Equations',
        formula: "SR: Q+ = S + R'Q (SR=0) | JK: Q+ = JQ' + K'Q | D: Q+ = D | T: Q+ = T ⊕ Q",
        variables: 'Q = present state Q(t), Q+ = next state Q(t+1)',
        derivationOrNote: 'Compact algebraic summary of next-state behavior for every flip-flop.',
        example: 'For JK with J=1, K=1: Q+ = 1·Q’ + 0·Q = Q’ (Toggle).',
      },
    ],
    tables: [
      {
        title: 'Master Excitation Table for SR, JK, D & T Flip-Flops',
        headers: ['Q(t)', 'Q(t+1)', 'S', 'R', 'J', 'K', 'D', 'T'],
        rows: [
          ['0', '0', '0', 'X', '0', 'X', '0', '0'],
          ['0', '1', '1', '0', '1', 'X', '1', '1'],
          ['1', '0', '0', '1', 'X', '1', '0', '1'],
          ['1', '1', 'X', '0', 'X', '0', '1', '0'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Master-Slave JK Flip-Flop Block Diagram',
        caption: 'Complementary clocks isolate Master from Slave, eliminating race-around',
        ascii: `J ──►+--------+   Qm   +--------+──► Q
     | Master |───────►| Slave  |
CLK ─┤►Latch  |   Qm'  | Latch  |
     |        |───────►|        |──► Q'
K ──►+--------+        +---+----+
       │                   ▲
       └───[NOT]───────────┘ (Inverted CLK)`,
      },
    ],
    workedExamples: [
      {
        title: 'Converting JK Flip-Flop to D and T Flip-Flops',
        problem: 'Show how to convert a JK flip-flop into (a) a T flip-flop and (b) a D flip-flop.',
        steps: [
          '(a) Compare Q+ = T ⊕ Q = TQ’ + T’Q with JK’s Q+ = JQ’ + K’Q.',
          'Matching coefficients of Q’ and Q gives J = T and K’ = T’ => K = T. So short J and K together as input T!',
          '(b) Compare Q+ = D = D(Q’ + Q) = DQ’ + DQ with Q+ = JQ’ + K’Q.',
          'Matching gives J = D and K’ = D => K = D’. Connect D directly to J and via a NOT gate to K!',
        ],
        finalAnswer: '(a) J = K = T | (b) J = D, K = D’',
      },
    ],
    exceptionsAndSpecialCases: [
      'A negative-level-triggered latch updates whenever CLK = 0 (LOW), whereas a negative-edge-triggered flip-flop updates ONLY on the 1 → 0 falling transition.',
      'Asynchronous Preset (PR) and Clear (CLR) inputs override the clock and J/K/D/T inputs immediately.',
    ],
    commonMisconceptions: [
      'Thinking J=K=1 makes a JK flip-flop act like a D flip-flop — FALSE! J=K=1 causes TOGGLE (like T=1), NOT D behavior.',
      'Thinking an SR flip-flop is NOT a memory element — SR, JK, D, and T flip-flops are ALL 1-bit memory elements.',
    ],
    examTips: [
      'Memorize the Excitation Table pattern for JK: 0→0 is (0,X), 0→1 is (1,X), 1→0 is (X,1), 1→1 is (X,0) — super symmetric ("0, 1, X, X" for J; "X, X, 1, 0" for K)!',
      'Whenever an MCQ asks "which flip-flop is free from race-around?", look for Master-Slave JK or Clocked D / Edge-Triggered FF.',
    ],
    realWorldApplications: [
      'D flip-flops build CPU pipeline registers, SRAM cells (cross-coupled inverters/latches), and synchronizers across clock domains.',
    ],
    connectionsToOtherTopics: [
      'Flip-flops are cascaded to build Shift Registers, Counters, and FSMs (next topic) and CPU Registers (Chapter 02).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0291', 'ch01-q0292', 'ch01-q0293', 'ch01-q0294', 'ch01-q0295', 'ch01-q0297',
      'ch01-q0298', 'ch01-q0299', 'ch01-q0300', 'ch01-q0302', 'ch01-q0303', 'ch01-q0304',
      'ch01-q0305', 'ch01-q0309', 'ch01-q0310', 'ch01-q0312', 'ch01-q0317', 'ch01-q0320',
      'ch01-q0322', 'ch01-q0323',
    ],
  },
  {
    subChapterId: '01-05',
    title: 'Registers, Counters (Ripple, Synchronous, Ring, Johnson) & Finite State Machines',
    summaryIntro:
      'Cascading flip-flops produces Registers (multi-bit storage & shifting), Counters (frequency division & timing), and Finite State Machines (Mealy/Moore control logic). High-frequency exam numericals include Mod-N flip-flop counts, cascaded frequency division, synchronous vs ripple delay, and Johnson/Ring counters.',
    definitions: [
      {
        term: 'Ripple (Asynchronous) Counter',
        englishDefinition:
          'A counter in which only the first flip-flop receives the external clock pulse, and each subsequent flip-flop is triggered by the output (Q or Q’) of the preceding flip-flop.',
        hinglishExplanation:
          'Ripple (Asynchronous) counter mein external clock sirf pehle flip-flop ko milti hai, aur baaki flip-flops pichhle flip-flop ke output se trigger hote hain. Simple hai, lekin delay add hota jaata hai (n × t_pd).',
      },
      {
        term: 'Synchronous Counter',
        englishDefinition:
          'A counter in which ALL flip-flops share a common (universal) external clock pulse simultaneously, so all state changes occur concurrently with total delay equal to just 1 flip-flop propagation delay (plus gate delay).',
        hinglishExplanation:
          'Synchronous counter mein saare flip-flops ko ek hi common clock ek saath milti hai! Isliye delay ripple nahi hota — chahe 2-bit ho ya 8-bit, output change time sirf 1 flip-flop ke delay ke barabar hota hai.',
      },
      {
        term: 'Johnson Counter (Twisted Ring / Switch-Tail Counter)',
        englishDefinition:
          'A shift-register counter in which the complemented output (Q’) of the last flip-flop is fed back to the D-input of the first flip-flop, yielding 2N distinct states for N flip-flops.',
        hinglishExplanation:
          'Normal Ring counter mein last stage ka Q first ke D mein jaata hai (N states), jabki Twisted Ring / Johnson counter mein last stage ka complement Q’ first ke D mein jaata hai — jisse 2N states milte hain!',
      },
      {
        term: 'Mealy vs Moore Finite State Machine (FSM)',
        englishDefinition:
          'A Moore machine’s output depends ONLY on the present state, whereas a Mealy machine’s output depends on BOTH the present state and the present external input.',
        hinglishExplanation:
          'Moore machine ka output sirf present state par depend karta hai (glitch-free, par zyada states lag sakte hain), jabki Mealy machine ka output present state + present input dono par depend karta hai (kam states, faster response).',
      },
    ],
    detailedContent: `### 1. Shift Registers (Data Storage & Movement)
An \`n\`-bit register consists of \`n\` D flip-flops sharing a common clock. Shift registers move bits left/right on each clock edge and come in 4 modes:
- **SISO** (Serial-In, Serial-Out): Loading takes \`n\` clocks, unloading takes \`n - 1\` clocks.
- **SIPO** (Serial-In, Parallel-Out): Converts serial stream (UART/USB) to parallel bus bytes.
- **PISO** (Parallel-In, Serial-Out): Converts parallel CPU bytes to serial transmission.
- **PIPO** (Parallel-In, Parallel-Out): Fastest (1 clock to load, 0 extra clocks to read).

### 2. Ripple vs Synchronous Counters & Mod-N Sizing
- An \`n\`-bit binary counter counts from **\`0\` to \`2^n - 1\`** (\`2^n\` states) and divides the input clock frequency by **\`2^n\`**.
- **Minimum Flip-Flops for a Mod-M Counter**: Must satisfy \`2^n ≥ M\` → **\`n = ⌈log_2(M)⌉\`**!
  - Example: Mod-264 or Mod-272 counter: \`2^8 = 256 < 264 ≤ 512 = 2^9\` → requires **9 flip-flops**!
- **Cascaded Counters (Frequency Division)**: Connecting Mod-\`M_1\`, Mod-\`M_2\`, Mod-\`M_3\` counters in series creates an overall Mod-\`(M_1 × M_2 × M_3)\` counter:
  - \`f_{out} = f_{in} / (M_1 × M_2 × M_3)\`.
- **Propagation Delay & Maximum Clock Frequency**:
  - **Ripple Counter** (\`n\` FFs): Worst-case settling delay \`= n × t_{pd}\`; \`f_{max} = 1 / (n · t_{pd})\`.
  - **Synchronous Counter** (\`n\` FFs): Settling delay \`= t_{pd}\` (independent of \`n\` if gate delay neglected!); e.g., a 2-bit synchronous counter with \`t_{pd} = 25 ns\` takes only **25 ns** to change state!
- **Up vs Down Ripple Counter**:
  - Negative-edge triggered FFs: connecting \`Q → CLK_{next}\` gives an **UP** counter; connecting \`Q' → CLK_{next}\` gives a **DOWN** counter. (Opposite for positive-edge triggered FFs!).

### 3. Ring Counter, Johnson Counter & Ring Oscillator
- **N-Bit Ring Counter**: Last \`Q\` fed back to first \`D\`. Cycles through **\`N\` states** (e.g., \`1000 → 0100 → 0010 → 0001\`). Unused states = \`2^N - N\`. Frequency division = \`f_{in} / N\`.
- **N-Bit Johnson (Twisted Ring) Counter**: Last \`Q'\` fed back to first \`D\`. Cycles through **\`2N\` states** (e.g., for \`N=4\`: \`0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001\`). Unused states = \`2^N - 2N\`. Frequency division = \`f_{in} / (2N)\`.
- **Ring Oscillator**: An **odd number \`N\`** of NOT gates (inverters) connected in a closed loop! Each full oscillation period requires signals to traverse the loop twice (once rising, once falling):
  - \`T = 2 · N · t_{pd}\` → **\`f = 1 / (2 · N · t_{pd})\`**.
  - Example (\`ch01-q0290\`): 5 inverters each with \`t_{pd} = 1000 ps = 1 ns\` → \`T = 2 × 5 × 1 ns = 10 ns\` → \`f = 1 / 10 ns = 100 MHz\`!

### 4. Finite State Machine (FSM) State Table Sizing
For a sequential circuit with **\`m\` flip-flops** (state variables) and **\`n\` external inputs** (and ignoring output columns or counting standard Present State + Inputs + Next State):
- Present State columns = \`m\`; Input columns = \`n\`; Next State columns = \`m\` → total state-transition columns = **\`2m + n\`**! (Directly tested in PDF \`ch01-q0321\`!).`,
    keyPoints: [
      'Minimum flip-flops for a Mod-M counter is ceil(log2(M)) — both Mod-264 and Mod-272 require 9 flip-flops (since 2^8 = 256 < M <= 512).',
      'Cascaded counters multiply their moduli: MOD-3 × MOD-4 × MOD-5 = MOD-60, so a 12 MHz clock yields 12 MHz / 60 = 200 kHz.',
      'Synchronous counter settling time is just 1 flip-flop delay (t_pd), whereas an n-bit ripple counter takes n × t_pd.',
      'An N-bit Ring counter has N states (Q -> D); an N-bit Johnson (Twisted Ring) counter has 2N states (Q’ -> D).',
      'Ring oscillator frequency with N (odd) inverters is f = 1 / (2 × N × t_pd).',
    ],
    formulas: [
      {
        name: 'Cascaded Counter Output Frequency',
        formula: 'f_out = f_in / (M₁ × M₂ × ... × M_k)',
        variables: 'M_i = modulus of stage i, f_in = input clock frequency',
        derivationOrNote: 'Each stage divides frequency by its modulus M_i.',
        example: '12 MHz through MOD-3, MOD-4, MOD-5 => 12 MHz / 60 = 200 kHz.',
      },
      {
        name: 'Flip-Flops Required for Mod-M Counter',
        formula: 'n = ⌈log₂(M)⌉',
        variables: 'M = number of distinct counter states',
        derivationOrNote: 'Smallest integer n such that 2^n ≥ M.',
        example: 'Mod-272 => 2^8 = 256 < 272 ≤ 512 = 2^9 => n = 9.',
      },
      {
        name: 'Ring Oscillator Fundamental Frequency',
        formula: 'f = 1 / (2 · N · t_pd)',
        variables: 'N = odd number of inverters, t_pd = propagation delay per inverter',
        derivationOrNote: 'Signal must travel through all N inverters twice (HIGH phase + LOW phase) per full cycle.',
        example: 'N = 5 inverters, t_pd = 1000 ps (1 ns) => f = 1 / (10 ns) = 100 MHz.',
      },
    ],
    tables: [
      {
        title: 'Counter Comparison: Ripple vs Synchronous vs Ring vs Johnson',
        headers: ['Counter Type', 'Clocking', 'Modulus (N FFs)', 'Unused States', 'Worst Delay'],
        rows: [
          ['Ripple (Async)', 'External to FF0 only', '2^N', '0', 'N × t_pd'],
          ['Synchronous', 'Universal clock to all', '2^N (or custom M)', '2^N - M', 't_pd (+ gate)'],
          ['Ring Counter', 'Universal clock', 'N', '2^N - N', 't_pd'],
          ['Johnson (Twisted)', 'Universal clock', '2N', '2^N - 2N', 't_pd'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '3-Bit Twisted Ring (Johnson) Counter',
        caption: 'Q2’ feeds back to D0, producing 2×3 = 6 states: 000->100->110->111->011->001',
        ascii: `    ┌───────────────────────────────────────────────┐
    │                                               │
    ▼   +------+    +------+    +------+            │
    └──►|D   Q0|───►|D   Q1|───►|D   Q2|            │
        | FF0  |    | FF1  |    | FF2  |            │
CLK ───►|>     |───►|>     |───►|>  Q2'|────────────┘
        +------+    +------+    +------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Cascaded Counter Frequency Division (PDF Pattern)',
        problem:
          'A 12 MHz clock is applied to cascaded MOD-3, MOD-4, and MOD-5 counters. Find the lowest output frequency.',
        steps: [
          'Total overall modulus = 3 × 4 × 5 = 60.',
          'Output frequency f_out = 12 MHz / 60 = 0.2 MHz.',
          'Convert to kHz: 0.2 × 1000 kHz = 200 kHz.',
        ],
        finalAnswer: '200 kHz',
      },
      {
        title: 'Tracing a 3-Bit Synchronous T Flip-Flop Counter',
        problem:
          'Given 3 T flip-flops (Q2, Q1, Q0) with T0 = 1, T1 = Q0, T2 = Q1·Q0, starting at 000, trace the first 4 clock pulses.',
        steps: [
          'Initial: Q2Q1Q0 = 000 => T2=0, T1=0, T0=1 -> Next state = 001.',
          'From 001: T2=0, T1=1, T0=1 -> Q1 and Q0 toggle -> Next state = 010.',
          'From 010: T2=0, T1=0, T0=1 -> Next state = 011.',
          'From 011: T2=1, T1=1, T0=1 -> All three toggle -> Next state = 100 (standard 3-bit synchronous UP counter!).',
        ],
        finalAnswer: '000 → 001 → 010 → 011 → 100',
      },
    ],
    exceptionsAndSpecialCases: [
      'A ring oscillator MUST have an ODD number of inverters (3, 5, 7, ...) to oscillate — an even number latches into a static stable state!',
      'A BCD (Decade) counter is a Mod-10 counter using 4 flip-flops (states 0000 to 1001; 6 states 1010–1111 are skipped).',
    ],
    commonMisconceptions: [
      'Adding flip-flop delays for a synchronous counter — in a synchronous counter, all flip-flops are clocked simultaneously, so output delay is just 1 × t_pd (not n × t_pd)!',
      'Saying an N-bit Johnson counter has N states — Ring has N states, Johnson (Twisted Ring) has 2N states!',
    ],
    examTips: [
      'Check whether the counter is Asynchronous/Ripple (delay = n × t_pd) or Synchronous (delay = 1 × t_pd) before multiplying!',
      'For state table column questions: m flip-flops + n inputs => Present State (m) + Input (n) + Next State (m) = 2m + n columns.',
    ],
    realWorldApplications: [
      'Program Counters (PC), PLL frequency dividers, hardware watchdog timers, and finite-state hardwired CPU Control Units.',
    ],
    connectionsToOtherTopics: [
      'Directly builds CPU Registers, Program Counters, and Hardwired Control Units in Chapter 02.',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0287', 'ch01-q0288', 'ch01-q0289', 'ch01-q0290', 'ch01-q0296', 'ch01-q0301',
      'ch01-q0307', 'ch01-q0308', 'ch01-q0313', 'ch01-q0314', 'ch01-q0315', 'ch01-q0318',
      'ch01-q0319', 'ch01-q0321',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 01-06: SETS (4 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-06',
    title: 'Set Theory, Set Operations, Cardinality Inequalities & Inclusion-Exclusion',
    summaryIntro:
      'Set theory is the universal language of discrete mathematics, relational databases, and formal automata. This topic covers sets, power sets, set difference & symmetric difference properties, cardinality inequalities, and the Principle of Inclusion-Exclusion.',
    definitions: [
      {
        term: 'Set & Power Set P(A)',
        englishDefinition:
          'A set is an unordered collection of distinct objects (elements). The Power Set P(A) is the set of all subsets of A (including ∅ and A itself), having cardinality |P(A)| = 2^|A|.',
        hinglishExplanation:
          'Set distinct elements ka unordered collection hota hai. Kisi set A ke sabhi possible subsets ke collection ko Power Set P(A) kehte hain, aur agar A mein n elements hain toh P(A) mein 2^n subsets hote hain.',
      },
      {
        term: 'Set Difference (A - B) & Symmetric Difference (A ⊕ B)',
        englishDefinition:
          'A - B = {x : x ∈ A and x ∉ B}. The Symmetric Difference A ⊕ B = (A - B) ∪ (B - A) = (A ∪ B) - (A ∩ B) contains elements belonging to exactly one of A or B.',
        hinglishExplanation:
          'A - B mein wo elements aate hain jo A mein hon par B mein na hon. Symmetric Difference A ⊕ B mein wo elements aate hain jo sirf A ya sirf B mein hon (common intersection hat jaata hai — bilkul XOR ki tarah!).',
      },
    ],
    detailedContent: `### 1. Algebraic Properties of Set Operations
- **Union (\`∪\`) & Intersection (\`∩\`)**: Commutative, Associative, Idempotent, Distributive over each other, and obey De Morgan's Laws: \`(A ∪ B)' = A' ∩ B'\` and \`(A ∩ B)' = A' ∪ B'\`.
- **Symmetric Difference (\`⊕\` or \`Δ\`)**: Commutative (\`A ⊕ B = B ⊕ A\`) AND Associative (\`(A ⊕ B) ⊕ C = A ⊕ (B ⊕ C)\`), with identity \`∅\` and self-inverse \`A ⊕ A = ∅\`.
- **Set Difference (\`-\`)**:
  - **Non-Commutative**: \`A - B ≠ B - A\` in general. Moreover, \`(A - B) ∩ (B - A) = ∅\` ALWAYS (they are completely disjoint!).
  - **Mathematically Non-Associative**: \`(A - B) - C = A - (B ∪ C)\`, whereas \`A - (B - C) = (A - B) ∪ (A ∩ C)\`. *(Note: Always check exact question context — mathematically \`-\` is non-commutative and non-associative; see exam tip below for a known legacy MCQ key note!)*

### 2. Fundamental Cardinality Chain Inequality
For ANY two finite sets \`A\` and \`B\` in a universal set \`U\`, their subsets nest cleanly as \`(A - B) ⊆ (A ⊕ B) ⊆ (A ∪ B)\`, yielding the exact cardinality chain tested in the PDF (\`ch01-q0325\`):
**\`|A - B| ≤ |A ⊕ B| ≤ |A ∪ B| ≤ |A| + |B|\`**
- Why?
  1. \`|A ⊕ B| = |A - B| + |B - A| ≥ |A - B|\`.
  2. \`|A ∪ B| = |A ⊕ B| + |A ∩ B| ≥ |A ⊕ B|\`.
  3. \`|A ∪ B| = |A| + |B| - |A ∩ B| ≤ |A| + |B|\`.

### 3. Principle of Inclusion-Exclusion (PIE)
- **2 Sets**: \`|A ∪ B| = |A| + |B| - |A ∩ B|\`.
- **3 Sets**: \`|A ∪ B ∪ C| = |A| + |B| + |C| - |A ∩ B| - |B ∩ C| - |A ∩ C| + |A ∩ B ∩ C|\`.
- **Divisibility Counting**: Number of positive integers \`≤ N\` divisible by \`k\` is \`⌊N / k⌋\`. For multiples of \`a\` OR \`b\`, subtract multiples of \`lcm(a, b)\` so common multiples aren't double-counted!`,
    keyPoints: [
      'Cardinality of Power Set P(A) is 2^|A|; always includes the empty set ∅ and A itself.',
      'Universal cardinality chain: |A - B| ≤ |A ⊕ B| ≤ |A ∪ B| ≤ |A| + |B|.',
      '(A - B) and (B - A) are always disjoint: (A - B) ∩ (B - A) = ∅.',
      'Principle of Inclusion-Exclusion: |A ∪ B| = |A| + |B| - |A ∩ B|; count of multiples of k up to N is floor(N/k).',
      'Symmetric difference (⊕) is both commutative and associative; set difference (-) is non-commutative.',
    ],
    formulas: [
      {
        name: 'Principle of Inclusion-Exclusion (2 & 3 Sets)',
        formula: '|A ∪ B| = |A| + |B| - |A ∩ B|',
        variables: 'A, B = finite sets',
        derivationOrNote: 'Subtracts the intersection once because elements in A ∩ B were counted in both |A| and |B|.',
        example: 'Multiples of 3 (≤100) = 33; multiples of 5 (<100) = 19; multiples of 15 (<100) = 6 => |R ∪ S| = 33 + 19 - 6 = 46.',
      },
      {
        name: 'Cardinality Inequality Chain',
        formula: '|A - B| ≤ |A ⊕ B| ≤ |A ∪ B| ≤ |A| + |B|',
        variables: 'A, B = finite sets in universal set U',
        derivationOrNote: 'Follows directly from (A - B) ⊆ (A ⊕ B) ⊆ (A ∪ B) and |A ∩ B| ≥ 0.',
        example: 'If A={1,2}, B={2,3}: |A-B|=1 ≤ |A⊕B|=2 ≤ |A∪B|=3 ≤ |A|+|B|=4.',
      },
    ],
    tables: [
      {
        title: 'Properties of Set Operations',
        headers: ['Operation', 'Commutative?', 'Associative?', 'Identity Element'],
        rows: [
          ['Union (∪)', 'Yes', 'Yes', '∅'],
          ['Intersection (∩)', 'Yes', 'Yes', 'U (Universal Set)'],
          ['Symmetric Diff (⊕)', 'Yes', 'Yes', '∅'],
          ['Difference (-)', 'No', 'No (counterexample: ({1,2}-{2})-{2} ≠ {1,2}-({2}-{2}))', 'None (right identity ∅)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Counting Multiples Using Set Bounds & Inclusion-Exclusion (PDF Pattern)',
        problem:
          'Let R = {x ∈ N : x is a multiple of 3 and x ≤ 100} and S = {x ∈ N : x is a multiple of 5 and x < 100}. Find |R|, |S|, |R ∩ S|, and |R - S| + |S - R| (symmetric difference) and |R ∪ S|.',
        steps: [
          '|R| = ⌊100 / 3⌋ = 33 (3, 6, ..., 99).',
          'Watch strict inequality x < 100 for S! Multiples of 5 strictly less than 100 are 5, 10, ..., 95 => |S| = 19 (100 is excluded!).',
          'R ∩ S = multiples of lcm(3,5) = 15 with x < 100: {15, 30, 45, 60, 75, 90} => |R ∩ S| = 6.',
          '|R ∪ S| = 33 + 19 - 6 = 46. |R ⊕ S| = (33 - 6) + (19 - 6) = 27 + 13 = 40. (And |R × S| = 33 × 19 = 627).',
        ],
        finalAnswer: '|R|=33, |S|=19, |R∩S|=6, |R∪S|=46, |R⊕S|=40',
      },
    ],
    exceptionsAndSpecialCases: [
      'Always check strict (< 100) vs inclusive (≤ 100) inequality bounds in set-builder notation — missing the boundary value 100 changes |S| from 20 to 19!',
      'Power set of the empty set: P(∅) = {∅}, so |P(∅)| = 2^0 = 1 (not 0!), and |P(P(∅))| = 2^1 = 2.',
    ],
    commonMisconceptions: [
      'Assuming |A ∪ B| = |A| + |B| without subtracting |A ∩ B| (only true when A and B are disjoint).',
      'Thinking set difference is associative — mathematically ({1,2} - {2}) - {2} = {1}, whereas {1,2} - ({2} - {2}) = {1,2}.',
    ],
    examTips: [
      'In ch01-q0325, test with a tiny example A = {1, 2}, B = {2, 3} -> values 1, 2, 3, 4 make the inequality chain unmistakable in 5 seconds!',
      'Watch out for relational algebra set-difference questions: R - S removes common tuples from R and is strictly non-commutative.',
    ],
    realWorldApplications: [
      'SQL set operators (UNION, INTERSECT, EXCEPT/MINUS) and Python sets directly implement set algebra.',
    ],
    connectionsToOtherTopics: [
      'Sets form the domain for Relations & Functions (Topic 01-07), Relational Algebra in DBMS (Ch 07), and Regular Languages in TOC.',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: ['ch01-q0324', 'ch01-q0325', 'ch01-q0326', 'ch01-q0327'],
  },

  // =========================================================================
  // SUBCHAPTER 01-07: RELATIONS AND FUNCTIONS (16 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-07',
    title: 'Binary Relations, Properties, Closures, Equivalence Relations & POSETs',
    summaryIntro:
      'Binary relations formalize connections between objects — from equivalence classes and partitions (Bell & Stirling numbers) to partial orders (POSETs & Hasse diagrams) and fuzzy relations. This topic covers every counting formula and closure problem frequently asked in CS exams.',
    definitions: [
      {
        term: 'Binary Relation on Set A',
        englishDefinition:
          'Any subset R of the Cartesian product A × A. If |A| = n, then |A × A| = n² and there are 2^(n²) possible binary relations on A.',
        hinglishExplanation:
          'Set A par koi bhi relation R, Cartesian product A × A ka ek subset hota hai. Agar A mein n elements hain toh A × A mein n² ordered pairs honge, isliye total 2^(n²) relations ban sakte hain.',
      },
      {
        term: 'Equivalence Relation',
        englishDefinition:
          'A binary relation R on set A that is simultaneously Reflexive, Symmetric, and Transitive. Every equivalence relation partitions A into disjoint non-empty equivalence classes.',
        hinglishExplanation:
          'Jo relation Reflexive (khud se linked), Symmetric (agar a→b toh b→a), aur Transitive (a→b aur b→c toh a→c) teeno ho, usey Equivalence Relation kehte hain. Har equivalence relation set ko disjoint partitions (equivalence classes) mein baant deta hai.',
      },
      {
        term: 'Partial Order (POSET) & Total Order (Chain)',
        englishDefinition:
          'A relation R on A that is Reflexive, Antisymmetric, and Transitive is a Partial Order, making (A, R) a POSET. If every pair of elements is comparable (either aRb or bRa), it is a Total Order (Chain).',
        hinglishExplanation:
          'Reflexive + Antisymmetric + Transitive relation ko Partial Order (POSET) kehte hain (jaise divisibility "|"). Agar POSET ke har do elements aapas mein comparable hon (jaise {2, 6, 24} jahan 2|6|24), toh usey Total Order ya Chain kehte hain.',
      },
      {
        term: 'Fuzzy Set & Fuzzy Relation',
        englishDefinition:
          'A generalization of classical sets where each element x has a membership grade μ_A(x) ∈ [0, 1]. Its complement has membership μ_{~A}(x) = 1 - μ_A(x).',
        hinglishExplanation:
          'Classical set mein element ya toh andar (1) hota hai ya bahar (0), lekin Fuzzy Set mein membership 0 se 1 ke beech kuch bhi ho sakti hai (jaise 0.7). Fuzzy complement nikalne ke liye har element ka 1 - μ(x) kar dete hain.',
      },
    ],
    detailedContent: `### 1. Core Properties of a Relation R on Set A (|A| = n)
- **Reflexive**: \`∀a ∈ A, (a, a) ∈ R\`. Count = \`2^{n^2 - n}\`. (For \`n = 5\`: \`2^{25 - 5} = 2^{20}\`! Note: Union \`R_1 ∪ R_2\` and Intersection \`R_1 ∩ R_2\` of two reflexive relations are **BOTH reflexive**!).
- **Irreflexive**: \`∀a ∈ A, (a, a) ∉ R\`. Count = \`2^{n^2 - n}\`.
- **Symmetric**: \`(a, b) ∈ R ⇒ (b, a) ∈ R\`. Count = \`2^{n(n+1)/2}\`.
- **Antisymmetric**: \`(a, b) ∈ R ∧ (b, a) ∈ R ⇒ a = b\`. Count = \`2^n · 3^{n(n-1)/2}\`.
- **Asymmetric**: \`(a, b) ∈ R ⇒ (b, a) ∉ R\` (implies irreflexive + antisymmetric). Count = \`3^{n(n-1)/2}\`.
- **Transitive**: \`(a, b) ∈ R ∧ (b, c) ∈ R ⇒ (a, c) ∈ R\`.
- **Counterexample from PDF (\`ch01-q0336\`)**: \`(x, y) R (u, v)\` iff \`x < u ∧ y > v\`. Because \`x < x\` is false, \`R\` is **NOT reflexive**, so it is **neither a partial order nor an equivalence relation**!

### 2. Closures & Minimum Pairs to Add
The **equivalence closure** of \`R\` is the smallest equivalence relation containing \`R\` (apply reflexive, symmetric, then transitive closures!).
- **Classic PDF Problem (\`ch01-q0331\`)**: On \`A = {1, 2, 3}\`, given \`R = {(1,2), (2,3)}\`:
  - Reflexive needs: \`(1,1), (2,2), (3,3)\` (3 pairs).
  - Symmetric needs: \`(2,1), (3,2)\` (2 pairs).
  - Transitive needs: from \`(1,2),(2,3)\` → \`(1,3)\`; from \`(3,2),(2,1)\` → \`(3,1)\` (2 pairs).
  - Total added = \`3 + 2 + 2 = 7\` pairs (yielding the universal relation of all 9 pairs!).

### 3. Counting Equivalence Relations: Bell Numbers & Stirling Numbers
Because equivalence relations on \`n\` elements are in **1-to-1 bijection with partitions** of an \`n\`-element set:
- **Total Equivalence Relations = Bell Number \`B_n\`**:
  - \`B_0 = 1, B_1 = 1, B_2 = 2, B_3 = 5, B_4 = 15, B_5 = 52\`.
  - Thus on \`{1, 2, 3, 4}\`, there are exactly **15** equivalence relations!
- **Equivalence Relations with Exactly \`k\` Classes = Stirling Number of the 2nd Kind \`S(n, k)\`**:
  - Recurrence: \`S(n, k) = k · S(n - 1, k) + S(n - 1, k - 1)\` with \`S(n, 1) = S(n, n) = 1\`.
  - **PDF Example (\`ch01-q0337\`)**: 5 elements into 3 equivalence classes → partition shapes are \`(3, 1, 1)\` or \`(2, 2, 1)\`:
    - Shape \`(3,1,1)\`: \`C(5, 3) = 10\` ways.
    - Shape \`(2,2,1)\`: \`[C(5, 2) × C(3, 2)] / 2! = (10 × 3) / 2 = 15\` ways.
    - Total = \`10 + 15 = 25\` (\`S(5, 3) = 25\`)!

### 4. POSETs, Hasse Diagrams & Fuzzy Relation Composition
- **Hasse Diagram**: Visual representation of a finite POSET with all self-loops (reflexivity) and transitive edges removed, and edges oriented upward.
- **Total Order (Chain)** under divisibility \`|\`: Every element must divide the next! \`{2, 6, 24}\` is totally ordered since \`2 | 6\` and \`6 | 24\`.
- **Fuzzy Complement**: Given \`U = {1..7}\` and \`A = {(3, 0.7), (5, 1), (6, 0.8)}\` (unlisted elements have membership \`0\`), \`~A\` has \`1 - μ\`: \`{(1,1), (2,1), (3,0.3), (4,1), (5,0 — omitted), (6,0.2), (7,1)}\`.
- **Fuzzy Relation Composition (\`R ∘ S\`)**:
  - **Max-Min Composition**: \`T_{ik} = max_j (min(R_{ij}, S_{jk}))\`.
  - **Max-Product Composition**: \`T_{ik} = max_j (R_{ij} × S_{jk})\`.`,
    keyPoints: [
      'On a set of n elements: Total relations = 2^(n²), Reflexive = 2^(n² - n), Symmetric = 2^(n(n+1)/2).',
      'Both Union (R1 ∪ R2) and Intersection (R1 ∩ R2) of reflexive relations remain reflexive.',
      'Total equivalence relations on n elements = Bell number B_n (B_1=1, B_2=2, B_3=5, B_4=15, B_5=52).',
      'Equivalence relations with exactly k classes = Stirling number S(n, k) (e.g., S(5, 3) = 25).',
      'A POSET is Reflexive + Antisymmetric + Transitive; a subset where every pair is comparable is a Totally Ordered Set (Chain).',
    ],
    formulas: [
      {
        name: 'Counting Binary Relations on n Elements',
        formula: 'Total = 2^(n²) | Reflexive = 2^(n² - n) | Symmetric = 2^(n(n+1)/2)',
        variables: 'n = |A|',
        derivationOrNote: 'Matrix representation has n diagonal entries and n(n-1) off-diagonal entries.',
        example: 'For n = 5, reflexive relations = 2^(25-5) = 2^20.',
      },
      {
        name: 'Stirling Number of Second Kind (Partitions into k Classes)',
        formula: 'S(n, k) = k · S(n-1, k) + S(n-1, k-1)',
        variables: 'n = elements, k = non-empty equivalence classes',
        derivationOrNote: 'Bell number B_n = Σ_{k=1}^n S(n, k).',
        example: 'S(5, 3) = 10 + 15 = 25; B_4 = 1 + 7 + 6 + 1 = 15.',
      },
      {
        name: 'Fuzzy Relation Max-Min & Max-Product Composition',
        formula: 'Max-Min: T_ik = max_j min(R_ij, S_jk)  |  Max-Product: T_ik = max_j (R_ij · S_jk)',
        variables: 'R (m×p), S (p×q) fuzzy relation matrices',
        derivationOrNote: 'Analogous to matrix multiplication replacing (+, ×) with (max, min) or (max, ×).',
        example: 'Row [0.8, 0.4] · Col [0.9, 0.6]^T under Max-Product = max(0.72, 0.24) = 0.72.',
      },
    ],
    tables: [
      {
        title: 'Closure Under Set Operations for Relation Properties',
        headers: ['Property', 'R1 ∪ R2', 'R1 ∩ R2', 'R1 - R2'],
        rows: [
          ['Reflexive', 'Yes', 'Yes', 'No'],
          ['Symmetric', 'Yes', 'Yes', 'Yes'],
          ['Antisymmetric', 'No', 'Yes', 'Yes'],
          ['Transitive', 'No', 'Yes', 'No'],
          ['Equivalence', 'No (need transitive closure)', 'Yes', 'No'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Hasse Diagram of Divisibility POSET on {1, 2, 3, 6, 12}',
        caption: 'No self-loops, no transitive edges (e.g. 1->6 omitted); {1, 2, 6, 12} is a Chain',
        ascii: `        12
         |
         6
        / \\
       2   3
        \\ /
         1`,
      },
    ],
    workedExamples: [
      {
        title: 'Equivalence Closure Minimum Additions (PDF Pattern)',
        problem: 'For R = {(1, 2), (2, 3)} on {1, 2, 3}, find the minimum pairs to add to make R an equivalence relation.',
        steps: [
          'Reflexivity requires (1,1), (2,2), (3,3) -> +3 pairs.',
          'Symmetry requires (2,1) for (1,2) and (3,2) for (2,3) -> +2 pairs.',
          'Transitivity on (1,2),(2,3) requires (1,3), and on (3,2),(2,1) requires (3,1) -> +2 pairs.',
          'Total added = 3 + 2 + 2 = 7 pairs (all 9 pairs of {1,2,3}×{1,2,3} are now present).',
        ],
        finalAnswer: '7 ordered pairs',
      },
      {
        title: 'Max-Product Fuzzy Composition (PDF Pattern)',
        problem: 'Given R = [[0.7, 0.5], [0.8, 0.4]] and S = [[0.9, 0.6, 0.2], [0.1, 0.7, 0.5]], find row 2 of Max-Product composition T = R ∘ S.',
        steps: [
          'T[2,1] = max(0.8×0.9, 0.4×0.1) = max(0.72, 0.04) = 0.72.',
          'T[2,2] = max(0.8×0.6, 0.4×0.7) = max(0.48, 0.28) = 0.48.',
          'T[2,3] = max(0.8×0.2, 0.4×0.5) = max(0.16, 0.20) = 0.20.',
        ],
        finalAnswer: 'Row 2 of T = [0.72, 0.48, 0.20]',
      },
    ],
    exceptionsAndSpecialCases: [
      'A relation can be BOTH symmetric AND antisymmetric at the same time — namely any subset of the identity relation {(a,a)}!',
      'The union of two equivalence relations is NOT necessarily an equivalence relation (transitivity can break), though their intersection ALWAYS is.',
    ],
    commonMisconceptions: [
      'Thinking "not symmetric" means "antisymmetric" — false! They are independent properties.',
      'Confusing B_4 (15 total equivalence relations on 4 elements) with 4! (24 permutations).',
    ],
    examTips: [
      'Memorize Bell numbers B_1..B_5 = {1, 2, 5, 15, 52} — saves 2 full minutes in GATE/BPSC exams!',
      'Quick POSET check: if strict inequality (< or >) is used, it fails reflexivity immediately => NOT a POSET and NOT an equivalence relation.',
    ],
    realWorldApplications: [
      'POSETs model task dependency graphs and topological scheduling; Equivalence classes power Union-Find (Disjoint Set Union) algorithms and DFA state minimization.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Functions (next topic), Graph Theory DAGs (Topic 01-10), and DBMS Relational Model (Ch 07).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0330', 'ch01-q0331', 'ch01-q0333', 'ch01-q0335', 'ch01-q0336', 'ch01-q0337',
      'ch01-q0338', 'ch01-q0341', 'ch01-q0342',
    ],
  },
  {
    subChapterId: '01-07',
    title: 'Functions, Bijections, Invertibility, Pigeonhole Principle & Relational Algebra Mapping',
    summaryIntro:
      'A function is a special binary relation mapping every input in its domain to exactly one output in its codomain. This topic covers injective/surjective/bijective functions, invertibility, range calculation, the Pigeonhole Principle, and the mathematical connection to DBMS Relational Algebra.',
    definitions: [
      {
        term: 'Injective (One-to-One), Surjective (Onto) & Bijective Functions',
        englishDefinition:
          'A function f: A → B is Injective if f(x1) = f(x2) ⇒ x1 = x2; Surjective if Range(f) = B (every y ∈ B has a pre-image); Bijective if it is both Injective and Surjective.',
        hinglishExplanation:
          'One-to-one (Injective) mein alag inputs ka output hamesha alag hota hai. Onto (Surjective) mein codomain ka koi bhi element khali nahi bachta. Dono hone par function Bijective kehlata hai — aur SIRF Bijective function hi invertible hota hai!',
      },
      {
        term: 'Pigeonhole Principle',
        englishDefinition:
          'If n items (pigeons) are placed into m containers (pigeonholes) with n > m, then at least one container must hold at least ⌈n / m⌉ items.',
        hinglishExplanation:
          'Agar m boxes mein m se zyada cheezein (n > m) rakhi jaayein, toh kam se kam ek box mein ⌈n/m⌉ ya usse zyada cheezein zaroor hongi. Hashing collisions aur counting proofs ka yeh basic principle hai.',
      },
      {
        term: 'Relational Algebra Cardinality & Degree',
        englishDefinition:
          'In the relational database model, a Relation (table) has Cardinality equal to its number of Tuples (rows) and Degree (arity) equal to its number of Attributes (columns).',
        hinglishExplanation:
          'DBMS mein ek table ek mathematical relation hoti hai: rows (tuples) ki ginti ko Cardinality kehte hain aur columns (attributes) ki ginti ko Degree kehte hain.',
      },
    ],
    detailedContent: `### 1. Function Counting Formulas (|A| = m, |B| = n)
- **Total functions** \`f: A → B\`: **\`n^m\`**.
- **Injective (One-to-One) functions**: \`P(n, m) = n! / (n - m)!\` (if \`m ≤ n\`; \`0\` if \`m > n\`).
- **Bijective functions**: \`n!\` (exists ONLY when \`m = n\`).
- **Surjective (Onto) functions** (by Inclusion-Exclusion): \`Σ_{k=0}^n (-1)^k C(n, k)(n - k)^m\` (exists ONLY when \`m ≥ n\`).
- **Invertibility Theorem**: A function \`f: A → B\` has a two-sided inverse \`f^{-1}: B → A\` **if and only if \`f\` is Bijective (both one-to-one and onto)**!

### 2. Finding Range of Real & Discrete Functions
- **Discrete ordered-pair function**: For \`f = {(4, 8), (9, 2), (-3, -4)}\`, Domain = \`{4, 9, -3}\` (first coordinates), **Range = \`{8, 2, -4}\`** (second coordinates).
- **Algebraic real function (\`ch01-q0332\`)**: Find range of \`f(x) = x² / (1 + x²)\` for \`x ∈ R\`:
  - Since \`x² ≥ 0\`, numerator \`≥ 0\` and denominator \`1 + x² ≥ 1 > x²\`.
  - Minimum occurs at \`x = 0\`: \`f(0) = 0\`.
  - As \`|x| → ∞\`, \`f(x) = 1 - 1/(1 + x²) → 1\`, never reaching \`1\`.
  - Hence **Range = \`[0, 1)\`**!

### 3. Mathematical Relations in Databases & Transformations
- **Core Relational Algebra Symbols (PDF \`ch01-q0339\`)**:
  - **\`π\` (Pi)**: **Projection** (selects specific columns/attributes).
  - **\`×\`**: **Cartesian Product** (combines every tuple of R with every tuple of S).
  - **\`σ\` (Sigma)**: **Selection** (filters rows/tuples satisfying a predicate).
  - **Disjoint Difference Identity**: \`(R - S) ∩ (S - R) = ∅\`.
- **Cardinality vs Degree**: A relation with 50 tuples and 20 attributes has **Cardinality = 50** and **Degree = 20**.
- **2D Matrix Scaling (Linear Function)**: Applying diagonal scaling matrix \`[[s_x, 0], [0, s_y]]\` to vector \`(x, y)\` maps it to \`(s_x·x, s_y·y)\` — non-uniform scaling when \`s_x ≠ s_y\` (e.g., \`s_x = 0.5, s_y = 1.5\` compresses x and stretches y).`,
    keyPoints: [
      'A function is invertible IF AND ONLY IF it is Bijective (both one-to-one and onto).',
      'For |A| = m and |B| = n: Total functions = n^m; Injective = P(n, m); Bijective = n! (when m = n).',
      'Range of f(x) = x² / (1 + x²) over real numbers is [0, 1) (0 is achieved at x=0, 1 is approached asymptotically).',
      'In DBMS Relational Algebra: π = Projection, × = Cartesian Product, σ = Selection; Cardinality = Tuples (rows), Degree = Attributes (columns).',
      'Generalized Pigeonhole Principle: placing n objects in m boxes forces at least one box to hold ≥ ceil(n/m) objects.',
    ],
    formulas: [
      {
        name: 'Number of Functions from A (size m) to B (size n)',
        formula: 'Total = n^m | Injective = n!/(n-m)! | Bijective = n! (if m=n)',
        variables: 'm = |Domain|, n = |Codomain|',
        derivationOrNote: 'Each of the m inputs independently picks among n outputs.',
        example: 'From 3 elements to 3 elements: 27 total functions, 6 bijections.',
      },
      {
        name: 'Generalized Pigeonhole Principle',
        formula: 'min_max_per_box = ⌈n / m⌉',
        variables: 'n = pigeons (items), m = pigeonholes (boxes)',
        derivationOrNote: 'Guarantees at least one box contains at least ⌈n/m⌉ items.',
        example: 'Among 367 people, at least ⌈367/366⌉ = 2 share a birthday.',
      },
    ],
    tables: [
      {
        title: 'Comparison of Function Types (f: A → B, |A|=m, |B|=n)',
        headers: ['Type', 'Condition', 'Size Requirement', 'Invertible?'],
        rows: [
          ['Injective (1-to-1)', 'Distinct inputs -> distinct outputs', 'm ≤ n', 'Left-invertible only'],
          ['Surjective (Onto)', 'Range = Codomain B', 'm ≥ n', 'Right-invertible only'],
          ['Bijective (1-to-1 & Onto)', 'Both Injective and Surjective', 'm = n', 'Yes (Unique f⁻¹)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Range of f(x) = x² / (1 + x²) (PDF Pattern)',
        problem: 'Determine the range of the real-valued function f(x) = x² / (1 + x²).',
        steps: [
          'Let y = x² / (1 + x²). Since x² ≥ 0 and 1 + x² > 0, y ≥ 0.',
          'Solve for x²: y(1 + x²) = x² => y = x²(1 - y) => x² = y / (1 - y).',
          'Since x² ≥ 0, we require y / (1 - y) ≥ 0 and 1 - y ≠ 0.',
          'Sign analysis gives 0 ≤ y < 1, i.e., [0, 1).',
        ],
        finalAnswer: '[0, 1)',
      },
    ],
    exceptionsAndSpecialCases: [
      'Always distinguish Codomain (declared target set B) from Range (actual set of achieved outputs f(A) ⊆ B). Surjectivity depends on the declared codomain!',
      'A non-bijective function can become invertible if its domain and codomain are restricted (e.g., sin(x) restricted to [-π/2, π/2] → [-1, 1]).',
    ],
    commonMisconceptions: [
      'Swapping Cardinality (rows/tuples) and Degree (columns/attributes) in relational database questions.',
      'Writing total functions from A (m) to B (n) as m^n instead of n^m — remember "|Codomain|^|Domain|"!',
    ],
    examTips: [
      'Mnemonic for Relational Algebra: **D**egree = columns (a**D**dresses/attributes), **C**ardinality = **C**ount of rows (tuples); **π** = **P**rojection, **σ** = **S**election!',
      'Remember: invertible ⇔ bijective (both one-one and onto).',
    ],
    realWorldApplications: [
      'Bijective functions enable lossless cryptography (AES/RSA), lossless compression, and invertible hash/encoding schemes; Pigeonhole Principle proves hash collisions are inevitable.',
    ],
    connectionsToOtherTopics: [
      'Links directly to DBMS Relational Algebra (Chapter 07) and Hashing/Pigeonhole analysis in Data Structures (Chapter 04).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: ['ch01-q0328', 'ch01-q0329', 'ch01-q0332', 'ch01-q0334', 'ch01-q0339', 'ch01-q0340', 'ch01-q0343'],
  },

  // =========================================================================
  // SUBCHAPTER 01-08: MATHEMATICAL LOGIC (25 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-08',
    title: 'Propositional Logic, Equivalences, Tautologies & Rules of Inference',
    summaryIntro:
      'Mathematical logic provides the formal rules of valid reasoning used in theorem proving, AI knowledge representation, compiler verification, and hardware correctness. Master logical connectives, tricky implication equivalences, tautology checks, entailment, and rules of inference.',
    definitions: [
      {
        term: 'Tautology, Contradiction & Contingency',
        englishDefinition:
          'A compound proposition is a Tautology if it evaluates to True under every truth assignment, a Contradiction (Unsatisfiable) if it is always False, and a Contingency if it is True for some assignments and False for others.',
        hinglishExplanation:
          'Jo logical formula har truth-table row mein TRUE aaye wo Tautology hai (jaise p ∨ ¬p); jo hamesha FALSE aaye wo Contradiction hai (jaise p ∧ ¬p); aur jo kabhi True kabhi False ho wo Contingency hai.',
      },
      {
        term: 'Logical Entailment (α |= β)',
        englishDefinition:
          'Sentence α logically entails sentence β (written α |= β) if and only if in every model (truth assignment) where α is True, β is also True.',
        hinglishExplanation:
          'Agar har wo situation jisme α sach hai, usme β bhi pakka sach ho, toh kehte hain "α entails β", jise mathematical notation mein α |= β likhte hain.',
      },
      {
        term: 'Contrapositive, Converse & Inverse of (p → q)',
        englishDefinition:
          'For implication p → q: Contrapositive is ¬q → ¬p (logically EQUIVALENT to p → q); Converse is q → p; Inverse is ¬p → ¬q (Converse and Inverse are equivalent to each other, NOT to p → q).',
        hinglishExplanation:
          'Implication p → q hamesha apne Contrapositive (¬q → ¬p) ke equivalent hoti hai! Lekin Converse (q → p) aur Inverse (¬p → ¬q) aapas mein equivalent hote hain, original p → q ke nahi.',
      },
    ],
    detailedContent: `### 1. Propositional Connectives & Key Truth Values
- **Implication (\`p → q\`)**: False **ONLY** when \`p = T\` and \`q = F\`. Equivalent to **\`¬p ∨ q\`**.
- **Biconditional (\`p ↔ q\`)**: True when \`p\` and \`q\` have the **SAME** truth value (\`XNOR\`).
  - **Negation of Biconditional (\`ch01-q0364\`)**: \`¬(P ↔ Q) ≡ P ⊕ Q ≡ (P ↔ ¬Q) ≡ (¬P ↔ Q)\`!
- **Operator Precedence (Highest to Lowest)**: \`¬\` (NOT) > \`∧\` (AND) > \`∨\` (OR) > \`→\` (Implication) > \`↔\` (Biconditional).

### 2. Essential Logical Equivalences & Classic Exam Traps
- **Contrapositive**: \`(p → q) ⇔ (¬q → ¬p)\`.
- **Exportation Law**: \`[(p ∧ q) → r] ⇔ [p → (q → r)]\` (also \`≡ ¬p ∨ ¬q ∨ r\`).
- **Implication Distribution Trap (\`ch01-q0354\`)**:
  - \`(p ∨ q) → r ≡ (p → r) ∧ (q → r)\` (TRUE!).
  - \`(p ∧ q) → r ≡ (p → r) ∨ (q → r)\` (TRUE!).
  - **TRAP**: \`(p ∧ q) → r\` is **NOT logically equivalent** to \`(p → r) ∧ (q → r)\`! Counterexample: \`p = T, q = F, r = F\`: LHS is \`F → F = T\`, while RHS is \`(T → F) ∧ (F → F) = F ∧ T = F\`!
- **Quick Tautology Testing (Falsification Method)**: To check if \`X → Y\` is a tautology, try to make it **False** by forcing \`X = T\` and \`Y = F\`. If that causes a contradiction, then \`X → Y\` is GUARANTEED to be a **Tautology**!
  - Example: \`(a ∧ b) → (b ∨ c)\`: To make it False, need \`a ∧ b = T\` (\`b = T\`) and \`b ∨ c = F\` (\`b = F\`) — impossible contradiction! Hence Tautology!

### 3. Rules of Inference (Valid Argument Forms)
1. **Modus Ponens**: \`p → q, p ⊢ q\`.
2. **Modus Tollens**: \`p → q, ¬q ⊢ ¬p\`.
3. **Hypothetical Syllogism**: \`p → q, q → r ⊢ p → r\`.
4. **Disjunctive Syllogism**: \`p ∨ q, ¬p ⊢ q\`.
5. **Constructive Dilemma (\`ch01-q0363\`)**: \`(P → Q) ∧ (R → S)\` and \`P ∨ R\` **\`⊢ Q ∨ S\`**!
6. **Resolution**: \`(p ∨ q) ∧ (¬p ∨ r) ⊢ q ∨ r\` (backbone of Prolog & SAT solvers).

### 4. Translating English Arguments & Proof Fallacies
- Example (\`ch01-q0359\`): "If computations are correct (\`c\`) and I pay electric bill (\`b\`), then I run out of money (\`r\`)" = \`(c ∧ b) → r\`. "If I don't pay electric bill (\`¬b\`), power goes off (\`¬p\`)" = \`¬b → ¬p\`. Combining contrapositives yields \`(¬r ∧ p) → ¬c\`.
- **Proof Direction Trap (\`ch01-q0361\`)**: The statement "x ≥ 6, if x² ≥ 25" means \`(x² ≥ 25) → (x ≥ 6)\` (which is FALSE for \`x = -6\` or \`x = 5.5\`!). Proving \`(x ≥ 6) → (x² ≥ 25)\` proves the **converse**, NOT the original statement!`,
    keyPoints: [
      'Implication p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (Contrapositive); it is False ONLY when p is True and q is False.',
      'Negation of biconditional: ¬(P ↔ Q) ≡ P ↔ ¬Q ≡ ¬P ↔ Q ≡ P ⊕ Q.',
      'Exportation Law: [(p ∧ q) → r] ⇔ [p → (q → r)]. Watch out: (p ∧ q) → r is NOT equivalent to (p → r) ∧ (q → r)!',
      'Constructive Dilemma: From (P → Q) ∧ (R → S) and (P ∨ R), conclude (Q ∨ S).',
      'Logical entailment ("α entails β") is denoted α |= β.',
    ],
    formulas: [
      {
        name: 'Implication & Exportation Laws',
        formula: 'p → q ≡ ¬p ∨ q  |  (p ∧ q) → r ≡ p → (q → r)',
        variables: 'p, q, r = Boolean propositions',
        derivationOrNote: 'Both sides of Exportation expand to ¬p ∨ ¬q ∨ r.',
        example: 'Used to curry multi-premise implications in theorem proving.',
      },
      {
        name: 'Constructive Dilemma',
        formula: '[(P → Q) ∧ (R → S) ∧ (P ∨ R)] ⇒ (Q ∨ S)',
        variables: 'P, Q, R, S = propositions',
        derivationOrNote: 'If at least one antecedent holds, at least one consequent must hold.',
        example: 'Directly tested in PDF ch01-q0363.',
      },
    ],
    tables: [
      {
        title: 'Truth Table of Fundamental Logical Connectives',
        headers: ['p', 'q', 'p ∧ q', 'p ∨ q', 'p → q', 'p ↔ q', '¬(p ↔ q)'],
        rows: [
          ['T', 'T', 'T', 'T', 'T', 'T', 'F'],
          ['T', 'F', 'F', 'T', 'F', 'F', 'T'],
          ['F', 'T', 'F', 'T', 'T', 'F', 'T'],
          ['F', 'F', 'F', 'F', 'T', 'T', 'F'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Testing Tautologies by Falsification (PDF Pattern)',
        problem: 'Verify whether (A) (P → (P ∧ Q)) → (P → Q) and (B) ((P → Q) → Q) → (P ∨ Q) are tautologies.',
        steps: [
          'For (A): Assume it is False => (P → (P ∧ Q)) = T and (P → Q) = F.',
          'From (P → Q) = F, we MUST have P = T and Q = F.',
          'Plug P=T, Q=F into premise: T → (T ∧ F) = T → F = F (contradicts premise = T!). Hence (A) IS a tautology!',
          'For (B): Assume False => ((P → Q) → Q) = T and (P ∨ Q) = F => P = F, Q = F.',
          'Plug P=F, Q=F into premise: (F → F) → F = T → F = F (contradiction!). Hence (B) IS ALSO a tautology!',
        ],
        finalAnswer: 'Both (A) and (B) are tautologies.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Vacuous Truth: If premise p is False, then (p → q) is ALWAYS True regardless of whether q is True or False!',
      'In English, "A, if B" means B → A (NOT A → B), whereas "A only if B" means A → B.',
    ],
    commonMisconceptions: [
      'Assuming (p ∧ q) → r distributes as (p → r) ∧ (q → r) — it distributes as (p → r) ∨ (q → r)!',
      'Confusing Converse (q → p) with Contrapositive (¬q → ¬p).',
    ],
    examTips: [
      'Always use the Falsification Method (try to force LHS=T, RHS=F) on implication tautology MCQs — it takes 10 seconds instead of building an 8-row truth table!',
      'Remember English translation: "p if q" = q → p; "p only if q" = p → q; "p iff q" = p ↔ q.',
    ],
    realWorldApplications: [
      'SAT solvers, formal hardware equivalence checking, Prolog inference engines, and type theory (Curry-Howard correspondence).',
    ],
    connectionsToOtherTopics: [
      'Isomorphic to Boolean Algebra (Topic 01-02); extends into First-Order Predicate Logic (next topic) and AI Knowledge Representation (Ch 13).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0344', 'ch01-q0345', 'ch01-q0346', 'ch01-q0348', 'ch01-q0349', 'ch01-q0350',
      'ch01-q0351', 'ch01-q0354', 'ch01-q0356', 'ch01-q0357', 'ch01-q0359', 'ch01-q0360',
      'ch01-q0361', 'ch01-q0363', 'ch01-q0364',
    ],
  },
  {
    subChapterId: '01-08',
    title: 'First-Order Predicate Logic, Quantifiers, Modular Arithmetic & Regular Identities',
    summaryIntro:
      'Propositional logic cannot express "Every student..." or "Some integer...". First-Order Logic (FOL) adds predicates, constants, functions, and quantifiers (∀, ∃). This topic also covers modular (clock) arithmetic, relational calculus expressive equivalence, and regular expression identities tested in Subchapter 01-08.',
    definitions: [
      {
        term: 'First-Order Logic (FOL / Predicate Logic)',
        englishDefinition:
          'A formal logical system whose basic syntactic building blocks are Constant symbols (objects), Predicate symbols (relations/properties), Function symbols (mappings), Variables, Logical Connectives, and Quantifiers (∀, ∃).',
        hinglishExplanation:
          'First-Order Logic (FOL) objects aur unke beech ke relations ko represent karti hai. Iske 3 basic syntactic symbol types hote hain: Constants (objects), Predicates (relations), aur Functions — saath mein Quantifiers ∀ (for all) aur ∃ (there exists).',
      },
      {
        term: 'De Morgan’s Laws for Quantifiers',
        englishDefinition:
          '¬(∀x P(x)) ≡ ∃x ¬P(x) ("not all satisfy P" means "some do not satisfy P") and ¬(∃x P(x)) ≡ ∀x ¬P(x) ("none satisfy P" means "all fail P").',
        hinglishExplanation:
          'Quantifier par negation lagane se ∀ badalkar ∃ ban jaata hai aur ∃ badalkar ∀ ban jaata hai, aur negation andar predicate par chala jaata hai! Jaise "Some students like hockey" (∃x L(x)) ka negation hoga "Every student dislikes hockey" (∀x ¬L(x)).',
      },
    ],
    detailedContent: `### 1. First-Order Logic (FOL) Syntax & Quantifier Rules
- **Basic Syntactic Symbols of FOL (PDF \`ch01-q0358\`)**: **Constants** (e.g., \`John, 5\`), **Predicates** (e.g., \`Likes(x, y)\`), and **Functions** (e.g., \`FatherOf(x)\`). (Note: "Domain" is a *semantic* model concept, and "Temporal" belongs to temporal logic, not basic FOL!).
- **Quantifier Scoping & Distribution**:
  - **Universal (\`∀\`)** pairs naturally with **Implication (\`→\`)**: "All humans are mortal" = \`∀x (Human(x) → Mortal(x))\`.
  - **Existential (\`∃\`)** pairs naturally with **Conjunction (\`∧\`)**: "Some students like hockey" = \`∃x (Student(x) ∧ LikesHockey(x))\`.
  - **Distributivity**: \`∀x (P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x)\` (TRUE), \`∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x)\` (TRUE). Warning: \`∀\` does NOT distribute over \`∨\`, and \`∃\` does NOT distribute over \`∧\`!
- **Expressive Power of Relational Query Languages (PDF \`ch01-q0352, ch01-q0353\`)**:
  - By **Codd's Theorem**, **Relational Algebra**, **Safe Tuple Relational Calculus (TRC)**, and **Safe Domain Relational Calculus (DRC)** all have the **exact same expressive power**! (Relational algebra incorporates set operations Union, Intersection, Difference, Cartesian Product).

### 2. Modular (Clock) Arithmetic
- **Congruence Modulo \`m\`**: \`a ≡ b (mod m)\` iff \`m\` divides \`(a - b)\`.
- **Clock Arithmetic (mod 12)**: Time wraps around every 12 hours!
  - **PDF Example (\`ch01-q0366\`)**: Current time = 4 O'clock. After 101 hours: \`101 mod 12 = 5\` (since \`12 × 8 = 96, 101 - 96 = 5\`). New time = \`4 + 5 = 9 O'clock\`!

### 3. Regular Expression Identities & Precedence (Formal Logic Link)
- **Precedence (Lowest to Highest — PDF \`ch01-q0368\`)**: **Union (\`+\` or \`|\`) < Concatenation (\`·\`) < Kleene Star (\`*\`)**!
- **Key Identities (PDF \`ch01-q0362\`)**:
  - Commutativity of Union: \`(r + s)* = (s + r)*\`.
  - Idempotence of Star: \`(r*)* = r*\`.
  - Arden/Star Identity: \`(r* s*)* = (r + s)*\`.
  - Concatenation does NOT commute: \`rs ≠ sr\` in general.`,
    keyPoints: [
      'Basic syntactic elements of First-Order Logic (FOL) are Constant symbols, Predicate symbols, and Function symbols.',
      'Quantifier Negation: ¬(∃x H(x)) ≡ ∀x ¬H(x), and ¬(∀x H(x)) ≡ ∃x ¬H(x).',
      'Relational Algebra, Safe Tuple Relational Calculus, and Safe Domain Relational Calculus have identical expressive power (Codd’s Theorem).',
      'Clock arithmetic uses modulo 12: (4 + 101) mod 12 = 105 mod 12 = 9 O’clock.',
      'Regular expression precedence from lowest to highest is: Union < Concatenation < Kleene Star.',
    ],
    formulas: [
      {
        name: 'Quantifier Negation Laws',
        formula: '¬(∀x P(x)) ≡ ∃x ¬P(x)  |  ¬(∃x P(x)) ≡ ∀x ¬P(x)',
        variables: 'P(x) = predicate over domain D',
        derivationOrNote: 'Generalization of De Morgan’s laws over finite or infinite domains.',
        example: 'Negation of "Some students like hockey" is "Every student dislikes hockey".',
      },
      {
        name: 'Modular Addition (Clock Arithmetic)',
        formula: 't_new = (t_now + Δt) mod 12',
        variables: 't_now = starting hour, Δt = elapsed hours',
        derivationOrNote: 'If remainder is 0, display 12 O’clock.',
        example: '(4 + 101) mod 12 = 105 mod 12 = 9 O’clock.',
      },
    ],
    tables: [
      {
        title: 'Regular Expression Operator Precedence',
        headers: ['Priority', 'Operator', 'Symbol', 'Example'],
        rows: [
          ['Highest (1)', 'Kleene Star (Closure)', '*', 'ab* means a(b*)'],
          ['Middle (2)', 'Concatenation', '· (juxtaposition)', 'a + bc means a + (bc)'],
          ['Lowest (3)', 'Union (Alternation)', '+ or |', 'a + b* means a + (b*)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Predicate Truth Set Over a Finite Universe (PDF Pattern)',
        problem:
          'Over U = {1, 2, 3, 4, 5, 6, 7, 8}, let P(n) = "n is even" and Q(n) = "3 ≤ n ≤ 7 and n ≠ 6". Find truth sets of P, Q, and P ∧ ¬Q.',
        steps: [
          'P = {2, 4, 6, 8}.',
          'Q = {3, 4, 5, 7} (since 6 is explicitly excluded).',
          '¬Q = U - Q = {1, 2, 6, 8}.',
          'P ∧ Q = {4}; P ∧ ¬Q = {2, 6, 8}; ¬P ∧ ¬Q = {1}.',
        ],
        finalAnswer: 'P = {2,4,6,8}, Q = {3,4,5,7}, P∩Q = {4}',
      },
    ],
    exceptionsAndSpecialCases: [
      'Order of mixed quantifiers MATTERS: ∀x ∃y (x < y) is True over integers (for every x there is a bigger y), whereas ∃y ∀x (x < y) is False (no single largest integer y exists!).',
    ],
    commonMisconceptions: [
      'Writing "All students like CS" as ∀x (Student(x) ∧ LikesCS(x)) — that erroneously asserts everything in the universe is a student! Always use → with ∀, and ∧ with ∃.',
      'Reversing regular expression precedence order — watch whether the question asks "lowest to highest" (Union, Concatenation, Star) or "highest to lowest" (Star, Concatenation, Union)!',
    ],
    examTips: [
      'For negation of "Some X are Y", replace "Some" with "Every/All" and negate the predicate ("are not Y / dislike").',
      'Check the exact direction ("lowest to highest" vs "highest to lowest") in precedence MCQs!',
    ],
    realWorldApplications: [
      'SQL EXISTS / NOT EXISTS subqueries directly mirror FOL quantifiers; regular expressions power lexical analyzers, search engines, and input validation.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to DBMS Relational Calculus (Ch 07), AI First-Order Logic (Ch 13), and Regular Languages in Theory of Computation.',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0352', 'ch01-q0353', 'ch01-q0355', 'ch01-q0358', 'ch01-q0362', 'ch01-q0365',
      'ch01-q0366', 'ch01-q0367', 'ch01-q0368',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 01-09: COMBINATORICS AND RECURRENCE RELATIONS (5 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-09',
    title: 'Combinatorics, Permutations with Repetition & Recurrence Relations',
    summaryIntro:
      'Combinatorics equips computer scientists to count discrete arrangements, algorithm search spaces, and probability outcomes, while recurrence relations analyze recursive algorithms and sequences. Every PDF counting pattern (BANANA permutations, block seating, digit-sum trick, constrained digits, and linear recurrences) is solved below.',
    definitions: [
      {
        term: 'Permutation P(n, r) vs Combination C(n, r)',
        englishDefinition:
          'A Permutation is an ordered arrangement of r objects selected from n distinct objects: P(n, r) = n! / (n - r)!. A Combination is an unordered selection: C(n, r) = n! / [r!(n - r)!].',
        hinglishExplanation:
          'Jab order matter kare (arrangement jaise password ya seating row) tab Permutation P(n,r) lagate hain. Jab order matter NA kare (selection jaise poker hand ya committee) tab Combination C(n,r) lagate hain.',
      },
      {
        term: 'Multiset Permutation (Permutations with Identical Objects)',
        englishDefinition:
          'The number of distinguishable permutations of n objects where there are n_1 identical objects of type 1, n_2 of type 2, ..., n_k of type k is n! / (n_1! · n_2! · ... · n_k!).',
        hinglishExplanation:
          'Agar kisi word mein letters repeat ho rahe hon (jaise BANANA mein 3 A aur 2 N), toh total n! ko har repeating letter ke factorial se divide kar dete hain: 6! / (3! × 2!) = 60.',
      },
      {
        term: 'Recurrence Relation',
        englishDefinition:
          'An equation defining the n-th term a_n of a sequence recursively as a function of one or more preceding terms (a_{n-1}, a_{n-2}, ...), paired with initial/base conditions.',
        hinglishExplanation:
          'Aisi equation jisme n-th term ko pichhle terms (jaise F(n-1), F(n-2)) ke roop mein define kiya jaaye usey Recurrence Relation kehte hain — recursive algorithms ki time complexity isi se nikalti hai.',
      },
    ],
    detailedContent: `### 1. High-Yield Combinatorial Counting Patterns (All Tested in PDF!)
1. **Permutations of Words with Repeated Letters (\`ch01-q0373\`)**:
   - \`BANANA\` has 6 letters: \`B(1), A(3), N(2)\` → \`6! / (1! · 3! · 2!) = 720 / 12 = 60\`.
2. **Block / String Method (Objects Grouped Together — \`ch01-q0370\`)**:
   - "8 Indians, 4 Americans, 4 Englishmen sit in a row such that people of the same nationality sit together."
   - Treat each nationality as **1 super-block** → \`3!\` ways to arrange the 3 blocks.
   - Arrange internally: Indians \`8!\`, Americans \`4!\`, Englishmen \`4!\`.
   - Total ways = **\`3! · 8! · 4! · 4!\`**.
3. **Sum of All \`n\`-Digit Numbers Formed by \`n\` Distinct Non-Zero Digits (\`ch01-q0369\`)**:
   - Every digit appears in each place value (units, tens, hundreds, thousands) exactly \`(n - 1)!\` times!
   - **Shortcut Formula**: \`Sum = (n - 1)! × (sum of digits) × (111...1 [n ones])\`.
   - For \`{1, 2, 4, 6}\` (\`n = 4\`): \`3! × (1 + 2 + 4 + 6) × 1111 = 6 × 13 × 1111 = 78 × 1111 = 86,658\`!
4. **Poker Hands (\`ch01-q0347\`)**: Unordered 5-card hand from 52-card deck = \`C(52, 5) = (52 × 51 × 50 × 49 × 48) / 120 = 2,598,960\`.
5. **Constrained Multiset Digit Counting (\`ch01-q0371\`)**:
   - Digits available: \`{2, 2, 3, 3, 3, 4, 4, 4, 4}\` (two 2s, three 3s, four 4s). Count 4-digit numbers \`> 3000\`:
   - First digit must be **3** or **4**:
     - *Case 1 (Starts with 3)*: Remaining pool has \`{2,2, 3,3, 4,4,4,4}\`. We pick 3 digits from \`{2,3,4}\`: total unrestricted 3-digit strings = \`3^3 = 27\`. Subtract invalid strings exceeding supply: \`222\` (only two 2s!) and \`333\` (only two 3s left!) → \`27 - 2 = 25\`.
     - *Case 2 (Starts with 4)*: Remaining pool has \`{2,2, 3,3,3, 4,4,4}\`. Only \`222\` exceeds supply (only two 2s!) → \`27 - 1 = 26\`.
   - Total = \`25 + 26 = 51\`!

### 2. Solving Recurrence Relations
1. **Direct Iterative Evaluation**: Compute \`F(2), F(3), ...\` step-by-step from base cases. E.g., \`F(0) = 1, F(1) = 1\`, \`F(n) = 10·F(n-1) + 100·F(n-2)\` (note: check exact base cases and recurrence definition!): \`F(2) = 10(1) + 100(1) = 110\`, \`F(3) = 10(110) + 100(1) = 1200\`, giving \`(1, 110, 1200)\` for \`F(1), F(2), F(3)\`!
2. **Characteristic Equation (Linear Homogeneous Recurrences)**:
   - For \`a_n + c_1 a_{n-1} + c_2 a_{n-2} = 0\`, solve \`r² + c_1 r + c_2 = 0\`.
   - Distinct roots \`r_1, r_2\`: \`a_n = A·r_1^n + B·r_2^n\`.
   - Repeated root \`r\`: \`a_n = (A + B·n)·r^n\`.
3. **Master Theorem** (Divide-and-Conquer \`T(n) = aT(n/b) + f(n)\`, \`a ≥ 1, b > 1\`):
   - Compare \`f(n)\` with \`n^{\log_b a}\`:
     - Case 1 (\`f(n) = O(n^{\log_b a - ε})\`): \`T(n) = Θ(n^{\log_b a})\`.
     - Case 2 (\`f(n) = Θ(n^{\log_b a} \log^k n)\`): \`T(n) = Θ(n^{\log_b a} \log^{k+1} n)\`.
     - Case 3 (\`f(n) = Ω(n^{\log_b a + ε})\` + regularity): \`T(n) = Θ(f(n))\`.`,
    keyPoints: [
      'Distinguishable permutations of n items with repeats n1, n2, ... is n! / (n1! n2! ...). For BANANA = 6!/(3!2!) = 60.',
      'Sum of all n-digit numbers from n distinct non-zero digits = (n - 1)! × (sum of digits) × (111...1 n times).',
      'Block method for grouped seating: multiply (number of blocks)! by the internal factorial of each block.',
      'For linear homogeneous recurrences with distinct characteristic roots r1, r2, the closed form is A·r1^n + B·r2^n.',
      'Master Theorem solves divide-and-conquer recurrences T(n) = aT(n/b) + f(n) by comparing f(n) with n^(log_b a).',
    ],
    formulas: [
      {
        name: 'Sum of All Permutations of n Distinct Digits',
        formula: 'Sum = (n - 1)! × (d₁ + d₂ + ... + d_n) × (10^n - 1)/9',
        variables: 'd_i = distinct non-zero digits, n = count of digits',
        derivationOrNote: 'Each digit appears (n-1)! times in every positional column.',
        example: 'Digits {1,2,4,6}: 3! × 13 × 1111 = 6 × 13 × 1111 = 86,658.',
      },
      {
        name: 'Multiset Permutations',
        formula: 'N = n! / (n₁! · n₂! · ... · n_k!)',
        variables: 'n = total items, n_i = multiplicity of identical item i',
        derivationOrNote: 'Divides out indistinguishable swaps among identical items.',
        example: 'BANANA (6 letters: 3 A, 2 N, 1 B) => 720 / (6 × 2) = 60.',
      },
      {
        name: 'Master Theorem',
        formula: 'T(n) = aT(n/b) + f(n)  vs  n^(log_b a)',
        variables: 'a ≥ 1 subproblems, size n/b, combine cost f(n)',
        derivationOrNote: 'Case 1: leaf-heavy; Case 2: balanced (adds log n); Case 3: root-heavy.',
        example: 'Merge Sort T(n) = 2T(n/2) + n => log_2(2)=1 => Case 2 => Θ(n log n).',
      },
    ],
    tables: [
      {
        title: 'Quick Reference: Permutations, Combinations & Repetitions',
        headers: ['Scenario', 'Order Matters?', 'Repetition Allowed?', 'Formula'],
        rows: [
          ['Standard Permutation', 'Yes', 'No', 'n! / (n - r)!'],
          ['Permutation with Repetition', 'Yes', 'Yes', 'n^r'],
          ['Standard Combination', 'No', 'No', 'n! / [r!(n - r)!]'],
          ['Stars & Bars (Multiset Comb.)', 'No', 'Yes', 'C(n + r - 1, r)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Constrained 4-Digit Numbers Greater Than 3000 (PDF Pattern)',
        problem: 'From the digits 2, 2, 3, 3, 3, 4, 4, 4, 4, how many 4-digit numbers greater than 3000 can be formed?',
        steps: [
          'Thousands digit must be 3 or 4.',
          'Case 1 (Starts with 3): Remaining supply = {two 2s, two 3s, four 4s}. Total 3-digit suffixes from {2,3,4} = 3³ = 27. Impossible suffixes: 222 and 333 (2 invalid). Valid = 27 - 2 = 25.',
          'Case 2 (Starts with 4): Remaining supply = {two 2s, three 3s, three 4s}. Total 3-digit suffixes = 3³ = 27. Impossible suffix: 222 only (1 invalid). Valid = 27 - 1 = 26.',
          'Total valid 4-digit numbers = 25 + 26 = 51.',
        ],
        finalAnswer: '51',
      },
      {
        title: 'Evaluating a 2nd-Order Linear Recurrence (PDF Pattern)',
        problem: 'Given F(0) = 1, F(1) = 1, and F(n) = 10·F(n-1) + 100·F(n-2) for n ≥ 2, compute F(1), F(2), F(3).',
        steps: [
          'F(1) = 1 (given).',
          'F(2) = 10·F(1) + 100·F(0) = 10(1) + 100(1) = 110.',
          'F(3) = 10·F(2) + 100·F(1) = 10(110) + 100(1) = 1100 + 100 = 1200.',
        ],
        finalAnswer: '(1, 110, 1200)',
      },
    ],
    exceptionsAndSpecialCases: [
      'When 0 is among the digits in a sum-of-permutations problem, subtract the (n-1)-digit numbers that start with 0!',
      'Master Theorem does NOT apply when a is not constant (e.g., 2^n T(n/2)) or when f(n) is not polynomially larger/smaller (like n / log n).',
    ],
    commonMisconceptions: [
      'Forgetting to multiply by (number of blocks)! in grouped seating problems (giving 8!4!4! instead of 3!8!4!4!).',
      'Ignoring digit multiplicity limits when counting numbers from a multiset of digits.',
    ],
    examTips: [
      'When computing 78 × 1111, do 78 × 1000 + 78 × 100 + 78 × 10 + 78 = 86,658, and check the units digit (8 × 1 = 8) to spot the right MCQ option immediately!',
      'Complementary counting (Total - Invalid) solves multiset digit problems in half the time.',
    ],
    realWorldApplications: [
      'Combinatorics analyzes password entropy, hashing collision probabilities, and network topologies; Recurrences analyze Merge Sort, Quick Sort, and Dynamic Programming.',
    ],
    connectionsToOtherTopics: [
      'Directly connects to Algorithm Complexity & Divide-and-Conquer Recurrences in Chapter 05 (Algorithms).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: ['ch01-q0347', 'ch01-q0369', 'ch01-q0370', 'ch01-q0371', 'ch01-q0372', 'ch01-q0373'],
  },

  // =========================================================================
  // SUBCHAPTER 01-10: GRAPH THEORY (9 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '01-10',
    title: 'Graph Theory: Degrees, Handshaking Lemma, Euler/Hamilton, Planarity & Trees',
    summaryIntro:
      'Graph theory models networks, compiler dependencies, routing, and social structures. This topic covers undirected & directed degrees, the Handshaking Lemma, complete & bipartite graphs, cliques, topological ordering, Euler & Hamilton circuits, Kuratowski planarity, chromatic numbers, and trees.',
    definitions: [
      {
        term: 'Simple Graph, Complete Graph (K_n) & Clique',
        englishDefinition:
          'A simple undirected graph G = (V, E) has no self-loops and at most one edge between any pair of vertices. A Complete Graph K_n connects every pair of vertices (n(n-1)/2 edges). A Clique is a maximal complete subgraph (not contained in any larger complete subgraph).',
        hinglishExplanation:
          'Simple graph mein na self-loop hota hai na parallel edges. Complete graph K_n mein har vertex baaki sabhi vertices se judi hoti hai (total n(n-1)/2 edges). Kisi graph ka sabse bada (maximal) complete subgraph Clique kehlata hai.',
      },
      {
        term: 'Eulerian vs Hamiltonian Graph',
        englishDefinition:
          'An Euler circuit traverses every EDGE exactly once and returns to start (exists in connected graph iff every vertex has EVEN degree). A Hamilton circuit visits every VERTEX exactly once and returns to start.',
        hinglishExplanation:
          'Euler circuit har EDGE ko theek ek baar cover karta hai (condition: sabhi vertices ki degree EVEN honi chahiye). Hamilton circuit har VERTEX ko theek ek baar visit karta hai (edge skip ho sakti hai).',
      },
      {
        term: 'Planar Graph',
        englishDefinition:
          'A graph that can be embedded (drawn) on a 2D plane without any two edges crossing each other except at their shared endpoints.',
        hinglishExplanation:
          'Aisa graph jise paper (2D plane) par bina kisi do edges ko cross kiye draw kiya ja sake, Planar Graph kehlata hai. Kuratowski ke mutabik K_5 aur K_{3,3} sabse chhote non-planar graphs hain.',
      },
    ],
    detailedContent: `### 1. Handshaking Lemma & Degree Counting
- **Undirected Graph \`G(V, E)\`**: Every edge adds 1 to the degree of each of its two endpoints, so:
  - **\`Σ_{v ∈ V} deg(v) = 2|E|\`** (Handshaking Lemma!).
  - Corollary: The number of vertices of **odd degree** in any undirected graph is always **EVEN**.
- **Directed Graph (Digraph)**: Every directed edge \`(u → v)\` adds 1 to \`out-deg(u)\` and 1 to \`in-deg(v)\`:
  - **\`Σ in-deg(v) = Σ out-deg(v) = |E|\`**.
  - Example (\`ch01-q0375\`): Given edges \`{PQ, RS, TP, PS, QR, PT, ST, QP, RQ, TS}\`: count incoming edges for max in-degree and outgoing edges for max out-degree!
- **Maximum Edges in a Simple Undirected Graph (\`K_n\`)**: **\`|E|_{max} = C(n, 2) = n(n - 1) / 2\`**.
  - \`n = 7\` → \`7 × 6 / 2 = 21\` edges.
  - \`n = 8\` → \`8 × 7 / 2 = 28\` edges.
  - Total labeled simple graphs on \`n\` vertices = \`2^{n(n-1)/2}\`.

### 2. Topological Sort, Eulerian & Hamiltonian Graphs
- **Topological Sort**: A linear ordering of vertices in a **DAG (Directed Acyclic Graph)** such that for every directed edge \`u → v\`, \`u\` appears before \`v\`. Example (\`ch01-q0377\`): For \`E = {AB, AC, BC, BD, DC}\`, valid topological order is \`A → B → D → C\` (\`ABDC\`)!
- **Euler Path & Circuit** (Connected graph):
  - **Euler Circuit**: All vertices have **even** degree (0 odd-degree vertices).
  - **Euler Path (not circuit)**: Exactly **2** vertices have odd degree (start and end).
- **Hamiltonian Circuit Conditions**:
  - **Complete Bipartite Graph \`K_{m,n}\` (\`ch01-q0380\`)**: Because a cycle in a bipartite graph alternates partitions, \`K_{m,n}\` has a Hamilton circuit **if and only if \`m = n ≥ 2\`**!
  - **Dirac's Theorem** (Sufficient): Simple graph with \`n ≥ 3\` and \`deg(v) ≥ n/2\` for all \`v\` is Hamiltonian.
  - **Ore's Theorem** (Sufficient): Simple graph with \`n ≥ 3\` and \`deg(u) + deg(v) ≥ n\` for every non-adjacent pair \`(u, v)\` is Hamiltonian.
  - **Necessary Condition**: Deleting any non-empty subset \`S ⊂ V\` leaves at most \`|S|\` connected components (and every vertex in a Hamiltonian graph has \`deg(v) ≥ 2\`).

### 3. Planarity, Graph Coloring & Trees
- **Euler's Formula** (Connected Planar Graph): **\`V - E + F = 2\`** (where \`F\` includes the outer unbounded face).
- **Planarity Edge Bound** (Simple planar graph, \`V ≥ 3\`): **\`E ≤ 3V - 6\`** (and if triangle-free / bipartite: **\`E ≤ 2V - 4\`**).
- **Kuratowski's Theorem**: A graph is planar **iff** it contains no subgraph homeomorphic (subdivision) to **\`K_5\`** (5 vertices, 10 edges > \`3(5)-6 = 9\`) or **\`K_{3,3}\`** (6 vertices, 9 edges > \`2(6)-4 = 8\`). Note: \`K_4\` IS planar!
- **Chromatic Number \`χ(G)\`** (minimum colors so no adjacent vertices share a color):
  - \`K_n\`: \`χ = n\`; Bipartite / Trees (\`n ≥ 2\`): \`χ = 2\`; Even cycle \`C_{2k}\`: \`χ = 2\`; Odd cycle \`C_{2k+1}\`: \`χ = 3\`; Any Planar Graph: **\`χ ≤ 4\`** (Four-Color Theorem!).
- **Trees**: A connected acyclic graph on \`n\` vertices has **\`n - 1\` edges**, unique path between any two vertices, and \`K_n\` has \`n^{n-2}\` labeled spanning trees (Cayley's formula).`,
    keyPoints: [
      'Handshaking Lemma: Σ deg(v) = 2|E| for undirected graphs; Σ in-deg(v) = Σ out-deg(v) = |E| for directed graphs.',
      'Maximum edges in a simple graph (Complete graph K_n) is n(n - 1)/2: K_7 has 21 edges, K_8 has 28 edges.',
      'Complete bipartite graph K_{m,n} has a Hamilton circuit if and only if m = n ≥ 2.',
      'Euler’s Planarity Formula: V - E + F = 2; simple planar graph satisfies E ≤ 3V - 6. Kuratowski’s non-planar graphs are K_5 and K_{3,3}.',
      'A Tree with n vertices always has exactly (n - 1) edges and chromatic number 2 (for n ≥ 2).',
    ],
    formulas: [
      {
        name: 'Handshaking Lemma & Complete Graph Edges',
        formula: 'Σ deg(v) = 2|E|   |   |E(K_n)| = n(n - 1) / 2',
        variables: 'V = vertices, E = edges, n = |V|',
        derivationOrNote: 'Each undirected edge contributes 1 to the degree of both endpoints.',
        example: 'For n = 8 simple graph: max edges = 8×7/2 = 28.',
      },
      {
        name: 'Euler’s Planarity Formula & Edge Bound',
        formula: 'V - E + F = 2   |   E ≤ 3V - 6 (simple planar, V ≥ 3)',
        variables: 'V = vertices, E = edges, F = faces (regions)',
        derivationOrNote: 'For triangle-free planar graphs (e.g. bipartite), tighter bound E ≤ 2V - 4 applies.',
        example: 'K_5 has V=5, E=10 > 3(5)-6 = 9 => Non-planar!',
      },
      {
        name: 'Complete Bipartite Graph K_{m,n} Properties',
        formula: '|V| = m + n  |  |E| = m × n  |  Hamilton Circuit iff m = n ≥ 2',
        variables: 'm, n = sizes of the two bipartite vertex partitions',
        derivationOrNote: 'Alternating partitions forces equal partition sizes for a spanning cycle.',
        example: 'K_{3,3} has 9 edges and IS Hamiltonian (m=n=3≥2), yet NON-planar!',
      },
    ],
    tables: [
      {
        title: 'Summary of Classic Graph Families',
        headers: ['Graph', 'Vertices', 'Edges', 'Chromatic χ', 'Planar?', 'Hamiltonian?'],
        rows: [
          ['Complete K_4', '4', '6', '4', 'Yes', 'Yes'],
          ['Complete K_5', '5', '10', '5', 'No', 'Yes'],
          ['Complete Bipartite K_{3,3}', '6', '9', '2', 'No', 'Yes (m=n=3≥2)'],
          ['Tree T_n (n≥2)', 'n', 'n - 1', '2', 'Yes', 'No (acyclic)'],
          ['Cycle C_n (n≥3)', 'n', 'n', '2 (even) / 3 (odd)', 'Yes', 'Yes'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Kahn’s Algorithm for DAG Topological Ordering (ch01-q0377)',
        language: 'python',
        code: `from collections import deque
def topo_sort(V, edges):
    indeg = {v: 0 for v in V}
    adj = {v: [] for v in V}
    for u, v in edges:
        adj[u].append(v); indeg[v] += 1
    q = deque([v for v in V if indeg[v] == 0])
    order = []
    while q:
        u = q.popleft(); order.append(u)
        for w in adj[u]:
            indeg[w] -= 1
            if indeg[w] == 0: q.append(w)
    return order`,
        output: "topo_sort(['A','B','C','D'], [('A','B'),('A','C'),('B','C'),('B','D'),('D','C')]) -> ['A','B','D','C']",
        explanation:
          'Repeatedly dequeues zero in-degree vertices in O(|V| + |E|) time to yield a valid topological ordering of any DAG.',
      },
    ],
    diagrams: [
      {
        title: 'DAG Topological Ordering Example (PDF Pattern)',
        caption: 'Edges {AB, AC, BC, BD, DC} yield unique topological sort A → B → D → C',
        ascii: `    A ──────► B ──────► D
    │         │         │
    │         ▼         │
    └───────► C ◄───────┘
In-degrees: A=0, B=1, D=1, C=3  ==>  Order: A, B, D, C`,
      },
    ],
    workedExamples: [
      {
        title: 'Directed Graph Max In-Degree & Out-Degree (PDF Pattern)',
        problem:
          'In digraph V = {P, Q, R, S, T} with E = {PQ, RS, TP, PS, QR, PT, ST, QP, RQ, TS}, find the vertices with maximum in-degree and maximum out-degree.',
        steps: [
          'Count Out-degrees (first letter): P→{Q,S,T} = 3; Q→{R,P} = 2; R→{S,Q} = 2; S→{T} = 1; T→{P,S} = 2. Max out-degree = P (3).',
          'Count In-degrees (second letter): P←{T,Q} = 2; Q←{P,R} = 2; R←{Q} = 1; S←{R,P,T} = 3; T←{P,S} = 2. Max in-degree = S (3).',
          'Verify Handshaking for digraphs: Σout = 3+2+2+1+2 = 10 = |E|; Σin = 2+2+1+3+2 = 10 = |E|.',
        ],
        finalAnswer: 'Max in-degree: S (3); Max out-degree: P (3)',
      },
    ],
    exceptionsAndSpecialCases: [
      'A graph can be Eulerian without being Hamiltonian (e.g., two triangles sharing 1 vertex), and Hamiltonian without being Eulerian (e.g., K_4 where every vertex has odd degree 3!).',
      'K_4 drawn as a square with two crossing diagonals LOOKS non-planar, yet IS planar because one diagonal can be routed outside the square without crossing!',
    ],
    commonMisconceptions: [
      'Assuming E ≤ 3V - 6 guarantees planarity — FALSE! It is a NECESSARY condition only (K_{3,3} has E = 9 ≤ 3(6)-6 = 12, yet K_{3,3} is NON-planar!).',
      'Confusing Clique (maximal complete subgraph) with any complete subgraph.',
    ],
    examTips: [
      'For topological sort MCQs: simply find the vertex with in-degree 0 first (A), remove it, pick the next in-degree 0 vertex (B -> D -> C).',
      'Remember K_{m,n} Hamilton condition: m = n ≥ 2 (for m = n = 1, K_{1,1} is just a single edge — no cycle!).',
    ],
    realWorldApplications: [
      'PCB circuit routing (planarity), compiler register allocation (graph coloring), build dependency resolution (topological sort), and network routing (shortest paths & spanning trees).',
    ],
    connectionsToOtherTopics: [
      'Directly connects to Graph Algorithms (BFS, DFS, MST, Dijkstra) in Chapter 04/05 and Interconnection Topologies in Chapter 02 (Topic 02-16).',
    ],
    references: CH01_REFERENCES,
    pdfQuestionIds: [
      'ch01-q0374', 'ch01-q0375', 'ch01-q0376', 'ch01-q0377', 'ch01-q0378', 'ch01-q0379',
      'ch01-q0380', 'ch01-q0381', 'ch01-q0382',
    ],
  },
];

const learningChecklist = [
  'Convert integers and fractions smoothly between Binary, Octal, Decimal, Hexadecimal, and arbitrary bases, and solve unknown-radix equations.',
  'Compute (r-1)’s and r’s complements in any base (2, 7, 10, 16) and state exact signed ranges for Sign-Magnitude, 1’s, and 2’s complement.',
  'Encode and decode 32-bit IEEE 754 single-precision floating-point numbers (Sign, Biased Exponent with bias 127, implicit-1 Mantissa) and understand guard bits.',
  'Differentiate BCD, Excess-3, 2421 (self-complementing), Gray code (XOR conversions), ASCII/EBCDIC/ISCII, and compute Hamming distance & parity syndromes.',
  'Draw truth tables, De Morgan bubbled equivalences, universal NAND/NOR realizations (minimum gate counts), and compare TTL/CMOS/ECL logic families.',
  'Apply all Boolean algebra axioms, Duality vs Complement, Stone’s 2^k finite Boolean algebra theorem, and count 2^(2^n) functions & 2^(2^(n-1)) self-dual functions.',
  'Simplify Boolean expressions using Consensus & Absorption laws, Canonical SOP (Σm) / POS (ΠM), 2–4 variable K-Maps with Don’t-Cares, and Quine-McCluskey.',
  'Design and analyze Half/Full Adders, Subtractors, Controlled XOR Adder-Subtractors, BCD Adders (+6 correction), and n×n Parallel Multipliers.',
  'Use MUX, DEMUX, Decoders, Encoders, and PLDs (PROM/PAL/PLA) to realize logic and compute exact 2^n × m ROM sizes.',
  'Master SR, JK, D, and T Flip-Flop characteristic & excitation tables, explain Master-Slave resolution of Race-Around, and distinguish multivibrator types.',
  'Design and analyze Ripple vs Synchronous counters, Mod-N flip-flop counts, cascaded frequency division, Ring/Johnson counters, Ring oscillators, and FSM tables.',
  'Apply Set operations, the universal cardinality chain |A-B| ≤ |A⊕B| ≤ |A∪B| ≤ |A|+|B|, and Inclusion-Exclusion.',
  'Verify relation properties, compute relation counts, equivalence closures, Bell & Stirling partition counts, POSET Hasse diagrams, and Fuzzy compositions.',
  'Determine function bijectivity/invertibility, ranges, Pigeonhole bounds, and map set operations to Relational Algebra (σ, π, ×, cardinality, degree).',
  'Test tautologies via falsification, apply implication/exportation/quantifier-negation laws, Constructive Dilemma, modular clock arithmetic, and regex precedence.',
  'Solve multiset/block/digit-sum combinatorics, linear recurrences & Master Theorem, Handshaking Lemma, topological sort, Euler/Hamilton, and Kuratowski planarity.',
];

const importantConceptsToRemember = [
  { category: 'Formula', title: 'Minimum Bits for Unsigned N', detail: 'bits(N) = ⌊log₂(N)⌋ + 1. Therefore 4096 (= 2¹²) needs 13 bits, not 12!' },
  { category: 'Rule', title: '2’s Complement Asymmetric Range', detail: 'n-bit 2’s complement covers [-2^(n-1), +2^(n-1) - 1] (8-bit: -128 to +127) with a unique 0; pattern 1000...0 equals its own 2’s complement.' },
  { category: 'Formula', title: 'IEEE 754 Single Precision (32-bit)', detail: '1 Sign + 8 Exponent (bias 127) + 23 Mantissa; V = (-1)^S × (1.M)₂ × 2^(E-127); ~6–7 decimal digits precision.' },
  { category: 'Fact', title: 'Self-Complementing Codes', detail: 'Excess-3 and 2421 are self-complementing codes (1’s complement of code(d) = code(9-d)). 8421 BCD is NOT self-complementing.' },
  { category: 'Rule', title: 'Gray Code & XOR Conversion', detail: 'Gray code is unweighted and unit-distance (Hamming distance = 1 between adjacent states). Converting n-bit Binary ↔ Gray uses (n - 1) XOR gates.' },
  { category: 'Difference', title: 'Duality vs Complement', detail: 'Dual swaps (+ ↔ ·) and (0 ↔ 1) ONLY; Complement swaps (+ ↔ ·), (0 ↔ 1), AND complements every literal (A ↔ A’).' },
  { category: 'Fact', title: 'Universal Gates & Linear Separability', detail: 'NAND = Bubbled OR (SOP); NOR = Bubbled AND (POS). Minimum 2-input NANDs for XOR = 4. XOR & XNOR are linearly inseparable (no single perceptron).' },
  { category: 'Fact', title: 'Fastest Logic Family & Figure of Merit', detail: 'ECL is the fastest logic family; CMOS has lowest static power; Figure of Merit (FOM) = Propagation Delay × Power Dissipation.' },
  { category: 'Formula', title: 'Counting Boolean & Self-Dual Functions', detail: 'Total n-variable Boolean functions = 2^(2^n); Self-dual functions = 2^(2^(n-1)); Every finite Boolean algebra has 2^k elements (never 5!).' },
  { category: 'Rule', title: 'Consensus Theorem', detail: 'AB + A’C + BC = AB + A’C (dual: (A+B)(A’+C)(B+C) = (A+B)(A’+C)) removes the redundant consensus term immediately.' },
  { category: 'Formula', title: 'ROM / PROM Size for Combinational Circuits', detail: 'n total inputs and m outputs require a 2^n × m ROM (e.g., 16:1 MUX has 16+4=20 inputs => 2²⁰ × 1 = 1M × 1 PROM).' },
  { category: 'Difference', title: 'PROM vs PAL vs PLA', detail: 'PROM = Fixed AND, Prog OR; PAL = Prog AND, Fixed OR; PLA = Both AND and OR programmable.' },
  { category: 'Fact', title: '4-Bit Binary Adder & Multiplier Counts', detail: '4-bit parallel adder without Cin = 1 HA + 3 FA (= 7 HA + 3 OR). 4×4 parallel multiplier = 16 AND gates. Controlled Adder-Subtractor uses XOR gates.' },
  { category: 'Difference', title: 'Latch vs Flip-Flop & Multivibrators', detail: 'Latch = level-triggered; Flip-Flop = edge-triggered 1-bit Bistable Multivibrator (2 stable states). Astable multivibrator has 2 quasi-stable states (clock generator).' },
  { category: 'Rule', title: 'JK Race-Around Condition', detail: 'Occurs in level-triggered JK when J=K=1 and t_pulse > t_pd; cured by Master-Slave JK or Edge-Triggering. Clocked D FF has no race-around.' },
  { category: 'Formula', title: 'Counters & Frequency Division', detail: 'Mod-M counter needs ⌈log₂ M⌉ FFs (Mod-264/272 => 9 FFs). Cascaded f_out = f_in / (M₁×M₂×...). Ring = N states; Johnson (Twisted Ring) = 2N states.' },
  { category: 'Formula', title: 'Set Cardinality Inequality Chain', detail: '|A - B| ≤ |A ⊕ B| ≤ |A ∪ B| ≤ |A| + |B|, and (A - B) ∩ (B - A) = ∅.' },
  { category: 'Formula', title: 'Counting Relations & Equivalence Partitions', detail: 'Total = 2^(n²), Reflexive = 2^(n²-n), Symmetric = 2^(n(n+1)/2). Equivalence relations = Bell number B_n (B_4 = 15); k classes = Stirling S(n,k) (S(5,3) = 25).' },
  { category: 'Rule', title: 'Invertible Functions & Logic Negations', detail: 'f is invertible iff Bijective (1-1 & Onto). ¬(P ↔ Q) ≡ P ↔ ¬Q. ¬(∃x H(x)) ≡ ∀x ¬H(x). Watch trap: (p∧q→r) ≢ (p→r)∧(q→r)!' },
  { category: 'Formula', title: 'Graph Theory Core Bounds', detail: 'Handshaking: Σdeg = 2|E|; Complete K_n edges = n(n-1)/2; Planar: V - E + F = 2 & E ≤ 3V - 6 (K_5, K_{3,3} non-planar); K_{m,n} Hamiltonian iff m = n ≥ 2.' },
];

writeTheoryChapter({
  chapterId: '01',
  overview:
    'Chapter 01 unites the two foundational pillars of Computer Science: Digital Logic Circuits (Number Systems, Boolean Algebra, K-Map Minimization, Combinational & Sequential Hardware) and Discrete Mathematical Structures (Sets, Relations, Functions, Propositional & Predicate Logic, Combinatorics, Recurrence Relations, and Graph Theory). Built from an exhaustive analysis of all 381 original PDF MCQs across all 10 subchapters, these textbook-grade notes pair crisp academic English definitions with intuitive Hinglish explanations, verified formulas, truth/excitation tables, ASCII circuit diagrams, and step-by-step numericals.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH01_REFERENCES,
});
