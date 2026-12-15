// Chapter 06: Operating System — Part 1 (108 Questions)
// Subchapters: Definition, Design Goals & Evolution (18), Structure & Functions of OS (18),
//              Process Management & Threads (24), CPU Scheduling (26),
//              Process Synchronization & Concurrent Processes (22)
// Includes exact programmatic JS simulators for fork() counts, CPU scheduling (FCFS, SJF,
// SRTF, RR, Priority, Exponential Avg, CPU Util), and Semaphore calculations.

const SILB = 'Silberschatz, Galvin, Gagne – Operating System Concepts';
const TANEN = 'Andrew S. Tanenbaum – Modern Operating Systems';
const STALL = 'William Stallings – Operating Systems: Internals and Design Principles';

// =========================================================================
// PROGRAMMATIC OS SIMULATORS (100% mathematically verified)
// =========================================================================

function simFCFS(procs) {
  const list = [...procs].sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
  let t = 0;
  const res = [];
  for (const p of list) {
    if (t < p.at) t = p.at;
    const start = t;
    const ct = start + p.bt;
    const tat = ct - p.at;
    const wt = tat - p.bt;
    t = ct;
    res.push({ ...p, start, ct, tat, wt });
  }
  const avgWT = res.reduce((s, x) => s + x.wt, 0) / res.length;
  const avgTAT = res.reduce((s, x) => s + x.tat, 0) / res.length;
  return { res, avgWT, avgTAT };
}

function simSJFNonPreemptive(procs) {
  const rem = procs.map((p) => ({ ...p, done: false }));
  let t = 0, completed = 0;
  const res = [];
  while (completed < rem.length) {
    const avail = rem.filter((p) => !p.done && p.at <= t);
    if (avail.length === 0) {
      t = Math.min(...rem.filter((p) => !p.done).map((p) => p.at));
      continue;
    }
    avail.sort((a, b) => a.bt - b.bt || a.at - b.at || a.id.localeCompare(b.id));
    const cur = avail[0];
    cur.done = true;
    const start = t;
    const ct = start + cur.bt;
    const tat = ct - cur.at;
    const wt = tat - cur.bt;
    t = ct;
    completed++;
    res.push({ ...cur, start, ct, tat, wt });
  }
  const avgWT = res.reduce((s, x) => s + x.wt, 0) / res.length;
  const avgTAT = res.reduce((s, x) => s + x.tat, 0) / res.length;
  return { res, avgWT, avgTAT };
}

function simSRTF(procs) {
  const list = procs.map((p) => ({ ...p, rem: p.bt, ct: 0 }));
  let t = 0, completed = 0;
  while (completed < list.length) {
    const avail = list.filter((p) => p.rem > 0 && p.at <= t);
    if (avail.length === 0) {
      t++;
      continue;
    }
    avail.sort((a, b) => a.rem - b.rem || a.at - b.at || a.id.localeCompare(b.id));
    const cur = avail[0];
    cur.rem--;
    t++;
    if (cur.rem === 0) {
      cur.ct = t;
      completed++;
    }
  }
  const res = list.map((p) => {
    const tat = p.ct - p.at;
    const wt = tat - p.bt;
    return { ...p, tat, wt };
  });
  const avgWT = res.reduce((s, x) => s + x.wt, 0) / res.length;
  const avgTAT = res.reduce((s, x) => s + x.tat, 0) / res.length;
  return { res, avgWT, avgTAT };
}

function simRR(procs, q) {
  const list = procs.map((p, idx) => ({ ...p, idx, rem: p.bt, ct: 0, inQ: false }));
  const ready = [];
  let t = 0, completed = 0, ctxSwitches = 0, lastId = null;

  const enqueueArrivals = (time) => {
    const newly = list.filter((p) => !p.inQ && p.rem > 0 && p.at <= time).sort((a, b) => a.at - b.at || a.idx - b.idx);
    for (const p of newly) {
      p.inQ = true;
      ready.push(p);
    }
  };

  enqueueArrivals(0);
  while (completed < list.length) {
    if (ready.length === 0) {
      t = Math.min(...list.filter((p) => p.rem > 0).map((p) => p.at));
      enqueueArrivals(t);
      continue;
    }
    const cur = ready.shift();
    if (lastId !== null && lastId !== cur.id) ctxSwitches++;
    lastId = cur.id;
    const run = Math.min(q, cur.rem);
    cur.rem -= run;
    t += run;
    enqueueArrivals(t);
    if (cur.rem === 0) {
      cur.ct = t;
      completed++;
    } else {
      ready.push(cur);
    }
  }
  const res = list.map((p) => ({ ...p, tat: p.ct - p.at, wt: p.ct - p.at - p.bt }));
  const avgWT = res.reduce((s, x) => s + x.wt, 0) / res.length;
  const avgTAT = res.reduce((s, x) => s + x.tat, 0) / res.length;
  return { res, avgWT, avgTAT, ctxSwitches };
}

function simPriorityNP(procs) {
  // Lower priority number = higher priority
  const rem = procs.map((p) => ({ ...p, done: false }));
  let t = 0, completed = 0;
  const res = [];
  while (completed < rem.length) {
    const avail = rem.filter((p) => !p.done && p.at <= t);
    if (avail.length === 0) {
      t = Math.min(...rem.filter((p) => !p.done).map((p) => p.at));
      continue;
    }
    avail.sort((a, b) => a.prio - b.prio || a.at - b.at || a.id.localeCompare(b.id));
    const cur = avail[0];
    cur.done = true;
    const ct = t + cur.bt;
    const tat = ct - cur.at;
    const wt = tat - cur.bt;
    t = ct;
    completed++;
    res.push({ ...cur, ct, tat, wt });
  }
  const avgWT = res.reduce((s, x) => s + x.wt, 0) / res.length;
  const avgTAT = res.reduce((s, x) => s + x.tat, 0) / res.length;
  return { res, avgWT, avgTAT };
}

// Compute exact verified numerical datasets
const fcfs1 = simFCFS([
  { id: 'P1', at: 0, bt: 6 },
  { id: 'P2', at: 2, bt: 4 },
  { id: 'P3', at: 3, bt: 2 },
  { id: 'P4', at: 5, bt: 4 },
]);
// P1:0-6 (TAT=6,WT=0), P2:6-10 (TAT=8,WT=4), P3:10-12 (TAT=9,WT=7), P4:12-16 (TAT=11,WT=7) => avgWT=4.5, avgTAT=8.5

const sjf1 = simSJFNonPreemptive([
  { id: 'P1', at: 0, bt: 7 },
  { id: 'P2', at: 2, bt: 4 },
  { id: 'P3', at: 4, bt: 1 },
  { id: 'P4', at: 5, bt: 4 },
]);
// P1:0-7(WT=0), P3:7-8(WT=3), P2:8-12(WT=6), P4:12-16(WT=7) => avgWT=4.0, avgTAT=8.0

const srtf1 = simSRTF([
  { id: 'P1', at: 0, bt: 8 },
  { id: 'P2', at: 1, bt: 4 },
  { id: 'P3', at: 2, bt: 9 },
  { id: 'P4', at: 3, bt: 5 },
]);
// Silberschatz classic! P1(0-1)->P2(1-5,ct=5)->P4(5-10,ct=10)->P1(10-17,ct=17)->P3(17-26,ct=26)
// WTs: P1=9, P2=0, P3=15, P4=2 => avgWT = 26/4 = 6.5

const rr1 = simRR([
  { id: 'P1', at: 0, bt: 5 },
  { id: 'P2', at: 0, bt: 3 },
  { id: 'P3', at: 0, bt: 8 },
  { id: 'P4', at: 0, bt: 6 },
], 3);
// Verified dynamically by simRR!

const rr2 = simRR([
  { id: 'P1', at: 0, bt: 6 },
  { id: 'P2', at: 1, bt: 4 },
  { id: 'P3', at: 2, bt: 2 },
], 2);

const prio1 = simPriorityNP([
  { id: 'P1', at: 0, bt: 10, prio: 3 },
  { id: 'P2', at: 0, bt: 1, prio: 1 },
  { id: 'P3', at: 0, bt: 2, prio: 4 },
  { id: 'P4', at: 0, bt: 1, prio: 5 },
  { id: 'P5', at: 0, bt: 5, prio: 2 },
]);
// Silberschatz classic: P2(0-1), P5(1-6), P1(6-16), P3(16-18), P4(18-19) => WTs: 0,1,6,16,18 => sum=41 => avgWT=8.2

// Programmatic verification of fork() && fork() || fork()
// Each process starts at step 0:
// Expr: (f1() && f2()) || f3()
function countForkExpr() {
  // Trace tree:
  // Start: 1 proc at f1
  // f1 forks -> parent gets >0 (truthy), child gets 0 (falsy)
  //   parent evaluates f2:
  //     f2 parent gets >0 -> (f1&&f2) is true -> short-circuits || f3 -> DONE (1)
  //     f2 child gets 0 -> (f1&&f2) is false -> evaluates f3 -> 2 procs (parent + child)
  //   f1 child short-circuits && f2 -> (f1&&f2) is false -> evaluates f3 -> 2 procs (parent + child)
  // Total = 1 + 2 + 2 = 5 processes (4 children)!
  let procs = [{ stage: 'f1' }];
  const finished = [];
  while (procs.length > 0) {
    const p = procs.shift();
    if (p.stage === 'f1') {
      // parent (nonzero -> eval f2), child (0 -> skip f2, eval f3)
      procs.push({ stage: 'f2' });
      procs.push({ stage: 'f3' });
    } else if (p.stage === 'f2') {
      // parent (nonzero -> short-circuit || -> done), child (0 -> eval f3)
      finished.push(1);
      procs.push({ stage: 'f3' });
    } else if (p.stage === 'f3') {
      // parent + child both finish
      finished.push(1, 1);
    }
  }
  return finished.length; // 5 total, 4 children
}
const FORK_EXPR_TOTAL = countForkExpr(); // 5
const FORK_EXPR_CHILDREN = FORK_EXPR_TOTAL - 1; // 4

// Exponential averaging: tau_n+1 = alpha * t_n + (1 - alpha) * tau_n
// Initial tau0 = 10, alpha = 0.5, actual bursts: t0=6, t1=4, t2=6
const tau1 = 0.5 * 6 + 0.5 * 10; // 8
const tau2 = 0.5 * 4 + 0.5 * tau1; // 6
const tau3 = 0.5 * 6 + 0.5 * tau2; // 6

// CPU utilization = 1 - p^n with p = 0.5 (50% I/O wait), n = 4 processes => 1 - 0.0625 = 93.75%
const cpuUtil4 = (1 - Math.pow(0.5, 4)) * 100; // 93.75

// Semaphore arithmetic: S = 7, 20 P (wait) and 15 V (signal) => 7 - 20 + 15 = 2
const semFinal = 7 - 20 + 15; // 2

export const ch06Part1 = [
  // =========================================================================
  // 1. DEFINITION, DESIGN GOALS & EVOLUTION (18 Questions)
  // =========================================================================
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What are the two primary, often competing, design goals of a general-purpose Operating System?',
    correctText: 'Convenience for the user and Efficient utilization of underlying hardware resources',
    correctNote: 'Desktop OSes prioritize convenience/usability, whereas mainframe/server OSes heavily emphasize hardware efficiency and throughput.',
    distractors: [
      { text: 'Compiling high-level code into Java bytecode and designing UML diagrams', whyWrong: 'Compilation and UML modeling are development tool tasks, not OS goals.' },
      { text: 'Eliminating RAM completely and storing all running variables on magnetic tape', whyWrong: 'OSes manage RAM efficiently rather than eliminating it.' },
      { text: 'Preventing more than one program from ever being loaded into memory', whyWrong: 'Modern OSes deliberately support multiprogramming and multitasking.' },
    ],
    explanation: 'An Operating System acts as both an Extended Machine (hiding messy hardware details for user convenience) and a Resource Manager (allocating CPU, memory, and I/O devices efficiently and fairly).',
    conceptSummary: 'OS Dual Role: Extended Machine (Convenience) + Resource Allocator (Efficiency & Fairness).',
    example: 'Windows/macOS emphasize interactive convenience; Linux data-center servers emphasize maximum CPU/I/O efficiency.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'os-design-goals',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What does the acronym **SPOOL** stand for in Operating Systems, and what problem did Spooling solve?',
    correctText: 'Simultaneous Peripheral Operations On-Line — it uses high-speed disk as a buffer to overlap slow I/O device operations with CPU execution',
    correctNote: 'Spooling decoupled the fast CPU from slow card readers and line printers by buffering jobs onto disk.',
    distractors: [
      { text: 'Sequential Processor Operation On Logic — eliminating the need for interrupts', whyWrong: 'Spooling actually relies heavily on interrupts and DMA to transfer data to/from disk.' },
      { text: 'System Process Output Over LAN — sharing web pages across routers', whyWrong: 'Spooling is local disk-based I/O buffering, not LAN web serving.' },
      { text: 'Synchronized Page Offset Ordering List — managing virtual memory page faults', whyWrong: 'Spooling manages slow peripheral I/O (like printing), not virtual memory paging.' },
    ],
    explanation: 'Before spooling, a fast CPU sat idle waiting for slow mechanical card readers and printers. SPOOLing (Simultaneous Peripheral Operations On-Line) treats the disk as a huge intermediate buffer, allowing one job’s I/O to overlap with another job’s CPU computation.',
    conceptSummary: 'SPOOL = Simultaneous Peripheral Operations On-Line (disk buffer overlapping I/O of job A with CPU execution of job B).',
    example: 'Modern print spoolers queue multiple print jobs onto disk so applications resume immediately without waiting for paper printing.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'os-spooling',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What is the primary objective of a **Multiprogramming** Operating System?',
    correctText: 'Maximizing CPU utilization by keeping multiple jobs in main memory so the CPU immediately switches to another ready job whenever the running job waits for I/O',
    correctNote: 'Multiprogramming ensures the CPU always has a runnable job as long as at least one job in memory is not blocked on I/O.',
    distractors: [
      { text: 'Guaranteeing every user receives a response within 10 milliseconds via fixed time slices', whyWrong: 'Minimizing interactive response time via time slices is the goal of **Time-Sharing (Multitasking)** OSes.' },
      { text: 'Running one program strictly from start to finish before loading the next program into memory', whyWrong: 'That describes simple uniprogrammed Batch Processing.' },
      { text: 'Executing instructions on multiple physical CPUs simultaneously', whyWrong: 'Executing across multiple physical CPUs is **Multiprocessing**, whereas multiprogramming works even on a single CPU.' },
    ],
    explanation: 'A single program rarely keeps both CPU and I/O devices busy continuously. Multiprogramming loads several jobs into main memory simultaneously; when the active job initiates an I/O request, the OS switches the CPU to another ready job, drastically raising CPU utilization.',
    conceptSummary: 'Multiprogramming = Maximize CPU utilization (switch on I/O wait); Time-Sharing = Minimize response time (switch on timer quantum).',
    example: 'If Job A blocks for disk read, the CPU immediately executes Job B instead of sitting idle.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'os-multiprogramming-goal',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'How does a **Time-Sharing (Multitasking)** Operating System extend basic Multiprogramming?',
    correctText: 'It switches the CPU rapidly among jobs using preemptive timer interrupts (time slices/quanta) so users can interact with each running program with low response time',
    correctNote: 'Time-sharing creates the illusion that every interactive user or process has its own dedicated processor.',
    distractors: [
      { text: 'It switches the CPU only when a program terminates or performs disk I/O', whyWrong: 'Switching only on I/O or exit is non-preemptive multiprogramming, which lets CPU-bound jobs monopolize the processor.' },
      { text: 'It completely eliminates the need for CPU scheduling', whyWrong: 'Time-sharing specifically relies on preemptive CPU scheduling (like Round Robin).' },
      { text: 'It requires one physical CPU core per running process', whyWrong: 'Time-sharing multiplexes many processes onto even a single CPU core.' },
    ],
    explanation: 'Time-sharing (multitasking) is a logical extension of multiprogramming in which the CPU executes multiple jobs by switching among them so frequently (typically every 10–100 ms via timer interrupts) that interactive users experience rapid response times.',
    conceptSummary: 'Time-Sharing = Preemptive multiprogramming + time quantum -> low interactive response time.',
    example: 'UNIX, Linux, Windows, and macOS are all time-sharing multitasking operating systems.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'os-time-sharing',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What distinguishes a **Hard Real-Time Operating System (Hard RTOS)** from a **Soft Real-Time Operating System (Soft RTOS)**?',
    correctText: 'In a Hard RTOS, missing even a single timing deadline constitutes catastrophic system failure, whereas in a Soft RTOS occasional missed deadlines degrade quality gracefully without total failure',
    correctNote: 'Hard RTOSes avoid unbounded latencies (like demand-paged virtual memory or unpredictable disk I/O) to guarantee strict deterministic deadlines.',
    distractors: [
      { text: 'Hard RTOS runs only on hard disks while Soft RTOS runs only in RAM', whyWrong: 'Hard RTOS actually avoids secondary disk paging because disk seek latencies are unpredictable!' },
      { text: 'Hard RTOS always has a faster clock GHz than Soft RTOS', whyWrong: 'Real-time means **deterministic predictability**, not necessarily highest raw throughput or clock speed.' },
      { text: 'Soft RTOS has strict zero-tolerance deadlines while Hard RTOS allows flexible delays', whyWrong: 'This completely reverses Hard and Soft real-time definitions.' },
    ],
    explanation: 'Hard real-time systems (pacemakers, aircraft flight controllers, anti-lock braking systems) require strict mathematical guarantees that critical tasks finish before deadlines. Soft real-time systems (live video streaming, VoIP, multimedia players) prioritize critical tasks but tolerate occasional frame drops.',
    conceptSummary: 'Hard RTOS = strict deterministic deadlines (missile/pacemaker/ABS); Soft RTOS = degraded QoS on missed deadline (audio/video streaming).',
    example: 'VxWorks and FreeRTOS are used for Hard RTOS; Linux with multimedia priority scheduling acts as Soft RTOS.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'hard-vs-soft-rtos',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'In Multiprocessor systems, how does **Symmetric Multiprocessing (SMP)** differ from **Asymmetric Multiprocessing (AMP)**?',
    correctText: 'In SMP, all processors are equal peers running copies of the OS and scheduling from a shared/peer ready pool; in AMP, one master processor controls the system and assigns tasks to slave processors',
    correctNote: 'Modern desktop/server OSes (Linux, Windows, macOS) almost universally use SMP across multi-core CPUs.',
    distractors: [
      { text: 'In SMP, processors have different instruction sets, while in AMP all processors are identical', whyWrong: 'SMP uses identical peer processors; AMP uses a boss/worker (master/slave) control structure.' },
      { text: 'SMP cannot share main memory, whereas AMP shares main memory', whyWrong: 'Both SMP and AMP are tightly coupled multiprocessor systems sharing physical RAM.' },
      { text: 'AMP is used by every modern multi-core Windows and Linux PC', whyWrong: 'Modern general-purpose OSes use SMP so no single master CPU becomes a bottleneck.' },
    ],
    explanation: 'In Asymmetric Multiprocessing (master-slave), a boss processor handles OS scheduling and I/O while worker processors execute assigned user tasks—creating a single point of failure/bottleneck. In Symmetric Multiprocessing (SMP), every processor participates equally in executing OS and user processes.',
    conceptSummary: 'SMP = Peer processors, all run OS, scalable (modern standard); AMP = Master-slave hierarchy.',
    example: 'An 8-core Intel/AMD laptop running Linux uses SMP across all 8 cores.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'smp-vs-amp',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What is the fundamental difference between a **Network Operating System (NOS)** and a true **Distributed Operating System (DOS)**?',
    correctText: 'A NOS lets autonomous machines share files/printers while users remain aware of separate machines; a Distributed OS presents a collection of independent networked nodes as a **Single System Image** transparently',
    correctNote: 'Transparency (location, migration, replication, failure) is the defining hallmark of a Distributed OS.',
    distractors: [
      { text: 'A NOS requires shared physical RAM across computers while a Distributed OS uses Ethernet', whyWrong: 'Both communicate over networks (loosely coupled); tightly coupled shared RAM is a Multiprocessor system.' },
      { text: 'A Distributed OS cannot connect more than two computers', whyWrong: 'Distributed OSes coordinate dozens to thousands of networked nodes.' },
      { text: 'A NOS hides all machine boundaries while a Distributed OS forces manual IP login to every node', whyWrong: 'This reverses NOS and Distributed OS transparency.' },
    ],
    explanation: 'In a Network OS (e.g., Windows Server with SMB/NFS), each computer runs its own OS and users explicitly connect to remote servers. A Distributed OS tightly integrates multiple networked nodes so users see one unified virtual uniprocessor system without knowing where processes or files physically reside.',
    conceptSummary: 'NOS = loosely coupled, users aware of distinct machines; Distributed OS = Single System Image transparency.',
    example: 'Amoeba and Plan 9 are classic Distributed OSes; Windows Server / Linux with Samba act as Network OSes.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: TANEN,
    priority: 'Medium',
    conceptTag: 'nos-vs-distributed-os',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What was the role of the **Resident Monitor** in early first/second-generation Batch Operating Systems?',
    correctText: 'A small permanently memory-resident program that automatically sequenced from one batch job to the next using control cards, reducing manual operator setup time',
    correctNote: 'Automatic job sequencing by the Resident Monitor was the historical precursor to modern OS kernels.',
    distractors: [
      { text: 'A CRT video display screen attached to a mainframe console', whyWrong: '"Monitor" here refers to a resident supervisor software program, not a display screen.' },
      { text: 'A high-level synchronization construct for multithreaded Java apps', whyWrong: 'Synchronization Monitors (Hoare/Brinch Hansen) came later in concurrency theory, distinct from the Batch Resident Monitor.' },
      { text: 'A graphical window manager with mouse support', whyWrong: 'Early batch mainframes used punch cards with no GUI or mouse.' },
    ],
    explanation: 'In early serial computing, human operators wasted huge CPU time manually loading decks of punch cards between jobs. The Resident Monitor stayed permanently in RAM, read Job Control Language (JCL) cards (`$JOB`, `$RUN`, `$END`), and automatically transferred control from one job to the next.',
    conceptSummary: 'Resident Monitor = earliest OS kernel performing automatic batch job sequencing via control cards.',
    example: 'IBM IBSYS and FMS (Fortran Monitor System) used a Resident Monitor to process batches of punch-card jobs.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'batch-resident-monitor',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What is meant by the **"Degree of Multiprogramming"** in an Operating System?',
    correctText: 'The number of processes currently residing in main memory (RAM) competing for CPU and I/O resources',
    correctNote: 'The Long-Term (Job) Scheduler controls the degree of multiprogramming; raising it too high can trigger Thrashing.',
    distractors: [
      { text: 'The total number of physical CPU cores soldered on the motherboard', whyWrong: 'CPU core count determines multiprocessing parallelism, not the degree of multiprogramming.' },
      { text: 'The number of user accounts registered in `/etc/passwd`', whyWrong: 'Idle registered accounts do not occupy RAM as active processes.' },
      { text: 'The clock speed of the processor measured in GHz', whyWrong: 'Clock speed is hardware frequency, unrelated to degree of multiprogramming.' },
    ],
    explanation: 'The Degree of Multiprogramming is the count of active processes currently loaded in main memory. Increasing it generally boosts CPU utilization up to an optimal point, beyond which excessive page faults cause Thrashing.',
    conceptSummary: 'Degree of Multiprogramming = number of processes in RAM (controlled by Long-Term Scheduler).',
    example: 'If 8 processes are currently loaded in RAM (Ready/Running/Blocked), the degree of multiprogramming is 8.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'degree-of-multiprogramming',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'In a multiprogrammed system where each process spends $50\\%$ ($p = 0.5$) of its time waiting for I/O, what is the theoretical CPU utilization when $n = 4$ processes are in memory simultaneously?',
    correctText: `${cpuUtil4}%`,
    correctNote: `Probability all 4 wait for I/O simultaneously is $p^n = 0.5^4 = 0.0625$, so CPU utilization is $1 - 0.0625 = 0.9375 = ${cpuUtil4}\\%$.`,
    distractors: [
      { text: '50.00%', whyWrong: '50% is the CPU utilization for only $n = 1$ process ($1 - 0.5^1$).' },
      { text: '75.00%', whyWrong: '75% is the CPU utilization for $n = 2$ processes ($1 - 0.5^2 = 0.75$).' },
      { text: '87.50%', whyWrong: '87.50% is the CPU utilization for $n = 3$ processes ($1 - 0.5^3 = 0.875$).' },
    ],
    explanation: `Assuming independent I/O waits with wait fraction $p = 0.5$, the probability that all $n = 4$ processes are waiting for I/O at the exact same instant is $p^n = (0.5)^4 = 1/16 = 0.0625$. Therefore, CPU utilization $= 1 - p^n = 1 - 0.0625 = 0.9375 = ${cpuUtil4}\\%$.`,
    conceptSummary: 'Tanenbaum Multiprogramming CPU Utilization Formula: $\\text{CPU Utilization} = 1 - p^n$ ($p$ = I/O wait fraction, $n$ = processes in RAM).',
    example: 'Adding processes from $n=1$ (50%) to $n=4$ (93.75%) dramatically reduces idle CPU time.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: TANEN,
    priority: 'High',
    conceptTag: 'multiprogramming-cpu-utilization-formula',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What is the difference between **Throughput**, **Turnaround Time**, and **Response Time** as OS performance metrics?',
    correctText: 'Throughput = processes completed per unit time; Turnaround Time = total time from submission to completion; Response Time = time from submission until the FIRST response is produced',
    correctNote: 'Batch OSes optimize Throughput & Turnaround Time; Interactive Time-Sharing OSes optimize Response Time.',
    distractors: [
      { text: 'Throughput measures delay per user click, while Response Time measures jobs per hour', whyWrong: 'This completely swaps Throughput and Response Time.' },
      { text: 'Turnaround Time equals Waiting Time minus Burst Time', whyWrong: 'Turnaround Time = Completion Time − Arrival Time = Waiting Time + Burst Time.' },
      { text: 'Response Time and Turnaround Time are always numerically identical in Round Robin scheduling', whyWrong: 'In Round Robin, a job often produces its first response on its first quantum long before its final completion.' },
    ],
    explanation: 'OS performance is evaluated via distinct criteria: Throughput (maximize completions/sec), Turnaround Time (minimize `CT - AT`), Waiting Time (minimize time spent in ready queue), and Response Time (minimize `FirstCPU - AT` for interactive responsiveness).',
    conceptSummary: 'Maximize: CPU Util & Throughput. Minimize: Turnaround Time, Waiting Time, Response Time.',
    example: 'A web server cares about Throughput (req/s) and Response Time (latency); a nightly payroll batch job cares about Turnaround Time.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'os-performance-metrics',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What is a **Clustered System** in Operating Systems architecture, and what primary advantage does it provide over a single SMP machine?',
    correctText: 'Multiple independent computer nodes interconnected over a fast LAN/SAN sharing storage to deliver **High Availability (failover)** and horizontal scalability',
    correctNote: 'If one node crashes in an asymmetric or symmetric cluster, surviving nodes automatically take over its workload.',
    distractors: [
      { text: 'A single CPU with multiple ALUs sharing an L1 cache', whyWrong: 'Multiple ALUs inside one core is superscalar execution, not a cluster.' },
      { text: 'Grouping disk sectors into contiguous blocks inside FAT32', whyWrong: 'Disk block grouping is a filesystem "cluster", distinct from a Clustered Computer System.' },
      { text: 'Running only one process at a time without interrupts', whyWrong: 'Clusters run massive concurrent workloads across multiple machines.' },
    ],
    explanation: 'Clustered systems join two or more independent systems (nodes) typically sharing a storage-area network (SAN). Asymmetric clustering keeps a hot-standby node monitoring the active node, while symmetric clustering runs workloads on all nodes while monitoring each other for High Availability.',
    conceptSummary: 'Clustered System = interconnected autonomous nodes + shared storage -> High Availability & High-Performance Computing (HPC).',
    example: 'Database failover clusters and Beowulf HPC clusters.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'os-clustered-systems',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'Which type of Operating System is specifically designed to run inside dedicated hardware devices (microwaves, automotive ECUs, IoT sensors) under tight RAM, power, and real-time constraints?',
    correctText: 'Embedded Operating System',
    correctNote: 'Embedded OSes have minimal memory footprints, deterministic behavior, and often run directly from ROM/Flash.',
    distractors: [
      { text: 'Mainframe Batch Operating System', whyWrong: 'Mainframe OSes serve massive enterprise transaction volumes with huge memory and I/O subsystems.' },
      { text: 'Desktop Time-Sharing Operating System', whyWrong: 'Desktop OSes prioritize rich GUI multitasking and require gigabytes of RAM.' },
      { text: 'Supercomputer Grid Operating System', whyWrong: 'Grid systems coordinate huge geographically distributed compute clusters.' },
    ],
    explanation: 'Embedded Operating Systems (such as FreeRTOS, VxWorks, QNX, Embedded Linux) control dedicated hardware appliances with strict memory, energy, reliability, and real-time constraints, often lacking traditional desktop UIs or general-purpose user shells.',
    conceptSummary: 'Embedded OS = dedicated appliance control, small footprint, low power, often real-time (FreeRTOS, QNX, VxWorks).',
    example: 'Automotive Engine Control Units (ECUs), smartwatches, and medical infusion pumps run Embedded OSes.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: TANEN,
    priority: 'Low',
    conceptTag: 'embedded-os',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'In Operating System history, what major limitation of **Simple Batch Systems** (without multiprogramming) motivated the invention of Multiprogramming?',
    correctText: 'Severe CPU underutilization because the CPU sat completely idle during every slow I/O operation (disk/tape/printer waits)',
    correctNote: 'Even though Resident Monitors automated job transitions, running one job at a time left the CPU idle 70–90% of the time during I/O.',
    distractors: [
      { text: 'Batch systems could not execute Fortran or COBOL programs', whyWrong: 'Batch systems were built primarily to run Fortran and COBOL scientific/business jobs.' },
      { text: 'Batch systems lacked magnetic tape drives', whyWrong: 'Batch systems heavily relied on magnetic tape drives and card readers.' },
      { text: 'Batch systems had too much graphical GUI overhead', whyWrong: 'Batch systems had no GUI at all.' },
    ],
    explanation: 'In uniprogrammed batch systems, whenever the single active job waited for mechanical I/O, the expensive mainframe CPU sat idle. Multiprogramming solved this by holding multiple jobs in RAM simultaneously so the CPU could switch to a ready job during I/O waits.',
    conceptSummary: 'Evolution chain: Serial -> Simple Batch (auto-sequence) -> Spooling (disk I/O overlap) -> Multiprogramming (CPU util) -> Time-Sharing (interactive).',
    example: 'If an I/O-bound batch job computes for 1 ms and waits 9 ms for tape, single-job CPU utilization is only 10%.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'batch-to-multiprogramming-motivation',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What is the **Kernel** of an Operating System?',
    correctText: 'The single core program that remains permanently resident in main memory from boot until shutdown, managing CPU, memory, interrupts, and hardware devices',
    correctNote: 'Everything else—shells, compilers, editors, browsers—runs as system utilities or user applications outside the kernel.',
    distractors: [
      { text: 'The graphical desktop wallpaper and icon manager', whyWrong: 'Desktop environments (GNOME, Explorer) run in user space, not as the kernel.' },
      { text: 'The BIOS firmware chip soldered onto the motherboard', whyWrong: 'BIOS/UEFI bootstraps the hardware and loads the OS kernel, but is firmware, not the OS kernel.' },
      { text: 'The temporary swap file stored on the hard drive', whyWrong: 'Swap space is secondary storage for virtual memory pages, not the kernel.' },
    ],
    explanation: 'As Silberschatz states, "The one program running at all times on the computer is the kernel." It executes in privileged kernel mode and arbitrates all access to hardware resources.',
    conceptSummary: 'Kernel = core memory-resident privileged component of the OS; Shell = user interface wrapper around the kernel.',
    example: 'Linux (`vmlinuz`) is technically a kernel; distributions like Ubuntu bundle the Linux kernel with GNU utilities and a desktop.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'os-kernel-definition',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'What is the difference between **Concurrency** and **Parallelism** in Operating Systems?',
    correctText: 'Concurrency means multiple tasks make interleaved progress over time (possible even on a single CPU core), whereas Parallelism means multiple tasks physically execute at the exact same instant across multiple CPU cores',
    correctNote: 'Parallelism implies concurrency, but concurrency does NOT require parallelism (a single-core time-sharing OS is concurrent, not parallel).',
    distractors: [
      { text: 'Concurrency requires at least 4 CPU cores while Parallelism works on 1 CPU core', whyWrong: 'This completely reverses Concurrency and Parallelism.' },
      { text: 'Concurrency and Parallelism are exact synonyms in OS theory', whyWrong: 'Silberschatz explicitly distinguishes them: Concurrency = interleaved progress on >=1 core; Parallelism = simultaneous execution on >1 core.' },
      { text: 'Parallelism applies only to disk I/O while Concurrency applies only to RAM', whyWrong: 'Both describe execution of tasks/threads on processors.' },
    ],
    explanation: 'On a single-core CPU, rapid time-slicing gives concurrency (tasks overlap in lifetime and interleave execution). On a multi-core CPU, tasks execute simultaneously at the exact same clock cycle, achieving true parallelism.',
    conceptSummary: 'Concurrency = dealing with multiple tasks at once (interleaving, >=1 core); Parallelism = executing multiple tasks simultaneously (>=2 cores).',
    example: '1 core running T1, T2 via Round Robin = Concurrent; 2 cores running T1 on Core 0 and T2 on Core 1 simultaneously = Parallel.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'concurrency-vs-parallelism',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'In an Operating System, what is the role of the **Hardware Timer (Programmable Interval Timer)** in protecting the CPU?',
    correctText: 'It generates periodic hardware interrupts so no user process can enter an infinite loop and permanently monopolize the CPU',
    correctNote: 'Modifying the timer counter is a privileged instruction allowed only in Kernel Mode.',
    distractors: [
      { text: 'It displays the wall-clock calendar date on the desktop taskbar only', whyWrong: 'That is handled by the Real-Time Clock (RTC); the OS interval timer enforces CPU preemption.' },
      { text: 'It slows down fast memory chips to match hard disk speeds', whyWrong: 'The timer triggers periodic scheduling interrupts; it does not throttle RAM.' },
      { text: 'It compiles user C programs on a fixed schedule', whyWrong: 'The timer is a CPU hardware protection mechanism, unrelated to compilation.' },
    ],
    explanation: 'Without a hardware timer, a buggy or malicious user process running `while(1);` without making any system call would hang the entire OS forever. Before dispatching a user process, the OS loads a timer counter; when it reaches zero, a hardware interrupt forcibly returns control to the OS kernel.',
    conceptSummary: 'Hardware Timer = guarantees OS regains CPU control from infinite user loops (preemptive protection).',
    example: 'Setting the timer interrupt every 10 ms enables Round Robin time-sharing and prevents CPU hogging.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'hardware-timer-cpu-protection',
  },
  {
    subChapter: 'Definition, Design Goals & Evolution',
    questionText: 'Which of the following is an example of **Graceful Degradation (Fault Tolerance)** in a Multiprocessor OS?',
    correctText: 'If 1 CPU out of 8 fails, the system continues operating reliably at roughly 7/8ths capacity rather than halting completely',
    correctNote: 'Also called "Fail-Soft" operation, graceful degradation increases system reliability.',
    distractors: [
      { text: 'Immediately formatting the hard drive when an application crashes', whyWrong: 'Formatting destroys data rather than degrading gracefully.' },
      { text: 'Reducing screen brightness when opening a text editor', whyWrong: 'Display dimming is power management, not fault tolerance.' },
      { text: 'Killing all user processes whenever a single process divides by zero', whyWrong: 'Process isolation kills only the offending process, not all processes.' },
    ],
    explanation: 'In multiprocessor systems where workload is distributed across $N$ processors, the failure of a single processor does not halt the system; instead, the remaining $N-1$ processors pick up its work, slowing down proportionally (Graceful Degradation).',
    conceptSummary: 'Graceful Degradation (Fail-Soft) = continuing operation at reduced capacity upon partial hardware failure.',
    example: 'An SMP server with 4 CPUs stays online at 75% capacity if 1 CPU fails.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'graceful-degradation',
  },

  // =========================================================================
  // 2. STRUCTURE & FUNCTIONS OF OPERATING SYSTEM (18 Questions)
  // =========================================================================
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'In Dual-Mode OS protection, what hardware mechanism distinguishes whether the CPU is executing untrusted user code or privileged OS kernel code?',
    correctText: 'A hardware **Mode Bit** inside the CPU status register (`1` = User Mode, `0` = Kernel/Supervisor Mode)',
    correctNote: 'If user code attempts a privileged instruction while Mode Bit = 1, the CPU hardware does NOT execute it and instead traps to the OS.',
    distractors: [
      { text: 'A software boolean variable stored inside `main()` of every user program', whyWrong: 'A user-space variable could be overwritten by malicious programs; protection MUST be enforced in CPU hardware.' },
      { text: 'The file extension (`.exe` vs `.txt`) checked by the hard disk controller', whyWrong: 'CPU execution privileges depend on the hardware mode bit (protection rings), not filename extensions.' },
      { text: 'The parity bit on the USB keyboard cable', whyWrong: 'Peripheral bus parity has nothing to do with CPU privilege modes.' },
    ],
    explanation: 'Dual-mode operation relies on a hardware Mode Bit (or x86 Privilege Rings: Ring 0 = Kernel, Ring 3 = User). At boot time, the system starts in Kernel Mode (`0`), loads the OS, and switches to User Mode (`1`) before launching user applications. Any interrupt, trap, or system call switches hardware back to Kernel Mode (`0`).',
    conceptSummary: 'Mode Bit: `0` = Kernel/Supervisor/Monitor Mode (Ring 0); `1` = User Mode (Ring 3). Hardware blocks privileged ops in User Mode.',
    example: 'Executing `HLT` (halt CPU) or disabling interrupts in User Mode triggers a hardware trap (General Protection Fault) to the OS.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'dual-mode-bit-protection',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'Which of the following CPU instructions MUST be a **Privileged Instruction** (restricted exclusively to Kernel Mode)?',
    correctText: 'Disabling interrupts (`CLI`), modifying the Base/Limit or Page Table Base Register, switching to User Mode, and direct I/O port access',
    correctNote: 'Allowing user code to disable interrupts or alter memory-protection registers would let a user process hijack the entire computer.',
    distractors: [
      { text: 'Reading the system time-of-day clock or adding two general-purpose registers (`ADD R1, R2`)', whyWrong: 'Arithmetic operations and reading the clock are safe non-privileged instructions allowed in User Mode.' },
      { text: 'Calling a local recursive function or pushing onto the user stack', whyWrong: 'Normal user function calls and stack pushes are non-privileged.' },
      { text: 'Clearing the zero flag or branching on equal (`BEQ`)', whyWrong: 'Regular ALU and branch instructions are non-privileged.' },
    ],
    explanation: 'Any instruction that could compromise system integrity—such as masking/disabling interrupts, halting the CPU, modifying MMU/page-table/timer registers, or performing raw I/O—must be privileged (executable only in Kernel Mode).',
    conceptSummary: 'Privileged instructions: Disable interrupts, I/O ops, Halt CPU, Set Timer, Modify MMU/PTBR, Switch mode.',
    example: 'Reading the clock = non-privileged; Setting the hardware timer or system clock = privileged!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'privileged-instructions',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'How does a user-space application legally request a privileged service (like opening a file or creating a process) from the Operating System kernel?',
    correctText: 'By invoking a **System Call**, which triggers a software interrupt (**Trap**) switching the CPU from User Mode to Kernel Mode',
    correctNote: 'Programs typically call a standard library API (like POSIX `open()` or Win32 `CreateFile()`), which executes the underlying `syscall`/`int 0x80` trap instruction.',
    distractors: [
      { text: 'By directly jumping to a hardcoded kernel RAM address using a C `goto` statement', whyWrong: 'Hardware memory protection immediately traps and kills user processes attempting direct kernel memory access.' },
      { text: 'By rebooting the computer into BIOS mode before every file read', whyWrong: 'System calls switch CPU modes in nanoseconds without rebooting.' },
      { text: 'By setting the hardware mode bit to `0` directly in user code', whyWrong: 'Clearing the mode bit is itself a privileged instruction—only hardware traps/interrupts can enter Kernel Mode safely.' },
    ],
    explanation: 'A System Call provides the programmatic interface between a running process and the OS. The user process places the syscall number and parameters in registers/stack and executes a Trap instruction (`syscall` on x86-64, `SVC` on ARM), safely transitioning to a verified kernel entry vector.',
    conceptSummary: 'User App -> Library API (`printf`/`fopen`) -> System Call (`write`/`open`) -> Software Trap -> Kernel Mode Service -> Return to User Mode.',
    example: 'C `printf()` internally invokes the `write()` system call on Linux or `WriteFile()` on Windows.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'system-call-trap-mechanism',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is the fundamental trade-off between a **Monolithic Kernel** (e.g., traditional UNIX/Linux) and a **Microkernel** (e.g., Mach, QNX, MINIX 3)?',
    correctText: 'Monolithic kernels run all OS services in one kernel address space (high speed, lower reliability on driver bugs); Microkernels move file systems and drivers to user space (higher reliability/modularity, but extra IPC message-passing overhead)',
    correctNote: 'In a microkernel, a crashing device driver only restarts a user-space server instead of causing a whole-OS kernel panic.',
    distractors: [
      { text: 'Microkernels run faster than monolithic kernels because they eliminate all IPC message passing', whyWrong: 'Microkernels actually incur MORE overhead specifically due to frequent user-to-kernel IPC message passing.' },
      { text: 'Monolithic kernels cannot support multitasking or virtual memory', whyWrong: 'Linux and BSD are monolithic (modular) kernels with full preemptive multitasking and virtual memory.' },
      { text: 'Microkernels place every device driver and file system inside Ring 0 kernel space', whyWrong: 'Moving drivers, file systems, and network stacks OUT of Ring 0 into user space is the defining feature of a microkernel.' },
    ],
    explanation: 'A Monolithic kernel runs scheduling, VFS, networking, and drivers in a single privileged address space: fast direct function calls, but one driver bug crashes the whole OS. A Microkernel keeps only minimal IPC, basic scheduling, and low-level memory management in kernel mode—improving security and fault isolation at the cost of IPC overhead.',
    conceptSummary: 'Monolithic = Fast, single kernel space, low fault isolation (Linux/UNIX); Microkernel = Minimal kernel + user-space servers, high reliability, IPC overhead (QNX/MINIX).',
    example: 'Windows NT and macOS (XNU) adopt a **Hybrid** architecture combining microkernel modularity with monolithic speed for critical subsystems.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'monolithic-vs-microkernel',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is the primary disadvantage of a strict **Layered Operating System** architecture (such as Dijkstra’s THE OS)?',
    correctText: 'Carefully ordering layers without circular dependencies is difficult, and every system call incurs performance overhead traversing multiple intermediate layers',
    correctNote: 'For example, Virtual Memory needs the Disk Driver (for paging), while the Disk Driver may need Virtual Memory buffers—creating a cyclic dependency!',
    distractors: [
      { text: 'Layered systems are impossible to debug because lower layers depend on higher layers', whyWrong: 'Debugging is actually the *advantage* of layering, because layer $N$ uses ONLY services of layer $N-1$.' },
      { text: 'Layered systems forbid hardware interrupts', whyWrong: 'Hardware resides cleanly at Layer 0.' },
      { text: 'Layered systems require every user program to run in Kernel Mode', whyWrong: 'User applications reside at the outermost unprivileged Layer $N$.' },
    ],
    explanation: 'In a strict layered OS (Layer 0 = Hardware up to Layer N = User Interface), each layer calls ONLY layers strictly below it. While great for modular verification, real OS components have mutual dependencies (e.g., backing store vs memory manager) and passing parameters through many layers hurts performance.',
    conceptSummary: 'Layered OS: Pros = modular debugging & verification; Cons = cyclic dependency dilemma & multi-layer call overhead.',
    example: 'Dijkstra’s THE OS (6 layers) and MULTICS rings are classic layered designs.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'layered-os-tradeoffs',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is the exact chronological **Booting Sequence** of a typical computer system from power-on to user login?',
    correctText: 'Power-On -> BIOS/UEFI firmware & POST -> Bootloader (MBR/GPT, e.g., GRUB) -> OS Kernel loads & initializes hardware -> First user-space process (`init`/`systemd`) starts services',
    correctNote: 'Because RAM is volatile and empty at power-on, non-volatile ROM/Flash firmware (BIOS/UEFI) starts the chain ("pulling itself up by its bootstraps").',
    distractors: [
      { text: 'OS Kernel loads -> BIOS runs POST -> Bootloader formats RAM -> CPU powers on', whyWrong: 'BIOS/UEFI and POST must initialize hardware BEFORE the bootloader or OS kernel can be read from disk.' },
      { text: 'User Shell starts -> `systemd` starts -> Bootloader runs -> POST runs', whyWrong: 'This is completely backwards.' },
      { text: 'Hard Disk directly executes `.java` files without firmware or kernel', whyWrong: 'Hardware initialization via BIOS/UEFI and kernel loading are mandatory first.' },
    ],
    explanation: 'On power-on, the CPU jumps to a fixed reset vector in non-volatile BIOS/UEFI firmware, runs POST (Power-On Self-Test), locates a bootable device, loads the Bootloader (from MBR or EFI System Partition, e.g., GRUB / Windows Boot Manager), which loads the OS Kernel into RAM, which in turn spawns PID 1 (`init`/`systemd`).',
    conceptSummary: 'Boot Sequence: Power -> BIOS/UEFI + POST -> Bootloader (GRUB/MBR/EFI) -> OS Kernel -> `init`/`systemd` (PID 1).',
    example: 'On Linux, GRUB loads `vmlinuz` and `initramfs`, mounts root `/`, and launches `/sbin/init` (systemd).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'os-booting-sequence',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is the difference between a **Hardware Interrupt** and a **Software Trap (Exception)**?',
    correctText: 'A Hardware Interrupt is **asynchronous** (triggered by external devices like keyboard, disk, or timer independently of the current instruction), whereas a Trap is **synchronous** (caused directly by the currently executing instruction, such as a system call or divide-by-zero)',
    correctNote: 'Both use the Interrupt Vector Table (IVT/IDT) to jump to a kernel handler after saving CPU state.',
    distractors: [
      { text: 'Hardware interrupts are synchronous with user instructions while Traps are asynchronous external signals', whyWrong: 'This completely swaps asynchronous (Hardware Interrupt) and synchronous (Trap/Exception).' },
      { text: 'Hardware interrupts switch to Kernel Mode, whereas Traps stay in User Mode', whyWrong: 'Both hardware interrupts and traps transition the CPU safely into Kernel Mode.' },
      { text: 'Traps can only be caused by hardware power failure', whyWrong: 'Power failure is an asynchronous hardware interrupt (NMI); traps come from executing instructions (syscalls, page faults, invalid opcodes).' },
    ],
    explanation: 'An external I/O controller or timer raises an asynchronous Hardware Interrupt at any moment via the CPU IRQ line. A Trap (Exception) is synchronously generated by the CPU executing a specific instruction—either intentionally (System Call) or due to an error (Division by Zero, Page Fault, Invalid Memory Access).',
    conceptSummary: 'Hardware Interrupt = asynchronous external event (I/O, timer); Trap/Exception = synchronous instruction event (syscall, divide-by-0, page fault).',
    example: 'Pressing a key = Hardware Interrupt; Executing `int 0x80` or `x / 0` = Software Trap.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'interrupt-vs-trap',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is the purpose of the **Interrupt Vector Table (IVT / IDT)** in an Operating System?',
    correctText: 'An array of memory addresses (pointers) stored in low/protected memory that maps each interrupt/trap number directly to the starting address of its Interrupt Service Routine (ISR)',
    correctNote: 'Vectored interrupts let the CPU jump straight to the exact device handler in $O(1)$ time without polling every device.',
    distractors: [
      { text: 'A table storing user login passwords encrypted with SHA-256', whyWrong: 'User passwords live in `/etc/shadow` or SAM, unrelated to hardware interrupts.' },
      { text: 'A list of open TCP ports managed by the firewall', whyWrong: 'Network port tables belong to the TCP/IP stack.' },
      { text: 'A cache of recently accessed disk directory names', whyWrong: 'Directory caching is the dentry cache in the VFS layer.' },
    ],
    explanation: 'When interrupt number $k$ arrives, the CPU saves the Program Counter (PC) and Status Register (PSW), indexes entry $k$ in the Interrupt Vector Table (IDT on x86), switches to Kernel Mode, and transfers control directly to the corresponding Interrupt Service Routine (ISR).',
    conceptSummary: 'IVT/IDT = Table mapping Interrupt Number -> ISR address for fast $O(1)$ vectored interrupt dispatch.',
    example: 'On x86, interrupt vector 14 maps directly to the OS Page Fault Handler ISR.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'interrupt-vector-table',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'How does **DMA (Direct Memory Access)** significantly improve Operating System I/O performance for high-speed devices like disks and network cards?',
    correctText: 'The DMA controller transfers an entire block of bytes directly between the I/O device and main memory, generating only **ONE interrupt per block** instead of interrupting the CPU for every single byte',
    correctNote: 'While DMA transfers data (via cycle stealing), the CPU stays free to execute other processes.',
    distractors: [
      { text: 'DMA allows user processes to bypass the OS kernel and write to any RAM address', whyWrong: 'DMA transfers are strictly programmed and authorized by Kernel Mode device drivers.' },
      { text: 'DMA doubles the number of CPU interrupts per byte transferred', whyWrong: 'DMA drastically REDUCES interrupts from once-per-byte to once-per-entire-block.' },
      { text: 'DMA replaces main memory (RAM) with L1 CPU registers', whyWrong: 'DMA moves blocks directly into/out of main memory (RAM).' },
    ],
    explanation: 'Under Interrupt-Driven I/O without DMA, transferring a 4 KB disk block would interrupt the CPU 4,096 times (once per byte). With DMA, the OS writes source, destination, and byte count to the DMA controller; DMA moves all 4 KB directly into RAM and raises just 1 completion interrupt.',
    conceptSummary: 'DMA = Direct device <-> RAM block transfer -> 1 interrupt per block (vs 1 per byte), freeing the CPU.',
    example: 'Reading a 4 KB SSD page uses DMA to fill RAM while the CPU runs another thread, interrupting once when complete.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'dma-io-performance',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'How does a **Type-1 (Bare-Metal) Hypervisor** differ from a **Type-2 (Hosted) Hypervisor** in OS Virtualization?',
    correctText: 'Type-1 runs directly on physical server hardware without a host OS (e.g., VMware ESXi, Xen, Hyper-V), whereas Type-2 runs as an application on top of an existing host OS (e.g., VirtualBox, VMware Workstation)',
    correctNote: 'Type-1 hypervisors deliver higher performance and isolation for enterprise data centers and cloud providers.',
    distractors: [
      { text: 'Type-1 runs on top of Windows/macOS while Type-2 runs directly on bare metal', whyWrong: 'This completely reverses Type-1 and Type-2 hypervisors.' },
      { text: 'Type-2 hypervisors cannot run Linux guest operating systems', whyWrong: 'VirtualBox and VMware Workstation (Type-2) routinely run Linux, Windows, and BSD guests.' },
      { text: 'Type-1 hypervisors can run only one virtual machine at a time', whyWrong: 'Type-1 hypervisors routinely host dozens or hundreds of concurrent VMs on data-center servers.' },
    ],
    explanation: 'Virtual Machine Monitors (Hypervisors) come in two forms: Type-1 (Native/Bare-Metal: VMware ESXi, Microsoft Hyper-V, Xen) sits directly on hardware; Type-2 (Hosted: Oracle VirtualBox, VMware Workstation) runs as a user application atop a Host OS.',
    conceptSummary: 'Type-1 Hypervisor = Bare-metal (ESXi, Hyper-V, Xen); Type-2 Hypervisor = Hosted on OS (VirtualBox, VMware Workstation).',
    example: 'Cloud servers (AWS/Azure) use bare-metal Type-1 hypervisors (KVM/Nitro/Hyper-V); developers test Linux on Windows using Type-2 VirtualBox.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'type1-vs-type2-hypervisor',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What are the five classic categories of Operating System **System Calls** as classified by Silberschatz?',
    correctText: 'Process Control, File Management, Device Management, Information Maintenance, and Communications (plus Protection)',
    correctNote: 'Examples: `fork()`/`exit()` (Process), `open()`/`read()` (File), `ioctl()` (Device), `getpid()`/`time()` (Info), `pipe()`/`shmget()` (Comm).',
    distractors: [
      { text: 'Lexical Analysis, Parsing, Semantic Checking, Optimization, and Code Generation', whyWrong: 'Those are the phases of a Compiler, not OS system call categories.' },
      { text: 'Physical, Data Link, Network, Transport, and Application', whyWrong: 'Those are OSI/TCP-IP networking layers.' },
      { text: 'DDL, DML, DCL, TCL, and DQL', whyWrong: 'Those are SQL database command sub-languages.' },
    ],
    explanation: 'Silberschatz groups OS system calls into Process Control (`fork`, `exec`, `wait`, `exit`), File Management (`open`, `read`, `write`, `close`), Device Management (`ioctl`, `read`, `write`), Information Maintenance (`getpid`, `alarm`, `time`), Communications (`pipe`, `socket`, `mmap`), and Protection (`chmod`, `umask`).',
    conceptSummary: 'Syscall categories: Process Control, File Mgmt, Device Mgmt, Info Maintenance, Communications, Protection.',
    example: '`fork()` -> Process Control; `open()` -> File Management; `chmod()` -> Protection.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'system-call-categories',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is a **Loadable Kernel Module (LKM)** in modern OS architectures like Linux and Solaris?',
    correctText: 'A modular object file (e.g., device driver or file system) that can be dynamically linked into and unloaded from the running kernel at runtime without rebooting or recompiling the entire kernel',
    correctNote: 'LKMs combine the extensibility of microkernels/layered systems with the direct-call speed of monolithic kernels.',
    distractors: [
      { text: 'A user-space web browser plugin running inside Chrome', whyWrong: 'LKMs run inside Kernel Mode with full kernel performance.' },
      { text: 'A BIOS chip replacement installed with a soldering iron', whyWrong: 'LKMs are software modules loaded via `insmod`/`modprobe`.' },
      { text: 'A static C++ template library linked only during compile time', whyWrong: 'LKMs load dynamically into a live running kernel.' },
    ],
    explanation: 'Modern Linux uses a Modular Kernel architecture: the core kernel stays compact while device drivers, filesystems (ext4, NTFS), and network protocols load dynamically as LKMs (`modprobe`/`rmmod`) with zero IPC overhead once loaded.',
    conceptSummary: 'Modular Kernel (LKMs) = Dynamic kernel extensibility (no reboot) + direct monolithic function-call speed.',
    example: 'Plugging in a USB Wi-Fi dongle causes Linux `udev` to dynamically load its `.ko` kernel module via `modprobe`.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'loadable-kernel-modules',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'Which three general methods are used by Operating Systems to pass parameters from a user program to the kernel during a System Call?',
    correctText: 'Via CPU Registers, via a Memory Block/Table (passing its base address in a register), or by Pushing parameters onto the Stack',
    correctNote: 'Registers are fastest for few parameters; Block/Stack handles arbitrarily many parameters (used by Linux & Solaris).',
    distractors: [
      { text: 'Via HTML cookies, SQL tables, and DNS queries', whyWrong: 'Those are high-level network/database protocols, not low-level CPU syscall ABI mechanisms.' },
      { text: 'By writing parameters to a text file on a floppy disk', whyWrong: 'Disk I/O itself requires system calls and would be millions of times too slow.' },
      { text: 'Parameters cannot be passed to system calls; syscalls always take zero arguments', whyWrong: 'Nearly all syscalls (`open(path, flags)`, `read(fd, buf, count)`) require parameters.' },
    ],
    explanation: 'Passing parameters in CPU registers is fastest (e.g., x86-64 Linux passes up to 6 syscall args in `rdi, rsi, rdx, r10, r8, r9`). When more parameters are needed, they are stored in a memory block (pointer passed in a register) or pushed onto the stack by the program and popped by the OS.',
    conceptSummary: '3 Syscall parameter-passing methods: (1) CPU Registers, (2) Memory Block + address in register, (3) Stack.',
    example: 'Linux x86-64 `write(1, buf, 12)` places syscall number `1` in `rax` and arguments in `rdi, rsi, rdx`.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'syscall-parameter-passing',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is the distinction between **Policy** and **Mechanism** in Operating System design?',
    correctText: '**Mechanism** determines *how* to do something (e.g., timer hardware & context switch code), while **Policy** determines *what* will be done (e.g., how long a time quantum should be or which priority class goes first)',
    correctNote: 'Separating policy from mechanism ensures that changing scheduling or security policies does not require rewriting low-level OS mechanisms.',
    distractors: [
      { text: 'Mechanism decides user goals while Policy implements assembly instructions', whyWrong: 'This reverses Mechanism ("how") and Policy ("what").' },
      { text: 'Policy is implemented in silicon hardware while Mechanism is written in legal contracts', whyWrong: 'Mechanism is low-level software/hardware capability; Policy is configurable decision strategy.' },
      { text: 'Modern OSes deliberately hardcode policy and mechanism together so policies can never change', whyWrong: 'Hardcoding policy into mechanism is a major anti-pattern in OS engineering.' },
    ],
    explanation: 'A foundational OS engineering rule (Silberschatz): separate Mechanism ("how") from Policy ("what"). For instance, the timer construct is a *mechanism* for CPU protection, whereas choosing whether a user gets a 20 ms or 100 ms quantum is a *policy* decision.',
    conceptSummary: 'Mechanism = HOW to perform an action; Policy = WHAT decision to make. Keep them separated for flexibility!',
    example: 'Mechanism: Priority queue & preemption hardware. Policy: Interactive tasks get higher priority than background batch tasks.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'os-policy-vs-mechanism',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'Why do application programmers typically invoke a standard **API** (like POSIX `fopen()` or Win32 `CreateFile()`) instead of coding raw **System Calls** directly?',
    correctText: 'For program **portability** across OSes/hardware and ease of use (APIs hide architecture-specific trap instructions, register conventions, and add buffering)',
    correctNote: 'Code written to the POSIX API compiles across Linux, macOS, and BSD despite differing low-level syscall numbers.',
    distractors: [
      { text: 'Because APIs execute directly in Kernel Mode without ever triggering a System Call', whyWrong: 'Whenever an API needs OS services (disk/network/process), it still invokes the underlying System Call.' },
      { text: 'Because raw system calls are strictly forbidden in C and C++ programs', whyWrong: 'C/C++ programs CAN invoke `syscall()` directly when needed, though it reduces portability.' },
      { text: 'Because APIs never allocate any memory', whyWrong: 'APIs like `fopen()` actually allocate internal user-space buffers to reduce syscall frequency.' },
    ],
    explanation: 'Standard APIs (Win32, POSIX, Java API) provide a clean, portable abstraction above raw kernel system calls. Furthermore, buffered library calls like `fprintf()` coalesce many small writes into a single `write()` system call, reducing costly user-to-kernel mode switches.',
    conceptSummary: 'API over raw Syscalls = Portability + Simplicity + User-space buffering (fewer expensive kernel traps).',
    example: 'Calling `fputc()` 1,000 times buffers bytes in user space and makes just 1 `write()` syscall.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'api-vs-raw-syscall',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'What is the role of the **Command Interpreter (Shell)** in an Operating System?',
    correctText: 'It is a user-space interface program (e.g., Bash, Zsh, PowerShell) that reads user commands, parses them, and invokes OS system calls to execute the requested programs',
    correctNote: 'In UNIX/Linux, the shell is NOT part of the kernel—users can freely choose between `sh`, `bash`, `zsh`, or `fish`.',
    distractors: [
      { text: 'It is the hardware memory controller inside the CPU', whyWrong: 'The shell is software running in user space, not CPU hardware.' },
      { text: 'It is permanently locked inside Ring 0 kernel space and cannot be replaced', whyWrong: 'Because the shell is an ordinary user-space process, it is easily customizable and replaceable.' },
      { text: 'It translates Java `.class` bytecode into x86 instructions', whyWrong: 'That is the JVM JIT compiler, not the OS shell.' },
    ],
    explanation: 'The OS provides two main user interfaces: Command-Line Interface (CLI / Shell) and Graphical User Interface (GUI). The shell reads commands from keyboard or script files and launches programs via `fork()` + `exec()`.',
    conceptSummary: 'Shell = User-space command interpreter (`bash`, `zsh`, `cmd`, `powershell`) sitting outside the OS kernel.',
    example: 'Typing `ls -l` in Bash causes Bash to `fork()` a child process and `exec()` `/bin/ls`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'os-shell-role',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'During an interrupt or system call, why must the CPU hardware save the **Program Counter (PC)** and **Processor Status Word (PSW)** onto the kernel stack BEFORE jumping to the ISR?',
    correctText: 'So that once the kernel finishes servicing the interrupt/syscall, the OS can execute `IRET`/`SYSRET` and resume the interrupted user process at the exact next instruction with its original condition flags intact',
    correctNote: 'Without saving PC and PSW, the CPU would lose where the user program was executing and corrupt its comparison/carry flags.',
    distractors: [
      { text: 'To permanently delete the interrupted user program from memory', whyWrong: 'Interrupts temporarily pause and transparently resume user programs.' },
      { text: 'To send the user program’s source code over the network', whyWrong: 'Saving PC/PSW is a purely local hardware state-preservation step.' },
      { text: 'To encrypt the hard drive partition table', whyWrong: 'Unrelated to interrupt state saving.' },
    ],
    explanation: 'Interrupt transparency requires that an interrupted process resumes without even noticing the interruption occurred. Hardware automatically pushes the user PC and PSW (flags + mode bit) onto the kernel stack before loading the ISR vector, and restores them atomically upon return.',
    conceptSummary: 'Interrupt flow: Save PC & PSW -> Switch to Kernel Mode -> Lookup IVT -> Run ISR -> Restore PSW & PC -> Resume User Mode.',
    example: 'If a timer interrupt fires between `CMP R1, R2` and `JEQ label`, restoring PSW preserves the Zero Flag so `JEQ` works accurately!',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: TANEN,
    priority: 'High',
    conceptTag: 'interrupt-save-pc-psw',
  },
  {
    subChapter: 'Structure & Functions of Operating System',
    questionText: 'In Operating System architecture, what is **Paravirtualization** compared to **Full Virtualization**?',
    correctText: 'Full virtualization runs an unmodified guest OS via binary translation or hardware VT-x/AMD-V, whereas Paravirtualization modifies the guest OS kernel to make explicit **hypercalls** directly to the hypervisor for better efficiency',
    correctNote: 'Xen famously pioneered paravirtualization before hardware virtualization extensions (Intel VT-x / AMD-V) became ubiquitous.',
    distractors: [
      { text: 'Paravirtualization requires no hypervisor at all', whyWrong: 'Paravirtualization still relies on a hypervisor to handle hypercalls.' },
      { text: 'Full virtualization requires rewriting the guest OS source code in Python', whyWrong: 'Full virtualization specifically runs UNMODIFIED guest operating systems.' },
      { text: 'Paravirtualization allows running only Windows guests and forbids Linux', whyWrong: 'Because Linux is open-source and easily modified, Linux guests were the primary target of paravirtualization.' },
    ],
    explanation: 'Full virtualization presents a complete simulated hardware platform so unmodified guests (like Windows) run unchanged using Intel VT-x/AMD-V. Paravirtualization modifies the guest kernel so privileged operations invoke fast hypercalls directly to the hypervisor, eliminating trap-and-emulate overhead.',
    conceptSummary: 'Full Virtualization = Unmodified guest OS (VT-x/AMD-V); Paravirtualization = Modified guest OS using direct hypercalls (e.g., Xen PV).',
    example: 'VirtIO paravirtualized disk/network drivers combine full CPU virtualization with fast paravirtualized I/O.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'paravirtualization-vs-full',
  },

  // =========================================================================
  // 3. PROCESS MANAGEMENT & THREADS (24 Questions)
  // =========================================================================
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What is the fundamental difference between a **Program** and a **Process**?',
    correctText: 'A Program is a passive entity stored on disk (executable file), whereas a Process is an active entity in execution with its own Program Counter, registers, stack, heap, and OS resources',
    correctNote: 'Two users running the same `/bin/gcc` program create two independent Processes with separate states.',
    distractors: [
      { text: 'A Program lives in RAM while a Process lives permanently on a hard drive', whyWrong: 'This reverses passive disk file (Program) and active in-memory execution (Process).' },
      { text: 'Only one Process can ever be created from a single Program file', whyWrong: 'Multiple concurrent processes (e.g., multiple browser or terminal windows) can run from the same program binary.' },
      { text: 'A Process has no memory stack, whereas a Program has a stack', whyWrong: 'A running Process allocates a runtime stack and heap; an executable file on disk contains only static code and initialized data.' },
    ],
    explanation: 'A program by itself is a passive binary file on disk. When loaded into memory and scheduled by the OS, it becomes an active Process consisting of a Text section (code), Data/BSS section (globals), Heap (dynamic memory), Stack (call frames/locals), and CPU register context.',
    conceptSummary: 'Program = Passive file on disk; Process = Active execution instance (Text + Data + Heap + Stack + PCB).',
    example: 'Opening two instances of Notepad creates two distinct Processes executing the same `notepad.exe` Program.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'program-vs-process',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'Which kernel data structure stores all vital information about an individual process—including PID, Process State, Program Counter, CPU Registers, Memory-Management pointers, and Open File descriptors?',
    correctText: 'Process Control Block (PCB) — also called Task Control Block (TCB)',
    correctNote: 'Every process in the OS is represented by its own PCB (e.g., `struct task_struct` in Linux).',
    distractors: [
      { text: 'File Allocation Table (FAT)', whyWrong: 'FAT tracks disk cluster chains for files, not process CPU state.' },
      { text: 'Translation Lookaside Buffer (TLB)', whyWrong: 'TLB is a hardware cache for virtual-to-physical page translations.' },
      { text: 'Interrupt Vector Table (IVT)', whyWrong: 'IVT maps interrupt numbers to kernel ISR addresses.' },
    ],
    explanation: 'The Process Control Block (PCB) is the repository of everything the OS needs to suspend and later resume a process seamlessly: PID, state, PC, CPU registers, scheduling priority, page-table pointer, accounting stats, and open I/O descriptors.',
    conceptSummary: 'PCB (Task Control Block) = Process’s kernel identity card (PID, State, PC, Registers, Scheduling, Memory & I/O info).',
    example: 'During a context switch from P1 to P2, the OS saves CPU registers into P1’s PCB and loads them from P2’s PCB.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'process-control-block',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'In the standard **5-State Process Model** (New, Ready, Running, Waiting/Blocked, Terminated), which of the following state transitions is **IMPOSSIBLE (Invalid)**?',
    correctText: 'Waiting (Blocked) -> Running directly',
    correctNote: 'When an I/O event completes, a Waiting process ALWAYS transitions to the **Ready** queue first—never directly onto the CPU (Running)—because another process may currently occupy the CPU.',
    distractors: [
      { text: 'Running -> Ready', whyWrong: 'VALID: occurs on time-quantum expiration (preemption) or higher-priority arrival.' },
      { text: 'Running -> Waiting (Blocked)', whyWrong: 'VALID: occurs when the running process requests I/O or waits for an event/semaphore.' },
      { text: 'Ready -> Running', whyWrong: 'VALID: occurs when the Short-Term Scheduler dispatches the process onto the CPU.' },
    ],
    explanation: 'Valid transitions in the 5-state model: `New -> Ready` (admitted), `Ready -> Running` (dispatched), `Running -> Ready` (interrupt/preempt), `Running -> Waiting` (I/O or event wait), `Waiting -> Ready` (I/O completion), `Running -> Terminated` (exit). Direct `Waiting -> Running` and `Ready -> Waiting` are invalid!',
    conceptSummary: 'Invalid 5-state transitions: `Waiting -> Running` (must go via Ready!) and `Ready -> Waiting` (must be Running to request I/O!).',
    example: 'When a disk read finishes, the disk ISR moves process P from Waiting to Ready; the CPU scheduler later dispatches P from Ready to Running.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'process-5-state-transitions',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'In the **7-State Process Model** (which adds Suspended states for swapping), which two states are added to the 5-state model, and which scheduler moves processes into/out of them?',
    correctText: '`Suspended Ready` and `Suspended Blocked (Waiting)`, managed by the **Medium-Term Scheduler (Swapper)**',
    correctNote: 'When RAM becomes overcommitted, the Medium-Term Scheduler swaps processes out to disk (Suspended) and later swaps them back in.',
    distractors: [
      { text: '`Suspended Running` and `Suspended New`, managed by the Short-Term Scheduler', whyWrong: 'A swapped-out process on disk CANNOT be Running on the CPU, and the Medium-Term Scheduler handles swapping.' },
      { text: '`Zombie` and `Orphan`, managed by the Long-Term Scheduler', whyWrong: 'Zombie/Orphan are UNIX exit states, not the two swapped states of the 7-state model.' },
      { text: '`Compiled` and `Linked`, managed by the Dispatcher', whyWrong: 'Compilation and linking occur before process creation.' },
    ],
    explanation: 'The 7-state process model extends the 5-state model with `Suspended Ready` (ready to run as soon as swapped back into RAM) and `Suspended Blocked` (waiting for an event AND swapped out to disk). The Medium-Term Scheduler performs swapping to reduce the degree of multiprogramming.',
    conceptSummary: '7-State Model adds `Suspended Ready` + `Suspended Blocked` (on disk), controlled by Medium-Term Scheduler.',
    example: 'If a `Suspended Blocked` process’s I/O finishes while still on disk, it transitions to `Suspended Ready`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: STALL,
    priority: 'High',
    conceptTag: 'process-7-state-model',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'Match the three Operating System **Schedulers** (Long-Term, Short-Term, Medium-Term) with their primary roles and execution frequencies:',
    correctText: 'Long-Term (Job Scheduler): admits New -> Ready, controls degree of multiprogramming, slowest; Short-Term (CPU Scheduler): selects Ready -> Running, fastest (ms); Medium-Term (Swapper): swaps processes between RAM and disk',
    correctNote: 'The Short-Term Scheduler runs every few milliseconds so it must be extremely fast.',
    distractors: [
      { text: 'Long-Term runs every millisecond to pick the next CPU process; Short-Term runs once per minute', whyWrong: 'This completely swaps Long-Term and Short-Term frequencies and duties.' },
      { text: 'Medium-Term selects which process gets the CPU next; Short-Term swaps processes to disk', whyWrong: 'Short-Term picks the next Ready process for CPU; Medium-Term handles RAM-disk swapping.' },
      { text: 'Long-Term controls disk head movement; Short-Term handles file permissions', whyWrong: 'Disk scheduling and file permissions are separate OS subsystems.' },
    ],
    explanation: 'Long-Term Scheduler (Job Scheduler) selects a balanced mix of I/O-bound and CPU-bound jobs from the job pool into RAM (`New -> Ready`), running infrequently (seconds/minutes). Short-Term Scheduler (CPU Scheduler) picks from the Ready queue (`Ready -> Running`) every few milliseconds. Medium-Term Scheduler swaps processes out/in to manage RAM load.',
    conceptSummary: 'Long-Term = Admission / Multiprogramming degree (slow); Short-Term = CPU dispatch (fastest); Medium-Term = Swapping RAM <-> Disk.',
    example: 'Time-sharing OSes like UNIX/Windows often have no Long-Term scheduler (admitting all launched jobs) and rely on Short-Term + Medium-Term schedulers.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'three-os-schedulers',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What is a **Context Switch**, and why is it considered **pure overhead**?',
    correctText: 'Saving the CPU state (registers, PC, memory maps) of the currently running process into its PCB and restoring the saved state of the next scheduled process; during this switch, the CPU executes NO useful user work',
    correctNote: 'Context switch cost typically ranges from a few microseconds to tens of microseconds, plus indirect CPU cache and TLB misses.',
    distractors: [
      { text: 'Switching from a C++ compiler to a Java compiler; overhead comes from downloading the JDK', whyWrong: 'Context switching is a kernel-level CPU process switch, unrelated to compilers.' },
      { text: 'Executing a user function call inside the same process; it always flushes the TLB', whyWrong: 'A normal function call stays inside the same process/address space and does NOT cause an OS process context switch.' },
      { text: 'Context switches increase raw user-instruction throughput with zero time cost', whyWrong: 'Every context switch consumes CPU cycles doing administrative save/restore rather than user computation.' },
    ],
    explanation: 'Switching the CPU from process P1 to P2 requires saving P1’s state in PCB1, loading P2’s state from PCB2, and updating memory-management registers (often flushing the TLB and warming caches). Because zero user code progresses during the switch, it is pure overhead—which is why overly tiny Round Robin quanta hurt performance.',
    conceptSummary: 'Context Switch = Save old PCB + Load new PCB (+ TLB/cache impact) = Pure overhead (Dispatch Latency).',
    example: 'If quantum = 1 ms and context switch = 0.2 ms, then $0.2 / 1.2 = 16.7\\%$ of CPU time is lost purely to switching overhead!',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'context-switch-overhead',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'Within a single multithreaded process, which resources are **SHARED** among all threads of that process, and which are **PRIVATE** to each individual thread?',
    correctText: 'SHARED: Code (Text), Global/Static Data, Heap, and Open Files; PRIVATE per thread: Stack, Registers, Program Counter (PC), and Thread ID',
    correctNote: 'Because each thread executes independently at its own instruction position and call depth, every thread MUST have its own PC, register set, and stack.',
    distractors: [
      { text: 'SHARED: Stack and Program Counter; PRIVATE: Code and Heap', whyWrong: 'If threads shared one stack and PC, they could not execute separate function call paths concurrently!' },
      { text: 'SHARED: Registers only; PRIVATE: Code, Data, Heap, and Open Files', whyWrong: 'Threads share Code, Data, Heap, and Open Files (making inter-thread communication fast), while keeping Registers private.' },
      { text: 'Threads share nothing at all—every resource is duplicated like separate processes', whyWrong: 'Duplicating all address space is a heavy Process (`fork`), NOT a lightweight Thread.' },
    ],
    explanation: 'A Thread is a lightweight unit of CPU utilization inside a process. Threads within the same process share the address space (Text, Data, Heap) and OS resources (open files, signals), enabling fast context switches, while maintaining private Thread ID, Program Counter, Register set, and Stack.',
    conceptSummary: 'Threads SHARE: Code, Data, Heap, Open Files. Threads KEEP PRIVATE: Stack, PC, Registers, TID.',
    example: 'Two threads inside a web server share the in-memory cache on the Heap, while each has its own local variables on its own Stack.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'thread-shared-vs-private',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'Compare **User-Level Threads (ULT)** vs **Kernel-Level Threads (KLT)** regarding blocking system calls and multicore parallelism:',
    correctText: 'ULTs switch very fast in user space (no kernel trap), BUT one blocking syscall blocks the ENTIRE process and ULTs cannot run across multiple CPU cores; KLTs support true multicore parallelism and non-blocking sibling threads, with slower kernel-mode switching',
    correctNote: 'Because the OS kernel is unaware of User-Level Threads, it sees only a single-threaded process.',
    distractors: [
      { text: 'ULTs automatically execute across all 8 CPU cores simultaneously, while KLTs are restricted to 1 core', whyWrong: 'This completely reverses ULT and KLT multicore capabilities.' },
      { text: 'KLTs switch faster than ULTs because they never enter Kernel Mode', whyWrong: 'KLTs are managed by the kernel, so creating and switching KLTs requires kernel-mode transitions (slower than ULT user-space switches).' },
      { text: 'In KLT, if one thread blocks on disk read, all other threads in the process freeze immediately', whyWrong: 'Blocking the whole process on one thread’s I/O is the classic drawback of ULT (Many-to-One), NOT KLT (One-to-One).' },
    ],
    explanation: 'User-Level Threads (Many-to-One model) are managed purely by a user library: ultra-fast switching, portable, but the kernel schedules the process as a single unit (no multicore parallelism, one blocking syscall stalls all sibling ULTs). Kernel-Level Threads (One-to-One model: Linux pthreads/Windows threads) are scheduled directly by the OS across multiple cores.',
    conceptSummary: 'ULT = Fast switch, kernel unaware, 1 blocking syscall blocks all, no multicore. KLT = Slower switch, true multicore, independent blocking.',
    example: 'Modern Linux (NPTL), Windows, and macOS implement the One-to-One Kernel-Level Thread model.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'ult-vs-klt',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'In UNIX/Linux, what values does the `fork()` system call return to the **parent process**, the **newly created child process**, and on **failure** respectively?',
    correctText: 'Parent receives Child’s positive PID; Child receives `0`; Failure returns `-1` to the parent',
    correctNote: 'Checking `if (pid == 0)` lets the code identify whether it is running in the child process or the parent process.',
    distractors: [
      { text: 'Parent receives `0`; Child receives Parent’s PID; Failure returns `1`', whyWrong: 'This swaps parent and child return values (`0` always goes to the child!).' },
      { text: 'Both Parent and Child receive `0` on success', whyWrong: 'If both received `0`, the parent would have no way to know the child’s PID for `waitpid()` or `kill()`.' },
      { text: 'Parent receives `1`; Child receives `2`; Failure returns `0`', whyWrong: '`fork()` returns the actual OS-assigned child PID to the parent, `0` to the child, and `-1` on error.' },
    ],
    explanation: '`fork()` duplicates the calling process into a parent and child continuing from the exact next instruction. It returns `0` to the child (which can find its parent via `getppid()`), the child’s unique positive PID to the parent, and `-1` if creation fails (e.g., process table full).',
    conceptSummary: '`fork()` return values: Child gets `0` | Parent gets `Child PID (> 0)` | Error returns `-1`.',
    example: 'pid_t p = fork(); if (p == 0) { /* Child */ } else if (p > 0) { /* Parent */ }',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'unix-fork-return-values',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'If a UNIX C program executes **4 consecutive unconditional `fork();` calls** (`fork(); fork(); fork(); fork();`), how many **TOTAL processes** exist and how many **NEW child processes** are created?',
    correctText: '16 total processes (15 new child processes)',
    correctNote: 'Each unconditional `fork()` doubles the number of active processes: $2^n = 2^4 = 16$ total processes, and $2^n - 1 = 15$ child processes.',
    distractors: [
      { text: '4 total processes (3 new child processes)', whyWrong: 'Child processes also execute all subsequent `fork()` calls, causing exponential doubling ($2^n$), not linear $n$.' },
      { text: '8 total processes (7 new child processes)', whyWrong: '8 total (7 children) corresponds to 3 `fork()` calls ($2^3$), not 4.' },
      { text: '16 total processes (16 new child processes)', whyWrong: 'One of the 16 processes is the original parent process, so only $16 - 1 = 15$ are newly created children.' },
    ],
    explanation: 'Every time `fork()` executes unconditionally, every currently running process splits into two. After $n$ sequential `fork()` calls: Total processes $= 2^n = 2^4 = 16$, and Newly created child processes $= 2^n - 1 = 15$.',
    conceptSummary: '$n$ sequential `fork()` calls => Total processes $= 2^n$; New children $= 2^n - 1$.',
    example: 'After 1st fork: 2; after 2nd: 4; after 3rd: 8; after 4th: 16 total (1 original parent + 15 children).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fork-exponential-count',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'How many **TOTAL processes** (including the original parent) are created when a C program executes the single statement:\n```c\nfork() && fork() || fork();\n```\n(Assuming all `fork()` calls succeed and standard C short-circuit evaluation applies.)',
    correctText: `${FORK_EXPR_TOTAL} total processes (${FORK_EXPR_CHILDREN} child processes)`,
    correctNote: `Programmatically verified trace: f1 splits into P1(truthy->evals f2) & C1(0->skips f2, evals f3->2 procs). P1 evals f2: P1(truthy->short-circuits ||->1 proc) & C2(0->evals f3->2 procs). Total = 1 + 2 + 2 = ${FORK_EXPR_TOTAL}!`,
    distractors: [
      { text: '8 total processes (7 child processes)', whyWrong: '8 ignores C’s short-circuit evaluation of `&&` and `||` (where `0 && ...` skips the 2nd fork and `nonzero || ...` skips the 3rd fork).' },
      { text: '4 total processes (3 child processes)', whyWrong: '4 misses one of the two branches reaching the third `fork()`.' },
      { text: '6 total processes (5 child processes)', whyWrong: 'The parent after `f1 && f2` gets nonzero && nonzero = true, so it short-circuits `|| fork()`, yielding 5, not 6.' },
    ],
    explanation: `Trace using C short-circuit rules (\`&&\` has higher precedence than \`||\`):
1. First \`fork()\` creates Parent P1 (nonzero) and Child C1 (0).
2. C1 gets 0, so \`0 && fork()\` short-circuits to false -> C1 evaluates \`|| fork()\`, producing **2** processes (C1 + C1a).
3. P1 gets nonzero, so it evaluates the second \`fork()\`, producing P1 (nonzero) and C2 (0).
4. P1 now has \`true && true = true\`, so it short-circuits \`|| fork()\` -> **1** process (P1).
5. C2 has \`true && false = false\`, so it evaluates \`|| fork()\`, producing **2** processes (C2 + C2a).
Total = $2 + 1 + 2 = ${FORK_EXPR_TOTAL}$ processes (${FORK_EXPR_CHILDREN} new children).`,
    conceptSummary: 'Trace `fork()` boolean expressions carefully with C precedence (`&&` before `||`) and short-circuiting (`0 && X` skips X; `1 || Y` skips Y).',
    example: 'Adding `printf("Hi");` right after `fork() && fork() || fork();` prints `"Hi"` exactly 5 times.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fork-short-circuit-trace',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What is the difference between a **Zombie Process** and an **Orphan Process** in UNIX/Linux?',
    correctText: 'A **Zombie** has terminated execution but still has an entry in the process table because its parent has not yet called `wait()`; an **Orphan** is a still-running child whose parent terminated first (adopted by `init`/`systemd`)',
    correctNote: 'Zombies consume a PID slot (not CPU/RAM) until reaped by `wait()`; Orphans keep running normally under PID 1 (`init`/`systemd`).',
    distractors: [
      { text: 'An Orphan process is already dead while a Zombie process is consuming 100% CPU', whyWrong: 'This completely swaps Zombie (terminated, awaiting parent `wait()`) and Orphan (alive, parent exited).' },
      { text: 'Zombie processes can be killed using `kill -9`', whyWrong: 'A Zombie is ALREADY dead! `kill -9` has no effect on a zombie—you must make its parent call `wait()` (or terminate the parent so `init` adopts and reaps it).' },
      { text: 'Orphan processes immediately crash the entire Linux kernel', whyWrong: 'UNIX cleanly reparents Orphan processes to PID 1 (`init`/`systemd`), which automatically reaps them when they exit.' },
    ],
    explanation: 'When a child finishes via `exit()`, the kernel frees its memory/files but keeps its exit status in the process table until its parent collects it via `wait()`—during this gap it is a **Zombie** (`Z` state in `ps`). If a parent exits BEFORE its child finishes, the live child becomes an **Orphan** and is adopted by `init`/`systemd` (PID 1).',
    conceptSummary: 'Zombie = Dead child, live parent hasn’t called `wait()` (cannot `kill -9`); Orphan = Live child, dead parent (adopted by `init`).',
    example: 'In `ps aux`, a zombie appears marked `<defunct>` with status `Z`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'zombie-vs-orphan-process',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What happens to a process’s address space when it calls one of the `exec()` family system calls (e.g., `execvp()`) after `fork()`?',
    correctText: 'The current process’s memory image (code, data, heap, stack) is completely **replaced** by the new executable program while keeping the **exact same PID**',
    correctNote: 'If `exec()` succeeds, it NEVER returns to the original calling code; it only returns `-1` if loading the new binary fails.',
    distractors: [
      { text: '`exec()` creates a brand-new child process with a new PID while leaving the original code running', whyWrong: 'Creating a new child with a new PID is `fork()`, NOT `exec()`.' },
      { text: '`exec()` appends the new program’s code after `main()` so both programs run sequentially', whyWrong: '`exec()` completely overlays/replaces the address space rather than appending.' },
      { text: '`exec()` always terminates the process immediately without running the target binary', whyWrong: '`exec()` begins execution at the new binary’s entry point (`main`).' },
    ],
    explanation: 'UNIX separates process creation (`fork()`) from program loading (`exec()`). `exec()` wipes the calling process’s text/data/heap/stack and loads a new executable into the same process (preserving PID and open file descriptors unless `CLOEXEC` is set).',
    conceptSummary: '`fork()` = new PID, duplicate image; `exec()` = SAME PID, replaces memory image with new program (never returns on success).',
    example: 'A shell runs `ls` by calling `fork()` (new child PID) followed by `exec("/bin/ls")` inside the child.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'unix-exec-semantics',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'Compare the two primary models of **Inter-Process Communication (IPC)**: Shared Memory vs Message Passing:',
    correctText: 'Shared Memory is faster for large data volumes (kernel needed only once to establish the shared region, then regular RAM access, requiring explicit user synchronization); Message Passing involves kernel syscalls per message (slower, no user-level memory conflicts, works across networks)',
    correctNote: 'POSIX `shm_open`/`mmap` uses Shared Memory; pipes, message queues, and sockets use Message Passing.',
    distractors: [
      { text: 'Shared Memory requires a kernel system call for every single byte read or written', whyWrong: 'Once the shared segment is attached, reads/writes occur at full native RAM speed with ZERO kernel intervention.' },
      { text: 'Message Passing only works between threads on the same CPU and fails over networks', whyWrong: 'Message Passing (e.g., TCP/UDP sockets, MPI) is the standard IPC model for distributed networked systems.' },
      { text: 'Shared Memory automatically prevents all race conditions without semaphores or mutexes', whyWrong: 'Shared Memory requires explicit synchronization (semaphores/mutexes) by the programmer to prevent race conditions.' },
    ],
    explanation: 'Shared Memory maps a common physical RAM region into multiple processes’ address spaces—offering maximum speed once set up, though programmers must synchronize access. Message Passing (`send`/`receive`) lets the kernel manage transfers cleanly, ideal for smaller messages and distributed systems.',
    conceptSummary: 'Shared Memory = Fast (no kernel after setup), manual sync needed; Message Passing = Easier sync, works over network, syscall overhead.',
    example: 'UNIX Pipes (`|`) and Sockets use Message Passing; `shmget()`/`mmap()` use Shared Memory.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'ipc-shared-memory-vs-message-passing',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'In UNIX/Linux IPC, what is the difference between an **Ordinary (Anonymous) Pipe** (`pipe()`) and a **Named Pipe (FIFO)** (`mkfifo()`)?',
    correctText: 'An Ordinary Pipe exists only in memory while related parent-child processes run; a Named Pipe (FIFO) has a filesystem path entry allowing **unrelated** processes to communicate',
    correctNote: 'Ordinary pipes are created via `pipe(fd)` before `fork()`; Named pipes persist in the directory tree until unlinked.',
    distractors: [
      { text: 'Ordinary pipes are full-duplex bidirectional, while Named pipes can send only integers', whyWrong: 'Classic UNIX ordinary pipes are half-duplex (unidirectional: `fd[0]` read, `fd[1]` write), and both carry raw byte streams.' },
      { text: 'Named pipes work across remote computers over the Internet without sockets', whyWrong: 'Both ordinary pipes and FIFOs communicate locally on the same machine; network IPC uses Sockets.' },
      { text: 'Ordinary pipes allow completely unrelated processes started in separate terminals to connect by filename', whyWrong: 'Ordinary pipes have no filename; only parent-child (or sibling) processes inheriting file descriptors can share them.' },
    ],
    explanation: 'An Anonymous/Ordinary pipe (`ls | grep txt`) requires a parent-child relationship and vanishes when the processes close it. A Named Pipe (FIFO, created via `mkfifo /tmp/myfifo`) appears as a special file in the filesystem so any two unrelated local processes with permissions can open it for IPC.',
    conceptSummary: 'Ordinary Pipe = Related processes only, in-memory, ephemeral; Named Pipe (FIFO) = Unrelated local processes via filesystem name.',
    example: 'Shell command `cat file.txt | wc -l` uses an Ordinary Pipe; `mkfifo mypipe` creates a Named Pipe.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'ordinary-vs-named-pipe',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What is the role of the **Dispatcher** vs the **Short-Term Scheduler**, and what is **Dispatch Latency**?',
    correctText: 'The Short-Term Scheduler *selects* the next Ready process, whereas the Dispatcher *gives CPU control* to it (context switch, switch to user mode, jump to PC); **Dispatch Latency** is the time taken to stop one process and start another',
    correctNote: 'Because the Dispatcher runs on every context switch, it must be coded in highly optimized low-level assembly/C.',
    distractors: [
      { text: 'The Dispatcher swaps processes to hard disk while the Scheduler formats the disk', whyWrong: 'Swapping to disk is done by the Medium-Term Scheduler, not the Dispatcher.' },
      { text: 'Dispatch Latency is the total time a job waits in the Long-Term Job Queue on disk', whyWrong: 'Dispatch Latency is specifically the short context-switch + mode-switch time of the Dispatcher.' },
      { text: 'The Dispatcher runs only once during OS booting', whyWrong: 'The Dispatcher runs on every single CPU switch between processes.' },
    ],
    explanation: 'The Short-Term Scheduler implements the scheduling algorithm (decision/policy), while the Dispatcher performs the low-level mechanism: switching context, switching from kernel to user mode, and jumping to the saved PC of the newly selected process. The duration of this handover is Dispatch Latency.',
    conceptSummary: 'Scheduler = picks next process; Dispatcher = executes the switch (Context switch + User mode + PC jump); Duration = Dispatch Latency.',
    example: 'Real-time OSes engineer ultra-low Dispatch Latency (microseconds) to guarantee timely task response.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'dispatcher-and-dispatch-latency',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'How does an **I/O-Bound Process** differ from a **CPU-Bound Process**, and why should the Long-Term Scheduler maintain a good mix of both?',
    correctText: 'An I/O-bound process spends more time doing I/O with many short CPU bursts, while a CPU-bound process spends more time computing with few very long CPU bursts; mixing both keeps BOTH the CPU and I/O devices busy simultaneously',
    correctNote: 'If all jobs in RAM are I/O-bound, the Ready queue stays empty; if all are CPU-bound, the I/O queues sit idle.',
    distractors: [
      { text: 'An I/O-bound process never uses the CPU at all, and a CPU-bound process never reads input', whyWrong: 'Every process alternates between CPU bursts and I/O bursts—they differ in relative length and frequency.' },
      { text: 'Loading ONLY CPU-bound processes maximizes disk and network utilization', whyWrong: 'All CPU-bound jobs leave disk/I/O devices completely idle while causing huge Ready-queue waits.' },
      { text: 'I/O-bound processes always have lower priority in interactive OSes', whyWrong: 'Interactive OSes typically give HIGHER priority to I/O-bound processes (like keyboard/mouse apps) so they start their next I/O promptly and feel responsive!' },
    ],
    explanation: 'Process execution alternates between CPU bursts and I/O bursts. Balancing I/O-bound jobs (short CPU bursts) and CPU-bound jobs (long CPU bursts) maximizes overall system throughput by keeping both the CPU and peripheral I/O subsystems productively occupied.',
    conceptSummary: 'I/O-bound = many short CPU bursts; CPU-bound = few long CPU bursts. Optimal job mix balances both.',
    example: 'A text editor or web proxy is I/O-bound; video encoding or matrix multiplication is CPU-bound.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'io-bound-vs-cpu-bound',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'In a process’s virtual address space layout (low address -> high address), how do the **Heap** and the **Stack** typically grow relative to each other?',
    correctText: 'The Heap starts above Data/BSS and grows **upward** toward higher addresses, while the Stack starts near the top of user space and grows **downward** toward lower addresses',
    correctNote: 'Growing toward each other across the large unallocated middle gap maximizes dynamic flexibility for both stack-heavy and heap-heavy programs.',
    distractors: [
      { text: 'Both Heap and Stack start at address `0x0000` and overwrite the Text (code) segment', whyWrong: 'The Text (code) segment sits protected and read-only at low addresses.' },
      { text: 'The Stack is fixed at 16 bytes and never grows', whyWrong: 'The Stack grows dynamically with function call frames and local variables (typically up to several MB).' },
      { text: 'The Heap stores function return addresses while the Stack stores `malloc()`/`new` allocations', whyWrong: 'This reverses Heap (`malloc`/`new`) and Stack (function call frames, local variables, return addresses).' },
    ],
    explanation: 'Standard process memory layout from lowest to highest address: Text (machine code) -> Initialized Data -> Uninitialized Data (BSS) -> Heap (grows upward on `malloc`/`new`) -> Free Virtual Gap <- Stack (grows downward on function calls).',
    conceptSummary: 'Memory layout (low -> high): Text -> Data -> BSS -> Heap (grows ↑) ... (grows ↓) Stack.',
    example: 'Deep infinite recursion overflows the downward-growing Stack (Stack Overflow), whereas leaked `new` calls exhaust the upward-growing Heap.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'process-memory-layout',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'Which Multithreading Mapping Model maps many user-level threads onto a smaller or equal number of kernel-level threads (allowing concurrency without creating unlimited kernel threads)?',
    correctText: 'Many-to-Many Model',
    correctNote: 'Developers can create as many user threads as needed while the kernel threads run in parallel across multiple CPU cores.',
    distractors: [
      { text: 'Many-to-One Model', whyWrong: 'Many-to-One maps all user threads onto a single kernel thread (no multicore parallelism).' },
      { text: 'One-to-One Model', whyWrong: 'One-to-One creates one dedicated kernel thread per user thread (Linux/Windows).' },
      { text: 'One-to-Many Model', whyWrong: 'No standard multithreading model maps 1 user thread to many kernel threads.' },
    ],
    explanation: 'The three multithreading models are: Many-to-One (fast user-space library, blocks whole process on 1 syscall), One-to-One (true parallelism, 1 kernel thread per user thread—used by Windows/Linux), and Many-to-Many (multiplexes $M$ user threads onto $N \le M$ kernel threads, e.g., Go goroutines / Java virtual threads).',
    conceptSummary: 'Multithreading models: Many-to-One (ULT only) | One-to-One (1 KLT per ULT: Linux/Windows) | Many-to-Many (M ULTs on N KLTs: Go/Java Loom).',
    example: 'Go’s runtime scheduler (`M:N` goroutines onto OS threads) and Java 21 Virtual Threads exemplify Many-to-Many scheduling.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'multithreading-models',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What is the advantage of using a **Thread Pool** in a high-traffic server (like a web server or database engine) compared to spawning a new thread per incoming request?',
    correctText: 'Reusing pre-created worker threads eliminates repeated thread creation/destruction latency and bounds maximum concurrent threads to prevent memory exhaustion under traffic spikes',
    correctNote: 'Thread pools decouple task submission from thread lifecycle management.',
    distractors: [
      { text: 'Thread pools force all requests to execute strictly on a single CPU core', whyWrong: 'Thread pools typically size worker counts based on available CPU cores to maximize multicore parallelism.' },
      { text: 'Thread pools eliminate the need for synchronization on shared data structures', whyWrong: 'Worker threads still share process memory and must synchronize shared mutable state.' },
      { text: 'Thread pools disable TCP networking', whyWrong: 'Web/application servers use thread pools specifically to serve concurrent TCP/HTTP clients.' },
    ],
    explanation: 'Creating a fresh OS thread for every request incurs allocation overhead and risks crashing the server with `OutOfMemoryError` if 100,000 requests arrive simultaneously. A Thread Pool maintains a bounded set of reusable worker threads pulling tasks from a work queue.',
    conceptSummary: 'Thread Pool benefits: (1) Faster service (pre-warmed threads), (2) Bounded concurrency (prevents DoS/OOM), (3) Task-execution decoupling.',
    example: 'Java `Executors.newFixedThreadPool(16)` and Apache Tomcat’s HTTP connector thread pool.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'thread-pool-benefits',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'In UNIX/Linux, what is **Cascading Termination** of processes?',
    correctText: 'A policy in some OSes (like VMS) where terminating a parent process causes the OS to automatically terminate ALL of its child and descendant processes',
    correctNote: 'Note: Standard UNIX/Linux does NOT do cascading termination automatically—instead orphaned children are adopted by `init`/`systemd`!',
    distractors: [
      { text: 'Terminating processes strictly in alphabetical order of their filenames', whyWrong: 'Process termination never depends on alphabetical filenames.' },
      { text: 'Rebooting every computer on a corporate LAN when one workstation shuts down', whyWrong: 'Cascading termination applies strictly to a parent-child process tree on one OS.' },
      { text: 'Freeing RAM pages one byte at a time', whyWrong: 'That is unrelated to process tree termination.' },
    ],
    explanation: 'When a parent process terminates, some operating systems forbid children from existing without a parent and automatically kill all descendants (Cascading Termination). By contrast, UNIX/Linux lets children survive as Orphans reparented to PID 1 (`init`/`systemd`).',
    conceptSummary: 'Cascading Termination = Parent exit kills entire child subtree (VMS); UNIX/Linux instead reparents orphans to `init`.',
    example: 'Killing a parent process in UNIX leaves its child running under PPID 1 unless a process-group signal is sent.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'cascading-termination',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What is the **Ready Queue** vs a **Device (Waiting) Queue** inside an Operating System’s scheduling subsystem?',
    correctText: 'The Ready Queue holds PCBs of all processes in RAM waiting for the CPU, whereas each I/O device maintains its own Device Queue holding PCBs waiting specifically for that device',
    correctNote: 'A process migrates between the Ready Queue and various Device Queues throughout its lifetime until termination.',
    distractors: [
      { text: 'The Ready Queue sits on the hard drive while Device Queues sit inside L1 CPU cache', whyWrong: 'Both Ready and Device queues are kernel-memory linked lists/trees of PCBs in RAM.' },
      { text: 'A system has only ONE Device Queue shared by all disks, keyboards, and printers together', whyWrong: 'Each distinct I/O device maintains its own separate Device Queue.' },
      { text: 'Processes inside a Device Queue are actively executing instructions on the CPU', whyWrong: 'Processes in a Device Queue are in the Blocked/Waiting state, NOT executing on the CPU.' },
    ],
    explanation: 'OS process scheduling uses queueing structures of PCBs: a Job Queue (all processes in the system), a Ready Queue (processes loaded in RAM ready to execute on the CPU), and per-device Waiting/Device Queues (processes blocked waiting for a specific disk, NIC, or terminal).',
    conceptSummary: 'Ready Queue = PCBs waiting for CPU; Device Queue = PCBs waiting for a specific I/O device.',
    example: 'When a Running process issues a disk read, its PCB moves from CPU to the Disk’s Device Queue; once done, it returns to the Ready Queue.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'ready-vs-device-queues',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'In UNIX/Linux, what is **Copy-on-Write (CoW)** during `fork()`, and why does it make `fork()` followed by `exec()` extremely fast?',
    correctText: 'Parent and child initially share the exact same physical memory pages marked read-only; a physical page is duplicated ONLY if either process attempts to **write** to it',
    correctNote: 'If the child immediately calls `exec()`, almost zero pages ever get copied before the child replaces its address space!',
    distractors: [
      { text: '`fork()` copies every gigabyte of parent RAM byte-for-byte immediately before returning', whyWrong: 'Eager full-copy `fork()` was slow and obsolete; modern OSes use lazy Copy-on-Write.' },
      { text: 'CoW shares writable pages permanently so child writes corrupt the parent’s variables', whyWrong: 'Attempting to write triggers a page-protection fault that copies the page into a private frame, preserving complete process isolation.' },
      { text: 'CoW writes all process memory onto an SSD before creating the child', whyWrong: 'CoW avoids unnecessary memory copying altogether rather than writing to disk.' },
    ],
    explanation: 'Copy-on-Write optimizes `fork()` by sharing the parent’s physical frames read-only with the child. If either process writes to a shared page, the MMU traps to the OS, which allocates a private physical frame, copies that single 4 KB page, and marks both writable.',
    conceptSummary: 'Copy-on-Write `fork()` = Share pages read-only -> Copy individual page lazily ONLY on first write -> Ultra-fast `fork()` + `exec()`.',
    example: 'A 4 GB parent process calling `fork()` + `exec("ls")` copies only a few KB of stack/page-table metadata instead of 4 GB!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fork-copy-on-write',
  },
  {
    subChapter: 'Process Management & Threads',
    questionText: 'What is the output count of `"TRE"` printed by this C snippet?\n```c\nfor (int i = 0; i < 3; i++) {\n  fork();\n  printf("TRE\\n");\n}\n```',
    correctText: '14 times',
    correctNote: 'Iteration 0: 2 processes print (2); Iteration 1: 4 processes print (4); Iteration 2: 8 processes print (8). Total = $2 + 4 + 8 = 14$ (formula: $2^{n+1} - 2$).',
    distractors: [
      { text: '8 times', whyWrong: '8 is only the final number of processes ($2^3$); `printf` is INSIDE the loop, so it prints on every iteration!' },
      { text: '6 times', whyWrong: '6 ignores that children created in iteration 0 also execute iterations 1 and 2.' },
      { text: '3 times', whyWrong: '3 would happen only if there were no `fork()` call.' },
    ],
    explanation: 'Because `printf("TRE\\n");` is INSIDE the `for` loop AFTER `fork()`: at `i=0`, 1 process forks into 2 -> 2 prints. At `i=1`, 2 processes fork into 4 -> 4 prints. At `i=2`, 4 processes fork into 8 -> 8 prints. Sum = $2 + 4 + 8 = 14$ (general formula for `printf` after `fork` inside $n$-iteration loop: $\\sum_{k=1}^{n} 2^k = 2^{n+1} - 2$).',
    conceptSummary: '`fork(); printf();` inside $n$-iteration loop prints $2^1 + 2^2 + \\dots + 2^n = 2^{n+1} - 2$ times (for $n=3$: $16 - 2 = 14$).',
    example: 'If `printf` were placed BEFORE `fork()` inside the loop, it would print $1 + 2 + 4 = 7$ times ($2^n - 1$).',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fork-loop-printf-count',
  },

  // =========================================================================
  // 4. CPU SCHEDULING (26 Questions)
  // =========================================================================
  {
    subChapter: 'CPU Scheduling',
    questionText: 'What is the **Convoy Effect** in CPU Scheduling, and which scheduling algorithm suffers from it most severely?',
    correctText: 'Many short CPU-bound/I/O-bound processes get stuck waiting behind one very long CPU-bound process, degrading average waiting time and device utilization — characteristic of **FCFS (First-Come, First-Served)**',
    correctNote: 'Just like fast cars stuck behind a slow truck on a single-lane road, short processes suffer massive waiting time behind an early long job in FCFS.',
    distractors: [
      { text: 'Short jobs starve indefinitely behind endless streams of shorter jobs — characteristic of FCFS', whyWrong: 'FCFS NEVER causes starvation; starvation of long jobs happens in SJF/SRTF/Priority.' },
      { text: 'Frequent context switches waste 90% of CPU time — characteristic of SJF', whyWrong: 'Excessive context switching happens in Round Robin with a tiny time quantum, not Convoy Effect.' },
      { text: 'High-priority processes wait on locks held by low-priority processes — characteristic of Round Robin', whyWrong: 'That is Priority Inversion, not the Convoy Effect.' },
    ],
    explanation: 'In non-preemptive FCFS, if a long CPU-bound job (say burst = 100 ms) arrives just 1 ms before five short jobs (burst = 2 ms each), all five short jobs wait behind it—causing terrible average waiting time and leaving I/O devices idle while they wait.',
    conceptSummary: 'Convoy Effect = Short jobs stuck behind 1 long CPU-bound job -> Classic drawback of FCFS.',
    example: 'Order `(100, 2, 2)` in FCFS gives Avg WT $= (0 + 100 + 102)/3 = 67.3$; reordering as SJF `(2, 2, 100)` gives Avg WT $= (0 + 2 + 4)/3 = 2.0$!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fcfs-convoy-effect',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Which CPU scheduling algorithm is **provably optimal** in achieving the **minimum possible average waiting time** for a given set of processes?',
    correctText: 'Shortest Job First (SJF) for non-preemptive scheduling, and Shortest Remaining Time First (SRTF) overall across preemptive scheduling',
    correctNote: 'Moving a shorter process ahead of a longer process decreases the shorter process’s waiting time by more than it increases the longer process’s waiting time.',
    distractors: [
      { text: 'First-Come, First-Served (FCFS)', whyWrong: 'FCFS suffers from the Convoy Effect and often produces very high average waiting time.' },
      { text: 'Round Robin (RR)', whyWrong: 'Round Robin optimizes interactive Response Time, typically yielding higher average waiting/turnaround time than SJF/SRTF.' },
      { text: 'Longest Job First (LJF)', whyWrong: 'LJF maximizes waiting time—the exact opposite of optimal.' },
    ],
    explanation: 'By an exchange argument, SJF (non-preemptive) and SRTF (preemptive SJF) provably minimize average waiting time and average turnaround time. However, true SJF cannot be implemented directly at the short-term CPU level because exact future CPU burst lengths are unknown (they are predicted via exponential averaging).',
    conceptSummary: 'Minimum Avg WT: SJF (optimal non-preemptive), SRTF (optimal overall). Drawbacks: burst length unknown + starvation of long jobs.',
    example: 'In practice, OSes predict next CPU burst using exponential averaging $\\tau_{n+1} = \\alpha t_n + (1-\\alpha)\\tau_n$.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'sjf-srtf-optimality',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Calculate the **Average Waiting Time** and **Average Turnaround Time** under **FCFS** scheduling for the following 4 processes:\nP1 (AT=0, BT=6), P2 (AT=2, BT=4), P3 (AT=3, BT=2), P4 (AT=5, BT=4).',
    correctText: `Avg WT = ${fcfs1.avgWT.toFixed(2)}, Avg TAT = ${fcfs1.avgTAT.toFixed(2)}`,
    correctNote: `Gantt: P1[0–6], P2[6–10], P3[10–12], P4[12–16]. TAT = [6, 8, 9, 11] (avg ${fcfs1.avgTAT.toFixed(2)}); WT = [0, 4, 7, 7] (avg ${fcfs1.avgWT.toFixed(2)}).`,
    distractors: [
      { text: 'Avg WT = 6.00, Avg TAT = 10.00', whyWrong: 'This forgets to subtract each process’s Arrival Time (AT) when computing Turnaround Time (`CT - AT`) and Waiting Time (`TAT - BT`).' },
      { text: 'Avg WT = 3.50, Avg TAT = 7.50', whyWrong: '3.50 undercounts P3 and P4’s waiting times (WTs are 0, 4, 7, 7 -> sum 18 / 4 = 4.50).' },
      { text: 'Avg WT = 5.00, Avg TAT = 9.00', whyWrong: 'Exact sums are $\\sum WT = 18$ ($18/4 = 4.50$) and $\\sum TAT = 34$ ($34/4 = 8.50$).' },
    ],
    explanation: `FCFS executes in arrival order:
- **P1**: 0 → 6 | CT=6, TAT=6−0=6, WT=6−6=0
- **P2**: 6 → 10 | CT=10, TAT=10−2=8, WT=8−4=4
- **P3**: 10 → 12 | CT=12, TAT=12−3=9, WT=9−2=7
- **P4**: 12 → 16 | CT=16, TAT=16−5=11, WT=11−4=7
Avg WT $= (0 + 4 + 7 + 7)/4 = 18/4 = ${fcfs1.avgWT.toFixed(2)}$; Avg TAT $= (6 + 8 + 9 + 11)/4 = 34/4 = ${fcfs1.avgTAT.toFixed(2)}$.`,
    conceptSummary: 'Formulas: `TAT = CT − AT`, `WT = TAT − BT` (or `Start − AT` for non-preemptive). Always verify `Avg TAT = Avg WT + Avg BT`.',
    example: 'Sanity check: Avg BT = (6+4+2+4)/4 = 4.00; Avg WT (4.50) + Avg BT (4.00) = 8.50 = Avg TAT!',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fcfs-numerical-wt-tat',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Calculate the **Average Waiting Time** under **Non-Preemptive SJF** scheduling for these processes:\nP1 (AT=0, BT=7), P2 (AT=2, BT=4), P3 (AT=4, BT=1), P4 (AT=5, BT=4).',
    correctText: `${sjf1.avgWT.toFixed(2)} ms`,
    correctNote: `Gantt: P1[0–7], P3[7–8], P2[8–12], P4[12–16]. WTs: P1=0, P3=7−4=3, P2=8−2=6, P4=12−5=7 -> $(0+3+6+7)/4 = ${sjf1.avgWT.toFixed(2)}$ ms.`,
    distractors: [
      { text: '3.00 ms', whyWrong: '3.00 ms is the preemptive SRTF result if P1 were preempted at t=2; in non-preemptive SJF, P1 runs undisturbed until t=7.' },
      { text: '5.50 ms', whyWrong: '5.50 ignores that P3 (BT=1) beats P2 (BT=4) at t=7 when all three remaining jobs have already arrived.' },
      { text: '8.00 ms', whyWrong: '8.00 ms is the Average **Turnaround** Time (`4.00 + Avg BT 4.00 = 8.00`), NOT the Average Waiting Time!' },
    ],
    explanation: `Non-preemptive SJF trace:
- At $t=0$: only P1 is ready -> **P1** runs [0–7], WT = $0 - 0 = 0$.
- At $t=7$: P2(4), P3(1), P4(4) have all arrived -> shortest is **P3** [7–8], WT = $7 - 4 = 3$.
- At $t=8$: P2(4) and P4(4) tie -> earlier arrival **P2** runs [8–12], WT = $8 - 2 = 6$.
- At $t=12$: **P4** runs [12–16], WT = $12 - 5 = 7$.
Avg WT $= (0 + 3 + 6 + 7)/4 = 16/4 = ${sjf1.avgWT.toFixed(2)}$ ms.`,
    conceptSummary: 'Non-preemptive SJF: never interrupt a running job; pick shortest burst among jobs already arrived (`AT <= current time`).',
    example: 'Tie-breaking between equal bursts (`P2` and `P4` both BT=4) uses FCFS (earlier Arrival Time).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'sjf-nonpreemptive-numerical',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Calculate the **Average Waiting Time** under **Preemptive SJF (SRTF — Shortest Remaining Time First)** for the classic Silberschatz process set:\nP1 (AT=0, BT=8), P2 (AT=1, BT=4), P3 (AT=2, BT=9), P4 (AT=3, BT=5).',
    correctText: `${srtf1.avgWT.toFixed(2)} ms`,
    correctNote: `Gantt: P1[0–1], P2[1–5], P4[5–10], P1[10–17], P3[17–26]. WTs: P1=9, P2=0, P3=15, P4=2 -> $(9+0+15+2)/4 = 26/4 = ${srtf1.avgWT.toFixed(2)}$ ms.`,
    distractors: [
      { text: '7.75 ms', whyWrong: '7.75 ms is the Non-Preemptive SJF average waiting time for this exact dataset (not preemptive SRTF).' },
      { text: '5.50 ms', whyWrong: '5.50 ms miscalculates P1’s second wait interval (P1 waits from t=1 to t=10 -> WT=9).' },
      { text: '13.00 ms', whyWrong: '13.00 ms is the Average **Turnaround** Time (`6.50 + Avg BT 6.50 = 13.00`), not Waiting Time.' },
    ],
    explanation: `SRTF exact simulation:
- $t=0$: P1 starts (rem 8). At $t=1$, P1 has rem 7; P2 arrives with BT=4 < 7 -> **P2 preempts P1** and runs [1–5], CT=5, WT = $(5-1)-4 = 0$.
- At $t=5$: Ready are P1(rem 7), P3(rem 9), P4(rem 5) -> **P4** runs [5–10], CT=10, WT = $(10-3)-5 = 2$.
- At $t=10$: **P1** resumes [10–17], CT=17, WT = $(17-0)-8 = 9$.
- At $t=17$: **P3** runs [17–26], CT=26, WT = $(26-2)-9 = 15$.
Avg WT $= (9 + 0 + 15 + 2)/4 = 26/4 = ${srtf1.avgWT.toFixed(2)}$ ms.`,
    conceptSummary: 'SRTF checks at every arrival whether `new BT < current remaining time`. Always compute `WT = (CT − AT) − original BT`.',
    example: 'Compare Non-preemptive SJF (7.75 ms) vs Preemptive SRTF (6.50 ms) on the same workload: SRTF saves 1.25 ms avg WT.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'srtf-preemptive-numerical',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'For **Round Robin (RR)** scheduling with Time Quantum $q = 3$ ms and 4 processes all arriving at $t = 0$ in order P1(BT=5), P2(BT=3), P3(BT=8), P4(BT=6), what are the **Average Waiting Time** and **Average Turnaround Time**?',
    correctText: `Avg WT = ${rr1.avgWT.toFixed(2)} ms, Avg TAT = ${rr1.avgTAT.toFixed(2)} ms`,
    correctNote: `Gantt: P1[0–3], P2[3–6](done), P3[6–9], P4[9–12], P1[12–14](done), P3[14–17], P4[17–20](done), P3[20–22](done). CTs=[14,6,22,20], WTs=[9,3,14,14] -> Avg WT=${rr1.avgWT.toFixed(2)}, Avg TAT=${rr1.avgTAT.toFixed(2)}.`,
    distractors: [
      { text: 'Avg WT = 8.50 ms, Avg TAT = 14.00 ms', whyWrong: 'Miscalculates the second-round completion times of P3 and P4.' },
      { text: 'Avg WT = 11.50 ms, Avg TAT = 17.00 ms', whyWrong: 'Exact WTs are P1=9, P2=3, P3=14, P4=14 -> sum 40 / 4 = 10.00 ms (not 11.50 ms).' },
      { text: 'Avg WT = 7.25 ms, Avg TAT = 12.75 ms', whyWrong: '7.25 ms is the FCFS/non-preemptive range, not Round Robin with $q=3$.' },
    ],
    explanation: `Round Robin ($q=3$) trace:
- Round 1: P1[0–3](rem 2), **P2[3–6]**(CT=6), P3[6–9](rem 5), P4[9–12](rem 3)
- Round 2: **P1[12–14]**(CT=14), P3[14–17](rem 2), **P4[17–20]**(CT=20)
- Round 3: **P3[20–22]**(CT=22)
Since all AT=0: TAT = CT = [14, 6, 22, 20] -> Avg TAT = $62/4 = ${rr1.avgTAT.toFixed(2)}$ ms.
WT = CT - BT = [14-5, 6-3, 22-8, 20-6] = [9, 3, 14, 14] -> Avg WT = $40/4 = ${rr1.avgWT.toFixed(2)}$ ms.`,
    conceptSummary: 'Round Robin uses a circular FIFO Ready Queue with fixed quantum $q$; `Avg TAT = Avg WT + Avg BT` ($10.00 + 5.50 = 15.50$).',
    example: `This schedule required exactly ${rr1.ctxSwitches} context switches across 8 execution slices.`,
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'round-robin-numerical',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'In Round Robin scheduling with quantum $q = 2$ ms and staggered arrivals P1(AT=0, BT=6), P2(AT=1, BT=4), P3(AT=2, BT=2), how many **Context Switches** occur (excluding initial load of P1 and final exit) and what is **Avg WT**?',
    correctText: `${rr2.ctxSwitches} context switches; Avg WT = ${rr2.avgWT.toFixed(2)} ms`,
    correctNote: `Gantt: P1[0–2], P2[2–4], P3[4–6](CT=6), P1[6–8], P2[8–10](CT=10), P1[10–12](CT=12). Switches between distinct processes = ${rr2.ctxSwitches}; WTs = P1(6), P2(5), P3(2) -> 13/3 = ${rr2.avgWT.toFixed(2)} ms.`,
    distractors: [
      { text: '4 context switches; Avg WT = 3.00 ms', whyWrong: 'There are 5 switches between distinct processes across the 6 execution bursts (`P1->P2->P3->P1->P2->P1`).' },
      { text: '6 context switches; Avg WT = 5.00 ms', whyWrong: '6 counts the initial dispatch of P1; switching from one process to another happens 5 times, and Avg WT is $13/3 = 4.33$ ms.' },
      { text: '3 context switches; Avg WT = 2.67 ms', whyWrong: '3 switches would not allow P1 and P2 to interleave across 2 ms quanta.' },
    ],
    explanation: `Trace RR ($q=2$) with arrivals enqueued before requeuing preempted job:
- [0–2] P1 runs (rem 4). P2(t=1) and P3(t=2) arrive -> Queue: [P2, P3, P1].
- [2–4] P2 runs (rem 2) -> Queue: [P3, P1, P2].
- [4–6] **P3** finishes (CT=6, WT=6−2−2=2) -> Queue: [P1, P2].
- [6–8] P1 runs (rem 2) -> Queue: [P2, P1].
- [8–10] **P2** finishes (CT=10, WT=10−1−4=5) -> Queue: [P1].
- [10–12] **P1** finishes (CT=12, WT=12−0−6=6).
Switches: P1→P2→P3→P1→P2→P1 = **${rr2.ctxSwitches}** switches. Avg WT $= (6+5+2)/3 = 13/3 = ${rr2.avgWT.toFixed(2)}$ ms.`,
    conceptSummary: 'In staggered-arrival RR, newly arriving processes at time $t$ enter the Ready Queue before/with the preempted process.',
    example: 'Avg TAT = $(12 + 9 + 4)/3 = 25/3 = 8.33$ ms = Avg WT (4.33) + Avg BT (4.00).',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'round-robin-staggered-ctx-switches',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'For **Non-Preemptive Priority Scheduling** (lower integer = higher priority) with all processes arriving at $t = 0$: P1(BT=10, Prio=3), P2(BT=1, Prio=1), P3(BT=2, Prio=4), P4(BT=1, Prio=5), P5(BT=5, Prio=2), what is the **Average Waiting Time**?',
    correctText: `${prio1.avgWT.toFixed(1)} ms`,
    correctNote: `Execution order by priority (1→5): P2[0–1], P5[1–6], P1[6–16], P3[16–18], P4[18–19]. WTs = 0+1+6+16+18 = 41 -> $41/5 = ${prio1.avgWT.toFixed(1)}$ ms.`,
    distractors: [
      { text: '7.4 ms', whyWrong: '7.4 ms misorders P5 and P1.' },
      { text: '12.0 ms', whyWrong: '12.0 ms is the Average **Turnaround** Time (`8.2 + Avg BT 3.8 = 12.0`), not Waiting Time.' },
      { text: '6.4 ms', whyWrong: '6.4 ms does not match the sum of waiting times `0 + 1 + 6 + 16 + 18 = 41` divided by 5.' },
    ],
    explanation: `Order by priority (1 highest to 5 lowest):
- **P2** (prio 1): [0–1], WT = 0
- **P5** (prio 2): [1–6], WT = 1
- **P1** (prio 3): [6–16], WT = 6
- **P3** (prio 4): [16–18], WT = 16
- **P4** (prio 5): [18–19], WT = 18
Avg WT $= (0 + 1 + 6 + 16 + 18)/5 = 41/5 = ${prio1.avgWT.toFixed(1)}$ ms.`,
    conceptSummary: 'Always check whether lower number = higher priority (UNIX/Silberschatz default) or higher number = higher priority.',
    example: 'Notice that P4 (lowest priority, BT=1) waited 18 ms—illustrating how low-priority jobs can suffer long waits or starvation.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'priority-scheduling-numerical',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'In **Round Robin** scheduling, what happens at the two extreme values of Time Quantum $q$: (i) when $q \\to \\infty$ (very large), and (ii) when $q \\to 0$ (very small)?',
    correctText: '(i) $q \\to \\infty$ degenerates into **FCFS**; (ii) $q \\to 0$ causes excessive **Context Switching Overhead** (processor sharing ideal only if switch time were zero)',
    correctNote: 'Rule of thumb from Silberschatz: roughly 80% of CPU bursts should be shorter than the time quantum $q$.',
    distractors: [
      { text: '(i) $q \\to \\infty$ degenerates into SJF; (ii) $q \\to 0$ eliminates all context switches', whyWrong: 'Large $q$ lets each process finish in arrival order (FCFS, NOT SJF), and tiny $q$ maximizes context switches.' },
      { text: '(i) $q \\to \\infty$ causes starvation; (ii) $q \\to 0$ maximizes CPU utilization to 100%', whyWrong: 'FCFS never starves processes, and tiny $q$ degrades CPU utilization due to context-switch overhead.' },
      { text: 'Time quantum $q$ has zero effect on Round Robin performance', whyWrong: 'Choosing $q$ is the single most critical tuning parameter in Round Robin.' },
    ],
    explanation: 'If $q$ is larger than the longest CPU burst, no process is ever preempted and Round Robin behaves identically to FCFS. If $q$ is tiny (comparable to context-switch time), the CPU spends most of its time switching contexts instead of doing useful work.',
    conceptSummary: 'RR Quantum extremes: Large $q \\to$ FCFS; Small $q \\to$ high Context Switch overhead. Ideal: $q \\gg$ context switch time & > 80% bursts.',
    example: 'Typical OS time quanta range from 10 ms to 100 ms while context switch time is ~10 microseconds.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'round-robin-quantum-extremes',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'If there are $n$ ready processes in a Round Robin queue with time quantum $q$ (ignoring context switch overhead), what is the **maximum time any process must wait** before receiving its next CPU turn?',
    correctText: '$(n - 1) \\times q$',
    correctNote: 'In the worst case, all other $n - 1$ processes each consume a full quantum $q$ before the process gets its next turn.',
    distractors: [
      { text: '$n \\times q$', whyWrong: 'A process does not wait for itself; at most the other $n - 1$ processes run before it.' },
      { text: '$q / n$', whyWrong: 'Each process gets $1/n$ of the CPU speed, meaning its wait between turns is $(n-1)q$, not $q/n$.' },
      { text: '$n^2 \\times q$', whyWrong: 'Round Robin is strictly bounded linearly by $(n-1)q$, preventing starvation.' },
    ],
    explanation: 'With $n$ runnable processes in a FIFO Round Robin queue, each process receives $1/n$ of the CPU in chunks of at most $q$ time units, and no process ever waits more than $(n - 1)q$ time units for its next turn—guaranteeing bounded waiting and zero starvation!',
    conceptSummary: 'Round Robin upper bound on wait between turns $= (n - 1)q$ -> Starvation-free!',
    example: 'With $n = 6$ processes and $q = 20$ ms, every process gets the CPU at least once every $(6 - 1) \\times 20 = 100$ ms.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'round-robin-max-wait-bound',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'What is **Starvation (Indefinite Blocking)** in Priority or SJF scheduling, and what standard technique solves it?',
    correctText: 'A low-priority (or long-burst) process waits indefinitely because higher-priority/shorter processes keep arriving; solved by **Aging** (gradually increasing the priority of processes that wait a long time)',
    correctNote: 'Aging guarantees that even the lowest-priority process eventually rises to highest priority and runs.',
    distractors: [
      { text: 'Two processes holding each other’s locks forever; solved by Round Robin', whyWrong: 'Mutual circular waiting on locks is **Deadlock**, distinct from scheduling Starvation.' },
      { text: 'A high-priority process finishing too quickly; solved by Spooling', whyWrong: 'Finishing quickly is desirable, not starvation.' },
      { text: 'RAM filling up with pages; solved by Compaction', whyWrong: 'Compaction addresses external memory fragmentation, not CPU scheduling starvation.' },
    ],
    explanation: 'In Priority Scheduling (and SJF/SRTF), a continuous stream of higher-priority (or shorter) processes can prevent a low-priority process from ever getting the CPU (Starvation). **Aging** periodically boosts the priority of waiting processes (e.g., +1 priority every 15 minutes) so no process waits forever.',
    conceptSummary: 'Starvation (Priority, SJF, SRTF) -> Solved by **Aging**. Starvation-free algorithms: FCFS and Round Robin.',
    example: 'Silberschatz anecdote: when the IBM 7094 at MIT was shut down in 1973, a low-priority job submitted in 1967 had still never been run!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'starvation-and-aging',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Using **Exponential Averaging** ($\\tau_{n+1} = \\alpha t_n + (1 - \\alpha)\\tau_n$) to predict CPU burst length for SJF, given $\\alpha = 0.5$, initial guess $\\tau_0 = 10$ ms, and actual measured bursts $t_0 = 6, t_1 = 4, t_2 = 6$ ms, what is the predicted burst $\\tau_3$?',
    correctText: `${tau3} ms`,
    correctNote: `Step-by-step: $\\tau_1 = 0.5(6)+0.5(10) = ${tau1}$; $\\tau_2 = 0.5(4)+0.5(${tau1}) = ${tau2}$; $\\tau_3 = 0.5(6)+0.5(${tau2}) = ${tau3}$ ms.`,
    distractors: [
      { text: '8 ms', whyWrong: '8 ms is $\\tau_1$ (after only the first burst $t_0 = 6$), not $\\tau_3$.' },
      { text: '7 ms', whyWrong: 'Check $\\tau_2 = 0.5(4) + 0.5(8) = 6$, and then $\\tau_3 = 0.5(6) + 0.5(6) = 6$ ms.' },
      { text: '5 ms', whyWrong: '5 ms is neither the arithmetic mean (5.33) nor the exponential average (6).' },
    ],
    explanation: `Apply $\\tau_{n+1} = \\alpha t_n + (1 - \\alpha)\\tau_n$ with $\\alpha = 0.5$:
- $\\tau_1 = 0.5(6) + 0.5(10) = 3 + 5 = ${tau1}$ ms
- $\\tau_2 = 0.5(4) + 0.5(8) = 2 + 4 = ${tau2}$ ms
- $\\tau_3 = 0.5(6) + 0.5(6) = 3 + 3 = ${tau3}$ ms.`,
    conceptSummary: 'SJF burst prediction: $\\tau_{n+1} = \\alpha t_n + (1-\\alpha)\\tau_n$. If $\\alpha=0$: ignore recent history; if $\\alpha=1$: use only last burst $t_n$.',
    example: 'With $\\alpha = 0.5$, recent history and past history receive equal weight.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'sjf-exponential-averaging-numerical',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'What is **Priority Inversion** in Real-Time / Priority Scheduling, and how is it resolved?',
    correctText: 'A high-priority process is forced to wait because a low-priority process holds a required lock while medium-priority processes preempt the low-priority process; solved by the **Priority Inheritance Protocol**',
    correctNote: 'Priority Inheritance temporarily elevates the low-priority lock holder to the priority of the highest-priority process waiting on that lock.',
    distractors: [
      { text: 'Assigning priority 1 as lowest instead of highest; solved by changing signs', whyWrong: 'Numbering convention is trivial; Priority Inversion is a severe runtime scheduling anomaly.' },
      { text: 'A high-priority process running before a low-priority process; solved by FCFS', whyWrong: 'High priority running first is normal expected behavior, not inversion.' },
      { text: 'A process losing its PCB on disk; solved by Defragmentation', whyWrong: 'Unrelated to disk defragmentation.' },
    ],
    explanation: 'Suppose High-priority H waits for mutex M held by Low-priority L. If Medium-priority M_proc preempts L, then M_proc effectively delays H indefinitely (famously causing resets on NASA’s 1997 Mars Pathfinder!). Under Priority Inheritance, L temporarily inherits H’s priority, finishes its critical section quickly, releases M, and reverts to its base priority.',
    conceptSummary: 'Priority Inversion (H waits on L while M preempts L) -> Solved by Priority Inheritance (L temporarily inherits H’s priority).',
    example: 'Enabling Priority Inheritance in VxWorks fixed the famous 1997 Mars Pathfinder watchdog-reset bug remotely from Earth!',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'priority-inversion-inheritance',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'How does a **Multilevel Feedback Queue (MLFQ)** scheduler improve upon a basic **Multilevel Queue (MLQ)** scheduler?',
    correctText: 'MLQ permanently assigns each process to a fixed priority queue, whereas MLFQ allows processes to **dynamically move between queues** based on their observed CPU/I/O burst behavior (and supports aging)',
    correctNote: 'CPU-bound processes demote to lower-priority queues with larger quanta, while I/O-bound/interactive processes stay in high-priority fast-response queues.',
    distractors: [
      { text: 'MLFQ uses only a single FCFS queue without priorities', whyWrong: 'MLFQ uses multiple prioritized queues with varying time quanta.' },
      { text: 'MLQ allows dynamic promotion/demotion while MLFQ locks processes permanently to one queue', whyWrong: 'This reverses MLQ (fixed queues) and MLFQ (feedback-driven queue migration).' },
      { text: 'MLFQ requires knowing exact future CPU burst lengths in advance', whyWrong: 'MLFQ specifically avoids needing advance burst knowledge by learning behavior dynamically at runtime!' },
    ],
    explanation: 'In Multilevel Queue (MLQ), processes are permanently partitioned (e.g., System -> Interactive -> Batch), risking starvation of lower queues. Multilevel Feedback Queue (MLFQ) dynamically demotes CPU-hogging processes to lower queues (longer quanta) and promotes starved waiting processes upward via aging—making it the most general CPU scheduler.',
    conceptSummary: 'MLQ = Permanent static queues (risk of starvation); MLFQ = Dynamic queue movement + aging (used in Windows/UNIX/macOS).',
    example: 'New job starts in Q0 (RR $q=8$ ms); if it uses the full quantum, it demotes to Q1 (RR $q=16$ ms), then Q2 (FCFS).',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'mlq-vs-mlfq',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Under what exact four circumstances can CPU scheduling decisions take place, and which two distinguish **Preemptive** from **Non-Preemptive** scheduling?',
    correctText: '(1) Running -> Waiting, (2) Running -> Ready (interrupt), (3) Waiting -> Ready (I/O done), (4) Process Terminates. Non-preemptive schedules ONLY at (1) and (4); Preemptive can also schedule at (2) and (3)',
    correctNote: 'In non-preemptive (cooperative) scheduling, a process holds the CPU until it voluntarily yields via I/O wait or termination.',
    distractors: [
      { text: 'Non-preemptive schedules ONLY at (2) and (3), whereas Preemptive schedules ONLY at (1) and (4)', whyWrong: 'This completely swaps non-preemptive and preemptive scheduling points.' },
      { text: 'Preemptive scheduling occurs only when a process terminates', whyWrong: 'Waiting until termination is non-preemptive.' },
      { text: 'Non-preemptive scheduling uses a timer interrupt every 10 ms to evict running processes', whyWrong: 'Evicting a running process via timer interrupt (Running -> Ready) is the very definition of Preemptive scheduling.' },
    ],
    explanation: 'Silberschatz lists 4 scheduling trigger points: (1) Running -> Waiting, (2) Running -> Ready (timer/preempt), (3) Waiting -> Ready (higher-priority wakeup), (4) Termination. When scheduling occurs strictly at (1) and (4), there is no choice—the OS is Non-Preemptive; otherwise it is Preemptive.',
    conceptSummary: 'Non-Preemptive triggers: (1) Running->Waiting, (4) Terminate. Preemptive adds: (2) Running->Ready, (3) Waiting->Ready.',
    example: 'FCFS and non-preemptive SJF trigger only at (1) and (4); RR and SRTF trigger at all 4.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'preemptive-vs-nonpreemptive-triggers',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'In Real-Time CPU Scheduling, how do **Rate Monotonic Scheduling (RMS)** and **Earliest Deadline First (EDF)** assign priorities to periodic tasks?',
    correctText: 'RMS assigns **static** priorities inversely proportional to task period (shorter period = higher priority); EDF assigns **dynamic** priorities based on the nearest upcoming deadline (earliest deadline = highest priority)',
    correctNote: 'EDF is optimal on a single processor (can theoretically schedule up to 100% CPU utilization), whereas RMS’s Liu-Layland bound approaches $\\ln 2 \\approx 69.3\\%$ as $n \\to \\infty$.',
    distractors: [
      { text: 'RMS assigns dynamic priorities while EDF assigns fixed static priorities', whyWrong: 'This reverses RMS (static priority) and EDF (dynamic priority).' },
      { text: 'RMS gives highest priority to the task with the LONGEST period', whyWrong: 'RMS gives highest priority to the task with the SHORTEST period (highest rate/frequency).' },
      { text: 'EDF can schedule at most 50% CPU utilization on a single CPU', whyWrong: 'EDF is provably optimal on a single CPU up to **100%** utilization ($\\sum C_i / T_i \\le 1$).' },
    ],
    explanation: 'Rate Monotonic Scheduling (RMS) is optimal among *static-priority* periodic schedulers (shorter period $T_i \\implies$ higher priority; guaranteed schedulable if $\\sum C_i/T_i \\le n(2^{1/n}-1) \\to 69.3\\%$). Earliest Deadline First (EDF) dynamically prioritizes whichever ready task has the earliest absolute deadline and is optimal up to 100% CPU utilization.',
    conceptSummary: 'RMS = Static priority (shorter period -> higher prio, bound $\\le 69.3\\%$); EDF = Dynamic priority (earliest deadline -> higher prio, bound $\\le 100\\%$).',
    example: 'Task A (period 20 ms, burst 5 ms) gets higher static priority than Task B (period 50 ms, burst 10 ms) under RMS.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'rms-vs-edf-realtime',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Which of the following CPU scheduling algorithms is **strictly Non-Preemptive** by definition?',
    correctText: 'First-Come, First-Served (FCFS)',
    correctNote: 'Once a process acquires the CPU under FCFS, it retains the CPU until it finishes or blocks for I/O.',
    distractors: [
      { text: 'Round Robin (RR)', whyWrong: 'Round Robin is inherently preemptive via time-quantum expiration.' },
      { text: 'Shortest Remaining Time First (SRTF)', whyWrong: 'SRTF is the preemptive version of SJF.' },
      { text: 'Multilevel Feedback Queue (MLFQ)', whyWrong: 'MLFQ uses preemptive time slices and priority preemption.' },
    ],
    explanation: 'FCFS is always non-preemptive: processes run strictly in the order they enter the Ready queue without interruption. By contrast, RR, SRTF, and MLFQ are inherently preemptive.',
    conceptSummary: 'Always Non-Preemptive: FCFS (and base SJF). Always Preemptive: RR, SRTF. Either mode: Priority Scheduling.',
    example: 'FCFS is simple (single FIFO queue) and starvation-free, making it suitable for batch systems but poor for interactive systems.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fcfs-nonpreemptive',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'What is **Processor Affinity** (Soft vs Hard Affinity) in Multiprocessor CPU Scheduling?',
    correctText: 'Keeping a process running on the same physical CPU core so its warm L1/L2 cache data remains valid instead of suffering costly cache misses after migrating to another core',
    correctNote: 'Soft affinity means the OS *attempts* to keep a process on the same core (may migrate for load balancing); Hard affinity *forbids* migration outside an allowed core mask (`sched_setaffinity`).',
    distractors: [
      { text: 'Forcing every process to migrate to a different CPU core on every single instruction', whyWrong: 'Constant migration destroys cache locality and ruins performance.' },
      { text: 'Combining two CPUs into one virtual hard drive', whyWrong: 'Processor affinity relates to CPU cache warmth, not storage.' },
      { text: 'Assigning all I/O interrupts to user-space threads', whyWrong: 'Interrupts are handled in kernel space.' },
    ],
    explanation: 'When a process runs on Core 0, its recently accessed memory lines populate Core 0’s caches. Migrating it to Core 1 invalidates that warm cache and forces cold cache reloads. Processor Affinity keeps threads on their home core—balancing cache warmth against Load Balancing.',
    conceptSummary: 'Processor Affinity = Keep thread on same core for warm caches (Soft = preference; Hard = strict pin mask).',
    example: 'Linux `taskset -c 0,1 ./app` sets Hard Processor Affinity pinning `./app` to Cores 0 and 1.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Low',
    conceptTag: 'processor-affinity',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Which scheduling algorithm is used by the modern **Linux Kernel** (since Linux 2.6.23, replaced/evolved into EEVDF in 6.6) for normal fair time-sharing tasks, tracking each task’s `vruntime` in a Red-Black Tree?',
    correctText: 'Completely Fair Scheduler (CFS)',
    correctNote: 'CFS picks the leftmost node in a Red-Black Tree (lowest virtual runtime `vruntime`) in $O(1)$ cached lookup / $O(\\log n)$ update.',
    distractors: [
      { text: 'Simple Batch FCFS Scheduler', whyWrong: 'Linux is a preemptive interactive/server OS, not a simple FCFS batch scheduler.' },
      { text: 'Banker’s Scheduler', whyWrong: 'Banker’s Algorithm is for Deadlock Avoidance, not CPU scheduling.' },
      { text: 'Belady’s Optimal Scheduler', whyWrong: 'Belady’s Optimal Algorithm is for Page Replacement, not CPU scheduling.' },
    ],
    explanation: 'Linux’s Completely Fair Scheduler (CFS) allocates CPU bandwidth proportionally to task weights (nice values `-20` to `+19`) by tracking each task’s weighted virtual runtime (`vruntime`) in a self-balancing Red-Black Tree and always dispatching the runnable task with the smallest `vruntime`.',
    conceptSummary: 'Linux CFS = Red-Black Tree ordered by `vruntime` (leftmost node runs next) -> proportional fairness via `nice` values.',
    example: 'A lower `nice` value (e.g., `-10`) gives higher weight so `vruntime` advances more slowly, earning more CPU share.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'linux-cfs-scheduler',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'In **Highest Response Ratio Next (HRRN)** scheduling, how is the Response Ratio $R$ defined, and why does HRRN eliminate starvation of long jobs?',
    correctText: '$R = \\frac{W + S}{S} = 1 + \\frac{W}{S}$ (where $W$ = waiting time so far, $S$ = service/burst time); as a long job waits, $W$ grows until its ratio $R$ overtakes shorter jobs',
    correctNote: 'HRRN is non-preemptive and naturally incorporates **Aging** right into its priority formula!',
    distractors: [
      { text: '$R = \\frac{S}{W + 1}$; shorter jobs always get smaller ratios', whyWrong: 'In HRRN, higher ratio wins, and $W$ is in the numerator so waiting increases priority.' },
      { text: '$R = W \\times S$; long jobs always execute before short jobs immediately', whyWrong: 'At $W=0$, $W \\times S = 0$ for all jobs; HRRN uses $(W+S)/S$ to favor short jobs initially while aging long jobs.' },
      { text: '$R = S - W$; waiting time decreases a process’s priority', whyWrong: 'Decreasing priority with waiting time would worsen starvation rather than cure it.' },
    ],
    explanation: 'HRRN balances SJF’s bias toward short jobs with FCFS’s fairness. Because $R = (W + S)/S = 1 + W/S$, short jobs ($S$ small) start with rapid ratio growth, yet even a very long job’s waiting time $W$ increases steadily until it wins the CPU—making HRRN starvation-free.',
    conceptSummary: 'HRRN: Non-preemptive, selects highest $R = (W + S)/S = 1 + W/S$ -> Favors short jobs + built-in Aging (no starvation).',
    example: 'Job A ($S=2, W=4$) has $R = 6/2 = 3.0$; Job B ($S=10, W=30$) has $R = 40/10 = 4.0$ -> B runs next!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: STALL,
    priority: 'High',
    conceptTag: 'hrrn-scheduling-formula',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Suppose all $n$ processes arrive at $t = 0$ with identical CPU burst times $B$. Compare the Average Waiting Time of **FCFS** vs **SJF** vs **Round Robin** (with quantum $q < B$):',
    correctText: 'FCFS and SJF achieve the exact same minimum Average Waiting Time $\\frac{(n-1)B}{2}$, whereas Round Robin produces a HIGHER Average Waiting Time because all processes delay each other’s completion',
    correctNote: 'For example, 3 processes with $B=4$ at $t=0$: FCFS/SJF WT = $(0+4+8)/3 = 4.0$, whereas RR ($q=2$) finishes at 8, 10, 12 -> WT = $(4+6+8)/3 = 6.0$!',
    distractors: [
      { text: 'Round Robin achieves strictly lower Average Waiting Time than FCFS and SJF', whyWrong: 'Interleaving equal-length jobs stretches every job’s completion time, strictly INCREASING Average Waiting Time (though improving Response Time!).' },
      { text: 'SJF achieves half the Average Waiting Time of FCFS when all bursts are equal', whyWrong: 'When all bursts are identical, SJF breaks ties in FCFS order—producing the exact same schedule.' },
      { text: 'All three algorithms yield the exact same Average Waiting Time', whyWrong: 'RR delays early completions, increasing Avg WT and Avg TAT.' },
    ],
    explanation: 'When all jobs have equal length $B$ and arrive at $t=0$: FCFS and SJF finish jobs at $B, 2B, \\dots, nB$ (Avg WT $= \\frac{(n-1)B}{2}$). Round Robin interleaves them so the first job finishes only near the end, giving better **Response Time** at the expense of worse **Avg WT & Avg TAT**.',
    conceptSummary: 'Equal bursts at $t=0$: FCFS = SJF (best Avg WT/TAT); RR has better Response Time but WORSE Avg WT/TAT.',
    example: '2 jobs of burst 10 at $t=0$: FCFS Avg WT = $(0+10)/2 = 5$; RR ($q=1$) finishes at 19 & 20 -> Avg WT = $(9+10)/2 = 9.5$!',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'fcfs-sjf-rr-equal-bursts',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'In **Preemptive Priority Scheduling**, suppose P1 (AT=0, BT=5, Prio=2) starts running at $t=0$. At $t=2$, P2 (AT=2, BT=3, Prio=1 — higher priority) arrives. At what exact times do P2 and P1 complete?',
    correctText: 'P2 completes at $t = 5$; P1 completes at $t = 8$',
    correctNote: 'P1 runs [0–2] (3 ms remaining) -> P2 preempts and runs [2–5] (CT=5) -> P1 resumes [5–8] (CT=8).',
    distractors: [
      { text: 'P1 completes at $t = 5$; P2 completes at $t = 8$', whyWrong: 'That is **Non-Preemptive** priority scheduling; under Preemptive priority, P2 interrupts P1 immediately at $t=2$.' },
      { text: 'P2 completes at $t = 3$; P1 completes at $t = 8$', whyWrong: 'P2 arrives at $t=2$ with BT=3, so $2 + 3 = 5$, not $3$.' },
      { text: 'P2 completes at $t = 5$; P1 completes at $t = 10$', whyWrong: 'P1 already completed 2 ms before preemption, so only 3 ms remain ($5 + 3 = 8$, not $10$).' },
    ],
    explanation: 'Trace: P1 executes from $t=0$ to $t=2$, reducing its remaining burst from 5 to 3. At $t=2$, higher-priority P2 arrives and immediately preempts P1, running from $t=2$ to $t=5$ (P2 CT = 5, WT = 0). At $t=5$, P1 resumes for its remaining 3 ms and finishes at $t=8$ (P1 CT = 8, WT = 3).',
    conceptSummary: 'Preemptive Priority interrupts the running process whenever a strictly higher-priority process enters Ready.',
    example: 'Avg WT = $(3 + 0)/2 = 1.5$ ms; Avg TAT = $(8 + 3)/2 = 5.5$ ms.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'preemptive-priority-trace',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Which relationship ALWAYS holds true for ANY valid CPU scheduling algorithm on a set of $n$ processes?',
    correctText: '$\\text{Average Turnaround Time} = \\text{Average Waiting Time} + \\text{Average Burst Time}$',
    correctNote: 'Since $\\text{TAT}_i = \\text{WT}_i + \\text{BT}_i$ holds individually for every process $i$, taking the mean across all $n$ processes preserves exact linearity.',
    distractors: [
      { text: '$\\text{Average Turnaround Time} = \\text{Average Completion Time} - \\text{Average Burst Time}$', whyWrong: '`CT - BT` does NOT equal TAT unless all arrival times are zero (`TAT = CT - AT`).' },
      { text: '$\\text{Average Response Time} = \\text{Average Turnaround Time}$ always', whyWrong: 'Response Time is `FirstRun - AT`, which is strictly smaller than Turnaround Time `CT - AT`.' },
      { text: '$\\text{Average Waiting Time}$ can be negative for preemptive algorithms', whyWrong: 'Waiting Time is always $\\ge 0$ because a process cannot complete before `AT + BT`.' },
    ],
    explanation: 'For every process $i$: $\\text{TAT}_i = \\text{CT}_i - \\text{AT}_i$ and $\\text{WT}_i = \\text{TAT}_i - \\text{BT}_i$, which rearranges to $\\text{TAT}_i = \\text{WT}_i + \\text{BT}_i$. Averaging over $n$ processes gives $\\overline{\\text{TAT}} = \\overline{\\text{WT}} + \\overline{\\text{BT}}$—an invaluable exam sanity-check!',
    conceptSummary: 'Universal Scheduling Identity: $\\text{TAT}_i = \\text{CT}_i - \\text{AT}_i = \\text{WT}_i + \\text{BT}_i \\implies \\overline{\\text{TAT}} = \\overline{\\text{WT}} + \\overline{\\text{BT}}$.',
    example: 'Because $\\overline{\\text{BT}}$ is fixed for a workload, minimizing Avg WT is mathematically equivalent to minimizing Avg TAT!',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'tat-wt-bt-identity',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'In **Lottery Scheduling** (Proportional-Share Scheduling), how is the CPU allocated fairly among processes?',
    correctText: 'Each process receives a number of lottery tickets proportional to its desired CPU share, and the scheduler randomly draws a winning ticket at each quantum',
    correctNote: 'Lottery scheduling is starvation-free (every process with >=1 ticket has nonzero probability) and allows ticket transfers between cooperating processes.',
    distractors: [
      { text: 'Processes bid real currency over the Internet to buy CPU time', whyWrong: 'Tickets are internal OS scheduling shares, not real money.' },
      { text: 'Only the process with the smallest PID ever receives tickets', whyWrong: 'Every runnable process receives tickets proportional to its priority/share.' },
      { text: 'It executes jobs strictly in LIFO stack order', whyWrong: 'Lottery scheduling uses randomized proportional selection, not LIFO.' },
    ],
    explanation: 'Introduced by Waldspurger & Weihl, Lottery Scheduling assigns tickets (e.g., Process A gets 75 tickets, Process B gets 25 tickets) so over time A probabilistically receives 75% of CPU time and B receives 25%. Its deterministic counterpart is **Stride Scheduling**.',
    conceptSummary: 'Lottery Scheduling = Randomized proportional-share CPU scheduling using tickets (deterministic variant = Stride Scheduling).',
    example: 'Holding 40 out of 100 total tickets yields an expected 40% share of the CPU.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: TANEN,
    priority: 'Low',
    conceptTag: 'lottery-scheduling',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'Why is **Response Time** equal to **Waiting Time** in ALL non-preemptive CPU scheduling algorithms (like FCFS and non-preemptive SJF)?',
    correctText: 'Because once a process first acquires the CPU (`FirstRun`), it runs uninterrupted to completion without ever re-entering the Ready queue (`WT = FirstRun − AT = Response Time`)',
    correctNote: 'In preemptive algorithms (RR, SRTF), a process may wait additional intervals after its first run, so `WT >= Response Time`.',
    distractors: [
      { text: 'Because non-preemptive algorithms always finish every process in 0 ms', whyWrong: 'Processes still take their full burst time to execute.' },
      { text: 'Because Arrival Time is always ignored in non-preemptive algorithms', whyWrong: 'Arrival Time is always subtracted in both `FirstRun - AT` and `CT - AT - BT`.' },
      { text: 'Response Time equals Waiting Time in Round Robin as well', whyWrong: 'In Round Robin, a process may run quickly (low Response Time) but wait several more rounds before finishing (higher Waiting Time).' },
    ],
    explanation: 'In non-preemptive scheduling, a process waits in the Ready queue once—from `AT` until `FirstRun`—and then executes continuously for `BT` until `CT = FirstRun + BT`. Thus `WT = (FirstRun + BT - AT) - BT = FirstRun - AT = Response Time`.',
    conceptSummary: 'Non-preemptive: `Response Time == Waiting Time` always. Preemptive: `Response Time <= Waiting Time`.',
    example: 'If P2 arrives at $t=2$, starts at $t=6$, and finishes at $t=10$ uninterrupted, both Response Time and Waiting Time equal $6 - 2 = 4$ ms.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'response-time-vs-waiting-time',
  },
  {
    subChapter: 'CPU Scheduling',
    questionText: 'If two real-time periodic tasks have (Period $T_1 = 50$, Burst $C_1 = 25$) and (Period $T_2 = 80$, Burst $C_2 = 35$), what is the total CPU utilization $U = \\frac{C_1}{T_1} + \\frac{C_2}{T_2}$, and is this task set schedulable under **EDF** vs guaranteed by the **RMS** sufficient bound?',
    correctText: '$U = 0.50 + 0.4375 = 93.75\\%$: Schedulable under **EDF** ($U \\le 100\\%$), while **RMS** misses a deadline because $U > 82.8\\%$ ($2(2^{1/2}-1)$) and exact check fails',
    correctNote: 'Exact verification: In [0, 80], T1 needs 25 ms in [0,50] and another 25 ms starting at t=50; T2 gets 25 ms in [25,50] and needs 10 ms more, getting [75,80]=5 ms only -> T2 misses deadline at t=80 under RMS, whereas EDF finishes T2 at t=60!',
    distractors: [
      { text: '$U = 60\\%$: Schedulable under both RMS and EDF', whyWrong: '$25/50 = 0.50$ and $35/80 = 0.4375$, summing to $0.9375 = 93.75\\%$, not $60\\%$.' },
      { text: '$U = 110\\%$: Unschedulable under both RMS and EDF', whyWrong: 'Total utilization is $93.75\\% < 100\\%$, so EDF CAN schedule it with zero missed deadlines!' },
      { text: '$U = 93.75\\%$: Schedulable under RMS, unschedulable under EDF', whyWrong: 'EDF is strictly more powerful than RMS (100% bound vs 69.3%–82.8% bound).' },
    ],
    explanation: 'Compute utilization: $U = 25/50 + 35/80 = 0.5 + 0.4375 = 0.9375$ (93.75%). Because $U \\le 1$, **EDF** guarantees a valid schedule (at $t=50$, T2’s deadline is 80 < T1’s second deadline 100, so EDF lets T2 finish its last 10 ms at $t=60$ before T1 runs [60–85]). Under **RMS**, T1 always preempts T2 at $t=50$ and runs [50–75], leaving T2 only 5 ms instead of 10 ms before $t=80$!',
    conceptSummary: 'Silberschatz classic RMS vs EDF example: $U = 93.75\\%$ fails under RMS but succeeds cleanly under EDF!',
    example: 'RMS Liu-Layland bound for $n=2$ is $2(\\sqrt{2}-1) \\approx 82.8\\%$; EDF exact bound is $100\\%$.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'rms-vs-edf-numerical',
  },

  // =========================================================================
  // 5. PROCESS SYNCHRONIZATION & CONCURRENT PROCESSES (22 Questions)
  // =========================================================================
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'What is a **Race Condition** in concurrent programming?',
    correctText: 'A situation where multiple processes/threads access and manipulate shared data concurrently, and the final outcome depends on the unpredictable timing/interleaving of their execution',
    correctNote: 'For example, two threads concurrently executing `counter++` (which compiles to Load, Add, Store) can lose an update!',
    distractors: [
      { text: 'A benchmark competition measuring which CPU brand runs faster', whyWrong: 'Race condition is a concurrency synchronization bug, not a hardware benchmark.' },
      { text: 'A process waiting indefinitely because its priority is too low', whyWrong: 'Waiting indefinitely due to low priority is Starvation.' },
      { text: 'A memory page being swapped out before it is read', whyWrong: 'Excessive page swapping is Thrashing.' },
    ],
    explanation: 'Even a simple statement like `count++` expands into three machine instructions (`LOAD R, count; INC R; STORE count, R`). If a context switch interleaves two processes executing `count++` simultaneously on `count=5`, both load `5` and write `6` instead of `7`—a classic Race Condition.',
    conceptSummary: 'Race Condition = Unsynchronized concurrent access to shared mutable state where result depends on execution interleaving.',
    example: 'Two ATM threads withdrawing from the same bank account concurrently without locking can double-spend the balance.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'race-condition',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'What are the **three mandatory requirements** that any valid solution to the **Critical Section Problem** must satisfy?',
    correctText: 'Mutual Exclusion, Progress, and Bounded Waiting',
    correctNote: 'Mutual Exclusion = at most 1 process inside CS; Progress = only processes wishing to enter decide who enters next (no deadlock/indefinite postponement); Bounded Waiting = limit on how many times others enter before a waiting process gets its turn (no starvation).',
    distractors: [
      { text: 'Hold and Wait, No Preemption, and Circular Wait', whyWrong: 'Those are three of the four Coffman conditions for **Deadlock**, NOT Critical Section requirements!' },
      { text: 'Paging, Segmentation, and Swapping', whyWrong: 'Those are memory management techniques.' },
      { text: 'Encapsulation, Inheritance, and Polymorphism', whyWrong: 'Those are OOP pillars.' },
    ],
    explanation: 'A valid Critical Section solution guarantees: (1) **Mutual Exclusion** (at most one process in its CS at a time), (2) **Progress** (if CS is empty, selection of next entrant cannot be blocked by processes in their remainder section and cannot be postponed indefinitely), and (3) **Bounded Waiting** (a finite bound exists on how many times other processes may enter CS after a process requests entry).',
    conceptSummary: '3 Critical Section Requirements: Mutual Exclusion + Progress + Bounded Waiting.',
    example: 'Strict Alternation (`while(turn != i);`) satisfies Mutual Exclusion and Bounded Waiting, but VIOLATES **Progress** because P0 cannot enter twice if P1 never wants to enter!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'critical-section-three-requirements',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'Which of the three Critical Section requirements does **Peterson’s Solution** (for 2 processes using `boolean flag[2]` and `int turn`) satisfy?',
    correctText: 'ALL three requirements: Mutual Exclusion, Progress, and Bounded Waiting (assuming sequential memory consistency)',
    correctNote: 'In Peterson’s entry protocol: `flag[i] = true; turn = j; while (flag[j] && turn == j);` — both setting `flag` and politely yielding `turn` guarantees safety and fairness.',
    distractors: [
      { text: 'Only Mutual Exclusion; it violates Progress and Bounded Waiting', whyWrong: 'Peterson’s solution famously satisfies all three requirements for 2 processes.' },
      { text: 'It eliminates Busy Waiting (Spinning) completely using sleep queues', whyWrong: 'Peterson’s solution DOES use busy waiting (`while (flag[j] && turn == j);`), though it satisfies all 3 CS requirements.' },
      { text: 'It works out-of-the-box for any $N > 2$ processes without modification', whyWrong: 'Classic Peterson’s algorithm is strictly for 2 processes (Lamport’s Bakery or Filter Lock generalizes to $N$ processes).' },
    ],
    explanation: 'Peterson’s software algorithm for 2 processes sets `flag[i] = true` (expressing interest) and `turn = j` (politely letting the other go first), then spins `while (flag[j] && turn == j);`. Since `turn` can hold only one value (`0` or `1`), Mutual Exclusion, Progress, and Bounded Waiting (max 1 turn wait) all hold.',
    conceptSummary: 'Peterson’s Solution (2 processes): Satisfies Mutual Exclusion + Progress + Bounded Waiting; uses Busy Waiting (software-only).',
    example: 'Why does reversing `turn = j; flag[i] = true;` break Peterson’s? Both could read `flag[other]==false` and enter CS simultaneously!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'petersons-solution',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'Why does the simple **Strict Alternation** lock (`while (turn != i); /* CS */ turn = 1 - i;`) FAIL as a general Critical Section solution?',
    correctText: 'It violates the **Progress** requirement: if Process 0 wants to enter CS twice while Process 1 stays in its non-critical remainder section, Process 0 is permanently blocked waiting for Process 1!',
    correctNote: 'Strict alternation forces rigid P0 -> P1 -> P0 -> P1 lockstep execution even when one process does not want the CS.',
    distractors: [
      { text: 'It violates Mutual Exclusion, allowing both P0 and P1 inside CS simultaneously', whyWrong: 'Strict alternation DOES preserve Mutual Exclusion (since `turn` is either 0 or 1, never both).' },
      { text: 'It violates Bounded Waiting when both processes constantly request the CS', whyWrong: 'When both want CS, each waits at most 1 turn—the fatal flaw is violating **Progress** when one process is idle in its remainder section.' },
      { text: 'It requires specialized GPU hardware instructions', whyWrong: 'It uses only a single shared integer `turn`.' },
    ],
    explanation: 'Under Strict Alternation, P0 cannot enter the Critical Section when `turn == 1` even if P1 is completely idle outside the CS and has no intention of entering. Thus a process in its remainder section blocks a process wanting to enter—directly violating **Progress**.',
    conceptSummary: 'Strict Alternation (`turn`): Mutual Exclusion = YES | Bounded Waiting = YES | Progress = NO (fatal flaw!).',
    example: 'If P0 runs 100 times/sec and P1 runs once/hour, P0 gets throttled down to once/hour!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'strict-alternation-violates-progress',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'Why is **Disabling Interrupts** an unsuitable synchronization mechanism for general user-space programs and **Multiprocessor (Multicore)** systems?',
    correctText: 'User code cannot be trusted with privileged interrupt masking, and disabling interrupts on Core 0 does NOT stop another thread on Core 1 from simultaneously entering the Critical Section',
    correctNote: 'Disabling interrupts works only inside a uniprocessor OS kernel for very brief intervals.',
    distractors: [
      { text: 'Because disabling interrupts automatically deletes the Ready Queue', whyWrong: 'It does not delete the Ready Queue; it merely pauses preemption on one core.' },
      { text: 'Because disabling interrupts fails to ensure mutual exclusion even on a single-core CPU', whyWrong: 'On a single-core CPU, disabling interrupts prevents context switches and does provide mutual exclusion (inside kernel code).' },
      { text: 'Because CPUs have no hardware instruction to disable interrupts', whyWrong: 'CPUs do have privileged interrupt-mask instructions (like x86 `CLI`/`STI`).' },
    ],
    explanation: 'On a uniprocessor, disabling interrupts prevents preemption so the running code runs atomically. However, on a multicore system, disabling interrupts on one core still permits a second core to access shared memory concurrently (and messaging all cores to disable interrupts is prohibitively slow).',
    conceptSummary: 'Disabling interrupts: Uniprocessor kernel only; FAILS on multicore systems & unsafe to expose to user mode.',
    example: 'Multicore kernels instead use hardware atomic instructions (`TestAndSet`, `CompareAndSwap`) to build spinlocks and mutexes.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'disabling-interrupts-multicore',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'What is the defining property of hardware synchronization instructions like `TestAndSet()` and `CompareAndSwap()` (`CAS`)?',
    correctText: 'The read-modify-write cycle executes **atomically** (indivisibly) as a single uninterruptible hardware step—even across multiple CPU cores',
    correctNote: 'Atomicity guarantees that if two cores invoke `TestAndSet(&lock)` simultaneously, hardware serializes them so strictly ONE observes `false` and acquires the lock.',
    distractors: [
      { text: 'They automatically put waiting threads to sleep on the hard disk', whyWrong: 'Raw `TestAndSet`/`CAS` loops use busy waiting (spinlocks); OS kernels layer sleep queues on top of them.' },
      { text: 'A simple `while (TestAndSet(&lock));` loop automatically guarantees Bounded Waiting', whyWrong: 'Plain `while (TestAndSet(&lock));` guarantees Mutual Exclusion and Progress, NOT Bounded Waiting (extra waiting-array logic is needed for bounded waiting!).' },
      { text: 'They work only in single-core systems', whyWrong: 'Hardware atomic bus/cache-coherence locks are specifically engineered for multicore/multiprocessor systems.' },
    ],
    explanation: '`TestAndSet` atomically reads a boolean target and sets it to `true`, returning the old value. `CompareAndSwap(val, expected, newVal)` atomically replaces `val` with `newVal` iff `val == expected`. Both are hardware-enforced indivisible operations forming the foundation of mutexes, spinlocks, and lock-free data structures.',
    conceptSummary: '`TestAndSet` & `CAS` = Atomic hardware read-modify-write instructions (multicore-safe foundation for locks & lock-free algorithms).',
    example: 'Simple `while (TestAndSet(&lock));` ensures Mutual Exclusion + Progress, but needs a `waiting[]` scan for Bounded Waiting.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'hardware-testandset-cas',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'In Dijkstra’s **Semaphore** abstraction, what do the two atomic operations `wait(S)` (also called `P(S)` or `down(S)`) and `signal(S)` (also called `V(S)` or `up(S)`) perform?',
    correctText: '`wait(S)` / `P(S)` decrements `S` (blocking if `S <= 0` / becomes negative); `signal(S)` / `V(S)` increments `S` (waking a blocked process if any are waiting)',
    correctNote: 'Dutch origin: `P` = *proberen* (to test/decrement), `V` = *verhogen* (to increment).',
    distractors: [
      { text: '`P(S)` increments `S` and `V(S)` decrements `S`', whyWrong: 'This reverses `P` (decrement/wait) and `V` (increment/signal).' },
      { text: 'Processes can freely execute `S = S * 2;` at any time outside `P()` and `V()`', whyWrong: 'After initialization, a semaphore integer `S` can ONLY be modified via atomic `wait(S)` and `signal(S)`.' },
      { text: 'Binary semaphores can hold any integer from `-1000` to `+1000`', whyWrong: 'A Binary Semaphore’s value ranges strictly over `{0, 1}` (like a mutex); a Counting Semaphore ranges over unrestricted integers.' },
    ],
    explanation: 'Introduced by Edsger Dijkstra, a Semaphore `S` is a kernel-protected integer manipulated strictly through two atomic operations: `wait(S)` (`P`/`down`) acquires a permit (blocking when unavailable) and `signal(S)` (`V`/`up`) releases a permit (waking a waiting process).',
    conceptSummary: 'Semaphore ops: `P(S)`/`wait(S)`/`down(S)` = decrement (acquire); `V(S)`/`signal(S)`/`up(S)` = increment (release).',
    example: 'Binary Semaphore (0/1) enforces Mutual Exclusion; Counting Semaphore (init $N$) controls access to a pool of $N$ identical resources.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'semaphore-p-and-v',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'A Counting Semaphore `S` is initialized to **7**. Subsequently, **20 `P` (wait)** operations and **15 `V` (signal)** operations are completed on `S`. What is the final value of `S`?',
    correctText: `${semFinal}`,
    correctNote: `Each \`P\` subtracts 1 and each \`V\` adds 1: $S_{\\text{final}} = 7 - 20 + 15 = ${semFinal}$.`,
    distractors: [
      { text: '12', whyWrong: '12 comes from adding 20 and subtracting 15 ($7 + 20 - 15 = 12$), reversing `P` and `V`!' },
      { text: '0', whyWrong: 'Only 13 `V` operations would bring `S` to 0; 15 `V` operations bring it to $+2$.' },
      { text: '-2', whyWrong: '$7 - 20 + 15 = +2$, not $-2$.' },
    ],
    explanation: 'Using the counting semaphore invariant (assuming operations complete in a valid interleaving): `Final S = Initial S − (# of P ops) + (# of V ops)`. Here $S = 7 - 20 + 15 = 2$.',
    conceptSummary: 'Counting Semaphore Arithmetic: $S_{\\text{final}} = S_{\\text{init}} - n_P + n_V$. (If negative $-k$, then $k$ processes are blocked in `S`’s queue!)',
    example: 'If instead $S_{\\text{init}} = 5$ with 12 `P` and 3 `V`, then $S = 5 - 12 + 3 = -4$, meaning 4 processes are blocked waiting on `S`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'semaphore-arithmetic-numerical',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'In a Blocking (non-busy-waiting) Counting Semaphore implementation where `wait(S)` executes `S.value--; if (S.value < 0) block();`, what does a semaphore value of **`-5`** signify?',
    correctText: 'There are **5 processes currently blocked (waiting)** in the semaphore’s waiting queue',
    correctNote: 'The magnitude of a negative semaphore value directly equals the exact count of suspended processes queued on that semaphore.',
    distractors: [
      { text: '5 free resource instances are currently available to be acquired immediately', whyWrong: 'A positive value `+5` indicates 5 free resources; `-5` indicates 5 blocked waiters.' },
      { text: 'A semaphore value can never become negative under any implementation', whyWrong: 'In Silberschatz’s standard blocking semaphore definition (`value--` first, then `if (value < 0) block()`), negative values track waiting queue length.' },
      { text: 'The semaphore has corrupted memory and crashed the kernel', whyWrong: 'Negative values are completely normal and intentional in blocking semaphore implementations.' },
    ],
    explanation: 'In the standard non-busy-waiting semaphore definition: `wait(S)` decrements `S.value` first and blocks the caller if `S.value < 0`; `signal(S)` increments `S.value` first and wakes one blocked process if `S.value <= 0`. Hence `S.value = -k` ($k > 0$) means exactly $k$ processes are waiting.',
    conceptSummary: 'Blocking Semaphore value: $+k$ = $k$ available permits; $0$ = none available, none waiting; $-k$ = $k$ blocked processes.',
    example: 'If `S` starts at `1` (mutex) and 6 threads call `wait(S)`, 1 enters CS (`S=0`) and 5 block (`S=-5`).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'negative-semaphore-meaning',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'In the **Bounded-Buffer Producer-Consumer Problem** (buffer size $N$), three semaphores are initialized to `mutex = 1`, `empty = N`, and `full = 0`. What happens if the Producer **reverses** its entry order from `wait(empty); wait(mutex);` to `wait(mutex); wait(empty);`?',
    correctText: '**Deadlock** occurs whenever the buffer is full: the Producer locks `mutex` and blocks on `wait(empty)`, while the Consumer cannot enter to remove an item because it blocks on `wait(mutex)`!',
    correctNote: 'Always acquire the resource-counting semaphore (`empty`/`full`) BEFORE acquiring the mutual-exclusion lock (`mutex`).',
    distractors: [
      { text: 'The program runs twice as fast with zero correctness issues', whyWrong: 'Holding `mutex` while blocking on `empty` causes an immediate circular deadlock when the buffer fills.' },
      { text: 'Only the Consumer can ever enter, causing starvation without deadlock', whyWrong: 'Neither Producer nor Consumer can proceed once the buffer is full—it is a textbook **Deadlock**.' },
      { text: 'The buffer automatically resizes from $N$ to $2N$', whyWrong: 'Semaphores do not resize buffers.' },
    ],
    explanation: 'If the Producer runs `wait(mutex)` first when the buffer is full (`empty == 0`), it acquires `mutex = 0` and then blocks forever on `wait(empty)`. When the Consumer tries to consume an item to call `signal(empty)`, it first executes `wait(mutex)` and blocks forever because the Producer holds `mutex` -> **Deadlock**!',
    conceptSummary: 'Producer-Consumer Rule: `wait(empty)` THEN `wait(mutex)` (Producer); `wait(full)` THEN `wait(mutex)` (Consumer). Reversing causes Deadlock!',
    example: 'Note: Reversing the two `signal()` calls at the exit (`signal(full); signal(mutex);`) does NOT cause deadlock, though releasing `mutex` first improves concurrency.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'producer-consumer-deadlock-order',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'In the **First Readers-Writers Problem** (where multiple simultaneous readers are allowed, but a writer needs exclusive access), which group can suffer **Starvation**?',
    correctText: '**Writers** can starve if a continuous overlapping stream of new Readers keeps arriving before `read_count` ever drops to `0`',
    correctNote: 'The First Readers-Writers solution gives priority to Readers; the Second Readers-Writers solution gives priority to Writers (risking Reader starvation).',
    distractors: [
      { text: 'Readers starve because only one reader is allowed to read at a time', whyWrong: 'Multiple readers CAN read concurrently in Readers-Writers; only writers need exclusive access.' },
      { text: 'Neither readers nor writers can ever starve in the First Readers-Writers solution', whyWrong: 'Because new readers jump straight in while `read_count > 0`, waiting writers can starve indefinitely.' },
      { text: 'Both readers and writers deadlock immediately on the first read', whyWrong: 'The standard solution is deadlock-free; its issue is writer starvation.' },
    ],
    explanation: 'In the classic First Readers-Writers solution (`rw_mutex=1, mutex=1, read_count=0`), the *first* reader locks `rw_mutex` and the *last* reader releases it. As long as at least one reader stays inside, newly arriving readers bypass `rw_mutex` and keep reading, potentially starving a waiting Writer forever.',
    conceptSummary: '1st Readers-Writers = Readers priority (Writers may starve); 2nd = Writers priority (Readers may starve); Fair queue avoids both.',
    example: 'Reader 1 enters -> Reader 2 enters -> Reader 1 leaves -> Reader 3 enters -> `read_count` never hits 0 -> Writer starves.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'readers-writers-starvation',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'In the **Dining Philosophers Problem** (5 philosophers, 5 chopsticks), what happens if every philosopher executes `wait(chopstick[i]); wait(chopstick[(i+1)%5]);` simultaneously, and which solution prevents this?',
    correctText: '**Deadlock** occurs when all 5 simultaneously pick up their left chopstick and wait forever for their right chopstick; prevented by an **asymmetric pickup** (odd picks left-then-right, even picks right-then-left) or allowing at most **4 ($N-1$)** philosophers at the table at once',
    correctNote: 'Both asymmetric ordering and the $N-1$ seat limit break the **Circular Wait** condition.',
    distractors: [
      { text: 'No deadlock is possible because 5 chopsticks equal 5 philosophers', whyWrong: 'Each philosopher needs TWO chopsticks to eat, so all 5 holding 1 chopstick each causes total circular deadlock.' },
      { text: 'Making chopsticks binary semaphores initialized to `0` solves the deadlock', whyWrong: 'Initializing chopsticks to `0` blocks every philosopher immediately before anyone can even pick up a single chopstick!' },
      { text: 'Adding a 6th philosopher with still 5 chopsticks prevents deadlock', whyWrong: 'Adding more philosophers with the same chopsticks increases contention and does not break circular wait.' },
    ],
    explanation: 'If all 5 philosophers concurrently acquire their left chopstick, zero chopsticks remain and every philosopher waits forever for their neighbor’s chopstick (Circular Wait deadlock). Solutions: (1) Allow at most $N-1 = 4$ philosophers to sit concurrently, (2) Asymmetric pickup (break circular order), (3) Pick up both chopsticks atomically inside a Monitor.',
    conceptSummary: 'Dining Philosophers deadlock solutions: (1) Max $N-1$ seated, (2) Asymmetric pickup (odd L→R, even R→L), (3) Monitor atomic pickup.',
    example: 'With at most 4 philosophers competing for 5 chopsticks, by the Pigeonhole Principle at least 1 philosopher is guaranteed to obtain 2 chopsticks and eat!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'dining-philosophers-deadlock',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'How does a **Monitor** (a high-level synchronization construct by Hoare & Brinch Hansen) improve upon low-level **Semaphores**?',
    correctText: 'A Monitor encapsulates shared data and procedures so the compiler/runtime **automatically enforces Mutual Exclusion** (only 1 thread active inside the monitor at a time), reducing programmer errors like forgotten `signal()` or reversed `wait()` calls',
    correctNote: 'Threads wait for complex conditions inside a Monitor using Condition Variables (`x.wait()` and `x.signal()`).',
    distractors: [
      { text: 'A Monitor allows multiple threads to mutate shared variables inside it simultaneously without locks', whyWrong: 'By definition, at most ONE thread can be active inside a Monitor at any instant.' },
      { text: 'A Monitor’s `condition.signal()` remembers signals forever even if no thread is currently waiting (just like a semaphore `V()`)', whyWrong: 'CRITICAL distinction: Semaphore `V()` increments state even with no waiter, whereas Monitor `x.signal()` has **NO effect** (lost wakeup) if no thread is currently waiting on `x`!' },
      { text: 'Monitors are exclusively hardware circuits inside RAM chips', whyWrong: 'Monitors are high-level programming language constructs (e.g., Java `synchronized` methods/objects).' },
    ],
    explanation: 'Semaphores are error-prone (omitting `signal`, swapping `wait` order, or accidentally writing `signal` twice breaks mutual exclusion). A Monitor bundles shared state and operations with compiler-guaranteed mutual exclusion plus Condition Variables (`wait`/`signal`).',
    conceptSummary: 'Monitor = ADT + automatic Mutual Exclusion (1 active thread) + Condition Variables (`x.wait()` always blocks; `x.signal()` is a no-op if queue empty).',
    example: 'Java implements Monitor semantics on every object via `synchronized`, `wait()`, `notify()`, and `notifyAll()`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'monitors-vs-semaphores',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'When are **Spinlocks** (busy-waiting mutex locks) actually **MORE efficient** than blocking sleep-based locks?',
    correctText: 'On **Multicore / Multiprocessor** systems when locks are held for **very short durations** (shorter than the time of two OS context switches: sleep + wakeup)',
    correctNote: 'On a single-core CPU, spinning is strictly wasteful because the lock holder cannot even run while the waiter spins!',
    distractors: [
      { text: 'On a single-core CPU whenever locks are held during slow 20 ms disk I/O', whyWrong: 'Spinning on a single core or during long I/O wastes 100% CPU cycles until the quantum expires.' },
      { text: 'Whenever locks are held for several minutes waiting for user keyboard input', whyWrong: 'Long waits MUST use blocking sleep queues so the CPU can run other processes.' },
      { text: 'Spinlocks are NEVER used in real operating systems like Linux or Windows', whyWrong: 'Both Linux and Windows kernels extensively use spinlocks for ultra-short multicore kernel critical sections.' },
    ],
    explanation: 'Putting a thread to sleep and later waking it up requires two expensive context switches. On a multicore machine, if Core 0 will release a kernel lock in 50 nanoseconds, having Core 1 spin briefly avoids both context switches and achieves much higher throughput.',
    conceptSummary: 'Spinlocks = Good ONLY on Multicore + Very short critical sections (< 2 context switches). Never spin on uniprocessor or long waits.',
    example: 'Linux kernel `spin_lock()` protects brief updates to kernel linked lists across CPU cores.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'spinlocks-when-efficient',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'What is the crucial difference between a **Mutex Lock** and a **Binary Semaphore** regarding **ownership**?',
    correctText: 'A Mutex has strict **thread ownership** (only the thread that locked/acquired it should unlock/release it), whereas a Binary Semaphore has **no ownership** (Thread A can `wait()` and Thread B can `signal()` it for signaling/ordering)',
    correctNote: 'Because a Mutex tracks its owner thread, OSes can also apply Priority Inheritance to Mutexes (but not to arbitrary semaphores).',
    distractors: [
      { text: 'A Binary Semaphore can hold values up to 100 while a Mutex holds values up to 10', whyWrong: 'Both have binary locked/unlocked states; the key distinction is ownership and usage pattern.' },
      { text: 'Only Binary Semaphores work across threads; Mutexes work only in single-threaded code', whyWrong: 'Mutexes are explicitly built for multithreaded mutual exclusion.' },
      { text: 'There is zero conceptual difference between a Mutex and a Binary Semaphore in OS design', whyWrong: 'Locking with ownership (Mutex) vs cross-thread event signaling without ownership (Semaphore) is a classic OS distinction.' },
    ],
    explanation: 'A Mutex is a locking mechanism owned by the acquiring thread—only that owner unlocks it (enabling Priority Inheritance). A Semaphore is a signaling mechanism with no owner: e.g., Thread A runs `S1; signal(sync);` and Thread B runs `wait(sync); S2;` to enforce execution order `S1` before `S2`.',
    conceptSummary: 'Mutex = Locking mechanism WITH ownership (same thread locks & unlocks). Semaphore = Signaling mechanism WITHOUT ownership.',
    example: 'Enforcing "Statement A in P1 must run before Statement B in P2" uses a Semaphore initialized to `0`, NOT a Mutex.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'mutex-vs-binary-semaphore',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'To guarantee that statement `S1` in Process P1 ALWAYS executes BEFORE statement `S2` in Process P2 using a semaphore `synch`, what initial value and operations are required?',
    correctText: 'Initialize `synch = 0`; P1 runs `S1; signal(synch);` and P2 runs `wait(synch); S2;`',
    correctNote: 'If P2 arrives first, `wait(synch)` blocks on `0` until P1 finishes `S1` and calls `signal(synch)`; if P1 finishes first, `signal(synch)` raises `synch` to `1` so P2 proceeds immediately.',
    distractors: [
      { text: 'Initialize `synch = 1`; P1 runs `S1; signal(synch);` and P2 runs `wait(synch); S2;`', whyWrong: 'With `synch = 1`, P2 could run `wait(synch)` immediately and execute `S2` BEFORE P1 even starts `S1`!' },
      { text: 'Initialize `synch = 0`; P1 runs `wait(synch); S1;` and P2 runs `S2; signal(synch);`', whyWrong: 'That forces `S2` to execute BEFORE `S1`, the exact opposite order.' },
      { text: 'Initialize `synch = 0`; both P1 and P2 call `wait(synch)` before their statements', whyWrong: 'Both processes would block forever in Deadlock!' },
    ],
    explanation: 'Process ordering (precedence constraint `S1 -> S2`) is a classic use of a semaphore initialized to `0`. P2 must pass the barrier `wait(synch)`, which can only open after P1 executes `S1` and calls `signal(synch)`.',
    conceptSummary: 'Enforcing `S1` before `S2`: `synch = 0`; P1: `S1; V(synch);`; P2: `P(synch); S2;`.',
    example: 'Used when Thread 1 must initialize a configuration table before Thread 2 reads it.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'semaphore-precedence-ordering',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'In Monitor Condition Variables, what is the difference between **Hoare semantics** (`Signal-and-Wait`) and **Mesa semantics** (`Signal-and-Continue`, used in Java & POSIX pthreads)?',
    correctText: 'In Hoare semantics, `signal()` immediately transfers the monitor lock to the woken thread (so an `if` check suffices); in Mesa semantics, the signaler keeps running and the woken thread re-competes later, so waiters MUST use a **`while (condition)`** loop instead of `if`!',
    correctNote: 'Under Mesa semantics (Java `wait()`/`notify()` and POSIX `pthread_cond_wait`), another thread might steal the condition before the woken thread resumes (plus spurious wakeups), making `while` mandatory.',
    distractors: [
      { text: 'In Mesa semantics, you must NEVER use a `while` loop around `wait()`', whyWrong: 'Mesa semantics specifically REQUIRES `while (!cond) wait();` to re-verify the predicate upon waking!' },
      { text: 'Java’s `synchronized` + `wait()`/`notify()` implements Hoare semantics', whyWrong: 'Java and POSIX pthreads both implement **Mesa** (`Signal-and-Continue`) semantics.' },
      { text: 'Hoare semantics forbids condition variables completely', whyWrong: 'C.A.R. Hoare invented Monitor condition variables.' },
    ],
    explanation: 'When Thread A calls `x.signal()` waking Thread B inside a Monitor: Hoare’s `Signal-and-Wait` pauses A and hands control directly to B (so the condition is guaranteed true). Mesa’s `Signal-and-Continue` lets A finish its monitor call while B moves to the entry queue; by the time B runs, Thread C may have changed the state—hence `while (!ready) x.wait();` is essential.',
    conceptSummary: 'Hoare = Signal-and-Wait (`if` ok); Mesa (Java/POSIX) = Signal-and-Continue (ALWAYS use `while (!cond) wait();`).',
    example: 'Java Producer-Consumer always writes `while (queue.isEmpty()) queue.wait();`, never `if (queue.isEmpty())`.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'monitor-hoare-vs-mesa',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'Consider a semaphore `S` initialized to `1`, shared by 3 processes where P1 accidentally calls `V(S); CS; V(S);` (replacing entry `P` with `V`), while P2 and P3 run normal `P(S); CS; V(S);`. What is the **maximum number of processes** that can be inside the Critical Section simultaneously?',
    correctText: 'All 3 processes simultaneously!',
    correctNote: 'P1 enters CS directly and calls `V(S)` making `S = 2`; now both P2 (`S: 2->1`) and P3 (`S: 1->0`) pass `P(S)` and enter CS while P1 is still inside -> all 3 simultaneously!',
    distractors: [
      { text: 'At most 1 process (Mutual Exclusion still holds)', whyWrong: 'P1 calling `V(S)` instead of `P(S)` raises `S` from 1 to 2, breaking mutual exclusion completely.' },
      { text: 'At most 2 processes', whyWrong: 'Since P1 enters without decrementing AND increments `S` to 2, BOTH P2 and P3 can also enter simultaneously alongside P1 (total 3!).' },
      { text: '0 processes (immediate Deadlock)', whyWrong: 'Replacing `P` with `V` causes loss of Mutual Exclusion (too many inside), NOT deadlock (replacing `V` with `P` causes deadlock!).' },
    ],
    explanation: 'Trace: Initially `S = 1`. P1 calls `V(S)` -> `S` becomes `2` and P1 enters CS (1 inside). P2 calls `P(S)` -> `S` becomes `1` and P2 enters CS (2 inside). P3 calls `P(S)` -> `S` becomes `0` and P3 enters CS (3 inside!). This illustrates why a single typo in semaphore code destroys mutual exclusion.',
    conceptSummary: 'Replacing entry `P(S)` with `V(S)` breaks Mutual Exclusion; replacing exit `V(S)` with `P(S)` causes Deadlock.',
    example: 'Classic GATE/TRE synchronization trap: trace `S` step-by-step to find max concurrent CS occupancy = 3.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'High',
    conceptTag: 'semaphore-bug-max-cs-processes',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'What is **Lamport’s Bakery Algorithm** in Process Synchronization?',
    correctText: 'A pure software solution to the Critical Section problem for **$N$ processes** (not just 2) where each process draws a numbered ticket and the lowest `(ticket, PID)` enters next, satisfying Mutual Exclusion, Progress, and Bounded Waiting',
    correctNote: 'Just like taking a queue number at a bakery counter, ties in ticket numbers are broken strictly by lowest Process ID.',
    distractors: [
      { text: 'A disk scheduling algorithm that sweeps like an elevator', whyWrong: 'The elevator disk algorithm is SCAN, not Bakery.' },
      { text: 'A deadlock avoidance algorithm using Need and Available matrices', whyWrong: 'Deadlock avoidance is **Banker’s** Algorithm (by Dijkstra), NOT Lamport’s **Bakery** Algorithm!' },
      { text: 'A page replacement algorithm that evicts the oldest loaded page', whyWrong: 'That is FIFO page replacement.' },
    ],
    explanation: 'Watch out for the similar-sounding exam pair: Dijkstra’s **Banker’s Algorithm** is for Deadlock Avoidance, whereas Leslie Lamport’s **Bakery Algorithm** is an $N$-process software Critical Section algorithm assigning monotonically increasing queue numbers.',
    conceptSummary: 'Lamport’s Bakery Algorithm = $N$-process CS solution (Mutual Exclusion + Progress + Bounded Waiting). Don’t confuse with Banker’s Algorithm!',
    example: 'If P2 and P5 both draw ticket #4 concurrently, `(4, 2) < (4, 5)` lets P2 enter first cleanly.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'lamport-bakery-algorithm',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'What is a **Livelock** in concurrent systems, and how does it differ from a **Deadlock**?',
    correctText: 'In a Deadlock, processes are frozen/blocked permanently waiting for each other; in a Livelock, processes remain actively running and continually change states in response to each other without making any actual forward progress',
    correctNote: 'Classic analogy: two polite people in a narrow hallway repeatedly stepping left and right in sync, both moving constantly yet neither getting past!',
    distractors: [
      { text: 'In a Livelock, processes are swapped out to disk, whereas in a Deadlock they stay in RAM', whyWrong: 'Swapping to disk is unrelated to Livelock vs Deadlock.' },
      { text: 'Livelock consumes 0% CPU whereas Deadlock consumes 100% CPU', whyWrong: 'This is reversed: blocked deadlocked threads consume ~0% CPU, whereas livelocked threads actively spin/retry consuming high CPU!' },
      { text: 'Livelock and Deadlock are identical terms for the same condition', whyWrong: 'Deadlock = passive permanent blocking; Livelock = active futile state-changing without progress.' },
    ],
    explanation: 'Livelock often arises from naive deadlock-recovery/backoff code where two threads detect lock contention, both release their held lock, retry immediately in lockstep, collide again, and repeat forever—burning CPU with zero progress. Adding randomized exponential backoff breaks livelock.',
    conceptSummary: 'Deadlock = Blocked forever (0% CPU); Livelock = Active forever, changing state without progress (high CPU, fixed by random backoff).',
    example: 'Ethernet CSMA/CD uses Binary Exponential Backoff specifically to avoid repeated collision livelocks.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: TANEN,
    priority: 'Medium',
    conceptTag: 'livelock-vs-deadlock',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'In the **Bounded-Buffer Producer-Consumer Problem** using a circular array of size $N$ and semaphores (`mutex`, `empty`, `full`), what is the invariant relationship between `empty` and `full` whenever no thread is inside the critical section?',
    correctText: '`empty + full == N`',
    correctNote: 'Initially `empty = N, full = 0` (`N + 0 = N`). Each completed produce does `empty--` and `full++`; each completed consume does `full--` and `empty++`.',
    distractors: [
      { text: '`empty + full == 1`', whyWrong: '`mutex` is initialized to 1, whereas `empty + full` equals total buffer capacity $N$.' },
      { text: '`empty * full == N`', whyWrong: 'At startup `full = 0`, so `empty * full = 0`, not $N$.' },
      { text: '`empty - full == N`', whyWrong: 'When the buffer is half full (`N/2` each), `empty - full = 0`, not $N$.' },
    ],
    explanation: 'Every buffer slot is either empty or full. Since producing transforms one empty slot into one full slot (`empty-1`, `full+1`) and consuming transforms one full slot into one empty slot (`full-1`, `empty+1`), outside active critical sections `empty + full` always equals buffer capacity $N$.',
    conceptSummary: 'Bounded Buffer invariant: `mutex = 1`, `empty = N`, `full = 0`, and `empty + full = N`.',
    example: 'For a 10-slot buffer with 3 items present: `full = 3`, `empty = 7`, `3 + 7 = 10`.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'bounded-buffer-invariant',
  },
  {
    subChapter: 'Process Synchronization & Concurrent Processes',
    questionText: 'If a single-core system executes 5 concurrent processes sharing a global variable `X = 0`, and each process runs `for (int i = 0; i < 10; i++) X = X + 1;` WITHOUT synchronization (where `X = X + 1` is non-atomic Load-Add-Store), what are the **minimum** and **maximum** possible final values of `X`?',
    correctText: 'Minimum = 2, Maximum = 50',
    correctNote: 'Maximum is 50 (no lost updates); Minimum is 2 via classic interleaving where one thread holds a stale value of 1, resets X=1, then another holds 2 until all other increments finish and overwrites X=2 at the end.',
    distractors: [
      { text: 'Minimum = 10, Maximum = 50', whyWrong: '10 assumes an entire process’s 10 iterations can never be overwritten—actually, by holding a stale `1` in one process’s register until the very end, final `X` can drop all the way to **2**!' },
      { text: 'Minimum = 5, Maximum = 50', whyWrong: 'Even 5 is too high—with >=2 processes and >=2 iterations each, the theoretical minimum final value is always **2**!' },
      { text: 'Minimum = 50, Maximum = 50', whyWrong: 'Without locks, lost updates allow final `X` to be drastically lower than 50.' },
    ],
    explanation: `Classic GATE/CS concurrency result!
- **Maximum (50)**: Zero lost updates (each process runs sequentially: $5 \\times 10 = 50$).
- **Minimum (2)**:
  1. P1 loads \`X=0\`, adds 1 (local=1), preempted BEFORE storing.
  2. P2 runs 9 full iterations (\`X\` becomes 9).
  3. P1 resumes and stores \`1\` (overwriting 9 -> \`X=1\`).
  4. P2 starts its 10th iteration: loads \`X=1\`, adds 1 (local=2), preempted BEFORE storing.
  5. P1 finishes its remaining 9 iterations, and P3, P4, P5 finish ALL 10 of their iterations!
  6. Finally P2 resumes and stores its stale \`2\` into \`X\` -> **Final \`X = 2\`**!`,
    conceptSummary: 'Unsynchronized $k \\ge 2$ processes each doing $m \\ge 2$ non-atomic `X++`: Max $= k \\cdot m$, Min $= 2$!',
    example: 'For 2 processes doing 50 increments each without locks: Min = 2, Max = 100.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SILB,
    priority: 'Medium',
    conceptTag: 'unsynchronized-increment-min-max',
  },
];
