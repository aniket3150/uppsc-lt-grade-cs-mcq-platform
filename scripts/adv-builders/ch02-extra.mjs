// Chapter 02 — Programmatically Verified Numericals & Applied Questions (Part B: 37 Qs)
// Covers Subchapters 09–16: I/O Organization, Functioning of CPU (Pipelining/CPI),
// Instruction Formats (Expanding Opcodes), Instruction Types, Addressing Modes,
// Common Microprocessor Instructions (8085/8086), Multi-core Architecture,
// and Multiprocessor & Multicomputer Systems.

import assert from 'node:assert/strict';

const MANO = 'M. Morris Mano – Computer System Architecture';
const PATTERSON = 'Patterson & Hennessy – Computer Organization and Design';
const STALLINGS = 'William Stallings – Computer Organization and Architecture';
const GAONKAR = 'Ramesh Gaonkar – Microprocessor Architecture, Programming, and Applications with the 8085';

export function buildCh02Extra() {
  const qs = [];

  // ==================== 1. I/O ORGANIZATION (5 Qs) ====================
  {
    // Q1: DMA Cycle Stealing CPU slowdown
    const devRateMBs = 20; // 20 MB/s
    const busWidthBytes = 4; // 32-bit word = 4 bytes
    const dmaWordTransfersPerSec = (devRateMBs * 1e6) / busWidthBytes; // 5e6 words/s
    const memCycleNs = 40; // 40 ns per memory cycle
    const dmaBusySecPerSec = dmaWordTransfersPerSec * memCycleNs * 1e-9; // 0.20 = 20%
    const pct = Math.round(dmaBusySecPerSec * 100);
    assert.equal(pct, 20);
    qs.push({
      subChapter: 'I/O Organization',
      questionText: `A DMA controller operates in cycle-stealing mode transferring 32-bit (4-byte) words from a ${devRateMBs} MB/s peripheral to main memory whose memory cycle time is ${memCycleNs} ns. By what percentage is the CPU slowed down (assuming CPU uses the bus continuously)?`,
      correctText: `${pct}%`,
      distractors: [
        { text: '5%', whyWrong: '5% results from dividing by 16 bytes instead of 4 bytes per 32-bit word.' },
        { text: '40%', whyWrong: '40% corresponds to 16-bit (2-byte) transfers requiring 10 million cycles/s instead of 5 million.' },
        { text: '80%', whyWrong: '80% is the remaining bus bandwidth available to the CPU, not the percentage stolen by DMA.' },
      ],
      explanation: `Each 32-bit word = 4 bytes. Number of DMA word transfers per second = (${devRateMBs} × 10^6 B/s) / 4 B = 5 × 10^6 cycles/s. Time stolen per second = (5 × 10^6) × (${memCycleNs} × 10^-9 s) = 0.20 s, i.e., ${pct}% of CPU memory cycles.`,
      conceptSummary: 'DMA cycle-stealing overhead = (Device byte rate / Bus width in bytes) × Memory cycle time.',
      example: 'If bus width doubles to 64 bits (8 bytes), DMA transfers halve to 2.5 × 10^6/s, cutting CPU slowdown to 10%.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${STALLINGS}, Ch. 7 (Direct Memory Access)`,
      priority: 'High',
      conceptTag: 'dma-cycle-stealing-overhead',
    });
  }

  {
    // Q2: DMA Burst mode block transfer time
    const blockBytes = 4096; // 4 KB
    const wordBytes = 4; // 32-bit bus
    const words = blockBytes / wordBytes; // 1024
    const cycleNs = 50;
    const totalUs = (words * cycleNs) / 1000; // 51.2 us
    assert.equal(totalUs, 51.2);
    qs.push({
      subChapter: 'I/O Organization',
      questionText: `A DMA controller transfers a 4 KB (4096-byte) disk block to RAM in burst mode over a 32-bit memory bus with a ${cycleNs} ns bus cycle time. Ignoring setup latency, how long is the CPU blocked from accessing main memory?`,
      correctText: `${totalUs} µs`,
      distractors: [
        { text: '204.8 µs', whyWrong: '204.8 µs assumes 1-byte transfers (4096 × 50 ns) rather than 4-byte (32-bit) word transfers.' },
        { text: '25.6 µs', whyWrong: '25.6 µs assumes a 64-bit (8-byte) bus taking only 512 cycles.' },
        { text: '102.4 µs', whyWrong: '102.4 µs assumes a 16-bit (2-byte) bus taking 2048 cycles.' },
      ],
      explanation: `Number of 32-bit (4-byte) words = 4096 / 4 = ${words} bus cycles. In burst mode DMA holds the bus continuously for ${words} × ${cycleNs} ns = 51,200 ns = ${totalUs} µs.`,
      conceptSummary: 'Burst-mode DMA transfer time = (Block Size / Bus Width in bytes) × Memory Bus Cycle Time.',
      example: 'On a 64-bit bus (8 B/cycle), the same 4 KB block needs 512 cycles × 50 ns = 25.6 µs.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MANO}, Ch. 11 (Direct Memory Access)`,
      priority: 'High',
      conceptTag: 'dma-burst-transfer-time',
    });
  }

  {
    // Q3: Programmed I/O polling overhead
    const cpuMHz = 500;
    const pollCycles = 400;
    const pollFreqHz = 25000; // 25 kHz
    const cpuPct = Number((((pollCycles * pollFreqHz) / (cpuMHz * 1e6)) * 100).toFixed(1)); // 2.0%
    assert.equal(cpuPct, 2);
    qs.push({
      subChapter: 'I/O Organization',
      questionText: `A ${cpuMHz} MHz processor polls a mouse controller ${pollFreqHz} times per second, and each polling operation requires ${pollCycles} clock cycles. What percentage of total CPU time is spent solely on polling?`,
      correctText: `${cpuPct}%`,
      distractors: [
        { text: '0.2%', whyWrong: '0.2% misplaces a decimal point when converting 0.02 fraction to percentage.' },
        { text: '20%', whyWrong: '20% is 10× too high (corresponds to 250,000 polls/sec).' },
        { text: '5%', whyWrong: '400 × 25,000 = 10^7 cycles/s; 10^7 / (5 × 10^8) = 0.02 = 2%, not 5%.' },
      ],
      explanation: `Cycles spent polling per second = ${pollFreqHz} × ${pollCycles} = 10,000,000 = 10^7 cycles/s. Total CPU cycles per second = ${cpuMHz} × 10^6 = 5 × 10^8 cycles/s. Fraction = 10^7 / (5 × 10^8) = 0.02 = ${cpuPct}%.`,
      conceptSummary: 'Polling CPU utilization = (Polling frequency × Cycles per poll) / CPU clock frequency.',
      example: 'For high-speed disks needing millions of polls/sec, polling wastes huge CPU time, motivating Interrupts and DMA.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${PATTERSON}, Ch. 6 (I/O Performance & Polling)`,
      priority: 'Medium',
      conceptTag: 'polling-cpu-overhead',
    });
  }

  {
    // Q4: Daisy-chain interrupt priority
    qs.push({
      subChapter: 'I/O Organization',
      questionText: 'In a hardware daisy-chain priority interrupt system connecting devices D1 (closest to CPU), D2, and D3 (farthest from CPU), if D2 and D3 raise simultaneous interrupt requests on the shared INT line, which device receives the Interrupt Acknowledge (INTA) signal and places its vector address on the bus?',
      correctText: 'D2, because it intercepts INTA first and blocks propagation of INTA downstream to D3',
      distractors: [
        { text: 'D3, because the device farthest from the CPU always wins tie-breaks', whyWrong: 'Proximity to the CPU determines higher priority in daisy-chaining; the farthest device has the lowest priority.' },
        { text: 'D1, because it is physically closest to the CPU even though it did not request an interrupt', whyWrong: 'Because D1 has no pending request (PI=1, REQ=0), it passes the acknowledge signal through its PO output to D2.' },
        { text: 'Both D2 and D3 simultaneously, causing a bus collision resolved by software polling', whyWrong: 'Daisy-chain hardware strictly serializes INTA so only the highest-priority requesting device drives the vector bus.' },
      ],
      explanation: 'In daisy-chaining, INTA enters the PI (Priority In) pin of D1. Since D1 is not requesting service, it forwards PO = 1 to D2. Because D2 has an active interrupt request, it sets PO = 0 (blocking D3) and places its vector address (VAD) onto the data bus.',
      conceptSummary: 'Hardware daisy-chaining assigns highest priority to the device electrically closest to the CPU; an active device blocks PO to downstream devices.',
      example: 'If D1 requests continuously, D3 can suffer starvation under pure daisy-chain arbitration.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${MANO}, Ch. 11 (Priority Interrupt — Daisy-Chaining)`,
      priority: 'High',
      conceptTag: 'daisy-chain-priority-interrupt',
    });
  }

  {
    // Q5: Memory-mapped I/O vs Isolated I/O address space
    const addrBits = 16;
    const totalAddrs = 2 ** addrBits; // 65536 = 64 KB
    const ioReservedKB = 4;
    const usableRamKB = totalAddrs / 1024 - ioReservedKB; // 60 KB
    assert.equal(usableRamKB, 60);
    qs.push({
      subChapter: 'I/O Organization',
      questionText: `A 16-bit address-bus system uses Memory-Mapped I/O and reserves 4 KB of the address space for I/O device control/data registers. What is the maximum usable main memory capacity, and which instructions access these I/O ports?`,
      correctText: `${usableRamKB} KB of main memory, accessed using standard memory load/store instructions (e.g., MOV, ADD)`,
      distractors: [
        { text: '64 KB of main memory, accessed exclusively using dedicated IN and OUT instructions', whyWrong: 'Separate 64 KB RAM plus dedicated IN/OUT instructions describes Isolated (Port-Mapped) I/O, not Memory-Mapped I/O.' },
        { text: '60 KB of main memory, accessed exclusively using dedicated IN and OUT instructions', whyWrong: 'Memory-Mapped I/O does not require special IN/OUT instructions; regular memory-reference instructions operate on I/O registers.' },
        { text: '64 KB of main memory, because I/O registers overlay RAM without reducing addressable capacity', whyWrong: 'In Memory-Mapped I/O, every address assigned to an I/O register is unavailable to main memory.' },
      ],
      explanation: `A 16-bit address bus addresses 2^16 = 64 KB total. Reserving 4 KB for memory-mapped I/O leaves 64 − 4 = ${usableRamKB} KB for RAM. The advantage is that the full set of memory-reference instructions can directly manipulate I/O registers without extra I/O control pins.`,
      conceptSummary: 'Memory-Mapped I/O shares the memory address space (reducing max RAM) and uses standard memory instructions; Isolated I/O uses separate IN/OUT instructions.',
      example: 'ARM and RISC-V processors use Memory-Mapped I/O, whereas x86 supports both Port-Mapped (IN/OUT) and Memory-Mapped I/O.',
      difficulty: 'Easy',
      category: 'Conceptual',
      sourceReference: `${MANO}, Ch. 11 (Isolated versus Memory-Mapped I/O)`,
      priority: 'High',
      conceptTag: 'memory-mapped-vs-isolated-io',
    });
  }

  // ==================== 2. FUNCTIONING OF CPU & PIPELINING (7 Qs) ====================
  {
    // Q6: Non-pipelined vs Pipelined clock cycle with latch overhead
    const stages = [20, 30, 40, 25, 35]; // ns
    const nonPipeTime = stages.reduce((a, b) => a + b, 0); // 150 ns
    const latch = 5; // ns
    const pipeCycle = Math.max(...stages) + latch; // 45 ns
    const speedup = Number((nonPipeTime / pipeCycle).toFixed(2)); // 3.33
    assert.equal(nonPipeTime, 150);
    assert.equal(pipeCycle, 45);
    assert.equal(speedup, 3.33);
    qs.push({
      subChapter: 'Functioning of CPU',
      questionText: `A 5-stage instruction pipeline has stage delays of 20 ns, 30 ns, 40 ns, 25 ns, and 35 ns, with an inter-stage pipeline register (latch) delay of ${latch} ns. What is the ideal steady-state speedup over an equivalent non-pipelined processor (which needs no inter-stage latches)?`,
      correctText: `${speedup}`,
      distractors: [
        { text: '5.00', whyWrong: '5.00 ignores both uneven stage delays (40 ns bottleneck) and the 5 ns latch overhead.' },
        { text: '3.75', whyWrong: '3.75 = 150 / 40 omits the 5 ns inter-stage pipeline register delay.' },
        { text: '4.29', whyWrong: '4.29 uses the average stage delay (30 + 5 = 35 ns) instead of the slowest stage delay (40 + 5 = 45 ns).' },
      ],
      explanation: `Non-pipelined instruction time = 20 + 30 + 40 + 25 + 35 = ${nonPipeTime} ns. Pipelined clock period = max(stage delays) + latch delay = 40 + ${latch} = ${pipeCycle} ns. Ideal steady-state speedup = ${nonPipeTime} / ${pipeCycle} = ${speedup}.`,
      conceptSummary: 'Pipeline clock cycle Tp = max(stage_i) + T_latch; ideal speedup = (Sum of stage_i) / Tp.',
      example: 'Balancing the 40 ns stage down to 30 ns would reduce Tp from 45 ns to 40 ns and raise speedup to 3.75.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${PATTERSON}, Ch. 4 (The Processor — Pipelining)`,
      priority: 'High',
      conceptTag: 'pipeline-speedup-latch-overhead',
    });
  }

  {
    // Q7: Pipeline total execution time for N instructions
    const k = 5;
    const n = 100;
    const tp = 10; // ns
    const totalNs = (k + n - 1) * tp; // 1040 ns
    assert.equal(totalNs, 1040);
    qs.push({
      subChapter: 'Functioning of CPU',
      questionText: `How much time is required to execute ${n} independent instructions on a ${k}-stage pipeline with a clock cycle of ${tp} ns (assuming no hazards or stalls)?`,
      correctText: `${totalNs} ns`,
      distractors: [
        { text: '1000 ns', whyWrong: '1000 ns = n × Tp forgets the (k − 1) = 4 cycles needed to fill the pipeline for the first instruction.' },
        { text: '1050 ns', whyWrong: '1050 ns uses (k + n) × Tp instead of (k + n − 1) × Tp, overcounting by 1 cycle.' },
        { text: '5000 ns', whyWrong: '5000 ns = n × k × Tp is the non-pipelined execution time, not the pipelined time.' },
      ],
      explanation: `The first instruction completes after k = ${k} cycles, and each of the remaining (n − 1) = 99 instructions completes 1 cycle later. Total cycles = k + n − 1 = ${k} + ${n} − 1 = 104 cycles. Total time = 104 × ${tp} ns = ${totalNs} ns.`,
      conceptSummary: 'Total execution time of n hazard-free instructions in a k-stage pipeline is (k + n − 1) × Tp.',
      example: 'For n = 1 instruction, time = (5 + 1 − 1) × 10 = 50 ns (same latency as non-pipelined; pipelining improves throughput, not single-instruction latency).',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${MANO}, Ch. 9 (Pipeline and Vector Processing)`,
      priority: 'High',
      conceptTag: 'pipeline-n-instruction-time',
    });
  }

  {
    // Q8: Effective CPI with branch stalls
    const branchFreq = 0.20;
    const takenProb = 0.60;
    const branchPenalty = 2; // stall cycles when taken
    const effCpi = Number((1 + branchFreq * takenProb * branchPenalty).toFixed(2)); // 1.24
    assert.equal(effCpi, 1.24);
    qs.push({
      subChapter: 'Functioning of CPU',
      questionText: `A 5-stage pipeline has an ideal CPI of 1. Conditional branches make up 20% of all instructions, 60% of branches are taken, and a taken branch incurs a 2-cycle stall penalty (not-taken branches incur 0 stalls under predict-not-taken). What is the effective CPI?`,
      correctText: `${effCpi}`,
      distractors: [
        { text: '1.40', whyWrong: '1.40 = 1 + 0.20 × 2 penalizes ALL branches instead of only the 60% that are taken.' },
        { text: '1.16', whyWrong: '1.16 uses 40% (not-taken probability) instead of 60% (taken probability).' },
        { text: '2.20', whyWrong: '2.20 incorrectly adds the full 2-cycle penalty times 60% without multiplying by the 20% branch frequency.' },
      ],
      explanation: `Average stall cycles per instruction = Branch frequency × Taken probability × Penalty = 0.20 × 0.60 × 2 = 0.24. Effective CPI = Ideal CPI + Stall cycles = 1 + 0.24 = ${effCpi}.`,
      conceptSummary: 'Effective CPI = 1 + Σ(Hazard frequency × Stall cycles per occurrence).',
      example: 'Adding a 90%-accurate branch predictor cuts mispredictions to 10%, lowering CPI to 1 + 0.20 × 0.10 × 2 = 1.04.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${PATTERSON}, Ch. 4 (Control Hazards & Branch Penalty)`,
      priority: 'High',
      conceptTag: 'pipeline-effective-cpi-branch-stall',
    });
  }

  {
    // Q9: Data hazard classification (RAW, WAR, WAW)
    qs.push({
      subChapter: 'Functioning of CPU',
      questionText: 'Consider the following two consecutive assembly instructions in an out-of-order superscalar pipeline:\nI1: `ADD R1, R2, R3` (R1 ← R2 + R3)\nI2: `SUB R2, R4, R5` (R2 ← R4 − R5)\nWhich type of data dependency exists between I1 and I2, and how can hardware eliminate it?',
      correctText: 'WAR (Write-After-Read / Anti-dependency) on R2, eliminated via Register Renaming',
      distractors: [
        { text: 'RAW (Read-After-Write / True dependency) on R2, eliminated via Register Renaming', whyWrong: 'I1 reads R2 before I2 writes R2 (WAR), not I1 writing R2 before I2 reads it; moreover, RAW cannot be eliminated by renaming.' },
        { text: 'WAW (Write-After-Write / Output dependency) on R1, eliminated via Operand Forwarding', whyWrong: 'I1 writes R1 and I2 writes R2 — different destination registers, so there is no WAW dependency.' },
        { text: 'Control hazard on R2, eliminated via Branch Target Buffer (BTB)', whyWrong: 'Neither instruction is a branch or jump; this is a false register name dependency.' },
      ],
      explanation: 'I1 reads R2 while the later instruction I2 writes R2. If I2 executes before I1 reads R2, I1 gets the wrong value — this is a Write-After-Read (WAR / anti-dependency). Because it is a false name dependency, mapping I2’s destination R2 to a fresh physical register (Register Renaming) removes the hazard completely.',
      conceptSummary: 'RAW is a true data dependency (requires forwarding/stalling); WAR (anti) and WAW (output) are false name dependencies eliminated by Register Renaming.',
      example: 'Tomasulo’s algorithm uses reservation stations and physical tags to eliminate WAR and WAW hazards dynamically.',
      difficulty: 'Moderate',
      category: 'Conceptual',
      sourceReference: `${PATTERSON}, Ch. 4 & Hennessy & Patterson – Quantitative Approach (Data Hazards)`,
      priority: 'High',
      conceptTag: 'pipeline-war-register-renaming',
    });
  }

  {
    // Q10: Load-Use Data Hazard with Forwarding
    qs.push({
      subChapter: 'Functioning of CPU',
      questionText: 'In a classic 5-stage MIPS pipeline (IF–ID–EX–MEM–WB) equipped with full EX-to-EX and MEM-to-EX operand forwarding, how many stall (bubble) cycles are still unavoidable between `LW R1, 0(R2)` and an immediately following `ADD R3, R1, R4`?',
      correctText: '1 stall cycle (Load-Use hazard)',
      distractors: [
        { text: '0 stall cycles, because forwarding eliminates all RAW hazards completely', whyWrong: 'ALU-to-ALU RAW hazards drop to 0 stalls with forwarding, but LW produces its value only at the end of MEM — too late for the next instruction’s EX stage.' },
        { text: '2 stall cycles, because WB must finish before ID can decode ADD', whyWrong: 'With MEM-to-EX forwarding, ADD does not wait for WB; it only stalls 1 cycle so MEM of LW aligns with EX of ADD.' },
        { text: '3 stall cycles, because the entire pipeline must be flushed', whyWrong: 'Flushing is used for branch mispredictions; load-use stalls only insert 1 NOP bubble in EX.' },
      ],
      explanation: 'LW reads memory during the MEM stage (cycle 4), whereas the immediately following ADD needs R1 at the start of its EX stage (cycle 4). Forwarding cannot go backward in time, so hardware inserts 1 stall cycle (delaying ADD’s EX to cycle 5), after which MEM-to-EX forwarding supplies R1.',
      conceptSummary: 'In a 5-stage pipeline with full forwarding, ALU→ALU RAW needs 0 stalls, but Load→Use RAW still requires 1 stall cycle (removable only by compiler instruction scheduling).',
      example: 'Inserting an independent instruction like `SUB R6, R7, R8` between `LW` and `ADD` fills the load delay slot and eliminates the 1-cycle stall.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${PATTERSON}, Ch. 4 (Load-Use Data Hazards)`,
      priority: 'High',
      conceptTag: 'load-use-hazard-forwarding',
    });
  }

  {
    // Q11: CPU Execution Time & MIPS calculation
    const ic = 2e6; // 2 million instructions
    const avgCpi = 2.5;
    const clkGHz = 1.0; // 1 GHz = 10^9 Hz
    const execMs = ((ic * avgCpi) / (clkGHz * 1e9)) * 1000; // 5 ms
    const mips = (clkGHz * 1000) / avgCpi; // 400 MIPS
    assert.equal(execMs, 5);
    assert.equal(mips, 400);
    qs.push({
      subChapter: 'Functioning of CPU',
      questionText: `A program executes 2 × 10^6 instructions with an average CPI of ${avgCpi} on a 1 GHz processor. What are the CPU execution time and the MIPS rating?`,
      correctText: `${execMs} ms and ${mips} MIPS`,
      distractors: [
        { text: '2 ms and 1000 MIPS', whyWrong: 'This assumes CPI = 1 instead of CPI = 2.5.' },
        { text: '5 ms and 2500 MIPS', whyWrong: 'MIPS = Clock_MHz / CPI = 1000 / 2.5 = 400, not Clock_MHz × CPI.' },
        { text: '0.8 ms and 400 MIPS', whyWrong: 'Execution time = (IC × CPI) / Clock Rate = (2 × 10^6 × 2.5) / 10^9 = 5 ms, not IC / (CPI × Clock).' },
      ],
      explanation: `CPU Execution Time = (IC × CPI) / Clock Rate = (2 × 10^6 × 2.5) / 10^9 = 5 × 10^-3 s = ${execMs} ms. MIPS = Clock Rate (in MHz) / CPI = 1000 / 2.5 = ${mips} MIPS.`,
      conceptSummary: 'CPU Time = (Instruction Count × CPI) / Clock Frequency; MIPS = Clock Frequency (MHz) / CPI.',
      example: 'Comparing two ISAs solely by MIPS can mislead because a RISC ISA may have higher MIPS yet higher Instruction Count.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: `${PATTERSON}, Ch. 1 (CPU Performance Equation)`,
      priority: 'High',
      conceptTag: 'cpu-time-and-mips-equation',
    });
  }

  {
    // Q12: Weighted Average CPI from instruction mix
    const cpiWeighted = Number((0.40 * 1 + 0.25 * 2 + 0.20 * 3 + 0.15 * 2).toFixed(2)); // 0.4 + 0.5 + 0.6 + 0.3 = 1.80
    assert.equal(cpiWeighted, 1.8);
    qs.push({
      subChapter: 'Functioning of CPU',
      questionText: 'A benchmark instruction mix consists of: 40% ALU instructions (CPI = 1), 25% Load instructions (CPI = 2), 20% Store instructions (CPI = 3), and 15% Branch instructions (CPI = 2). What is the weighted average CPI?',
      correctText: '1.80',
      distractors: [
        { text: '2.00', whyWrong: '2.00 is the unweighted arithmetic mean (1+2+3+2)/4, ignoring the instruction frequencies.' },
        { text: '1.60', whyWrong: '1.60 omits or underweights the 20% Store instructions (0.20 × 3 = 0.60).' },
        { text: '2.10', whyWrong: 'Summing properly: 0.40(1) + 0.25(2) + 0.20(3) + 0.15(2) = 0.40 + 0.50 + 0.60 + 0.30 = 1.80.' },
      ],
      explanation: `Weighted CPI = Σ(f_i × CPI_i) = (0.40 × 1) + (0.25 × 2) + (0.20 × 3) + (0.15 × 2) = 0.40 + 0.50 + 0.60 + 0.30 = ${cpiWeighted.toFixed(2)}.`,
      conceptSummary: 'Average CPI is the frequency-weighted sum Σ(fraction_i × CPI_i), never the unweighted average of class CPIs.',
      example: 'Speeding up Stores from CPI 3 to CPI 2 lowers overall CPI by 0.20 × 1 = 0.20 (from 1.80 to 1.60).',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${STALLINGS}, Ch. 2 (Performance Assessment — CPI)`,
      priority: 'High',
      conceptTag: 'weighted-average-cpi',
    });
  }

  // ==================== 3. INSTRUCTION FORMATS (6 Qs) ====================
  {
    // Q13: Expanding Opcode calculation (Classic GATE / PGT CS numerical!)
    // 16-bit instruction, 64 registers => 6 bits per register operand
    // Two-address instructions use 2×6 = 12 bits -> 4-bit opcode (16 slots)
    // Suppose 14 two-address instructions exist -> 2 free prefixes left for 1-address!
    // One-address uses 6 operand bits -> 2 × 2^6 = 128 one-address slots.
    // If 100 one-address instructions exist -> 28 free prefixes -> 28 × 2^6 = 1792 zero-address instructions!
    const total16 = 2 ** 16;
    const used2Addr = 14 * 2 ** 12;
    const used1Addr = 100 * 2 ** 6;
    const max0Addr = total16 - used2Addr - used1Addr; // 65536 - 57344 - 6400 = 1792
    assert.equal(max0Addr, 1792);
    qs.push({
      subChapter: 'Instruction Formats',
      questionText: 'A processor has 16-bit fixed-length instructions and 64 general-purpose registers (6 bits per register). It supports 2-address, 1-address, and 0-address instructions using expanding opcodes. If there are 14 two-address instructions and 100 one-address instructions, what is the MAXIMUM number of 0-address instructions supported?',
      correctText: `${max0Addr}`,
      distractors: [
        { text: '28', whyWrong: '28 is the number of remaining 10-bit prefixes after encoding 100 one-address instructions, before multiplying by 2^6 = 64.' },
        { text: '128', whyWrong: '128 = 2 × 2^6 is the total 1-address space before allocating 100 one-address instructions.' },
        { text: '2048', whyWrong: '2048 ignores the 100 one-address instructions (which consume 100 × 64 = 6400 bit patterns).' },
      ],
      explanation: `Total 16-bit encodings = 2^16 = 65,536. Each 2-address instruction consumes 2^(6+6) = 4,096 patterns → 14 × 4,096 = 57,344. Remaining = 8,192 patterns. Each 1-address instruction consumes 2^6 = 64 patterns → 100 × 64 = 6,400. Remaining for 0-address = 8,192 − 6,400 = ${max0Addr}.`,
      conceptSummary: 'Expanding opcode conservation law: Σ(Count_i × 2^(operand_bits_i)) ≤ 2^(instruction_width).',
      example: 'Equivalently: 16 − 14 = 2 prefixes → 2 × 64 = 128 slots → 128 − 100 = 28 prefixes → 28 × 64 = 1792.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${STALLINGS}, Ch. 13 (Instruction Sets — Expanding Opcodes)`,
      priority: 'High',
      conceptTag: 'expanding-opcode-max-instructions',
    });
  }

  {
    // Q14: 32-bit instruction format field sizing
    // 32-bit instruction, 60 opcodes => ceil(log2(60)) = 6 bits, 2 register operands from 32 regs (5+5=10 bits)
    // Remaining bits for immediate = 32 - 6 - 10 = 16 bits; signed range = -32768 to +32767
    const opcodeBits = Math.ceil(Math.log2(60)); // 6
    const regBits = Math.ceil(Math.log2(32)); // 5
    const immBits = 32 - opcodeBits - 2 * regBits; // 16
    assert.equal(immBits, 16);
    qs.push({
      subChapter: 'Instruction Formats',
      questionText: 'A 32-bit fixed-length instruction format supports 60 distinct opcodes, two register operands chosen from 32 registers, and one signed 2’s complement immediate operand. How many bits remain for the immediate field, and what is its signed range?',
      correctText: '16 bits; range −32,768 to +32,767',
      distractors: [
        { text: '15 bits; range −16,384 to +16,383', whyWrong: '60 opcodes need ceil(log2(60)) = 6 bits (not 7), leaving 32 − 6 − 10 = 16 bits.' },
        { text: '16 bits; range 0 to 65,535', whyWrong: '0 to 65,535 is the unsigned range; the question asks for signed 2’s complement range.' },
        { text: '17 bits; range −65,536 to +65,535', whyWrong: '32 registers require 5 bits each (10 bits total for two registers), so 32 − 6 − 10 = 16, not 17.' },
      ],
      explanation: `60 opcodes require ceil(log2(60)) = ${opcodeBits} bits (2^6 = 64 ≥ 60). Each of the two 32-register fields requires log2(32) = ${regBits} bits (10 bits total). Remaining immediate field = 32 − 6 − 10 = ${immBits} bits, giving signed 2’s complement range [−2^15, 2^15 − 1] = [−32,768, +32,767].`,
      conceptSummary: 'Instruction width = Opcode bits + Σ(Register/Mode bits) + Immediate/Address bits.',
      example: 'MIPS I-type instructions use this exact layout: 6-bit opcode + 5-bit rs + 5-bit rt + 16-bit immediate = 32 bits.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${PATTERSON}, Ch. 2 (MIPS Instruction Representation)`,
      priority: 'High',
      conceptTag: 'instruction-format-bit-allocation',
    });
  }

  {
    // Q15: 0-Address (Stack) machine evaluation of expression
    qs.push({
      subChapter: 'Instruction Formats',
      questionText: 'To evaluate the arithmetic expression `X = (A + B) * (C − D)` on a 0-address (Stack-organized) CPU, what is the correct Reverse Polish (Postfix) instruction sequence?',
      correctText: '`PUSH A; PUSH B; ADD; PUSH C; PUSH D; SUB; MUL; POP X`',
      distractors: [
        { text: '`PUSH A; PUSH B; ADD; PUSH D; PUSH C; SUB; MUL; POP X`', whyWrong: 'Pushing D before C causes SUB (second-from-top minus top) to compute D − C instead of C − D.' },
        { text: '`PUSH A; PUSH B; PUSH C; PUSH D; ADD; SUB; MUL; POP X`', whyWrong: 'ADD would operate on C and D instead of A and B because stack operations pop the top two elements.' },
        { text: '`LOAD A; ADD B; STORE T; LOAD C; SUB D; MUL T; STORE X`', whyWrong: 'LOAD/ADD/STORE with one explicit address is a 1-address (Accumulator) architecture, not a 0-address Stack architecture.' },
      ],
      explanation: 'A 0-address stack machine uses postfix order: PUSH A, PUSH B → ADD leaves (A+B) on stack; PUSH C, PUSH D → SUB computes (second − top) = (C−D); MUL multiplies the top two stack values; POP X stores the result.',
      conceptSummary: '0-address (Stack) machines need PUSH/POP for operands and execute ALU ops on the top two stack elements in postfix order.',
      example: 'Expression `(A + B) * (C − D)` converts to postfix `A B + C D − *`, which maps 1-to-1 to stack CPU instructions.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${MANO}, Ch. 8 (Zero-Address Instructions — Stack Organization)`,
      priority: 'High',
      conceptTag: 'zero-address-stack-evaluation',
    });
  }

  {
    // Q16: 3-address vs 2-address vs 1-address instruction count
    qs.push({
      subChapter: 'Instruction Formats',
      questionText: 'Comparing 3-address, 2-address, 1-address (Accumulator), and 0-address (Stack) architectures for computing `X = (A + B) * (C + D)` without overwriting A, B, C, or D, which statement is TRUE?',
      correctText: '3-address requires the fewest instructions (3) but has the longest instruction word length; 0-address requires the most instructions (8) but the shortest ALU instructions',
      distractors: [
        { text: '0-address requires the fewest instructions because ALU operations carry zero operand bits', whyWrong: 'Each operand must be explicitly PUSHed onto the stack first, increasing the total instruction count to 8.' },
        { text: '1-address (Accumulator) requires only 3 instructions without using any temporary memory location', whyWrong: 'Because there is only one Accumulator (AC), evaluating `(A+B)*(C+D)` requires storing `(A+B)` into a temporary `T` (7 instructions total).' },
        { text: '2-address instructions never overwrite either of their source operands', whyWrong: 'In a 2-address instruction like `ADD R1, B`, the first operand serves as both source and destination (overwritten), so `MOV R1, A` is needed first to preserve A.' },
      ],
      explanation: '3-address needs 3 instructions (`ADD R1,A,B; ADD R2,C,D; MUL X,R1,R2`). 2-address needs 6 (`MOV` + `ADD` twice + `MUL` + `MOV`). 1-address needs 7 (using temporary T). 0-address needs 8 (`4 PUSH + 3 ALU + 1 POP`). Thus fewer addresses per instruction shrinks instruction width but increases instruction count.',
      conceptSummary: 'Fundamental ISA trade-off: fewer explicit operand addresses → shorter instructions, more instructions per program.',
      example: 'RISC architectures favor 3-address register-register instructions (fixed 32 bits) to avoid destructive overwrites.',
      difficulty: 'Moderate',
      category: 'Conceptual',
      sourceReference: `${MANO}, Ch. 8 (Instruction Formats Comparison)`,
      priority: 'High',
      conceptTag: 'address-format-tradeoff',
    });
  }

  {
    // Q17: Minimum instruction size for memory + register operands
    // 100 opcodes (7 bits), 16 registers (4 bits), 1 MB byte-addressable memory (20 bits)
    // Total = 7 + 4 + 20 = 31 bits -> minimum whole bytes = 4 bytes (32 bits)
    const bitsNeeded = Math.ceil(Math.log2(100)) + Math.log2(16) + 20; // 7 + 4 + 20 = 31
    const minBytes = Math.ceil(bitsNeeded / 8); // 4
    assert.equal(bitsNeeded, 31);
    assert.equal(minBytes, 4);
    qs.push({
      subChapter: 'Instruction Formats',
      questionText: 'A CPU has 100 distinct instructions, 16 general-purpose registers, and a 1 MB byte-addressable main memory. Every instruction specifies an opcode, one register operand, and one direct memory address. If instructions must be an integer number of bytes, what is the minimum instruction size?',
      correctText: '4 bytes (32 bits)',
      distractors: [
        { text: '3 bytes (24 bits)', whyWrong: '24 bits cannot even hold a 20-bit memory address plus a 7-bit opcode (27 bits alone).' },
        { text: '5 bytes (40 bits)', whyWrong: '7 + 4 + 20 = 31 bits fits inside 32 bits (4 bytes) with 1 spare bit; 5 bytes is unnecessary.' },
        { text: '31 bytes', whyWrong: '31 is the number of BITS required, not bytes; ceil(31 / 8) = 4 bytes.' },
      ],
      explanation: `Opcode bits = ceil(log2(100)) = 7 bits. Register bits = log2(16) = 4 bits. 1 MB = 2^20 bytes → 20-bit direct address. Total = 7 + 4 + 20 = ${bitsNeeded} bits. Rounding up to whole bytes: ceil(31 / 8) = ${minBytes} bytes (32 bits).`,
      conceptSummary: 'Always sum ceil(log2(opcodes)) + log2(registers) + log2(addressable units), then round up to byte/word boundaries.',
      example: 'If memory were 2 MB (21 bits), total becomes 32 bits — still exactly 4 bytes.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: `${STALLINGS}, Ch. 13 (Instruction Design)`,
      priority: 'High',
      conceptTag: 'minimum-instruction-byte-size',
    });
  }

  {
    // Q18: Variable-length vs Fixed-length instruction encoding
    qs.push({
      subChapter: 'Instruction Formats',
      questionText: 'Why do RISC processors (ARM, MIPS, RISC-V) predominantly use fixed-length 32-bit instructions whereas CISC processors (x86) use variable-length instructions (1 to 15 bytes)?',
      correctText: 'Fixed-length instructions simplify instruction fetch, alignment, and parallel decoding in pipelines, whereas variable-length encodings maximize code density',
      distractors: [
        { text: 'Fixed-length instructions always occupy less total RAM than variable-length instructions', whyWrong: 'Variable-length encodings (like x86 1-byte `NOP` or `RET`) achieve higher code density (smaller binary size), not fixed-length.' },
        { text: 'Variable-length instructions execute in a single clock cycle without needing a decoder', whyWrong: 'Variable-length x86 instructions require complex multi-cycle pre-decoding to find instruction boundaries.' },
        { text: 'Fixed-length instructions prohibit register-to-register ALU operations', whyWrong: 'RISC fixed-length formats are specifically optimized for register-to-register (load-store) operations.' },
      ],
      explanation: 'With fixed 32-bit instructions, the CPU knows every instruction starts at a 4-byte boundary (`PC + 4`) and opcode/register fields sit at constant bit positions — making pipelined and superscalar decoding fast and simple. Variable-length CISC formats save memory footprint at the cost of complex decoding.',
      conceptSummary: 'Fixed-length = fast parallel pipelined decode (RISC); Variable-length = compact code size (CISC).',
      example: 'ARM introduced Thumb/Thumb-2 (16-bit/32-bit) specifically when embedded systems needed higher code density.',
      difficulty: 'Easy',
      category: 'Conceptual',
      sourceReference: `${PATTERSON}, Ch. 2 (RISC vs CISC Encoding)`,
      priority: 'Medium',
      conceptTag: 'fixed-vs-variable-instruction-length',
    });
  }

  // ==================== 4. INSTRUCTION TYPES (4 Qs) ====================
  {
    // Q19: Arithmetic Shift Right vs Logical Shift Right
    // 8-bit 2's complement 10110100 = -76.
    // ASR by 2 -> 11101101 = -19 (-76 / 4 = -19).
    // LSR by 2 -> 00101101 = +45.
    const val = -76;
    const asr2 = val >> 2; // -19
    const lsr2 = (val & 0xff) >>> 2; // 45
    assert.equal(asr2, -19);
    assert.equal(lsr2, 45);
    qs.push({
      subChapter: 'Instruction Types',
      questionText: 'An 8-bit register holds the signed 2’s complement binary value `10110100` (−76). What are the resulting 8-bit binary patterns after (i) Arithmetic Shift Right by 2 bits (`ASR 2`) and (ii) Logical Shift Right by 2 bits (`LSR 2`)?',
      correctText: '`ASR 2`: `11101101` (−19); `LSR 2`: `00101101` (+45)',
      distractors: [
        { text: '`ASR 2`: `00101101` (+45); `LSR 2`: `11101101` (−19)', whyWrong: 'This swaps Arithmetic Shift Right (which preserves/replicates the MSB sign bit) with Logical Shift Right (which shifts in 0s).' },
        { text: '`ASR 2`: `00101101` (+45); `LSR 2`: `00101101` (+45)', whyWrong: 'ASR preserves the sign bit (1) on the left so negative numbers remain negative when divided by powers of 2.' },
        { text: '`ASR 2`: `11101100` (−20); `LSR 2`: `00101100` (+44)', whyWrong: 'Shifting `10110100` right by 2 drops the rightmost `00`, leaving the lower 6 bits `101101` (ending in 1, not 0).' },
      ],
      explanation: `In \`10110100\`, the MSB (sign bit) is 1. Arithmetic Shift Right replicates the sign bit into vacated left positions → \`11101101\` = ${asr2} (exact signed division −76 / 4). Logical Shift Right fills vacated left bits with 0 → \`00101101\` = +${lsr2}.`,
      conceptSummary: 'ASR preserves the sign bit (signed division by 2^k); LSR fills with 0s (unsigned division by 2^k).',
      example: 'In Java/JavaScript, `>>` is arithmetic right shift (`-76 >> 2 === -19`), whereas `>>>` is logical (unsigned) right shift.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MANO}, Ch. 8 (Shift & Rotate Instructions)`,
      priority: 'High',
      conceptTag: 'arithmetic-vs-logical-shift-right',
    });
  }

  {
    // Q20: Subroutine CALL vs Unconditional JMP
    qs.push({
      subChapter: 'Instruction Types',
      questionText: 'What is the essential operational difference between a Subroutine Call instruction (`CALL addr`) and an Unconditional Jump instruction (`JMP addr`)?',
      correctText: '`CALL` saves the return address (current PC pointing to the next instruction) onto the stack or link register before loading `addr` into PC, whereas `JMP` only overwrites PC',
      distractors: [
        { text: '`CALL` disables all hardware interrupts whereas `JMP` enables them', whyWrong: 'Subroutine calls do not automatically disable interrupts; disabling interrupts is a characteristic of interrupt/trap entry or explicit `CLI`/`DI` instructions.' },
        { text: '`CALL` can only jump forward in memory whereas `JMP` can jump backward', whyWrong: 'Both `CALL` and `JMP` can branch to any valid address (forward or backward).' },
        { text: '`CALL` automatically saves all general-purpose CPU registers onto the stack in every architecture', whyWrong: '`CALL` itself only saves the return PC (and in RISC saves it in a Link Register); saving general-purpose registers follows caller/callee software conventions.' },
      ],
      explanation: 'A `CALL` instruction performs two atomic steps: (1) pushes the return address (`PC` of the instruction immediately following `CALL`) onto the memory stack (or saves it in LR on ARM/RISC-V), and (2) loads the subroutine’s starting address into `PC`. A matching `RET` pops that address back into `PC`.',
      conceptSummary: '`CALL` = Save Return PC + Branch; `RET` = Restore Return PC; `JMP` = Branch only (no return link).',
      example: 'Recursive functions work precisely because each nested `CALL` pushes its own return address onto the call stack.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${MANO}, Ch. 8 (Program Control — Subroutine Call and Return)`,
      priority: 'High',
      conceptTag: 'call-vs-jmp-return-address',
    });
  }

  {
    // Q21: Signed Overflow Flag (V) vs Unsigned Carry Flag (C)
    // 8-bit signed addition: 01100100 (+100) + 01000110 (+70) = 10101010 (-86 in 2's comp)
    // Carry out = 0, Carry into MSB = 1 => V = Cin XOR Cout = 1, C = 0
    qs.push({
      subChapter: 'Instruction Types',
      questionText: 'An 8-bit ALU performs binary addition `01100100 + 01000110` (`+100 + +70` in signed 2’s complement). After execution, what are the values of the Carry flag (`C`) and the Overflow flag (`V`)?',
      correctText: '`C = 0`, `V = 1` (valid as unsigned 170, but signed overflow occurred)',
      distractors: [
        { text: '`C = 1`, `V = 0` (unsigned overflow only)', whyWrong: 'Adding 100 + 70 = 170 ≤ 255 produces NO carry out of the MSB (`C = 0`), while two positive numbers yielded a negative MSB (`10101010`), setting `V = 1`.' },
        { text: '`C = 1`, `V = 1` (both unsigned and signed overflow)', whyWrong: '170 fits in 8-bit unsigned [0..255], so `C = 0`.' },
        { text: '`C = 0`, `V = 0` (no overflow of any kind)', whyWrong: '+170 exceeds the 8-bit signed maximum of +127, so signed overflow flag `V` MUST be 1.' },
      ],
      explanation: 'Sum = `10101010`. Carry into MSB (bit 7) is `1`, carry out of MSB is `0`. Thus `C = 0` (correct unsigned sum 170) and `V = C_in ⊕ C_out = 1 ⊕ 0 = 1` (signed overflow because two positive operands produced a negative result −86).',
      conceptSummary: '`C` detects unsigned overflow; `V = C_in(MSB) ⊕ C_out(MSB)` detects signed 2’s complement overflow.',
      example: 'In conditional branches, `JC`/`JB` inspect `C` for unsigned comparisons while `JL`/`JG` inspect `S ⊕ V` for signed comparisons.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MANO}, Ch. 8 (Status Bit Conditions — C and V Flags)`,
      priority: 'High',
      conceptTag: 'carry-vs-overflow-status-flags',
    });
  }

  {
    // Q22: Test-and-Set / Compare-and-Swap atomic instruction type
    qs.push({
      subChapter: 'Instruction Types',
      questionText: 'Why do modern ISAs include special atomic read-modify-write instructions such as `Test-and-Set` or `Compare-and-Swap (CAS)`?',
      correctText: 'To read and update a shared memory lock word in a single indivisible bus/cache transaction, preventing race conditions in multiprocessor synchronization',
      distractors: [
        { text: 'To speed up floating-point matrix multiplication inside vector pipelines', whyWrong: 'SIMD/FMA instructions accelerate matrix math; CAS/Test-and-Set are synchronization primitives.' },
        { text: 'To replace the page table walker during virtual address translation', whyWrong: 'TLB and hardware page-table walkers handle virtual-to-physical translation, not atomic spinlocks.' },
        { text: 'To compress instruction opcodes into fewer bits during compilation', whyWrong: 'Atomic instructions are runtime concurrency primitives, unrelated to code compression.' },
      ],
      explanation: 'Implementing mutual exclusion in software with separate `LOAD` and `STORE` instructions fails on multiprocessors because two cores can both read `lock == 0` simultaneously. Atomic RMW instructions lock the cache line/bus so testing and setting occur indivisibly.',
      conceptSummary: 'Atomic Read-Modify-Write instructions (Test-and-Set, XCHG, CAS, LL/SC) provide hardware-enforced mutual exclusion for OS locks and lock-free structures.',
      example: 'ARM and RISC-V implement atomic synchronization via Load-Linked / Store-Conditional (`LL`/`SC` or `LR`/`SC`).',
      difficulty: 'Easy',
      category: 'Conceptual',
      sourceReference: `${PATTERSON}, Ch. 2 (Instructions for Synchronization)`,
      priority: 'Medium',
      conceptTag: 'atomic-rmw-synchronization-instructions',
    });
  }

  // ==================== 5. ADDRESSING MODES (6 Qs) ====================
  {
    // Q23: PC-Relative Addressing Effective Address numerical
    // Instruction at address 2000, size = 4 bytes => PC advances to 2004 during fetch!
    // Relative signed offset = -24 => EA = 2004 + (-24) = 1980
    const instrAddr = 2000;
    const instrSize = 4;
    const pcAfterFetch = instrAddr + instrSize; // 2004
    const offset = -24;
    const ea = pcAfterFetch + offset; // 1980
    assert.equal(ea, 1980);
    qs.push({
      subChapter: 'Addressing Modes',
      questionText: `A 4-byte branch instruction stored at memory address ${instrAddr} uses PC-Relative addressing with a signed displacement of ${offset}. What is the effective target address (EA) computed by the CPU?`,
      correctText: `${ea}`,
      distractors: [
        { text: '1976', whyWrong: '1976 = 2000 − 24 forgets that PC is incremented to point to the NEXT instruction (2004) during the fetch phase before adding the displacement.' },
        { text: '2028', whyWrong: '2028 adds +24 instead of the signed negative offset −24.' },
        { text: '2024', whyWrong: '2024 ignores both the negative sign and the updated PC value.' },
      ],
      explanation: `During instruction fetch, PC automatically advances to the next instruction: PC = ${instrAddr} + ${instrSize} = ${pcAfterFetch}. Then PC-Relative EA = PC + Displacement = ${pcAfterFetch} + (${offset}) = ${ea}.`,
      conceptSummary: 'PC-Relative EA = (Address of current instruction + Instruction length) + Signed offset; enables position-independent (relocatable) code.',
      example: 'Because loops branch backward to nearby instructions, PC-relative offsets fit in small fields (8 or 16 bits) and survive code relocation.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MANO}, Ch. 8 (Relative Address Mode)`,
      priority: 'High',
      conceptTag: 'pc-relative-effective-address',
    });
  }

  {
    // Q24: Memory Indirect vs Direct vs Immediate vs Register Indirect trace
    // Memory: M[500] = 800, M[800] = 1200, M[1200] = 45. R1 = 500.
    // Indirect(500) -> EA = M[500] = 800 -> Operand = M[800] = 1200.
    qs.push({
      subChapter: 'Addressing Modes',
      questionText: 'Suppose memory holds `M[500] = 800`, `M[800] = 1200`, `M[1200] = 45`, and register `R1 = 500`. What operand value is loaded into the Accumulator by (i) `LOAD Immediate 500`, (ii) `LOAD Direct 500`, and (iii) `LOAD Indirect 500` respectively?',
      correctText: '`500`, `800`, and `1200`',
      distractors: [
        { text: '`500`, `800`, and `45`', whyWrong: '45 would require DOUBLE indirection (`M[M[M[500]]]`); single Indirect reads `EA = M[500] = 800`, then operand `M[800] = 1200`.' },
        { text: '`800`, `1200`, and `45`', whyWrong: 'Immediate mode uses the constant `500` directly from the instruction without any memory read.' },
        { text: '`500`, `500`, and `800`', whyWrong: 'Direct mode fetches `M[500] = 800`, not the literal `500`.' },
      ],
      explanation: '1) Immediate 500 → operand = 500 (0 memory reads). 2) Direct 500 → EA = 500, operand = M[500] = 800 (1 memory read). 3) Indirect 500 → EA = M[500] = 800, operand = M[800] = 1200 (2 memory reads).',
      conceptSummary: 'Memory reads for operand fetch: Immediate = 0, Register = 0, Direct / Register Indirect = 1, Memory Indirect = 2.',
      example: 'Pointers in C (`*ptr`) compile naturally to Register Indirect or Memory Indirect addressing.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${MANO}, Ch. 8 (Numerical Example of Addressing Modes)`,
      priority: 'High',
      conceptTag: 'immediate-direct-indirect-trace',
    });
  }

  {
    // Q25: Indexed vs Base-Register Addressing usage
    qs.push({
      subChapter: 'Addressing Modes',
      questionText: 'Which addressing mode is specifically designed for accessing consecutive elements of an array (where the instruction holds the array’s starting base address and a register holds the loop counter `i`), and which mode supports dynamic program relocation?',
      correctText: 'Indexed Addressing for array traversal; Base-Register Addressing for dynamic program relocation',
      distractors: [
        { text: 'Immediate Addressing for array traversal; Direct Addressing for dynamic relocation', whyWrong: 'Immediate constants cannot vary at runtime, and Direct (absolute) addresses break when a program is relocated.' },
        { text: 'Indirect Addressing for array traversal; Implied Addressing for dynamic relocation', whyWrong: 'Implied (inherent) mode has no explicit address field (e.g., `CMA`, `CLC`), so it cannot relocate memory references.' },
        { text: 'Auto-decrement Addressing for dynamic relocation; Direct Addressing for array traversal', whyWrong: 'Auto-decrement is used for stack pushes/backward scans, while Direct addressing cannot step through an array with a variable index.' },
      ],
      explanation: 'In Indexed Addressing, `EA = Base_Address_in_Instruction + Index_Register` — incrementing the index register walks through `arr[0], arr[1], ...`. In Base-Register Addressing, `EA = Base_Register + Offset_in_Instruction` — changing only the Base Register relocates the entire program/segment seamlessly.',
      conceptSummary: 'Indexed = fixed base in instruction + varying index register (arrays); Base-Register = varying base register + fixed offset (relocation/struct fields).',
      example: 'Accessing `student.marks` uses Base-Register (`R_base` = pointer to struct, offset = field offset).',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${STALLINGS}, Ch. 13 (Displacement Addressing — Relative, Base-Register, Indexing)`,
      priority: 'High',
      conceptTag: 'indexed-vs-base-register-addressing',
    });
  }

  {
    // Q26: Auto-increment and Auto-decrement for Stack Push/Pop
    qs.push({
      subChapter: 'Addressing Modes',
      questionText: 'On a processor whose stack grows toward LOWER memory addresses (with SP pointing to the current top element) and stores 4-byte integers, which pair of addressing modes correctly implements `PUSH R1` and `POP R1`?',
      correctText: '`PUSH`: Auto-decrement `-(SP)` (decrement SP by 4 before writing); `POP`: Auto-increment `(SP)+` (read first, then increment SP by 4)',
      distractors: [
        { text: '`PUSH`: Auto-increment `(SP)+`; `POP`: Auto-decrement `-(SP)`', whyWrong: 'Incrementing on PUSH would move SP toward higher addresses (opposite of a downward-growing stack) and overwrite the current top element.' },
        { text: '`PUSH`: Post-decrement `(SP)-`; `POP`: Pre-increment `+(SP)`', whyWrong: 'Post-decrement on PUSH would overwrite the existing top element at SP before moving SP down.' },
        { text: '`PUSH`: Immediate mode; `POP`: PC-Relative mode', whyWrong: 'Stack operations require pointer manipulation through SP, not immediate or PC-relative addressing.' },
      ],
      explanation: 'With a full-descending stack (SP points to the last pushed item): `PUSH` must first allocate space by decrementing SP by operand size (`SP ← SP − 4`), then write `M[SP] ← R1` (pre-decrement). `POP` reads `R1 ← M[SP]`, then frees space via `SP ← SP + 4` (post-increment).',
      conceptSummary: 'Full-descending stack: `PUSH` uses pre-decrement `-(SP)` and `POP` uses post-increment `(SP)+` (step = operand byte size).',
      example: 'If SP = 4000 and we PUSH two 4-byte integers, SP becomes 3996 then 3992; two POPs restore SP to 4000.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MANO}, Ch. 8 (Autoincrement & Autodecrement Modes)`,
      priority: 'High',
      conceptTag: 'stack-auto-increment-decrement',
    });
  }

  {
    // Q27: Indexed addressing with scaling numerical
    // Base array address = 1000, element size = 4 bytes (32-bit int), index R2 = 7
    // EA = 1000 + 7 * 4 = 1028
    const eaArr = 1000 + 7 * 4;
    assert.equal(eaArr, 1028);
    qs.push({
      subChapter: 'Addressing Modes',
      questionText: 'In Scaled Indexed Addressing `MOV R1, 1000(R2*4)`, register `R2` holds the array index `7` for an array of 4-byte integers starting at byte address `1000`. What is the effective byte address accessed?',
      correctText: `${eaArr}`,
      distractors: [
        { text: '1007', whyWrong: '1007 forgets to multiply index 7 by the 4-byte element scale factor.' },
        { text: '1032', whyWrong: '1032 corresponds to index 8 (1-based indexing); index 7 is at 1000 + 7×4 = 1028.' },
        { text: '4007', whyWrong: 'Scaling multiplies the index register `R2` by 4, NOT the base address 1000.' },
      ],
      explanation: `Scaled Indexed EA = Base + (Index × Scale) = 1000 + (7 × 4) = 1000 + 28 = ${eaArr}. Hardware scaling avoids a separate shift instruction before every array access.`,
      conceptSummary: 'Scaled Indexed EA = Base + Index × ScaleFactor (ScaleFactor ∈ {1, 2, 4, 8} matching element byte width).',
      example: 'x86 SIB addressing `[ebx + esi*4 + 1000]` computes array element addresses in a single instruction.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: `${STALLINGS}, Ch. 13 (x86 Addressing Modes)`,
      priority: 'Medium',
      conceptTag: 'scaled-indexed-effective-address',
    });
  }

  {
    // Q28: Zero-operand / Implied Addressing Mode recognition
    qs.push({
      subChapter: 'Addressing Modes',
      questionText: 'Which addressing mode is used by instructions such as `CMA` (Complement Accumulator), `CLC` (Clear Carry), and `RET` (Return from Subroutine) where the operand location is fixed by the opcode itself?',
      correctText: 'Implied (Inherent) Addressing Mode',
      distractors: [
        { text: 'Immediate Addressing Mode', whyWrong: 'Immediate mode carries an explicit constant value inside the instruction word (e.g., `MVI A, 05H`).' },
        { text: 'Register Direct Addressing Mode', whyWrong: 'Register Direct mode includes an explicit register-ID field in the instruction to choose among multiple registers (e.g., `ADD R1, R2`).' },
        { text: 'Relative Addressing Mode', whyWrong: 'Relative mode includes an explicit signed offset added to PC.' },
      ],
      explanation: 'In Implied (or Inherent) addressing, the opcode uniquely implies which register or flag is operated upon (e.g., Accumulator for `CMA`, Carry flag for `CLC`, SP/PC for `RET`), requiring zero operand bits in the instruction.',
      conceptSummary: 'Implied mode specifies the operand implicitly inside the opcode itself — yielding compact 1-byte instructions.',
      example: '8085 instructions `RAL`, `RAR`, `STC`, `DAA`, and `HLT` all use Implied addressing.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${MANO}, Ch. 8 (Implied Mode)`,
      priority: 'Medium',
      conceptTag: 'implied-inherent-addressing-mode',
    });
  }

  // ==================== 6. COMMON MICROPROCESSOR INSTRUCTIONS (5 Qs) ====================
  {
    // Q29: 8086 Segmented Physical Address Calculation
    // CS = 2400H, IP = 1A25H => Physical = (2400H << 4) + 1A25H = 24000H + 1A25H = 25A25H
    const phys = (0x2400 << 4) + 0x1a25;
    const physHex = phys.toString(16).toUpperCase() + 'H';
    assert.equal(physHex, '25A25H');
    qs.push({
      subChapter: 'Common Microprocessor Instructions',
      questionText: 'In the Intel 8086 microprocessor, if the Code Segment register `CS = 2400H` and Instruction Pointer `IP = 1A25H`, what is the 20-bit physical memory address of the next instruction?',
      correctText: `${physHex}`,
      distractors: [
        { text: '3E25H', whyWrong: '3E25H simply adds CS + IP directly without shifting CS left by 4 bits (multiplying by 16 / 10H).' },
        { text: '241A25H', whyWrong: '241A25H concatenates CS and IP into a 24-bit number; 8086 has a 20-bit address bus (`CS × 10H + IP`).' },
        { text: '3E250H', whyWrong: '3E250H shifts the sum `(CS + IP)` by 4 bits instead of shifting only the Segment register `CS`.' },
      ],
      explanation: `The 8086 generates a 20-bit physical address (1 MB space) from two 16-bit registers via: Physical Address = (Segment × 16) + Offset = (2400H × 10H) + 1A25H = 24000H + 1A25H = ${physHex}.`,
      conceptSummary: '8086 20-bit Physical Address = (Segment Register << 4) + 16-bit Offset (e.g., CS:IP, DS:SI, SS:SP).',
      example: 'Maximum addressable memory of 8086 = 2^20 bytes = 1 MB (`00000H` to `FFFFFH`), divided into 64 KB overlapping segments.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: 'Douglas V. Hall – Microprocessors and Interfacing (8086 Memory Segmentation)',
      priority: 'High',
      conceptTag: '8086-segment-offset-physical-address',
    });
  }

  {
    // Q30: 8085 Vector Interrupts & Priority Order
    qs.push({
      subChapter: 'Common Microprocessor Instructions',
      questionText: 'In the Intel 8085 microprocessor, which hardware interrupt has the HIGHEST priority, is Non-Maskable, and branches to vector address `0024H`?',
      correctText: '`TRAP` (also called `RST 4.5`)',
      distractors: [
        { text: '`RST 7.5`', whyWrong: '`RST 7.5` is the highest-priority MASKABLE interrupt (edge-triggered, vector `003CH`), ranking second below `TRAP`.' },
        { text: '`INTR`', whyWrong: '`INTR` has the LOWEST priority, is maskable, and is non-vectored (external hardware must supply the RST/CALL opcode).' },
        { text: '`RST 5.5`', whyWrong: '`RST 5.5` is maskable, level-triggered, and jumps to vector `002CH`, below `TRAP`, `RST 7.5`, and `RST 6.5`.' },
      ],
      explanation: '8085 interrupt priority from highest to lowest is: `TRAP (0024H)` > `RST 7.5 (003CH)` > `RST 6.5 (0034H)` > `RST 5.5 (002CH)` > `INTR (non-vectored)`. `TRAP` is the ONLY non-maskable interrupt and is both edge- and level-triggered (vector = 4.5 × 8 = 36 = `0024H`).',
      conceptSummary: '8085 Vectored Interrupt addresses = `N × 8` in hex: TRAP (4.5→0024H), RST 5.5 (002CH), RST 6.5 (0034H), RST 7.5 (003CH).',
      example: 'Software `RST 6` jumps to 6 × 8 = 48 = `0030H`.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${GAONKAR}, Ch. 12 (8085 Interrupts)`,
      priority: 'High',
      conceptTag: '8085-interrupt-priority-vectors',
    });
  }

  {
    // Q31: 8085 Accumulator arithmetic & flags trace
    // MVI A, 85H; ADI 85H => 0x85 + 0x85 = 0x10A -> A = 0AH, CY = 1, AC = 0 (5+5=10 < 16), S = 0, Z = 0, P = 1 (00001010 has 2 ones -> even parity -> P=1!)
    const sum85 = 0x85 + 0x85;
    const acc = sum85 & 0xff; // 0x0A
    const cy = sum85 > 0xff ? 1 : 0; // 1
    const ac = ((0x85 & 0xf) + (0x85 & 0xf)) > 0xf ? 1 : 0; // 5+5=10 -> 0
    const bits = acc.toString(2).split('').filter((c) => c === '1').length;
    const p = bits % 2 === 0 ? 1 : 0; // 2 ones -> even -> P = 1
    assert.equal(acc, 0x0a);
    assert.equal(cy, 1);
    assert.equal(ac, 0);
    assert.equal(p, 1);
    qs.push({
      subChapter: 'Common Microprocessor Instructions',
      questionText: 'After executing the 8085 instructions `MVI A, 85H` followed by `ADI 85H`, what are the contents of Accumulator `A` and the flags `CY` (Carry), `AC` (Auxiliary Carry), `S` (Sign), `Z` (Zero), and `P` (Parity)?',
      correctText: '`A = 0AH`, `CY = 1`, `AC = 0`, `S = 0`, `Z = 0`, `P = 1`',
      distractors: [
        { text: '`A = 0AH`, `CY = 1`, `AC = 1`, `S = 0`, `Z = 0`, `P = 1`', whyWrong: 'Lower nibble sum is `5H + 5H = AH` (10 < 16), so there is NO carry from bit 3 to bit 4 (`AC = 0`).' },
        { text: '`A = 0AH`, `CY = 1`, `AC = 0`, `S = 0`, `Z = 0`, `P = 0`', whyWrong: '`0AH = 0000 1010` contains 2 ones (even parity), and in 8085 `P = 1` indicates EVEN parity.' },
        { text: '`A = 10AH`, `CY = 0`, `AC = 0`, `S = 1`, `Z = 0`, `P = 0`', whyWrong: 'The 8085 Accumulator is 8 bits wide; the 9th carry bit goes into `CY = 1`, leaving `A = 0AH` (MSB = 0, so `S = 0`).' },
      ],
      explanation: '`85H + 85H`: Lower nibble `5 + 5 = A` (no carry → `AC = 0`). Upper nibble `8 + 8 = 10H` (sum `0`, carry out → `CY = 1`). Thus `A = 0AH = 00001010_2`: MSB is 0 (`S = 0`), non-zero (`Z = 0`), and two 1-bits = even parity (`P = 1`).',
      conceptSummary: '8085 has 5 flags (S, Z, AC, P, CY); `P = 1` means even number of 1-bits in the 8-bit result, and `AC = 1` means carry from bit D3 to D4.',
      example: 'Note that `INR`/`DCR` affect S, Z, AC, P but do NOT affect the Carry flag `CY` — a frequent exam trap!',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: `${GAONKAR}, Ch. 6 (8085 Arithmetic Instructions & Flags)`,
      priority: 'High',
      conceptTag: '8085-flags-trace-adi',
    });
  }

  {
    // Q32: 8085 XRA A idiom & instruction length/flags
    qs.push({
      subChapter: 'Common Microprocessor Instructions',
      questionText: 'Why is `XRA A` (1-byte, 4 T-states) frequently preferred over `MVI A, 00H` (2-byte, 7 T-states) to clear the 8085 Accumulator, and what side effect does `XRA A` have that `MVI A, 00H` does not?',
      correctText: '`XRA A` is shorter and faster AND also clears the Carry (`CY = 0`) and sets Zero (`Z = 1`) and Parity (`P = 1`) flags, whereas `MVI A, 00H` leaves all flags unchanged',
      distractors: [
        { text: '`MVI A, 00H` sets the Carry flag to 1 whereas `XRA A` leaves all flags untouched', whyWrong: 'Data transfer instructions like `MVI` NEVER modify any flags, whereas logical instructions like `XRA` always update flags and reset `CY = 0`.' },
        { text: '`XRA A` sets `A = FFH` instead of `00H`', whyWrong: 'Any value XORed with itself (`A ⊕ A`) always equals `00H`.' },
        { text: '`MVI A, 00H` requires 3 bytes of memory whereas `XRA A` requires 2 bytes', whyWrong: '`XRA A` is a 1-byte instruction (opcode `AFH`) and `MVI A, 00H` is a 2-byte instruction (opcode + 8-bit immediate).' },
      ],
      explanation: 'Because `A ⊕ A = 00H`, `XRA A` zeroes the accumulator in just 1 byte and 4 T-states (vs 2 bytes, 7 T-states for `MVI A, 00H`). Crucially, `XRA` updates flags (`Z=1, P=1, S=0, CY=0, AC=0`), whereas data-transfer instructions (`MVI`, `MOV`) never modify flags.',
      conceptSummary: 'In 8085/x86 (`XOR EAX, EAX`), self-XOR is the fastest zeroing idiom; data-transfer instructions never modify status flags.',
      example: 'If you need to zero `A` while preserving an existing Carry flag for a subsequent `ADC`, you MUST use `MVI A, 00H`, not `XRA A`.',
      difficulty: 'Moderate',
      category: 'Conceptual',
      sourceReference: `${GAONKAR}, Ch. 6 & 7 (8085 Logical vs Data Transfer Instructions)`,
      priority: 'Medium',
      conceptTag: '8085-xra-a-vs-mvi-flags',
    });
  }

  {
    // Q33: 8085 Addressing capability & ALE pin function
    qs.push({
      subChapter: 'Common Microprocessor Instructions',
      questionText: 'In the Intel 8085 microprocessor, pins `AD0–AD7` are time-multiplexed as the lower 8 address lines and the 8-bit data bus. Which control signal is pulsed HIGH during the first clock cycle (T1) of every machine cycle to latch the low-order address into an external 8-bit latch (74LS373)?',
      correctText: '`ALE` (Address Latch Enable)',
      distractors: [
        { text: '`HOLD`', whyWrong: '`HOLD` is an input signal sent by a DMA controller requesting control of the system buses.' },
        { text: '`IO/M\'`', whyWrong: '`IO/M\'` distinguishes whether a machine cycle accesses an I/O port (HIGH) or main memory (LOW); it does not demultiplex `AD0–AD7`.' },
        { text: '`READY`', whyWrong: '`READY` is used by slow memory/peripherals to insert Wait states (`Tw`) into a machine cycle.' },
      ],
      explanation: 'During T1 of every machine cycle, the 8085 outputs `A0–A7` on `AD0–AD7` and pulses `ALE = HIGH`. The falling edge of `ALE` latches `A0–A7` into an external 74LS373 latch so that during T2–T3, `AD0–AD7` can carry 8-bit bidirectional data `D0–D7`.',
      conceptSummary: '`ALE` demultiplexes the 8085 `AD0–AD7` bus during T1; combined with `A8–A15` it forms the 16-bit address bus (64 KB space).',
      example: 'With 16 address lines (A0–A15), 8085 directly addresses 2^16 = 65,536 bytes (64 KB) of memory and 2^8 = 256 I/O ports.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${GAONKAR}, Ch. 4 (8085 Architecture & Bus Demultiplexing)`,
      priority: 'High',
      conceptTag: '8085-ale-bus-demultiplexing',
    });
  }

  // ==================== 7. MULTI-CORE ARCHITECTURE (2 Qs) ====================
  {
    // Q34: Amdahl's Law Speedup on Multi-core CPU
    // 80% parallelizable (f = 0.8), 20% serial (1-f = 0.2), N = 8 cores
    // Speedup = 1 / (0.2 + 0.8/8) = 1 / 0.3 = 3.33; max as N->inf = 1/0.2 = 5.0
    const s8 = Number((1 / (0.2 + 0.8 / 8)).toFixed(2)); // 3.33
    const sInf = 1 / 0.2; // 5
    assert.equal(s8, 3.33);
    assert.equal(sInf, 5);
    qs.push({
      subChapter: 'Multi-core Architecture',
      questionText: 'A program has 80% parallelizable execution time and 20% strictly sequential execution time. According to Amdahl’s Law, what speedup is achieved on an 8-core processor, and what is the theoretical upper bound as the number of cores approaches infinity?',
      correctText: '`3.33×` on 8 cores; upper bound `5.0×`',
      distractors: [
        { text: '`6.40×` on 8 cores; upper bound `8.0×`', whyWrong: '6.40 = 0.8 × 8 ignores the sequential bottleneck completely.' },
        { text: '`4.00×` on 8 cores; upper bound `∞`', whyWrong: 'Even with infinite cores, the 20% serial portion takes 0.20 of original time, capping speedup at 1 / 0.20 = 5.0×.' },
        { text: '`2.50×` on 8 cores; upper bound `4.0×`', whyWrong: 'Substituting into `S = 1 / ((1 − f) + f/N)` with `f = 0.8, N = 8` gives `1 / (0.2 + 0.1) = 1 / 0.3 = 3.33×`.' },
      ],
      explanation: `By Amdahl’s Law: Speedup S(N) = 1 / ((1 − f) + f / N) = 1 / (0.20 + 0.80 / 8) = 1 / (0.20 + 0.10) = 1 / 0.30 = ${s8}×. As N → ∞, f/N → 0, so S_max = 1 / (1 − f) = 1 / 0.20 = ${sInf}.0×.`,
      conceptSummary: 'Amdahl’s Law: `S(N) = 1 / ((1 − f) + f/N)` and `S_max = 1 / (1 − f)` — the serial fraction strictly caps multi-core scaling.',
      example: 'To exceed 10× speedup on any number of cores, the sequential portion must be reduced below 10%.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${STALLINGS}, Ch. 18 (Multicore Computers — Amdahl’s Law)`,
      priority: 'High',
      conceptTag: 'amdahls-law-multicore-speedup',
    });
  }

  {
    // Q35: Cache Coherence (MESI) & False Sharing
    qs.push({
      subChapter: 'Multi-core Architecture',
      questionText: 'In a multi-core processor using the MESI snooping cache-coherence protocol, two threads running on Core 0 and Core 1 repeatedly update two DIFFERENT variables `x` and `y` that happen to sit inside the SAME 64-byte cache line. What performance degradation occurs?',
      correctText: 'False Sharing — repeated cache-line invalidations ping-pong the line between Modified and Invalid states across cores',
      distractors: [
        { text: 'Thrashing of the virtual memory swap file on the SSD', whyWrong: 'False sharing occurs entirely inside L1/L2 CPU caches on a single cache line, not in disk swap space.' },
        { text: 'Deadlock in the snooping bus because MESI allows both cores to stay in Exclusive state simultaneously', whyWrong: 'MESI guarantees only one core holds a line in Modified or Exclusive state at a time; it never deadlocks here, it simply wastes coherence traffic.' },
        { text: 'No performance impact, because `x` and `y` are logically independent variables', whyWrong: 'Cache coherence tracks ownership at cache-line granularity (typically 64 bytes), not individual variable granularity.' },
      ],
      explanation: 'Even though Core 0 only modifies `x` and Core 1 only modifies `y`, MESI enforces coherence per 64-byte cache line. Each write by Core 0 invalidates Core 1’s copy (transitioning it to Invalid `I`) and vice versa, causing continuous coherence misses known as False Sharing.',
      conceptSummary: 'False Sharing occurs when independent variables written by different cores share one cache line; padding/aligning variables to 64-byte boundaries eliminates it.',
      example: 'In C/C++11, `alignas(64) int counter;` places per-thread counters on separate cache lines.',
      difficulty: 'Difficult',
      category: 'Conceptual',
      sourceReference: `${PATTERSON}, Ch. 5 & ${STALLINGS}, Ch. 18 (MESI Coherence & False Sharing)`,
      priority: 'High',
      conceptTag: 'mesi-false-sharing-multicore',
    });
  }

  // ==================== 8. MULTIPROCESSOR AND MULTICOMPUTER (2 Qs) ====================
  {
    // Q36: Flynn's Taxonomy Classification
    qs.push({
      subChapter: 'Multiprocessor and Multicomputer',
      questionText: 'In Flynn’s taxonomy of parallel computer architectures, how are (i) a modern GPU executing the same shader kernel simultaneously across thousands of pixel elements and (ii) a multi-core SMP server running independent OS threads classified respectively?',
      correctText: '(i) `SIMD` (Single Instruction, Multiple Data) and (ii) `MIMD` (Multiple Instruction, Multiple Data)',
      distractors: [
        { text: '(i) `MISD` and (ii) `SISD`', whyWrong: 'SISD is a classic single-core uniprocessor, and MISD is rarely built outside specialized fault-tolerant redundant voting systems.' },
        { text: '(i) `MIMD` and (ii) `SIMD`', whyWrong: 'This reverses the two: lockstep vector/GPU lanes are SIMD (or SIMT), whereas autonomous multi-core CPUs executing independent instruction streams are MIMD.' },
        { text: '(i) `SISD` and (ii) `MISD`', whyWrong: 'Neither GPUs nor multi-core servers execute a single data stream.' },
      ],
      explanation: 'Flynn’s taxonomy classifies architectures by Instruction streams × Data streams: SISD (classic uniprocessor), SIMD (vector processors, AVX/NEON, GPU warps applying one instruction to many data elements), MISD (fault-tolerant redundant pipelines), and MIMD (multi-core SMPs and distributed clusters executing independent instruction streams on independent data).',
      conceptSummary: 'Flynn’s 4 classes: SISD (uniprocessor), SIMD (vector/GPU data-parallel), MISD (rare fault-tolerant), MIMD (multiprocessors & multicomputers).',
      example: 'x86 AVX-512 adds eight 64-bit doubles in one instruction — a textbook SIMD operation inside an MIMD multi-core CPU.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${STALLINGS}, Ch. 17 (Parallel Processing — Flynn’s Taxonomy)`,
      priority: 'High',
      conceptTag: 'flynns-taxonomy-simd-mimd',
    });
  }

  {
    // Q37: Tightly Coupled Multiprocessor (UMA/NUMA) vs Loosely Coupled Multicomputer + Hypercube
    // 64-node hypercube: n = log2(64) = 6 -> diameter = 6, degree = 6, total links = (64 * 6) / 2 = 192
    const nodes = 64;
    const dim = Math.log2(nodes); // 6
    const links = (nodes * dim) / 2; // 192
    assert.equal(dim, 6);
    assert.equal(links, 192);
    qs.push({
      subChapter: 'Multiprocessor and Multicomputer',
      questionText: `A distributed-memory multicomputer connects ${nodes} processor nodes in a Binary Hypercube topology (communicating via message passing rather than shared RAM). What are the network diameter (maximum hops between any two nodes) and the total number of bidirectional links?`,
      correctText: `Diameter = ${dim}; Total links = ${links}`,
      distractors: [
        { text: 'Diameter = 6; Total links = 384', whyWrong: '384 = 64 × 6 double-counts every undirected link; dividing by 2 yields 192 links.' },
        { text: 'Diameter = 8; Total links = 128', whyWrong: 'Diameter 8 is closer to an 8×8 2D torus, not a 6-dimensional hypercube (`log2(64) = 6`).' },
        { text: 'Diameter = 63; Total links = 64', whyWrong: 'A 64-node ring has 64 links (and diameter 32); a hypercube has `N/2 × log2(N) = 192` links.' },
      ],
      explanation: `A hypercube of N = 2^n = ${nodes} nodes has dimension n = log2(64) = ${dim}. Every node connects to n = 6 neighbors (whose binary IDs differ in 1 bit), so worst-case routing flips at most ${dim} bits (Diameter = ${dim}). Total undirected links = (N × n) / 2 = (64 × 6) / 2 = ${links}.`,
      conceptSummary: 'Multiprocessors share global address space (UMA/NUMA); Multicomputers use private local memory + message passing. An N=2^n hypercube has degree = n, diameter = n, links = (n·2^n)/2.',
      example: 'In a 3D hypercube (8 nodes, n=3): degree = 3, diameter = 3, links = (8 × 3)/2 = 12 edges of a cube.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: `${MANO}, Ch. 13 (Multiprocessors — Hypercube Interconnection)`,
      priority: 'Medium',
      conceptTag: 'multicomputer-hypercube-topology',
    });
  }

  assert.equal(qs.length, 37, `Expected 37 Ch02 extra questions, got ${qs.length}`);
  return qs;
}
