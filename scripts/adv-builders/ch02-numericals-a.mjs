// Chapter 02 — Programmatically Computed & Mathematically Verified Numericals (Part A: Subchapters 1–8 — 39 Qs)

function assert(cond, msg) {
  if (!cond) throw new Error(`Ch02-A Math Verification Failed: ${msg}`);
}

export function buildCh02NumericalsA() {
  const qs = [];

  // ===================== 1. STORED PROGRAM CONCEPT (2 Qs) =====================
  {
    // SP1: Amdahl's Law
    const f = 0.6, s = 4;
    const speedup = 1 / ((1 - f) + f / s); // 1 / (0.4 + 0.15) = 1 / 0.55 = 1.818...
    assert(Math.abs(speedup - 1.8181818) < 1e-5, 'SP1');
    qs.push({
      subChapter: 'Stored Program Concept',
      questionText: 'A floating-point unit optimization speeds up floating-point instructions by 4×. If floating-point instructions originally accounted for 60% of a program\'s execution time, what is the overall speedup according to Amdahl\'s Law?',
      correctText: '1.82× (approximately 20/11)',
      correctNote: 'S = 1 / [(1 - 0.60) + 0.60 / 4] = 1 / (0.40 + 0.15) = 1 / 0.55 ≈ 1.82×.',
      distractors: [
        { text: '2.40×', whyWrong: 'Multiplying 0.60 × 4 = 2.40 ignores the 40% unenhanced execution time completely!' },
        { text: '2.50×', whyWrong: '1 / (1 - 0.60) = 2.50× is the theoretical limit ONLY if the enhancement were INFINITELY fast (s = ∞), not 4×.' },
        { text: '1.60×', whyWrong: '1 / (0.40 + 0.225) is incorrect; 0.60 / 4 = 0.15, giving denominator 0.55 and speedup 1/0.55 = 1.82×.' },
      ],
      explanation: 'By Amdahl\'s Law: Speedup = 1 / [(1 - f) + (f / s)]. Plugging f = 0.60 and s = 4: new normalized time = 0.40 + 0.60/4 = 0.40 + 0.15 = 0.55. Overall Speedup = 1 / 0.55 = 20/11 ≈ 1.82×.',
      conceptSummary: 'Amdahl\'s Law: S = 1 / [(1 - f) + f/s]; always check that S ≤ 1/(1 - f).',
      example: 'If original runtime was 100 s: 40 s unchanged + 60/4 = 15 s enhanced = 55 s new runtime → 100 / 55 = 1.82×.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 1 (Amdahl\'s Law)',
      priority: 'High',
      conceptTag: 'amdahls-law-calculation',
    });
  }

  {
    // SP2: Little-Endian vs Big-Endian exact byte at address
    const bytesBE = ['12', '34', '56', '78'];
    const bytesLE = ['78', '56', '34', '12'];
    assert(bytesBE[2] === '56' && bytesLE[2] === '34', 'SP2');
    qs.push({
      subChapter: 'Stored Program Concept',
      questionText: 'The 32-bit hexadecimal integer 0x12345678 is stored in byte-addressable RAM starting at address 0x1000. Which byte value is stored at address 0x1002 in (a) Big-Endian and (b) Little-Endian systems, respectively?',
      correctText: '0x56 in Big-Endian; 0x34 in Little-Endian',
      correctNote: 'Big-Endian stores [12, 34, 56, 78] at [1000, 1001, 1002, 1003] → 0x56; Little-Endian stores [78, 56, 34, 12] → 0x34.',
      distractors: [
        { text: '0x34 in Big-Endian; 0x56 in Little-Endian', whyWrong: 'This swaps Big-Endian and Little-Endian byte placement.' },
        { text: '0x78 in Big-Endian; 0x12 in Little-Endian', whyWrong: '0x78 (BE) and 0x12 (LE) reside at address 0x1003 (the 4th byte), NOT at 0x1002 (the 3rd byte)!' },
        { text: '0x56 in Big-Endian; 0x65 in Little-Endian', whyWrong: 'Little-Endian reverses the order of BYTES, NEVER the nibbles/bits inside a single byte!' },
      ],
      explanation: 'The 4 bytes from MSB to LSB are 0x12, 0x34, 0x56, 0x78. In Big-Endian (MSB at lowest address): 1000→12, 1001→34, 1002→56, 1003→78. In Little-Endian (LSB at lowest address): 1000→78, 1001→56, 1002→34, 1003→12. Thus address 0x1002 holds 0x56 (BE) and 0x34 (LE).',
      conceptSummary: 'For 4-byte word B3 B2 B1 B0 at base A: Big-Endian puts [B3, B2, B1, B0] at [A..A+3]; Little-Endian puts [B0, B1, B2, B3].',
      example: 'Notice hex bytes themselves stay intact (0x34 never becomes 0x43).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy & William Stallings – COA (Endianness)',
      priority: 'High',
      conceptTag: 'endianness-byte-address-calc',
    });
  }

  // ===================== 2. COMPONENTS OF A COMPUTER SYSTEM (4 Qs) =====================
  {
    // Comp1: Address bus capacity
    const addrBits = 28;
    const mb = Math.pow(2, addrBits) / (1024 * 1024);
    assert(mb === 256, 'Comp1');
    qs.push({
      subChapter: 'Components of a Computer System',
      questionText: 'A byte-addressable computer has a 28-bit Address Bus and a 32-bit Data Bus. What is the maximum physical main memory capacity directly addressable by this CPU?',
      correctText: `${mb} MB`,
      correctNote: '2²⁸ bytes = 2⁸ × 2²⁰ bytes = 256 MB (data bus width does NOT change total byte-addressable capacity!).',
      distractors: [
        { text: '1 GB', whyWrong: '2²⁸ × 4 bytes = 1 GB would hold ONLY if memory were 32-bit WORD-addressable, NOT byte-addressable!' },
        { text: '128 MB', whyWrong: '128 MB = 2²⁷ bytes (27 address bits), not 28.' },
        { text: '512 MB', whyWrong: '512 MB = 2²⁹ bytes (29 address bits), not 28.' },
      ],
      explanation: 'With k address lines, a CPU can uniquely address 2^k locations. Because the system is BYTE-addressable (1 byte per address), maximum RAM = 2²⁸ × 1 byte = 2⁸ × 2²⁰ bytes = 256 MB. The 32-bit data bus determines transfer speed (4 bytes/cycle), not the byte-addressable capacity.',
      conceptSummary: 'Max addressable memory = 2^(address_bus_bits) × (size per addressable unit). Byte-addressable → 2^k bytes.',
      example: '20-bit → 1 MB; 24-bit → 16 MB; 28-bit → 256 MB; 32-bit → 4 GB.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'NCERT Class 11 CS, Ch. 1 & Morris Mano – CSA (Address Bus Capacity)',
      priority: 'High',
      conceptTag: 'address-bus-memory-capacity',
    });
  }

  {
    // Comp2: Bus bandwidth in GB/s
    const busBytes = 64 / 8; // 8 bytes
    const freqMHz = 400; // 400 million transfers/sec
    const bwGBs = (busBytes * freqMHz) / 1000; // 3.2 GB/s
    assert(Math.abs(bwGBs - 3.2) < 1e-9, 'Comp2');
    qs.push({
      subChapter: 'Components of a Computer System',
      questionText: 'A synchronous system bus is 64 bits wide and transfers one 64-bit word on every clock cycle at a bus clock frequency of 400 MHz. What is the peak data transfer rate (bus bandwidth) in GB/s (where 1 GB = 10⁹ bytes)?',
      correctText: '3.2 GB/s',
      correctNote: '64 bits = 8 bytes per cycle; 8 bytes × 400 × 10⁶ cycles/s = 3.2 × 10⁹ bytes/s = 3.2 GB/s.',
      distractors: [
        { text: '25.6 GB/s', whyWrong: '64 × 400 MHz = 25.6 G BITS/s (Gbps), forgetting to divide by 8 to convert bits into BYTES!' },
        { text: '1.6 GB/s', whyWrong: '1.6 GB/s corresponds to a 32-bit (4-byte) bus at 400 MHz, not a 64-bit bus.' },
        { text: '6.4 GB/s', whyWrong: '6.4 GB/s would require Double Data Rate (DDR, 2 transfers/clock) or 800 MHz, not 1 transfer/clock at 400 MHz.' },
      ],
      explanation: 'Bus Bandwidth = (Data Bus Width in Bytes) × (Transfers per Second) = (64 / 8 bytes) × (400 × 10⁶ / s) = 8 × 400 × 10⁶ B/s = 3.2 × 10⁹ B/s = 3.2 GB/s.',
      conceptSummary: 'Bus Bandwidth (B/s) = (Bus Width in bits / 8) × Transfer Rate (Hz). Watch bits (Gb/s) vs Bytes (GB/s)!',
      example: 'A 64-bit DDR bus at 400 MHz clock (800 MT/s) achieves 8 × 800 M = 6.4 GB/s (PC-6400).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'William Stallings – COA, Ch. 3 (Bus Bandwidth)',
      priority: 'High',
      conceptTag: 'bus-bandwidth-calculation',
    });
  }

  {
    // Comp3: Address & Data pins for 64K x 16 RAM chip
    const addrPins = Math.log2(64 * 1024); // 16
    const dataPins = 16;
    assert(addrPins === 16 && dataPins === 16, 'Comp3');
    qs.push({
      subChapter: 'Components of a Computer System',
      questionText: 'How many address input lines and data I/O lines are required on a single 64K × 16 static RAM chip (non-multiplexed)?',
      correctText: `${addrPins} address lines and ${dataPins} data lines`,
      correctNote: '64K = 2⁶ × 2¹⁰ = 2¹⁶ words ⇒ 16 address lines; word width is 16 bits ⇒ 16 data lines.',
      distractors: [
        { text: '16 address lines and 8 data lines', whyWrong: '8 data lines corresponds to a 64K × 8 chip; here each word is 16 bits wide.' },
        { text: '17 address lines and 16 data lines', whyWrong: '2¹⁷ = 128K words, not 64K (2¹⁶ = 65,536 = 64K).' },
        { text: '64 address lines and 16 data lines', whyWrong: 'Address lines grow logarithmically (log₂ 65,536 = 16), NOT linearly!' },
      ],
      explanation: 'For an M × N memory chip: number of address pins = log₂(M), number of data pins = N, total capacity = M × N bits. Here M = 64K = 2¹⁶ ⇒ 16 address lines; N = 16 ⇒ 16 data lines (capacity = 128 KB = 1 Mbit).',
      conceptSummary: 'M × N memory chip: Address pins = log₂(M); Data pins = N; Total bits = M × N.',
      example: 'A 4M × 8 chip needs log₂(2²²) = 22 address lines and 8 data lines.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 12 (RAM Chip Organization)',
      priority: 'High',
      conceptTag: 'memory-chip-address-data-pins',
    });
  }

  {
    // Comp4: Building 64K x 16 RAM from 4K x 8 chips
    const rows = 64 / 4; // 16
    const cols = 16 / 8; // 2
    const chips = rows * cols; // 32
    const decBits = Math.log2(rows); // 4 -> 4x16 decoder
    assert(chips === 32 && decBits === 4, 'Comp4');
    qs.push({
      subChapter: 'Components of a Computer System',
      questionText: 'How many 4K × 8 RAM chips are required to construct a 64K × 16 main memory module, and what decoder size is needed to select the chip rows?',
      correctText: `${chips} chips and a 4-to-16 decoder`,
      correctNote: '(64K / 4K) = 16 rows × (16 / 8) = 2 chips per row → 16 × 2 = 32 chips; selecting 1 of 16 rows requires a 4-to-16 decoder (using upper 4 of the 16 address bits).',
      distractors: [
        { text: '16 chips and a 4-to-16 decoder', whyWrong: '16 chips of 4K × 8 only build a 64K × 8 memory; doubling the word width from 8 bits to 16 bits doubles the chip count to 32!' },
        { text: '32 chips and a 5-to-32 decoder', whyWrong: 'Each pair of chips shares the SAME row Chip-Select (forming one 16-bit word in parallel), so only 16 row selects (4-to-16 decoder) are needed—NOT 32!' },
        { text: '64 chips and a 6-to-64 decoder', whyWrong: '(64K × 16) / (4K × 8) = 16 × 2 = 32 chips, not 64.' },
      ],
      explanation: 'Step 1 (Word-width expansion): 16 / 8 = 2 chips placed side-by-side form a 4K × 16 row. Step 2 (Word-count expansion): 64K / 4K = 16 such rows stacked vertically. Total chips = 16 × 2 = 32. The 16-bit system address sends A₀–A₁₁ (12 bits) to every 4K chip and A₁₂–A₁₅ (4 bits) into a 4-to-16 decoder driving the 16 row Chip-Select lines.',
      conceptSummary: 'Chips needed = (Target_Words / Chip_Words) × (Target_Width / Chip_Width). Decoder selects rows = log₂(Target_Words / Chip_Words).',
      example: 'Check total bits: 32 × (4K × 8) = 1,024 Kbits = 64K × 16 ✓.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 12 (Memory Expansion)',
      priority: 'High',
      conceptTag: 'ram-chip-expansion-calculation',
    });
  }

  // ===================== 3. MACHINE INSTRUCTION (3 Qs) =====================
  {
    // MI1: Expanding Opcode problem (16-bit inst, 4-bit register fields)
    // 16-bit inst, 2-addr uses 2*4 = 8 bits for regs -> 8-bit opcode -> 2^8 = 256 slots.
    // Suppose 250 two-address instructions exist -> 256 - 250 = 6 free prefixes.
    // Each prefix expands into 4-bit field -> 6 * 2^4 = 96 one-address slots.
    // Suppose 90 one-address instructions exist -> 96 - 90 = 6 free prefixes.
    // Each expands into final 4-bit field -> 6 * 2^4 = 96 zero-address instructions!
    const twoAddr = 250, oneAddr = 90;
    const remAfter2 = (1 << 8) - twoAddr; // 6
    const maxOne = remAfter2 * (1 << 4); // 96
    const remAfter1 = maxOne - oneAddr; // 6
    const maxZero = remAfter1 * (1 << 4); // 96
    assert(remAfter2 === 6 && maxOne === 96 && maxZero === 96, 'MI1');
    qs.push({
      subChapter: 'Machine Instruction',
      questionText: 'A processor uses 16-bit fixed-length instructions with 4-bit register specifiers. If the ISA already defines 250 two-register instructions and 90 one-register instructions using an expanding opcode scheme, what is the MAXIMUM number of zero-register instructions that can still be encoded?',
      correctText: `${maxZero}`,
      correctNote: '2⁸ = 256 2-reg slots → 256 - 250 = 6 free prefixes → 6 × 2⁴ = 96 1-reg slots → 96 - 90 = 6 free prefixes → 6 × 2⁴ = 96 zero-reg instructions!',
      distractors: [
        { text: '6', whyWrong: '6 is the number of remaining 12-bit prefixes BEFORE expanding into the final 4-bit field (each prefix yields 2⁴ = 16 zero-register opcodes).' },
        { text: '16', whyWrong: '16 = 1 × 2⁴ assumes only 1 prefix remains instead of 6 prefixes.' },
        { text: '102', whyWrong: 'Verify arithmetic: (256 - 250)×16 = 96; (96 - 90)×16 = 96 (not 102).' },
      ],
      explanation: 'Total 16-bit bit-pattern budget = 2¹⁶ = 65,536. Each 2-register instruction consumes 2⁸ = 256 bit patterns (250 × 256 = 64,000). Each 1-register instruction consumes 2⁴ = 16 bit patterns (90 × 16 = 1,440). Each 0-register instruction consumes 1 bit pattern. Remaining = 65,536 - 64,000 - 1,440 = 96!',
      conceptSummary: 'Expanding opcode budget check: Σ (count_i × 2^(operand_bits_i)) ≤ 2^(instruction_width).',
      example: 'Check total patterns: 250(256) + 90(16) + 96(1) = 64,000 + 1,440 + 96 = 65,536 = 2¹⁶ ✓.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'William Stallings – COA, Ch. 13 (Expanding Opcodes Numerical)',
      priority: 'High',
      conceptTag: 'expanding-opcode-calculation',
    });
  }

  {
    // MI2: Memory fetches for 48-bit instruction over 16-bit data bus
    const instBits = 48, busBits = 16;
    const fetches = Math.ceil(instBits / busBits);
    assert(fetches === 3, 'MI2');
    qs.push({
      subChapter: 'Machine Instruction',
      questionText: 'A CISC processor has a 16-bit external data bus and byte-addressable memory. If a variable-length machine instruction is 48 bits long (aligned on a 16-bit boundary) starting at address 0x2000, how many memory read cycles are required to fetch it, and what will PC hold immediately after fetching it?',
      correctText: `${fetches} memory read cycles; PC = 0x2006`,
      correctNote: '48 bits / 16 bits per cycle = 3 memory fetches; 48 bits = 6 bytes, so byte-addressed PC advances from 0x2000 to 0x2000 + 6 = 0x2006.',
      distractors: [
        { text: '3 memory read cycles; PC = 0x2003', whyWrong: 'Because memory is BYTE-addressable, a 48-bit instruction occupies 48/8 = 6 bytes (PC = 0x2006), NOT 3 bytes!' },
        { text: '6 memory read cycles; PC = 0x2006', whyWrong: 'A 16-bit data bus transfers 2 bytes per read cycle, so 6 bytes take only 6 / 2 = 3 read cycles, not 6.' },
        { text: '1 memory read cycle; PC = 0x2006', whyWrong: 'A 16-bit bus cannot fetch 48 bits in a single read cycle.' },
      ],
      explanation: 'Instruction length = 48 bits = 6 bytes. Over a 16-bit (2-byte) external data bus, fetching 6 aligned bytes requires 6 / 2 = 3 memory read cycles. Since RAM is byte-addressable, PC increments by the instruction\'s byte length: 0x2000 + 6 = 0x2006.',
      conceptSummary: 'Fetch cycles = ⌈inst_bytes / bus_bytes⌉; next PC (byte-addressable) = current PC + inst_bytes.',
      example: 'In 8086 (16-bit bus), a 6-byte instruction takes 3 aligned memory reads and advances IP by +6.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'William Stallings – COA, Ch. 3 & 13 (Instruction Fetch & Bus Width)',
      priority: 'High',
      conceptTag: 'instruction-fetch-cycles-and-pc',
    });
  }

  {
    // MI3: 32-bit I-type instruction immediate field range
    const totalBits = 32, opBits = 6, regBits = 5, numRegs = 2;
    const immBits = totalBits - opBits - regBits * numRegs; // 16
    const minSigned = -(1 << (immBits - 1));
    const maxSigned = (1 << (immBits - 1)) - 1;
    assert(immBits === 16 && minSigned === -32768 && maxSigned === 32767, 'MI3');
    qs.push({
      subChapter: 'Machine Instruction',
      questionText: 'A 32-bit fixed-length RISC I-type instruction contains a 6-bit opcode, two register fields (for a CPU with 32 general-purpose registers), and a signed 2\'s complement immediate field filling all remaining bits. How many bits wide is the immediate field, and what range of signed integers can it encode?',
      correctText: `${immBits} bits; range ${minSigned} to +${maxSigned}`,
      correctNote: '32 registers need log₂(32) = 5 bits each → 32 - 6 - 2(5) = 16 bits remaining → 16-bit 2\'s complement spans [-2¹⁵, 2¹⁵ - 1] = [-32768, +32767].',
      distractors: [
        { text: '16 bits; range 0 to 65535', whyWrong: '[0, 65535] is the UNSIGNED 16-bit range, whereas the question explicitly specifies a SIGNED 2\'s complement immediate.' },
        { text: '21 bits; range -1048576 to +1048575', whyWrong: '32 - 6 - 5 = 21 forgets that there are TWO 5-bit register fields (10 bits total, not 5).' },
        { text: '14 bits; range -8192 to +8191', whyWrong: '32 registers require 5 bits (2⁵ = 32), not 6 bits.' },
      ],
      explanation: 'Each of the two register specifiers requires ⌈log₂ 32⌉ = 5 bits. Remaining bits for immediate = 32 - 6 - 5 - 5 = 16 bits. In 16-bit 2\'s complement, signed values range from -2¹⁵ (-32,768) to +2¹⁵ - 1 (+32,767). (This is the exact MIPS32 I-type format!)',
      conceptSummary: 'Bit-budget check: Inst_Width = Opcode + Σ Reg_Fields + Immediate; k-bit signed immediate = [-2^(k-1), 2^(k-1) - 1].',
      example: 'MIPS `ADDI $t0, $t1, -500` uses this exact 6 + 5 + 5 + 16 = 32-bit layout.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 2 (I-Type Instruction)',
      priority: 'High',
      conceptTag: 'instruction-bit-budget-immediate',
    });
  }

  // ===================== 4. OP CODES AND OPERANDS (3 Qs) =====================
  {
    // OO1: Minimum opcode bits for 110 instructions & unused opcodes
    const ops = 110;
    const opBits = Math.ceil(Math.log2(ops)); // 7
    const unused = (1 << opBits) - ops; // 128 - 110 = 18
    assert(opBits === 7 && unused === 18, 'OO1');
    qs.push({
      subChapter: 'Op codes and Operands',
      questionText: `An ISA must support ${ops} distinct machine operations using a fixed-width opcode field. What is the minimum number of bits required for the opcode, and how many bit patterns remain unused for future extensions?`,
      correctText: `${opBits} bits and ${unused} unused opcodes`,
      correctNote: '2⁶ = 64 < 110 ≤ 128 = 2⁷ ⇒ 7 bits required; 128 - 110 = 18 unused opcode bit patterns.',
      distractors: [
        { text: '6 bits and 46 unused opcodes', whyWrong: '6 bits only encode 2⁶ = 64 operations, which cannot represent 110 distinct opcodes.' },
        { text: '8 bits and 146 unused opcodes', whyWrong: '8 bits (256 codes) is NOT the minimum; 7 bits (128 codes) already accommodates 110 operations.' },
        { text: '7 bits and 17 unused opcodes', whyWrong: '2⁷ = 128, and 128 - 110 = 18 (not 17).' },
      ],
      explanation: 'Opcode bit width = ⌈log₂(N_ops)⌉ = ⌈log₂(110)⌉ = 7 bits (since 2⁷ = 128 ≥ 110). Remaining unused opcodes = 2⁷ - 110 = 128 - 110 = 18.',
      conceptSummary: 'Minimum opcode bits for N ops = ⌈log₂ N⌉; unused opcodes = 2^(⌈log₂ N⌉) - N.',
      example: 'For 65 ops: ⌈log₂ 65⌉ = 7 bits, leaving 128 - 65 = 63 unused codes.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'William Stallings – COA, Ch. 13 (Opcode Bit Width)',
      priority: 'High',
      conceptTag: 'min-opcode-bits-unused',
    });
  }

  {
    // OO2: Total instruction size (rounded up to bytes)
    const opB = Math.ceil(Math.log2(48)); // 6
    const regB = Math.ceil(Math.log2(32)); // 5
    const memB = 12;
    const totalB = opB + 2 * regB + memB; // 6 + 10 + 12 = 28 bits -> 4 bytes if byte-aligned
    assert(opB === 6 && regB === 5 && totalB === 28, 'OO2');
    qs.push({
      subChapter: 'Op codes and Operands',
      questionText: 'A processor supports 48 distinct operations, has 32 general-purpose registers, and uses an instruction format containing 1 opcode, 2 register operands, and 1 direct 12-bit memory offset. What is the MINIMUM number of bits required per instruction (and minimum whole bytes if instructions must be an integer number of bytes)?',
      correctText: `${totalB} bits (4 bytes)`,
      correctNote: '⌈log₂ 48⌉ = 6 (opcode) + 2 × ⌈log₂ 32⌉ = 10 (two registers) + 12 (offset) = 28 bits; rounded up to whole bytes: ⌈28/8⌉ = 4 bytes (32 bits).',
      distractors: [
        { text: '23 bits (3 bytes)', whyWrong: '6 + 5 + 12 = 23 bits forgets that there are TWO register operands (5 + 5 = 10 bits, not 5).' },
        { text: '24 bits (3 bytes)', whyWrong: '24 bits is too small to fit 6 + 5 + 5 + 12 = 28 bits.' },
        { text: '30 bits (4 bytes)', whyWrong: '48 ops need 6 bits (2⁶ = 64), and 32 regs need 5 bits (2⁵ = 32), summing to 28 bits (not 30).' },
      ],
      explanation: 'Compute each field: Opcode = ⌈log₂ 48⌉ = 6 bits; Register 1 = ⌈log₂ 32⌉ = 5 bits; Register 2 = 5 bits; Memory offset = 12 bits. Total = 6 + 5 + 5 + 12 = 28 bits. Since 3 bytes = 24 bits < 28 ≤ 32 bits = 4 bytes, minimum whole-byte instruction size is 4 bytes.',
      conceptSummary: 'Instruction width = ⌈log₂(#ops)⌉ + k·⌈log₂(#regs)⌉ + address/imm bits; byte-aligned size = ⌈bits / 8⌉ bytes.',
      example: 'The 4 unused padding bits (32 - 28 = 4) can later encode addressing modes or predication flags.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 8 (Instruction Format Design)',
      priority: 'High',
      conceptTag: 'instruction-format-total-bits',
    });
  }

  {
    // OO3: Max registers addressable in a 24-bit 3-register instruction with 6-bit opcode
    const instBits = 24, opBits = 6;
    const perReg = (instBits - opBits) / 3; // 18 / 3 = 6 bits
    const maxRegs = 1 << perReg; // 64
    assert(perReg === 6 && maxRegs === 64, 'OO3');
    qs.push({
      subChapter: 'Op codes and Operands',
      questionText: 'A 24-bit fixed-length 3-address RISC instruction allocates 6 bits to the opcode and divides all remaining bits equally among 3 register operand fields. What is the MAXIMUM number of architectural registers this processor can address?',
      correctText: `${maxRegs} registers`,
      correctNote: '(24 - 6) / 3 = 6 bits per register field ⇒ 2⁶ = 64 addressable registers.',
      distractors: [
        { text: '18 registers', whyWrong: '18 is the total remaining BITS (24 - 6), not the register count.' },
        { text: '32 registers', whyWrong: '32 = 2⁵ uses only 5 bits per register, leaving 3 bits unused instead of using all 6 bits per field.' },
        { text: '128 registers', whyWrong: '128 = 2⁷ requires 7 × 3 = 21 register bits + 6 opcode bits = 27 bits > 24 bits.' },
      ],
      explanation: 'Remaining bits for operands = 24 - 6 = 18 bits. Divided equally among 3 register fields: 18 / 3 = 6 bits per register specifier. Each 6-bit field can uniquely address 2⁶ = 64 registers.',
      conceptSummary: 'Max registers from r-bit field = 2^r; here r = (24 - 6) / 3 = 6 → 2⁶ = 64 registers.',
      example: 'Notice how tightly instruction width constrains register file size: 16-bit 3-reg ISAs often allow only 8 registers (3 bits each).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 2',
      priority: 'Medium',
      conceptTag: 'max-registers-from-instruction-width',
    });
  }

  // ===================== 5. INSTRUCTION CYCLE (4 Qs) =====================
  {
    // IC1: Weighted average CPI & CPU execution time
    // Mix: 50% ALU (CPI 1), 20% Load (CPI 5), 10% Store (CPI 3), 20% Branch (CPI 2)
    const cpi = 0.50 * 1 + 0.20 * 5 + 0.10 * 3 + 0.20 * 2; // 0.5 + 1.0 + 0.3 + 0.4 = 2.2
    const ic = 1e9; // 10^9 insts
    const freq = 2e9; // 2 GHz
    const execTime = (ic * cpi) / freq; // 1.1 seconds
    assert(Math.abs(cpi - 2.2) < 1e-9 && Math.abs(execTime - 1.1) < 1e-9, 'IC1');
    qs.push({
      subChapter: 'Instruction Cycle',
      questionText: 'A benchmark executes 10⁹ instructions on a 2 GHz CPU with the following instruction mix: 50% ALU (CPI = 1), 20% Load (CPI = 5), 10% Store (CPI = 3), and 20% Branch (CPI = 2). What are the average CPI and total CPU execution time?',
      correctText: 'Average CPI = 2.2; Execution Time = 1.1 seconds',
      correctNote: 'CPI = 0.5(1) + 0.2(5) + 0.1(3) + 0.2(2) = 0.5 + 1.0 + 0.3 + 0.4 = 2.2; Time = (10⁹ × 2.2) / (2 × 10⁹ Hz) = 1.1 s.',
      distractors: [
        { text: 'Average CPI = 2.75; Execution Time = 1.375 seconds', whyWrong: '2.75 = (1 + 5 + 3 + 2) / 4 takes an UNWEIGHTED average, ignoring the instruction frequencies!' },
        { text: 'Average CPI = 2.2; Execution Time = 4.4 seconds', whyWrong: 'Multiplying by 2 GHz instead of dividing by 2 GHz gives 4.4 s; Execution Time = (IC × CPI) / Clock_Rate.' },
        { text: 'Average CPI = 2.0; Execution Time = 1.0 seconds', whyWrong: 'Verify sum: 0.50 + 1.00 + 0.30 + 0.40 = 2.20, not 2.00.' },
      ],
      explanation: 'Weighted average CPI = Σ (f_i × CPI_i) = 0.50(1) + 0.20(5) + 0.10(3) + 0.20(2) = 2.20 cycles/instruction. CPU Execution Time = (IC × CPI) / f_clk = (10⁹ × 2.2) / (2 × 10⁹) = 1.1 seconds.',
      conceptSummary: 'Weighted CPI = Σ(fraction_i × CPI_i); CPU Time = (IC × CPI) / Clock_Rate.',
      example: 'Notice that although Loads are only 20% of instructions, they account for 1.0 / 2.2 = 45.5% of total CPU time!',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 1 (CPI & Execution Time)',
      priority: 'High',
      conceptTag: 'weighted-cpi-execution-time',
    });
  }

  {
    // IC2: MIPS rating calculation
    const freqHz = 2.4e9, cpi = 1.5;
    const mips = freqHz / (cpi * 1e6); // 1600 MIPS
    assert(mips === 1600, 'IC2');
    qs.push({
      subChapter: 'Instruction Cycle',
      questionText: 'A processor runs at a clock frequency of 2.4 GHz and achieves an average CPI of 1.5 on a benchmark. What is its MIPS (Million Instructions Per Second) rating on this benchmark?',
      correctText: `${mips} MIPS`,
      correctNote: 'MIPS = Clock_Rate / (CPI × 10⁶) = (2400 × 10⁶) / (1.5 × 10⁶) = 1600 MIPS.',
      distractors: [
        { text: '3600 MIPS', whyWrong: 'Multiplying 2400 × 1.5 = 3600 is backwards—higher CPI means FEWER instructions per second, so divide by CPI!' },
        { text: '160 MIPS', whyWrong: '2.4 GHz = 2400 MHz (not 240 MHz), so 2400 / 1.5 = 1600 MIPS.' },
        { text: '2400 MIPS', whyWrong: '2400 MIPS assumes CPI = 1.0, ignoring the actual CPI = 1.5.' },
      ],
      explanation: 'MIPS = IC / (Execution_Time × 10⁶) = Clock_Rate / (CPI × 10⁶). Substituting 2.4 GHz = 2400 MHz and CPI = 1.5: MIPS = 2400 / 1.5 = 1600 MIPS.',
      conceptSummary: 'MIPS = Clock_Rate(MHz) / CPI. Caution: MIPS cannot reliably compare two CPUs with different ISAs (RISC vs CISC)!',
      example: 'At 2.4 GHz and CPI = 1.5, the CPU completes 1.6 billion instructions per second = 1600 MIPS.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'William Stallings – COA, Ch. 2 (MIPS Rate)',
      priority: 'High',
      conceptTag: 'mips-rating-calculation',
    });
  }

  {
    // IC3: Compiler optimization trade-off (IC drops 15%, CPI rises 10% -> Speedup)
    const oldTime = 1.0;
    const newTime = 0.85 * 1.10; // 0.935
    const speedup = oldTime / newTime; // 1.0695... -> ~1.07x (6.5% faster time)
    assert(Math.abs(newTime - 0.935) < 1e-9 && Math.abs(speedup - 1.0695187) < 1e-5, 'IC3');
    qs.push({
      subChapter: 'Instruction Cycle',
      questionText: 'A new optimizing compiler reduces a program\'s dynamic Instruction Count (IC) by 15%, but because it uses slightly more complex instructions, average CPI increases by 10% on the same CPU (unchanged clock rate). What is the net effect on CPU execution time?',
      correctText: 'Execution time decreases by 6.5% (new time is 0.935× original, a 1.07× speedup)',
      correctNote: 'New Time / Old Time = (0.85 × IC) × (1.10 × CPI) / (IC × CPI) = 0.85 × 1.10 = 0.935 ⇒ 6.5% reduction in execution time.',
      distractors: [
        { text: 'Execution time decreases by 5.0% (because -15% + 10% = -5%)', whyWrong: 'Percentage changes in a product MULTIPLY (0.85 × 1.10 = 0.935 → -6.5%), they do NOT simply add (-15% + 10% = -5%)!' },
        { text: 'Execution time increases by 5.0%', whyWrong: '0.85 × 1.10 = 0.935 < 1, so the program becomes FASTER, not slower.' },
        { text: 'Execution time remains completely unchanged', whyWrong: 'The 15% reduction in IC outweighs the 10% rise in CPI (0.85 × 1.10 = 0.935).' },
      ],
      explanation: 'Using CPU Time = IC × CPI × T_clk: T_new / T_old = (0.85·IC × 1.10·CPI × T_clk) / (IC × CPI × T_clk) = 0.85 × 1.10 = 0.935. Thus runtime drops by (1 - 0.935) = 6.5%, corresponding to Speedup = 1 / 0.935 ≈ 1.07×.',
      conceptSummary: 'Multiplicative performance scaling: T_new / T_old = (IC_new/IC_old) × (CPI_new/CPI_old) × (f_old/f_new).',
      example: 'A 100 s program drops to 93.5 s after recompiling with the new optimizer.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 1 (Compiler Impact on Performance)',
      priority: 'High',
      conceptTag: 'compiler-ic-cpi-tradeoff-calc',
    });
  }

  {
    // IC4: Interrupt service overhead percentage
    // 500 MHz CPU, timer interrupts at 10,000 Hz, each ISR takes 2,500 cycles -> 25,000,000 cycles/sec / 500,000,000 = 5%
    const fClk = 500e6, irqRate = 10000, isrCycles = 2500;
    const overheadPct = ((irqRate * isrCycles) / fClk) * 100;
    assert(overheadPct === 5, 'IC4');
    qs.push({
      subChapter: 'Instruction Cycle',
      questionText: 'A 500 MHz processor receives hardware interrupts at a rate of 10,000 interrupts per second. If context saving, executing the ISR, and returning take 2,500 clock cycles per interrupt, what percentage of total CPU time is spent servicing interrupts?',
      correctText: `${overheadPct}%`,
      correctNote: 'Cycles/sec spent on interrupts = 10,000 × 2,500 = 2.5 × 10⁷ cycles/s; Fraction = (2.5 × 10⁷) / (500 × 10⁶) = 0.05 = 5%.',
      distractors: [
        { text: '0.5%', whyWrong: 'Off by a factor of 10: 25 million / 500 million = 1/20 = 5%, not 0.5%.' },
        { text: '20%', whyWrong: '500 / 25 = 20 is the reciprocal (1/20 = 5%, not 20%).' },
        { text: '50%', whyWrong: '2.5 × 10⁷ is 5% of 5 × 10⁸, not 50%.' },
      ],
      explanation: 'Total CPU cycles available per second = 500 × 10⁶. Interrupt cycles consumed per second = 10,000 × 2,500 = 25 × 10⁶. Overhead percentage = (25 × 10⁶ / 500 × 10⁶) × 100% = 5%.',
      conceptSummary: 'Interrupt CPU overhead (%) = (Interrupt_Rate × Cycles_per_ISR / Clock_Frequency) × 100%.',
      example: 'This explains why 10 Gbps network cards use Interrupt Coalescing / NAPI: firing an IRQ per packet would hit 100% CPU overhead!',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 6 (I/O Interrupt Overhead)',
      priority: 'Medium',
      conceptTag: 'interrupt-cpu-overhead-calc',
    });
  }

  // ===================== 6. ORGANIZATION OF CENTRAL PROCESSING (3 Qs) =====================
  {
    // OCP1: Single-bus vs Three-bus cycle count for ADD R1, R2, R3
    const singleBusExecCycles = 3; // Y<-R2; Z<-Y+R3; R1<-Z
    const threeBusExecCycles = 1;  // BusA=R2, BusB=R3, BusC=R1
    assert(singleBusExecCycles === 3 && threeBusExecCycles === 1, 'OCP1');
    qs.push({
      subChapter: 'Organization of Central Processing',
      questionText: 'Excluding instruction fetch, how many internal datapath clock cycles are required to execute the register-to-register instruction `ADD R1, R2, R3` (`R1 ← R2 + R3`) on a classic Single-Bus CPU organization (with ALU latches Y and Z) versus a Three-Bus CPU organization?',
      correctText: `${singleBusExecCycles} cycles on a Single-Bus CPU; ${threeBusExecCycles} cycle on a Three-Bus CPU`,
      correctNote: 'Single-bus transfers only 1 register per cycle: (1) Y←R2, (2) Z←Y+R3, (3) R1←Z (3 cycles); Three-bus carries R2 on Bus A, R3 on Bus B, and writes R1 on Bus C simultaneously (1 cycle)!',
      distractors: [
        { text: '1 cycle on a Single-Bus CPU; 3 cycles on a Three-Bus CPU', whyWrong: 'This reverses the two organizations—more internal buses increase parallelism and REDUCE clock cycles!' },
        { text: '2 cycles on a Single-Bus CPU; 1 cycle on a Three-Bus CPU', whyWrong: 'A single bus cannot carry R3 into the ALU AND carry the ALU output back to R1 on the same wire in the same cycle, so writing `R1 ← Z` needs a 3rd cycle.' },
        { text: '3 cycles on BOTH Single-Bus and Three-Bus CPUs', whyWrong: 'The entire purpose of a Three-Bus internal datapath (2 read buses + 1 write bus) is executing 3-register ALU ops in a SINGLE clock cycle.' },
      ],
      explanation: 'Single-Bus execution trace: Step 1: `R2_out, Y_in` (bus carries R2); Step 2: `R3_out, ADD, Z_in` (bus carries R3 while Y holds R2); Step 3: `Z_out, R1_in` (bus carries sum to R1) → 3 cycles. Three-Bus trace: Step 1: `R2_outA, R3_outB, ADD, R1_inC` → 1 cycle (3× speedup in execute phase).',
      conceptSummary: 'Execute `R1 ← R2 + R3`: Single-Bus = 3 cycles (needs Y & Z latches); Three-Bus = 1 cycle.',
      example: 'In Single-Bus CPUs, temporary registers Y and Z prevent electrical feedback loops through the combinational ALU.',
      difficulty: 'Moderate',
      category: 'Conceptual',
      sourceReference: 'Carl Hamacher – Computer Organization, Ch. 7 (Single-Bus vs Multiple-Bus Execution)',
      priority: 'High',
      conceptTag: 'single-vs-three-bus-cycles',
    });
  }

  {
    // OCP2: Stack CPU evaluation of postfix expression: 5 3 + 8 2 - * 4 /
    // Simulate stack directly in JS!
    const tokens = ['5', '3', '+', '8', '2', '-', '*', '4', '/'];
    const st = [];
    for (const tk of tokens) {
      if (/^\d+$/.test(tk)) st.push(Number(tk));
      else {
        const b = st.pop(), a = st.pop();
        if (tk === '+') st.push(a + b);
        else if (tk === '-') st.push(a - b);
        else if (tk === '*') st.push(a * b);
        else if (tk === '/') st.push(a / b);
      }
    }
    assert(st.length === 1 && st[0] === 12, 'OCP2');
    qs.push({
      subChapter: 'Organization of Central Processing',
      questionText: 'A Stack-Organized CPU executes the following zero-address sequence: `PUSH 5`, `PUSH 3`, `ADD`, `PUSH 8`, `PUSH 2`, `SUB`, `MUL`, `PUSH 4`, `DIV` (where `SUB` computes `second_from_top - top` and `DIV` computes `second_from_top / top`). What value remains on Top of Stack (TOS)?',
      correctText: `${st[0]}`,
      correctNote: 'Step-by-step: [5,3]→ADD→[8]; [8,8,2]→SUB(8-2)→[8,6]; MUL→[48]; [48,4]→DIV(48/4)→[12].',
      distractors: [
        { text: '-12', whyWrong: 'Computing `top - second` (2 - 8 = -6) instead of standard `second - top` (8 - 2 = +6) flips the sign to -12!' },
        { text: '10', whyWrong: 'Verify arithmetic: (5 + 3) × (8 - 2) / 4 = 8 × 6 / 4 = 48 / 4 = 12 (not 10).' },
        { text: '48', whyWrong: '48 is the stack top right after `MUL`, forgetting the final `PUSH 4; DIV` step.' },
      ],
      explanation: 'The instruction sequence corresponds to postfix `5 3 + 8 2 - * 4 /`, i.e., infix `((5 + 3) × (8 - 2)) / 4`: PUSH 5, 3 → ADD = 8; PUSH 8, 2 → SUB (8 - 2) = 6; MUL (8 × 6) = 48; PUSH 4 → DIV (48 / 4) = 12.',
      conceptSummary: 'In stack CPU `SUB` and `DIV`, the FIRST-pushed (deeper) operand is the left operand: `a - b` and `a / b`.',
      example: 'Maximum stack depth reached during this program is 3 (just before `SUB`: [8, 8, 2]).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 8 (Stack Evaluation)',
      priority: 'High',
      conceptTag: 'stack-cpu-rpn-trace',
    });
  }

  {
    // OCP3: Mano General-Register Control Word width for 16 registers and 20 ALU ops
    const regs = 16, ops = 20;
    const selBits = Math.ceil(Math.log2(regs)); // 4
    const oprBits = Math.ceil(Math.log2(ops));  // 5
    const cwBits = 3 * selBits + oprBits; // 4 + 4 + 4 + 5 = 17
    assert(selBits === 4 && oprBits === 5 && cwBits === 17, 'OCP3');
    qs.push({
      subChapter: 'Organization of Central Processing',
      questionText: 'A General-Register CPU has 16 internal registers and an ALU/Shifter supporting 20 distinct micro-operations. Using Morris Mano\'s Control Word format (`SELA | SELB | SELD | OPR`), how many bits wide is the Control Word?',
      correctText: `${cwBits} bits`,
      correctNote: 'Each of SELA, SELB, and SELD needs log₂(16) = 4 bits (3 × 4 = 12 bits), and OPR needs ⌈log₂ 20⌉ = 5 bits → 12 + 5 = 17 bits.',
      distractors: [
        { text: '13 bits', whyWrong: '4 + 4 + 5 = 13 omits one of the three register selection fields (you need SELA, SELB, AND SELD).' },
        { text: '16 bits', whyWrong: '20 ALU operations require 5 bits (2⁴ = 16 < 20 ≤ 32), not 4 bits!' },
        { text: '20 bits', whyWrong: '12 + 5 = 17 bits (not 20).' },
      ],
      explanation: 'In Mano\'s General-Register CPU, selecting two source registers (SELA, SELB) and one destination register (SELD) out of 16 registers takes 3 × ⌈log₂ 16⌉ = 12 bits. Selecting one of 20 ALU operations takes ⌈log₂ 20⌉ = 5 bits. Total Control Word width = 4 + 4 + 4 + 5 = 17 bits.',
      conceptSummary: 'Mano Control Word width = 3·⌈log₂(#regs)⌉ + ⌈log₂(#ALU_ops)⌉.',
      example: 'In Mano\'s textbook example (7 regs + external input = 8 sources, 32 ALU ops): 3 + 3 + 3 + 5 = 14 bits.',
      difficulty: 'Moderate',
      category: 'Textbook-Based',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 8 (Control Word)',
      priority: 'Medium',
      conceptTag: 'general-register-control-word-bits',
    });
  }

  // ===================== 7. ALU, HARDWIRED & MICROPROGRAMMED CU (5 Qs) =====================
  {
    // CU1: Horizontal vs Vertical control word savings
    // 60 control signals partitioned into 4 mutually exclusive groups of 15 signals each (plus "no-op" idle code in each group!)
    // Horizontal: 60 bits. Vertical: each group has 15 + 1(NOP) = 16 codes -> 4 bits per group -> 4 * 4 = 16 bits! Savings = 60 - 16 = 44 bits!
    const horiz = 60;
    const vertPerGroup = Math.ceil(Math.log2(15 + 1)); // 4
    const vert = 4 * vertPerGroup; // 16
    const saved = horiz - vert; // 44
    assert(vert === 16 && saved === 44, 'CU1');
    qs.push({
      subChapter: 'ALU, Hardwired and Micro programmed Control Unit',
      questionText: 'A microprogrammed CPU has 60 control signals grouped into 4 mutually exclusive groups of 15 signals each (with a "no-signal / idle" state also needed in each group). How many control bits are saved per microinstruction by using Vertical encoding instead of Horizontal encoding?',
      correctText: `${saved} bits saved (Vertical uses ${vert} bits vs Horizontal ${horiz} bits)`,
      correctNote: 'Each group of 15 mutually exclusive signals + 1 idle/NOP state = 16 states → ⌈log₂ 16⌉ = 4 bits/group → 4 × 4 = 16 bits vertical vs 60 bits horizontal → 60 - 16 = 44 bits saved!',
      distractors: [
        { text: '48 bits saved (Vertical uses 12 bits)', whyWrong: '15 signals + 1 idle = 16 states needs 4 bits per group (2⁴ = 16), not 3 bits (2³ = 8 < 16).' },
        { text: '40 bits saved (Vertical uses 20 bits)', whyWrong: '15 + 1 = 16 fits EXACTLY in 4 bits (not 5 bits! 5 bits would be needed only if a group had 16 signals + 1 idle = 17 states).' },
        { text: '54 bits saved (Vertical uses 6 bits)', whyWrong: 'Using a single 6-bit field (⌈log₂ 61⌉ = 6) would forbid activating signals from the 4 groups IN PARALLEL!' },
      ],
      explanation: 'Horizontal microprogramming dedicates 1 bit per control signal = 60 bits. Vertical microprogramming encodes each mutually exclusive group of k signals (plus 1 "no-operation" code) in ⌈log₂(k + 1)⌉ bits. Here 4 groups × ⌈log₂(15 + 1)⌉ = 4 × 4 = 16 bits. Savings = 60 - 16 = 44 bits per microinstruction!',
      conceptSummary: 'Vertical encoding bits = Σ ⌈log₂(group_size_i + 1)⌉ (remember "+1" for the idle/NOP code when a group isn\'t active!).',
      example: 'Trap check: if a group had 16 signals + 1 idle = 17 states, it would jump to ⌈log₂ 17⌉ = 5 bits!',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'William Stallings – COA, Ch. 17 (Horizontal vs Vertical Microinstruction Width)',
      priority: 'High',
      conceptTag: 'horizontal-vs-vertical-bit-savings',
    });
  }

  {
    // CU2: Control Memory size in KB
    const words = 512, bitsPerWord = 48;
    const totalBytes = (words * bitsPerWord) / 8; // 3072 B = 3 KB
    const kb = totalBytes / 1024;
    assert(totalBytes === 3072 && kb === 3, 'CU2');
    qs.push({
      subChapter: 'ALU, Hardwired and Micro programmed Control Unit',
      questionText: 'A microprogrammed Control Unit has a Control Memory containing 512 microinstructions, each 48 bits wide. What is the size of the Control Address Register (CAR) and the total Control Memory capacity in Kilobytes (1 KB = 1024 bytes)?',
      correctText: 'CAR = 9 bits; Control Memory = 3 KB',
      correctNote: 'log₂(512) = 9-bit CAR; Capacity = 512 × 48 bits = 512 × 6 bytes = 3072 bytes = 3 KB.',
      distractors: [
        { text: 'CAR = 9 bits; Control Memory = 24 KB', whyWrong: '512 × 48 = 24,576 BITS = 24 Kbits, forgetting to divide by 8 to convert bits into BYTES (24 / 8 = 3 KB)!' },
        { text: 'CAR = 8 bits; Control Memory = 3 KB', whyWrong: 'An 8-bit CAR only addresses 2⁸ = 256 microinstructions; 512 words requires log₂(512) = 9 bits.' },
        { text: 'CAR = 9 bits; Control Memory = 6 KB', whyWrong: '48 bits = 6 bytes, and 512 × 6 = 3072 bytes = 3 KB (not 6 KB; 1024 × 6 would be 6 KB).' },
      ],
      explanation: 'CAR must address all 512 Control Memory words ⇒ ⌈log₂ 512⌉ = 9 bits. Control Data Register (CDR) = 48 bits = 6 bytes. Total Control Memory = 512 × 6 bytes = 3072 bytes = 3072 / 1024 = 3 KB.',
      conceptSummary: 'Control Memory: CAR width = ⌈log₂(words)⌉; CDR width = microinstruction_bits; Size(B) = words × (bits / 8).',
      example: 'Notice 512 = 0.5K, so 0.5K × 6 B = 3 KB immediately!',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 7 (Control Memory Sizing)',
      priority: 'High',
      conceptTag: 'control-memory-car-size-calc',
    });
  }

  {
    // CU3: Booth's algorithm add/sub count for 8-bit multiplier 00111100 vs 01010101
    function boothOps(bitsStr) {
      const s = bitsStr + '0'; // append Q_-1 = 0
      let adds = 0, subs = 0;
      for (let i = bitsStr.length - 1; i >= 0; i--) {
        const pair = s[i] + s[i + 1];
        if (pair === '10') subs++;
        else if (pair === '01') adds++;
      }
      return { adds, subs, total: adds + subs };
    }
    const rGood = boothOps('00111100'); // pairs from LSB: 00, 00, 10(-), 11, 11, 11, 01(+), 00 -> 1 sub, 1 add = 2 ops!
    const rWorst = boothOps('01010101'); // 10,01,10,01,10,01,10,01 -> 4 subs, 4 adds = 8 ops!
    assert(rGood.subs === 1 && rGood.adds === 1 && rGood.total === 2, 'CU3a');
    assert(rWorst.total === 8, 'CU3b');
    qs.push({
      subChapter: 'ALU, Hardwired and Micro programmed Control Unit',
      questionText: 'Using Booth\'s 8-bit signed multiplication algorithm, how many total ADD/SUBTRACT operations (excluding pure shifts) are performed when the 8-bit multiplier Q is `00111100` (+60) versus when Q is `01010101` (+85)?',
      correctText: '2 operations (1 Sub + 1 Add) for `00111100`; 8 operations (4 Sub + 4 Add) for `01010101`',
      correctNote: 'Appending Q_-1 = 0: `00111100[0]` has only ONE `10` (Sub) and ONE `01` (Add) = 2 ops (60 = 64 - 4); `01010101[0]` alternates every bit → 8 ops (worst case!).',
      distractors: [
        { text: '4 operations for `00111100`; 4 operations for `01010101`', whyWrong: '4 operations (counting 1-bits) is STANDARD shift-and-add multiplication, NOT Booth\'s algorithm!' },
        { text: '1 operation for `00111100`; 4 operations for `01010101`', whyWrong: 'Every contiguous block of 1s in the interior of a word requires TWO transitions: `10` (subtract at start) and `01` (add at end).' },
        { text: '8 operations for `00111100`; 2 operations for `01010101`', whyWrong: 'This completely reverses Booth\'s best-case (contiguous 1s) and worst-case (alternating 01010101) multipliers!' },
      ],
      explanation: 'In Booth\'s algorithm, append Q_-1 = 0 to the right and count bit transitions: each `10` = Subtract M, each `01` = Add M, `00`/`11` = shift only. For `00111100_0`: transitions at bits 2 (`10`→-M) and 6 (`01`→+M) → 2 ops total (since 60 = 2⁶ - 2²). For `01010101_0`: all 8 adjacent pairs transition → 4 Subs + 4 Adds = 8 ops.',
      conceptSummary: 'Booth\'s op count = number of bit transitions in (Q appended with 0). Best: long runs of 1s (2 ops). Worst: alternating 01010101 (n ops).',
      example: 'Notice `00111100` beats standard shift-and-add (2 vs 4), while `01010101` is worse (8 vs 4)!',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'William Stallings – COA, Ch. 10 (Booth\'s Algorithm Recoding)',
      priority: 'High',
      conceptTag: 'booths-algorithm-op-count',
    });
  }

  {
    // CU4: Arithmetic Right Shift vs Logical Right Shift on 8-bit 11010100 (-44 signed / 212 unsigned) by 2 bits
    const val = 0b11010100; // 212 unsigned, -44 signed
    const signedVal = val - 256; // -44
    const ashr = ((val << 24) >> 26) & 0xff; // 11110101 = -11 signed!
    const lshr = (val >>> 2) & 0xff;         // 00110101 = +53!
    assert(signedVal === -44 && ashr.toString(2).padStart(8, '0') === '11110101' && (ashr - 256) === -11, 'CU4a');
    assert(lshr.toString(2).padStart(8, '0') === '00110101' && lshr === 53, 'CU4b');
    qs.push({
      subChapter: 'ALU, Hardwired and Micro programmed Control Unit',
      questionText: 'An 8-bit register holds the binary pattern `11010100` (-44 in 2\'s complement, 212 unsigned). What 8-bit result is produced by shifting it RIGHT by 2 bit positions using (a) Arithmetic Right Shift (ASHR) and (b) Logical Right Shift (LSHR)?',
      correctText: 'ASHR → `11110101` (-11); LSHR → `00110101` (+53)',
      correctNote: 'ASHR replicates sign bit 1 into the two vacated MSB positions (11110101 = -44 / 4 = -11); LSHR fills 0s (00110101 = 212 / 4 = 53).',
      distractors: [
        { text: 'ASHR → `00110101` (+53); LSHR → `11110101` (-11)', whyWrong: 'This swaps Arithmetic Right Shift (sign-extending) and Logical Right Shift (zero-filling).' },
        { text: 'ASHR → `10010101` (-107); LSHR → `00110101` (+53)', whyWrong: 'ASHR does NOT merely freeze bit 7 while inserting 0 into bit 6—it shifts bit 7 into bit 6 AND keeps bit 7 = 1, filling BOTH upper bits with 1s (`11110101`)!' },
        { text: 'ASHR → `00110101` (+53); LSHR → `00110101` (+53)', whyWrong: 'ASHR and LSHR produce identical outputs ONLY when the MSB (sign bit) is 0; here MSB = 1.' },
      ],
      explanation: 'Shifting `11010100` right by 2 drops the two LSBs (`00`) and shifts `110101` into bits 5..0. ASHR fills bits 7..6 with the original MSB (`11`) → `11110101` (-128 + 117 = -11 = -44 ÷ 4). LSHR fills bits 7..6 with `00` → `00110101` (53 = 212 ÷ 4).',
      conceptSummary: 'Right shift by k: ASHR replicates original MSB k times (signed ÷ 2^k); LSHR inserts k zeros (unsigned ÷ 2^k).',
      example: 'Verify: -44 / 4 = -11 (11110101₂); 212 / 4 = 53 (00110101₂) ✓.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 4 & 8 (Shift Microoperations)',
      priority: 'High',
      conceptTag: 'ashr-vs-lshr-calculation',
    });
  }

  {
    // CU5: Total microinstruction bit width with Next-Address + Condition + Branch + Control fields
    // Control memory has 1024 words -> 10-bit Next Address; 8 branch conditions -> 3 bits; 4 branch modes -> 2 bits;
    // 3 encoded control fields supporting 7, 7, and 15 mutually exclusive ops (+NOP each -> 3, 3, 4 bits = 10 bits).
    // Total = 10 + 3 + 2 + 10 = 25 bits!
    const nextAddr = Math.log2(1024); // 10
    const condBits = Math.log2(8);    // 3
    const brBits = Math.log2(4);      // 2
    const f1 = Math.ceil(Math.log2(7 + 1)); // 3
    const f2 = Math.ceil(Math.log2(7 + 1)); // 3
    const f3 = Math.ceil(Math.log2(15 + 1)); // 4
    const total = nextAddr + condBits + brBits + f1 + f2 + f3;
    assert(total === 25, 'CU5');
    qs.push({
      subChapter: 'ALU, Hardwired and Micro programmed Control Unit',
      questionText: 'A microprogrammed Control Unit has 1024 words of Control Memory, 8 testable status conditions, 4 sequencing branch modes, and three mutually exclusive control fields containing 7, 7, and 15 micro-operations respectively (each field also requiring a NOP code). What is the minimum bit width of each microinstruction?',
      correctText: `${total} bits`,
      correctNote: 'Next-Address = log₂(1024) = 10; Condition = log₂(8) = 3; Branch = log₂(4) = 2; Control fields = ⌈log₂ 8⌉ + ⌈log₂ 8⌉ + ⌈log₂ 16⌉ = 3 + 3 + 4 = 10 ⇒ Total = 10 + 3 + 2 + 10 = 25 bits.',
      distractors: [
        { text: '44 bits', whyWrong: '10 + 3 + 2 + (7 + 7 + 15) = 44 uses unencoded horizontal bits for the 3 control fields instead of encoded vertical fields.' },
        { text: '22 bits', whyWrong: '22 omits the 3-bit condition field (or miscomputes 1024 as 7 bits).' },
        { text: '28 bits', whyWrong: '7 + 1 = 8 fits in 3 bits (not 4), and 15 + 1 = 16 fits in 4 bits (not 5), giving 3+3+4 = 10 control bits, total 25.' },
      ],
      explanation: 'Sum each field\'s exact bit width: (1) Address field for 1024 words: log₂(1024) = 10 bits; (2) Condition select (CD) for 8 conditions: log₂(8) = 3 bits; (3) Branch type (BR) for 4 modes: log₂(4) = 2 bits; (4) F1 (7+1=8): 3 bits; F2 (7+1=8): 3 bits; F3 (15+1=16): 4 bits. Total = 10 + 3 + 2 + 3 + 3 + 4 = 25 bits.',
      conceptSummary: 'Microinstruction width = Control_Fields + Condition_Bits + Branch_Bits + Next_Address_Bits (log₂ Control_Mem_Words).',
      example: 'In Morris Mano\'s classic textbook design (128 words, 4 CD, 4 BR, three 7-op fields): 3 + 3 + 3 + 2 + 2 + 7 = 20 bits.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – Computer System Architecture, Ch. 7 (Microinstruction Format)',
      priority: 'High',
      conceptTag: 'microinstruction-width-calc',
    });
  }

  // ===================== 8. REGISTERS & MEMORY ORGANIZATION (15 distinct verified numericals) =====================
  {
    // M1: Direct-Mapped Cache Tag / Index / Offset bits
    // 32-bit physical address (4 GB), 64 KB cache, 64 B block size
    const addrBits = 32;
    const offsetBits = Math.log2(64); // 6
    const numLines = (64 * 1024) / 64; // 1024
    const indexBits = Math.log2(numLines); // 10
    const tagBits = addrBits - indexBits - offsetBits; // 16
    assert(offsetBits === 6 && indexBits === 10 && tagBits === 16, 'M1');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A computer with a 32-bit physical address space (byte-addressable) has a 64 KB Direct-Mapped Cache with a 64-byte block (line) size. How many bits are allocated to the Tag, Line Index, and Byte Offset fields, respectively?',
      correctText: `Tag = ${tagBits} bits, Index = ${indexBits} bits, Offset = ${offsetBits} bits`,
      correctNote: 'Block size 64 B = 2⁶ → Offset = 6; Lines = 64 KB / 64 B = 1024 = 2¹⁰ → Index = 10; Tag = 32 - 10 - 6 = 16 bits.',
      distractors: [
        { text: 'Tag = 10 bits, Index = 16 bits, Offset = 6 bits', whyWrong: '16 bits is the total cache address (Index + Offset = 16), NOT the Index alone! Lines = 2¹⁶ / 2⁶ = 2¹⁰ ⇒ Index = 10.' },
        { text: 'Tag = 18 bits, Index = 8 bits, Offset = 6 bits', whyWrong: '8 index bits corresponds to 256 lines (16 KB cache), not 1024 lines (64 KB cache).' },
        { text: 'Tag = 22 bits, Index = 10 bits, Offset = 0 bits', whyWrong: 'With 64-byte blocks and byte-addressable RAM, 6 offset bits are mandatory to locate the byte within the block.' },
      ],
      explanation: 'Step 1 (Byte Offset): log₂(Block Size) = log₂(64) = 6 bits. Step 2 (Number of Lines): Cache Size / Block Size = 64 KB / 64 B = 2¹⁶ / 2⁶ = 2¹⁰ = 1024 lines ⇒ Index = 10 bits. Step 3 (Tag): Physical Address Bits - Index - Offset = 32 - 10 - 6 = 16 bits. (Check: 16 + 10 + 6 = 32 ✓.)',
      conceptSummary: 'Direct-Mapped Address Split: Offset = log₂(Block), Index = log₂(Cache / Block), Tag = Addr_Bits - Index - Offset.',
      example: 'Notice Index + Offset ALWAYS equals log₂(Direct-Mapped Cache Size in bytes) = log₂(64 KB) = 16 bits!',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Direct-Mapped Cache)',
      priority: 'High',
      conceptTag: 'direct-mapped-tag-index-offset',
    });
  }

  {
    // M2: 4-Way Set-Associative Cache Tag / Set Index / Offset bits
    // 32-bit addr, 64 KB cache, 64 B block, 4-way
    const addrBits = 32, blockB = 64, cacheB = 64 * 1024, ways = 4;
    const offsetB = Math.log2(blockB); // 6
    const numSets = (cacheB / blockB) / ways; // 1024 / 4 = 256
    const setBits = Math.log2(numSets); // 8
    const tagBits = addrBits - setBits - offsetB; // 18
    assert(offsetB === 6 && setBits === 8 && tagBits === 18 && numSets === 256, 'M2');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'If the same 64 KB cache (32-bit physical address, 64-byte block size) is reorganized as a 4-Way Set-Associative Cache, how many sets does it contain, and what are the Tag, Set Index, and Byte Offset bit widths?',
      correctText: `${numSets} sets; Tag = ${tagBits} bits, Set Index = ${setBits} bits, Offset = ${offsetB} bits`,
      correctNote: 'Total lines = 1024; Sets = 1024 / 4 = 256 = 2⁸ ⇒ Set Index = 8 bits; Offset = 6 bits; Tag = 32 - 8 - 6 = 18 bits.',
      distractors: [
        { text: '1024 sets; Tag = 16 bits, Set Index = 10 bits, Offset = 6 bits', whyWrong: '1024 is the total number of LINES (Direct-Mapped); dividing by 4 ways gives 256 sets!' },
        { text: '256 sets; Tag = 14 bits, Set Index = 12 bits, Offset = 6 bits', whyWrong: 'Moving to 4-way associativity DECREASES Set Index by log₂(4) = 2 bits (10→8) and INCREASES Tag by +2 bits (16→18), NOT the reverse!' },
        { text: '256 sets; Tag = 16 bits, Set Index = 8 bits, Offset = 8 bits', whyWrong: 'Block size is still 64 B (Offset = 6 bits, not 8), so Tag = 32 - 8 - 6 = 18 bits.' },
      ],
      explanation: 'Number of cache lines = 64 KB / 64 B = 1024. Number of sets = Lines / Ways = 1024 / 4 = 256 sets ⇒ Set Index = log₂(256) = 8 bits. Offset = log₂(64) = 6 bits. Tag = 32 - 8 - 6 = 18 bits. Rule of thumb: doubling associativity removes 1 bit from Set Index and adds 1 bit to Tag.',
      conceptSummary: 'k-Way Set-Associative: Sets = Cache / (Block × k); Set_Bits = log₂(Sets); Tag = Addr - Set_Bits - Offset.',
      example: 'Going from Direct-Mapped (1-way) → 4-way shifts log₂(4) = 2 bits from Index (10→8) into Tag (16→18).',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Set-Associative Cache)',
      priority: 'High',
      conceptTag: 'set-associative-tag-index-offset',
    });
  }

  {
    // M3: Fully Associative Cache Tag/Offset & Comparators
    // 32-bit addr, 32 KB cache, 32 B block -> 1024 lines -> 1024 comparators, Offset = 5, Tag = 27
    const offsetB = Math.log2(32); // 5
    const tagB = 32 - offsetB;     // 27
    const lines = (32 * 1024) / 32; // 1024
    assert(offsetB === 5 && tagB === 27 && lines === 1024, 'M3');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A Fully Associative Cache has a capacity of 32 KB, a block size of 32 bytes, and operates on a 32-bit byte-addressable physical address space. What are the Tag size, Offset size, and number of parallel tag comparators required?',
      correctText: `Tag = ${tagB} bits, Offset = ${offsetB} bits, and ${lines} parallel comparators`,
      correctNote: 'Fully Associative has 0 Index bits: Offset = log₂(32) = 5 bits, Tag = 32 - 5 = 27 bits; total lines = 32 KB / 32 B = 1024 → 1024 comparators.',
      distractors: [
        { text: 'Tag = 17 bits, Offset = 5 bits, and 1 comparator', whyWrong: 'Tag = 17 bits and 1 comparator describe a DIRECT-MAPPED cache (10 index bits), NOT Fully Associative!' },
        { text: 'Tag = 27 bits, Offset = 5 bits, and 32 comparators', whyWrong: '32 KB / 32 B = 1024 lines (not 32); every single line must be compared simultaneously in a Fully Associative cache.' },
        { text: 'Tag = 22 bits, Offset = 10 bits, and 1024 comparators', whyWrong: 'Block size is 32 B = 2⁵ (Offset = 5 bits, not 10 bits).' },
      ],
      explanation: 'In a Fully Associative cache, any memory block can reside in ANY of the L = Cache / Block = 32 KB / 32 B = 1024 lines. Hence there are 0 Index bits: Offset = log₂(32) = 5 bits, Tag = 32 - 5 = 27 bits, and hardware requires 1024 parallel 27-bit comparators (making large fully-associative caches prohibitively expensive).',
      conceptSummary: 'Fully Associative: Index = 0 bits; Offset = log₂(Block); Tag = Addr - Offset; Comparators = Total Lines.',
      example: 'This 1024-comparator cost explains why Fully Associative is restricted to small structures like 64-entry TLBs.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'William Stallings – COA, Ch. 4 (Associative Mapping)',
      priority: 'High',
      conceptTag: 'fully-associative-tag-comparators',
    });
  }

  {
    // M4: Total Tag Directory (Metadata) size in KB for Write-Back Direct-Mapped Cache
    // 32-bit addr, 64 KB cache, 32 B block -> 2048 lines. Offset=5, Index=11, Tag=16.
    // Plus 1 Valid bit + 1 Dirty bit = 18 bits/line. Total metadata = 2048 * 18 bits = 36864 bits = 4608 bytes = 4.5 KB!
    const lines = (64 * 1024) / 32; // 2048
    const offsetB = 5, indexB = 11, tagB = 32 - 11 - 5; // 16
    const metaPerLine = tagB + 1 + 1; // 18
    const metaBytes = (lines * metaPerLine) / 8; // 4608 B
    const metaKB = metaBytes / 1024; // 4.5 KB
    assert(lines === 2048 && tagB === 16 && metaBytes === 4608 && metaKB === 4.5, 'M4');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A 64 KB Direct-Mapped Write-Back Cache uses 32-byte blocks in a 32-bit physical address space. Each cache line stores its Tag, 1 Valid bit, and 1 Dirty bit. What is the TOTAL size of the Tag/Metadata Directory (excluding the 64 KB data array) in Kilobytes?',
      correctText: `${metaKB} KB (4,608 bytes)`,
      correctNote: 'Lines = 64 KB / 32 B = 2048 (Index = 11, Offset = 5 ⇒ Tag = 16 bits). Metadata/line = 16 + 1(V) + 1(D) = 18 bits → 2048 × 18 / 8 = 4608 B = 4.5 KB.',
      distractors: [
        { text: '4.0 KB (4,096 bytes)', whyWrong: '4.0 KB = 2048 × 16 bits counts ONLY the Tag bits and forgets the 1 Valid bit + 1 Dirty bit per line!' },
        { text: '36 KB', whyWrong: '2048 × 18 = 36,864 BITS = 36 Kbits, forgetting to divide by 8 to convert bits to BYTES!' },
        { text: '68.5 KB', whyWrong: '64 + 4.5 = 68.5 KB is the TOTAL SRAM (data + metadata), whereas the question asks strictly for the Tag/Metadata Directory excluding data.' },
      ],
      explanation: 'Lines = 2¹⁶ / 2⁵ = 2¹¹ = 2048. Address split: Offset = 5, Index = 11, Tag = 32 - 11 - 5 = 16 bits. Metadata per line = 16 (Tag) + 1 (Valid) + 1 (Dirty) = 18 bits. Total Metadata = 2048 × 18 bits = 36,864 bits = 4,608 bytes = 4.5 KB.',
      conceptSummary: 'Tag Directory Size = (#Lines) × (Tag_bits + Valid_bit + Dirty_bit_if_WB + Replacement_bits). Watch bits vs bytes!',
      example: 'Total SRAM chip area = 64 KB (data) + 4.5 KB (metadata) = 68.5 KB.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Total Cache Bits)',
      priority: 'High',
      conceptTag: 'cache-tag-directory-size',
    });
  }

  {
    // M5: EMAT (Simultaneous / Parallel vs Hierarchical / Serial lookup)
    // Hit ratio h = 0.90, T_cache = 10 ns, T_mem = 100 ns
    // Simultaneous: h*10 + (1-h)*100 = 9 + 10 = 19 ns
    // Hierarchical: 10 + (1-h)*100 = 10 + 10 = 20 ns (equivalently h*10 + (1-h)*(10+100) = 9 + 11 = 20 ns)
    const h = 0.90, tc = 10, tm = 100;
    const ematSim = h * tc + (1 - h) * tm;         // 19 ns
    const ematHier = tc + (1 - h) * tm;            // 20 ns
    assert(Math.abs(ematSim - 19) < 1e-9 && Math.abs(ematHier - 20) < 1e-9, 'M5');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A single-level cache has an access time of 10 ns and a hit ratio of 90%, while main memory has an access time of 100 ns. What is the Effective Memory Access Time (EMAT) under (a) Hierarchical (serial) access and (b) Simultaneous (parallel) access, respectively?',
      correctText: '20 ns (Hierarchical); 19 ns (Simultaneous)',
      correctNote: 'Hierarchical: T_c + (1 - h)·T_m = 10 + 0.1(100) = 20 ns. Simultaneous: h·T_c + (1 - h)·T_m = 0.9(10) + 0.1(100) = 19 ns.',
      distractors: [
        { text: '19 ns (Hierarchical); 20 ns (Simultaneous)', whyWrong: 'This reverses the two formulas! Simultaneous access starts RAM lookup in parallel with cache lookup, so on a miss you do NOT pay T_c + T_m—only T_m (faster: 19 ns < 20 ns).' },
        { text: '11 ns (Hierarchical); 10 ns (Simultaneous)', whyWrong: '10 + 0.1(10) confuses T_c and T_m; miss penalty is 100 ns, contributing 0.1 × 100 = 10 ns.' },
        { text: '21 ns (Hierarchical); 19 ns (Simultaneous)', whyWrong: 'Hierarchical = 0.9(10) + 0.1(10 + 100) = 9 + 11 = 20 ns (not 21 ns).' },
      ],
      explanation: 'Two standard exam formulas: (1) Hierarchical/Serial (check cache first; only on miss access RAM): EMAT = h·T_c + (1 - h)(T_c + T_m) = T_c + (1 - h)·T_m = 10 + 0.1(100) = 20 ns. (2) Simultaneous/Parallel (access cache & RAM at the same time): EMAT = h·T_c + (1 - h)·T_m = 0.9(10) + 0.1(100) = 19 ns.',
      conceptSummary: 'Hierarchical EMAT = T_c + (1 - h)T_m. Simultaneous EMAT = h·T_c + (1 - h)T_m. (Always check which model a problem specifies!)',
      example: 'Notice Hierarchical exceeds Simultaneous by exactly (1 - h)·T_c = 0.1 × 10 = 1 ns.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Morris Mano – CSA, Ch. 12 & William Stallings – COA, Ch. 4 (Effective Access Time)',
      priority: 'High',
      conceptTag: 'emat-hierarchical-vs-simultaneous',
    });
  }

  {
    // M6: 2-Level Cache (L1 + L2 + RAM) Hierarchical EMAT
    // T_L1 = 2 ns (local hit h1 = 0.90), T_L2 = 15 ns (local hit h2 = 0.80), T_RAM = 100 ns
    // EMAT = T_L1 + (1 - h1) * [T_L2 + (1 - h2) * T_RAM] = 2 + 0.10 * [15 + 0.20 * 100] = 2 + 0.10 * 35 = 5.5 ns!
    const emat2 = 2 + 0.10 * (15 + 0.20 * 100);
    assert(Math.abs(emat2 - 5.5) < 1e-9, 'M6');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A hierarchical 2-level cache system has L1 access time = 2 ns (hit rate 90%), L2 access time = 15 ns (local hit rate 80% on L1 misses), and Main Memory access time = 100 ns. What is the Effective Memory Access Time (EMAT)?',
      correctText: '5.5 ns',
      correctNote: 'EMAT = T_L1 + (1 - h₁)·[T_L2 + (1 - h₂)·T_RAM] = 2 + 0.10 × [15 + 0.20 × 100] = 2 + 0.10 × 35 = 5.5 ns.',
      distractors: [
        { text: '23.5 ns', whyWrong: '2 + 0.1(15) + 0.2(100) = 23.5 forgets to multiply the L2 miss rate (0.20) by the L1 miss rate (0.10)! Global miss rate to RAM is 0.10 × 0.20 = 0.02 (2%), NOT 20%!' },
        { text: '3.5 ns', whyWrong: '3.5 ns = 0.10 × 35 forgets to add the always-paid L1 lookup latency T_L1 = 2 ns.' },
        { text: '5.3 ns', whyWrong: 'Check 0.9(2) + 0.08(2+15) + 0.02(2+15+100) = 1.8 + 1.36 + 2.34 = 5.50 ns (not 5.3 ns).' },
      ],
      explanation: 'Use the recursive hierarchical AMAT formula: EMAT = T_L1 + MissRate_L1 × (T_L2 + LocalMissRate_L2 × T_RAM) = 2 + 0.10 × (15 + 0.20 × 100) = 2 + 0.10 × 35 = 5.5 ns. Verification by mutually exclusive paths: 90%×(2) + 8%×(17) + 2%×(117) = 1.80 + 1.36 + 2.34 = 5.50 ns ✓.',
      conceptSummary: '2-Level AMAT = T_L1 + MR₁ × (T_L2 + MR₂_local × T_RAM). Global RAM miss rate = MR₁ × MR₂_local.',
      example: 'Adding L2 slashed EMAT from 12 ns (L1 + RAM alone: 2 + 0.1×100) down to 5.5 ns!',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Multilevel Cache AMAT)',
      priority: 'High',
      conceptTag: 'two-level-cache-emat',
    });
  }

  {
    // M7: Direct-mapped block-to-line mapping: block #137 in 32-line cache -> 137 mod 32 = 9
    const block = 137, lines = 32;
    const lineIdx = block % lines;
    const tag = Math.floor(block / lines);
    assert(lineIdx === 9 && tag === 4, 'M7');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: `In a Direct-Mapped Cache with ${lines} cache lines (numbered 0 to 31), to which cache line does Main Memory Block #${block} map, and what is its decimal Tag value?`,
      correctText: `Cache Line ${lineIdx}, Tag = ${tag}`,
      correctNote: `Line Index = ${block} mod ${lines} = 9; Tag = ⌊${block} / ${lines}⌋ = 4 (check: 4 × 32 + 9 = 137).`,
      distractors: [
        { text: 'Cache Line 4, Tag = 9', whyWrong: 'This swaps the quotient (Tag = 4) and remainder (Line Index = 9).' },
        { text: 'Cache Line 10, Tag = 4', whyWrong: '137 - 128 = 9 (0-indexed lines 0–31), NOT 10.' },
        { text: 'Cache Line 9, Tag = 5', whyWrong: '5 × 32 + 9 = 169 ≠ 137; ⌊137 / 32⌋ = 4.' },
      ],
      explanation: 'In a Direct-Mapped cache with L lines, memory block B maps uniquely to cache line (B mod L) with Tag = ⌊B / L⌋. Here: 137 = 4 × 32 + 9 ⇒ Cache Line = 9 and Tag = 4.',
      conceptSummary: 'Direct-Mapped block mapping: Line = Block_Num mod (#Lines); Tag = ⌊Block_Num / (#Lines)⌋.',
      example: 'Memory blocks 9, 41, 73, 105, and 137 ALL collide on Cache Line 9 (causing Conflict Misses if accessed together).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: 'William Stallings – COA, Ch. 4 (Direct Mapping Formula)',
      priority: 'High',
      conceptTag: 'direct-mapped-block-mod-line',
    });
  }

  {
    // M8: Set-Associative Hex Address Bit Extraction
    // 16-bit byte address 0x1A3C, 2-way Set-Associative Cache, total size 1 KB (1024 B), block size 16 B.
    // Lines = 1024/16 = 64; Sets = 64/2 = 32 (5 set bits); Offset = log2(16) = 4 bits; Tag = 16 - 5 - 4 = 7 bits.
    // 0x1A3C = 0001_1010_0011_1100:
    // Offset (bits 3..0) = 1100 = 12 (0xC)
    // Set (bits 8..4) = 00011 = 3!
    // Tag (bits 15..9) = 0001101 = 13 (0x0D)!
    const addr = 0x1A3C;
    const offset = addr & 0xF;        // 12
    const setIdx = (addr >> 4) & 0x1F; // 3
    const tag = (addr >> 9) & 0x7F;   // 13
    assert(offset === 12 && setIdx === 3 && tag === 13, 'M8');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A 1 KB, 2-Way Set-Associative Cache uses 16-byte blocks on a 16-bit byte-addressable system. For the memory byte address `0x1A3C`, what are the exact decimal (Tag, Set Index, Byte Offset) fields?',
      correctText: `Tag = ${tag}, Set Index = ${setIdx}, Byte Offset = ${offset}`,
      correctNote: 'Sets = (1024/16)/2 = 32 (5 bits); Offset = 4 bits; Tag = 7 bits. Binary 0x1A3C = 0001101 | 00011 | 1100 → Tag = 13, Set = 3, Offset = 12.',
      distractors: [
        { text: 'Tag = 6, Set Index = 35, Byte Offset = 12', whyWrong: '35 (6 set bits) corresponds to a DIRECT-MAPPED 64-line cache (000110 | 100011 | 1100), ignoring the 2-way associativity!' },
        { text: 'Tag = 13, Set Index = 6, Byte Offset = 12', whyWrong: 'Bits 8..4 of 0001_1010_0011_1100 are `00011` = 3, NOT `00110` = 6.' },
        { text: 'Tag = 26, Set Index = 3, Byte Offset = 12', whyWrong: '0x1A = 26 takes the upper 8 bits instead of the upper 7 bits (bits 15..9 = 0001101 = 13).' },
      ],
      explanation: 'Lines = 1024 / 16 = 64; 2-way sets = 64 / 2 = 32 ⇒ Set Index = 5 bits. Block = 16 B ⇒ Offset = 4 bits. Tag = 16 - 5 - 4 = 7 bits. Expand `0x1A3C` = `0001 1010 0011 1100`₂ → partition as `0001101` (13) | `00011` (3) | `1100` (12).',
      conceptSummary: 'Convert hex to exact binary, then slice from LSB outward: [Tag | Set Index | Byte Offset].',
      example: 'Verify: (13 << 9) + (3 << 4) + 12 = 6656 + 48 + 12 = 6716 = 0x1A3C ✓.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Cache Address Decoding)',
      priority: 'High',
      conceptTag: 'cache-hex-address-decoding',
    });
  }

  {
    // M9: Virtual Memory Pages & Physical Frames count
    // 32-bit virtual address, 4 KB page size, 2 GB physical RAM
    const vBits = 32, pBits = 31, pageBits = 12; // 2 GB = 2^31 B, 4 KB = 2^12 B
    const vpnBits = vBits - pageBits; // 20 -> 2^20 = 1M pages
    const pfnBits = pBits - pageBits; // 19 -> 2^19 = 512K frames
    assert(vpnBits === 20 && pfnBits === 19, 'M9');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A computer uses a 32-bit virtual address space, 4 KB page size, and 2 GB of physical RAM (byte-addressable). How many Virtual Pages and Physical Page Frames exist, and how many bits are needed for the Page Offset?',
      correctText: '2²⁰ (1M) Virtual Pages, 2¹⁹ (512K) Physical Frames, and 12-bit Page Offset',
      correctNote: '4 KB = 2¹² B ⇒ Offset = 12 bits; Virtual Pages = 2³² / 2¹² = 2²⁰; Physical Frames = 2³¹ / 2¹² = 2¹⁹.',
      distractors: [
        { text: '2¹⁹ Virtual Pages, 2²⁰ Physical Frames, and 12-bit Page Offset', whyWrong: 'Virtual address space (4 GB = 2³²) is LARGER than physical RAM (2 GB = 2³¹), so Virtual Pages (2²⁰) > Physical Frames (2¹⁹)!' },
        { text: '2²⁰ Virtual Pages, 2¹⁹ Physical Frames, and 10-bit Page Offset', whyWrong: '4 KB = 4096 = 2¹² bytes ⇒ 12 offset bits (10 bits would be a 1 KB page).' },
        { text: '2²² Virtual Pages, 2²¹ Physical Frames, and 10-bit Page Offset', whyWrong: '4 KB = 2¹², not 2¹⁰.' },
      ],
      explanation: 'Page Offset = log₂(4 KB) = log₂(2¹²) = 12 bits (identical in both virtual and physical addresses—translation never alters offset bits!). Virtual Pages = 2³² / 2¹² = 2²⁰ (1,048,576). Physical Frames = (2 GB) / (4 KB) = 2³¹ / 2¹² = 2¹⁹ (524,288).',
      conceptSummary: 'Virtual Memory split: VPN = Virtual_Bits - log₂(Page_Size); PFN = Physical_Bits - log₂(Page_Size); Offset is unchanged during translation.',
      example: 'Virtual address = [20-bit VPN | 12-bit Offset] → MMU/TLB → Physical address = [19-bit PFN | 12-bit Offset].',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Virtual Memory Paging)',
      priority: 'High',
      conceptTag: 'virtual-memory-pages-frames-calc',
    });
  }

  {
    // M10: Single-Level Page Table Size
    // 32-bit virtual address, 4 KB page size -> 2^20 entries; each PTE is 4 bytes -> 2^20 * 4 B = 4 MB per process!
    const entries = 1 << 20;
    const pteBytes = 4;
    const ptSizeMB = (entries * pteBytes) / (1024 * 1024);
    assert(ptSizeMB === 4, 'M10');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'For a 32-bit virtual address space with 4 KB pages where each Page Table Entry (PTE) occupies 4 bytes, what is the memory size of a single-level Page Table for ONE process?',
      correctText: `${ptSizeMB} MB`,
      correctNote: 'Number of PTEs = 2³² / 2¹² = 2²⁰ (1M entries); Page Table Size = 2²⁰ × 4 bytes = 4 MB per process.',
      distractors: [
        { text: '1 MB', whyWrong: '1 MB = 2²⁰ × 1 byte forgets that each PTE occupies 4 bytes (not 1 byte).' },
        { text: '4 KB', whyWrong: '4 KB is the size of ONE page, whereas the Page Table holds 1 million 4-byte entries = 4 MB (1024 pages!).' },
        { text: '32 MB', whyWrong: '4 bytes = 32 bits; multiplying by 32 bits gives 32 Mbits = 4 MB (not 32 MB).' },
      ],
      explanation: 'A single-level linear Page Table must allocate 1 PTE for EVERY virtual page of the process: #Entries = Virtual_Space / Page_Size = 2³² / 2¹² = 2²⁰. Size = 2²⁰ × 4 bytes = 4 × 2²⁰ bytes = 4 MB per process! (For 100 processes that\'s 400 MB—motivating Multi-Level Page Tables!)',
      conceptSummary: 'Single-Level Page Table Size = (2^(Virtual_Bits) / Page_Size) × PTE_Size_Bytes.',
      example: 'On 64-bit systems, a single-level page table would be terabytes—hence x86-64 uses 4-level/5-level hierarchical paging.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Page Table Size)',
      priority: 'High',
      conceptTag: 'page-table-size-calculation',
    });
  }

  {
    // M11: TLB Effective Access Time (EAT)
    // TLB hit ratio = 90% (0.90), TLB lookup = 10 ns, Main RAM = 100 ns (assume no page faults)
    // Hit (90%): 10 (TLB) + 100 (RAM data) = 110 ns
    // Miss (10%): 10 (TLB) + 100 (RAM page table) + 100 (RAM data) = 210 ns
    // EAT = 0.90*110 + 0.10*210 = 99 + 21 = 120 ns (equivalently 10 + 100 + 0.10*100 = 120 ns!)
    const eat = 0.90 * (10 + 100) + 0.10 * (10 + 100 + 100);
    assert(Math.abs(eat - 120) < 1e-9, 'M11');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'In a paged Virtual Memory system (ignoring page faults and data cache), a TLB lookup takes 10 ns and a Main Memory access takes 100 ns. If the TLB hit ratio is 90%, what is the Effective Memory Access Time (EAT)?',
      correctText: `${eat} ns`,
      correctNote: 'TLB Hit (90%): 10 + 100 = 110 ns; TLB Miss (10%): 10 + 100(PTE) + 100(data) = 210 ns ⇒ EAT = 0.90(110) + 0.10(210) = 99 + 21 = 120 ns.',
      distractors: [
        { text: '110 ns', whyWrong: '110 ns assumes a 100% TLB hit rate, ignoring the 10% misses that require an extra 100 ns RAM page-table lookup.' },
        { text: '200 ns', whyWrong: '200 ns is the access time WITHOUT any TLB at all (two RAM accesses every time: 100 + 100).' },
        { text: '19 ns', whyWrong: '19 ns treats the TLB as a DATA cache (returning the actual data in 10 ns); a TLB only returns the PHYSICAL ADDRESS, so you STILL pay 100 ns for RAM data even on a TLB hit!' },
      ],
      explanation: 'CRITICAL distinction between Cache EMAT and TLB EAT: on a TLB hit, you still access RAM for the actual data (T_TLB + T_RAM = 110 ns). On a TLB miss, you access RAM TWICE (once for the Page Table Entry, once for the data: T_TLB + 2·T_RAM = 210 ns). Thus EAT = h(T_TLB + T_RAM) + (1 - h)(T_TLB + 2·T_RAM) = T_TLB + (2 - h)·T_RAM = 10 + 1.1(100) = 120 ns.',
      conceptSummary: 'TLB EAT (single-level PT) = T_TLB + (2 - h)·T_RAM = h(T_TLB + T_RAM) + (1 - h)(T_TLB + 2·T_RAM).',
      example: 'With a 2-level page table, a TLB miss needs 2 PT reads + 1 data read = T_TLB + 3·T_RAM!',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy & Silberschatz (TLB Effective Access Time)',
      priority: 'High',
      conceptTag: 'tlb-effective-access-time-calc',
    });
  }

  {
    // M12: Cache miss penalty impact on CPU CPI
    // Base CPI (perfect cache) = 1.5; I-cache miss rate = 2%; D-cache miss rate = 5%; 30% of instructions are Loads/Stores; Miss penalty = 100 cycles.
    // I-cache stalls/inst = 1.0 * 0.02 * 100 = 2.0
    // D-cache stalls/inst = 0.30 * 0.05 * 100 = 1.5
    // Effective CPI = 1.5 + 2.0 + 1.5 = 5.0!
    const baseCpi = 1.5;
    const iStall = 1.0 * 0.02 * 100;
    const dStall = 0.30 * 0.05 * 100;
    const effCpi = baseCpi + iStall + dStall;
    assert(Math.abs(effCpi - 5.0) < 1e-9, 'M12');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A processor has a Base CPI of 1.5 (assuming an ideal zero-miss cache). Instruction cache miss rate is 2%, Data cache miss rate is 5%, 30% of all instructions are Load/Store memory accesses, and the miss penalty for both caches is 100 cycles. What is the actual Effective CPI?',
      correctText: '5.0',
      correctNote: 'I-cache stall = 1.0 × 0.02 × 100 = 2.0 cycles/inst; D-cache stall = 0.30 × 0.05 × 100 = 1.5 cycles/inst; Effective CPI = 1.5 + 2.0 + 1.5 = 5.0.',
      distractors: [
        { text: '8.5', whyWrong: '1.5 + 2.0 + 5.0 = 8.5 forgets to multiply the D-cache miss rate (5%) by the fraction of Load/Store instructions (30%)!' },
        { text: '3.5', whyWrong: '1.5 + 2.0 = 3.5 includes only I-cache stalls and omits the D-cache stalls (+1.5).' },
        { text: '3.0', whyWrong: '1.5 + 1.5 = 3.0 includes only D-cache stalls and omits I-cache stalls (+2.0; EVERY instruction fetches from I-cache!).' },
      ],
      explanation: 'Every instruction accesses the I-cache (frequency 1.0), contributing 1.0 × 0.02 × 100 = 2.0 stall cycles/inst. Only 30% of instructions access the D-cache, contributing 0.30 × 0.05 × 100 = 1.5 stall cycles/inst. Effective CPI = Base_CPI + Memory_Stall_CPI = 1.5 + 2.0 + 1.5 = 5.0 (cache stalls slow this CPU by 5.0/1.5 = 3.33×!).',
      conceptSummary: 'Effective CPI = Base_CPI + (I_miss × Penalty) + (Mem_Inst_Frac × D_miss × Penalty).',
      example: 'Notice a tiny 2% I-cache miss rate adds +2.0 CPI when miss penalty is 100 cycles!',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5 (Measuring Cache Performance)',
      priority: 'High',
      conceptTag: 'cache-miss-cpi-impact',
    });
  }

  {
    // M13: DRAM Refresh Overhead percentage
    // 8192 rows, refresh period = 64 ms, time to refresh 1 row = 100 ns -> total refresh time = 8192 * 100 ns = 0.8192 ms -> 0.8192 / 64 = 1.28%!
    const rows = 8192, tRowNs = 100, periodMs = 64;
    const totalRefreshMs = (rows * tRowNs) / 1e6; // 0.8192 ms
    const pct = (totalRefreshMs / periodMs) * 100; // 1.28%
    assert(Math.abs(pct - 1.28) < 1e-9, 'M13');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A DRAM memory module organized into 8,192 rows requires every row to be refreshed once every 64 ms. If refreshing a single row takes 100 ns (during which the DRAM is unavailable to the CPU), what percentage of time is spent on DRAM refresh overhead?',
      correctText: '1.28%',
      correctNote: 'Total refresh time per 64 ms = 8192 × 100 ns = 819,200 ns = 0.8192 ms ⇒ Overhead = (0.8192 / 64) × 100% = 1.28%.',
      distractors: [
        { text: '12.8%', whyWrong: 'Decimal point error by 10×: 0.8192 ms / 64 ms = 0.0128 = 1.28%, not 12.8%.' },
        { text: '0.128%', whyWrong: 'Decimal point error by 10× too small.' },
        { text: '6.4%', whyWrong: 'Verify: (8192 × 100 × 10⁻⁹) / (64 × 10⁻³) = 0.0128 = 1.28%.' },
      ],
      explanation: 'Time spent refreshing all 8,192 rows in one 64 ms interval = 8,192 × 100 ns = 819.2 µs = 0.8192 ms. Fraction unavailable = 0.8192 ms / 64 ms = 0.0128 = 1.28%. Thus 98.72% of DRAM time remains available for normal CPU reads/writes.',
      conceptSummary: 'DRAM Refresh Overhead (%) = (Num_Rows × Time_Per_Row_Refresh / Refresh_Period) × 100%.',
      example: 'DRAM refreshes an entire ROW in parallel per refresh cycle, keeping refresh overhead near 1–2%.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'Patterson & Hennessy & William Stallings – COA, Ch. 5 (DRAM Refresh Overhead)',
      priority: 'Medium',
      conceptTag: 'dram-refresh-overhead-calc',
    });
  }

  {
    // M14: Solving for required cache hit ratio h to meet target EMAT
    // Hierarchical: T_c = 5 ns, T_m = 95 ns, target EMAT <= 14.5 ns -> 5 + (1 - h)*95 <= 14.5 -> (1-h)*95 <= 9.5 -> 1-h <= 0.10 -> h >= 90%!
    const tc = 5, tm = 95, target = 14.5;
    const minH = 1 - (target - tc) / tm; // 0.90
    assert(Math.abs(minH - 0.90) < 1e-9, 'M14');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'A hierarchical single-level cache has an access time of 5 ns, and main memory has an access time of 95 ns. What is the MINIMUM cache hit ratio h required to achieve an Effective Memory Access Time (EMAT) of at most 14.5 ns?',
      correctText: '90% (0.90)',
      correctNote: 'EMAT = T_c + (1 - h)·T_m ⇒ 5 + (1 - h)(95) ≤ 14.5 ⇒ 95(1 - h) ≤ 9.5 ⇒ 1 - h ≤ 0.10 ⇒ h ≥ 0.90 (90%).',
      distractors: [
        { text: '85% (0.85)', whyWrong: 'At h = 85%, EMAT = 5 + 0.15(95) = 19.25 ns > 14.5 ns.' },
        { text: '95% (0.95)', whyWrong: 'At h = 95%, EMAT = 5 + 0.05(95) = 9.75 ns (strictly better than needed, NOT the minimum hit ratio!).' },
        { text: '80% (0.80)', whyWrong: 'At h = 80%, EMAT = 5 + 0.20(95) = 24.0 ns > 14.5 ns.' },
      ],
      explanation: 'Set Hierarchical EMAT ≤ 14.5 ns: 5 + (1 - h) × 95 ≤ 14.5 ⇒ (1 - h) × 95 ≤ 9.5 ⇒ (1 - h) ≤ 0.10 ⇒ h ≥ 0.90 (90%).',
      conceptSummary: 'Solve for minimum hit ratio: h_min = 1 - (EMAT_target - T_c) / T_m (hierarchical model).',
      example: 'Check h = 0.90: 5 + 0.10(95) = 5 + 9.5 = 14.5 ns ✓.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: 'William Stallings – COA, Ch. 4 (Cache Performance Design)',
      priority: 'High',
      conceptTag: 'solve-required-cache-hit-ratio',
    });
  }

  {
    // M15: Reverse-engineering Total Cache Size from Tag/Set/Offset bits & associativity
    // 32-bit addr, 8-way set-associative, Tag = 17 bits, Byte Offset = 6 bits -> Set Index = 32 - 17 - 6 = 9 bits (512 sets)
    // Cache data size = 512 sets * 8 ways * 64 B = 262,144 B = 256 KB!
    const addrB = 32, tagB = 17, offB = 6, ways = 8;
    const setB = addrB - tagB - offB; // 9
    const cacheKB = ((1 << setB) * ways * (1 << offB)) / 1024; // 256 KB
    assert(setB === 9 && cacheKB === 256, 'M15');
    qs.push({
      subChapter: 'General Purpose and Special Purpose Registers Memory Organization',
      questionText: 'An 8-Way Set-Associative Cache on a 32-bit byte-addressable CPU uses 17 Tag bits and 6 Byte Offset bits. What is the total DATA capacity of this cache?',
      correctText: `${cacheKB} KB`,
      correctNote: 'Set Index = 32 - 17 - 6 = 9 bits ⇒ 2⁹ = 512 sets; Block size = 2⁶ = 64 B; Capacity = 512 sets × 8 ways × 64 B = 2¹⁸ B = 256 KB.',
      distractors: [
        { text: '32 KB', whyWrong: '512 × 64 B = 32 KB is the size of ONLY ONE way (forgetting to multiply by 8 ways!).' },
        { text: '128 KB', whyWrong: '128 KB corresponds to a 4-way cache (or 8 set bits), not 8-way with 9 set bits.' },
        { text: '512 KB', whyWrong: '512 KB would require 10 set bits (16 tag bits), not 9 set bits.' },
      ],
      explanation: 'Work backwards from the address split: Set Index bits = 32 - Tag - Offset = 32 - 17 - 6 = 9 bits ⇒ 2⁹ = 512 sets. Block Size = 2⁶ = 64 bytes. Total Cache Data Size = (#Sets) × (Associativity) × (Block Size) = 2⁹ × 2³ × 2⁶ = 2¹⁸ bytes = 256 KB.',
      conceptSummary: 'Reverse cache sizing: Cache_Size = 2^(Set_Bits) × Ways × 2^(Offset_Bits).',
      example: 'Using powers of 2 makes this instant: 9 + 3 + 6 = 18 ⇒ 2¹⁸ B = 2⁸ KB = 256 KB!',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: 'Patterson & Hennessy – Computer Organization and Design, Ch. 5',
      priority: 'High',
      conceptTag: 'reverse-cache-capacity-from-bits',
    });
  }

  assert(qs.length === 39, `Expected 39 Ch02-A numericals, got ${qs.length}`);
  return qs;
}
