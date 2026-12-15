// Chapter 06: Operating System — Part 2 (92 Questions)
// Subchapters: Deadlocks (18), Memory Management & Virtual Memory (34),
//              File & Secondary Storage Management (22),
//              UNIX/Linux Shell Programming & Windows Programming (18)
// Includes exact programmatic JS simulators for Banker's Algorithm, Page Replacement
// (FIFO, Belady's Anomaly, LRU, Optimal), Contiguous Fit (First/Best/Worst),
// Paging/TLB/Demand-Paging EAT, Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK),
// and UNIX Inode maximum file size!

const SILB = 'Silberschatz, Galvin, Gagne – Operating System Concepts';
const TANEN = 'Andrew S. Tanenbaum – Modern Operating Systems';
const STALL = 'William Stallings – Operating Systems: Internals and Design Principles';
const DAS = 'Sumitabha Das – UNIX: Concepts and Applications';
const BACH = 'Maurice J. Bach – The Design of the UNIX Operating System';
const WIN = 'Mark Russinovich & David Solomon – Windows Internals';

// =========================================================================
// PROGRAMMATIC OS SIMULATORS (100% mathematically verified)
// =========================================================================

// 1. Banker's Algorithm Safety Checker
function checkBankersSafety(alloc, max, avail) {
  const n = alloc.length;
  const m = avail.length;
  const need = alloc.map((row, i) => row.map((v, j) => max[i][j] - v));
  const work = [...avail];
  const finish = Array(n).fill(false);
  const seq = [];

  let progressed = true;
  while (progressed) {
    progressed = false;
    for (let i = 0; i < n; i++) {
      if (!finish[i] && need[i].every((val, j) => val <= work[j])) {
        for (let j = 0; j < m; j++) work[j] += alloc[i][j];
        finish[i] = true;
        seq.push(`P${i}`);
        progressed = true;
      }
    }
  }
  return { safe: seq.length === n, seq, need, finalWork: work };
}

// Silberschatz classic 5-process, 3-resource (A=10, B=5, C=7) Banker's snapshot
const bankAlloc1 = [
  [0, 1, 0], // P0
  [2, 0, 0], // P1
  [3, 0, 2], // P2
  [2, 1, 1], // P3
  [0, 0, 2], // P4
];
const bankMax1 = [
  [7, 5, 3], // P0
  [3, 2, 2], // P1
  [9, 0, 2], // P2
  [2, 2, 2], // P3
  [4, 3, 3], // P4
];
const bankAvail1 = [3, 3, 2];
const bankRes1 = checkBankersSafety(bankAlloc1, bankMax1, bankAvail1);
// Verify P1 requests (1,0,2):
const bankAlloc1Req = bankAlloc1.map((r, i) => (i === 1 ? [r[0] + 1, r[1], r[2] + 2] : [...r]));
const bankAvail1Req = [bankAvail1[0] - 1, bankAvail1[1], bankAvail1[2] - 2]; // [2,3,0]
const bankRes1Req = checkBankersSafety(bankAlloc1Req, bankMax1, bankAvail1Req);
// Verify unsafe scenario:
const bankResUnsafe = checkBankersSafety(
  [[2, 1], [1, 2], [2, 1]],
  [[4, 3], [3, 3], [5, 2]],
  [1, 0]
);

// 2. Page Replacement Simulators (FIFO, LRU, Optimal)
function simFIFO(refs, frames) {
  const mem = [];
  let faults = 0;
  for (const p of refs) {
    if (!mem.includes(p)) {
      faults++;
      if (mem.length === frames) mem.shift();
      mem.push(p);
    }
  }
  return faults;
}

function simLRU(refs, frames) {
  const mem = [];
  const lastUsed = new Map();
  let faults = 0;
  for (let i = 0; i < refs.length; i++) {
    const p = refs[i];
    if (!mem.includes(p)) {
      faults++;
      if (mem.length === frames) {
        let victimIdx = 0;
        for (let k = 1; k < mem.length; k++) {
          if (lastUsed.get(mem[k]) < lastUsed.get(mem[victimIdx])) victimIdx = k;
        }
        mem.splice(victimIdx, 1);
      }
      mem.push(p);
    }
    lastUsed.set(p, i);
  }
  return faults;
}

function simOptimal(refs, frames) {
  const mem = [];
  let faults = 0;
  for (let i = 0; i < refs.length; i++) {
    const p = refs[i];
    if (!mem.includes(p)) {
      faults++;
      if (mem.length === frames) {
        let victimIdx = 0, farthest = -1;
        for (let k = 0; k < mem.length; k++) {
          const nextUse = refs.indexOf(mem[k], i + 1);
          const dist = nextUse === -1 ? Infinity : nextUse;
          if (dist > farthest) {
            farthest = dist;
            victimIdx = k;
          }
        }
        mem.splice(victimIdx, 1);
      }
      mem.push(p);
    }
  }
  return faults;
}

const classicRef = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];
const fifoClassic3 = simFIFO(classicRef, 3); // 15
const optClassic3 = simOptimal(classicRef, 3); // 9
const lruClassic3 = simLRU(classicRef, 3); // 12

const beladyRef = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
const belady3 = simFIFO(beladyRef, 3); // 9
const belady4 = simFIFO(beladyRef, 4); // 10

const smallRef = [1, 2, 3, 2, 1, 5, 2, 1, 6, 2, 5, 6, 3, 1, 3];
const lruSmall3 = simLRU(smallRef, 3);
const optSmall3 = simOptimal(smallRef, 3);

// 3. Contiguous Fit Simulator (First Fit, Best Fit, Worst Fit)
function simMemFit(holes, reqs, mode) {
  const h = [...holes];
  const assigned = [];
  for (const r of reqs) {
    let idx = -1;
    if (mode === 'first') {
      idx = h.findIndex((x) => x >= r);
    } else if (mode === 'best') {
      let bestVal = Infinity;
      h.forEach((x, i) => {
        if (x >= r && x < bestVal) {
          bestVal = x;
          idx = i;
        }
      });
    } else if (mode === 'worst') {
      let worstVal = -1;
      h.forEach((x, i) => {
        if (x >= r && x > worstVal) {
          worstVal = x;
          idx = i;
        }
      });
    }
    if (idx === -1) {
      assigned.push('UNALLOCATED');
    } else {
      assigned.push(`${holes[idx]}KB`);
      h[idx] -= r;
    }
  }
  return { assigned, rem: h };
}

const holes1 = [100, 500, 200, 300, 600];
const reqs1 = [212, 417, 112, 426];
const ff1 = simMemFit(holes1, reqs1, 'first');
const bf1 = simMemFit(holes1, reqs1, 'best');
const wf1 = simMemFit(holes1, reqs1, 'worst');

// 4. TLB EAT & Demand Paging EAT
// TLB: hit ratio 80% (0.8), TLB lookup 20 ns, Memory access 100 ns
// EAT = 0.8 * (20 + 100) + 0.2 * (20 + 200) = 96 + 44 = 140 ns
const tlbEat1 = 0.8 * (20 + 100) + 0.2 * (20 + 200); // 140 ns

// Demand Paging EAT: mem = 200 ns, page fault service = 8 ms = 8,000,000 ns, p = 0.001 (1 in 1000)
// EAT = (1 - 0.001)*200 + 0.001*8,000,000 = 199.8 + 8000 = 8199.8 ns (~8.2 us)
const dpEat1 = (1 - 0.001) * 200 + 0.001 * 8000000; // 8199.8 ns

// 5. Disk Scheduling Simulators (tracks 0..199, Silberschatz classic queue)
// Queue: 98, 183, 37, 122, 14, 124, 65, 67 | Head starts at 53
const diskQ = [98, 183, 37, 122, 14, 124, 65, 67];
const headStart = 53;
const maxCyl = 199;

function simDiskFCFS(q, head) {
  let cur = head, move = 0;
  for (const t of q) {
    move += Math.abs(t - cur);
    cur = t;
  }
  return move;
}

function simDiskSSTF(q, head) {
  const rem = [...q];
  let cur = head, move = 0;
  while (rem.length > 0) {
    let bestI = 0;
    for (let i = 1; i < rem.length; i++) {
      if (Math.abs(rem[i] - cur) < Math.abs(rem[bestI] - cur)) bestI = i;
    }
    const next = rem.splice(bestI, 1)[0];
    move += Math.abs(next - cur);
    cur = next;
  }
  return move;
}

function simDiskSCAN(q, head, dir = 'down', maxC = 199) {
  const left = q.filter((x) => x < head).sort((a, b) => b - a);
  const right = q.filter((x) => x >= head).sort((a, b) => a - b);
  let cur = head, move = 0;
  if (dir === 'down') {
    for (const t of left) { move += Math.abs(t - cur); cur = t; }
    move += Math.abs(0 - cur); cur = 0;
    for (const t of right) { move += Math.abs(t - cur); cur = t; }
  } else {
    for (const t of right) { move += Math.abs(t - cur); cur = t; }
    move += Math.abs(maxC - cur); cur = maxC;
    for (const t of left) { move += Math.abs(t - cur); cur = t; }
  }
  return move;
}

function simDiskCSCAN(q, head, maxC = 199) {
  // Moving up toward maxC, jump maxC->0 (counted in Silberschatz total seek!), then service left ascending
  const left = q.filter((x) => x < head).sort((a, b) => a - b);
  const right = q.filter((x) => x >= head).sort((a, b) => a - b);
  let cur = head, move = 0;
  for (const t of right) { move += Math.abs(t - cur); cur = t; }
  move += Math.abs(maxC - cur); cur = maxC;
  move += maxC; cur = 0; // return sweep to 0
  for (const t of left) { move += Math.abs(t - cur); cur = t; }
  return move;
}

function simDiskLOOK(q, head, dir = 'up') {
  const left = q.filter((x) => x < head).sort((a, b) => b - a);
  const right = q.filter((x) => x >= head).sort((a, b) => a - b);
  let cur = head, move = 0;
  if (dir === 'up') {
    for (const t of right) { move += Math.abs(t - cur); cur = t; }
    for (const t of left) { move += Math.abs(t - cur); cur = t; }
  } else {
    for (const t of left) { move += Math.abs(t - cur); cur = t; }
    for (const t of right) { move += Math.abs(t - cur); cur = t; }
  }
  return move;
}

function simDiskCLOOK(q, head) {
  // Moving up: head -> max(right) -> jump to min(left) -> max(left)
  const left = q.filter((x) => x < head).sort((a, b) => a - b);
  const right = q.filter((x) => x >= head).sort((a, b) => a - b);
  let cur = head, move = 0;
  for (const t of right) { move += Math.abs(t - cur); cur = t; }
  if (left.length > 0) {
    move += Math.abs(left[0] - cur); cur = left[0];
    for (let i = 1; i < left.length; i++) {
      move += Math.abs(left[i] - cur); cur = left[i];
    }
  }
  return move;
}

const diskFCFS = simDiskFCFS(diskQ, headStart); // 640
const diskSSTF = simDiskSSTF(diskQ, headStart); // 236
const diskSCANDown = simDiskSCAN(diskQ, headStart, 'down', maxCyl); // 236 (53->0=53, 0->183=183 -> 236)
const diskSCANUp = simDiskSCAN(diskQ, headStart, 'up', maxCyl); // 331 (53->199=146, 199->14=185 -> 331)
const diskCSCAN = simDiskCSCAN(diskQ, headStart, maxCyl); // 382 (146 + 199 + 37 = 382)
const diskLOOKUp = simDiskLOOK(diskQ, headStart, 'up'); // 299 (183-53=130, 183-14=169 -> 299)
const diskCLOOK = simDiskCLOOK(diskQ, headStart); // 322 (183-53=130, 183-14=169, 37-14=23 -> 322)

// UNIX Inode max file size calculation:
// Block size = 4 KB (4096 B), disk block pointer = 4 B => pointers per block = 1024 = 2^10
// 12 direct + 1 single indirect + 1 double indirect
// Blocks = 12 + 1024 + 1024^2 = 12 + 1024 + 1,048,576 = 1,049,612 blocks
// Wait: let's make a clean textbook numerical with Block = 1 KB (1024 B), Pointer = 4 B -> 256 ptrs/block
// 10 direct + 1 single indirect + 1 double indirect:
// Blocks = 10 + 256 + 256^2 = 10 + 256 + 65536 = 65802 blocks => 65802 KB (~64.26 MB)
const ptrsPerBlk = 1024 / 4; // 256
const inodeBlocks = 10 + ptrsPerBlk + ptrsPerBlk * ptrsPerBlk; // 65802

export const ch06Part2 = [
  // =========================================================================
  // 6. DEADLOCKS (18 Questions)
  // =========================================================================
  {
    subChapter: 'Deadlocks',
    questionText: 'What are the **four necessary Coffman conditions** that must ALL hold simultaneously for a Deadlock to occur in an Operating System?',
    correctText: 'Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait',
    correctNote: 'If even ONE of these four conditions is guaranteed false, a Deadlock is mathematically impossible (the basis of Deadlock Prevention).',
    distractors: [
      { text: 'Mutual Exclusion, Progress, Bounded Waiting, and Aging', whyWrong: 'Mutual Exclusion, Progress, and Bounded Waiting are Critical Section requirements, and Aging prevents Starvation.' },
      { text: 'Spooling, Swapping, Paging, and Thrashing', whyWrong: 'These are I/O and memory management mechanisms, not deadlock conditions.' },
      { text: 'Preemption, Virtualization, Pipelining, and Caching', whyWrong: 'Allowing Preemption actually *prevents* deadlock rather than causing it!' },
    ],
    explanation: 'Edward Coffman (1971) proved that a deadlock can arise ONLY if all four conditions hold concurrently: (1) Mutual Exclusion (non-shareable resource), (2) Hold and Wait (holding >=1 resource while waiting for another), (3) No Preemption (resources released only voluntarily), and (4) Circular Wait (closed cycle of waiting processes).',
    conceptSummary: '4 Coffman Conditions (ALL 4 required): Mutual Exclusion + Hold & Wait + No Preemption + Circular Wait.',
    example: 'Read-only files are shareable (no Mutual Exclusion), so read-only files can NEVER cause a deadlock.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'deadlock-coffman-conditions',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'In a **Resource Allocation Graph (RAG)**, when is a **cycle** a **Necessary AND Sufficient** condition for Deadlock vs **Necessary ONLY (Not Sufficient)**?',
    correctText: 'Single instance of every resource type: Cycle is **Necessary AND Sufficient**; Multiple instances of a resource type: Cycle is **Necessary ONLY (Not Sufficient)**',
    correctNote: 'With multiple instances, a process outside the cycle might release an instance of a cycled resource, breaking the cycle without deadlock!',
    distractors: [
      { text: 'A cycle in a RAG ALWAYS guarantees Deadlock regardless of how many instances each resource type has', whyWrong: 'False! In a multi-instance RAG, a cycle can exist even when the system is NOT deadlocked.' },
      { text: 'A cycle in a RAG NEVER indicates Deadlock even with single-instance resources', whyWrong: 'With single-instance resources, any cycle immediately proves Deadlock.' },
      { text: 'Deadlock can occur in a RAG even when there is NO cycle at all', whyWrong: 'A cycle is ALWAYS a necessary condition (Circular Wait)—no cycle means definitely NO deadlock!' },
    ],
    explanation: 'In a RAG: No cycle => guaranteed NO deadlock. Cycle + Single instance per resource type => guaranteed Deadlock (Necessary & Sufficient). Cycle + Multiple instances per resource type => Deadlock *may* or *may not* exist (Necessary, NOT Sufficient).',
    conceptSummary: 'RAG Cycle Rules: No cycle -> Safe; Cycle + 1 instance/type -> Deadlock; Cycle + multi-instance -> Maybe deadlock.',
    example: 'If R2 has 2 instances held by P1 (in cycle) and P4 (not in cycle), P4 finishes and frees R2, resolving the cycle cleanly.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'rag-cycle-single-vs-multi',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'Which Deadlock Prevention technique breaks the **Circular Wait** condition cleanly in practical systems?',
    correctText: 'Imposing a strict **total numerical ordering** on all resource types (`F(R1) < F(R2) < ...`) and requiring every process to request resources strictly in increasing order of enumeration',
    correctNote: 'If every thread acquires Lock #1 before Lock #2, a circular wait (`T1 holds L1 waits L2` and `T2 holds L2 waits L1`) is mathematically impossible!',
    distractors: [
      { text: 'Making printers and mutex locks simultaneously shareable by multiple writers', whyWrong: 'Non-shareable hardware/locks inherently require Mutual Exclusion, so Mutual Exclusion usually cannot be broken.' },
      { text: 'Running the Ostrich Algorithm (ignoring deadlocks)', whyWrong: 'Ignoring deadlocks does not prevent circular wait.' },
      { text: 'Allowing every process to acquire locks in any random order', whyWrong: 'Arbitrary lock acquisition order is the primary cause of circular wait deadlocks!' },
    ],
    explanation: 'Proof by contradiction: if a circular wait $P_0 \\to R_1 \\to P_1 \\to \\dots \\to R_0 \\to P_0$ existed under strict increasing order, then $F(R_0) < F(R_1) < \\dots < F(R_0)$, implying $F(R_0) < F(R_0)$ — impossible! Lock ordering is the #1 practical deadlock-prevention rule in OS kernels and databases.',
    conceptSummary: 'Breaking Circular Wait = Strict global ordering of resource types (always lock lower-ID resource before higher-ID resource).',
    example: 'In Linux kernel & databases, acquiring `mutex_A` before `mutex_B` in every function prevents AB-BA deadlocks.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'prevent-circular-wait-ordering',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'A system has **4 processes** sharing identical instances of a single resource type `R`. Their maximum needs are **P1=3, P2=4, P3=2, P4=5**. What is the **MINIMUM number of instances of `R`** required to **guarantee** that the system is ALWAYS deadlock-free?',
    correctText: '11 instances',
    correctNote: 'Worst-case hold without completing: each process holds `Max - 1` -> $(3-1) + (4-1) + (2-1) + (5-1) = 2 + 3 + 1 + 4 = 10$. Adding just 1 more instance ($10 + 1 = 11$) guarantees at least one process completes and frees all its resources!',
    distractors: [
      { text: '14 instances', whyWrong: '14 is the sum of all maximum needs ($3+4+2+5$), which is sufficient but NOT the minimum required.' },
      { text: '10 instances', whyWrong: 'With 10 instances, all 4 processes can hold `(2, 3, 1, 4)` simultaneously, leaving 0 free and causing immediate Deadlock!' },
      { text: '12 instances', whyWrong: '11 already breaks the Pigeonhole deadlock limit; 12 is one more than the minimum.' },
    ],
    explanation: 'To prevent deadlock in the worst case, compute the maximum resources that can be held while every process is still 1 short of completion: $\\sum_{i=1}^{n} (M_i - 1) = (3-1)+(4-1)+(2-1)+(5-1) = 10$. Adding 1 extra instance ensures by the Pigeonhole Principle that at least one process reaches its maximum, finishes, and releases its resources for the rest: $R_{\\min} = 10 + 1 = 11$.',
    conceptSummary: 'Minimum instances for guaranteed deadlock freedom: $R_{\\min} = \\sum (M_i - 1) + 1 = \\left(\\sum M_i\\right) - n + 1$.',
    example: 'If all $n$ processes need $k$ instances each: $R_{\\min} = n(k - 1) + 1$.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'deadlock-min-resources-formula',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'A system has **12 magnetic tape drives** (`R = 12`), and every process requires a maximum of **4 tape drives** (`k = 4`) to complete. What is the **MAXIMUM number of processes `n`** that can safely compete simultaneously while guaranteeing **zero possibility of deadlock**?',
    correctText: '3 processes',
    correctNote: 'Check $n(k-1) + 1 \\le R \\implies 3n + 1 \\le 12 \\implies 3n \\le 11 \\implies n = \\lfloor 11/3 \\rfloor = 3$ processes! (With $n=4$, each holding 3 uses all 12 -> deadlock!)',
    distractors: [
      { text: '4 processes', whyWrong: 'With 4 processes, each can hold 3 drives ($4 \\times 3 = 12$), leaving 0 free while every process needs 1 more -> Deadlock!' },
      { text: '2 processes', whyWrong: '3 processes only hold at most $3 \\times 3 = 9$ drives before someone gets a 4th, so 3 is completely deadlock-free (and larger than 2).' },
      { text: '5 processes', whyWrong: 'Even 4 processes can deadlock on 12 drives.' },
    ],
    explanation: 'Using the deadlock-freedom inequality $n(k - 1) + 1 \\le R$: substitute $k = 4, R = 12 \\implies 3n + 1 \\le 12 \\implies 3n \\le 11 \\implies n_{\\max} = \\lfloor 11/3 \\rfloor = 3$.',
    conceptSummary: 'Maximum deadlock-free processes: $n_{\\max} = \\left\\lfloor \\frac{R - 1}{k - 1} \\right\\rfloor$.',
    example: 'For $R=12, k=4$: $\\lfloor (12-1)/(4-1) \\rfloor = \\lfloor 11/3 \\rfloor = 3$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'deadlock-max-processes-formula',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'In **Deadlock Avoidance (Banker’s Algorithm)**, what is the exact logical relationship between a **Safe State**, an **Unsafe State**, and a **Deadlock**?',
    correctText: 'Every **Safe State** is guaranteed deadlock-free; an **Unsafe State** does NOT necessarily mean Deadlock has occurred, only that Deadlock *might* occur depending on future requests',
    correctNote: 'Set inclusion: $\\text{Deadlocked States} \\subset \\text{Unsafe States}$, and $\\text{Safe States} \\cap \\text{Deadlocked States} = \\emptyset$.',
    distractors: [
      { text: 'Every Unsafe State is already in Deadlock immediately', whyWrong: 'False! In an unsafe state, processes *might* still release resources voluntarily or not request their full maximum, finishing without deadlocking.' },
      { text: 'A Safe State can still suffer Deadlock if CPU scheduling is Round Robin', whyWrong: 'A Safe State guarantees a valid completion sequence regardless of CPU scheduling.' },
      { text: 'Banker’s Algorithm allows entering Unsafe States and kills processes later', whyWrong: 'Banker’s Algorithm is Deadlock *Avoidance*: it denies/delays any request that would transition the system from Safe to Unsafe.' },
    ],
    explanation: 'A state is **Safe** iff there exists at least one safe sequence $\\langle P_1, P_2, \\dots, P_n \\rangle$ allowing all processes to finish even if all request their full declared `Max`. An **Unsafe** state lacks that guarantee—it is a superset of deadlocked states, not equivalent to deadlock.',
    conceptSummary: 'Safe State => Guaranteed NO deadlock. Unsafe State => Deadlock POSSIBLE (not guaranteed). Avoidance keeps system strictly in Safe states.',
    example: 'With 12 drives and 3 left free, if P0(need 5), P1(need 2), P2(need 7): safe sequence is P1 -> P0 -> P2.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'safe-vs-unsafe-state',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'In **Banker’s Algorithm**, consider 5 processes (P0–P4) and 3 resources (A, B, C) with `Available = [3, 3, 2]`, `Allocation = [[0,1,0], [2,0,0], [3,0,2], [2,1,1], [0,0,2]]`, and `Max = [[7,5,3], [3,2,2], [9,0,2], [2,2,2], [4,3,3]]`. Which of the following is a valid **Safe Sequence** (verified programmatically)?',
    correctText: `Safe: <${bankRes1.seq.join(', ')}>`,
    correctNote: `Need = [[7,4,3],[1,2,2],[6,0,0],[0,1,1],[4,3,1]]. Starting Work=[3,3,2]: P1(<=3,3,2) -> Work[5,3,2] -> P3(<=5,3,2) -> Work[7,4,3] -> P4 -> Work[7,4,5] -> P0 -> Work[7,5,5] -> P2 -> Work[10,5,7].`,
    distractors: [
      { text: 'Unsafe — no safe sequence exists', whyWrong: 'Both P1 (Need `[1,2,2]`) and P3 (Need `[0,1,1]`) fit within `Available = [3,3,2]`, leading cleanly to completion of all 5 processes.' },
      { text: 'Safe: <P0, P1, P2, P3, P4>', whyWrong: 'P0 cannot run first because P0’s `Need = [7, 4, 3]` exceeds `Available = [3, 3, 2]`!' },
      { text: 'Safe: <P2, P1, P3, P4, P0>', whyWrong: 'P2 cannot run first because P2’s `Need = [6, 0, 0]` exceeds `Available A = 3`!' },
    ],
    explanation: `Compute \`Need = Max - Allocation\`:
- P0: \`[7,4,3]\`, P1: \`[1,2,2]\`, P2: \`[6,0,0]\`, P3: \`[0,1,1]\`, P4: \`[4,3,1]\`.
Starting \`Work = [3,3,2]\`:
1. **P1** (\`[1,2,2] <= [3,3,2]\`) finishes -> \`Work = [3,3,2]+[2,0,0] = [5,3,2]\`
2. **P3** (\`[0,1,1] <= [5,3,2]\`) finishes -> \`Work = [5,3,2]+[2,1,1] = [7,4,3]\`
3. **P4** (\`[4,3,1] <= [7,4,3]\`) finishes -> \`Work = [7,4,3]+[0,0,2] = [7,4,5]\`
4. **P0** (\`[7,4,3] <= [7,4,5]\`) finishes -> \`Work = [7,4,5]+[0,1,0] = [7,5,5]\`
5. **P2** (\`[6,0,0] <= [7,5,5]\`) finishes -> \`Work = [10,5,7]\`.
Verified safe sequence: \`<${bankRes1.seq.join(', ')}>\`.`,
    conceptSummary: 'Banker’s Safety Check: `Need = Max − Allocation`; repeatedly find unfinished $P_i$ with `Need[i] <= Work`, then `Work += Allocation[i]`.',
    example: 'Note that multiple valid safe sequences can exist (e.g., `<P1, P3, P4, P0, P2>` and `<P1, P3, P4, P2, P0>`).',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'bankers-algorithm-safe-sequence',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'Continuing the classic Banker’s snapshot above (`Available = [3,3,2]`, `P1 Alloc=[2,0,0]`, `P1 Need=[1,2,2]`), suppose **P1 immediately requests `[1, 0, 2]`**. Should Banker’s Resource-Request Algorithm **grant** or **deny** this request?',
    correctText: `**Grant immediately** — ` + (bankRes1Req.safe ? `Available becomes [2,3,0] and the new state remains SAFE (e.g., <${bankRes1Req.seq.join(', ')}>)` : 'Unsafe'),
    correctNote: `Check: Request [1,0,2] <= Need_1 [1,2,2] (OK) AND <= Available [3,3,2] (OK). Tentatively: Avail=[2,3,0], P1 Alloc=[3,0,2], P1 Need=[0,2,0]. Safety check succeeds with <${bankRes1Req.seq.join(', ')}>!`,
    distractors: [
      { text: 'Deny because `[1, 0, 2]` exceeds `Available = [3, 3, 2]`', whyWrong: '`1 <= 3`, `0 <= 3`, `2 <= 2` — the request is completely within Available.' },
      { text: 'Deny because granting leaves the system in an UNSAFE state', whyWrong: 'With `Work = [2,3,0]`, P1 (`Need=[0,2,0]`) runs first -> `[5,3,2]`, then P3 -> `[7,4,3]`, then P4, P0, P2—completely SAFE!' },
      { text: 'Abort P1 for exceeding its declared maximum claim', whyWrong: '`Request [1,0,2] <= Need_1 [1,2,2]`, so P1 stayed within its maximum claim.' },
    ],
    explanation: `Banker’s Resource-Request steps for \`Req_1 = [1,0,2]\`:
1. \`Req_1 <= Need_1\`: \`[1,0,2] <= [1,2,2]\` (True)
2. \`Req_1 <= Available\`: \`[1,0,2] <= [3,3,2]\` (True)
3. Pretend allocate: \`Avail = [2,3,0]\`, \`Alloc_1 = [3,0,2]\`, \`Need_1 = [0,2,0]\`
4. Run Safety Algorithm -> finds valid safe sequence \`<${bankRes1Req.seq.join(', ')}>\`!
Hence the request is safely **granted immediately**.`,
    conceptSummary: 'Resource-Request check: (1) `Req <= Need`, (2) `Req <= Avail`, (3) Pretend-allocate & verify Safety Algorithm passes.',
    example: 'After granting P1 `[1,0,2]`, a subsequent request from P4 for `[3,3,0]` would be delayed because `3 > Avail A (2)`.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'bankers-resource-request-numerical',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'Check whether the following 3-process, 2-resource system is in a **Safe** or **Unsafe** state:\n`Allocation = [P0:(2,1), P1:(1,2), P2:(2,1)]`, `Max = [P0:(4,3), P1:(3,3), P2:(5,2)]`, `Available = (1, 0)`.',
    correctText: bankResUnsafe.safe ? 'Safe' : 'Unsafe — NO process has `Need <= Available (1, 0)`, so zero processes can finish safely',
    correctNote: 'Needs are P0=(2,2), P1=(2,1), P2=(3,1). Since `Available = (1, 0)` cannot satisfy ANY process’s Need, the Safety Algorithm immediately terminates with 0 finished processes -> **Unsafe**!',
    distractors: [
      { text: 'Safe with sequence <P1, P0, P2>', whyWrong: 'P1 needs `(2, 1)`, which exceeds `Available = (1, 0)` in BOTH resources!' },
      { text: 'Safe with sequence <P0, P1, P2>', whyWrong: 'P0 needs `(2, 2)`, which exceeds `Available = (1, 0)`.' },
      { text: 'Safe with sequence <P2, P1, P0>', whyWrong: 'P2 needs `(3, 1)`, which exceeds `Available = (1, 0)`.' },
    ],
    explanation: 'Compute `Need = Max - Allocation`: P0 = `(2,2)`, P1 = `(2,1)`, P2 = `(3,1)`. Compare each against `Available = (1,0)`: none of `(2,2)`, `(2,1)`, or `(3,1)` is `<= (1,0)`. Because no process can be guaranteed to complete, the system is in an **Unsafe** state.',
    conceptSummary: 'If at any step of Banker’s Safety Algorithm no unfinished process satisfies `Need[i] <= Work`, the state is **Unsafe**.',
    example: 'If `Available` were `(2, 1)` instead of `(1, 0)`, P1 could finish (`Work -> (3,3)`), then P0 (`(5,4)`), then P2 — turning it Safe!',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'bankers-unsafe-detection',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'What is the time complexity of **Banker’s Safety Algorithm** for $n$ processes and $m$ resource types?',
    correctText: '$O(m \\cdot n^2)$',
    correctNote: 'Up to $n$ passes over $n$ processes, where each `Need[i] <= Work` comparison checks $m$ resource types -> $O(m \\cdot n^2)$.',
    distractors: [
      { text: '$O(m \\cdot n)$', whyWrong: 'Checking in one pass only works if processes happen to be sorted in safe-sequence order; worst-case reverse order takes $n(n+1)/2$ comparisons = $O(m \\cdot n^2)$.' },
      { text: '$O(2^n)$', whyWrong: 'Banker’s Safety Algorithm is greedy and polynomial—NOT exponential—because finishing any eligible process monotonically increases `Work`!' },
      { text: '$O(m^2 \\cdot n)$', whyWrong: 'The quadratic factor is on the number of processes $n$, not resource types $m$.' },
    ],
    explanation: 'Because releasing resources monotonically increases `Work`, Banker’s Safety Algorithm never needs to backtrack. In the worst case (processes finish in reverse index order), pass 1 checks $n$ processes, pass 2 checks $n-1$, ..., totaling $O(n^2)$ vector comparisons of length $m$, giving $O(m \\cdot n^2)$.',
    conceptSummary: 'Banker’s Safety Algorithm complexity = $O(m \\cdot n^2)$ ($n$ processes, $m$ resource types).',
    example: 'The multi-instance Deadlock Detection algorithm also runs in $O(m \\cdot n^2)$ time.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'bankers-time-complexity',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'What is the **Ostrich Algorithm** for handling Deadlocks, and which real-world operating systems use it?',
    correctText: 'Ignoring the deadlock problem altogether ("sticking one’s head in the sand") because deadlocks occur rarely and prevention/avoidance overhead is too high — used by **UNIX, Linux, and Windows**',
    correctNote: 'General-purpose OSes trade rare manual process kills/reboots against the severe performance and usability cost of Banker’s Algorithm.',
    distractors: [
      { text: 'Running Banker’s Algorithm before every single memory allocation on Windows and Linux', whyWrong: 'General-purpose OSes do NOT know each process’s future maximum resource needs in advance, so they do not run Banker’s Algorithm.' },
      { text: 'Preventing deadlock by allowing only 1 process to run at a time', whyWrong: 'Running 1 process disables multiprogramming completely.' },
      { text: 'Automatically doubling RAM whenever a cycle is detected', whyWrong: 'Adding RAM cannot break circular lock waits.' },
    ],
    explanation: 'Most general-purpose OSes (UNIX, Linux, Windows, macOS) adopt the Ostrich approach: the OS itself ignores application-level deadlocks and leaves deadlock prevention (like lock ordering) to application and database developers.',
    conceptSummary: '4 Deadlock Handling Strategies: (1) Ostrich/Ignore (Linux/Windows), (2) Prevention, (3) Avoidance (Banker’s), (4) Detection & Recovery (DBMS).',
    example: 'Relational DBMSes like PostgreSQL/MySQL use Wait-For Graph **Detection & Recovery** (aborting one victim transaction), while OS kernels mostly ignore user deadlocks.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: TANEN,
    priority: 'High',
    conceptTag: 'ostrich-algorithm',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'What is a **Wait-For Graph** used in Deadlock Detection, and when is it applicable?',
    correctText: 'A collapsed Resource Allocation Graph containing ONLY process nodes (edge $P_i \\to P_j$ means $P_i$ is waiting for a resource held by $P_j$), applicable when every resource type has a **single instance**',
    correctNote: 'Detecting a cycle in a Wait-For Graph takes $O(n^2)$ time (via DFS).',
    distractors: [
      { text: 'A graph showing CPU burst lengths for SJF scheduling', whyWrong: 'Wait-For Graphs detect deadlocks, not CPU bursts.' },
      { text: 'A graph that works cleanly for multi-instance resource deadlock detection without extra matrices', whyWrong: 'Multi-instance deadlock detection cannot use a plain Wait-For Graph and instead uses a Banker-style $O(m \\cdot n^2)$ matrix algorithm.' },
      { text: 'A binary tree of disk directories', whyWrong: 'Unrelated to disk directory trees.' },
    ],
    explanation: 'When all resources are single-instance (like database row locks or mutexes), collapsing $P_i \\to R_k \\to P_j$ in a RAG yields a Wait-For Graph with edge $P_i \\to P_j$. A deadlock exists if and only if the Wait-For Graph contains a directed cycle (checked in $O(n^2)$).',
    conceptSummary: 'Wait-For Graph = Single-instance RAG collapsed to Process nodes only; Cycle $\\iff$ Deadlock ($O(n^2)$ detection).',
    example: 'MySQL InnoDB uses a Wait-For Graph cycle detector to catch transaction lock deadlocks and roll back the cheapest victim.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'wait-for-graph-detection',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'Why is **Banker’s Algorithm** rarely used inside general-purpose Operating Systems despite being theoretically elegant?',
    correctText: 'Because it requires processes to declare their **maximum future resource needs in advance**, assumes a **fixed number of processes and resources**, and incurs $O(m \\cdot n^2)$ overhead on requests',
    correctNote: 'In interactive OSes, users dynamically spawn processes and open unpredictable numbers of files/locks, violating Banker’s assumptions.',
    distractors: [
      { text: 'Because Banker’s Algorithm fails to prevent deadlocks even when its assumptions hold', whyWrong: 'When its assumptions hold, Banker’s Algorithm mathematically guarantees zero deadlocks.' },
      { text: 'Because Banker’s Algorithm only works on 1-core CPUs', whyWrong: 'It is independent of CPU core count.' },
      { text: 'Because Banker’s Algorithm causes Belady’s Anomaly', whyWrong: 'Belady’s Anomaly occurs in FIFO Page Replacement, unrelated to Banker’s Algorithm.' },
    ],
    explanation: 'Banker’s Algorithm assumes: (1) every process knows its exact maximum resource demand before execution, (2) resource supply is fixed (no device failures or hot-plugging), and (3) processes are independent without synchronization constraints—assumptions that rarely hold in dynamic general-purpose OSes.',
    conceptSummary: 'Banker’s Limitations: Requires upfront `Max` claim, fixed resource count, and runtime check overhead.',
    example: 'A web browser cannot declare at launch the exact maximum number of file handles or sockets a user will open all day.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: TANEN,
    priority: 'Medium',
    conceptTag: 'bankers-practical-limitations',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'In **Deadlock Prevention**, what are the two main drawbacks of breaking the **Hold and Wait** condition by requiring every process to request and acquire ALL its resources atomically before starting execution?',
    correctText: '**Low resource utilization** (resources needed only at the end sit idle throughout execution) and possible **Starvation** of processes requiring several popular resources simultaneously',
    correctNote: 'For example, holding a printer for 2 hours while computing data that only prints in the final 10 seconds wastes the printer.',
    distractors: [
      { text: 'It causes Thrashing in virtual memory and Belady’s Anomaly', whyWrong: 'Thrashing and Belady’s Anomaly belong to virtual memory paging, not Hold-and-Wait prevention.' },
      { text: 'It eliminates Mutual Exclusion on printers so two documents print interleaved on one page', whyWrong: 'Resources are still mutually exclusive; the issue is poor utilization and starvation.' },
      { text: 'It makes CPU scheduling impossible', whyWrong: 'CPU scheduling still runs normally.' },
    ],
    explanation: 'Preventing Hold and Wait (either acquire-all-at-once or release-all-before-requesting-more) guarantees no deadlock, but severely underutilizes scarce resources and can starve heavy processes that need multiple busy resources simultaneously.',
    conceptSummary: 'Breaking Hold & Wait (all-or-nothing request) -> Drawbacks: Low Resource Utilization + Starvation.',
    example: 'A backup job needing Tape Drive + Disk + Printer all at once may starve if one of them is always busy.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'breaking-hold-and-wait-drawbacks',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'When recovering from a detected Deadlock via **Resource Preemption (Rollback)**, which three critical issues must the OS carefully address?',
    correctText: '**Selecting a victim** (minimizing cost), **Rollback** (returning the victim to a safe checkpoint state), and **Preventing Starvation** (ensuring the same process is not repeatedly chosen as victim)',
    correctNote: 'Starvation in rollback recovery is prevented by including the number of previous rollbacks in the victim cost factor.',
    distractors: [
      { text: 'Defragmentation, Spooling, and Bootstrapping', whyWrong: 'None of these are Deadlock Recovery preemption issues.' },
      { text: 'Increasing time quantum, Enabling TLB, and Compaction', whyWrong: 'These belong to CPU scheduling and memory management.' },
      { text: 'Deleting the OS kernel and reinstalling device drivers', whyWrong: 'Deadlock recovery targets only the deadlocked processes, not the OS installation.' },
    ],
    explanation: 'Silberschatz identifies two recovery paths: Process Termination (abort all deadlocked processes, or abort one at a time until cycle breaks) and Resource Preemption—which requires (1) Victim Selection, (2) Rollback to a safe state, and (3) Starvation Prevention (capping rollbacks per process).',
    conceptSummary: 'Deadlock Recovery via Preemption issues: Victim Selection + Rollback + Starvation Prevention.',
    example: 'Database recovery prefers rolling back the youngest transaction that has written the fewest log records.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'deadlock-recovery-preemption',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'Why is breaking the **No Preemption** condition easy for CPU registers and main memory frames, yet **impractical** for printers or tape drives?',
    correctText: 'CPU registers and RAM pages can be effortlessly saved and restored later without corrupting state, whereas preempting a printer mid-page ruins the partially printed output!',
    correctNote: 'Preemption works smoothly only on resources whose state can be cleanly checkpointed and resumed.',
    distractors: [
      { text: 'Because printers run faster than CPU registers', whyWrong: 'Printers are orders of magnitude slower than CPU registers.' },
      { text: 'Because CPU registers are read-only and cannot be saved', whyWrong: 'CPU registers are saved into PCBs thousands of times per second during context switches.' },
      { text: 'Because OS kernels have no access to RAM frames', whyWrong: 'The kernel manages all RAM frames directly.' },
    ],
    explanation: 'Preempting a resource requires saving its exact state and restoring it cleanly later. CPU state (registers) and physical memory (swapped to disk) are easily preemptible, whereas non-reversible I/O devices like printers and mutex locks cannot be cleanly preempted mid-operation.',
    conceptSummary: 'Preemption prevention works for state-saveable resources (CPU, RAM), NOT for printers/locks/tape drives.',
    example: 'Swapping a page to disk preempts a RAM frame transparently; yanking a printer mid-document scrambles two users’ pages.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'deadlock-preemption-applicability',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'What is the conceptual difference between **Deadlock** and **Starvation**?',
    correctText: 'In **Deadlock**, processes are stuck in a permanent circular dependency where NO involved process can EVER make progress; in **Starvation**, a process waits indefinitely due to unfair scheduling/resource policy while other processes keep making progress (and theoretically it *could* run if arrivals stop)',
    correctNote: 'Deadlock is a permanent zero-progress state among a cycle of processes; Starvation is indefinite postponement caused by priority/policy bias.',
    distractors: [
      { text: 'Deadlock happens only in CPU scheduling, whereas Starvation happens only in Bank accounts', whyWrong: 'Both occur in OS resource/CPU management; Deadlock is circular resource blocking, Starvation is unfair indefinite waiting.' },
      { text: 'Starvation always involves at least two processes holding each other’s locks', whyWrong: 'Two processes holding each other’s locks is Deadlock, not Starvation.' },
      { text: 'Aging solves Deadlock while Banker’s Algorithm solves Priority Scheduling Starvation', whyWrong: 'This reverses them: **Aging** solves Starvation; **Banker’s Algorithm** avoids Deadlock!' },
    ],
    explanation: 'Every deadlocked process is permanently blocked because every member of the cycle waits for another member of the same cycle. A starved process is ready/eligible to run, yet constantly bypassed by higher-priority or shorter requests—solved by Aging.',
    conceptSummary: 'Deadlock = Permanent circular wait (zero progress); Starvation = Indefinite bypass by policy (solved by Aging).',
    example: 'In Deadlock, nobody finishes; in Priority Starvation, high-priority jobs keep finishing while one low-priority job waits forever.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'deadlock-vs-starvation',
  },
  {
    subChapter: 'Deadlocks',
    questionText: 'Suppose a system has 3 resource types with total instances `A=10, B=5, C=7` and current `Allocation` sums across all processes are `A=7, B=2, C=5`. What is the `Available` vector?',
    correctText: '`Available = [3, 3, 2]`',
    correctNote: '`Available[j] = Total[j] − sum(Allocation[i][j])` => `[10-7, 5-2, 7-5] = [3, 3, 2]`.',
    distractors: [
      { text: '`Available = [17, 7, 12]`', whyWrong: 'That adds Total + Allocation instead of subtracting Allocation from Total.' },
      { text: '`Available = [7, 2, 5]`', whyWrong: '`[7, 2, 5]` is the Allocated sum, not the remaining Available instances.' },
      { text: '`Available = [3, 2, 3]`', whyWrong: 'Check B and C carefully: `5 - 2 = 3` and `7 - 5 = 2`, giving `[3, 3, 2]`.' },
    ],
    explanation: 'In Banker’s Algorithm, the system invariant requires `Available[j] + sum_i(Allocation[i][j]) = Total[j]`. Therefore `Available = [10 - 7, 5 - 2, 7 - 5] = [3, 3, 2]`.',
    conceptSummary: 'Banker’s Inventory Identity: `Available = Total − sum(Allocation)` and `Need = Max − Allocation`.',
    example: 'At the end of a successful Safety Algorithm run, `Work` always equals `Total = [10, 5, 7]`!',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'bankers-available-vector',
  },

  // =========================================================================
  // 7. MEMORY MANAGEMENT & VIRTUAL MEMORY (34 Questions)
  // =========================================================================
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the difference between a **Logical (Virtual) Address** and a **Physical Address**, and which hardware unit translates one into the other at runtime?',
    correctText: 'A Logical Address is generated by the CPU, whereas a Physical Address is the actual address seen by the RAM hardware; the **MMU (Memory Management Unit)** performs runtime translation',
    correctNote: 'Under Execution-Time address binding, logical and physical addresses differ and are mapped dynamically by the MMU.',
    distractors: [
      { text: 'Physical Addresses are generated by the CPU while Logical Addresses are generated by the hard disk', whyWrong: 'The CPU always generates Logical/Virtual addresses; the MMU translates them into Physical RAM addresses.' },
      { text: 'The OS software compiler performs every address translation at runtime instruction-by-instruction', whyWrong: 'Translation happens in hardware via the **MMU** at CPU clock speed.' },
      { text: 'Logical and Physical addresses are ALWAYS identical in all virtual memory OSes', whyWrong: 'They are identical only under Compile-Time or Load-Time binding; under Execution-Time binding (all modern virtual memory OSes), they differ.' },
    ],
    explanation: 'A user program operates solely in its own Logical (Virtual) Address Space generated by the CPU. On every memory access, the hardware **MMU** (using relocation registers, segment tables, or page tables + TLB) maps that logical address to a real Physical Address in RAM.',
    conceptSummary: 'CPU generates Logical/Virtual Address -> **MMU** hardware translates -> Physical RAM Address.',
    example: 'With Relocation (Base) Register = `14000`, logical address `346` translates to physical address `14346`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'logical-vs-physical-mmu',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'How do **Internal Fragmentation** and **External Fragmentation** differ in memory management?',
    correctText: '**Internal Fragmentation** is wasted unused space *inside* an allocated fixed block/partition/page; **External Fragmentation** is sufficient *total* free memory scattered in small non-contiguous holes unable to satisfy a large contiguous request',
    correctNote: 'Fixed Partitioning & Paging cause Internal Fragmentation (zero External Fragmentation); Variable Partitioning & Segmentation cause External Fragmentation.',
    distractors: [
      { text: 'Internal Fragmentation occurs outside allocated blocks while External Fragmentation occurs inside pages', whyWrong: 'This completely swaps Internal and External fragmentation.' },
      { text: 'Paging suffers severely from External Fragmentation while Variable Partitioning has zero External Fragmentation', whyWrong: 'Paging completely ELIMINATES External Fragmentation (any free frame fits any page), leaving only small Internal Fragmentation on the last page!' },
      { text: 'Compaction eliminates Internal Fragmentation inside fixed-size pages', whyWrong: 'Compaction shuffles allocated blocks to coalesce scattered holes, solving **External** Fragmentation (not Internal Fragmentation).' },
    ],
    explanation: 'Internal Fragmentation occurs when memory is allocated in fixed chunks (e.g., allocating a 4 KB page for a 100-byte remnant wastes 3,996 bytes internally). External Fragmentation occurs in dynamic contiguous allocation when total free RAM is plenty (e.g., 500 KB) but split into non-adjacent holes (e.g., 200 KB + 300 KB) so a 400 KB contiguous process cannot fit.',
    conceptSummary: 'Internal Frag = wasted space INSIDE allocated block (Fixed Partition, Paging). External Frag = scattered holes OUTSIDE blocks (Variable Partition, Segmentation -> fixed by Compaction or Paging).',
    example: 'Average internal fragmentation in Paging = $\\frac{1}{2} \\times \\text{Page Size}$ per process (only in the last page).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'internal-vs-external-fragmentation',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'Given memory partitions of **`100 KB, 500 KB, 200 KB, 300 KB, 600 KB`** (in order) and incoming processes **`212 KB, 417 KB, 112 KB, 426 KB`** (in order), which contiguous allocation strategy successfully places **ALL 4 processes**?',
    correctText: `**Best Fit** only (allocates to ${bf1.assigned.join(', ')})`,
    correctNote: `Verified simulation: First Fit -> [${ff1.assigned.join(', ')}] (426 KB waits!); Best Fit -> [${bf1.assigned.join(', ')}] (ALL 4 fit!); Worst Fit -> [${wf1.assigned.join(', ')}] (426 KB waits!).`,
    distractors: [
      { text: 'First Fit only', whyWrong: `First Fit assigns 212→500 (leaves 288), 417→600 (leaves 183), 112→288 (leaves 176), leaving NO hole >= 426 KB!` },
      { text: 'Worst Fit only', whyWrong: `Worst Fit assigns 212→600 (leaves 388), 417→500 (leaves 83), 112→388 (leaves 276), leaving NO hole >= 426 KB!` },
      { text: 'All three strategies (First Fit, Best Fit, Worst Fit) place all 4 processes', whyWrong: 'Both First Fit and Worst Fit leave the 426 KB process unallocated in this classic Silberschatz benchmark!' },
    ],
    explanation: `Exact Silberschatz simulation on holes \`[100, 500, 200, 300, 600]\`:
- **First Fit**: 212→500(rem 288), 417→600(rem 183), 112→288(rem 176), **426→FAILS**!
- **Best Fit**: 212→300(rem 88), 417→500(rem 83), 112→200(rem 88), **426→600(rem 174)** — **ALL 4 SUCCEED!**
- **Worst Fit**: 212→600(rem 388), 417→500(rem 83), 112→388(rem 276), **426→FAILS**!`,
    conceptSummary: 'Classic Silberschatz benchmark: Best Fit succeeds on all 4 processes (`300, 500, 200, 600`), while First Fit & Worst Fit fail on 426 KB.',
    example: 'In general, First Fit is fastest, Best Fit minimizes leftover hole per allocation (can create tiny slivers), and Worst Fit leaves largest remaining fragments.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'first-best-worst-fit-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What condition is REQUIRED in order for **Memory Compaction** (relocating processes in RAM to merge scattered free holes) to be possible?',
    correctText: '**Dynamic (Execution-Time) Address Binding** using hardware relocation registers',
    correctNote: 'If addresses were bound statically at compile time or load time, moving a running process in RAM would invalidate all its pointers and jump targets!',
    distractors: [
      { text: 'Compile-Time absolute address binding', whyWrong: 'Compile-time binding hardcodes fixed physical addresses, making runtime relocation impossible.' },
      { text: 'Load-Time static relocation only', whyWrong: 'Load-time relocation fixes addresses once when loaded into RAM; it cannot move processes later during execution.' },
      { text: 'Fixed-size Paging hardware', whyWrong: 'Paging already eliminates external fragmentation and does not need compaction.' },
    ],
    explanation: 'Compaction shifts running processes in RAM to coalesce free memory into one contiguous block. This is ONLY safe if relocation is dynamic at **Execution Time** (so updating each moved process’s Base/Relocation register transparently adjusts all its addresses).',
    conceptSummary: 'Compaction solves External Fragmentation and strictly requires **Execution-Time (Dynamic) Relocation**.',
    example: 'If a process moves from physical address 50,000 to 20,000, updating its Base Register to 20,000 keeps all logical offsets valid.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'compaction-requires-dynamic-relocation',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'A system uses **32-bit Logical Addresses** (byte-addressable) with a **Page Size of 4 KB** ($4096$ bytes). How many bits are used for the **Page Offset ($d$)**, how many bits for the **Page Number ($p$)**, and how many **total pages** exist in the logical address space?',
    correctText: 'Offset = **12 bits**, Page Number = **20 bits**, Total Pages = **$2^{20}$ (1,048,576 / 1M pages)**',
    correctNote: '$4\\text{ KB} = 2^{12}$ bytes -> 12 offset bits; $32 - 12 = 20$ page-number bits -> $2^{20}$ entries in a single-level page table.',
    distractors: [
      { text: 'Offset = 10 bits, Page Number = 22 bits, Total Pages = $2^{22}$', whyWrong: '10 offset bits corresponds to a 1 KB ($2^{10}$) page size, not 4 KB ($2^{12}$).' },
      { text: 'Offset = 20 bits, Page Number = 12 bits, Total Pages = $2^{12}$', whyWrong: 'This swaps Page Number bits (20) and Page Offset bits (12).' },
      { text: 'Offset = 16 bits, Page Number = 16 bits, Total Pages = $2^{16}$', whyWrong: '16 offset bits corresponds to a 64 KB ($2^{16}$) page size, not 4 KB.' },
    ],
    explanation: 'Page size $= 4\\text{ KB} = 4 \\times 1024 = 2^{12}$ bytes $\\implies$ Offset $d = 12$ bits. Remaining bits for Page Number: $p = 32 - 12 = 20$ bits $\\implies$ Maximum number of pages per process $= 2^{20} = 1\\text{ M}$ pages.',
    conceptSummary: 'Paging Bit Formulas: $\\text{Offset } d = \\log_2(\\text{Page Size})$; $\\text{Page bits } p = \\text{LAS bits} - d$; $\\text{Pages} = 2^p$.',
    example: 'If each Page Table Entry (PTE) is 4 bytes, a flat single-level page table size is $2^{20} \\times 4\\text{ B} = 4\\text{ MB}$ per process!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'paging-address-bits-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'A byte-addressable computer has a **32-bit Logical Address**, **4 KB Page Size**, and **4-byte Page Table Entry (PTE)**. What is the size of a **single-level Page Table** per process, and why do modern OSes use **Multilevel Paging**?',
    correctText: '**4 MB** per process; Multilevel Paging avoids allocating a contiguous 4 MB table per process in RAM by paging the page table itself and omitting unmapped sub-tables',
    correctNote: 'Number of pages $= 2^{32} / 2^{12} = 2^{20}$; Page Table Size $= 2^{20} \\times 4\\text{ B} = 4\\text{ MB}$ per process! With 2-level paging (10+10+12 bits), each inner page table fits inside a single 4 KB frame!',
    distractors: [
      { text: '4 KB per process; Multilevel Paging makes single-level tables larger', whyWrong: '4 KB is the size of ONE inner 2nd-level page table (1024 entries × 4B), NOT the full flat single-level page table (4 MB).' },
      { text: '16 MB per process; Multilevel Paging eliminates the TLB', whyWrong: '$2^{20} \\times 4\\text{ B} = 4\\text{ MB}$ (not 16 MB), and Multilevel Paging actually relies MORE heavily on the TLB to avoid multiple memory walks!' },
      { text: '1 MB per process; Multilevel Paging removes internal fragmentation', whyWrong: '$2^{20}$ entries × 4 bytes = 4 MB (1 MB would need 1-byte PTEs).' },
    ],
    explanation: 'Total virtual pages $= 2^{32}/2^{12} = 2^{20}$. Multiplying by 4 bytes/PTE gives $2^{22}\\text{ B} = 4\\text{ MB}$ per process! For 100 processes, flat page tables waste 400 MB even if processes use tiny memory. Two-level paging (10-bit outer directory + 10-bit inner table + 12-bit offset) keeps each table at $2^{10} \\times 4\\text{ B} = 4\\text{ KB}$ (1 frame) and allocates inner tables only for active address regions.',
    conceptSummary: 'Single-level Page Table Size $= (\\text{Pages}) \\times (\\text{PTE size})$. Multilevel Paging splits page number bits so tables fit in single frames and allocate sparsely.',
    example: 'x86-32 uses 2-level paging (10+10+12); x86-64 uses 4-level paging (9+9+9+9+12 for 48-bit virtual addresses).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'page-table-size-multilevel',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'In a paged memory system with a **TLB (Translation Lookaside Buffer)**, TLB lookup time is **20 ns**, main memory access time is **100 ns**, and the **TLB hit ratio is 80%**. What is the **Effective Memory Access Time (EAT)**? (Assume sequential TLB-then-memory lookup and 1-level page table.)',
    correctText: `${tlbEat1} ns`,
    correctNote: `TLB Hit (80%): $20 + 100 = 120$ ns; TLB Miss (20%): $20 + 100\\text{ (page table)} + 100\\text{ (data)} = 220$ ns. $\\text{EAT} = 0.8(120) + 0.2(220) = 96 + 44 = ${tlbEat1}$ ns.`,
    distractors: [
      { text: '120 ns', whyWrong: '120 ns is the TLB Hit time only (assuming 100% hit ratio), ignoring the 20% TLB miss penalty.' },
      { text: '160 ns', whyWrong: 'Check $0.8 \\times 120 + 0.2 \\times 220 = 96 + 44 = 140$ ns, not 160 ns.' },
      { text: '220 ns', whyWrong: '220 ns is the TLB Miss time (0% hit ratio).' },
    ],
    explanation: `Formula: $\\text{EAT} = h(t_{\\text{TLB}} + t_{\\text{mem}}) + (1 - h)(t_{\\text{TLB}} + 2t_{\\text{mem}})$.
Substitute $h = 0.8$, $t_{\\text{TLB}} = 20$ ns, $t_{\\text{mem}} = 100$ ns:
- Hit path: $20 + 100 = 120$ ns
- Miss path: $20 + 100 + 100 = 220$ ns
- $\\text{EAT} = 0.8(120) + 0.2(220) = 96 + 44 = ${tlbEat1}$ ns.`,
    conceptSummary: 'TLB EAT Formula (1-level PT): $\\text{EAT} = h(t_{\\text{TLB}} + t_m) + (1-h)(t_{\\text{TLB}} + 2t_m) = t_{\\text{TLB}} + (2 - h)t_m$.',
    example: 'Shortcut check: $20 + (2 - 0.8)\\times 100 = 20 + 120 = 140$ ns!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'tlb-eat-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is an **Inverted Page Table**, and what is its key memory advantage on 64-bit systems?',
    correctText: 'A single system-wide page table containing **one entry per physical RAM frame** (storing `<PID, Page#>`), so table size is proportional to **physical RAM** rather than the huge $2^{64}$ virtual address space across all processes',
    correctNote: 'Because it is indexed by physical frame rather than virtual page, lookups use a hash table (+ TLB) and shared memory mapping becomes harder.',
    distractors: [
      { text: 'A page table stored upside-down starting from the highest virtual address', whyWrong: 'An Inverted Page Table changes indexing from per-process virtual pages to system-wide physical frames, not sorting direction.' },
      { text: 'A page table stored exclusively on the hard drive with zero RAM usage', whyWrong: 'The Inverted Page Table resides in RAM (with TLB caching).' },
      { text: 'A separate table per process with one entry per byte of virtual memory', whyWrong: 'Inverted Page Tables use ONE global table for the whole system, dramatically shrinking memory overhead.' },
    ],
    explanation: 'Traditional per-process page tables grow with the number of processes and virtual address space size. An Inverted Page Table keeps ONE global array with $F$ entries (where $F$ = total physical frames in RAM), slashing page-table memory usage at the trade-off of hash-lookup overhead and trickier shared-page mapping.',
    conceptSummary: 'Inverted Page Table = 1 global table, 1 entry per physical frame (`<PID, Page#>`). Size $\\propto$ Physical RAM (not Virtual Space).',
    example: 'Used by IBM PowerPC, UltraSPARC, and IA-64 architectures.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'inverted-page-table',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the hardware nature of a **TLB (Translation Lookaside Buffer)**, and why must it be **flushed** (or tagged with **ASIDs**) during a process context switch?',
    correctText: 'The TLB is a small, ultra-fast **Associative (Content-Addressable) Hardware Cache** storing recent `(Page# -> Frame#)` mappings; without flushing or Address-Space Identifiers (ASIDs), Process B could mistakenly translate its virtual page using Process A’s cached frame!',
    correctNote: 'ASIDs (Address-Space Identifiers / PCID on x86) tag each TLB entry with its owning process so the TLB does not need a full flush on every context switch.',
    distractors: [
      { text: 'The TLB is a slow linked list stored in user heap memory that never needs flushing', whyWrong: 'The TLB is ultra-fast parallel associative hardware inside the MMU.' },
      { text: 'The TLB caches hard disk sectors rather than virtual-to-physical page translations', whyWrong: 'Disk sectors live in the OS Buffer/Page Cache, whereas the TLB caches page-table translations.' },
      { text: 'Context switching between two threads of the SAME process always requires flushing the TLB', whyWrong: 'Threads of the same process share the exact same Page Table / address space, so switching between sibling threads does NOT flush the TLB!' },
    ],
    explanation: 'The TLB is a Content-Addressable Memory (CAM / Associative Cache) that searches all entries in parallel in 1 clock cycle. Because virtual address `0x1000` maps to different physical frames in different processes, switching processes either flushes the TLB or matches hardware ASID tags.',
    conceptSummary: 'TLB = Associative hardware cache (CAM) for Page Table entries; Context switch between processes needs TLB flush or ASIDs (threads of same process keep TLB warm!).',
    example: 'Parallel associative lookup across 64–512 TLB entries typically yields 95–99% hit rates.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'tlb-associative-asid',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'How does **Segmentation** differ from **Paging** from the programmer’s viewpoint and regarding fragmentation?',
    correctText: 'Segmentation reflects the **user’s logical view** of a program into variable-sized units (code, stack, data, arrays) and suffers **External Fragmentation**; Paging divides memory into fixed-size invisible physical blocks and suffers only **Internal Fragmentation**',
    correctNote: 'Each Segment Table entry stores `(Base, Limit)` and traps if `offset >= Limit`.',
    distractors: [
      { text: 'Segmentation uses fixed-size blocks and causes Internal Fragmentation, whereas Paging uses variable-sized blocks', whyWrong: 'This completely swaps Paging (fixed size, internal frag) and Segmentation (variable size, external frag).' },
      { text: 'Paging is explicitly visible to the programmer while Segmentation is completely invisible', whyWrong: 'Paging is transparent/invisible to programmers; Segmentation aligns with logical programmer modules.' },
      { text: 'Segmentation eliminates protection checks between code and stack', whyWrong: 'Segmentation actually makes logical per-segment protection (e.g., Read-Only Code, Read-Write Data) very natural.' },
    ],
    explanation: 'In Segmentation, a logical address is `<segment-number, offset>`. The MMU verifies `offset < SegmentTable[s].limit` (otherwise trapping with a Segmentation Fault!) and adds `base + offset`. Because segments vary in size, pure segmentation suffers External Fragmentation—which is why architectures like x86 combined **Segmented Paging** (paging each segment).',
    conceptSummary: 'Paging = Fixed size, invisible, Internal Frag; Segmentation = Variable logical units `(Base, Limit)`, visible, External Frag.',
    example: 'Given Segment 2 (`Base = 4300, Limit = 400`): logical `(2, 53)` -> physical `4353`; logical `(2, 500)` -> Trap (500 >= 400)!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'paging-vs-segmentation',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'Given a Segment Table: Seg 0 `(Base=219, Limit=600)`, Seg 1 `(Base=2300, Limit=14)`, Seg 2 `(Base=90, Limit=100)`, Seg 3 `(Base=1327, Limit=580)`, what are the physical addresses for logical addresses **(i) `<0, 430>`** and **(ii) `<1, 20>`**?',
    correctText: '(i) **649**; (ii) **Illegal Address Trap (Segmentation Fault)** because offset `20 >= Limit 14`',
    correctNote: 'For `<0, 430>`: `430 < 600` (valid) -> `219 + 430 = 649`. For `<1, 20>`: `20 >= 14` -> hardware trap!',
    distractors: [
      { text: '(i) 649; (ii) 2320', whyWrong: '2320 forgets to check `offset < Limit` (`20 >= 14` is strictly out of bounds for Segment 1!).' },
      { text: '(i) 1030; (ii) 2314', whyWrong: '1030 incorrectly adds `Limit + offset` instead of `Base + offset`.' },
      { text: '(i) Illegal Trap; (ii) 2320', whyWrong: 'Segment 0 has Limit 600, so offset 430 is valid; Segment 1 has Limit 14, so offset 20 traps.' },
    ],
    explanation: 'Segmentation translation rule: check `0 <= offset < Limit`. If false -> Trap (addressing error). If true -> `Physical Address = Base + offset`. Thus `<0, 430>` -> `430 < 600` -> `219 + 430 = 649`, while `<1, 20>` -> `20 >= 14` -> Trap!',
    conceptSummary: 'Segment Translation: Verify `offset < Limit` FIRST; if valid, `PA = Base + offset`; else Trap!',
    example: 'For `<3, 400>`: `400 < 580` -> `1327 + 400 = 1727`.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'segmentation-translation-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is **Demand Paging** in Virtual Memory, and what triggers a **Page Fault**?',
    correctText: 'Pages are loaded from secondary storage into physical RAM lazily **only when referenced**; a **Page Fault** trap occurs whenever a process accesses a valid virtual page whose Page Table Entry has its **Valid/Invalid bit set to Invalid (`0`)**',
    correctNote: 'On a page fault, the OS suspends the process, reads the missing page from disk into a free frame (evicting a victim if RAM is full), updates the Page Table (`valid=1`), and **restarts the faulting instruction**.',
    distractors: [
      { text: 'Demand Paging loads 100% of a program’s code and data into RAM before `main()` starts', whyWrong: 'Loading everything upfront is pre-paging/swapping, NOT Demand Paging.' },
      { text: 'A Page Fault always indicates a fatal bug that immediately kills the process', whyWrong: 'A *valid* page fault simply means the page is currently on disk and will be fetched transparently; only an *invalid memory reference* (outside process space) kills the process with SIGSEGV.' },
      { text: 'Page Faults are handled purely inside L1 CPU cache without OS kernel involvement', whyWrong: 'A Page Fault traps into the OS kernel to perform disk I/O and update page tables.' },
    ],
    explanation: 'Demand Paging enables executing programs much larger than physical RAM because only the actively used working set of pages needs frames in RAM. Unused error-handling code or huge unaccessed array regions never even load from disk.',
    conceptSummary: 'Demand Paging = Lazy page loading on demand; Valid/Invalid bit = `0` -> Page Fault Trap -> OS loads page from disk -> Restart instruction.',
    example: 'A 2 GB game runs smoothly in 512 MB of RAM by keeping only currently needed levels/textures in physical frames.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'demand-paging-page-fault',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'In a Demand-Paged system, memory access time is **200 ns**, average page-fault service time is **8 ms** ($8{,}000{,}000$ ns), and the page-fault rate is **$p = 0.001$** (1 fault per 1,000 accesses). What is the **Effective Access Time (EAT)**?',
    correctText: `${dpEat1.toFixed(1)} ns (approx. 8.2 microseconds — a 41× slowdown!)`,
    correctNote: `$\\text{EAT} = (1 - p)\\cdot 200 + p \\cdot 8{,}000{,}000 = 0.999(200) + 0.001(8{,}000{,}000) = 199.8 + 8000 = ${dpEat1.toFixed(1)}$ ns.`,
    distractors: [
      { text: '208.0 ns', whyWrong: '208 ns forgets to convert **8 milliseconds** into **8,000,000 nanoseconds** ($1\\text{ ms} = 10^6\\text{ ns}$)!' },
      { text: '4,100.0 ns', whyWrong: 'Check units carefully: $0.001 \\times 8{,}000{,}000 = 8{,}000$ ns plus $199.8$ ns = $8{,}199.8$ ns.' },
      { text: '80,199.8 ns', whyWrong: '80,000 corresponds to $p = 0.01$ (1%), not $p = 0.001$ (0.1%).' },
    ],
    explanation: `Always convert both times to nanoseconds: $t_m = 200$ ns, $t_{\\text{pf}} = 8\\text{ ms} = 8{,}000{,}000$ ns.
$\\text{EAT} = (1 - p)t_m + p \\cdot t_{\\text{pf}} = (0.999)(200) + (0.001)(8{,}000{,}000) = 199.8 + 8000 = ${dpEat1.toFixed(1)}$ ns!
Even a tiny 0.1% page-fault rate slows memory down by 41×—proving why keeping page-fault rates below $10^{-6}$ is vital!`,
    conceptSummary: 'Demand Paging EAT $= (1 - p)\\cdot t_{\\text{mem}} + p \\cdot t_{\\text{page\\_fault}}$ (Watch ms vs ns unit conversions!).',
    example: 'To keep performance degradation under 10% (EAT <= 220 ns), $p$ must stay below $2.5 \\times 10^{-6}$ (less than 1 fault per 400,000 accesses).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'demand-paging-eat-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'For the classic Silberschatz reference string **`7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1`** with **3 physical frames** (initially empty), calculate the exact number of **Page Faults** under **FIFO**, **Optimal (OPT)**, and **LRU** respectively:',
    correctText: `FIFO = **${fifoClassic3}**, Optimal = **${optClassic3}**, LRU = **${lruClassic3}**`,
    correctNote: `Programmatically verified on all 20 references: FIFO = ${fifoClassic3}, OPT = ${optClassic3} (minimum possible), LRU = ${lruClassic3}.`,
    distractors: [
      { text: 'FIFO = 12, Optimal = 9, LRU = 15', whyWrong: 'This swaps FIFO (15) and LRU (12); LRU significantly outperforms FIFO here.' },
      { text: 'FIFO = 15, Optimal = 12, LRU = 9', whyWrong: 'No online algorithm (like LRU) can EVER beat Optimal (OPT = 9) on the same reference string!' },
      { text: 'FIFO = 14, Optimal = 8, LRU = 11', whyWrong: 'Exact verified counts on this 20-page string are FIFO = 15, OPT = 9, LRU = 12.' },
    ],
    explanation: `Verified step-by-step on the 20-reference Silberschatz benchmark with 3 frames:
- **FIFO**: Evicts oldest loaded frame -> **${fifoClassic3} page faults** (5 hits).
- **LRU**: Evicts least recently used page -> **${lruClassic3} page faults** (8 hits).
- **Optimal (Belady’s MIN)**: Evicts page unused for the longest time in the future -> **${optClassic3} page faults** (11 hits — theoretical lower bound).`,
    conceptSummary: 'Classic Silberschatz 20-ref string (3 frames): OPT = 9 <= LRU = 12 <= FIFO = 15.',
    example: 'Optimal requires future knowledge (impossible online), so it serves as the benchmark to evaluate LRU and Clock algorithms.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'page-replacement-fifo-opt-lru-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is **Belady’s Anomaly**, which page replacement algorithm suffers from it, and what exact page-fault counts occur on the famous string **`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`** when increasing frames from **3 to 4**?',
    correctText: 'Increasing allocated physical frames unexpectedly **INCREASES** page faults; occurs in **FIFO** (jumping from **' + belady3 + ' faults** with 3 frames to **' + belady4 + ' faults** with 4 frames!)',
    correctNote: 'Verified programmatically: FIFO(3 frames) = 9 faults, FIFO(4 frames) = 10 faults! Stack algorithms (LRU and Optimal) NEVER suffer Belady’s Anomaly.',
    distractors: [
      { text: 'Increasing frames reduces faults from 10 to 9; occurs in LRU', whyWrong: 'Belady’s Anomaly is the counterintuitive *increase* in faults with *more* frames (9 -> 10), and LRU is immune to it.' },
      { text: 'Occurs in Optimal (OPT) replacement when frames jump from 3 to 4 (8 -> 11 faults)', whyWrong: 'Both Optimal and LRU satisfy the **Inclusion Property (Stack Algorithms)** and NEVER exhibit Belady’s Anomaly!' },
      { text: 'Occurs whenever page size increases from 4 KB to 8 KB in Segmentation', whyWrong: 'Belady’s Anomaly is specifically a non-stack Page Replacement anomaly in FIFO (and Random).' },
    ],
    explanation: `Intuitively, more RAM frames should always mean fewer (or equal) page faults. Laszlo Belady proved FIFO violates this on \`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5\`:
- With **3 frames**, FIFO suffers **${belady3} page faults**.
- With **4 frames**, FIFO suffers **${belady4} page faults**!
Why? FIFO lacks the **Stack Inclusion Property** (pages in $k$ frames are not guaranteed to be a subset of pages in $k+1$ frames). Both **LRU** and **Optimal** are Stack Algorithms and are mathematically immune to Belady’s Anomaly.`,
    conceptSummary: 'Belady’s Anomaly = More frames -> MORE page faults! Happens in FIFO (`9 -> 10` on `1,2,3,4,1,2,5,1,2,3,4,5`); NEVER in LRU or Optimal (Stack Algorithms).',
    example: 'On the same string `1,2,3,4,1,2,5,1,2,3,4,5`, LRU drops cleanly from 10 faults (3 frames) to 8 faults (4 frames).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'beladys-anomaly-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'For the reference string **`1, 2, 3, 2, 1, 5, 2, 1, 6, 2, 5, 6, 3, 1, 3`** with **3 frames**, compare the exact number of page faults under **LRU** vs **Optimal (OPT)**:',
    correctText: `LRU = **${lruSmall3} faults**, Optimal = **${optSmall3} faults**`,
    correctNote: `Programmatically verified across all 15 references: LRU produces ${lruSmall3} page faults, Optimal produces ${optSmall3} page faults.`,
    distractors: [
      { text: `LRU = ${optSmall3} faults, Optimal = ${lruSmall3} faults`, whyWrong: 'Optimal can never produce more page faults than LRU on the same input.' },
      { text: `LRU = ${lruSmall3 + 2} faults, Optimal = ${optSmall3 + 2} faults`, whyWrong: 'Overcounts hits on repeated references to `1, 2, 5, 6, 3`.' },
      { text: `LRU = ${lruSmall3 - 2} faults, Optimal = ${optSmall3 - 1} faults`, whyWrong: 'At least 6 distinct pages (`1,2,3,5,6` = 5 compulsory cold misses) appear, and subsequent replacements bring exact totals to LRU=${lruSmall3}, OPT=${optSmall3}.' },
    ],
    explanation: `Trace with 3 frames on \`1, 2, 3, 2, 1, 5, 2, 1, 6, 2, 5, 6, 3, 1, 3\`:
- **LRU**: \`1(F), 2(F), 3(F), 2(H), 1(H), 5(F evict 3), 2(H), 1(H), 6(F evict 5), 2(H), 5(F evict 1), 6(H), 3(F evict 2), 1(F evict 5), 3(H)\` -> **${lruSmall3} faults**!
- **Optimal**: \`1(F), 2(F), 3(F), 2(H), 1(H), 5(F evict 3), 2(H), 1(H), 6(F evict 1), 2(H), 5(H!), 6(H), 3(F evict 2), 1(F evict 5), 3(H)\` -> **${optSmall3} faults**!`,
    conceptSummary: 'On every page fault with full frames: LRU evicts page with oldest *past* use; OPT evicts page with farthest *future* use (or never used again).',
    example: 'Notice at reference `6`, OPT evicts `1` (used at index 13) keeping `5` (used at index 10), saving 1 fault compared to LRU!',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'lru-vs-opt-trace-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is **Thrashing** in Virtual Memory, what is its primary cause, and what happens to **CPU Utilization** when Thrashing begins?',
    correctText: 'A process spends more time **paging (swapping pages in/out of disk)** than executing instructions; caused by **excessive Degree of Multiprogramming** (processes don’t have enough frames for their Working Set), causing CPU utilization to **plummet sharply**',
    correctNote: 'When CPU utilization drops because processes block on page faults, a naive OS increases multiprogramming further—creating a catastrophic positive-feedback collapse!',
    distractors: [
      { text: 'CPU utilization climbs to 100% because too few processes are loaded in RAM', whyWrong: 'During Thrashing, processes are constantly blocked waiting on disk paging I/O, so CPU utilization *collapses* toward 0%!' },
      { text: 'Thrashing occurs only when a system has too much free RAM available', whyWrong: 'Thrashing happens specifically when RAM is severely overcommitted and processes lack enough frames for their active working sets.' },
      { text: 'Thrashing is fixed by admitting even MORE new processes into RAM', whyWrong: 'Admitting more processes worsens Thrashing! You must *reduce* the degree of multiprogramming (suspend/swap out some processes) or add more RAM.' },
    ],
    explanation: 'If the sum of active processes’ Working Sets exceeds total physical frames, processes continuously steal frames from each other and immediately page-fault again. The disk saturates at 100% while CPU utilization crashes—this is **Thrashing**. Solutions: Working Set Model (Denning), Page Fault Frequency (PFF), Local Replacement, or reducing multiprogramming via Medium-Term Scheduler.',
    conceptSummary: 'Thrashing = High paging activity + collapsing CPU utilization (Sum of Working Sets > RAM). Fix: Suspend processes (Working Set / PFF).',
    example: 'Silberschatz CPU-utilization vs Degree-of-Multiprogramming curve rises steadily, hits a peak, then drops precipitously when Thrashing starts.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'thrashing-cause-and-fix',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is **Peter Denning’s Working Set Model** (`WSS_i` over window $\\Delta$), and how does it prevent Thrashing?',
    correctText: 'The Working Set is the set of distinct pages referenced by a process in its most recent $\\Delta$ memory references (exploiting **Locality of Reference**); the OS ensures $\\sum \\text{WSS}_i \\le \\text{Total Frames}$ and suspends processes whenever total demand exceeds available frames',
    correctNote: 'By tracking temporal locality over window $\\Delta$, the OS knows the minimum frames each process truly needs without thrashing.',
    distractors: [
      { text: 'It assigns every process strictly 1 physical frame regardless of program size', whyWrong: '1 frame per process guarantees immediate catastrophic thrashing.' },
      { text: 'It replaces RAM with magnetic tape drives', whyWrong: 'The Working Set model governs RAM frame allocation and multiprogramming admission.' },
      { text: 'It disables virtual memory and reverts to single-user MS-DOS', whyWrong: 'It makes demand-paged virtual memory stable and thrash-free.' },
    ],
    explanation: 'Based on the **Principle of Locality** (programs spend time inside localized loops/functions/arrays), Denning defined the Working Set Window $\\Delta$. If $D = \\sum \\text{WSS}_i > m$ (total physical frames), Thrashing will occur, so the OS selects a process to swap out until $D \\le m$.',
    conceptSummary: 'Working Set ($\\Delta$) = Distinct pages used in last $\\Delta$ references. If $\\sum \\text{WSS}_i > \\text{Frames} \\implies$ Thrashing -> suspend a process.',
    example: 'For window $\\Delta = 10$ over `2,6,1,5,7,7,7,7,5,1`: distinct pages = `{1, 2, 5, 6, 7}` -> Working Set Size `WSS = 5` frames.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'working-set-model',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the role of the **Dirty (Modify) Bit** in a Page Table Entry (PTE) during page replacement?',
    correctText: 'It records whether the page has been **written/modified** since being loaded into RAM; if `Dirty == 0` (clean), the evicted page is simply overwritten with **zero disk write-back**, cutting page-fault I/O in half!',
    correctNote: 'Only pages with `Dirty == 1` must be written back to swap space on disk before loading the incoming page.',
    distractors: [
      { text: 'It marks pages infected by computer viruses for antivirus deletion', whyWrong: 'The Dirty bit tracks RAM modifications vs disk copy, completely unrelated to malware.' },
      { text: 'It indicates whether the page is currently present in RAM or on disk', whyWrong: 'Presence in RAM is tracked by the **Valid/Invalid (Present) Bit**, NOT the Dirty bit.' },
      { text: 'It counts how many times a page was read without modifying it', whyWrong: 'Reading a page sets the **Reference (Accessed) Bit**, while writing sets the **Dirty (Modify) Bit**.' },
    ],
    explanation: 'Every Page Table Entry contains control bits: Valid/Present bit (in RAM?), Protection bits (R/W/X), Reference/Accessed bit (used for Clock/LRU approximation), and **Dirty/Modify bit** (set by hardware on any write). Clean pages (`Dirty=0`, e.g., read-only code) already match disk and skip disk write-back on eviction.',
    conceptSummary: 'PTE bits: Present/Valid (in RAM?), Reference/Accessed (recently used?), Dirty/Modify (written -> needs disk write-back on eviction!).',
    example: 'Code pages are read-only (`Dirty = 0`), so evicting a code page takes 1 disk read instead of 1 write + 1 read!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'pte-dirty-modify-bit',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'How does the **Second-Chance (Clock) Page Replacement Algorithm** approximate LRU efficiently in real Operating Systems?',
    correctText: 'Frames are arranged in a circular clock list with a pointer; if the candidate frame’s **Reference Bit is `1`**, the OS clears it to `0` (giving it a "second chance") and advances the hand until finding a frame with **Reference Bit `0`** to evict',
    correctNote: 'If all frames have Reference Bit `1`, the hand sweeps full circle clearing them all to `0` and evicts the original oldest page (degenerating to FIFO).',
    distractors: [
      { text: 'It sorts all physical RAM frames by wall-clock timestamps on every single memory instruction', whyWrong: 'Updating timestamps or moving linked-list nodes on every CPU memory access is far too expensive in hardware—which is why OSes use the 1-bit Clock approximation!' },
      { text: 'It always evicts the page that will be used farthest in the future', whyWrong: 'That is Optimal (OPT), not Clock/Second-Chance.' },
      { text: 'It randomly picks a frame without checking any Reference Bit', whyWrong: 'Clock specifically inspects and clears hardware Reference Bits.' },
    ],
    explanation: 'Exact LRU requires costly hardware support on every memory read/write. The Second-Chance (Clock) algorithm needs only a single hardware Reference bit per page (set to `1` by MMU on access), giving recently accessed pages one extra cycle before eviction. Enhanced Second-Chance uses `(Reference, Dirty)` pairs prioritizing `(0, 0)` clean unused victims!',
    conceptSummary: 'Clock (Second-Chance) = Circular FIFO + Reference Bit (if `R=1`, clear to `0` & skip; if `R=0`, evict). Fast practical LRU approximation.',
    example: 'Enhanced Clock priority for eviction (best victim first): `(0,0)` -> `(0,1)` -> `(1,0)` -> `(1,1)`.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'clock-second-chance-algorithm',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the **Page Fault Frequency (PFF)** strategy for dynamically controlling Thrashing?',
    correctText: 'The OS monitors each process’s page-fault rate against upper and lower thresholds: if faults exceed the **upper bound**, allocate another frame to the process; if faults fall below the **lower bound**, reclaim a frame from it',
    correctNote: 'If a process needs a frame above the upper bound and NO free frames exist anywhere, the OS suspends a process to relieve Thrashing.',
    distractors: [
      { text: 'If a process has too many page faults, the OS removes half of its frames as punishment', whyWrong: 'Removing frames from a heavily faulting process accelerates Thrashing instead of stopping it!' },
      { text: 'PFF measures CPU clock frequency in GHz to adjust fan speed', whyWrong: 'PFF tracks page faults per unit time for dynamic frame allocation.' },
      { text: 'PFF permanently fixes every process to exactly 2 frames', whyWrong: 'PFF dynamically grows and shrinks each process’s frame allocation.' },
    ],
    explanation: 'PFF offers a direct, practical alternative to tracking Working Set windows: keep each process’s page-fault rate within a healthy `[lower, upper]` band by granting frames when faults spike and reclaiming surplus frames when faults are near zero.',
    conceptSummary: 'PFF = Dynamic frame allocation: Faults > Upper Bound -> give frame (or swap out a process); Faults < Lower Bound -> take frame.',
    example: 'A process transitioning to a new large array phase triggers faults > upper bound and dynamically gets extra frames via PFF.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'page-fault-frequency-pff',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'A computer has **64 KB of Physical RAM** (byte-addressable) and **4 KB Page/Frame Size**, with a **1 MB Logical Address Space**. How many **Frames** exist in physical memory, how many **Pages** exist in logical memory, and what are the widths (in bits) of the **Logical Address** vs **Physical Address**?',
    correctText: '**16 Frames**, **256 Pages**, **20-bit Logical Address**, **16-bit Physical Address**',
    correctNote: 'RAM $= 64\\text{ KB} = 2^{16}$ B -> 16-bit PA; Frame size $= 4\\text{ KB} = 2^{12}$ B -> $2^{16}/2^{12} = 16$ frames. LAS $= 1\\text{ MB} = 2^{20}$ B -> 20-bit LA -> $2^{20}/2^{12} = 256$ pages.',
    distractors: [
      { text: '256 Frames, 16 Pages, 16-bit Logical Address, 20-bit Physical Address', whyWrong: 'This completely swaps Logical (1 MB, 20 bits, 256 pages) and Physical (64 KB, 16 bits, 16 frames).' },
      { text: '16 Frames, 256 Pages, 16-bit Logical Address, 16-bit Physical Address', whyWrong: '1 MB requires $\\log_2(2^{20}) = 20$ bits for the Logical Address, not 16 bits.' },
      { text: '32 Frames, 512 Pages, 20-bit Logical Address, 16-bit Physical Address', whyWrong: '$64\\text{ KB}/4\\text{ KB} = 16$ frames (not 32) and $1024\\text{ KB}/4\\text{ KB} = 256$ pages (not 512).' },
    ],
    explanation: `Step-by-step:
- Physical Address Space $= 64\\text{ KB} = 2^{16}$ bytes $\\implies$ **16-bit PA**, Frames $= 2^{16}/2^{12} = 2^4 = 16$ frames (4-bit frame number).
- Logical Address Space $= 1\\text{ MB} = 2^{20}$ bytes $\\implies$ **20-bit LA**, Pages $= 2^{20}/2^{12} = 2^8 = 256$ pages (8-bit page number).
- Offset $= \\log_2(4\\text{ KB}) = 12$ bits (identical in both LA and PA!).`,
    conceptSummary: 'Always keep Page Offset identical in LA and PA: LA = `(Page bits + Offset)`, PA = `(Frame bits + Offset)`.',
    example: 'LA = 8 + 12 = 20 bits; PA = 4 + 12 = 16 bits.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'paging-frames-pages-bits-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'In a paged memory system with a **Page Size of 1,024 bytes**, a process generates logical address **`3100`**. If Page Table maps Page 3 to Frame 7 (`PT[3] = 7`), what is the resulting **Physical Address**?',
    correctText: '**7,196**',
    correctNote: 'Page# = $\\lfloor 3100 / 1024 \\rfloor = 3$; Offset = $3100 \\bmod 1024 = 28$. Frame 7 starts at $7 \\times 1024 = 7168$; Physical Address = $7168 + 28 = 7196$!',
    distractors: [
      { text: '7,168', whyWrong: '7,168 is the base address of Frame 7 ($7 \\times 1024$), forgetting to add the page offset `28`!' },
      { text: '3,072', whyWrong: '3,072 is $3 \\times 1024$ (start of logical Page 3), not physical Frame 7.' },
      { text: '7,228', whyWrong: 'Check remainder: $3100 - 3(1024) = 3100 - 3072 = 28$, and $7168 + 28 = 7196$ (not 7228).' },
    ],
    explanation: `Paging translation arithmetic:
1. Page Number $p = \\lfloor \\text{LA} / \\text{PageSize} \\rfloor = \\lfloor 3100 / 1024 \\rfloor = 3$.
2. Offset $d = \\text{LA} \\bmod \\text{PageSize} = 3100 - 3072 = 28$.
3. Frame Number $f = \\text{PT}[3] = 7$.
4. Physical Address $= f \\times \\text{PageSize} + d = 7 \\times 1024 + 28 = 7168 + 28 = 7196$.`,
    conceptSummary: 'Decimal Paging Translation: $p = \\lfloor \\text{LA}/S \\rfloor$, $d = \\text{LA} \\bmod S$, $\\text{PA} = \\text{PT}[p] \\times S + d$.',
    example: 'Notice offset `28` passes through completely unchanged during translation.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'paging-decimal-translation-numerical',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'Compare **Global Page Replacement** vs **Local Page Replacement** when a process experiences a page fault and no free frames exist:',
    correctText: '**Global** replacement can evict a frame belonging to ANY process (higher overall throughput, but one misbehaving process can trigger system-wide Thrashing); **Local** replacement restricts eviction strictly to the faulting process’s own allocated frames (better isolation, cannot use idle frames of others)',
    correctNote: 'Global replacement generally achieves better overall throughput, provided minimum frame guarantees prevent one process from starving others.',
    distractors: [
      { text: 'Local replacement allows stealing frames from the OS kernel, while Global does not', whyWrong: 'Neither user policy steals locked kernel frames; Global steals across user processes, Local stays within the faulting process.' },
      { text: 'Global replacement prevents a process’s page-fault rate from ever being affected by other processes', whyWrong: 'That is the advantage of **Local** replacement, NOT Global replacement.' },
      { text: 'Local replacement is illegal in UNIX and Linux', whyWrong: 'Both local and global (or hybrid minimum-guaranteed global) policies are valid OS designs.' },
    ],
    explanation: 'Under Local Replacement, each process’s frame count stays fixed so its page-fault behavior depends purely on itself. Under Global Replacement, a process needing more frames can take less-used frames from other processes—improving memory utilization at the risk of spreading Thrashing.',
    conceptSummary: 'Global Replacement = Steal from any process (higher throughput, Thrashing spreads); Local Replacement = Evict own frames only (isolated).',
    example: 'Priority-based Global Replacement lets high-priority processes reclaim frames from lower-priority background tasks.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'global-vs-local-replacement',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the **50-Percent Rule** (analyzed by Donald Knuth) in dynamic contiguous memory allocation using First Fit?',
    correctText: 'Given $N$ allocated blocks in steady state, roughly **$0.5N$ (one-third of all segments)** will be lost to unusable scattered external-fragmentation holes',
    correctNote: 'Meaning roughly 1/3 of memory can become fragmented even under First Fit!',
    distractors: [
      { text: 'Exactly 50% of every page in Paging is guaranteed empty on every allocation', whyWrong: 'Average internal fragmentation of the *last* page in Paging is 0.5 page, not 50% of *every* page.' },
      { text: 'CPU utilization can never exceed 50% in any multiprogramming system', whyWrong: 'Multiprogramming routinely achieves >90% CPU utilization.' },
      { text: 'Half of all TLB entries are permanently reserved for the BIOS', whyWrong: 'The 50-Percent Rule is specifically Knuth’s statistical analysis of First-Fit external fragmentation.' },
    ],
    explanation: 'Statistical analysis of First Fit (Silberschatz / Knuth) shows that in equilibrium with $N$ allocated memory blocks, approximately $0.5N$ free holes exist interspersed between them (so $N$ allocated + $0.5N$ holes = 1/3 of all blocks are free fragments)—demonstrating why External Fragmentation is a major problem in contiguous allocation.',
    conceptSummary: '50-Percent Rule (First Fit): For $N$ allocated blocks, $\\approx 0.5N$ blocks are lost to External Fragmentation (~1/3 of memory).',
    example: 'This severe fragmentation motivated replacing contiguous allocation with Paging.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'fifty-percent-rule-fragmentation',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the difference between **Static Linking** and **Dynamic Linking** (e.g., `.dll` on Windows, `.so` Shared Objects on Linux)?',
    correctText: 'Static linking copies library machine code directly into every executable binary at build time; Dynamic linking defers linking until load/run time via a **stub**, allowing **one shared copy of the library in RAM** to serve all processes simultaneously',
    correctNote: 'Dynamic linking saves massive disk & RAM space and lets security updates to shared libraries (like `libc` or `OpenSSL`) automatically benefit all apps without recompiling them.',
    distractors: [
      { text: 'Static linking shares one library copy across all processes in RAM while Dynamic linking duplicates it per process', whyWrong: 'This completely swaps Static and Dynamic linking.' },
      { text: 'Dynamic linking requires zero OS or dynamic loader support', whyWrong: 'Dynamic linking requires OS/dynamic-linker (`ld.so` / Windows loader) support to map shared libraries into address spaces.' },
      { text: 'Static linking only works for Java and Python scripts', whyWrong: 'Static vs Dynamic linking primarily applies to compiled languages like C/C++ (`.a`/`.lib` vs `.so`/`.dll`).' },
    ],
    explanation: 'Static linking embeds library code inside each `.exe`/ELF binary (larger executables, self-contained). Dynamic linking inserts a small stub; at runtime the OS maps a single physical copy of the shared library (`.so`/`.dll`) read-only into every process that uses it.',
    conceptSummary: 'Static Linking = Library copied into every binary; Dynamic Linking (`.so`/`.dll`) = Shared 1 copy in RAM + easy library patching.',
    example: 'All 100 running Linux processes share ONE physical RAM copy of `libc.so` via dynamic linking and paging!',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'static-vs-dynamic-linking',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the trade-off when choosing a **smaller** vs **larger** **Page Size** in a Paged Operating System?',
    correctText: '**Smaller page size** reduces Internal Fragmentation and matches locality finely, but creates **larger Page Tables** and more TLB misses; **Larger page size** shrinks Page Tables and boosts TLB coverage/disk I/O efficiency, but increases Internal Fragmentation',
    correctNote: 'Modern 64-bit systems balance this with 4 KB standard pages plus optional **Huge Pages** (2 MB / 1 GB) for large database workloads.',
    distractors: [
      { text: 'Smaller page size shrinks the Page Table size dramatically', whyWrong: 'Halving the page size DOUBLES the number of virtual pages, DOUBLING the Page Table size!' },
      { text: 'Larger page size causes severe External Fragmentation', whyWrong: 'Paging NEVER causes External Fragmentation regardless of page size—larger pages increase *Internal* Fragmentation.' },
      { text: 'Page size has zero effect on TLB reach or Page Table size', whyWrong: 'TLB Reach = `(TLB entries) × (Page Size)`, so larger pages dramatically expand TLB coverage!' },
    ],
    explanation: 'Choosing page size is a classic engineering trade-off: Small pages minimize wasted trailing space (avg $0.5 \\times \\text{PageSize}$) but explode page-table size and shrink TLB Reach. Large pages (e.g., 4 KB -> 2 MB Huge Pages) shrink page tables, maximize disk block transfer efficiency, and expand TLB Reach at the cost of higher internal fragmentation.',
    conceptSummary: 'Larger Page Size => Smaller Page Table + Higher TLB Reach + Faster Disk I/O, BUT higher Internal Fragmentation.',
    example: '64 TLB entries with 4 KB pages cover only 256 KB; with 2 MB Huge Pages, the same 64 entries cover 128 MB!',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'page-size-tradeoffs',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the **Buddy System** memory allocator (used inside the Linux kernel for physical page-frame allocation)?',
    correctText: 'A power-of-2 memory allocator that repeatedly splits a $2^k$-sized memory block into two equal $2^{k-1}$ "buddies" until finding the smallest power-of-2 fit, and rapidly coalesces adjacent free buddies back together on deallocation',
    correctNote: 'Fast $O(\\log N)$ splitting and XOR-based buddy coalescing; trade-off is power-of-2 internal fragmentation (e.g., a 35 KB request gets a 64 KB block).',
    distractors: [
      { text: 'An algorithm that pairs two CPUs to execute the same instruction for error checking', whyWrong: 'That is lockstep hardware redundancy, not the Buddy memory allocator.' },
      { text: 'A page replacement policy that always evicts two adjacent pages together', whyWrong: 'The Buddy System allocates contiguous physical memory blocks, not page replacement.' },
      { text: 'An allocator that allocates exact byte-granular blocks with zero internal fragmentation', whyWrong: 'Rounding every request up to the next power of 2 specifically introduces internal fragmentation (solved for small kernel objects by the **Slab Allocator**!).' },
    ],
    explanation: 'The Buddy System allocates kernel memory in power-of-2 chunks ($2^k$). Finding a block’s buddy address is a single bitwise XOR (`addr ^ size`), enabling instant coalescing when freed. Because rounding up to powers of 2 wastes space for small kernel structs (like 200-byte PCBs), Linux layers the **Slab Allocator** on top of the Buddy System.',
    conceptSummary: 'Buddy System = Power-of-2 split & instant buddy coalescing (fast, some internal frag). Slab Allocator = zero-frag cache for fixed kernel objects.',
    example: 'Requesting 70 KB from a 256 KB pool splits 256 -> 128 + 128 and allocates one 128 KB block (58 KB internal frag).',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'buddy-and-slab-allocator',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the purpose of **Memory Protection Registers** (Base/Relocation Register and Limit Register) in contiguous memory allocation?',
    correctText: 'Hardware checks that every logical address satisfies `0 <= Logical Address < Limit` (or physical `Base <= PA < Base + Limit`), trapping immediately if a process attempts to read/write outside its assigned memory partition',
    correctNote: 'Modifying Base and Limit registers is a privileged Kernel-Mode instruction.',
    distractors: [
      { text: 'They store the user’s BIOS password during booting', whyWrong: 'Base and Limit registers perform per-instruction hardware memory bounds checking.' },
      { text: 'They automatically compress memory pages using ZIP', whyWrong: 'They enforce isolation bounds and relocation, not compression.' },
      { text: 'They are software variables stored inside each user program’s `main()` function', whyWrong: 'They MUST be hardware CPU/MMU registers updated only in Kernel Mode.' },
    ],
    explanation: 'Hardware protection prevents Process A from corrupting the OS or Process B’s memory. Every logical address is compared against the **Limit Register** (`< Limit`); if valid, it is added to the **Relocation (Base) Register** to produce the physical address; otherwise the CPU traps to the OS.',
    conceptSummary: 'Contiguous MMU Check: `Logical < Limit`? YES -> `PA = Logical + Base`; NO -> Hardware Protection Trap!',
    example: 'With `Base = 300040` and `Limit = 120900`, valid physical range is `[300040, 420939]`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'base-and-limit-registers',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What are **Overlays** in historical Operating Systems, and why did **Virtual Memory (Demand Paging)** render them obsolete?',
    correctText: 'Overlays forced the programmer to manually split a program larger than RAM into mutually exclusive code pieces and write explicit overlay-loading code; Virtual Memory automates this transparently in hardware + OS!',
    correctNote: 'Overlays required zero special hardware (used in early 64 KB systems / MS-DOS), whereas Virtual Memory uses MMU hardware transparently.',
    distractors: [
      { text: 'Overlays are graphical windows layered on top of each other in Windows 11', whyWrong: 'In OS memory management, Overlays refer to manual RAM-swapping code segments.' },
      { text: 'Overlays are faster than RAM because they run inside the CPU ALU', whyWrong: 'Overlays still loaded code segments from slow disk manually.' },
      { text: 'Virtual Memory requires programmers to manually write overlay drivers for every function', whyWrong: 'The entire point of Virtual Memory is freeing programmers from manual overlay management.' },
    ],
    explanation: 'Before Virtual Memory existed, running a 200 KB two-pass assembler in 150 KB of RAM required the programmer to split Pass 1 and Pass 2 into manual Overlays that overwrote the same RAM region via a programmer-supplied Overlay Driver. Virtual Memory automated large-program execution completely transparently.',
    conceptSummary: 'Overlays = Manual programmer-managed swapping for programs > RAM (no MMU needed); Virtual Memory = Automatic OS+MMU Demand Paging.',
    example: 'Pass 1 (70 KB) and Pass 2 (80 KB) of an assembler sharing a single 80 KB overlay region alongside a 50 KB common symbol table.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'memory-overlays-vs-virtual-memory',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'In **Paging**, what is the **PTBR (Page-Table Base Register)** (e.g., `CR3` on x86)?',
    correctText: 'A dedicated CPU hardware register storing the physical starting address of the currently running process’s Page Table in RAM (making context switching fast by updating just one register!)',
    correctNote: 'Together with PTLR (Page-Table Length Register), PTBR lets the MMU locate the active process’s page table instantly.',
    distractors: [
      { text: 'A register holding the entire 4 MB Page Table inside the CPU', whyWrong: 'A 4 MB page table cannot fit inside CPU registers; PTBR holds only a single pointer to the Page Table in RAM.' },
      { text: 'A register counting the number of hard disks attached via SATA', whyWrong: 'PTBR is strictly an MMU paging register.' },
      { text: 'A user-writable register for storing floating-point arithmetic results', whyWrong: 'PTBR is a privileged Kernel-Mode control register.' },
    ],
    explanation: 'Rather than copying thousands of page-table entries on every context switch, the OS stores each process’s Page Table in RAM and saves its base pointer in the PCB. On a context switch, the kernel simply reloads the **PTBR** (`CR3` on x86) with the new process’s Page Table base address.',
    conceptSummary: 'PTBR (`CR3`) = Hardware register pointing to the active process’s Page Table in RAM (updated on every process context switch).',
    example: 'Loading `CR3` on x86 switches virtual address spaces in a single privileged instruction.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'ptbr-register',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is **Spatial Locality** vs **Temporal Locality** in the Principle of Locality (which makes Virtual Memory and CPU Caches effective)?',
    correctText: '**Temporal Locality** means a recently accessed memory location is likely to be accessed again soon (e.g., loop counters); **Spatial Locality** means addresses *physically near* a recently accessed location are likely to be accessed soon (e.g., sequential array elements or consecutive instructions)',
    correctNote: 'Cache lines and 4 KB pages directly exploit Spatial Locality; LRU replacement directly exploits Temporal Locality!',
    distractors: [
      { text: 'Temporal Locality refers to sequential array scanning, while Spatial Locality refers to repeating the same variable', whyWrong: 'This completely swaps Temporal (time reuse) and Spatial (nearby space).' },
      { text: 'Locality of Reference only applies to hard drives, never to RAM or CPU caches', whyWrong: 'Locality of Reference governs the entire memory hierarchy (Registers -> L1/L2/L3 Cache -> RAM -> Disk).' },
      { text: 'Random hash-table lookups exhibit maximum Spatial Locality', whyWrong: 'Hash tables jump unpredictably across memory (poor spatial locality), unlike contiguous arrays.' },
    ],
    explanation: 'Programs do not access memory uniformly at random—they obey the 90/10 rule (90% of execution time in 10% of code). **Temporal Locality** (reuse over time: loops, hot functions, stack top) justifies LRU; **Spatial Locality** (nearby addresses: sequential instructions, row-major arrays) justifies fetching whole 4 KB pages and 64-byte cache lines.',
    conceptSummary: 'Temporal Locality = Reuse same address soon (loops -> LRU); Spatial Locality = Access nearby addresses soon (arrays -> Pages/Cache lines).',
    example: 'Iterating a C 2D matrix `a[i][j]` row-by-row (`j` inner loop) has high Spatial Locality; column-by-column (`i` inner loop) causes massive cache/page misses!',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'temporal-vs-spatial-locality',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'In **C/C++**, a `128 × 128` 2D integer array (4 bytes/int = 64 KB total, row-major order) is stored across 16 pages of **4 KB each** (1 row = 512 bytes, so 8 rows fit per page). With only 1 data frame available, compare page faults of **Row-Major traversal** (`for i -> for j: a[i][j]=0`) vs **Column-Major traversal** (`for j -> for i: a[i][j]=0`):',
    correctText: 'Row-Major causes only **16 page faults** (1 per page), whereas Column-Major causes **2,048 page faults** (128× more faults!)',
    correctNote: 'Row-Major visits all 8 rows in each page sequentially before moving on (16 faults). Column-Major jumps by 512 bytes per step, crossing a new page every 8 steps across 16 pages × 128 columns = $16 \\times 128 = 2,048$ faults!',
    distractors: [
      { text: 'Both Row-Major and Column-Major cause exactly 16 page faults', whyWrong: 'With only 1 frame, Column-Major evicts every page before revisiting it in the next column, causing 16 faults PER column ($16 \\times 128 = 2,048$)!' },
      { text: 'Column-Major causes 16 faults while Row-Major causes 2,048 faults', whyWrong: 'C/C++ stores 2D arrays in **Row-Major** order (unlike Fortran/MATLAB which use Column-Major).' },
      { text: 'Row-Major causes 128 faults while Column-Major causes 16,384 faults', whyWrong: 'Since 1 row is only 512 B and page size is 4096 B, 8 rows fit inside each single page, so Row-Major triggers only $128/8 = 16$ faults.' },
    ],
    explanation: 'Each row is $128 \\times 4 = 512$ B; each 4 KB page holds $4096 / 512 = 8$ full rows (16 pages total). In Row-Major order, every element of Page 0 (rows 0–7) is accessed before Page 1 -> **16 faults**. In Column-Major order, column `j=0` touches Page 0 (rows 0–7), then faults to Page 1 (rows 8–15), ..., hitting all 16 pages for EACH of the 128 columns -> $128 \\times 16 = 2,048$ faults!',
    conceptSummary: 'Classic Silberschatz Program-Structure locality problem: Matching loop order to Row-Major layout slashes page faults by orders of magnitude!',
    example: 'Always make the innermost loop iterate over the **last** index (`a[i][j]` -> `j` inner) in C, C++, Java, and Python NumPy.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'row-major-vs-col-major-page-faults',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'In a **Two-Level Paging** system (e.g., 32-bit virtual address, 4 KB pages, 4-byte PTEs), if a memory access suffers a **TLB Miss** (but the page IS present in RAM—no page fault), how many **total physical RAM accesses** are required to read the requested data byte?',
    correctText: '**3 physical RAM accesses** (1 for Outer Page Directory + 1 for Inner Page Table + 1 for the actual Data byte)',
    correctNote: 'In general, an $L$-level page table requires $L + 1$ RAM accesses on a TLB miss (and still just **1 RAM access** on a TLB hit!).',
    distractors: [
      { text: '2 physical RAM accesses', whyWrong: '2 RAM accesses is for a 1-level (flat) page table; a 2-level page table requires walking 2 table levels plus the data access = 3.' },
      { text: '1 physical RAM access', whyWrong: '1 RAM access happens ONLY on a **TLB Hit**, not a TLB Miss.' },
      { text: '4 physical RAM accesses', whyWrong: '4 RAM accesses corresponds to a 3-level page table ($3 + 1 = 4$).' },
    ],
    explanation: 'On a TLB Miss with $L$-level paging: the hardware page-table walker accesses Level 1 (Outer Directory), Level 2 (Inner Page Table), ..., Level $L$, and finally fetches the actual data word from physical RAM = **$L + 1$ memory accesses**. For $L = 2$: $2 + 1 = 3$ RAM accesses.',
    conceptSummary: '$L$-level Page Table RAM accesses: TLB Hit = `1` RAM access; TLB Miss = `L + 1` RAM accesses.',
    example: 'On x86-64 (4-level paging), a TLB miss requires $4 + 1 = 5$ RAM accesses—making high TLB hit rates (99%+) indispensable!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'multilevel-paging-memory-accesses',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the difference between **Equal Allocation** and **Proportional Allocation** of physical frames among processes?',
    correctText: 'Equal Allocation divides $m$ frames evenly ($\\lfloor m/n \\rfloor$ frames per process); Proportional Allocation assigns frames proportional to each process’s size ($a_i = \\frac{s_i}{\\sum s_k} \\times m$)',
    correctNote: 'For example, with 64 free frames for a 10 KB process and a 127 KB process: Equal gives 32 each (wasting frames on the 10 KB process!), while Proportional gives ~5 and ~59 frames.',
    distractors: [
      { text: 'Equal Allocation gives every process 100% of physical RAM simultaneously', whyWrong: 'Physical frames are mutually exclusive (unless shared read-only), so $m$ frames split into $m/n$ each.' },
      { text: 'Proportional Allocation gives MORE frames to smaller processes and FEWER to larger processes', whyWrong: 'Proportional allocation gives larger allocations to larger processes ($a_i \\propto s_i$).' },
      { text: 'Both strategies guarantee zero page faults even with 1 frame per process', whyWrong: 'Every process still needs at least its architecture-minimum frames (and Working Set) to avoid thrashing.' },
    ],
    explanation: 'Splitting 62 frames equally between a tiny 10 KB utility and a huge 127 KB database wastes 21 frames on the tiny process while starving the database. Proportional allocation scales $a_i = \\frac{s_i}{S} \\times m$ (clamped above the architectural minimum per instruction).',
    conceptSummary: 'Equal Allocation $= m/n$; Proportional Allocation $= (s_i / \\sum s_j) \\times m$.',
    example: 'With $m=62$, $s_1=10$, $s_2=127$ ($S=137$): $a_1 \\approx (10/137)\\times 62 \\approx 4$ frames, $a_2 \\approx 57$ frames.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'equal-vs-proportional-frame-allocation',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is **Memory-Mapped Files (`mmap`)**, and why is it faster than repeated `read()`/`write()` system calls for large files?',
    correctText: 'Mapping a disk file directly into a process’s virtual address space so file I/O occurs via ordinary RAM pointer reads/writes (handled lazily by demand paging), avoiding repeated system calls and extra kernel-to-user buffer copies',
    correctNote: 'Two processes mapping the exact same file with `MAP_SHARED` also get ultra-fast shared-memory IPC automatically!',
    distractors: [
      { text: 'Formatting a hard drive to act as a CPU register file', whyWrong: 'Disks are mapped into virtual memory addresses, not CPU registers.' },
      { text: 'Copying an entire 10 GB file into RAM immediately before the first byte is read', whyWrong: '`mmap` uses Demand Paging, loading only the specific 4 KB pages actually touched!' },
      { text: 'Disabling virtual memory protection bits for all user files', whyWrong: '`mmap` strictly enforces page-level Read/Write/Execute permissions via the MMU.' },
    ],
    explanation: 'Traditional `read()`/`write()` invokes a kernel syscall every time and copies data from disk -> kernel page cache -> user buffer. `mmap()` maps the kernel page cache frames directly into the process’s page table so reads/writes happen at native RAM pointer speed.',
    conceptSummary: 'Memory-Mapped I/O (`mmap`) = File mapped into virtual address space -> Demand-paged pointer access, zero double-copy, easy shared memory.',
    example: 'Databases (SQLite, LMDB) and dynamic shared libraries (`.so`/`.dll`) use `mmap` extensively.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'memory-mapped-files-mmap',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'Why does **Virtual Memory** allow a computer with only **4 GB of physical RAM** to successfully execute a program whose virtual address space is **16 GB**?',
    correctText: 'Because only the actively needed subset of pages (the Working Set) resides in physical RAM frames at any instant, while the remaining pages stay on secondary storage (disk/swap) and are demand-paged as needed',
    correctNote: 'Virtual address space size is determined by CPU address width and swap/backing store, NOT limited by installed physical RAM.',
    distractors: [
      { text: 'Because the OS compresses 16 GB of binary code losslessly into 4 GB of RAM always', whyWrong: 'Arbitrary binary/media data cannot always be compressed 4:1; Virtual Memory works via Demand Paging backed by disk.' },
      { text: 'Because the CPU skips executing 75% of the program’s instructions', whyWrong: 'All executed instructions run faithfully; unused pages simply stay on disk until referenced.' },
      { text: 'Because Virtual Memory replaces RAM completely with CPU L1 cache', whyWrong: 'RAM acts as a cache for secondary disk backing store in Virtual Memory.' },
    ],
    explanation: 'Virtual Memory separates the user’s logical view of memory from physical RAM constraints. Using Demand Paging and Page Replacement backed by disk swap space, processes can address far more memory than physically installed RAM.',
    conceptSummary: 'Virtual Memory benefits: Programs > Physical RAM + Higher Multiprogramming + Faster startup (lazy load) + Easy page sharing.',
    example: 'On a 64-bit OS with 8 GB RAM, dozens of processes each see a huge private virtual address space.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'virtual-memory-larger-than-ram',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'In **Paging**, what determines the **minimum number of physical frames** that MUST be allocated to any single process so it can execute without getting stuck in an infinite page-fault loop on one instruction?',
    correctText: 'The **CPU Instruction Set Architecture (ISA)**—specifically the maximum number of distinct memory pages a single machine instruction (including instruction fetch + indirect operands) can reference simultaneously',
    correctNote: 'For example, if an instruction `MVC A, B` spans 2 pages and both operands `A` and `B` cross page boundaries (2 pages each), the architecture requires at least 6 frames just to finish 1 instruction!',
    distractors: [
      { text: 'Always strictly 1 frame on every CPU ever built', whyWrong: 'With 1 frame, an instruction copying from Page A to Page B would fault loading A, then evict A to load B, then fault reloading A forever!' },
      { text: 'Always equal to the total number of processes in the OS', whyWrong: 'Minimum frames per process is a hardware ISA constraint, not process count.' },
      { text: 'Always equal to 50% of total installed RAM', whyWrong: 'That would allow at most 2 processes in memory.' },
    ],
    explanation: 'Because a page fault restarts the faulting instruction from the beginning, all pages touched by that single instruction must fit in RAM simultaneously. Thus the minimum frame allocation is strictly bounded below by the CPU ISA (e.g., 2 frames for simple RISC load/store, up to 6–8 frames for CISC memory-to-memory instructions with indirection).',
    conceptSummary: 'Minimum frames per process = Determined by CPU ISA (max pages touched by 1 instruction); Maximum frames = Total physical RAM.',
    example: 'IBM 370 `MVC` (move characters) can touch up to 6 pages in 1 instruction (2 code + 2 src + 2 dst) -> min 6 frames!',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'min-frames-per-process-isa',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'Which of the following Page Replacement algorithms are **Stack Algorithms** (satisfying the Inclusion Property and therefore mathematically guaranteed to NEVER suffer Belady’s Anomaly)?',
    correctText: '**LRU (Least Recently Used)** and **Optimal (OPT)** (plus LFU/MFU in stack formulations; NOT FIFO or Random)',
    correctNote: 'In a Stack Algorithm, the set of pages held in $k$ frames is ALWAYS a subset of the pages held in $k + 1$ frames at every step $t$.',
    distractors: [
      { text: 'FIFO and Random Replacement', whyWrong: 'Neither FIFO nor Random satisfies the Inclusion Property—both CAN suffer Belady’s Anomaly!' },
      { text: 'FIFO and Optimal only', whyWrong: 'FIFO famously DOES suffer Belady’s Anomaly!' },
      { text: 'Second-Chance (Clock) and FIFO only', whyWrong: 'Second-Chance/Clock is a FIFO variant and CAN theoretically exhibit Belady’s Anomaly, whereas exact LRU and OPT never do.' },
    ],
    explanation: 'A replacement algorithm is a **Stack Algorithm** if, for any reference string and any step $t$, the memory contents with $k$ frames are always a subset of the memory contents with $k+1$ frames ($M(k, t) \\subseteq M(k+1, t)$). Both **Optimal** and **LRU** possess this property and therefore have monotonically non-increasing fault rates as frames increase.',
    conceptSummary: 'Stack Algorithms (Immune to Belady’s Anomaly): **Optimal (OPT)** and **LRU**. Non-Stack (Vulnerable): **FIFO**, Second-Chance, Random.',
    example: 'Under LRU, the top $k$ most recently used pages are ALWAYS a subset of the top $k+1$ most recently used pages!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'stack-algorithms-inclusion-property',
  },
  {
    subChapter: 'Memory Management & Virtual Memory',
    questionText: 'What is the **Hashed Page Table** technique commonly used to translate sparse **64-bit Virtual Addresses**?',
    correctText: 'The virtual page number is hashed into a hash table where each bucket holds a linked chain of `(Virtual Page#, Physical Frame#, Next)` entries to handle collisions compactly',
    correctNote: 'A 64-bit clustered variant stores multiple consecutive page mappings per bucket entry to optimize sparse address spaces.',
    distractors: [
      { text: 'Encrypting RAM contents with SHA-256 on every memory write', whyWrong: 'Hashing here indexes virtual page numbers for fast sparse lookup, not cryptographic encryption.' },
      { text: 'Allocating a single contiguous flat array of $2^{52}$ entries in RAM', whyWrong: 'A flat table for 64-bit addresses would require petabytes of RAM—which is precisely why Hashed or Multilevel Page Tables are used!' },
      { text: 'Replacing physical RAM with a relational SQL database', whyWrong: 'Hashed page tables are lightweight kernel/MMU lookup tables in RAM.' },
    ],
    explanation: 'For address spaces > 32 bits, flat page tables are impossibly large and even multilevel tables become deep (4–5 levels). Hashed Page Tables hash the virtual page number and walk a short collision chain (or Clustered Page Table holding 16 consecutive pages per node) to retrieve the physical frame.',
    conceptSummary: '3 Solutions for Huge Virtual Address Spaces: (1) Multilevel Paging (x86-64), (2) Hashed/Clustered Page Tables, (3) Inverted Page Tables.',
    example: 'If `hash(VPN)` maps to bucket 42, the MMU/OS scans the 1–2 entries in bucket 42 matching `VPN` to read `Frame#`.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'hashed-page-table-64bit',
  },

  // =========================================================================
  // 8. FILE & SECONDARY STORAGE MANAGEMENT (22 Questions)
  // =========================================================================
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'Compare the three classic **File Allocation Methods** on disk—**Contiguous**, **Linked**, and **Indexed**—regarding direct (random) access and external fragmentation:',
    correctText: 'Contiguous: fast sequential & direct access, suffers **External Fragmentation** & hard file growth; Linked: **no External Fragmentation**, sequential access only (slow random seek); Indexed: **no External Fragmentation** AND supports fast **Direct Access** via an Index Block',
    correctNote: 'UNIX/Linux inodes use a sophisticated **Multi-Level Indexed Allocation** scheme.',
    distractors: [
      { text: 'Linked Allocation supports $O(1)$ direct random access without traversing pointers', whyWrong: 'To reach block $k$ in Linked Allocation, you must follow $k$ disk-block pointers sequentially (unless cached in RAM via FAT).' },
      { text: 'Contiguous Allocation completely eliminates External Fragmentation', whyWrong: 'Contiguous Allocation suffers heavily from External Fragmentation and requires knowing file size in advance.' },
      { text: 'Indexed Allocation cannot access files randomly', whyWrong: 'Indexed Allocation’s signature strength is combining zero external fragmentation with fast direct random access!' },
    ],
    explanation: 'Contiguous allocation stores a file as `(start_block, length)`: fastest seeks, but external fragmentation and dynamic growth are painful. Linked allocation chains blocks via pointers: easy growth, zero external frag, poor random access & pointer vulnerability. Indexed allocation stores all block pointers in an Index Block: supports direct access without external fragmentation.',
    conceptSummary: 'Contiguous = Direct + Ext Frag | Linked = Sequential only, No Ext Frag (FAT caches links in RAM) | Indexed = Direct + No Ext Frag (UNIX Inode).',
    example: 'CD-ROM/DVD-ROM (write-once known sizes) use Contiguous; MS-DOS/USB sticks use FAT (Linked); Linux ext4 uses Inodes/Extents (Indexed).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'file-allocation-contiguous-linked-indexed',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'In a **UNIX Inode** structure with **10 Direct pointers**, **1 Single-Indirect pointer**, and **1 Double-Indirect pointer**, given a **Disk Block Size of 1 KB (1,024 bytes)** and **4-byte block pointers**, what is the **maximum number of data blocks** (and max file size in KB) addressable by one file?',
    correctText: `**${inodeBlocks.toLocaleString()} blocks** (${inodeBlocks.toLocaleString()} KB $\\approx$ 64.26 MB)`,
    correctNote: `Pointers per block $= 1024 / 4 = ${ptrsPerBlk}$. Direct $= 10$; Single Indirect $= ${ptrsPerBlk}$; Double Indirect $= ${ptrsPerBlk}^2 = 65{,}536$. Total $= 10 + 256 + 65{,}536 = ${inodeBlocks}$ blocks ($= ${inodeBlocks}$ KB)!`,
    distractors: [
      { text: '266 blocks (266 KB)', whyWrong: '266 counts only Direct (10) + Single Indirect (256), forgetting the Double Indirect pointer ($256^2 = 65,536$ blocks)!' },
      { text: '65,536 blocks (64 MB)', whyWrong: '65,536 counts ONLY the Double Indirect blocks, omitting the 10 Direct and 256 Single Indirect blocks.' },
      { text: '1,049,612 blocks (~1 GB)', whyWrong: 'That uses 1,024 pointers/block (4 KB block size), whereas here block size is **1 KB** (256 pointers/block).' },
    ],
    explanation: `Compute pointers per index block: $P = \\frac{1024\\text{ B}}{4\\text{ B}} = 256$ pointers.
- Direct blocks: $10$
- Single-Indirect blocks: $P = 256$
- Double-Indirect blocks: $P^2 = 256^2 = 65{,}536$
Total blocks $= 10 + 256 + 65{,}536 = ${inodeBlocks}$ blocks. Since each block is 1 KB, max file size $= ${inodeBlocks}$ KB $\\approx 64.26$ MB.`,
    conceptSummary: 'UNIX Inode Max Blocks $= D + P + P^2 + P^3$ where $P = \\lfloor \\text{BlockSize} / \\text{PointerSize} \\rfloor$.',
    example: 'Adding 1 Triple-Indirect pointer here would add $256^3 = 16,777,216$ blocks (+16 GB)!',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: BACH,
    priority: 'High',
    conceptTag: 'unix-inode-max-file-size-numerical',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'In UNIX/Linux file systems, what is the critical difference between a **Hard Link** (`ln file link`) and a **Symbolic (Soft) Link** (`ln -s file link`)?',
    correctText: 'A **Hard Link** is a directory entry pointing directly to the **same Inode number** (file survives until link count hits 0; cannot cross filesystems); a **Symbolic Link** has its own Inode storing the target’s **pathname string** (can cross filesystems & link directories, becomes a "dangling link" if target is deleted)',
    correctNote: 'Hard links share identical inode & permissions; deleting the original filename leaves data intact via the hard link!',
    distractors: [
      { text: 'Deleting the original file immediately destroys the data referenced by a Hard Link', whyWrong: 'Data blocks are freed ONLY when the inode’s reference (hard link) count drops to `0` and no process keeps it open.' },
      { text: 'Hard Links can span across different mounted partitions (e.g., `/home` to USB drive), whereas Symbolic Links cannot', whyWrong: 'This is reversed: Inode numbers are unique only within ONE filesystem, so Hard Links cannot cross partitions; Symbolic Links CAN!' },
      { text: 'Symbolic Links always share the exact same Inode number as the target file', whyWrong: 'A Symbolic Link allocates its OWN separate Inode (`l` file type) holding the path text.' },
    ],
    explanation: 'A Hard Link creates another directory name bound directly to the target’s Inode (incrementing `st_nlink`), so both names are equal peers. A Symbolic Link is a tiny special file storing a path string; if the original file is moved or deleted, the symlink breaks (dangling pointer), though symlinks work across filesystems and for directories.',
    conceptSummary: 'Hard Link = Same Inode, same FS, survives original delete; Soft/Symlink = Own Inode storing path, crosses FS/dirs, breaks if target deleted.',
    example: 'Check `ls -li`: Hard links show the EXACT same inode number; symlinks show `lrwxrwxrwx ... link -> target`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-hard-vs-soft-link',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'Which item is **NOT** stored inside a UNIX **Inode**?',
    correctText: 'The **Filename**',
    correctNote: 'Filenames are stored in **Directory entries** mapping `(Filename -> Inode#)`—which is precisely how multiple Hard Links (different filenames) can point to the exact same Inode!',
    distractors: [
      { text: 'File owner UID, group GID, and permission bits (`rwxr-xr-x`)', whyWrong: 'Ownership and permissions ARE stored in the Inode.' },
      { text: 'File size in bytes and timestamps (`atime`, `mtime`, `ctime`)', whyWrong: 'Size and timestamps ARE stored in the Inode.' },
      { text: 'Direct and Indirect disk block pointers and hard-link count', whyWrong: 'Block pointers and link count ARE core fields of the Inode.' },
    ],
    explanation: 'A classic UNIX exam question! A UNIX Inode stores all file metadata (mode/permissions, UID/GID, size, timestamps, link count, block pointers)—EXCEPT the **Filename**, which lives exclusively in the parent Directory’s `(name, inode#)` table.',
    conceptSummary: 'UNIX Inode stores metadata + block pointers, NEVER the filename (Directory stores `Filename -> Inode#`).',
    example: 'Renaming a file (`mv a.txt b.txt`) in the same directory updates ONLY the directory entry, leaving the Inode and data untouched!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: BACH,
    priority: 'High',
    conceptTag: 'unix-inode-no-filename',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'In **Disk Scheduling**, consider a disk with 200 cylinders (`0–199`), request queue **`98, 183, 37, 122, 14, 124, 65, 67`**, and initial head position at cylinder **`53`**. What is the **Total Head Movement** under **FCFS**?',
    correctText: `**${diskFCFS} cylinders**`,
    correctNote: `Verified path: $|53-98| + |98-183| + |183-37| + |37-122| + |122-14| + |14-124| + |124-65| + |65-67| = 45+85+146+85+108+110+59+2 = ${diskFCFS}$.`,
    distractors: [
      { text: '236 cylinders', whyWrong: '236 cylinders is the **SSTF** (and SCAN-toward-0) head movement, NOT FCFS.' },
      { text: '382 cylinders', whyWrong: '382 cylinders is **C-SCAN** (moving upward), NOT FCFS.' },
      { text: '595 cylinders', whyWrong: '595 forgets the initial move from head `53` to the first request `98` (`+45`).' },
    ],
    explanation: `FCFS services requests strictly in arrival order starting at cylinder 53:
$|53-98| = 45$, $|98-183| = 85$, $|183-37| = 146$, $|37-122| = 85$, $|122-14| = 108$, $|14-124| = 110$, $|124-65| = 59$, $|65-67| = 2$.
Sum $= 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = ${diskFCFS}$ cylinders! Notice the wild back-and-forth swings (183 → 37 → 122 → 14 → 124).`,
    conceptSummary: 'Disk FCFS = Fair, zero starvation, but huge wild head swings ($640$ cylinders on the Silberschatz benchmark).',
    example: 'Simply switching from FCFS (640) to SSTF (236) slashes seek distance by more than 63%!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'disk-fcfs-numerical',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'For the same disk request queue **`98, 183, 37, 122, 14, 124, 65, 67`** with initial head at **`53`** (cylinders `0–199`), what is the **Total Head Movement** under **SSTF (Shortest Seek Time First)**?',
    correctText: `**${diskSSTF} cylinders**`,
    correctNote: `Greedy nearest-cylinder order: \`53 → 65 (12) → 67 (2) → 37 (30) → 14 (23) → 98 (84) → 122 (24) → 124 (2) → 183 (59)\` = ${diskSSTF} cylinders!`,
    distractors: [
      { text: '208 cylinders', whyWrong: '208 would be the optimal non-greedy path going `53→37→14→65→67→98→122→124→183` (`39+169=208`); SSTF greedily chooses `65` (dist 12) over `37` (dist 16) first, yielding **236**!' },
      { text: '640 cylinders', whyWrong: '640 cylinders is FCFS, not SSTF.' },
      { text: '299 cylinders', whyWrong: '299 cylinders is LOOK (moving upward), not SSTF.' },
    ],
    explanation: `SSTF always picks the unserved cylinder closest to the current head position:
\`53 → 65 (+12) → 67 (+2) → 37 (+30) → 14 (+23) → 98 (+84) → 122 (+24) → 124 (+2) → 183 (+59)\`.
Total $= (67-53) + (67-14) + (183-14) = 14 + 53 + 169 = ${diskSSTF}$ cylinders!
Note: SSTF is greedy (not always globally optimal—208 beats 236!) and can cause **Starvation** of distant tracks.`,
    conceptSummary: 'SSTF = Greedy shortest seek from current head (236 on classic queue); fast, NOT always globally optimal, CAN cause Starvation!',
    example: 'SSTF is essentially SJF applied to disk scheduling, inheriting SJF’s starvation risk for far-away cylinders.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'disk-sstf-numerical',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'For the disk queue **`98, 183, 37, 122, 14, 124, 65, 67`** (cylinders `0–199`), initial head at **`53`** moving **DOWNWARD toward cylinder 0**, what is the **Total Head Movement** under **SCAN (Elevator Algorithm)**?',
    correctText: `**${diskSCANDown} cylinders**`,
    correctNote: `SCAN sweeps all the way to cylinder **0** before reversing: \`53 → 37 → 14 → 0\` (53) + \`0 → 65 → 67 → 98 → 122 → 124 → 183\` (183) = $53 + 183 = ${diskSCANDown}$ cylinders.`,
    distractors: [
      { text: '208 cylinders', whyWrong: '208 stops at cylinder `14` instead of going to the disk boundary `0` — that is **LOOK**, NOT **SCAN**!' },
      { text: '331 cylinders', whyWrong: '331 cylinders is SCAN moving **UPWARD** toward cylinder 199 (`(199-53) + (199-14) = 146 + 185 = 331`), not downward toward 0.' },
      { text: '382 cylinders', whyWrong: '382 cylinders is **C-SCAN** moving upward.' },
    ],
    explanation: `Under **SCAN (Elevator)** moving toward 0:
1. Downward sweep to boundary 0: \`53 → 37 → 14 → 0\` = $53 - 0 = 53$ cylinders.
2. Reverse upward sweep to highest request 183: \`0 → 65 → 67 → 98 → 122 → 124 → 183\` = $183 - 0 = 183$ cylinders.
Total $= 53 + 183 = ${diskSCANDown}$ cylinders.`,
    conceptSummary: 'SCAN goes ALL the way to disk end (`0` or `199`) before reversing; LOOK reverses immediately at the last request (`14` or `183`).',
    example: 'SCAN moving upward toward 199 on the same queue gives $(199-53) + (199-14) = 331$ cylinders.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'disk-scan-numerical',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'For the disk queue **`98, 183, 37, 122, 14, 124, 65, 67`** (cylinders `0–199`), initial head at **`53`** moving **UPWARD toward cylinder 199**, what is the **Total Head Movement** under **C-SCAN** (counting the full return jump `199 → 0` per Silberschatz) vs **C-LOOK** (counting jump `183 → 14`)?',
    correctText: `C-SCAN = **${diskCSCAN} cylinders**, C-LOOK = **${diskCLOOK} cylinders**`,
    correctNote: `C-SCAN: \`(199-53) + (199-0) + (37-0) = 146 + 199 + 37 = ${diskCSCAN}\`; C-LOOK: \`(183-53) + (183-14) + (37-14) = 130 + 169 + 23 = ${diskCLOOK}\`.`,
    distractors: [
      { text: 'C-SCAN = 331 cylinders, C-LOOK = 299 cylinders', whyWrong: '331 and 299 are **SCAN** (up) and **LOOK** (up), NOT Circular C-SCAN / C-LOOK!' },
      { text: 'C-SCAN = 183 cylinders, C-LOOK = 153 cylinders', whyWrong: '183 and 153 omit the return sweep (`199->0` / `183->14`) from total head movement.' },
      { text: 'C-SCAN = 322 cylinders, C-LOOK = 382 cylinders', whyWrong: 'This swaps C-SCAN (382, goes to endpoints 199 & 0) and C-LOOK (322, stops at min/max requests 14 & 183).' },
    ],
    explanation: `Moving upward toward 199:
- **C-SCAN**: \`53 → 65 → 67 → 98 → 122 → 124 → 183 → 199\` ($146$) + jump \`199 → 0\` ($199$) + \`0 → 14 → 37\` ($37$) = **${diskCSCAN} cylinders**.
- **C-LOOK**: \`53 → 65 → ... → 183\` ($130$) + jump \`183 → 14\` ($169$) + \`14 → 37\` ($23$) = **${diskCLOOK} cylinders**.
C-SCAN/C-LOOK provide **more uniform waiting times** than SCAN/LOOK by servicing requests strictly in one direction!`,
    conceptSummary: 'C-SCAN/C-LOOK = One-way circular sweep -> More uniform wait times than SCAN/LOOK (which favor middle cylinders).',
    example: `Compare moving-up totals on the same queue: LOOK = ${diskLOOKUp} < C-LOOK = ${diskCLOOK} < SCAN = ${diskSCANUp} < C-SCAN = ${diskCSCAN}.`,
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'disk-cscan-clook-numerical',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'A hard disk rotates at **7,200 RPM** (revolutions per minute). What is its **Average Rotational Latency** in milliseconds?',
    correctText: '**4.17 ms** (one-half of a full 8.33 ms rotation)',
    correctNote: '7,200 RPM = 120 rotations/sec -> 1 full rotation $= 1000 / 120 = 8.333$ ms -> Average rotational latency $= \\frac{1}{2} \\times 8.333 \\approx 4.17$ ms!',
    distractors: [
      { text: '8.33 ms', whyWrong: '8.33 ms is the **full** (worst-case) rotation time; Average Rotational Latency is strictly **HALF** a rotation!' },
      { text: '2.08 ms', whyWrong: '2.08 ms is a quarter rotation (or avg latency of a 14,400 RPM drive).' },
      { text: '12.00 ms', whyWrong: '12 ms corresponds to a slower 2,500 RPM drive.' },
    ],
    explanation: 'Formula: $\\text{Full Rotation Time} = \\frac{60\\text{ sec}}{\\text{RPM}} = \\frac{60{,}000\\text{ ms}}{7200} = 8.333$ ms. On average, the target sector is half a revolution away from the read/write head: $\\text{Avg Rotational Latency} = \\frac{1}{2} \\times 8.333\\text{ ms} \\approx 4.17$ ms.',
    conceptSummary: 'Disk Access Time = Seek Time + Avg Rotational Latency ($\\frac{1}{2} \\times \\frac{60{,}000}{\\text{RPM}}$ ms) + Transfer Time.',
    example: 'For a 6,000 RPM disk: 1 rotation = 10 ms -> Avg Rotational Latency = 5 ms; for 15,000 RPM -> 2 ms.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'disk-rotational-latency-numerical',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'Compare **RAID 0**, **RAID 1**, **RAID 5**, and **RAID 6** regarding redundancy (fault tolerance) and minimum number of disks required:',
    correctText: 'RAID 0: Striping, **0** disk fault tolerance (min 2); RAID 1: Mirroring, **1** disk/pair (min 2); RAID 5: Block Striping + Distributed Parity, **1** disk (min 3); RAID 6: Dual Distributed Parity, **2** simultaneous disks (min 4)',
    correctNote: 'RAID 0 maximizes speed & capacity (100% usable) with ZERO redundancy—losing 1 disk loses ALL data!',
    distractors: [
      { text: 'RAID 0 tolerates 1 disk failure via mirroring, whereas RAID 1 provides zero redundancy', whyWrong: 'This completely swaps RAID 0 (Striping, NO redundancy) and RAID 1 (Mirroring, 50% usable, 1 failure).' },
      { text: 'RAID 5 uses a single dedicated parity disk causing a write bottleneck (min 2 disks)', whyWrong: 'A single dedicated parity disk is **RAID 4**; **RAID 5** distributes parity across ALL disks (min 3 disks)!' },
      { text: 'RAID 6 tolerates only 1 disk failure just like RAID 5', whyWrong: 'RAID 6 uses P+Q dual parity specifically to survive **2 simultaneous disk failures** (min 4 disks).' },
    ],
    explanation: 'RAID (Redundant Array of Independent Disks) levels: RAID 0 (striping, no redundancy, min 2), RAID 1 (mirroring, 50% capacity, min 2), RAID 4 (block striping + 1 dedicated parity disk, min 3), RAID 5 (block striping + distributed parity, $(N-1)/N$ usable, survives 1 failure, min 3), RAID 6 (dual parity, $(N-2)/N$ usable, survives 2 failures, min 4), RAID 10 (mirrored stripes, min 4).',
    conceptSummary: 'RAID Cheat Sheet: R0=Stripe(0 fail, min 2) | R1=Mirror(1 fail, min 2) | R5=Dist Parity(1 fail, min 3) | R6=Dual Parity(2 fail, min 4).',
    example: 'With five 2 TB drives: RAID 0 = 10 TB, RAID 5 = 8 TB (1 parity), RAID 6 = 6 TB (2 parity).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'raid-levels-0-1-5-6',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is the **Bit Vector (Bitmap)** Free-Space Management method on disk, and how large is the bitmap for a **1 TB ($2^{40}$ B)** disk with **4 KB ($2^{12}$ B)** blocks?',
    correctText: '1 bit per disk block (`1` = free or `0` = allocated, depending on convention); for $2^{40}/2^{12} = 2^{28}$ blocks, the bitmap needs $2^{28}\\text{ bits} = 2^{25}\\text{ bytes} =$ **32 MB**',
    correctNote: 'Bitmaps make finding $n$ contiguous free blocks super fast using CPU bit-scan instructions, and easily fit in RAM!',
    distractors: [
      { text: '256 MB', whyWrong: '256 MB is $2^{28}$ **bytes** (forgetting to divide $2^{28}$ bits by 8 bits/byte!).' },
      { text: '4 MB', whyWrong: '$2^{28}\\text{ bits} / 8 = 2^{25}\\text{ B} = 32\\text{ MB}$, not 4 MB.' },
      { text: '1 GB', whyWrong: '1 GB would require 32 bits (4 bytes) per block instead of 1 bit per block.' },
    ],
    explanation: 'Total disk blocks $= \\frac{1\\text{ TB}}{4\\text{ KB}} = \\frac{2^{40}}{2^{12}} = 2^{28}$ blocks. Since a Bit Vector uses exactly 1 bit per block: $\\text{Bitmap Size} = 2^{28}\\text{ bits} = \\frac{2^{28}}{2^3}\\text{ bytes} = 2^{25}\\text{ B} = 32\\text{ MB}$.',
    conceptSummary: 'Free-Space Management: Bitmap (1 bit/block -> $\\text{Blocks}/8$ bytes), Free Linked List, Grouping, Counting (extents).',
    example: 'If disk = 16 GB ($2^{34}$ B) and block = 4 KB ($2^{12}$ B): $2^{22}$ bits = 512 KB bitmap.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'free-space-bitmap-size-numerical',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'Compare the five standard **Directory Structures** in OS File Systems: why does an **Acyclic-Graph Directory** forbid directory hard-link cycles unless garbage collection is used?',
    correctText: 'An Acyclic-Graph Directory allows shared files/subdirectories (via links) while preventing infinite traversal loops (in `find`/`du`/backup) and circular reference counts that leak unreferenced cycles',
    correctNote: 'A **General Graph Directory** allows cycles, requiring cycle-detection during search and mark-and-sweep garbage collection for deletion!',
    distractors: [
      { text: 'Single-Level Directories allow two different users to create files with the same name `notes.txt`', whyWrong: 'Single-Level Directories suffer from the **naming problem**—all files share one flat namespace, so duplicate names collide!' },
      { text: 'Tree-Structured Directories allow files to be shared cleanly via multiple parent links without graphs', whyWrong: 'A strict Tree forbids sharing (every file has strictly 1 parent); sharing creates an **Acyclic Graph**!' },
      { text: 'Two-Level Directories allow arbitrarily nested subdirectories inside user directories', whyWrong: 'Two-Level (MFD + per-user UFD) isolates users from each other but forbids nested subdirectories (Tree-Structured adds nesting).' },
    ],
    explanation: 'Directory evolution: (1) Single-Level (name collisions), (2) Two-Level (MFD + UFD per user, no subdirs), (3) Tree-Structured (nested subdirs, no sharing), (4) Acyclic-Graph (sharing via links, no cycles), (5) General Graph (cycles allowed -> needs cycle avoidance & garbage collection).',
    conceptSummary: 'Single -> Two-Level -> Tree (nesting) -> Acyclic Graph (sharing, no loops) -> General Graph (cycles -> needs GC).',
    example: 'UNIX forbids `ln` hard links on directories specifically to keep the directory link structure an Acyclic Graph (preventing infinite loops).',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'directory-structures-acyclic-graph',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is a **Journaling File System** (such as Linux `ext4`, XFS, or Windows `NTFS`), and what critical problem does it solve?',
    correctText: 'It records metadata/data updates sequentially into a circular **Write-Ahead Log (Journal)** BEFORE applying them to main filesystem structures, enabling ultra-fast crash recovery after sudden power loss without scanning the entire multi-terabyte disk (`fsck`)',
    correctNote: 'Just like database WAL (Write-Ahead Logging), committed journal transactions are replayed on reboot and incomplete ones are discarded, guaranteeing structural consistency.',
    distractors: [
      { text: 'It automatically saves a daily diary of every website the user visited', whyWrong: 'Journaling logs filesystem metadata transactions for crash consistency, not web browsing history.' },
      { text: 'It doubles usable disk capacity by compressing all free sectors', whyWrong: 'Journaling actually reserves a small portion of disk space for the transaction log to guarantee reliability.' },
      { text: 'It eliminates the need for disk block pointers or inodes', whyWrong: 'Journaling works alongside inodes (ext4) or MFT records (NTFS).' },
    ],
    explanation: 'In non-journaling filesystems (like FAT32 or legacy `ext2`), a power outage midway through creating a file (updating bitmap, inode, and directory separately) leaves the disk corrupted, requiring a slow full-disk `fsck`. Journaling filesystems write changes atomically to a log first, recovering cleanly in seconds.',
    conceptSummary: 'Journaling FS (`ext4`, `NTFS`, `XFS`, `APFS`) = Write-Ahead Log for atomic metadata updates -> instant crash consistency.',
    example: 'Unplugging power on `ext2` triggers a 20-minute `fsck`; on `ext4`, replaying the journal completes in < 1 second.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'journaling-filesystem',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is the role of the **VFS (Virtual File System)** layer in UNIX/Linux operating systems?',
    correctText: 'An object-oriented kernel abstraction layer that exposes a uniform POSIX file API (`open`, `read`, `write`, `close`) across heterogeneous underlying filesystems (`ext4`, `NTFS`, `FAT32`, `NFS`, `/proc`) simultaneously',
    correctNote: 'VFS defines four key kernel abstractions: `superblock`, `inode`, `dentry` (directory entry), and `file` objects.',
    distractors: [
      { text: 'A RAM-only temporary file that vanishes when the text editor closes', whyWrong: 'That is `tmpfs` (one specific filesystem plugged into VFS), not the VFS architecture itself.' },
      { text: 'A hardware RAID controller chip inside an SSD', whyWrong: 'VFS is a pure OS kernel software abstraction layer.' },
      { text: 'A Windows-only utility for defragmenting floppy disks', whyWrong: 'VFS originated in SunOS/UNIX and is the backbone of Linux’s multi-filesystem architecture.' },
    ],
    explanation: 'Thanks to VFS, a user program invokes the exact same `read()` syscall whether reading a local `ext4` SSD file, a `FAT32` USB stick, a remote `NFS` network share, or a virtual `/proc` kernel file—VFS dispatches through filesystem-specific function-pointer tables (`vnodes`).',
    conceptSummary: 'VFS = Unified OS abstraction layer enabling seamless mounting and access across `ext4`, `FAT32`, `NTFS`, `NFS`, `procfs`.',
    example: 'Running `cp /mnt/usb_fat32/doc.pdf /home/ext4/doc.pdf` works seamlessly because VFS abstracts both filesystems.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'virtual-file-system-vfs',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'How does the **FAT (File Allocation Table)** file system improve upon basic on-disk **Linked Allocation**?',
    correctText: 'It pulls all next-block pointers OUT of individual data blocks into a single contiguous **Table at the start of the volume** (cached in RAM), turning slow disk-hopping random access into fast in-memory pointer chasing!',
    correctNote: 'However, if the FAT table is not cached in RAM, random seeks still incur extra disk seeks back to track 0.',
    distractors: [
      { text: 'FAT eliminates block pointers entirely and requires every file to be strictly contiguous', whyWrong: 'FAT is fundamentally a **Linked Allocation** variation where the chain of clusters lives in the FAT table.' },
      { text: 'FAT32 supports individual files up to 16 Terabytes and built-in POSIX ACL permissions', whyWrong: 'FAT32’s 32-bit file-size field caps single files strictly at **4 GB − 1 byte** and lacks native POSIX/NTFS ACL security!' },
      { text: 'FAT stores a separate B+ tree inside every sector', whyWrong: 'FAT is a flat array indexed by cluster number.' },
    ],
    explanation: 'In basic Linked Allocation, jumping to byte 50,000 requires reading every preceding disk block just to find the next pointer. FAT consolidates all cluster links into one table (`FAT[cluster] -> next_cluster` or `EOF`) that fits in RAM, making random seeks dramatically faster.',
    conceptSummary: 'FAT = Linked Allocation pointers centralized in 1 table (cached in RAM); FAT32 max single file size = **4 GB**.',
    example: 'Trying to copy a 5 GB ISO image onto a FAT32 USB drive fails because FAT32’s max single-file limit is $2^{32} - 1 \\approx 4$ GB.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fat-linked-allocation-4gb-limit',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What are the three components of **Disk Access Time** on a traditional rotating Hard Disk Drive (HDD), and which one usually dominates?',
    correctText: '**Seek Time** (moving head arm to target cylinder — typically **dominant**, ~3–12 ms) + **Rotational Latency** (waiting for sector to spin under head) + **Transfer Time** (reading/writing bytes)',
    correctNote: 'Note that Solid-State Drives (SSDs) have NO moving platters or mechanical arm, eliminating Seek Time and Rotational Latency entirely!',
    distractors: [
      { text: 'Transfer Time is always 100× larger than Seek Time for a single 4 KB random block', whyWrong: 'For a single 4 KB block at 100 MB/s, transfer time is only 0.04 ms, whereas mechanical Seek Time is ~5–10 ms (200× larger!).' },
      { text: 'Compilation Time + Linking Time + Loading Time', whyWrong: 'Those are program build steps, not disk I/O timings.' },
      { text: 'TLB Lookup + Context Switch + Interrupt Vector', whyWrong: 'Those are CPU/MMU latencies, not mechanical HDD access components.' },
    ],
    explanation: 'On an HDD, total I/O time = Controller overhead + **Seek Time** (mechanical arm motion across cylinders — dominant!) + **Rotational Latency** (avg 1/2 rotation) + **Transfer Time** (`bytes / transfer_rate`). Disk scheduling algorithms (SSTF, SCAN, C-SCAN) focus on minimizing Seek Time.',
    conceptSummary: 'HDD Access Time = Seek Time (dominant) + Rotational Latency + Transfer Time. SSDs eliminate mechanical Seek & Rotation.',
    example: 'Seek = 8 ms, Avg Rotation = 4.17 ms, Transfer (4 KB) = 0.04 ms -> Total $\\approx 12.21$ ms (Seek is 65%!).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'hdd-access-time-components',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'Why are **Flash-based SSDs** (Solid-State Drives) managed by an internal **FTL (Flash Translation Layer)** performing **Wear Leveling** and **Garbage Collection**?',
    correctText: 'Because NAND flash blocks **cannot be overwritten in-place** (an entire erase block must be erased first) and each flash cell has a **finite erase-cycle lifespan**, so FTL remaps logical sectors evenly across physical blocks',
    correctNote: 'The OS `TRIM` command informs the SSD’s FTL which blocks were deleted so background garbage collection stays fast.',
    distractors: [
      { text: 'Because SSDs have spinning magnetic platters that require SCAN elevator head scheduling', whyWrong: 'SSDs have zero mechanical platters or heads; FCFS/NOOP/BFQ replaces elevator head seeking on SSDs.' },
      { text: 'Because SSDs lose all stored data the instant power is turned off', whyWrong: 'NAND flash is **non-volatile** storage.' },
      { text: 'Because FTL converts NTFS files into FAT12 automatically', whyWrong: 'FTL maps Logical Block Addresses (LBAs) to physical NAND flash pages completely transparently below the filesystem.' },
    ],
    explanation: 'NAND Flash reads/writes in small pages (e.g., 4–16 KB) but erases only in huge blocks (e.g., 2–8 MB) and wears out after finite Program/Erase (P/E) cycles. The FTL writes updates to fresh pages (copy-on-write), spreads writes evenly (**Wear Leveling**), and reclaims stale blocks via Garbage Collection.',
    conceptSummary: 'SSD FTL: No in-place overwrite (erase whole block) + finite P/E cycles -> Needs Wear Leveling, Garbage Collection, and `TRIM`.',
    example: 'Traditional disk defragmentation should NEVER be run on an SSD because moving blocks wastes finite P/E wear cycles with zero seek benefit!',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'ssd-ftl-wear-leveling',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is the **Open-File Table** architecture in UNIX/Linux when two independent processes open the same file vs when a parent opens a file and calls `fork()`?',
    correctText: 'The OS maintains a **Per-Process Open-File Table** (file descriptors `0,1,2,...`) pointing to a **System-Wide Open-File Table** (storing current file offset & access mode), which points to the **In-Memory Inode Table**; `fork()` causes parent & child to **share the same System-Wide entry (shared offset)**, whereas two independent `open()` calls get separate offsets!',
    correctNote: 'Sharing the System-Wide Open-File entry after `fork()` is why parent and child writing to `stdout` (`fd=1`) append cleanly without overwriting each other!',
    distractors: [
      { text: 'All processes share only one global file offset even when calling `open()` independently', whyWrong: 'If independent `open()` calls shared one offset, Process B reading a shared log file would corrupt Process A’s read position!' },
      { text: 'UNIX maintains only a single table storing filenames directly inside CPU registers', whyWrong: 'UNIX uses the classic 3-level table hierarchy: Per-Process FD Table -> System-Wide File Table -> In-Core Inode Table.' },
      { text: 'File descriptors `0`, `1`, and `2` represent Disk 0, Disk 1, and Disk 2', whyWrong: '`0` = `stdin`, `1` = `stdout`, `2` = `stderr`.' },
    ],
    explanation: 'UNIX’s 3-tier open-file architecture cleanly separates per-process descriptors (`fd`), per-open-session cursor offsets (System-Wide Open-File Table), and per-file metadata (In-Core Inode Table with open count).',
    conceptSummary: 'UNIX 3 Open-File Tables: Per-Process FD -> System-Wide File Table (offset) -> In-Core Inode Table (metadata).',
    example: 'Independent `open()` -> separate offsets; `fork()` or `dup()` -> shared System-Wide entry (shared cursor offset).',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: BACH,
    priority: 'Medium',
    conceptTag: 'unix-open-file-tables',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is **Disk Formatting**: specifically, how does **Low-Level (Physical) Formatting** differ from **Logical (High-Level) Formatting**?',
    correctText: 'Low-Level Formatting divides raw platters into numbered **Sectors** (header, data area, ECC trailer — typically done at the factory); Logical Formatting writes an initial **File System** (Superblock, FAT/Inode tables, root directory, free-space map) onto a partition',
    correctNote: 'Partitioning (creating MBR/GPT logical volumes) happens *between* Low-Level Formatting and Logical Formatting.',
    distractors: [
      { text: 'Low-Level Formatting installs Windows/Linux while Logical Formatting paints magnetic oxide on the platter', whyWrong: 'This completely confuses physical sector layout, filesystem creation, and OS installation.' },
      { text: 'Logical Formatting permanently destroys bad sectors by melting them', whyWrong: 'Bad-sector sparing/remapping is handled by the disk controller during low-level formatting or S.M.A.R.T. reallocation.' },
      { text: 'Low-Level Formatting and Logical Formatting are identical synonyms', whyWrong: 'Low-level creates physical sectors/ECC; Logical creates OS filesystem structures like `ext4` or `NTFS`.' },
    ],
    explanation: 'Preparing a brand-new disk follows 3 steps: (1) **Low-Level (Physical) Formatting** (creates sector headers, 512B/4KB data fields, ECC), (2) **Partitioning** (divides disk into cylinder groups via MBR/GPT), and (3) **Logical (High-Level) Formatting** (`mkfs` — lays down filesystem structures).',
    conceptSummary: 'Disk Prep Steps: Low-Level Format (sectors + ECC) -> Partitioning (MBR/GPT) -> Logical Format (`mkfs`: NTFS/ext4/FAT).',
    example: 'Running `mkfs.ext4 /dev/sda1` performs Logical Formatting on partition 1.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'low-level-vs-logical-formatting',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is **RAID 10 (RAID 1+0)** vs **RAID 01 (RAID 0+1)**, and why is **RAID 10** strictly preferred for reliability?',
    correctText: 'RAID 10 is a **Stripe of Mirrors** (survives multiple disk failures as long as NO single mirrored pair loses both disks); RAID 01 is a **Mirror of Stripes** (losing 1 disk in Stripe A and 1 disk in Stripe B destroys the entire array!)',
    correctNote: 'With 4 disks: RAID 10 survives 2 out of 3 possible 2-disk failure combinations (67%), while RAID 01 survives only 1 out of 3 (33%)—and RAID 10 rebuilds only 1 disk instead of an entire stripe!',
    distractors: [
      { text: 'RAID 10 uses 10 parity disks whereas RAID 01 uses only 1 disk', whyWrong: 'Both RAID 10 and RAID 01 combine Mirroring (RAID 1) and Striping (RAID 0) with a minimum of 4 disks and zero parity math.' },
      { text: 'RAID 01 is always more fault-tolerant than RAID 10', whyWrong: 'RAID 10 is mathematically more fault-tolerant and recovers much faster than RAID 01.' },
      { text: 'RAID 10 requires no mirroring and gives 100% usable capacity', whyWrong: 'Mirroring halves usable capacity to 50% in both RAID 10 and RAID 01.' },
    ],
    explanation: 'In RAID 10 (Stripe of Mirrors), each pair `(D1,D2)` and `(D3,D4)` is mirrored independently and then striped. If D1 fails, only D2 is needed to rebuild D1, and either D3 or D4 can fail simultaneously without data loss! In RAID 01, losing D1 degrades the entire left stripe, making any failure in the right stripe fatal.',
    conceptSummary: 'RAID 10 (Stripe of Mirrors) > RAID 01 (Mirror of Stripes): higher multi-disk survival + faster single-disk rebuild (min 4 disks, 50% capacity).',
    example: 'High-performance OLTP databases favor RAID 10 because it avoids RAID 5/6 parity-write penalty while staying highly resilient.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'raid10-vs-raid01',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'Which **File Access Method** allows an application to jump immediately to record number $N$ in $O(1)$ time without reading records $1 \\dots N-1$?',
    correctText: 'Direct (Relative / Random) Access',
    correctNote: 'Direct access models a file as a numbered sequence of fixed-length logical blocks/records accessed via `read(n)` / `seek(offset)`.',
    distractors: [
      { text: 'Sequential Access', whyWrong: 'Sequential access processes records strictly one after another from beginning to end (like magnetic tape).' },
      { text: 'LIFO Stack Access', whyWrong: 'LIFO stack is an in-memory data structure, not a standard OS file access method.' },
      { text: 'Spooling Access', whyWrong: 'Spooling buffers slow peripheral I/O, not direct record access.' },
    ],
    explanation: 'Operating systems support three primary file access models: (1) **Sequential Access** (tape model: `read_next`, `write_next`, `rewind`), (2) **Direct / Relative Access** (disk model: jump directly to block `n` via `lseek()`), and (3) **Indexed Access** (maintains a key index built atop Direct Access, e.g., ISAM / B+ Trees).',
    conceptSummary: 'File Access Methods: Sequential (linear tape-style) | Direct/Random (`lseek` to block $n$) | Indexed (key lookup -> direct block).',
    example: 'Database engines rely on Direct Access (`pread`/`lseek`) to fetch arbitrary B+ tree pages in 1 I/O.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'file-access-methods',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'In **Free-Space Management**, how does the **Counting** method save space compared to a simple Free Linked List when files are allocated/freed contiguously?',
    correctText: 'Instead of listing every single free block individually, it stores pairs `(starting_free_block_address, count_of_contiguous_free_blocks)` (extents)',
    correctNote: 'Because blocks are frequently allocated and freed in contiguous runs, a single `(start, length)` entry can represent thousands of free blocks!',
    distractors: [
      { text: 'It only stores the total integer count of free blocks without any block addresses', whyWrong: 'Without starting addresses, the OS would not know *which* disk blocks are free!' },
      { text: 'It uses 1 byte per bit on the hard drive', whyWrong: 'Using 1 bit per block is a **Bitmap**, not Counting.' },
      { text: 'It chains every single free block with individual pointers across the entire disk', whyWrong: 'That is the basic Free Linked List, which Counting specifically improves upon.' },
    ],
    explanation: 'Silberschatz lists 4 Free-Space Management techniques: (1) **Bit Vector/Bitmap**, (2) **Linked List** (chains individual free blocks), (3) **Grouping** (stores $n-1$ free block addresses inside the 1st free block, last pointer to next group), and (4) **Counting** (stores `(start_address, contiguous_count)` extents — ideal for modern extent-based filesystems like `ext4` and `NTFS`).',
    conceptSummary: 'Counting Free-Space = stores `(start_block, count)` contiguous runs (extents), dramatically shrinking the free-space list.',
    example: 'Free blocks `100..599` take 1 compact entry `(100, 500)` instead of 500 separate linked-list nodes!',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'free-space-counting-extents',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is **Write-Through** vs **Write-Back** caching in the OS Disk Buffer Cache?',
    correctText: '**Write-Through** writes modified blocks immediately to disk (high crash safety, slower writes); **Write-Back** marks dirty blocks in RAM and flushes them lazily later (faster writes via coalescing, higher data-loss risk on sudden power failure unless synced)',
    correctNote: 'Linux `fsync()` forces dirty Write-Back pages for a file to be flushed immediately to non-volatile disk!',
    distractors: [
      { text: 'Write-Back writes to disk immediately on every byte, whereas Write-Through never writes to disk', whyWrong: 'This completely swaps Write-Through and Write-Back.' },
      { text: 'Write-Through works only on Read-Only CD-ROMs', whyWrong: 'Write policies apply specifically to writable storage devices.' },
      { text: 'Write-Back guarantees zero data loss if power fails before flushing', whyWrong: 'Unflushed dirty data in volatile RAM is lost on sudden power loss under Write-Back.' },
    ],
    explanation: 'In Write-Through caching, every write completes on disk before returning—safe but slow. In Write-Back caching (default in Linux/Windows for performance), writes update RAM cache pages (marking them dirty) and return immediately; a background daemon flushes dirty pages periodically (or on `sync`/`fsync`).',
    conceptSummary: 'Write-Through = Immediate disk write (safer, slower); Write-Back = Deferred disk flush (faster, coalesces writes, use `fsync()` for durability).',
    example: 'Databases call `fsync()` after writing a transaction commit record to bypass Write-Back volatility.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'buffer-cache-write-through-back',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'What is the **Superblock** in a UNIX/Linux filesystem (like `ext2`/`ext3`/`ext4`)?',
    correctText: 'The master metadata block describing the entire filesystem’s layout—including total blocks, block size, free block/inode counts, magic number, mount status, and location of inode tables',
    correctNote: 'Because corrupting the Superblock would render the whole partition unreadable, `ext4` stores multiple backup copies of the Superblock across block groups!',
    distractors: [
      { text: 'The largest single user video file stored inside `/home`', whyWrong: 'The Superblock is fixed filesystem metadata, not a user data file.' },
      { text: 'The CPU’s L3 hardware cache controller', whyWrong: 'Superblock is an on-disk filesystem structure.' },
      { text: 'A special directory containing only deleted files (Recycle Bin)', whyWrong: 'Deleted files are handled in user space or unlinked from directories, not in the Superblock.' },
    ],
    explanation: 'A classic UNIX disk partition layout consists of: **Boot Block** (bootloader) | **Superblock** (whole-filesystem metadata) | **Inode List** (file metadata) | **Data Blocks**. When mounting a partition, the kernel reads the Superblock into memory first.',
    conceptSummary: 'UNIX Disk Partition Layout: `Boot Block | Superblock | Inode List | Data Blocks`.',
    example: 'Running `dumpe2fs /dev/sda1` inspects the Superblock fields and backup Superblock locations.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: BACH,
    priority: 'High',
    conceptTag: 'unix-superblock',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'Why is **Dual-Mode / Access Control Matrix** protection typically implemented using **Access Control Lists (ACLs)** (columns) or **Capability Lists** (rows) rather than storing the full sparse matrix directly?',
    correctText: 'Because the full `Domains × Objects` Access Matrix is huge and mostly empty (sparse); **ACLs** store permitted `(user, rights)` per object (like NTFS/Linux files), while **Capability Lists** store unforgeable `(object, rights)` tokens per user/process',
    correctNote: 'Revoking access to a specific file is instant with ACLs (edit 1 object’s list), whereas Capability Lists make revocation harder across many subjects.',
    distractors: [
      { text: 'Because Access Control Matrices can only store 2 files at a time', whyWrong: 'The issue is memory sparsity across thousands of users and millions of files, not a 2-file cap.' },
      { text: 'Because ACLs store rows per user while Capability Lists store columns per file', whyWrong: 'This swaps them: **ACLs** = Columns (attached to Objects/files); **Capability Lists** = Rows (attached to Domains/users)!' },
      { text: 'Because neither ACLs nor Capabilities can represent read/write/execute permissions', whyWrong: 'Both represent fine-grained rights (`R, W, X, Delete`, etc.).' },
    ],
    explanation: 'In Lampson’s Access Matrix (Rows = Protection Domains/Users, Columns = Objects/Files), storing every empty cell wastes enormous memory. Slicing by **Column** yields **ACLs** (easy per-file revocation); slicing by **Row** yields **Capability Lists** (fast localized verification without global lookup).',
    conceptSummary: 'Access Matrix: Column slice = **ACL** (per Object, easy revocation); Row slice = **Capability List** (per Domain/User).',
    example: 'UNIX `chmod` (`rwx` for u/g/o) is a condensed 3-entry ACL attached to each file’s inode.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'access-matrix-acl-vs-capability',
  },
  {
    subChapter: 'File & Secondary Storage Management',
    questionText: 'In **Disk Scheduling**, why does **LOOK** generally perform slightly better than **SCAN** on the exact same workload?',
    correctText: 'LOOK reverses direction immediately upon reaching the **farthest actual request** in the current direction, avoiding wasted head travel to the empty physical disk boundaries (`0` or `max_cylinder`)',
    correctNote: `On our classic queue moving up from 53: LOOK travels only **${diskLOOKUp}** cylinders (stopping at 183) vs SCAN’s **${diskSCANUp}** cylinders (wasting 32 cylinders traveling 183 → 199 → 183)!`,
    distractors: [
      { text: 'LOOK ignores disk seek direction and services requests strictly in FIFO order', whyWrong: 'LOOK sweeps directionally just like SCAN, reversing at the last request.' },
      { text: 'LOOK spins the magnetic platters at twice the physical RPM', whyWrong: 'Scheduling algorithms cannot change physical motor RPM.' },
      { text: 'SCAN causes Starvation while LOOK prevents Starvation', whyWrong: 'Both SCAN and LOOK are completely starvation-free!' },
    ],
    explanation: 'SCAN always travels all the way to cylinder `0` or `max_cylinder` even if no request lies past the outermost pending request. LOOK ("look ahead") checks whether any further requests exist in the current direction and reverses immediately—saving unnecessary seek distance.',
    conceptSummary: 'LOOK = Practical SCAN that reverses at the last pending request rather than hitting empty boundaries `0`/`max`.',
    example: `On queue \`98,183,37,122,14,124,65,67\` (head 53, moving up): LOOK = ${diskLOOKUp} vs SCAN = ${diskSCANUp} (saves $2\\times(199-183)=32$ cylinders!).`,
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'disk-look-vs-scan',
  },

  // =========================================================================
  // 9. UNIX/LINUX SHELL PROGRAMMING & WINDOWS PROGRAMMING (18 Questions)
  // =========================================================================
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In UNIX/Linux, what exact symbolic permissions does the command `chmod 754 script.sh` assign to the **Owner (u)**, **Group (g)**, and **Others (o)**?',
    correctText: '`-rwxr-xr--` (Owner: read+write+execute, Group: read+execute, Others: read only)',
    correctNote: 'Octal bit weights: `r = 4, w = 2, x = 1`. Thus `7 = 4+2+1 (rwx)`, `5 = 4+0+1 (r-x)`, `4 = 4+0+0 (r--)`.',
    distractors: [
      { text: '`-rwxrwxr--`', whyWrong: '`-rwxrwxr--` is `774`, NOT `754` (group digit `5` lacks write permission `2`).' },
      { text: '`-rwxrw-r--`', whyWrong: '`-rwxrw-r--` is `764` (`6 = 4+2 = rw-`), NOT `754` (`5 = 4+1 = r-x`).' },
      { text: '`-r-xrwxr--`', whyWrong: 'That is `574`, swapping Owner (`7`) and Group (`5`).' },
    ],
    explanation: `UNIX octal permissions map each triplet \`(r, w, x)\` to 3 bits \`(4, 2, 1)\`:
- Owner \`7\` = \`111\` = \`rwx\`
- Group \`5\` = \`101\` = \`r-x\`
- Others \`4\` = \`100\` = \`r--\`
Combined mode string for a regular file: \`-rwxr-xr--\`.`,
    conceptSummary: 'UNIX Octal Permissions: `r=4, w=2, x=1` -> `7=rwx`, `6=rw-`, `5=r-x`, `4=r--`, `0=---`.',
    example: '`chmod 644 data.txt` sets `-rw-r--r--`; `chmod 700 private.sh` sets `-rwx------`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-chmod-octal',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'If a UNIX user’s **`umask`** is set to **`022`**, what default permissions are automatically assigned to a **newly created regular file** vs a **newly created directory**?',
    correctText: 'Regular File: **`644` (`rw-r--r--`)**; Directory: **`755` (`rwxr-xr-x`)**',
    correctNote: 'Base defaults are `666` for regular files (execute bit never auto-granted for security) and `777` for directories; masking off `022` (`base & ~umask`) yields `644` and `755`!',
    distractors: [
      { text: 'Regular File: `755`; Directory: `755`', whyWrong: 'UNIX never automatically grants execute (`x`) permission to newly created regular text/data files (base is `666`, not `777`).' },
      { text: 'Regular File: `022`; Directory: `022`', whyWrong: '`umask` specifies the bits to **REMOVE (mask out)**, NOT the permissions to grant!' },
      { text: 'Regular File: `600`; Directory: `700`', whyWrong: '`600`/`700` results from `umask 077`, not `umask 022`.' },
    ],
    explanation: `The \`umask\` value defines permission bits to *subtract/mask* from the system base defaults (\`666\` for files, \`777\` for directories) via bitwise \`base & ~umask\`:
- File: \`666 & ~022 = 644\` (\`rw-r--r--\`)
- Directory: \`777 & ~022 = 755\` (\`rwxr-xr-x\`).`,
    conceptSummary: 'Default UNIX creation permissions: File = `666 & ~umask`; Directory = `777 & ~umask`. (Note: bitwise mask, not simple subtraction for odd umasks!)',
    example: 'With `umask 027`: File = `640` (`rw-r-----`), Dir = `750` (`rwxr-x---`).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-umask-calculation',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'What is the exact difference between the shell redirection operators `>` and `>>`, and what does `cmd > out.log 2>&1` accomplish?',
    correctText: '`>` **overwrites** (truncates) the target file while `>>` **appends** to its end; `cmd > out.log 2>&1` redirects BOTH `stdout` (fd `1`) and `stderr` (fd `2`) together into `out.log`',
    correctNote: 'Order matters: `> out.log` redirects fd 1 to `out.log` first, then `2>&1` points fd 2 to wherever fd 1 currently points (`out.log`)!',
    distractors: [
      { text: '`>` appends to the file while `>>` overwrites and deletes previous contents', whyWrong: 'This reverses `>` (truncate/overwrite) and `>>` (append).' },
      { text: '`2>&1` redirects keyboard `stdin` into `stderr`', whyWrong: 'File descriptor `0` = `stdin`, `1` = `stdout`, `2` = `stderr`; `2>&1` merges `stderr` (2) into `stdout` (1).' },
      { text: '`2>&1` executes `cmd` twice in background threads', whyWrong: 'Running in background uses a trailing `&` (not `2>&1`).' },
    ],
    explanation: 'Every UNIX process opens three standard descriptors: `0` (`stdin`), `1` (`stdout`), `2` (`stderr`). `>` redirects `stdout` overwriting existing content; `>>` appends safely; `<` redirects `stdin`; `2>` redirects `stderr`; and `> file 2>&1` captures both normal output and error messages into `file`.',
    conceptSummary: 'Shell I/O: `0`=stdin, `1`=stdout, `2`=stderr | `>` overwrite | `>>` append | `<` input | `2>&1` merge stderr into stdout.',
    example: '`grep "ERROR" app.log >> errors.txt` appends matching lines without erasing older errors.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-shell-redirection',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'Compare the three essential UNIX/Linux text-processing utilities: **`grep`**, **`sed`**, and **`awk`**:',
    correctText: '`grep` searches and prints lines matching a regex pattern; `sed` is a **stream editor** for automated line-level find/replace/delete edits; `awk` is a full **pattern-scanning & column/field processing language** (`$1, $2, NF, NR`)',
    correctNote: 'Example: `grep` filters rows, `sed \'s/old/new/g\'` substitutes text, and `awk \'{sum += $3} END {print sum}\'` computes column totals!',
    distractors: [
      { text: '`grep` compiles C programs, `sed` manages disk partitions, and `awk` configures IP addresses', whyWrong: 'All three (`grep`, `sed`, `awk`) are classic UNIX text-filtering and transformation utilities.' },
      { text: '`sed` works only on binary `.exe` files while `awk` cannot handle delimited columns', whyWrong: '`sed` edits text streams and `awk` specifically specializes in delimited columns/fields (`-F`).' },
      { text: 'All three commands are identical aliases for `cat`', whyWrong: '`cat` simply concatenates and prints files verbatim without regex filtering, stream editing, or column scripting.' },
    ],
    explanation: 'Mastery of the UNIX filter triad is heavily tested: `grep` (Global Regular Expression Print — filter lines by regex), `sed` (Stream Editor — non-interactive substitution/deletion/insertion), and `awk` (Aho, Weinberger, Kernighan — record/field programming with `BEGIN`/`END` blocks and `$1..$NF`).',
    conceptSummary: 'UNIX Filter Triad: `grep` = Regex line search | `sed` = Stream editing (`s/a/b/g`) | `awk` = Column/field scripting (`$1, $2, NR, NF`).',
    example: '`awk -F: \'{print $1}\' /etc/passwd` prints every username (column 1 using `:` delimiter).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-grep-sed-awk',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'What does the following UNIX pipeline command do?\n```bash\ncat marks.txt | grep -i "pass" | sort | uniq -c | wc -l\n```',
    correctText: 'Counts the number of **unique** lines containing `"pass"` (case-insensitively) in `marks.txt`',
    correctNote: 'Trace left-to-right: `cat` outputs file -> `grep -i` filters lines matching "pass" ignoring case -> `sort` groups duplicates adjacently (required for `uniq`!) -> `uniq -c` collapses duplicate lines -> `wc -l` counts resulting unique lines.',
    distractors: [
      { text: 'Deletes all lines containing `"pass"` permanently from `marks.txt`', whyWrong: 'Pipes read `marks.txt` non-destructively and never overwrite the original file.' },
      { text: 'Counts the total number of words in `marks.txt` including duplicates', whyWrong: '`wc -l` counts **lines** (`-w` counts words), and `sort | uniq` removes duplicate lines first.' },
      { text: 'Fails because `uniq` cannot be used after `sort`', whyWrong: '`uniq` ONLY removes *adjacent* duplicate lines, so piping `sort | uniq` is the mandatory idiomatic pattern!' },
    ],
    explanation: 'In UNIX pipes (`|`), the `stdout` of each command becomes the `stdin` of the next. Crucially, `uniq` detects only consecutive duplicates, so `sort` must precede `uniq`. `-i` makes `grep` case-insensitive, and `wc -l` counts lines.',
    conceptSummary: 'UNIX Pipe Idiom: `sort | uniq` deduplicates lines; `grep -i` = case-insensitive; `wc -l` = line count (`-w` words, `-c` bytes).',
    example: 'Omitting `sort` before `uniq` leaves non-adjacent duplicate lines uncollapsed!',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-pipeline-trace',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In UNIX/Linux process management, what is the critical difference between `kill -15 <PID>` (`SIGTERM`, default `kill`) and `kill -9 <PID>` (`SIGKILL`)?',
    correctText: '`SIGTERM` (15) politely requests the process to terminate—allowing it to **catch/handle** the signal and flush buffers/clean up; `SIGKILL` (9) **cannot be caught, blocked, or ignored**, immediately terminating the process in the kernel',
    correctNote: 'Always try `kill <PID>` (`SIGTERM`) first so databases/apps close cleanly; use `kill -9` (`SIGKILL`) only as a last resort for hung processes.',
    distractors: [
      { text: '`kill -9` asks politely while `kill -15` force-kills immediately without cleanup', whyWrong: 'This reverses signal 15 (`SIGTERM`, polite) and signal 9 (`SIGKILL`, unconditional force kill).' },
      { text: '`kill -9` can destroy Zombie (`Z`) processes immediately', whyWrong: 'A Zombie is already dead—even `SIGKILL` cannot remove a zombie until its parent calls `wait()`!' },
      { text: 'The `kill` command can only terminate processes and cannot send any other signals', whyWrong: '`kill` is a general signal-sending tool (e.g., `kill -HUP` reloads configs, `kill -STOP`/`-CONT` pauses/resumes).' },
    ],
    explanation: 'UNIX signals notify processes asynchronously. Two signals can NEVER be caught or ignored by user code: **`SIGKILL` (9)** (immediate termination) and **`SIGSTOP` (19)** (immediate pause). Default `kill PID` sends `SIGTERM` (15) to allow graceful shutdown.',
    conceptSummary: '`kill` default = `SIGTERM` (15, catchable graceful exit); `kill -9` = `SIGKILL` (9, uncatchable forced kill).',
    example: 'Running `kill -15 4321` lets a database flush uncommitted WAL pages cleanly before exiting.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-sigterm-vs-sigkill',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In UNIX/Linux Bash Shell Scripting, what do the special positional/status variables `$0`, `$#`, `$?`, and `$$` expand to respectively?',
    correctText: '`$0` = script name; `$#` = total number of command-line arguments; `$?` = exit status of the last executed command (`0` = success); `$$` = PID of the current shell process',
    correctNote: '`$1, $2, ...` access individual command-line arguments, and `$@` expands to all arguments preserving individual quoting.',
    distractors: [
      { text: '`$0` = exit status, `$#` = PID, `$?` = argument count, `$$` = script name', whyWrong: 'This scrambles all four Bash special parameters.' },
      { text: '`$?` = `1` means command succeeded and `0` means command failed', whyWrong: 'In UNIX/POSIX exit conventions, **`0` means SUCCESS** and any **non-zero (`1–255`) means ERROR/FAILURE**!' },
      { text: '`$$` = current system date in seconds', whyWrong: '`$$` is the PID of the current shell (`$!` is the PID of the last background job).' },
    ],
    explanation: 'Essential Bash special variables: `$0` (script/program name), `$1..$9` (positional args), `$#` (count of args), `$@`/`$*` (all args), `$?` (exit code of previous command: 0=success, non-zero=error), `$$` (current shell PID), `$!` (last background process PID).',
    conceptSummary: 'Bash Specials: `$0`=name | `$1`=arg1 | `$#`=arg count | `$?`=last exit code (0=OK) | `$$`=current PID.',
    example: 'Checking `if [ $? -eq 0 ]; then echo "Success"; fi` verifies whether the previous command succeeded.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'bash-special-variables',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'What is the purpose of the **`#!/bin/bash`** (Shebang / Hashbang) line placed as the very first line of a UNIX/Linux shell script?',
    correctText: 'It tells the OS kernel’s program loader (`execve`) which **interpreter binary** (`/bin/bash`) to launch to execute the script when invoked directly as `./myscript.sh`',
    correctNote: 'The exact same mechanism works for Python (`#!/usr/bin/env python3`) or Perl scripts.',
    distractors: [
      { text: 'It is ignored completely by the OS kernel as an ordinary comment line', whyWrong: 'Although `#` starts comments for the shell, `#!` as the first 2 bytes of an executable file is a magic number interpreted by the OS kernel!' },
      { text: 'It compiles the shell script into a native x86 binary executable', whyWrong: 'Shell scripts are interpreted, not compiled into native machine binaries.' },
      { text: 'It automatically grants `root` (`sudo`) privileges to any script', whyWrong: 'Shebang selects the interpreter only and grants zero elevated privileges.' },
    ],
    explanation: 'When you run `./script.sh` (with `+x` permission), the Linux kernel checks the first two bytes: if they are `0x23 0x21` (`#!`), the kernel executes the specified interpreter path passing `./script.sh` as its argument.',
    conceptSummary: 'Shebang (`#!/bin/bash` or `#!/usr/bin/env python3`) = Kernel magic header selecting the script’s interpreter.',
    example: 'After `chmod +x backup.sh`, running `./backup.sh` executes `/bin/bash ./backup.sh` automatically.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'unix-shebang-line',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In Bash shell scripting, what is the difference between **Single Quotes (`\'...\'`)** and **Double Quotes (`"..."`)** around a string like `echo \'$USER\'` vs `echo "$USER"`?',
    correctText: 'Single quotes preserve every character **strictly literally** (printing `$USER`), whereas Double quotes allow **variable expansion (`$USER`) and command substitution (`$(...)`)** while preserving whitespace',
    correctNote: 'Backticks `` `cmd` `` or `$(cmd)` run command substitution inside double quotes or unquoted text, never inside single quotes.',
    distractors: [
      { text: 'Single quotes expand `$USER` while Double quotes treat `$USER` literally', whyWrong: 'This completely swaps Single Quotes (strong/literal) and Double Quotes (weak/interpolating).' },
      { text: 'Both single and double quotes perform identical variable expansion in Bash', whyWrong: 'Single quotes disable ALL expansion, escaping, and substitution.' },
      { text: 'Double quotes are illegal in Bash and work only in C++', whyWrong: 'Double quotes are the standard best practice in Bash to protect variables containing spaces (`"$filename"`).' },
    ],
    explanation: 'In Bash: `\'...\'` (Strong Quoting) treats every character literally (even `$` and `\\`); `"..."` (Weak Quoting) prevents word-splitting/globbing while permitting `$var` and `$(cmd)` expansion.',
    conceptSummary: 'Bash Quoting: `\'$X\'` -> literal `$X` (no expansion); `"$X"` -> expands `$X` while protecting spaces.',
    example: 'If `name="Patna"`, `echo \'$name\'` prints `$name`, whereas `echo "$name"` prints `Patna`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: DAS,
    priority: 'Medium',
    conceptTag: 'bash-single-vs-double-quotes',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In UNIX/Linux, what is the difference between running a command with a trailing **`&`** vs using **`nohup cmd &`**?',
    correctText: 'Trailing `&` runs the job in the **background** (returning the shell prompt immediately), while **`nohup`** additionally makes the process **immune to `SIGHUP` (hangup)** so it keeps running even after the user logs out or closes the terminal!',
    correctNote: 'Without `nohup`, closing a login shell sends `SIGHUP` to its child jobs, terminating them; `nohup` also redirects output to `nohup.out` by default.',
    distractors: [
      { text: '`&` terminates the process immediately, whereas `nohup` pauses it in the foreground', whyWrong: '`&` launches a job asynchronously in the background.' },
      { text: '`nohup` deletes all output files generated by the command', whyWrong: '`nohup` preserves output by redirecting `stdout`/`stderr` to `nohup.out` if not redirected elsewhere.' },
      { text: 'Background jobs started with `&` always survive terminal logout automatically without `nohup` or `disown`', whyWrong: 'Standard login shells send `SIGHUP` on disconnect, killing background children unless protected with `nohup`, `disown`, or `tmux`/`screen`.' },
    ],
    explanation: 'Appending `&` forks a background job (manageable via `jobs`, `fg`, `bg`). Wrapping with `nohup` ("no hangup") ignores `SIGHUP`, keeping long-running server or training jobs alive after SSH disconnect.',
    conceptSummary: '`cmd &` = Background job (tied to terminal); `nohup cmd &` = Background job surviving terminal logout (`SIGHUP` ignored).',
    example: '`nohup python3 train.py > train.log 2>&1 &` runs an overnight training job safely after closing SSH.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: DAS,
    priority: 'Medium',
    conceptTag: 'unix-background-and-nohup',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In Bash scripting, what is the purpose of the **`export`** command (`export DB_HOST=localhost`)?',
    correctText: 'It marks a shell variable as an **Environment Variable** so that it is automatically **inherited by all child processes** spawned from that shell',
    correctNote: 'Without `export`, a shell variable (`x=10`) remains local strictly to the current shell and is invisible to child scripts or binaries.',
    distractors: [
      { text: 'It uploads the variable permanently to a remote cloud server', whyWrong: '`export` operates solely on the local process environment table.' },
      { text: 'It sends the variable upward from a child script to overwrite the parent shell’s variables', whyWrong: 'In UNIX, environment inheritance flows strictly **one-way downward** (Parent -> Child); a child can NEVER alter its parent’s environment!' },
      { text: 'It deletes the variable from memory', whyWrong: 'Deleting a shell variable uses `unset`, not `export`.' },
    ],
    explanation: 'Shell variables come in two scopes: local shell variables (visible only inside the current shell) and exported Environment Variables (`export VAR=val`, inherited by all child processes via `envp`). Note: running a script with `source script.sh` runs it inside the *current* shell rather than a child.',
    conceptSummary: '`export VAR=val` passes `VAR` down to child processes (parent -> child only; never child -> parent!).',
    example: '`export PATH="$PATH:/opt/bin"` ensures all launched programs see the updated `PATH`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: DAS,
    priority: 'Medium',
    conceptTag: 'bash-export-environment',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'What does the UNIX command `ps -ef` (or `ps aux`) display, and what does `top` / `htop` provide beyond `ps`?',
    correctText: '`ps` displays a **static point-in-time snapshot** of active processes (PID, PPID, UID, CPU, command), whereas `top` displays a **real-time dynamically refreshing dashboard** of CPU/RAM usage and running processes',
    correctNote: 'Combining `ps -ef | grep java` is a classic UNIX way to locate a daemon’s PID.',
    distractors: [
      { text: '`ps` lists files on disk while `top` prints the first 10 lines of a text file', whyWrong: 'Listing files is `ls`, and printing the first 10 lines of a file is `head` (not `top`!).' },
      { text: '`ps` shuts down the kernel while `top` formats the hard drive', whyWrong: 'Both `ps` and `top` are read-only process inspection utilities.' },
      { text: '`top` shows only stopped Zombie processes and hides running processes', whyWrong: '`top` dynamically ranks active processes by CPU/memory consumption.' },
    ],
    explanation: '`ps` (Process Status) captures a single static snapshot of processes from `/proc`, whereas `top` updates continuously every few seconds with load averages, CPU/memory totals, and interactive process management.',
    conceptSummary: '`ps` = static process snapshot (`ps -ef` / `ps aux`); `top` = live interactive process & resource monitor.',
    example: '`ps -ef` shows columns `UID, PID, PPID, C, STIME, TTY, TIME, CMD`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: DAS,
    priority: 'Medium',
    conceptTag: 'unix-ps-vs-top',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In **Windows Operating System Architecture** (Windows NT through Windows 11), which architectural category does the Windows kernel belong to, and what is the role of the **HAL (Hardware Abstraction Layer)**?',
    correctText: 'Windows uses a **Hybrid Kernel** architecture (Executive + Microkernel + Win32k in kernel mode), and the **HAL** (`hal.dll`) isolates the OS kernel and drivers from motherboard/chipset/interrupt-controller hardware differences for portability',
    correctNote: 'Thanks to HAL, porting Windows across different motherboards or CPU architectures requires replacing only low-level HAL routines rather than rewriting the Executive!',
    distractors: [
      { text: 'Windows uses a pure MS-DOS real-mode single-tasking kernel with no virtual memory', whyWrong: 'Modern Windows (NT/XP/7/10/11) is a full 32/64-bit preemptive multitasking, virtual-memory Hybrid OS.' },
      { text: 'HAL is a graphical web browser built into Windows', whyWrong: 'HAL stands for **Hardware Abstraction Layer**, a low-level kernel-mode hardware interface DLL.' },
      { text: 'Windows uses a pure Microkernel where graphics and NTFS run strictly in unprivileged user space', whyWrong: 'For high performance, Windows NT places the Executive, Object Manager, NTFS, and I/O Manager inside Kernel Mode alongside microkernel-style modularity (Hybrid architecture).' },
    ],
    explanation: 'Windows NT+ is a layered **Hybrid** OS: User Mode (Win32 apps, Environment Subsystems, Services) communicates via `ntdll.dll` with Kernel Mode (Windows Executive: Process/Memory/I/O/Object/Security Managers, Microkernel core, Device Drivers, and the **HAL** interfacing directly with physical hardware).',
    conceptSummary: 'Windows Architecture = **Hybrid Kernel**; **HAL** = Hardware Abstraction Layer decoupling OS kernel from platform hardware specifics.',
    example: 'Interrupt controllers (APIC), timers, and DMA buses are abstracted behind `hal.dll`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: WIN,
    priority: 'High',
    conceptTag: 'windows-hybrid-kernel-hal',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'What is the **Windows Registry**, and what do the two primary root hives **`HKEY_LOCAL_MACHINE (HKLM)`** and **`HKEY_CURRENT_USER (HKCU)`** store?',
    correctText: 'A centralized hierarchical binary database storing OS, hardware, driver, and application configuration settings; **`HKLM`** stores machine-wide settings shared by all users, while **`HKCU`** stores profile settings specific to the currently logged-in user',
    correctNote: 'Unlike UNIX/Linux’s scattered plaintext `/etc/*.conf` files, Windows centralizes configuration inside Registry hives (edited via `regedit`).',
    distractors: [
      { text: 'A hardware CPU register file holding 64-bit floating-point numbers', whyWrong: 'The Windows Registry is a persistent on-disk hierarchical configuration database, not CPU hardware registers.' },
      { text: '`HKCU` stores global hardware drivers for all users, while `HKLM` stores one user’s desktop wallpaper', whyWrong: 'This reverses `HKLM` (Local Machine — global) and `HKCU` (Current User — per-user profile).' },
      { text: 'A temporary folder storing deleted user documents before emptying the Recycle Bin', whyWrong: 'Deleted files live in `$Recycle.Bin`, not in the Windows Registry.' },
    ],
    explanation: 'The Windows Registry replaces legacy `.INI` files with a structured hierarchical tree of Keys and Values across five main root hives: `HKLM` (machine-wide hardware/OS/software), `HKCU` (current user’s preferences), `HKCR` (file associations/COM classes), `HKU` (all loaded user profiles), and `HKCC` (current hardware profile).',
    conceptSummary: 'Windows Registry = Hierarchical config DB: `HKLM` = system-wide (all users); `HKCU` = currently logged-in user only.',
    example: 'Startup applications for all users live under `HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: WIN,
    priority: 'High',
    conceptTag: 'windows-registry-hklm-hkcu',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'What is the **MFT (Master File Table)** in the **Windows NTFS** file system, and what major capabilities does **NTFS** provide over legacy **FAT32**?',
    correctText: 'The MFT is a central relational-like table where **every file and directory (even the MFT itself!) has a 1 KB metadata record** (tiny files even store their entire data *resident* inside the MFT!); NTFS adds **Journaling**, **ACL security**, **>4 GB files**, **EFS encryption**, and **compression**',
    correctNote: 'NTFS’s MFT plays a role closely analogous to UNIX’s Inode Table—plus resident storage for small files!',
    distractors: [
      { text: 'NTFS has a 4 GB max file size limit whereas FAT32 supports 16 TB files', whyWrong: 'This is completely reversed: FAT32 caps files at **4 GB**, while NTFS supports huge multi-terabyte files!' },
      { text: 'NTFS lacks file-level security permissions (ACLs) and journaling', whyWrong: 'ACLs and transactional Journaling (`$LogFile`) are the signature advantages of NTFS over FAT32.' },
      { text: 'The MFT stores only Windows Registry keys and never tracks user files', whyWrong: 'Every single file, folder, and volume metadata object on an NTFS volume has an entry in the MFT (`$MFT`).' },
    ],
    explanation: 'NTFS (New Technology File System) treats everything on the volume as a file described by an entry in the **Master File Table (MFT)**. Small files (< ~700 bytes) fit directly inside their MFT record (zero extra disk seek!), while larger files point to contiguous disk runs (extents).',
    conceptSummary: 'NTFS vs FAT32: NTFS = MFT (like inodes + resident small files) + Journaling + ACLs + EFS Encryption + >4 GB files.',
    example: 'NTFS’s `$LogFile` provides crash-recovery journaling just like Linux `ext4`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: WIN,
    priority: 'High',
    conceptTag: 'windows-ntfs-mft-vs-fat32',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'What is a **DLL (Dynamic Link Library)** in Windows Programming, and what primary benefit does it offer?',
    correctText: 'A shared executable code/resource module (`.dll`, e.g., `kernel32.dll`, `user32.dll`) linked at load-time or run-time (`LoadLibrary`/`GetProcAddress`) so **multiple running processes share one physical copy of its code in RAM** and updates need not recompile client apps',
    correctNote: 'Windows `.dll` files are the direct counterpart of Linux `.so` (Shared Object) files.',
    distractors: [
      { text: 'A static source-code header file copied by the C preprocessor before compilation', whyWrong: 'Header files (`.h`) are compile-time declarations; DLLs are compiled binary shared libraries loaded at runtime.' },
      { text: 'A database lock table used exclusively by Oracle SQL', whyWrong: 'DLL is a core Windows OS dynamic-linking mechanism.' },
      { text: 'A hardware interrupt cable connecting the monitor to the GPU', whyWrong: 'DLL is a software binary module.' },
    ],
    explanation: 'DLLs enable modular Windows programming and memory efficiency: if 30 Windows apps use `user32.dll` and `gdi32.dll`, the OS loads ONE physical copy of their code pages into RAM and maps them into all 30 virtual address spaces.',
    conceptSummary: 'Windows DLL (`.dll`) = Runtime shared library (Linux equivalent: `.so`) -> Shared RAM code + modular updates + smaller `.exe`.',
    example: 'Core Win32 APIs live in `kernel32.dll` (process/memory/file), `user32.dll` (windows/UI), and `gdi32.dll` (graphics).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: WIN,
    priority: 'High',
    conceptTag: 'windows-dll-shared-libraries',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In **Windows GUI Programming (Win32 API)**, what is the **Message Loop** (`GetMessage` -> `TranslateMessage` -> `DispatchMessage`) and the **`WndProc` (Window Procedure)**?',
    correctText: 'Windows GUI applications are **Event-Driven**: the OS queues user/system events (clicks, keystrokes, repaints) into a thread’s Message Queue; the Message Loop pulls messages and dispatches them to `WndProc` (callback function) which handles `WM_PAINT`, `WM_KEYDOWN`, `WM_DESTROY`, etc.',
    correctNote: 'When the user closes a window, `WM_DESTROY` calls `PostQuitMessage(0)`, which puts `WM_QUIT` in the queue causing `GetMessage()` to return `0` and exit the loop cleanly.',
    distractors: [
      { text: 'A kernel boot loop that checks BIOS RAM parity continuously', whyWrong: 'The Win32 Message Loop runs in user mode inside every Windows GUI application.' },
      { text: 'A synchronous blocking shell script that forbids mouse interaction', whyWrong: 'The Message Loop specifically enables asynchronous mouse, keyboard, timer, and paint interactivity.' },
      { text: 'A networking protocol for sending emails over SMTP', whyWrong: 'Win32 Messages (`WM_*`) are OS GUI event notifications, not network emails.' },
    ],
    explanation: 'Classic Win32 programming follows an Event-Driven architecture: instead of polling the keyboard, the app registers a Window Class with a callback `WndProc(hwnd, msg, wParam, lParam)` and runs a message pump (`while (GetMessage(&msg, ...)) { TranslateMessage(&msg); DispatchMessage(&msg); }`).',
    conceptSummary: 'Win32 Event-Driven GUI: OS Message Queue -> `GetMessage`/`TranslateMessage`/`DispatchMessage` -> `WndProc` callback (`WM_PAINT`, `WM_DESTROY`).',
    example: 'Receiving `WM_PAINT` tells `WndProc` to redraw the invalidated region of the application window.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: 'Charles Petzold – Programming Windows',
    priority: 'Medium',
    conceptTag: 'win32-message-loop-wndproc',
  },
  {
    subChapter: 'UNIX/Linux Shell Programming & Windows Programming',
    questionText: 'In a Bash shell script, what does the comparison operator `-eq` test vs `=`, and what does `[ -f "$path" ]` check?',
    correctText: '`-eq` compares **integers** numerically (`[ $a -eq $b ]`), `=` compares **strings** lexicographically, and `[ -f "$path" ]` checks whether `$path` exists and is a **regular file** (not a directory)',
    correctNote: 'Common Bash file tests: `-e` (exists), `-f` (regular file), `-d` (directory), `-r`/`-w`/`-x` (readable/writable/executable).',
    distractors: [
      { text: '`-eq` compares strings while `=` compares floating-point numbers, and `-f` deletes the file', whyWrong: '`-eq/-ne/-lt/-le/-gt/-ge` are strictly integer comparisons; `[ -f ... ]` is a read-only file-existence test.' },
      { text: '`[ -f "$path" ]` checks whether `$path` is a directory', whyWrong: 'Checking for a directory uses `[ -d "$path" ]`, whereas `-f` checks for a regular file.' },
      { text: 'Bash uses `==` strictly for integers and forbids `-eq`', whyWrong: 'In POSIX `[ ... ]` test syntax, `=`/`==` performs *string* comparison (e.g., `"01" != "1"`), while `-eq` performs *numeric* comparison (`01 -eq 1` is TRUE!).' },
    ],
    explanation: 'A classic Bash scripting pitfall: inside `[ ... ]`, `=` and `!=` compare strings (`"05" = "5"` is FALSE), whereas `-eq`, `-ne`, `-lt`, `-gt` compare integers (`05 -eq 5` is TRUE). File-test flags `-f` (regular file), `-d` (directory), and `-x` (executable) guard file operations cleanly.',
    conceptSummary: 'Bash `[ ... ]`: Numeric = `-eq -ne -lt -le -gt -ge`; String = `= != -z -n`; Files = `-e` exists, `-f` file, `-d` dir, `-x` exec.',
    example: '`if [ -f "report.csv" ] && [ "$count" -gt 0 ]; then echo "Ready"; fi`',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: DAS,
    priority: 'High',
    conceptTag: 'bash-test-operators',
  },
];
