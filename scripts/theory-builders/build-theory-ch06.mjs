// Builder for Chapter 06: Operating System (Pages 259–324, 378 Original PDF MCQs)
// Grounded strictly in public/data/chapters/ch-06.json + standard CS textbooks.

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH06_REFERENCES = [
  'Abraham Silberschatz, Peter Baer Galvin, Greg Gagne — Operating System Concepts (10th Edition, Wiley)',
  'Andrew S. Tanenbaum & Herbert Bos — Modern Operating Systems (4th Edition, Pearson)',
  'William Stallings — Operating Systems: Internals and Design Principles (9th Edition, Pearson)',
  'Sumitabha Das — UNIX: Concepts and Applications (4th Edition, McGraw-Hill)',
  'Maurice J. Bach — The Design of the UNIX Operating System (Prentice Hall)',
  'Mark Russinovich, David Solomon — Windows Internals (Microsoft Press)',
];

const topics = [
  // =========================================================================
  // 06-01: Definition, Design Goals, Evolution (25 PDF Qs: ch06-q0001 .. ch06-q0025)
  // =========================================================================
  {
    subChapterId: '06-01',
    topicId: 'th-06-01-01',
    title: 'OS Definition, Design Goals, System Software & Evolution (Batch to RTOS & Distributed OS)',
    summaryIntro:
      'An Operating System (OS) is the core system software that acts as an intermediary between computer hardware and end users/applications, managing CPU, memory, I/O devices, and files safely and efficiently. Tracing OS evolution from Batch systems to Multiprogramming, Time-Sharing, Real-Time, Network, and Distributed systems clarifies every architectural tradeoff tested in exams.',
    definitions: [
      {
        term: 'Operating System (OS)',
        englishDefinition:
          'An integrated set of system programs that controls and allocates computer hardware resources (CPU, RAM, disk, I/O) and provides users and applications a convenient, secure execution platform and interface.',
        hinglishExplanation:
          'Operating System ek super-manager (system software) hai jo computer ke hardware (CPU, RAM, disk) aur user ke beech bridge ka kaam karta hai. Bina OS ke computer hardware sirf dabba hai; Windows, Linux, Android sab OS ke examples hain (note: OS hardware nahi hota!).',
      },
      {
        term: 'Throughput & Load Control',
        englishDefinition:
          'Throughput is the number of processes/jobs completed (results produced) per unit time. Load control regulates the degree of multiprogramming so CPU and memory remain evenly utilized without thrashing.',
        hinglishExplanation:
          'Throughput ka matlab hai ek unit time mein system kitne kaam (processes) poore karta hai — jitna zyada throughput, utna efficient system. Load control CPU time ko sabhi running processes mein balanced tareeke se baantne mein madad karta hai.',
      },
      {
        term: 'Real-Time Operating System (RTOS)',
        englishDefinition:
          'An operating system with strict, deterministic time constraints (deadlines) on event processing and minimal interrupt latency, predominantly deployed in embedded systems. Hard RTOS forbids missing any deadline (airbag, pacemaker); Soft RTOS tolerates occasional deadline misses with degraded quality (video streaming).',
        hinglishExplanation:
          'RTOS mein sirf sahi answer kaafi nahi — answer exact deadline ke andar aana zaroori hai! Hard RTOS (jaise aircraft autopilot ya car airbag) mein 1 millisecond ki deri bhi jaanleva ho sakti hai; Soft RTOS (live audio/video) mein thoda delay chal jata hai. RTOS hamesha embedded systems mein use hota hai.',
      },
      {
        term: 'Network OS vs Distributed OS',
        englishDefinition:
          'A Network OS (NOS) runs on independent machines to share files and printers over a network where users remain aware of individual servers. A Distributed OS consists of tightly coupled OS software running across loosely coupled hardware nodes, presenting a single unified system image with scalability and transparency.',
        hinglishExplanation:
          'Network OS mein har machine ka apna alag OS hota hai aur sirf files/printers share hote hain. Distributed OS mein kai alag computers (loosely coupled hardware) par ek hi tightly coupled OS chalta hai jisse user ko lagta hai ki woh ek single powerful supercomputer chala raha hai.',
      },
      {
        term: 'Robustness & Cascading Termination',
        englishDefinition:
          'Robustness is the extent to which an OS/software tolerates unexpected inputs or hardware faults without crashing. Cascading termination is an OS policy where terminating a parent process automatically forces termination of all its child (and descendant) processes.',
        hinglishExplanation:
          'Unexpected errors aane par bhi system bina crash hue chalta rahe — isey Robustness kehte hain. Aur agar parent process ke khatam hote hi OS uske saare child processes ko bhi forcefully band kar de, to usey Cascading Termination kehte hain.',
      },
    ],
    detailedContent: `### Primary Design Goals of an Operating System
1. **Convenience (User View)**: Provides a clean Graphical User Interface (GUI — the primary reason Windows became wildly popular, ch06-q0001) or Command Line Interface (CLI) hiding raw hardware complexity.
2. **Efficiency (System View)**: Maximizes hardware utilization (CPU, RAM, I/O) and **Throughput** while minimizing response time and turnaround time.
3. **Protection, Security & Multi-User Isolation**: A **multi-user OS** allows multiple users to work safely on the same machine without corrupting each other's files or memory (ch06-q0003).

### Evolution of Operating Systems (High-Yield Exam Matching, ch06-q0016!)
1. **Serial Processing (1940s–50s)**: No OS; bare hardware programmed via plugboards/switches with massive CPU idle time.
2. **Simple Batch Processing OS**: Similar jobs grouped into batches on punch cards/tapes by an operator; CPU stays idle during slow I/O. Primary goal: **Maximize Job Processing / Automate Job Sequencing** with minimal manual intervention.
3. **Multiprogramming OS**: Multiple processes reside in main memory simultaneously (ch06-q0188). Whenever the running process blocks for I/O, the OS immediately switches CPU to another ready process. Primary goal: **Maximize CPU Utilization**!
4. **Time-Sharing (Multitasking) OS**: Logical extension of multiprogramming using preemptive rapid CPU time slices (quanta) across interactive terminals. Marks the **beginning of interactive computer communications** (ch06-q0024). Primary goal: **Good (Low) Response Time**!
5. **Real-Time OS (RTOS)**: Guarantees bounded interrupt latency and strict deadlines (Hard vs Soft). Examples: **VxWorks, QNX, RTLinux, FreeRTOS**. *Exam Trap (ch06-q0010)*: **Palm OS** is a handheld PDA OS, **NOT** a Real-Time Operating System!
6. **Distributed & Cloud OS**: Tightly coupled OS software over loosely coupled hardware (ch06-q0120) providing high **Scalability** (adapting to increased service load, ch06-q0107).

### System Software vs Non-OS Distractors (Frequent Exam Questions!)
- **System Software** includes Operating Systems, Assemblers (converts Assembly -> Machine code, ch06-q0018), Compilers, Linkers, Loaders, and Device Drivers.
- **Classic Operating Systems**: MS-DOS, XENIX, OS/2, UNIX, Linux, Windows, macOS, Android, iOS (ch06-q0014).
- **NOT Operating Systems** (favorite exam distractors!): **Oracle** (RDBMS, ch06-q0022), **LDAP** (Lightweight Directory Access Protocol, ch06-q0015), Apache (Web Server), GCC (Compiler).`,
    keyPoints: [
      'OS is System Software (NEVER hardware!) acting as resource manager and user/hardware interface.',
      'Exact Goal Matching (ch06-q0016): Batch -> Auto job processing; Multiprogramming -> High CPU utilization; Time-Sharing -> Good Response Time; Real-Time -> Meeting strict deadlines.',
      'Time-Sharing marks the historical beginning of interactive computer communications (ch06-q0024).',
      'RTOS runs predominantly on Embedded Systems with minimal interrupt latency; Palm OS is NOT an RTOS (ch06-q0006, ch06-q0010).',
      'Distributed OS = Tightly coupled OS software on loosely coupled hardware (ch06-q0120); Network OS shares files across a network (ch06-q0020).',
      'Oracle (DBMS) and LDAP (directory protocol) are NOT operating systems; MS-DOS, XENIX, and OS/2 ARE operating systems.',
      'Cascading termination automatically kills all children when the parent terminates (ch06-q0013).',
    ],
    tables: [
      {
        title: 'Evolution & Comparison of Major Operating System Types',
        headers: ['OS Type', 'Primary Design Goal', 'Scheduling Nature', 'Typical Examples'],
        rows: [
          ['Batch OS', 'High job throughput without user interaction', 'Non-preemptive (FCFS)', 'IBM OS/360, FMS'],
          ['Multiprogramming OS', 'Maximize CPU utilization during I/O waits', 'Non-preemptive / Event-driven', 'Early UNIX, OS/360 MVT'],
          ['Time-Sharing OS', 'Good interactive response time', 'Preemptive (Round Robin)', 'Linux, Windows, macOS'],
          ['Hard / Soft RTOS', 'Deterministic meeting of strict deadlines', 'Priority Preemptive (EDF / RMS)', 'VxWorks, QNX, FreeRTOS'],
          ['Distributed OS', 'Single-system illusion, scalability, fault tolerance', 'Cluster-wide load balancing', 'Amoeba, Plan 9, LOCUS'],
        ],
      },
    ],
    commonMisconceptions: [
      'Trap: "Multiprogramming and Time-Sharing have the exact same goal." NO! Multiprogramming maximizes **CPU utilization** (switches only on I/O or exit); Time-Sharing minimizes **response time** (forces rapid switching via timer interrupts even if a process never does I/O!).',
      'Trap: "Palm OS is a Real-Time OS." FALSE (ch06-q0010) — VxWorks, QNX, and FreeRTOS are RTOSes; Palm OS was a consumer PDA OS.',
    ],
    examTips: [
      'ch06-q0016 is a guaranteed repeat pattern: memorize Time-Sharing = "Good response time", Real-Time = "Meeting time deadlines", Multiprogramming = "CPU utilization".',
      'Watch for "Which is NOT an OS?" — eliminate database products (Oracle, MySQL) and network protocols (LDAP, HTTP).',
    ],
    realWorldApplications: [
      'Modern smartphones run hybrid time-sharing OSes (Android/Linux, iOS/XNU), while their cellular baseband modems and automotive ABS brakes simultaneously run Hard RTOS microkernels.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to OS internal kernel architectures, system calls, and dual-mode protection in 06-02.',
    ],
    pdfQuestionIds: [
      'ch06-q0001', 'ch06-q0002', 'ch06-q0003', 'ch06-q0004', 'ch06-q0005', 'ch06-q0006',
      'ch06-q0007', 'ch06-q0008', 'ch06-q0009', 'ch06-q0010', 'ch06-q0011', 'ch06-q0012',
      'ch06-q0013', 'ch06-q0014', 'ch06-q0015', 'ch06-q0016', 'ch06-q0017', 'ch06-q0018',
      'ch06-q0019', 'ch06-q0020', 'ch06-q0021', 'ch06-q0022', 'ch06-q0023', 'ch06-q0024', 'ch06-q0025',
    ],
  },

  // =========================================================================
  // 06-02: Structure and Functions of OS (21 PDF Qs: ch06-q0026 .. ch06-q0046)
  // =========================================================================
  {
    subChapterId: '06-02',
    topicId: 'th-06-02-01',
    title: 'OS Structures (Monolithic, Layered, Microkernel, Hybrid), Dual-Mode, System Calls, Booting & Schedulers',
    summaryIntro:
      'To protect hardware from buggy user programs while serving thousands of I/O and memory requests per second, operating systems rely on a memory-resident Kernel, hardware Dual-Mode protection, software-interrupt System Calls, a deterministic Boot sequence, and a three-tier Scheduler hierarchy.',
    definitions: [
      {
        term: 'Kernel',
        englishDefinition:
          'The innermost, always memory-resident core component of an Operating System that runs in privileged Kernel Mode and manages CPU scheduling, memory allocation, interrupts, and hardware drivers.',
        hinglishExplanation:
          'Kernel OS ka dil (heart) hota hai jo boot hone ke baad hamesha RAM mein rehta hai (memory-resident) aur saare privileged hardware operations control karta hai.',
      },
      {
        term: 'Dual-Mode Operation & Privileged Instructions',
        englishDefinition:
          'Hardware-enforced separation using a CPU Mode Bit (`0` = Kernel/Supervisor Mode, `1` = User Mode). Privileged instructions (e.g., I/O port access, disabling interrupts, halting CPU, changing memory base/limit registers) can ONLY execute in Kernel Mode; attempting them in User Mode traps to the OS.',
        hinglishExplanation:
          'Hardware CPU mein ek Mode Bit hota hai: User Mode (bit=1) mein aam apps chalte hain aur Kernel Mode (bit=0) mein OS. Dangerous commands (Privileged Instructions, jaise `HLT` ya interrupt disable karna) sirf Kernel Mode mein chal sakti hain — par normal Program Counter update/branch user mode mein bhi chal sakta hai!',
      },
      {
        term: 'System Call & Trap (Software Interrupt)',
        englishDefinition:
          'A System Call is the programmatic interface through which a user-mode process requests a privileged service from the OS kernel (e.g., `read()`, `fork()`, `open()`). System calls are invoked via a **software interrupt** (also called a **trap** or `syscall`/`int 0x80` instruction), switching the CPU from User Mode to Kernel Mode.',
        hinglishExplanation:
          'User program khud direct disk ya printer nahi chhoo sakta; woh OS se madad maangne ke liye System Call lagata hai. System call ek Software Interrupt (Trap) generate karta hai jo CPU ko safely Kernel Mode mein bhej deta hai.',
      },
      {
        term: 'Bootstrap Loader & Booting Sequence',
        englishDefinition:
          'The step-by-step startup chain after power-on: (1) CPU executes firmware (BIOS/UEFI in ROM) running POST -> (2) Firmware loads the **Bootstrap Loader** (Boot Loader like GRUB/Windows Boot Manager) from disk MBR/ESP -> (3) Boot Loader selects and loads the OS Kernel into RAM and hands over execution.',
        hinglishExplanation:
          'Power button dabane par sabse pehle ROM ka BIOS/UEFI POST check karta hai, phir disk se Bootstrap Loader RAM mein aata hai (multiple OS hone par boot loader hi choose karwata hai!), aur aakhir mein OS Kernel RAM mein load hota hai.',
      },
      {
        term: 'Virtual Machine (VM)',
        englishDefinition:
          'An abstraction layer (Hypervisor / VMM) that multiplexes a single physical computer’s hardware into several isolated execution environments, enabling multiple guest Operating Systems to run concurrently on one host machine.',
        hinglishExplanation:
          'Virtual Machine ek hi physical computer ke andar kai alag-alag isolated virtual computers bana deti hai, jisse aap ek hi laptop par Windows aur Linux ek saath chala sakte hain.',
      },
    ],
    detailedContent: `### Four Classic OS Kernel Architectures
1. **Monolithic Kernel** (Classic UNIX, **Linux** — supports Loadable Kernel Modules \`LKM\` dynamically at runtime!):
   - All OS services (process scheduler, VFS, memory manager, device drivers) run inside a single large Kernel Mode address space.
   - *Pros*: Blazing fast (direct function calls, minimal IPC overhead). *Cons*: One buggy kernel driver can crash the entire OS.
2. **Layered Approach** (THE OS, MULTICS):
   - Strict concentric layers (Layer 0 = Hardware, Layer N = User Interface); each layer calls ONLY services of lower layers. Easy to debug/verify, but higher overhead crossing multiple layers and hard to define clean non-circular layer order.
3. **Microkernel** (Mach, QNX, Minix 3):
   - Moves file systems, device drivers, and network stacks into **User Mode** servers; kernel keeps only bare-minimum IPC, basic scheduling, and low-level memory mapping.
   - *Pros*: Extremely reliable & secure (driver crash doesn't kill kernel). *Cons*: Slower due to frequent user-kernel message passing (IPC).
4. **Hybrid Kernel** (**macOS / OS X (XNU)**, **Windows NT/10/11** — tested in ch06-q0074!):
   - Combines microkernel modularity ideas with monolithic in-kernel performance for critical subsystems.

### Traps vs Hardware Interrupts & Parameter Passing in System Calls
- **Hardware Interrupt** (Asynchronous): Generated by an external peripheral device (disk completion, keyboard press, timer tick) needing immediate CPU attention (ch06-q0045).
- **Trap / Exception** (Synchronous Software Interrupt): Generated *internally* by software — either intentionally via a **system call** or accidentally by an error (divide-by-zero, invalid memory access). *Exam Trap (ch06-q0033)*: Claiming "A trap is a hardware-generated interrupt" is **FALSE**!
- **3 Ways to Pass Parameters to System Calls (ch06-q0097)**:
  1. Directly in **CPU Registers** (fastest, limited count).
  2. In a **Block/Table in Main Memory**, passing the block's starting address in a register (supports arbitrary parameter count — used by Linux/Solaris).
  3. Pushed onto the **Stack** by the program and popped by the OS (also supports arbitrary parameter count).
- **5 System Call Categories**: Process Control (\`fork\`, \`exit\`, \`wait for time\`), File Management (\`open\`, \`read\`, \`close\`), Device Management (\`ioctl\`), Information Maintenance (\`getpid\`, \`time\`), and Communications (\`pipe\`, \`attach/detach remote devices\` — ch06-q0031!).

### Three-Tier Scheduler Hierarchy & Dispatcher (ch06-q0034, ch06-q0110)
- **Long-Term Scheduler (Job Scheduler)**: Selects jobs from disk spool into main memory (Ready Queue); controls the **Degree of Multiprogramming**; runs infrequently.
- **Medium-Term Scheduler (Swapper)**: Performs **Swapping** (suspends/swaps out processes from RAM to disk swap space and swaps them back later to relieve memory pressure).
- **Short-Term Scheduler (CPU Scheduler)**: Selects which Ready process gets the CPU next; runs very frequently (milliseconds).
- **Dispatcher**: The module that actually gives CPU control to the process selected by the Short-Term Scheduler (performs context switch, switches to user mode, jumps to saved PC). The time it takes is **Dispatch Latency**.

### System Availability Formula (ch06-q0029) & Dynamic Linking (ch06-q0044)
- **Availability** = \`MTBF / (MTBF + MTTR)\`, where MTBF = Mean Time Between Failures and MTTR = Mean Time To Repair.
- **Dynamic Linking** (\`.dll\` in Windows, \`.so\` in Linux): Shares one library copy in RAM across processes (saves disk & RAM space, allows library patching without recompiling), but does **NOT** reduce overall program execution time (there is slight runtime symbol-lookup overhead — ch06-q0044!).`,
    keyPoints: [
      'Kernel is the always memory-resident innermost core of the OS (ch06-q0042, ch06-q0145).',
      'System calls are invoked via a Software Interrupt (Trap); claiming a trap is hardware-generated is FALSE (ch06-q0030, ch06-q0033).',
      'Boot order: Power-on/BIOS POST -> Bootstrap loader loaded from disk -> OS kernel loaded (ch06-q0028); Boot loader picks OS on multi-boot systems (ch06-q0072).',
      'Schedulers (ch06-q0034): Long-term = Job Scheduling; Medium-term = Swapping; Short-term = CPU Scheduling; Dispatcher gives CPU control (ch06-q0110).',
      'Linux = Monolithic (with dynamic Loadable Kernel Modules); OS X / macOS = Hybrid Kernel (ch06-q0074).',
      'Arbitrary number of system-call parameters are passed via Block in Main Memory or Stack (ch06-q0097).',
      'Writing the Program Counter (normal jump/branch) does NOT require Kernel Mode, unlike I/O, HLT, or interrupt-masking (ch06-q0084, ch06-q0115).',
    ],
    formulas: [
      {
        name: 'System Availability (Reliability)',
        formula: 'Availability = MTBF / (MTBF + MTTR)',
        variables: 'MTBF = Mean Time Between Failures; MTTR = Mean Time To Repair (must use identical time units!)',
        derivationOrNote: 'Directly tested in ch06-q0029! Convert days to minutes (or hours) before substituting.',
        example: 'If MTBF = 30 days = 43,200 min and MTTR = 10 min -> Availability = 43200 / 43210 = 99.977% ≈ 99.97%.',
      },
    ],
    tables: [
      {
        title: 'Comparison of OS Kernel Architectures',
        headers: ['Architecture', 'Where Services Run', 'Performance', 'Reliability / Fault Isolation', 'Examples'],
        rows: [
          ['Monolithic', 'All inside Kernel Mode', 'Highest (direct calls)', 'Lower (driver crash = kernel panic)', 'Linux, Classic UNIX'],
          ['Layered', 'Strict hierarchical layers', 'Moderate (layer crossings)', 'High (modular testing)', 'THE OS, MULTICS'],
          ['Microkernel', 'Drivers/FS in User Mode', 'Lower (IPC message overhead)', 'Highest (isolated user servers)', 'Mach, QNX, Minix 3'],
          ['Hybrid', 'Critical services in Kernel, modular', 'High', 'High', 'macOS (XNU), Windows NT+'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Dual-Mode System Call Execution Flow',
        caption: 'User process executes a software trap to cross safely into Kernel Mode and returns via iret/sysret.',
        ascii: `User Mode (Bit = 1)     |  [App calls open()]             [Resumes App]
                        |          |                            ^
------------------------+---- Trap / syscall -------------------+--- return
                        |          v                            |
Kernel Mode (Bit = 0)   |  [Save state -> Execute sys_open() -> Restore state]`,
      },
    ],
    workedExamples: [
      {
        title: 'Computing OS Availability from MTBF and MTTR (ch06-q0029)',
        problem:
          'An OS crashes on average once every 30 days (MTBF = 30 days) and takes 10 minutes to reboot/recover (MTTR = 10 minutes). Calculate the OS availability percentage.',
        steps: [
          'Step 1: Convert MTBF to minutes: 30 days × 24 hours/day × 60 min/hour = 43,200 minutes.',
          'Step 2: Compute total cycle time = MTBF + MTTR = 43,200 + 10 = 43,210 minutes.',
          'Step 3: Availability = (43,200 / 43,210) × 100% = 99.9768% ≈ 99.97%.',
        ],
        finalAnswer: '99.97% availability.',
      },
    ],
    commonMisconceptions: [
      'Trap: "Kernel modules cannot be loaded into a running kernel." FALSE (ch06-q0076) — Modern monolithic kernels like Linux dynamically load and unload Loadable Kernel Modules (LKMs, e.g., via `insmod`/`modprobe`) at runtime without rebooting!',
      'Trap: "Dynamic linking always reduces execution time." FALSE (ch06-q0044) — Dynamic linking saves disk and RAM space via shared libraries, NOT raw CPU execution speed.',
    ],
    examTips: [
      'ch06-q0030: System calls are invoked using a "Software interrupt" (NOT a hardware interrupt!).',
      'ch06-q0034: Match Long-term -> Job Scheduling, Medium-term -> Swapping, Short-term -> CPU Scheduling.',
      'ch06-q0035: Classic domain mapping — Disk scheduling (SCAN/SSTF), CPU scheduling (SJF), Page replacement (LRU), Deadlock avoidance (Banker’s Algorithm).',
    ],
    realWorldApplications: [
      'Every `printf()` or file save in C/Python/Java silently triggers `write()` system calls across the hardware User-to-Kernel privilege ring boundary.',
    ],
    connectionsToOtherTopics: [
      'Direct foundation for Process Lifecycle, PCB, Context Switching, and CPU Scheduling in 06-03.',
    ],
    pdfQuestionIds: [
      'ch06-q0026', 'ch06-q0027', 'ch06-q0028', 'ch06-q0029', 'ch06-q0030', 'ch06-q0031',
      'ch06-q0032', 'ch06-q0033', 'ch06-q0034', 'ch06-q0035', 'ch06-q0036', 'ch06-q0037',
      'ch06-q0038', 'ch06-q0039', 'ch06-q0040', 'ch06-q0041', 'ch06-q0042', 'ch06-q0043',
      'ch06-q0044', 'ch06-q0045', 'ch06-q0046',
    ],
  },

  // =========================================================================
  // 06-03: Process Management & Memory Management (218 PDF Qs: ch06-q0047 .. ch06-q0264)
  // Split into 4 comprehensive powerhouse topics:
  //   th-06-03-01: Processes, 5/7-State Model, PCB, Context Switching & Threads
  //   th-06-03-02: CPU Scheduling Algorithms, Metrics & Worked Numericals
  //   th-06-03-03: Main Memory Management, Contiguous Allocation, Fragmentation, Paging, TLB & Segmentation
  //   th-06-03-04: Virtual Memory, Demand Paging, Page Replacement (FIFO/Belady/OPT/LRU) & Thrashing
  // =========================================================================
  {
    subChapterId: '06-03',
    topicId: 'th-06-03-01',
    title: 'Processes, 5/7-State Model, PCB, Context Switching & Threads (User vs Kernel)',
    summaryIntro:
      'A Process is a program in execution — an active entity with its own address space (text, data, heap, stack) tracked by a Process Control Block (PCB). Understanding valid vs impossible process state transitions, context-switch overhead, and lightweight Threads (User-Level vs Kernel-Level) unlocks dozens of core OS exam questions.',
    definitions: [
      {
        term: 'Process',
        englishDefinition:
          'A program in execution — an active entity comprising program code (Text section), global/static variables (Data section), dynamically allocated runtime memory (Heap section), function call frames/local variables (Stack section), and current CPU register/PC state.',
        hinglishExplanation:
          'Disk par padi `.exe` file sirf ek passive Program hai. Jab wahi program RAM mein load hokar execute hone lagta hai, tab woh ek active Process ban jata hai. Heap section runtime par dynamic memory (`malloc`/`new`) ke liye hota hai.',
      },
      {
        term: 'Process Control Block (PCB)',
        englishDefinition:
          'The per-process kernel data structure that stores every attribute needed to pause and resume a process: Process ID (PID), Process State, Program Counter (PC), CPU Registers, CPU Scheduling info (priority), Memory Management info (page table pointer), Accounting info, and Open File List.',
        hinglishExplanation:
          'PCB har process ka ID card aur bookmark hai — OS jab ek process ko rok kar dusra chalata hai, to pehle wale ka Program Counter aur registers uske PCB mein save kar deta hai taaki baad mein wahin se resume kar sake.',
      },
      {
        term: 'Context Switch',
        englishDefinition:
          'The kernel operation of saving the state (PC, registers, state) of the currently running process into its PCB and loading the saved state of the next scheduled process from its PCB. Context switch time is pure overhead (useful work = 0 during switch).',
        hinglishExplanation:
          'CPU ko ek process se hata kar dusre process ko dene ki prakriya Context Switch kehlati hai. Is dauran CPU koi user work nahi karta, isliye yeh pure overhead hota hai. Note: TLB ko PCB mein save karne ki zaroorat nahi hoti (ch06-q0169)!',
      },
      {
        term: 'Thread (Lightweight Process / LWP)',
        englishDefinition:
          'The smallest unit of CPU execution within a process, tracked by a Thread Control Block (TCB). Threads of the same process SHARE Code section, Data section, Heap, and Open Files, while each thread maintains its OWN Thread ID, Program Counter, Register Set, and Stack (user & kernel stack).',
        hinglishExplanation:
          'Thread ek "Lightweight Process" hai. Ek hi process ke saare threads Code, Data aur Open Files share karte hain (isliye thread creation aur context switching bahut fast hoti hai!), lekin har thread ka apna alag Stack, Registers aur Program Counter hota hai.',
      },
    ],
    detailedContent: `### Process States: 5-State and 7-State Models (Guaranteed Exam Questions!)
The **5 Core States** are: **New**, **Ready** (waiting in Ready Queue in RAM for CPU, ch06-q0205, ch06-q0210), **Running** (executing on CPU), **Waiting / Blocked** (waiting for I/O or event), and **Terminated**.
Adding swapping (Medium-Term Scheduler) creates the **7-State Model** with **Ready-Suspended** and **Blocked-Suspended** (residing on disk **Swap Space**, ch06-q0187).

**CRITICAL TRANSITION RULES TESTED REPEATEDLY (ch06-q0075, ch06-q0085, ch06-q0138, ch06-q0172, ch06-q0203)**:
- **Running -> Ready**: Time quantum expires (time-sharing preemption) or higher-priority process arrives. *(Note: Arrival of a LOWER-priority process never moves Running -> Wait or Ready!)*
- **Running -> Blocked/Waiting**: Process requests I/O or waits for an event/semaphore.
- **Blocked/Waiting -> Ready**: When I/O completes, the process ALWAYS goes to **Ready** (NEVER directly to Running!).
- **IMPOSSIBLE TRANSITION**: **\`Blocked -> Running\`** is **NEVER possible** directly (must go \`Blocked -> Ready -> Running\`)! Also \`Ready -> Blocked\` is impossible (a process not holding CPU cannot issue an I/O request).
- **Exit Status Convention (ch06-q0193)**: Returning **\`0\`** to the OS indicates **successful completion**; non-zero indicates an error code.

### Interrupt Service Routine (ISR) Sequence (ch06-q0156)
When an interrupt fires: (1) Save processor registers & PC -> (2) Determine interrupt source/vector -> (3) Execute Interrupt Service Routine (ISR) -> (4) Restore saved registers -> (5) Resume interrupted process. Also note: **Mode switch** (User <-> Kernel) is strictly **faster (less time)** than a full **Process Context Switch** (ch06-q0265)!

### User-Level Threads (ULT) vs Kernel-Level Threads (KLT)
- **User-Level Threads (ULT)**: Managed entirely by a user-space thread library (unknown to the kernel).
  - *Pros*: Ultra-fast creation & switching (no kernel mode switch!).
  - *Major Disadvantage (ch06-q0123)*: If ONE user-level thread executes a **blocking system call**, the kernel blocks the **ENTIRE process** (all sibling threads halt!), and ULTs cannot exploit multi-core CPUs in parallel.
- **Kernel-Level Threads (KLT)**: Managed directly by the OS kernel.
  - *Pros*: True multi-core parallelism; if one thread blocks on I/O, kernel schedules another thread of the same process.
  - *Cons*: Slower to create and switch than ULTs (ch06-q0083: claiming KLTs are faster to create than ULTs is **FALSE**!).
- **Multithreading Models & Concurrency Order (ch06-q0274)**:
  - **One-to-One** (each ULT maps to 1 KLT — Linux/Windows) > **Many-to-Many** (M ULTs multiplexed onto N KLTs, uses **Scheduler Activations** upcalls to coordinate user library & kernel — ch06-q0061) > **Many-to-One** (all ULTs map to 1 KLT — lowest concurrency).
- **Thread Cancellation (ch06-q0268)**: **Asynchronous cancellation** terminates target thread immediately (risks leaked locks); **Deferred cancellation** lets target thread check cancellation points cleanly.`,
    keyPoints: [
      'A Process is a program in execution; Heap section handles runtime dynamic allocation (ch06-q0168, ch06-q0257).',
      'PCB tracks every process; TCB tracks every thread (ch06-q0050, ch06-q0141, ch06-q0143).',
      '`Blocked -> Running` is IMPOSSIBLE; after I/O completes, a Blocked process ALWAYS transitions to Ready (ch06-q0085, ch06-q0138, ch06-q0172).',
      'When time slice expires in time-sharing, process moves Running -> Ready (ch06-q0075).',
      'TLB does NOT need to be saved in PCB during a context switch (ch06-q0169); mode switch time < process context switch time (ch06-q0265).',
      'Threads share Code, Data, Heap & Open Files, but each thread has its OWN Stack (user+kernel), Registers, and PC (ch06-q0073, ch06-q0292).',
      'Concurrency order of thread models: One-to-One > Many-to-Many > Many-to-One (ch06-q0274).',
      'Kernel-level threads are SLOWER to create than User-level threads; ULT disadvantage is blocking syscall blocks all threads (ch06-q0083, ch06-q0123).',
    ],
    tables: [
      {
        title: 'Process vs Thread (High-Yield Comparison)',
        headers: ['Feature', 'Process (Heavyweight)', 'Thread (Lightweight Process / LWP)'],
        rows: [
          ['Address Space', 'Isolated private memory space', 'Shares Code, Data, Heap & Open Files with sibling threads'],
          ['Private State', 'Full address space, PCB, files', 'Own Thread ID, Program Counter, Registers, User & Kernel Stack'],
          ['Creation & Termination', 'Slow (heavy OS allocation)', 'Very fast (minimal overhead, ch06-q0294)'],
          ['Context Switch Time', 'High (flushes TLB / switches page table)', 'Low (same address space / page table)'],
          ['Communication (IPC)', 'Needs OS IPC (pipes, sockets, shm)', 'Direct shared memory (fast, needs synchronization)'],
        ],
      },
    ],
    diagrams: [
      {
        title: '5-State Process Lifecycle Diagram',
        caption: 'Note: There is NO direct arrow from Blocked/Waiting to Running!',
        ascii: `                 admit                    dispatch
  +-----+       +-------+               +---------+      exit     +------------+
  | New | ----> | Ready | ------------> | Running | ------------> | Terminated |
  +-----+       +-------+ <------------ +---------+               +------------+
                    ^    timeout/preempt     |
                    |                        | I/O or Event Wait
                    |   I/O / Event Done     v
                    |                   +---------+
                    +-------------------| Blocked |
                                        +---------+`,
      },
    ],
    commonMisconceptions: [
      'Trap: "When I/O finishes, a Blocked process immediately starts Running." FALSE! It moves to **Ready** and must wait for the Short-Term Scheduler to dispatch it.',
      'Trap: "Scheduler interrupts a running process." Nuance (ch06-q0155): Hardware timers, I/O devices, and traps interrupt a running process; the Scheduler itself is invoked *after* an interrupt or syscall to pick the next process.',
    ],
    examTips: [
      'ch06-q0085, ch06-q0138, ch06-q0172, ch06-q0183, ch06-q0185 all test the exact same gold rule: `Blocked -> Ready` (NEVER `Blocked -> Running`)!',
      'ch06-q0169: "Which need NOT be saved on context switch?" -> Translation Lookaside Buffer (TLB).',
      'ch06-q0061: Communication scheme between user-thread library and kernel -> "Scheduler Activations".',
    ],
    realWorldApplications: [
      'Modern web browsers use multi-process sandboxing (isolated tabs via processes) combined with multi-threaded rendering/networking inside each tab.',
    ],
    connectionsToOtherTopics: [
      'Directly leads to CPU Scheduling Algorithms (th-06-03-02) and Thread/Process Synchronization (th-06-04-01).',
    ],
    pdfQuestionIds: [
      'ch06-q0050', 'ch06-q0061', 'ch06-q0073', 'ch06-q0075', 'ch06-q0083', 'ch06-q0085',
      'ch06-q0123', 'ch06-q0128', 'ch06-q0135', 'ch06-q0136', 'ch06-q0138', 'ch06-q0141',
      'ch06-q0143', 'ch06-q0154', 'ch06-q0155', 'ch06-q0156', 'ch06-q0168', 'ch06-q0169',
      'ch06-q0172', 'ch06-q0183', 'ch06-q0185', 'ch06-q0187', 'ch06-q0188', 'ch06-q0193',
      'ch06-q0195', 'ch06-q0203', 'ch06-q0205', 'ch06-q0210', 'ch06-q0257',
    ],
  },
  {
    subChapterId: '06-03',
    topicId: 'th-06-03-02',
    title: 'CPU Scheduling Algorithms (FCFS, SJF, SRTF, Priority, Round Robin, HRRN, MLFQ) & Numericals',
    summaryIntro:
      'CPU Scheduling decides which process in the Ready Queue runs next on the processor to optimize CPU Utilization, Throughput, Turnaround Time, Waiting Time, and Response Time. Every single scheduling algorithm — along with starvation, aging, context-switch counting, and Gantt-chart numericals — is heavily tested in Chapter 06.',
    definitions: [
      {
        term: 'Turnaround Time (TAT), Waiting Time (WT) & Response Time (RT)',
        englishDefinition:
          'Turnaround Time (`CT - AT`) is the total elapsed time from process submission (Arrival Time) to completion (waiting for memory, ready queue, CPU execution, and I/O). Waiting Time (`TAT - BT`) is total time spent waiting strictly in the Ready Queue. Response Time is time from arrival until the FIRST CPU response.',
        hinglishExplanation:
          'Arrival se Completion tak ka poora safar = Turnaround Time (`CT - AT`). Usme se jitna waqt process ne sirf Ready Queue mein apni baari ka intezaar kiya = Waiting Time (`TAT - BT`). Aur pehli baar CPU milne mein laga time = Response Time.',
      },
      {
        term: 'Convoy Effect (FCFS)',
        englishDefinition:
          'A performance bottleneck in First-Come First-Served (FCFS) scheduling where many short CPU-burst or I/O-bound processes get stuck waiting behind one long CPU-bound process, inflating average waiting time.',
        hinglishExplanation:
          'Jaise single-lane road par ek slow truck ke peeche 10 fast cars phans jati hain, waise hi FCFS mein ek lambe burst time wale process ke peeche saare chhote processes wait karte rehte hain — isey Convoy Effect kehte hain.',
      },
      {
        term: 'Starvation (Indefinite Blocking) & Aging',
        englishDefinition:
          'Starvation occurs when a low-priority or long-burst process waits indefinitely in the ready queue because higher-priority or shorter processes keep arriving (possible in Priority, SJF, SRTF). Aging solves starvation by gradually increasing the priority of waiting processes over time.',
        hinglishExplanation:
          'Agar hamesha high-priority ya chhote jobs aate rahein to bechara low-priority process kabhi CPU nahi paata (Starvation). Iska ilaaj hai Aging — jitni der process wait karega, OS uski priority dheere-dheere badhata jayega taaki usey zaroor chance mile!',
      },
      {
        term: 'Multilevel Feedback Queue (MLFQ)',
        englishDefinition:
          'An adaptive scheduling algorithm with multiple priority queues where processes are NOT permanently bound to one queue — CPU-heavy processes demote to lower queues (larger quantum) while interactive/starving processes promote via aging.',
        hinglishExplanation:
          'Multilevel Queue (MLQ) mein har process apni fixed queue mein locked rehta hai, jabki Multilevel Feedback Queue (MLFQ) mein processes apne behavior ke hisaab se queues ke beech upar-neeche move kar sakte hain (ch06-q0131)!',
      },
    ],
    detailedContent: `### Preemptive vs Non-Preemptive Scheduling Conditions (ch06-q0197)
CPU scheduling decisions occur in 4 scenarios:
1. Running -> Waiting (I/O request) — *Non-preemptive*.
2. Running -> Ready (timer interrupt) — **Preemptive**.
3. Waiting -> Ready (I/O completion) — **Preemptive**.
4. Running -> Terminated — *Non-preemptive*.

### Complete Survey of CPU Scheduling Algorithms
1. **FCFS (First-Come, First-Served)**: Non-preemptive, FIFO queue. Simple, **zero starvation**, suffers from **Convoy Effect**.
2. **SJF (Shortest Job First — Non-Preemptive)**: Picks process with smallest total CPU burst. **Mathematically PROVEN to give the MINIMUM average waiting time** for a given set of processes (ch06-q0164, ch06-q0298)! *Drawback*: Cannot know future burst length exactly (predicted via Exponential Averaging \`τ_{n+1} = α·t_n + (1-α)·τ_n\`) and can cause **starvation** for long jobs.
3. **SRTF (Shortest Remaining Time First — Preemptive SJF)**: Preempts running process if a newly arrived process has strictly smaller remaining burst time. Optimal minimum average waiting time among all algorithms, but may cause **starvation** (ch06-q0196).
4. **Priority Scheduling** (Preemptive or Non-Preemptive): Executes highest-priority process first (watch exam convention: sometimes *smaller number = higher priority*, ch06-q0209!). Suffers from **Starvation**, solved by **Aging** (ch06-q0093, ch06-q0198).
5. **Round Robin (RR)**: Preemptive time-sharing with fixed **Time Quantum \`q\`**. Zero starvation!
   - If \`q -> ∞\`, RR degenerates into **FCFS**.
   - If \`q\` is too small, context-switch overhead dominates CPU efficiency!
   - **Subtle Exam Fact (ch06-q0089)**: As \`q\` increases, Average Turnaround Time **varies irregularly** (does NOT monotonically increase or decrease!).
   - **Max Wait Time Formula (ch06-q0105)**: With \`n\` processes in Ready Queue and quantum \`q\`, the last process waits at most \`(n - 1) × q\` before its first turn (e.g., \`n=20, q=4ms -> 19 × 4 = 76ms\`!).
   - **Single-Job Context Switches (ch06-q0170, ch06-q0206)**: If 1 job of burst \`B\` runs with quantum \`q\`, number of timer-triggered quantum switches is \`ceil(B / q) - 1\` (e.g., \`B=10, q=1 -> 9\`; \`B=14, q=2 -> 6\`).
   - **Equivalence Fact (ch06-q0264)**: A scheduling policy assigning priority proportional to waiting time starting at 0 behaves identically to **Round Robin**!
6. **HRRN (Highest Response Ratio Next)**: Non-preemptive; selects highest \`Response Ratio = (W + S) / S = 1 + (W / S)\` where \`W\` = waiting time, \`S\` = service (burst) time. Eliminates SJF starvation cleanly (ch06-q0201)!
7. **Special Real-Time & Parallel Schedulers (ch06-q0086)**:
   - **EDF (Earliest Deadline First)** / **RMS (Rate Monotonic Scheduling)** for Real-Time Systems.
   - **Gang Scheduling** for scheduling related threads simultaneously on parallel multiprocessors.
   - **Guaranteed Scheduling** guarantees \`1/n\` CPU share to each of \`n\` users.`,
    keyPoints: [
      'TAT = CT - AT; Waiting Time = TAT - BT; Average WT is minimized by SJF (non-preemptive) and SRTF (preemptive).',
      'Starvation CAN occur in: Priority Scheduling, SJF, and SRTF — NEVER in FCFS or Round Robin (ch06-q0119).',
      'Aging solves Starvation by gradually increasing waiting processes’ priority (ch06-q0093, ch06-q0198).',
      'In Round Robin, increasing time quantum causes Average Turnaround Time to vary irregularly (ch06-q0089).',
      'In Round Robin with `n` ready processes & quantum `q`, worst-case wait for first turn = `(n - 1) × q` (ch06-q0105).',
      'In MLFQ, processes are NOT permanently assigned to a single queue (ch06-q0131).',
      'Note distractor traps: C-SCAN is a DISK scheduling algorithm (NOT CPU scheduling, ch06-q0189); Starvation is a problem (NOT a scheduling algorithm, ch06-q0090).',
    ],
    formulas: [
      {
        name: 'Turnaround Time & Waiting Time',
        formula: 'TAT = CT - AT ;  WT = TAT - BT',
        variables: 'CT = Completion Time, AT = Arrival Time, BT = CPU Burst Time',
        derivationOrNote: 'Verify every Gantt chart row by checking CT - AT = TAT and TAT - BT = WT ≥ 0.',
        example: 'If AT=2, BT=5, CT=11 -> TAT = 11 - 2 = 9; WT = 9 - 5 = 4.',
      },
      {
        name: 'CPU Utilization & Traffic Intensity (Queuing Theory)',
        formula: 'ρ = λ / μ = λ × S_avg ;  Efficiency = T_run / (T_run + T_cs)',
        variables: 'λ = arrival rate, μ = service rate = 1/S_avg; T_run = avg burst before switch, T_cs = context switch time',
        derivationOrNote: 'Directly tested in ch06-q0080 and ch06-q0163!',
        example: 'ch06-q0080: λ = 10/min = 1/6 per sec, S = 3 sec -> ρ = (1/6)×3 = 0.5. ch06-q0163: T_run=6, T_cs=4 -> 6/(6+4) = 0.6.',
      },
      {
        name: 'Highest Response Ratio Next (HRRN)',
        formula: 'RR = (W + S) / S = 1 + (W / S)',
        variables: 'W = Waiting time so far, S = Required CPU Burst (Service) time',
        derivationOrNote: 'Favors short jobs like SJF while naturally aging long waiting jobs so starvation never occurs (ch06-q0201).',
      },
    ],
    tables: [
      {
        title: 'Master Comparison of CPU Scheduling Algorithms',
        headers: ['Algorithm', 'Preemptive?', 'Starvation?', 'Key Property / Exam Hook'],
        rows: [
          ['FCFS', 'No', 'No', 'FIFO queue; suffers from Convoy Effect'],
          ['SJF', 'No', 'Yes (long jobs)', 'Optimal minimum average WT (non-preemptive)'],
          ['SRTF', 'Yes', 'Yes (long jobs)', 'Preemptive SJF; optimal overall min avg WT'],
          ['Priority', 'Both', 'Yes (low priority)', 'Solved via Aging; watch low-number = high-priority convention'],
          ['Round Robin (RR)', 'Yes (quantum `q`)', 'No', 'Best interactive Response Time; max wait `(n-1)q`'],
          ['HRRN', 'No', 'No', 'Response Ratio `(W+S)/S`; solves SJF starvation'],
          ['MLFQ', 'Yes', 'Rare (aging)', 'Processes dynamically move between priority queues'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Round Robin Gantt Chart & Average Waiting Time (ch06-q0204)',
        problem:
          'Three processes P1, P2, P3 arrive at t = 0 with CPU bursts 24, 3, and 3 ms respectively. Using Round Robin with time quantum q = 4 ms, find the execution order, Completion Times, Turnaround Times, and Average Waiting Time.',
        steps: [
          'Step 1 (t=0..4): P1 runs for 4 ms (remaining 20). Queue: [P2, P3, P1].',
          'Step 2 (t=4..7): P2 runs for 3 ms and finishes! CT(P2) = 7.',
          'Step 3 (t=7..10): P3 runs for 3 ms and finishes! CT(P3) = 10.',
          'Step 4 (t=10..30): Only P1 remains, executing in five 4-ms slices (10-14, 14-18, 18-22, 22-26, 26-30). CT(P1) = 30.',
          'Step 5 (Execution Order): P1, P2, P3, P1, P1, P1, P1, P1.',
          'Step 6 (WT = TAT - BT since AT=0): WT(P1) = 30 - 24 = 6; WT(P2) = 7 - 3 = 4; WT(P3) = 10 - 3 = 7. Avg WT = (6 + 4 + 7)/3 = 17/3 = 5.67 ms.',
        ],
        finalAnswer: 'Order: `P1, P2, P3, P1, P1, P1, P1, P1`; Avg WT = `5.67 ms`.',
      },
      {
        title: 'SRTF Preemption Count Numerical (ch06-q0159)',
        problem:
          'Processes P1, P2, P3 arrive at times 1, 3, 7 with CPU bursts 20, 10, 30 respectively. Using SRTF, how many context switches (excluding start at t=1 and final exit) occur?',
        steps: [
          'Step 1 (t=1): P1 starts (rem=20).',
          'Step 2 (t=3): P1 has rem = 20 - 2 = 18. P2 arrives with rem = 10 < 18 -> Preempt! Switch #1 (P1 -> P2).',
          'Step 3 (t=7): P2 has rem = 10 - 4 = 6. P3 arrives with rem = 30 > 6 -> No preemption! P2 continues until t=13.',
          'Step 4 (t=13): P2 finishes. Ready: P1(rem=18) vs P3(rem=30) -> Switch #2 (P2 -> P1). P1 runs t=13..31.',
          'Step 5 (t=31): P1 finishes -> Switch #3 (P1 -> P3). P3 runs t=31..61 and finishes.',
        ],
        finalAnswer: 'Total `3` context switches between processes.',
      },
    ],
    commonMisconceptions: [
      'Trap: "In Round Robin, making time quantum bigger ALWAYS lowers Average Turnaround Time." FALSE (ch06-q0089) — it varies irregularly depending on burst lengths (a classic rule-of-thumb is 80% of bursts should be shorter than `q`).',
      'Trap: "Higher priority number always means higher priority." NEVER assume! Always read the question carefully — UNIX/Linux `nice` and many exam MCQs (like ch06-q0209) use *smaller integer = higher priority*!',
    ],
    examTips: [
      'ch06-q0080: Traffic intensity `ρ = λ / μ` — convert arrival rate from per-minute to per-second before multiplying by service time in seconds!',
      'ch06-q0081 & ch06-q0158: To minimize average waiting time on non-preemptive scheduling when all jobs arrive at t=0, simply sort jobs in ASCENDING order of runtime (SJF)!',
    ],
    realWorldApplications: [
      'Linux uses the Completely Fair Scheduler (CFS / EEVDF) using a Red-Black Tree weighted by virtual runtime (`vruntime`), while Windows uses a 32-level Multilevel Feedback Queue with priority boosts for interactive I/O.',
    ],
    connectionsToOtherTopics: [
      'Next up: Main Memory Management (th-06-03-03) and Virtual Memory / Demand Paging (th-06-03-04).',
    ],
    pdfQuestionIds: [
      'ch06-q0079', 'ch06-q0080', 'ch06-q0081', 'ch06-q0086', 'ch06-q0089', 'ch06-q0090',
      'ch06-q0092', 'ch06-q0093', 'ch06-q0101', 'ch06-q0105', 'ch06-q0110', 'ch06-q0112',
      'ch06-q0119', 'ch06-q0122', 'ch06-q0131', 'ch06-q0140', 'ch06-q0158', 'ch06-q0159',
      'ch06-q0163', 'ch06-q0164', 'ch06-q0167', 'ch06-q0170', 'ch06-q0171', 'ch06-q0173',
      'ch06-q0179', 'ch06-q0181', 'ch06-q0182', 'ch06-q0189', 'ch06-q0190', 'ch06-q0191',
      'ch06-q0192', 'ch06-q0196', 'ch06-q0197', 'ch06-q0198', 'ch06-q0201', 'ch06-q0202',
      'ch06-q0204', 'ch06-q0206', 'ch06-q0207', 'ch06-q0208', 'ch06-q0209', 'ch06-q0211',
      'ch06-q0264',
    ],
  },
  {
    subChapterId: '06-03',
    topicId: 'th-06-03-03',
    title: 'Main Memory Management: Contiguous Allocation, Fragmentation, Paging, Multi-Level Paging, TLB & Segmentation',
    summaryIntro:
      'The Memory Management Unit (MMU) translates CPU-generated Logical (Virtual) Addresses into Physical RAM Addresses while protecting processes from interfering with one another. Mastering Contiguous Allocation (First/Best/Worst Fit), Internal vs External Fragmentation, Paging bit-math, TLB Effective Memory Access Time (EMAT), and Segmentation covers the single largest numerical block of Chapter 06.',
    definitions: [
      {
        term: 'Memory Management Unit (MMU) & Fence/Base-Limit Registers',
        englishDefinition:
          'MMU is the hardware chip that dynamically translates Logical (Virtual) addresses into Physical memory addresses at runtime. Base (Relocation) and Limit (or Fence) registers enforce hardware Memory Protection by ensuring every address satisfies `Base <= Addr < Base + Limit`.',
        hinglishExplanation:
          'CPU jo address banata hai woh Logical/Virtual Address hota hai. MMU hardware chip usey real RAM ke Physical Address mein translate karta hai. Fence/Limit register check karta hai ki koi process apni boundary se bahar dusre process ki RAM na chhooye.',
      },
      {
        term: 'Internal vs External Fragmentation & Compaction',
        englishDefinition:
          'Internal Fragmentation is unused wasted space *inside* an allocated fixed partition or final page (e.g., 60 KB process in an 80 KB partition wastes 20 KB). External Fragmentation occurs when sufficient total free RAM exists across non-contiguous holes (`a + b >= c`), yet no single contiguous hole can fit a process of size `c`. Compaction eliminates external fragmentation by shuffling allocated processes together to coalesce free holes.',
        hinglishExplanation:
          'Agar aapko 80 KB ka fixed dibba mila aur aapne 60 KB use kiya, to andar ka 20 KB bekar gaya = Internal Fragmentation. Agar RAM mein 2 alag chhote khali tukde hain (jaise 10 KB + 10 KB = 20 KB) par 15 KB ka process fit nahi ho raha = External Fragmentation! Iska hal hai Compaction (tukdon ko sarka kar ek bada block banana) ya Paging.',
      },
      {
        term: 'Paging (Pages, Frames & Page Table)',
        englishDefinition:
          'A non-contiguous memory management scheme dividing logical memory into fixed-size **Pages** and physical RAM into identical fixed-size **Frames** (`Page Size == Frame Size`). A per-process **Page Table** maps each Page Number `p` to its Physical Frame Number `f`, completely eliminating External Fragmentation.',
        hinglishExplanation:
          'Paging mein process ko barabar tukdon (Pages) mein aur RAM ko bilkul barabar size ke slots (Frames) mein baant dete hain. Process ko lagaatar (contiguous) RAM ki zaroorat nahi rehti — Page Table har page ka frame number yaad rakhta hai, jisse External Fragmentation zero ho jata hai!',
      },
      {
        term: 'TLB (Translation Lookaside Buffer)',
        englishDefinition:
          'A small, ultra-fast hardware **Associative Memory** (content-addressable cache) inside the MMU that caches recent `(Page Number -> Frame Number)` translations so most memory accesses avoid reading the Page Table from slow main RAM.',
        hinglishExplanation:
          'Page Table khud RAM mein hota hai, to har data read par 2 baar RAM access karni padegi! Isey fast banane ke liye MMU mein ek super-fast associative cache hota hai jise TLB kehte hain. TLB Hit par seedha frame mil jata hai (sirf 1 RAM access)!',
      },
      {
        term: 'Segmentation',
        englishDefinition:
          'A memory management scheme reflecting the programmer’s logical view (Code, Stack, Data, Library segments) of variable sizes. Each logical address is a 2-tuple `(Segment Number s, Offset d)`, translated via a Segment Table containing `(Base, Limit)` pairs; if `d >= Limit`, a segmentation fault traps.',
        hinglishExplanation:
          'Paging user ke code ko blind fixed sizes mein kaat deta hai, jabki Segmentation logical hisson (Main, Functions, Stack, Array) ke hisaab se variable-size segments banata hai. Har segment ka apna Base (starting physical address) aur Limit (size) hota hai.',
      },
    ],
    detailedContent: `### Contiguous Allocation Strategies (Dynamic Partitioning)
- **First Fit**: Allocates the *first* free hole large enough. Fast!
- **Best Fit**: Searches the *entire* free list and picks the *smallest* hole big enough (leaves tiny unusable slivers; suffers from External Fragmentation just like First Fit — ch06-q0055!).
- **Worst Fit**: Picks the *largest* free hole (leaves larger leftover holes, often wastes big contiguous blocks).
- **Next Fit**: Like First Fit, starting search from where the previous allocation ended.
- **Buddy System (ch06-q0301)**: Allocates power-of-2 block sizes (\`2^k\`); when a block is freed, **Coalescing** merges adjacent "buddy" blocks rapidly back into larger power-of-2 blocks!

### Paging Address Translation Bit Math (SUPER HIGH YIELD!)
Let Logical Address Space = \`L = 2^m\` bytes, Physical Memory = \`P = 2^n\` bytes, Page Size = Frame Size = \`2^d\` bytes:
- **Offset bits** = \`d = log2(Page Size)\` — IDENTICAL in both logical and physical addresses!
- **Logical Address bits** = \`m = p + d\`, where \`p = log2(Number of Pages)\`.
- **Physical Address bits** = \`n = f + d\`, where \`f = log2(Number of Frames)\`.
- **Number of Pages** = \`L / Page Size\`; **Number of Frames** = \`P / Frame Size\`.
- **Page Table Size** = \`Number of Pages × Page Table Entry (PTE) size\`.
- **Tradeoff (ch06-q0212)**: A **small page size** creates MORE pages -> **large Page Tables** (TRUE!), while a **large page size** increases average **Internal Fragmentation** (\`Page Size / 2\` on the last page)!
- **Optimal Page Size Formula (ch06-q0132)**: Minimizing total overhead \`(Process Size / y) × e + y / 2\` gives **\`y_opt = √(2 · x · e)\`** (where \`x\` = average process size, \`e\` = PTE size in bytes)!
- **Multi-Level (Hierarchical) Paging**: When a single-level page table exceeds one frame (e.g., 4 MB on 32-bit x86), we page the Page Table itself (Outer Page Table -> Inner Page Tables -> Data Frame), avoiding huge contiguous page-table allocation at the cost of extra memory lookups on TLB miss.

### Memory Chip & Address Bus Formulas (ch06-q0213..218, 228, 242)
- Memory capacity with \`n\` address lines and \`m\` data lines = **\`2^n × m\` bits** (ch06-q0228).
- Byte-addressable \`32 MB = 2^25 B\` -> **25 address bits** (ch06-q0213).
- Word-addressable \`128 MB\` with \`8-byte\` words -> \`128 MB / 8 B = 16M = 2^24\` words -> **24 address bits** (ch06-q0214)!
- **Limit Register bits (ch06-q0078, ch06-q0087)**: Must hold the maximum partition size in bytes — e.g., fixed partitions of \`65,536 = 2^16\` bytes need **16 bits**; max partition \`2^32\` needs **32 bits**!`,
    keyPoints: [
      'MMU translates virtual/logical addresses to physical addresses; Fence/Limit registers enforce memory protection (ch06-q0091, ch06-q0130, ch06-q0222).',
      'Both First-Fit and Best-Fit suffer from External Fragmentation; Compaction solves external fragmentation (ch06-q0055, ch06-q0099, ch06-q0231).',
      'Fixed partitions suffer from Internal Fragmentation (e.g., 60K in 80K wastes 20K); Paging has ZERO external fragmentation and ~half-page internal fragmentation (ch06-q0146, ch06-q0147).',
      'Page size ALWAYS equals Frame size (ch06-q0232); essential content of each Page Table Entry is the Page Frame Number (ch06-q0100).',
      'Small page size -> larger page tables; Optimal page size = `√(2 · process_size · pte_size)` (ch06-q0132, ch06-q0212).',
      'Virtual memory max size depends on the CPU Address Bus width (ch06-q0088).',
      'Associative memory (used in TLB) retrieves entries by content rather than address (ch06-q0243).',
    ],
    formulas: [
      {
        name: 'Effective Memory Access Time (EMAT) with TLB',
        formula: 'EMAT = h × (t_TLB + t_mem) + (1 - h) × (t_TLB + 2 × t_mem)',
        variables: 'h = TLB hit ratio (0..1), t_TLB = TLB search time, t_mem = main memory access time',
        derivationOrNote: 'On a TLB hit, 1 RAM access fetches data. On a TLB miss, 1 RAM access reads the Page Table + 1 RAM access fetches data = 2 RAM accesses! (For k-level paging, miss uses (k+1)×t_mem.)',
        example: 'ch06-q0117: t_TLB=30ns, t_mem=90ns, h=0.7 -> 0.7(30+90) + 0.3(30+180) = 84 + 63 = 147 ns!',
      },
      {
        name: 'Paging Bit Decomposition',
        formula: 'Logical bits = log2(Pages) + log2(PageSize) ; Physical bits = log2(Frames) + log2(PageSize)',
        variables: 'Frames = Physical Memory / PageSize',
        derivationOrNote: 'Tested repeatedly in ch06-q0065, ch06-q0121, ch06-q0165, ch06-q0200, ch06-q0216!',
        example: 'ch06-q0121: 64 pages (6 bits), 512B page (9 bits), 32 frames (5 bits) -> Logical = 6+9 = 15 bits, Physical = 5+9 = 14 bits!',
      },
      {
        name: 'Optimal Page Size Formula',
        formula: 'y_opt = √(2 · x · z)',
        variables: 'x = average process size (bytes), z = page table entry size (bytes)',
        derivationOrNote: 'Minimizes sum of Page Table space `(x/y)·z` + average internal fragmentation `y/2` (ch06-q0132).',
      },
    ],
    tables: [
      {
        title: 'Paging vs Segmentation (Classic Exam Table)',
        headers: ['Aspect', 'Paging', 'Segmentation'],
        rows: [
          ['Block Size', 'Fixed size (hardware/OS decided)', 'Variable size (user/compiler decided)'],
          ['External Fragmentation', 'NO (Zero!)', 'YES (variable-size holes)'],
          ['Internal Fragmentation', 'YES (last page avg half-page)', 'NO'],
          ['Programmer Visibility', 'Invisible (transparent)', 'Visible (Code, Stack, Data segments)'],
          ['Table Entry', 'Page Frame Number + flags', 'Segment Base Address + Segment Limit'],
          ['Logical Address', '1D address split internally into `(p, d)`', '2D address `(segment#, offset)`'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Paging Hardware with TLB Associative Cache',
        caption: 'Parallel TLB lookup yields Frame f directly on Hit; otherwise Page Table in RAM supplies f.',
        ascii: `CPU Logical Address: [ Page p | Offset d ]
                         |          |
           +-------------+          |
           v                        |
     +------------+  TLB Hit        |
     |    TLB     |--------+        |
     +-----+------+        |        |
           | TLB Miss      v        v
           v           [ Frame f | Offset d ] ---> Physical RAM
     +------------+        ^
     | Page Table |--------+
     |  (in RAM)  |
     +------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'TLB Effective Memory Access Time Calculation (ch06-q0117 & ch06-q0054)',
        problem:
          'In a paging system, TLB search time is 30 ns, main memory access time is 90 ns, and the TLB hit ratio is 70% (0.70). Calculate the Effective Memory Access Time (EMAT).',
        steps: [
          'Step 1: Hit Time = t_TLB + t_mem = 30 + 90 = 120 ns.',
          'Step 2: Miss Time = t_TLB + 2 × t_mem = 30 + 2(90) = 210 ns (1 access for Page Table + 1 access for actual data).',
          'Step 3: EMAT = (0.70 × 120) + (0.30 × 210) = 84 + 63 = 147 ns.',
        ],
        finalAnswer: '`147 ns`.',
      },
      {
        title: 'First-Fit vs Best-Fit Allocation Trace (ch06-q0199)',
        problem:
          'A free list has three holes of sizes 6 KB, 15 KB, and 12 KB. Incoming requests arrive in order: 10 KB, 2 KB, 14 KB. Which strategy (First Fit or Best Fit) successfully allocates ALL three requests?',
        steps: [
          'Step 1 (Try First Fit): 10 KB takes first hole >= 10 -> 15 KB (leaves 5 KB). Holes: [6, 5, 12]. Next 2 KB takes 6 KB (leaves 4 KB). Holes: [4, 5, 12]. Next 14 KB -> FAILS (max hole is 12 KB)!',
          'Step 2 (Try Best Fit): 10 KB takes smallest hole >= 10 -> 12 KB (leaves 2 KB). Holes: [6, 15, 2]. Next 2 KB takes 2 KB (leaves 0 KB). Holes: [6, 15]. Next 14 KB fits into 15 KB (leaves 1 KB)! ALL THREE SUCCEED!',
        ],
        finalAnswer: '**Best Fit** satisfies all three requests.',
      },
    ],
    commonMisconceptions: [
      'Trap: "Paging suffers from external fragmentation." FALSE! Paging eliminates external fragmentation completely because every frame is interchangeable; it only has minor internal fragmentation on the final page.',
      'Trap: "In ch06-q0054, when hit time is ALREADY given as 100 ns (including TLB) and miss time as 200 ns, do NOT add t_TLB twice!" Just compute `0.4 × 100 + 0.6 × 200 = 160 ns` (or `0.6 × 100 + 0.4 × 250` per problem numbers). Always read whether hit time already includes memory access!',
    ],
    examTips: [
      'ch06-q0065: Page size = 4 KB = `2^12` bytes -> Offset bits = `12 bits` (physical memory size 64 GB does NOT change offset bits!).',
      'ch06-q0200: 64 segments (`2^6` -> 6 bits) × 2 KB (`2^11` -> 11 bits) -> Logical address = `6 + 11 = 17 bits`!',
      'ch06-q0216: Physical memory 4 MB / Page size 2 KB = `2^22 / 2^11 = 2^11 = 2048` frames!',
    ],
    realWorldApplications: [
      'x86-64 CPUs use 4-level (48-bit) and 5-level (57-bit) hardware paging with L1/L2 TLBs achieving >99% hit rates.',
    ],
    connectionsToOtherTopics: [
      'Combines directly with Demand Paging, Page Replacement & Thrashing in th-06-03-04.',
    ],
    pdfQuestionIds: [
      'ch06-q0054', 'ch06-q0055', 'ch06-q0058', 'ch06-q0064', 'ch06-q0065', 'ch06-q0066',
      'ch06-q0070', 'ch06-q0078', 'ch06-q0087', 'ch06-q0088', 'ch06-q0091', 'ch06-q0094',
      'ch06-q0099', 'ch06-q0100', 'ch06-q0117', 'ch06-q0121', 'ch06-q0130', 'ch06-q0132',
      'ch06-q0146', 'ch06-q0147', 'ch06-q0148', 'ch06-q0160', 'ch06-q0165', 'ch06-q0199',
      'ch06-q0200', 'ch06-q0212', 'ch06-q0213', 'ch06-q0214', 'ch06-q0216', 'ch06-q0217',
      'ch06-q0218', 'ch06-q0219', 'ch06-q0221', 'ch06-q0222', 'ch06-q0228', 'ch06-q0230',
      'ch06-q0231', 'ch06-q0232', 'ch06-q0240', 'ch06-q0241', 'ch06-q0242', 'ch06-q0243',
      'ch06-q0245',
    ],
  },
  {
    subChapterId: '06-03',
    topicId: 'th-06-03-04',
    title: 'Virtual Memory, Demand Paging, Page Replacement Algorithms (FIFO, Belady’s Anomaly, Optimal, LRU) & Thrashing',
    summaryIntro:
      'Virtual Memory decouples logical program size from physical RAM size using Demand Paging — loading pages into frames only when referenced. When RAM frames fill up, Page Replacement algorithms decide which victim page to evict. Page fault tracing, Belady’s Anomaly, Dirty Bit, Demand Paging EAT, and Thrashing are among the highest-scoring exam topics in all of Computer Science.',
    definitions: [
      {
        term: 'Demand Paging & Page Fault',
        englishDefinition:
          'Demand Paging is a virtual memory technique that brings a page from disk into physical memory ONLY when the CPU actually references it, enabling execution of programs larger than physical RAM. A **Page Fault** is a hardware trap raised when a referenced page has its Page Table Valid-Invalid bit set to Invalid (not currently in RAM).',
        hinglishExplanation:
          'Pura 10 GB ka game ek saath 8 GB RAM mein nahi aa sakta! Demand Paging mein sirf wahi pages RAM mein laye jate hain jinki abhi zaroorat (demand) hai. Agar CPU koi aisa page maange jo RAM mein nahi hai, to Page Fault trap aata hai aur OS us page ko disk se RAM mein load kar deta hai.',
      },
      {
        term: 'Dirty Bit (Modify Bit)',
        englishDefinition:
          'A hardware flag bit in each Page Table Entry set to `1` whenever the CPU writes to (modifies) that page in RAM. On eviction, clean pages (`Dirty = 0`) can simply be overwritten without disk write-back, saving huge I/O overhead!',
        hinglishExplanation:
          'Dirty Bit batata hai ki kya yeh page RAM mein aane ke baad modify (edit) hua hai. Agar Dirty Bit = 0 (clean) hai, to replace karte waqt usey wapas disk par save karne ki zaroorat nahi — seedha hata do!',
      },
      {
        term: 'Belady’s Anomaly',
        englishDefinition:
          'The counterintuitive phenomenon in certain non-stack page replacement algorithms — most famously **FIFO** — where allocating *more* physical page frames paradoxically causes *more* page faults for the same reference string (e.g., `0,1,2,3,0,1,4,0,1,2,3,4` produces 9 faults with 3 frames and 10 faults with 4 frames!).',
        hinglishExplanation:
          'Aam taur par RAM (frames) badhane se page faults kam hone chahiye. Lekin FIFO mein kuch reference strings par frames badhane se page faults ULTA badh jate hain — is ajeeb phenomenon ko Belady’s Anomaly kehte hain! Optimal aur LRU (Stack Algorithms) mein yeh KABHI nahi hoti.',
      },
      {
        term: 'Thrashing & Working Set Model',
        englishDefinition:
          'Thrashing is a severe performance collapse where excessive paging activity causes the OS to spend more time swapping pages in and out of disk than executing actual instructions, causing CPU utilization to plummet. Peter Denning’s **Working Set Model** prevents thrashing by ensuring each active process receives enough frames to hold its active set of pages referenced within time window `Δ`.',
        hinglishExplanation:
          'Agar bahut zyada processes RAM mein bhar diye jayein aur har kisi ke paas zaroori frames na hon, to har second page faults aate rehte hain — CPU kaam karne ki bajaye sirf disk se page laane-le jaane mein laga rehta hai. Is halat ko Thrashing kehte hain!',
      },
    ],
    detailedContent: `### Page Fault Service Steps (Overhead = Milliseconds!)
1. Check PCB internal table: Is reference valid? (If illegal -> Segmentation Fault / abort; if valid -> continue.)
2. Find a free frame (or run **Page Replacement** if none free; write victim to disk ONLY if \`Dirty Bit = 1\`).
3. Schedule disk read of missing page into the chosen frame.
4. Update Page Table (set Frame Number & \`Valid = 1\`).
5. Restart the interrupted instruction! *(Note: Minimum frames required per running process is dictated by the CPU's **Instruction Set Architecture (ISA)** — ch06-q0161 — because one instruction might reference multiple memory operands!)*

### Page Replacement Algorithms Compared
1. **FIFO (First-In, First-Out)**: Evicts the page that entered RAM earliest. Simple queue, low overhead, **SUFFERS from Belady’s Anomaly** (ch06-q0152, ch06-q0166, ch06-q0262)!
2. **Optimal (OPT / Belady’s MIN)**: Evicts the page that **will not be used for the longest period in the future** (ch06-q0162). Gives the **theoretical minimum** number of page faults; impossible to implement in real OSes because it requires **futuristic knowledge** (ch06-q0252) — used strictly as a benchmark! Satisfies the *Inclusion Property* (Stack Algorithm -> **NO Belady’s Anomaly**).
3. **LRU (Least Recently Used)**: Evicts the page that has **not been used for the longest time in the past** (approximates Optimal via Temporal Locality). Stack Algorithm -> **NO Belady’s Anomaly** (ch06-q0137)! Implemented via hardware counters or doubly-linked stack; approximated in real OSes using **Second-Chance / Clock Algorithm** (Reference bit).
4. **LFU (Least Frequently Used)** & **MFU (Most Frequently Used)**: Count reference frequencies. **MFU rationale (ch06-q0255)**: Assumes a page with a small count was *just brought in* and is likely to be used again soon, whereas a heavily used page may be done!

### Controlling Thrashing
When thrashing begins, increasing degree of multiprogramming makes it WORSE! Remedies:
- **Reduce Degree of Multiprogramming** (swap out processes via Medium-Term Scheduler, ch06-q0150, ch06-q0176).
- **Working Set Model**: Allocate frames \`>= WSS_i\` (Working Set Size); suspend a process if \`Σ WSS_i > Total Frames\`.
- **Page Fault Frequency (PFF)**: Monitor upper/lower page-fault rate thresholds; give more frames if above upper bound, reclaim frames if below lower bound.`,
    keyPoints: [
      'Demand paging brings a page into memory ONLY when needed, enabling programs larger than RAM (ch06-q0235, ch06-q0236).',
      'Page fault = referencing an address on a page not currently present in main memory (ch06-q0180).',
      'Dirty bit indicates a page was modified after being loaded into RAM/cache (ch06-q0229).',
      'FIFO suffers from Belady’s Anomaly; LRU and Optimal are Stack Algorithms and NEVER suffer from Belady’s Anomaly (ch06-q0137, ch06-q0152, ch06-q0166).',
      'Optimal replaces the page unused for the longest time in the future (requires futuristic info, ch06-q0162, ch06-q0252).',
      'Minimum frames allocated to a process is determined by the Instruction Set Architecture (ISA) (ch06-q0161).',
      'Thrashing = excessive paging activity collapsing CPU utilization (ch06-q0067, ch06-q0149).',
    ],
    formulas: [
      {
        name: 'Effective Access Time (EAT) in Demand Paging',
        formula: 'EAT = (1 - p) × ma + p × S_pf',
        variables: 'p = page fault rate (0..1), ma = memory access time, S_pf = page fault service time (or weighted clean/dirty service time)',
        derivationOrNote: 'If page fault service is `T_clean` when clean (`1-d`) and `T_dirty` when modified (`d`), then `S_pf = (1-d)·T_clean + d·T_dirty` (tested directly in ch06-q0133!).',
        example: 'If p = 0.001, ma = 100 ns, S_pf = 8 ms = 8,000,000 ns -> EAT ≈ 0.999(100) + 0.001(8,000,000) ≈ 8,100 ns (81× slower!).',
      },
      {
        name: 'Virtual vs Physical Free Memory Relationship',
        formula: 'Free Physical Memory = Total Physical RAM - Used Physical RAM',
        variables: 'Swap/Virtual total does NOT expand physical RAM free space directly.',
        derivationOrNote: 'Simple sanity check tested in ch06-q0068: Total RAM = 8 GB, Used = 6 GB -> Available physical RAM = 2 GB.',
      },
    ],
    tables: [
      {
        title: 'Comparison of Page Replacement Algorithms',
        headers: ['Algorithm', 'Eviction Rule', 'Belady’s Anomaly?', 'Implementable?', 'PDF Highlight'],
        rows: [
          ['FIFO', 'Oldest loaded page', 'YES (ch06-q0262)', 'Yes (simple queue)', '3 frames: 9 faults vs 4 frames: 10 faults on `0,1,2,3,0,1,4,0,1,2,3,4`'],
          ['Optimal (OPT)', 'Longest unused in FUTURE', 'NO (Stack Algo)', 'No (needs future)', 'Lowest possible page fault bound'],
          ['LRU', 'Longest unused in PAST', 'NO (Stack Algo)', 'Yes (expensive HW/Clock approx)', 'Best practical locality exploitation'],
          ['MFU / LFU', 'Highest / Lowest ref count', 'Can vary', 'Yes (counters)', 'MFU assumes newly loaded (low count) page will be used soon'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Proving Belady’s Anomaly on FIFO (ch06-q0262)',
        problem:
          'For the reference string `0, 1, 2, 3, 0, 1, 4, 0, 1, 2, 3, 4`, compute the exact number of FIFO page faults with (a) 3 frames and (b) 4 frames.',
        steps: [
          'Step 1 (3 Frames): 0(F:[0]), 1(F:[0,1]), 2(F:[0,1,2]), 3(F:[1,2,3]), 0(F:[2,3,0]), 1(F:[3,0,1]), 4(F:[0,1,4]), 0(Hit), 1(Hit), 2(F:[1,4,2]), 3(F:[4,2,3]), 4(Hit). Total = **9 page faults**.',
          'Step 2 (4 Frames): 0(F), 1(F), 2(F), 3(F:[0,1,2,3]), 0(Hit), 1(Hit), 4(F:[1,2,3,4]), 0(F:[2,3,4,0]), 1(F:[3,4,0,1]), 2(F:[4,0,1,2]), 3(F:[0,1,2,3]), 4(F:[1,2,3,4]). Total = **10 page faults**!',
          'Step 3: Increasing frames from 3 to 4 INCREASED faults from 9 to 10 — classic proof of Belady’s Anomaly!',
        ],
        finalAnswer: '`9` faults (3 frames) and `10` faults (4 frames).',
      },
      {
        title: 'LRU Page Fault Trace with 3 Frames (ch06-q0144 / ch06-q0250)',
        problem:
          'With 3 initially empty frames, trace LRU on reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3` and count total page faults.',
        steps: [
          'Step 1: `7`(F:[7]), `0`(F:[7,0]), `1`(F:[7,0,1]) -> 3 faults.',
          'Step 2: `2` evicts LRU `7` -> (F:[0,1,2]); `0`(Hit, MRU order: 1,2,0) -> 4 faults.',
          'Step 3: `3` evicts LRU `1` -> (F:[2,0,3]); `0`(Hit, MRU order: 2,3,0) -> 5 faults.',
          'Step 4: `4` evicts LRU `2` -> (F:[3,0,4]); `2` evicts LRU `3` -> (F:[0,4,2]); `3` evicts LRU `0` -> (F:[4,2,3]) -> 8 faults.',
        ],
        finalAnswer: '`8` page faults for LRU on that 10-reference string (whereas FIFO incurs `9` faults on the exact same string in ch06-q0250!).',
      },
    ],
    commonMisconceptions: [
      'Trap: "LRU always beats FIFO on every single reference string." FALSE (ch06-q0260)! On specific cyclic strings like `1,2,3,2,4,1,3,2,4,1` with 3 frames, `OPT < FIFO < LRU`! Always trace rather than guessing!',
      'Trap: "Virtual memory causes less I/O? Wait — ch06-q0225 asks what is INCORRECT about virtual memory." Careful: Virtual memory brings only needed pages (NOT the whole program), allows multitasking larger programs, and reduces initial full-load I/O.',
    ],
    examTips: [
      'Memorize Belady’s golden string `0,1,2,3,0,1,4,0,1,2,3,4` -> FIFO(3)=9, FIFO(4)=10 (ch06-q0262)!',
      'Whenever an MCQ compares LRU, Optimal, and FIFO for Belady’s Anomaly: ONLY FIFO suffers; LRU and Optimal NEVER suffer!',
    ],
    realWorldApplications: [
      'Linux uses an active/inactive two-list Clock/LRU approximation (`kswapd`) and supports `zram` compressed RAM swap to prevent disk thrashing.',
    ],
    connectionsToOtherTopics: [
      'Next subchapter (06-04) shifts from Memory Management to Concurrent Processes, Synchronization & Deadlocks.',
    ],
    pdfQuestionIds: [
      'ch06-q0047', 'ch06-q0067', 'ch06-q0068', 'ch06-q0127', 'ch06-q0133', 'ch06-q0134',
      'ch06-q0137', 'ch06-q0139', 'ch06-q0144', 'ch06-q0149', 'ch06-q0150', 'ch06-q0151',
      'ch06-q0152', 'ch06-q0157', 'ch06-q0161', 'ch06-q0162', 'ch06-q0166', 'ch06-q0174',
      'ch06-q0176', 'ch06-q0178', 'ch06-q0180', 'ch06-q0194', 'ch06-q0224', 'ch06-q0225',
      'ch06-q0226', 'ch06-q0227', 'ch06-q0229', 'ch06-q0235', 'ch06-q0236', 'ch06-q0237',
      'ch06-q0248', 'ch06-q0249', 'ch06-q0250', 'ch06-q0252', 'ch06-q0253', 'ch06-q0255',
      'ch06-q0258', 'ch06-q0259', 'ch06-q0260', 'ch06-q0262',
    ],
  },

  // =========================================================================
  // 06-04: Concurrent, Concurrent Processes (34 PDF Qs: ch06-q0265 .. ch06-q0298)
  // Split into 2 powerhouse topics:
  //   th-06-04-01: Synchronization, Critical Section, Peterson, Semaphores, Monitors, Classic IPC & Amdahl
  //   th-06-04-02: Deadlocks, Coffman's 4 Conditions, RAG, Prevention, Banker's Algorithm & Detection
  // =========================================================================
  {
    subChapterId: '06-04',
    topicId: 'th-06-04-01',
    title: 'Process Synchronization: Critical Section, Bernstein’s Conditions, Peterson’s Solution, Semaphores, Monitors & Classic IPC',
    summaryIntro:
      'When concurrent processes or threads share variables or buffers, arbitrary CPU interleaving creates Race Conditions. Solving the Critical Section Problem using Peterson’s Algorithm, Semaphores (`wait`/`signal`), Mutexes, and Monitors — plus mastering Producer-Consumer, Readers-Writers, Dining Philosophers, and Amdahl’s Law — forms the core of Operating System concurrency.',
    definitions: [
      {
        term: 'Race Condition & Critical Section',
        englishDefinition:
          'A Race Condition occurs when multiple concurrent processes access and manipulate shared data simultaneously so the final outcome depends on execution timing order. A **Critical Section** is the code segment accessing shared resources that must be executed atomically by at most one process at a time.',
        hinglishExplanation:
          'Agar do threads ek hi bank account mein ek saath `balance = balance + 100` chalayein aur interleaving ho jaye to paisa gaayab ho sakta hai — yahi Race Condition hai. Shared data ko touch karne wale code block ko Critical Section kehte hain.',
      },
      {
        term: 'Three Requirements of Critical Section Solution',
        englishDefinition:
          '(1) **Mutual Exclusion**: At most one process inside Critical Section at any instant. (2) **Progress**: Processes outside their critical section must NEVER block other processes from entering, and selection cannot be postponed indefinitely. (3) **Bounded Waiting**: A finite upper bound exists on how many times other processes can enter after a process requests entry (no starvation).',
        hinglishExplanation:
          'Har valid Critical Section solution ko 3 shartein poori karni hoti hain: Mutual Exclusion (ek waqt mein sirf ek), Progress (jo bahar hai woh dusre ko na roke), aur Bounded Waiting (kisi ko hamesha ke liye wait na karna pade).',
      },
      {
        term: 'Semaphore (Counting & Binary)',
        englishDefinition:
          'An integer synchronization variable `S` (invented by Edsger Dijkstra) accessed strictly through two indivisible (**atomic**) operations: `wait(S)` / `P(S)` (decrements `S` or blocks if `S <= 0`) and `signal(S)` / `V(S)` (increments `S` and wakes a waiting process). Binary semaphores take values `0` or `1` (mutual exclusion); Counting semaphores span arbitrary integers (managing `N` resource instances).',
        hinglishExplanation:
          'Semaphore ek special integer counter hai jis par sirf do atomic operations chalte hain: `wait(S)` (entry par lock lena / decrement) aur `signal(S)` (exit par lock chhodna / increment). Note: Semaphore aur Monitor na file hote hain na directory — yeh OS synchronization objects hain (ch06-q0095)!',
      },
      {
        term: 'Mutex & Monitor',
        englishDefinition:
          'A **Mutex** (Mutual Exclusion lock) is a locking mechanism with strict **ownership**: only the thread that acquires (`lock`) the mutex may release (`unlock`) it. A **Monitor** is a high-level language synchronization construct (ADT) encapsulating shared variables, mutually exclusive procedures, and **Condition Variables** (`wait`/`signal`), preventing programmer semaphore misuse.',
        hinglishExplanation:
          'Mutex ek chabi (key) hai jise wahi thread unlock kar sakta hai jisne lock kiya ho. Monitor ek smart room (class-like ADT) hai jiske andar compiler khud guarantee deta hai ki ek samay mein sirf ek process active rahega.',
      },
    ],
    detailedContent: `### Bernstein’s Conditions for Safe Concurrent Execution (ch06-q0270)
Two processes \`P_i\` and \`P_j\` with Read sets \`R(P_i), R(P_j)\` and Write sets \`W(P_i), W(P_j)\` can safely run in parallel WITHOUT race conditions if and only if ALL THREE hold:
1. \`R(P_i) ∩ W(P_j) = Φ\` (No Read-After-Write conflict)
2. \`W(P_i) ∩ R(P_j) = Φ\` (No Write-After-Read conflict)
3. \`W(P_i) ∩ W(P_j) = Φ\` (No Write-After-Write conflict)
- **Classic Exam Trap (ch06-q0270)**: **\`R(P_i) ∩ R(P_j) = Φ\` is NOT required!** Concurrent reads of the same variable NEVER conflict!

### Peterson’s Solution (2-Process Pure Software Solution, ch06-q0297)
- Designed strictly for **maximum 2 processes** (\`P0\` and \`P1\`) sharing \`boolean flag[2]\` and \`int turn\`.
- Satisfies ALL THREE requirements: Mutual Exclusion, Progress, AND Bounded Waiting! (Uses spinlock / busy waiting.)

### Semaphores: Busy Waiting (Spinlock) vs Blocking Implementation (ch06-q0077, ch06-q0288)
- Classic spinlock definitions (ch06-q0288):
  - \`wait(S) { while (S <= 0); S--; }\`
  - \`signal(S) { S++; }\`
- **Busy Waiting** wastes CPU cycles looping continuously — undesirable on single-core systems (ch06-q0077)! Modern OS semaphores replace the \`while\` spin with a **Waiting Queue** (\`block()\` / \`wakeup()\`) so waiting processes sleep without burning CPU.
- **Indivisibility (Atomicity, ch06-q0129)**: An atomic operation means the processor **cannot be preempted** midway through it (implemented using hardware \`TestAndSet\` or \`CompareAndSwap\`).
- **Negative Semaphore Value Rule**: If a counting semaphore with blocking queue starts at \`1\`, and 3 processes call \`wait()\`, its value becomes \`-2\` (meaning **2 processes are blocked** in its waiting queue)!

### Three Classic Synchronization Problems
1. **Bounded-Buffer (Producer–Consumer) Problem (ch06-q0125)**: Uses 3 semaphores: \`mutex = 1\` (buffer mutual exclusion), \`empty = N\` (free slots), \`full = 0\` (filled slots). Producer calls \`wait(empty); wait(mutex); ... signal(mutex); signal(full);\`. *(Swapping \`wait(empty)\` and \`wait(mutex)\` causes DEADLOCK!)*
2. **Readers–Writers Problem**: Multiple readers may read simultaneously, but a writer needs exclusive access (uses \`rw_mutex = 1\`, \`mutex = 1\`, \`read_count = 0\`). First readers-writers prefers readers (writers may starve).
3. **Dining Philosophers Problem**: 5 philosophers, 5 chopsticks — picking left then right simultaneously causes **Circular Wait Deadlock**! Solutions: allow at most 4 seated, pick both chopsticks atomically, or asymmetric order (odd picks left-first, even picks right-first).

### Amdahl’s Law for Parallel Speedup (ch06-q0113, ch06-q0296)
If fraction \`P\` of a program is parallelizable and \`(1 - P)\` is strictly serial, running on \`N\` processors gives maximum theoretical speedup:
\`Speedup(N) = 1 / [ (1 - P) + (P / N) ]\`
Even with infinite processors (\`N -> ∞\`), speedup is bounded by \`1 / (1 - P)\`!`,
    keyPoints: [
      'Critical Section requires 3 properties: Mutual Exclusion, Progress (processes outside CS cannot block others!), Bounded Waiting (ch06-q0096, ch06-q0271).',
      'Bernstein’s Conditions do NOT require `R(Pi) ∩ R(Pj) = Φ` — simultaneous reads are completely safe (ch06-q0270).',
      'Peterson’s Solution works for a maximum of 2 processes (ch06-q0297).',
      'Semaphore atomic operations are `wait()` (P) and `signal()` (V); Semaphores solve Mutual Exclusion & Synchronization (ch06-q0111, ch06-q0175, ch06-q0266, ch06-q0293).',
      'Bounded-Buffer problem is also known as Producer–Consumer problem (ch06-q0125).',
      'Busy waiting is undesirable because it wastes CPU cycles (ch06-q0077).',
      'Amdahl’s Law: `Speedup = 1 / ((1 - P) + P/N)` (ch06-q0113, ch06-q0296).',
    ],
    formulas: [
      {
        name: 'Amdahl’s Law (Parallel Speedup)',
        formula: 'Speedup = 1 / ( (1 - P) + P / N )',
        variables: 'P = parallelizable fraction (0..1), (1 - P) = serial fraction, N = number of processors',
        derivationOrNote: 'Directly tested in ch06-q0296 and ch06-q0113!',
        example: 'If serial fraction (1 - P) = 0.25 and P = 0.75 on N = 16 processors: Speedup = 1 / (0.25 + 0.75/16) = 1 / 0.2969 ≈ 3.37 (max speedup as N->∞ is 1/0.25 = 4).',
      },
      {
        name: 'Semaphore Final Value Formula',
        formula: 'S_final = S_init - (# of wait/P ops) + (# of signal/V ops)',
        variables: 'S_init = initial semaphore count',
        derivationOrNote: 'If S_final < 0, |S_final| equals the number of processes currently blocked waiting on S.',
        example: 'If S_init = 7, after 20 P-ops and 15 V-ops -> S_final = 7 - 20 + 15 = 2.',
      },
    ],
    codeSnippets: [
      {
        title: 'Producer-Consumer Synchronization with Semaphores (C Pseudocode)',
        language: 'c',
        code: `// Shared: buffer[N]; semaphores: mutex = 1, empty = N, full = 0
void producer(int item) {
    wait(&empty);         // MUST acquire resource slot BEFORE mutex!
    wait(&mutex);
    insert_item(item);    // Critical Section
    signal(&mutex);
    signal(&full);
}

void consumer() {
    wait(&full);          // MUST check available item BEFORE mutex!
    wait(&mutex);
    int item = remove_item(); // Critical Section
    signal(&mutex);
    signal(&empty);
}`,
        explanation:
          'Acquiring `empty`/`full` BEFORE `mutex` is essential: if Producer locked `mutex` first while the buffer was full, Consumer could never enter to free a slot — causing instant Deadlock!',
      },
    ],
    commonMisconceptions: [
      'Trap: "Binary Semaphore and Mutex are 100% identical." Subtle difference: A **Mutex** has thread ownership (only the locker can unlock it), whereas ANY process can call `signal()` on a **Binary Semaphore** (useful for signaling/ordering between threads!).',
      'Trap: "Belady’s Anomaly is a synchronization problem." FALSE (ch06-q0290) — Belady’s Anomaly belongs to Page Replacement (Memory Management), NOT Process Synchronization!',
    ],
    examTips: [
      'ch06-q0288: Memorize `wait(S) { while(S <= 0); S--; }` and `signal(S) { S++; }`.',
      'ch06-q0116: Trace semaphore values step-by-step — if initial `S = 1`, P1 calls `wait(S)` (`S=0`), and P2/P3 wait while P1 holds CS, watch exact question phrasing for final `S`!',
    ],
    realWorldApplications: [
      'POSIX `pthread_mutex_t`, `sem_wait`/`sem_post`, Java `synchronized` monitors, and database row locks implement these exact concurrency primitives.',
    ],
    connectionsToOtherTopics: [
      'Improper lock ordering in synchronization directly causes Deadlocks — covered in full depth in th-06-04-02!',
    ],
    pdfQuestionIds: [
      'ch06-q0062', 'ch06-q0077', 'ch06-q0095', 'ch06-q0096', 'ch06-q0111', 'ch06-q0113',
      'ch06-q0114', 'ch06-q0116', 'ch06-q0125', 'ch06-q0129', 'ch06-q0175', 'ch06-q0177',
      'ch06-q0184', 'ch06-q0186', 'ch06-q0265', 'ch06-q0266', 'ch06-q0268', 'ch06-q0270',
      'ch06-q0271', 'ch06-q0274', 'ch06-q0280', 'ch06-q0283', 'ch06-q0284', 'ch06-q0288',
      'ch06-q0290', 'ch06-q0292', 'ch06-q0293', 'ch06-q0294', 'ch06-q0295', 'ch06-q0296',
      'ch06-q0297', 'ch06-q0298',
    ],
  },
  {
    subChapterId: '06-04',
    topicId: 'th-06-04-02',
    title: 'Deadlocks: Coffman’s 4 Conditions, Resource Allocation Graph (RAG), Prevention, Banker’s Algorithm & Detection',
    summaryIntro:
      'A Deadlock is a permanent standstill where a set of processes each hold at least one resource while waiting indefinitely for resources held by others in the set. Mastering Coffman’s 4 necessary conditions, RAG cycle rules, minimum-resource formulas, and Banker’s Algorithm safety & request numericals guarantees full marks on every deadlock question.',
    definitions: [
      {
        term: 'Deadlock & Coffman’s 4 Necessary Conditions',
        englishDefinition:
          'A deadlock can arise ONLY if ALL FOUR Coffman conditions hold simultaneously: (1) **Mutual Exclusion** (at least one resource is non-sharable), (2) **Hold and Wait** (process holds ≥1 resource while waiting for another), (3) **No Preemption** (resources cannot be forcibly taken away), and (4) **Circular Wait** (closed chain P0 -> P1 -> ... -> Pn -> P0).',
        hinglishExplanation:
          'Deadlock tabhi hoga jab charon shartein ek saath lagoo hon: Mutual Exclusion (non-sharable resource), Hold & Wait (ek pakad ke dusre ka wait), No Preemption (zabardasti chheen nahi sakte), aur Circular Wait (gol chakkar mein ek dusre ka wait). Yaad rakho: "Preemption" deadlock ki condition NAHI hai, balki "NO Preemption" hai!',
      },
      {
        term: 'Resource Allocation Graph (RAG) & Wait-For Graph (WFG)',
        englishDefinition:
          'A directed graph with Process vertices `P` (circles) and Resource vertices `R` (rectangles with dots for instances), Request edges (`P -> R`), and Assignment edges (`R -> P`). A **Wait-For Graph** collapses single-instance resource nodes to show `Pi -> Pj` directly (widely used in DBMS deadlock detection, ch06-q0276).',
        hinglishExplanation:
          'RAG ek visual graph hai jo dikhata hai kaun sa process kis resource ko pakde hue hai (`R -> P`) aur kiske liye wait kar raha hai (`P -> R`). Single-instance resources mein Cycle = PAKKA Deadlock; Multi-instance resources mein Cycle sirf *warning* hai — deadlock ho bhi sakta hai aur nahi bhi (ch06-q0272)!',
      },
      {
        term: 'Banker’s Algorithm (Deadlock Avoidance)',
        englishDefinition:
          'Edsger Dijkstra’s deadlock avoidance algorithm for systems with **multiple instances** of each resource type. Before granting any request, it dynamically inspects the resource-allocation state (`Allocation`, `Max`, `Need = Max - Allocation`, `Available`) to guarantee a **Safe Sequence** exists where every process can finish.',
        hinglishExplanation:
          'Banker’s Algorithm ek samajhdaar bank manager ki tarah kaam karta hai: loan (resource) dene se pehle check karta hai ki kya system Safe State mein rahega (kya koi Safe Sequence hai jisme sabhi processes apna kaam poora karke resources wapas kar sakein).',
      },
    ],
    detailedContent: `### Four Strategies for Handling Deadlocks
1. **Deadlock Ignorance (Ostrich Algorithm)**: Pretend deadlocks never happen (used by UNIX, Linux, Windows because deadlocks are rare and avoidance overhead is expensive!).
2. **Deadlock Prevention**: Design the system so at least ONE of Coffman’s 4 conditions can NEVER hold:
   - *Break Mutual Exclusion*: Impossible for intrinsically non-sharable resources (printer, write-lock); works only via spooling/read-only sharing.
   - *Break Hold & Wait*: Request ALL required resources upfront before starting, OR release all held resources before requesting new ones. *(Note ch06-q0289: "Never request a resource after releasing any resource" is a valid 2PL-style discipline, whereas allowing uncontrolled partial holds fails!)*
   - *Break No Preemption*: If a process holding resources requests an unavailable one, forcibly preempt/release its currently held resources.
   - *Break Circular Wait*: Impose a strict total numerical ordering on all resource types (\`F(R1) < F(R2) < ...\`) and force processes to request resources strictly in **increasing order** — the most practical prevention method!
3. **Deadlock Avoidance (Banker’s Algorithm)**: Requires advance knowledge of each process’s **Maximum** claim.
   - Every **Safe State** is guaranteed deadlock-free.
   - An **Unsafe State** does **NOT** necessarily mean deadlock has already occurred — it means deadlock *might* occur depending on future requests! (Deadlock ⊂ Unsafe.)
4. **Deadlock Detection & Recovery**: Let deadlocks occur, detect periodically (Wait-For Graph for single instance; Banker-like matrix check for multiple instances), then recover via process termination or resource preemption/rollback.

### RAG Cycle Golden Rule (ch06-q0272, ch06-q0273)
- **No cycle in RAG** -> Guaranteed **NO Deadlock**.
- **Cycle + Single instance of every resource** -> Necessary AND Sufficient -> **DEFINITE Deadlock**!
- **Cycle + Multiple instances per resource** -> Necessary, NOT Sufficient -> **MAY or MAY NOT be Deadlock** (if another process outside the cycle holds an instance and finishes, it breaks the cycle!).

### Pigeonhole Deadlock-Free Resource Formulas (Guaranteed Numericals! ch06-q0049, ch06-q0278, ch06-q0287)
Suppose \`n\` processes compete for identical instances of resource \`R\`, where process \`i\` has maximum need \`M_i\`:
- **Minimum total units \`R_min\` to GUARANTEE no deadlock**:
  - Worst case: every process holds \`M_i - 1\` units (1 short of finishing!). Giving just **1 extra unit** breaks the tie so one process finishes and releases all its units!
  - **\`R_min = Σ (M_i - 1) + 1\`**. If all \`n\` processes need \`k\` units each: **\`R_min = n(k - 1) + 1\`**!
- **Maximum processes \`n_max\` guaranteed deadlock-free given \`R\` total units (each needing \`k\`)**:
  - Solve \`n(k - 1) + 1 <= R\` -> **\`n_max = floor((R - 1) / (k - 1))\`**!
  - Check \`ch06-q0278\`: \`R = 6\` tape drives, \`k = 2\` -> \`n_max = (6 - 1)/(2 - 1) = 5\`!
  - Check \`ch06-q0049\`: \`n = 3\` processes, \`k = 2\` -> \`R_min = 3(2 - 1) + 1 = 4\`!`,
    keyPoints: [
      'Coffman’s 4 necessary conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait ("Preemption" is NOT a deadlock condition, ch06-q0282, ch06-q0291!).',
      'RAG Cycle: Single-instance = definite deadlock; Multi-instance = cycle may exist with NO deadlock (ch06-q0272, ch06-q0273).',
      'Banker’s Algorithm is a Deadlock AVOIDANCE algorithm for multi-instance resources (ch06-q0069, ch06-q0275, ch06-q0279).',
      'Wait-For Graph is used for Deadlock DETECTION (ch06-q0276).',
      'Minimum resources for deadlock freedom: `R_min = Σ(M_i - 1) + 1 = n(k - 1) + 1` (ch06-q0049).',
      'Maximum processes for deadlock freedom: `n_max = floor((R - 1) / (k - 1))` (ch06-q0278).',
      'Need Matrix = Max Matrix - Allocation Matrix; Safe State guarantees no deadlock, Unsafe State does NOT guarantee deadlock.',
    ],
    formulas: [
      {
        name: 'Minimum Resources for Guaranteed Deadlock Freedom',
        formula: 'R_min = Σ (M_i - 1) + 1   [or n(k - 1) + 1 when all M_i = k]',
        variables: 'n = number of processes, M_i = max resource need of process i',
        derivationOrNote: 'Pigeonhole principle: worst deadlock-prone allocation gives each process (M_i - 1); adding +1 ensures at least one completes.',
        example: 'ch06-q0049: 3 processes each needing 2 units -> R_min = 3(2 - 1) + 1 = 4 units.',
      },
      {
        name: 'Banker’s Algorithm Need Matrix & Safety Test',
        formula: 'Need[i][j] = Max[i][j] - Allocation[i][j] ;  Safe step: Need[i] <= Work -> Work = Work + Allocation[i]',
        variables: 'Work initialized to Available vector',
        derivationOrNote: 'If all `n` processes can be marked Finished, the state is SAFE and the order forms a Safe Sequence.',
      },
    ],
    tables: [
      {
        title: 'Deadlock Handling Approaches Compared',
        headers: ['Approach', 'Mechanism', 'Key Example / Tool', 'Overhead'],
        rows: [
          ['Prevention', 'Invalidate ≥1 Coffman condition statically', 'Ordered resource requests (breaks Circular Wait)', 'Low runtime, lowers utilization'],
          ['Avoidance', 'Check safe state dynamically before granting', 'Banker’s Algorithm (`Need <= Work`)', 'Moderate (`O(m·n²)`), requires Max upfront'],
          ['Detection & Recovery', 'Allow deadlock, detect periodically & recover', 'Wait-For Graph / Detection Matrix', 'Periodic scan + rollback cost'],
          ['Ignorance (Ostrich)', 'Do nothing; reboot/kill manually if hung', 'Linux, Windows, macOS', 'Zero runtime overhead'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Banker’s Algorithm Safety Sequence Check (ch06-q0286)',
        problem:
          'A system has 12 instances of resource R and 4 processes: P1(Max=10, Alloc=5), P2(Max=4, Alloc=2), P3(Max=9, Alloc=2), P4(Max=4, Alloc=1) [Total Allocated = 10, so Available = 12 - 10 = 2]. Check if the system is in a Safe State and find a Safe Sequence.',
        steps: [
          'Step 1 (Compute Need = Max - Alloc): Need(P1)=5, Need(P2)=2, Need(P3)=7, Need(P4)=3. Work = Available = 2.',
          'Step 2: Which process has Need <= Work (2)? Only P2 (Need=2 <= 2)! Run P2 -> Work = 2 + Alloc(P2) = 2 + 2 = 4.',
          'Step 3: With Work = 4, P4 (Need=3 <= 4) can run! Run P4 -> Work = 4 + Alloc(P4) = 4 + 1 = 5.',
          'Step 4: With Work = 5, P1 (Need=5 <= 5) can run! Run P1 -> Work = 5 + Alloc(P1) = 5 + 5 = 10.',
          'Step 5: With Work = 10, P3 (Need=7 <= 10) can run! Run P3 -> Work = 10 + 2 = 12. All finished!',
        ],
        finalAnswer: 'YES, Safe State! Safe Sequence: `<P2, P4, P1, P3>`.',
      },
    ],
    commonMisconceptions: [
      'Trap: "An Unsafe State means the system is already in Deadlock." FALSE! Deadlock is a *strict subset* of Unsafe states — an unsafe state merely means the OS can no longer *guarantee* deadlock avoidance if processes claim their remaining max needs.',
      'Trap: "Cycle in RAG always means Deadlock." FALSE (ch06-q0272)! True ONLY when every resource type in the cycle has a SINGLE instance.',
    ],
    examTips: [
      'ch06-q0278: 6 tape drives, each process needs 2 -> max `n` = `(6 - 1)/(2 - 1) = 5`. (Verify ch06-q0287 carefully: if each process needs 3 drives with 7 total -> `floor((7-1)/(3-1)) = 3`! Always plug exact `R` and `k` into `n(k-1) + 1 <= R`!)',
      'In Banker’s Resource Request questions (ch06-q0269): Tentatively grant request (`Avail -= Req`, `Alloc += Req`, `Need -= Req`) and run Safety Algorithm; ONLY grant if a safe sequence still exists!',
    ],
    realWorldApplications: [
      'Database engines (PostgreSQL, MySQL InnoDB) run periodic Wait-For Graph deadlock detectors on row locks and automatically roll back the cheapest victim transaction.',
    ],
    connectionsToOtherTopics: [
      'Completes Process/Concurrency management; next up is File & Secondary Storage Management (06-05).',
    ],
    pdfQuestionIds: [
      'ch06-q0049', 'ch06-q0063', 'ch06-q0069', 'ch06-q0267', 'ch06-q0269', 'ch06-q0272',
      'ch06-q0273', 'ch06-q0275', 'ch06-q0276', 'ch06-q0277', 'ch06-q0278', 'ch06-q0279',
      'ch06-q0281', 'ch06-q0282', 'ch06-q0285', 'ch06-q0286', 'ch06-q0287', 'ch06-q0289',
      'ch06-q0291',
    ],
  },

  // =========================================================================
  // 06-05: File and Secondary Storage Management (25 PDF Qs: ch06-q0299 .. ch06-q0323)
  // Split into 2 thorough topics:
  //   th-06-05-01: File Systems, Directory Structures, Allocation Methods, FAT/NTFS, Free Space & Spooling
  //   th-06-05-02: Disk Geometry, Seek/Rotational Time, Disk Scheduling (FCFS..C-LOOK) & RAID Levels
  // =========================================================================
  {
    subChapterId: '06-05',
    topicId: 'th-06-05-01',
    title: 'File Systems: Access Methods, Directories, Allocation (Contiguous/Linked/Indexed), FAT/NTFS, Free Space & Spooling',
    summaryIntro:
      'The File System abstracts raw disk sectors into human-friendly named files organized inside hierarchical directories. Understanding File Control Blocks, open-file tables, Contiguous vs Linked vs Indexed allocation, Free-Space tracking, FAT32/NTFS formatting, Buffer Cache, and Spooling covers every File Management concept in Chapter 06.',
    definitions: [
      {
        term: 'File, File Control Block (FCB) & Volume Control Block (VCB)',
        englishDefinition:
          'A File is a named collection of related information stored on secondary storage. Its metadata (permissions, size, timestamps, data-block pointers) lives in an **FCB** (called an **Inode** in UNIX). A **Volume Control Block** (Superblock in UNIX / Master File Table header in NTFS) stores partition-level metadata such as total blocks, free block count, and block size.',
        hinglishExplanation:
          'Jaise process ka metadata PCB mein hota hai, waise hi har file ka metadata FCB (ya UNIX mein Inode) mein hota hai, aur poore disk partition ki details (total blocks, free blocks) Volume Control Block (Superblock) mein hoti hain (ch06-q0314)!',
      },
      {
        term: 'Absolute Path vs Relative Path & Links',
        englishDefinition:
          'An **Absolute Path** begins at the root directory (`/`) and lists every directory down to the target file (ch06-q0057). A **Relative Path** begins from the current working directory. **Links** (Hard or Symbolic) allow a single file or directory to appear in multiple locations of a Linux/UNIX directory tree (ch06-q0318).',
        hinglishExplanation:
          'Root (`/`) se shuru hone wala poora address Absolute Path hai (jaise `/home/ram/notes.txt`). Current folder se shuru hone wala Relative Path hai. Links ki madad se ek hi file Linux tree mein kai jagah dikhai de sakti hai.',
      },
      {
        term: 'Spooling (Simultaneous Peripheral Operations On-Line)',
        englishDefinition:
          'A buffering technique where output destined for a slow, exclusive peripheral (such as a printer) is NOT sent directly to the device, but instead written to a reserved high-speed disk area (spool queue) so the CPU and application proceed immediately while a background daemon feeds the printer.',
        hinglishExplanation:
          'Printer bahut slow hota hai. Agar CPU printer ka wait karega to time waste hoga! Isliye OS print output ko pehle fast hard disk ke reserved area mein dump kar deta hai (Spooling), aur printer aaram se wahan se print karta rehta hai (ch06-q0319)!',
      },
      {
        term: 'Master File & ISAM',
        englishDefinition:
          'A **Master File** is a permanent/perpetual file holding core long-lived business records updated periodically by Transaction files (ch06-q0300). **ISAM** stands for **Indexed Sequential Access Method** — storing sorted sequential records accompanied by an index for rapid direct lookup (ch06-q0303).',
        hinglishExplanation:
          'Bank ke sabhi customers ka permanent record Master File kehlata hai. ISAM (Indexed Sequential Access Method) sequential aur direct dono access ka best combination deta hai.',
      },
    ],
    detailedContent: `### File Operations & Open-File Table Nuances
- **\`open()\` and \`close()\` (ch06-q0052)**: Manipulate the system-wide Open-File Table’s **\`open-count\`** (tracks how many processes currently have the file open; entry removed when count hits 0).
- **File Seek / Repositioning (\`lseek()\` / \`fseek()\`, ch06-q0313)**: Simply updates the current file-offset pointer in memory — **involves NO actual disk I/O**!
- **Buffer Cache (ch06-q0047)**: Reserves RAM to store copies of frequently accessed disk blocks/files, slashing slow disk I/O.
- **Formatting & File Systems (ch06-q0321, ch06-q0323)**: **FAT** = **File Allocation Table** (stores linked chains of clusters & file entries, ch06-q0316); **FAT32** & **NTFS** (Windows journaling file system with ACL security, encryption, compression) are created during disk **Formatting**. Note: **\`.BAT\`** is the file extension for Windows/DOS **Batch files** (ch06-q0317).

### Five Directory Structures
1. **Single-Level Directory**: All files in one folder — naming collisions across users!
2. **Two-Level Directory**: Separate User File Directory (UFD) per user under a Master File Directory (MFD) — eliminates cross-user name clashes, no grouping within user.
3. **Tree-Structured Directory**: Arbitrary subdirectories with absolute/relative paths (standard hierarchy).
4. **Acyclic-Graph Directory**: Allows shared files/subdirectories via Hard/Symbolic Links without loops.
5. **General-Graph Directory**: Allows cycles (requires garbage collection / cycle detection to avoid infinite traversal!).

### File Disk Block Allocation Methods (MAJOR EXAM TOPIC!)
1. **Contiguous Allocation**: File occupies consecutive disk blocks \`[start, start + length - 1]\`.
   - *Pros*: Fastest sequential AND direct access (\`O(1)\`).
   - *Cons*: Suffers from **External Fragmentation**, **Internal Fragmentation** in last block (ch06-q0251!), and hard to grow files.
2. **Linked Allocation**: Each block holds data + pointer to next block (FAT caches all pointers in RAM!).
   - *Pros*: Zero external fragmentation; **insertion and deletion of blocks is very easy** (just adjust pointers, ch06-q0309!).
   - *Cons*: Slow random/direct access (\`O(n)\` pointer chasing), pointer space overhead, broken pointer corrupts rest of file.
3. **Indexed (Grouped) Allocation**: A dedicated **Index Block** holds an array of pointers to all data blocks of the file (extended in UNIX via multi-level **Inodes**, ch06-q0376!).
   - *Pros (ch06-q0322)*: Supports BOTH sequential and direct (\`O(1)\`) access, zero external fragmentation, entire data block holds pure data.
   - *Cons*: Index block overhead for tiny files; max file size bounded unless multi-level indexing is used.
   - **Disk I/O Count Tip (ch06-q0126)**: If FCB and Index Block are ALREADY in RAM, inserting/reading a block in indexed allocation takes only **1 disk I/O** (just the data block itself)!

### Free-Space Management Techniques
- **Bit Vector (Bitmap)**: 1 bit per disk block (\`1\` = free, \`0\` = allocated); hardware bit-scan instructions find contiguous free runs fast.
- **Linked Free List**: Free blocks linked together (no wasted RAM, slow to find contiguous runs).
- **Grouping**: First free block stores addresses of \`n - 1\` free blocks + pointer to next index block (used in UNIX **Superblock**, ch06-q0343!).
- **Counting**: Stores \`(starting_free_block, run_length)\` pairs — super compact when blocks are freed contiguously.
- **Checkpointing (ch06-q0310)**: Periodically flushes dirty buffers & records a consistent recovery snapshot to limit log replay volume after crashes.`,
    keyPoints: [
      'FAT stands for File Allocation Table; NTFS and FAT32 relate to disk Formatting (ch06-q0026, ch06-q0321, ch06-q0323).',
      'Repositioning within a file ("File Seek") involves NO actual disk I/O (ch06-q0313).',
      '`open()` and `close()` manipulate the `open-count` in the open-file table (ch06-q0052).',
      'Volume Control Block contains partition metadata like number of blocks in the partition (ch06-q0314).',
      'Linked allocation makes block insertion/deletion easy; Indexed allocation supports BOTH sequential and direct access with no external fragmentation (ch06-q0309, ch06-q0322).',
      'Spooling dumps slow printer output onto a reserved disk area so CPU does not stall (ch06-q0319).',
      'Buffer Cache stores copies of frequently used files/blocks in RAM (ch06-q0047).',
    ],
    tables: [
      {
        title: 'File Allocation Methods Comparison',
        headers: ['Method', 'Sequential Access', 'Direct / Random Access', 'External Frag?', 'File Growth & Insertion'],
        rows: [
          ['Contiguous', 'Fastest', 'Fastest O(1)', 'YES', 'Difficult (may require copying entire file)'],
          ['Linked (e.g. FAT)', 'Fast', 'Slow O(n) (better in RAM FAT)', 'NO', 'Very easy (pointer update, ch06-q0309)'],
          ['Indexed / UNIX Inode', 'Fast', 'Fast O(1)', 'NO', 'Easy up to max index limit (multi-level scales to TB)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Trap: "Contiguous allocation has zero internal fragmentation." FALSE (ch06-q0251) — because disk space is allocated in whole blocks/clusters, the last block of a file still has internal fragmentation!',
      'Trap: "Direct file organization (hashing) means every collision always causes overflow." FALSE (ch06-q0307) — in multi-record buckets, a collision only overflows if the bucket is already full!',
    ],
    examTips: [
      'ch06-q0303: ISAM = Indexed Sequential Access Method; ch06-q0300: Perpetual business file = Master File; ch06-q0317: Batch file extension = `.BAT`.',
      'ch06-q0318: Making a file/directory visible in multiple parts of Linux tree = Links.',
    ],
    realWorldApplications: [
      'Linux `ext4`, macOS `APFS`, and Windows `NTFS` combine extent-based / indexed allocation with journaling and checkpoints so sudden power loss never corrupts file trees.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to physical Disk Geometry, Disk Scheduling Algorithms & RAID in th-06-05-02, and UNIX Inodes in 06-06.',
    ],
    pdfQuestionIds: [
      'ch06-q0052', 'ch06-q0057', 'ch06-q0126', 'ch06-q0251', 'ch06-q0299', 'ch06-q0300',
      'ch06-q0301', 'ch06-q0302', 'ch06-q0303', 'ch06-q0307', 'ch06-q0309', 'ch06-q0310',
      'ch06-q0313', 'ch06-q0314', 'ch06-q0315', 'ch06-q0316', 'ch06-q0317', 'ch06-q0318',
      'ch06-q0319', 'ch06-q0320', 'ch06-q0321', 'ch06-q0322', 'ch06-q0323',
    ],
  },
  {
    subChapterId: '06-05',
    topicId: 'th-06-05-02',
    title: 'Secondary Storage: Disk Geometry, Seek/Rotational Latency, Disk Scheduling (FCFS..C-LOOK) & RAID Levels',
    summaryIntro:
      'Mechanical hard disks remain orders of magnitude slower than RAM because moving the physical read/write arm (Seek Time) dominates access latency. Disk Scheduling algorithms reorder queued I/O requests to slash total head movement, while RAID arrays combine multiple disks for speed (Striping) and fault tolerance (Mirroring & Parity).',
    definitions: [
      {
        term: 'Disk Geometry (Surfaces, Cylinders, Tracks, Sectors)',
        englishDefinition:
          'A hard disk consists of rotating magnetic platters (each with up to 2 recording Surfaces), concentric circular **Tracks** on each surface, vertical stacks of matching tracks across all surfaces forming a **Cylinder**, and fixed-size arcs along a track called **Sectors** (typically 512 B or 4 KB).',
        hinglishExplanation:
          'Hard disk mein kai gol plates (platters/surfaces) hoti hain, har surface par gol rings (Tracks) aur har track ke tukde (Sectors) hote hain. Upar se neeche same radius wale saare tracks milkar ek Cylinder banate hain (ch06-q0304).',
      },
      {
        term: 'Seek Time, Rotational Latency & Transfer Time',
        englishDefinition:
          '**Seek Time** is the time to move the disk arm radially to the target track/cylinder (dominant cost, ch06-q0048). **Rotational Latency** is the waiting time for the desired sector to spin under the head (average = half a revolution = `1 / (2 × RPS)`). **Transfer Time** = `Bytes / Transfer Rate`.',
        hinglishExplanation:
          'Read/write head ko sahi track (cylinder) par le jaane ka time = Seek Time. Sahi sector ke ghoom kar head ke neeche aane ka time = Rotational Latency (average = aadha chakkar). Data read/write hone ka time = Transfer Time.',
      },
      {
        term: 'RAID (Redundant Array of Independent / Inexpensive Disks)',
        englishDefinition:
          'A storage virtualization technology combining multiple physical drives into one logical unit to improve throughput via **Striping** and/or reliability via **Mirroring** or **Parity** (ch06-q0056, ch06-q0082).',
        hinglishExplanation:
          'Ek se zyada hard disks ko milakar speed badhana (Striping) ya data loss se bachana (Mirroring/Parity) RAID kehlata hai. Mirroring (RAID 1) sabse aasaan par sabse mehenga backup tareeka hai jisme har disk ki exact copy banti hai.',
      },
    ],
    detailedContent: `### Disk Capacity & Sector Addressing Formula (ch06-q0215)
- **Total Disk Capacity** = \`Surfaces × Tracks/Surface × Sectors/Track × Bytes/Sector\`.
- **Total Sectors** = \`Surfaces × Tracks/Surface × Sectors/Track\`; bits to uniquely identify any sector = \`ceil(log2(Total Sectors))\`.
- **Sector Interleaving (ch06-q0308)**: Performed by the **Operating System** / disk controller by spacing logically consecutive sectors physically apart so the controller finishes processing sector \`k\` just as sector \`k+1\` arrives under the head!

### Six Disk Scheduling Algorithms (MASTER EVERY ONE!)
1. **FCFS (First-Come, First-Served)**: Serves requests in exact arrival order. Fair, zero starvation, but wild back-and-forth head swings (high seek time!).
2. **SSTF (Shortest Seek Time First)**: Always moves to the pending request closest to the current head position. Much lower total seek than FCFS, but can cause **starvation** for distant outer/inner tracks!
3. **SCAN (Elevator Algorithm, ch06-q0108)**: Head sweeps from current position all the way to ONE **end of the disk (0 or max cylinder)**, serving requests along the way, then reverses direction back to the other end! Zero starvation.
4. **C-SCAN (Circular SCAN)**: Sweeps to one end serving requests, then **jumps back to the starting end (0)** without serving on the return trip, providing **more uniform wait time** than SCAN.
5. **LOOK**: Smart version of SCAN — goes only as far as the **last request** in the current direction (does NOT travel unnecessarily to empty disk boundary 0 or 199!), then reverses.
6. **C-LOOK (ch06-q0261)**: Smart version of C-SCAN — sweeps to the highest pending request, jumps directly back to the lowest pending request without touching empty disk boundaries, and sweeps upward again!

### RAID Levels Quick Mastery
- **RAID 0 (Striping only)**: Splits blocks across N disks. Max performance & 100% capacity, **ZERO fault tolerance** (1 disk fails -> ALL data lost!).
- **RAID 1 (Mirroring, ch06-q0056)**: Exact duplicate of every disk. Simplest, most expensive (50% usable capacity), tolerates 1 disk failure per mirrored pair.
- **RAID 2**: Bit-level striping + Hamming Error-Correcting Code (ECC) disks (rarely used).
- **RAID 3**: Byte-level striping + 1 dedicated Parity disk.
- **RAID 4**: Block-level striping + 1 dedicated Parity disk (parity disk becomes write bottleneck!).
- **RAID 5 (Block Striping + Distributed Parity)**: Spreads parity evenly across all N disks (min 3 disks, usable capacity = \`(N-1)/N\`, tolerates **1 disk failure** — most popular balanced RAID!).
- **RAID 6 (Dual Distributed Parity)**: Min 4 disks, usable capacity = \`(N-2)/N\`, tolerates **2 simultaneous disk failures**.
- **RAID 10 (1+0)**: Stripe of Mirrors (min 4 disks) — blazing fast + high fault tolerance!`,
    keyPoints: [
      'A disk consists of Cylinders, Tracks, and Sectors; Seek Time positions head on target track/cylinder (ch06-q0048, ch06-q0304).',
      'Sector interleaving is performed by the Operating System (ch06-q0308).',
      'SCAN = Elevator algorithm moving end-to-end serving along the way; LOOK stops at last request; C-LOOK jumps directly from last request to lowest request (ch06-q0108, ch06-q0261).',
      'SSTF minimizes next seek but can cause starvation; SCAN/C-SCAN/LOOK prevent starvation.',
      'RAID = Redundant Array of Inexpensive/Independent Disks; Mirroring (RAID 1) is simplest but most expensive redundancy (ch06-q0056, ch06-q0082).',
      'RAID 0 has NO redundancy; RAID 5 uses distributed parity (survives 1 disk loss); RAID 6 uses dual parity (survives 2 disk losses).',
    ],
    formulas: [
      {
        name: 'Disk Capacity & Sector Address Bits',
        formula: 'Capacity = Surfaces × Tracks × Sectors × BytesPerSector ;  SectorBits = log2(Surfaces × Tracks × Sectors)',
        variables: 'All dimensions expressed as powers of 2 for crisp bit counts.',
        derivationOrNote: 'Directly tested in ch06-q0215!',
        example: 'ch06-q0215: 16 (2^4) surfaces × 128 (2^7) tracks × 256 (2^8) sectors × 512B (2^9) = 2^28 B = 256 MB! Total sectors = 2^(4+7+8) = 2^19 -> 19 bits!',
      },
      {
        name: 'Total Head Movement & Seek Time',
        formula: 'Total Movement = Σ |Track_{i} - Track_{i-1}| ;  Total Time = Total Movement × Time_per_cylinder',
        variables: 'Track_0 = initial disk head position',
        derivationOrNote: 'Always start from the GIVEN initial head position (never skip the first jump from initial head to first request!).',
        example: 'ch06-q0305/306: Multiply total cylinders traversed by per-cylinder seek time (e.g., 1 ms/cyl or 5 ms/cyl).',
      },
    ],
    tables: [
      {
        title: 'Comparison of RAID Levels',
        headers: ['RAID Level', 'Technique', 'Min Disks', 'Usable Capacity', 'Fault Tolerance'],
        rows: [
          ['RAID 0', 'Block Striping (no parity)', '2', '100% (N)', '0 disks (None!)'],
          ['RAID 1', 'Mirroring (full duplication)', '2', '50% (N/2)', '1 disk per pair'],
          ['RAID 3 / 4', 'Byte / Block Striping + 1 Dedicated Parity', '3', '(N-1)/N', '1 disk (parity bottleneck)'],
          ['RAID 5', 'Block Striping + Distributed Parity', '3', '(N-1)/N', '1 disk'],
          ['RAID 6', 'Block Striping + Dual Distributed Parity', '4', '(N-2)/N', '2 simultaneous disks'],
          ['RAID 10 (1+0)', 'Striped Mirrors', '4', '50% (N/2)', 'Up to 1 per mirrored pair'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'FCFS Disk Scheduling Head Movement Numerical (ch06-q0254)',
        problem:
          'A disk queue has requests at cylinders `98, 183, 37, 122, 14, 124, 65, 67`. The disk head starts at cylinder `53`. Calculate total head movement under (a) FCFS and (b) SSTF.',
        steps: [
          'Step 1 (FCFS): |98-53| + |183-98| + |37-183| + |122-37| + |14-122| + |124-14| + |65-124| + |67-65|',
          'Step 2 (FCFS sum): 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = **640 cylinders**!',
          'Step 3 (SSTF order from 53): 53 -> 65(12) -> 67(2) -> 37(30) -> 14(23) -> 98(84) -> 122(24) -> 124(2) -> 183(59).',
          'Step 4 (SSTF sum): 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = **236 cylinders** (huge 63% reduction over FCFS!).',
        ],
        finalAnswer: 'FCFS = `640` cylinders; SSTF = `236` cylinders.',
      },
    ],
    commonMisconceptions: [
      'Trap: "File allocation method has no effect on disk scheduling requests." FALSE (ch06-q0312) — contiguous files produce localized sequential track requests, while scattered linked files produce scattered disk requests!',
      'Trap: Confusing SCAN with LOOK: SCAN ALWAYS travels all the way to cylinder `0` or `max_cyl` before reversing; LOOK reverses immediately at the last pending request!',
    ],
    examTips: [
      'ch06-q0254 exact textbook Silberschatz numbers (`98, 183, 37, 122, 14, 124, 65, 67` from head `53`): memorize FCFS = `640`, SSTF = `236`!',
      'ch06-q0215: Compute total sectors as powers of 2 first — `16 × 128 × 256 = 2^4 × 2^7 × 2^8 = 2^19` -> instantly gives `19 bits` AND `2^19 × 2^9 = 2^28 = 256 MB`!',
    ],
    realWorldApplications: [
      'Modern NVMe SSDs have no moving mechanical heads (zero seek/rotational latency!), so Linux uses NOOP / `none` or `mq-deadline` I/O schedulers instead of SCAN/Elevator for SSDs.',
    ],
    connectionsToOtherTopics: [
      'Directly bridges into UNIX File System disk layout (Boot Block, Superblock, Inode List, Data Blocks) in 06-06!',
    ],
    pdfQuestionIds: [
      'ch06-q0048', 'ch06-q0056', 'ch06-q0082', 'ch06-q0106', 'ch06-q0108', 'ch06-q0215',
      'ch06-q0238', 'ch06-q0244', 'ch06-q0246', 'ch06-q0254', 'ch06-q0261', 'ch06-q0263',
      'ch06-q0304', 'ch06-q0305', 'ch06-q0306', 'ch06-q0308', 'ch06-q0312',
    ],
  },

  // =========================================================================
  // 06-06: UNIX & Shell Programming, Windows Programming (55 PDF Qs: ch06-q0324 .. ch06-q0378)
  // Split into 2 thorough topics:
  //   th-06-06-01: UNIX/Linux Architecture, Inode Math, Permissions (chmod), fork/exec/clone & Essential Commands
  //   th-06-06-02: Shell Scripting (Special Vars, Loops, Pipes, cron) & Windows OS Architecture / Win32 API / NTFS
  // =========================================================================
  {
    subChapterId: '06-06',
    topicId: 'th-06-06-01',
    title: 'UNIX/Linux Architecture, Inode File System, Permissions (`chmod`), Process Calls (`fork`/`clone`) & Essential Commands',
    summaryIntro:
      'UNIX and Linux (open-source OS) power the majority of the world’s servers, clouds, and supercomputers. Built on the philosophy "Everything is a File", UNIX combines a clean layered Kernel/Shell architecture, multi-level indexed Inodes, 9-bit `rwx` permissions, `fork()`/`exec()` process creation, and composable text-processing tools (`grep`, `awk`, `sed`, `wc`, `head`, `tail`, `sort`).',
    definitions: [
      {
        term: 'UNIX Architecture (Kernel, Shell, File System & Utilities)',
        englishDefinition:
          'UNIX is organized in concentric layers: Hardware at center, surrounded by the **Kernel** (process, memory, I/O, file system), surrounded by the **Shell** (command interpreter like `sh`, `bash`, `csh` that parses commands and invokes kernel syscalls), surrounded by user utilities/applications. Linux is an **open-source** UNIX-like OS (source code freely viewable, modifiable, redistributable — ch06-q0375, ch06-q0378).',
        hinglishExplanation:
          'UNIX/Linux mein sabse andar Kernel hota hai jo hardware chalata hai, aur uske bahar Shell hota hai jo aapke commands (jaise `ls`, `grep`) padh kar kernel tak pahunchata hai. Linux ek Open-Source OS hai jiska source code sabke liye khula hai.',
      },
      {
        term: 'UNIX File System Layout & Inode (Index Node)',
        englishDefinition:
          'Every UNIX file system partition has 4 regions: (1) **Boot Block**, (2) **Superblock** (filesystem size & **list of free disk blocks** — ch06-q0343), (3) **Inode List** (one Inode per file storing owner, permissions, size, timestamps, link count, and **Direct + Single/Double/Triple Indirect block pointers** — note: filename is stored in the Directory, NOT in the Inode!), and (4) **Data Blocks**.',
        hinglishExplanation:
          'UNIX disk ke 4 hisse hote hain: Boot Block, Superblock (free disk blocks ki list rakhta hai), Inode List (har file ka metadata aur multi-level block pointers — yaad rakho file ka NAAM Inode mein nahi balki Directory entry mein hota hai!), aur Data Blocks.',
      },
      {
        term: '`fork()`, `clone()`, `exec()`, `wait()` & Zombie Processes',
        englishDefinition:
          '`fork()` creates a new child process duplicating the parent address space (Copy-on-Write) and returns **0 to the child**, **child’s PID (>0) to the parent**, and `-1` on error (ch06-q0369). On `fork()`, **shared memory segments** and open file descriptors are shared (ch06-q0335). In Linux, **`clone()`** takes sharing flags to spawn either processes or threads (ch06-q0363). A **Zombie process** has finished execution (`exit`) but its exit status has not yet been collected by its parent via `wait()` (ch06-q0334).',
        hinglishExplanation:
          '`fork()` ek duplicate child process paida karta hai: child ko `0` milta hai aur parent ko child ka PID! Agar child finish ho jaye par parent ne `wait()` call karke uska exit status collect na kiya ho, to woh process table mein Zombie (defunct) bana rehta hai.',
      },
      {
        term: 'UNIX 9-Bit File Permissions (`rwx`) & `chmod`',
        englishDefinition:
          'Every UNIX file has 9 permission bits grouped into 3 triads: **Owner (u)**, **Group (g)**, and **Others (o)**, each having Read (`r=4`), Write (`w=2`), and Execute (`x=1`). Changed via `chmod` in octal (`chmod 755 file`) or symbolic (`chmod a+x file`, recursive `chmod -R a+x progs`) notation.',
        hinglishExplanation:
          '9 permission bits teen hisson mein bante hote hain: User (Owner), Group, aur Others. Har triad mein `r=4`, `w=2`, `x=1` hota hai. Jaise `755` = `rwxr-xr-x` (owner ko sab, group aur others ko sirf read+execute)!',
      },
    ],
    detailedContent: `### UNIX Kernel Process Structures, Signals & File Types
- **Process Table vs User Structure (\`u-area\`, ch06-q0342)**: The **Process Table** stays permanently in RAM (holds PID, state, **scheduling parameters**, signal mask) even when a process is swapped out; the **u-area** holds open file descriptors and kernel stack and can be swapped out with the process.
- **Signals (ch06-q0337)**: Software notifications delivered to processes. **CRITICAL EXAM RULE**: **\`SIGKILL\` (signal 9)** and \`SIGSTOP\` **CANNOT be caught, blocked, or ignored**! Claiming "KILL is a blockable signal" is **FALSE**!
- **UNIX File Types (ch06-q0338, ch06-q0351, ch06-q0356)**:
  1. Regular file (\`-\`),
  2. Directory (\`d\`),
  3. **Special / Device Files** — map physical hardware devices into filenames under \`/dev\`: Character special (\`c\`, e.g., keyboard/tty) and Block special (\`b\`, e.g., hard disk),
  4. Symbolic Link (\`l\`), Named Pipe/FIFO (\`p\`), Socket (\`s\`).
- **Standard Linux Directories (ch06-q0341, ch06-q0362)**:
  - \`/etc\` — System **configuration files** (\`/etc/passwd\` stores user account info & historically passwords; shadowed in \`/etc/shadow\`).
  - \`/dev\` — Device special files; \`/bin\` — Essential user binaries; \`/var\` — Logs/spool.
- **Low-Level UNIX File Syscalls (ch06-q0371, ch06-q0372)**:
  - \`open(path, flags)\`: Valid access modes are \`O_RDONLY\`, \`O_WRONLY\`, \`O_RDWR\` (plus \`O_CREAT\`, \`O_APPEND\`; \`O_WRRK\` is INVALID!).
  - \`write(fd, buf, count)\`: Return type is **\`ssize_t\`** (signed integer: bytes written or \`-1\` on error!).

### High-Frequency UNIX/Linux Commands (Tested Directly in 06-06!)
- **\`cat > x\`** (ch06-q0324): Creates (or overwrites) file \`x\` and reads keyboard input until \`Ctrl+D\`.
- **\`head file\`** (ch06-q0373): Displays first **10 lines** by default!
- **\`tail -c +512 filename\`** (ch06-q0374): Outputs every byte starting FROM byte 512 (i.e., skips the first **511 bytes**!).
- **\`seq 1 2 10\`** (ch06-q0346): Prints sequence from 1 to 10 in step of 2 -> **\`1 3 5 7 9\`**!
- **\`wc -l < a > b &\`** (ch06-q0331): Runs word-count (\`-l\` = count lines) taking input from file \`a\`, writing output to file \`b\`, in the **background (\`&\`)**!
- **\`cat *.[ch] | wc -l\`** (ch06-q0368): Counts total lines across all \`.c\` and \`.h\` files using pipe \`|\`.
- **\`ls -l | grep "June" | sort +10n\`** (ch06-q0359): Pipes directory listing -> filters "June" -> sorts numerically.
- **\`grep\`** (pattern search), **\`awk\`** (column/field text processing), **\`sed\`** (stream editor search/replace).
- **\`chmod -R a+x progs\`** (ch06-q0364): Recursively (\`-R\`) adds execute (\`+x\`) for all (\`a\`) inside directory \`progs\`.
- **\`nice\`** (ch06-q0360): Sets/changes process scheduling priority (higher nice value = lower priority; only root can set negative nice values).
- **\`lpr\`** (ch06-q0365): Sends a file to the print spooler!
- **\`vi file1 file2\`** (ch06-q0350): Opens both files in \`vi\`; switch using \`:n\` (\`ex\` command) and \`:rew\`.
- **\`rm chap0\\[1-3\\]\`** (ch06-q0355): Backslashes escape brackets, removing the literal filename \`chap0[1-3]\` instead of globbing!`,
    keyPoints: [
      'UNIX Superblock maintains the list of free disk blocks (ch06-q0343); large UNIX files use an extension of Indexed Allocation (multi-level Inode, ch06-q0376).',
      '`fork()` returns `0` to child, child PID to parent, shares Shared Memory Segments & open FDs (ch06-q0335, ch06-q0369); Linux `clone()` controls sharing via flags (ch06-q0363).',
      'Finished process whose exit status has not been collected by parent = Zombie process (ch06-q0334).',
      '`SIGKILL` (KILL) is NOT a blockable signal (ch06-q0337); `/etc` holds system configuration files (ch06-q0341).',
      'Special files (`c` character, `b` block) map physical devices to file names (ch06-q0338, ch06-q0356).',
      '`head` displays 10 lines by default (ch06-q0373); `seq 1 2 10` prints `1 3 5 7 9` (ch06-q0346); `write()` returns `ssize_t` (ch06-q0372).',
      '9-bit `rwx` mode: `chmod -R a+x progs` recursively enables execute for all (ch06-q0333, ch06-q0354, ch06-q0364).',
    ],
    formulas: [
      {
        name: 'UNIX Inode Maximum File Size',
        formula: 'Max File Size = [ D + P + P² + P³ ] × B',
        variables: 'B = disk block size, A = disk address pointer size, P = B / A (pointers per indirect block), D = # of direct pointers',
        derivationOrNote: 'Directly tested in ch06-q0367! Notice triple-indirect `P³ × B` dominates for large blocks.',
        example: 'ch06-q0367: B = 2 KB, A = 32 bits = 4 B -> P = 2048/4 = 512 pointers/block! With 10 direct + 1 single + 1 double: (10 + 512 + 512²) × 2 KB = (10 + 512 + 262,144) × 2 KB ≈ 513 MB!',
      },
    ],
    diagrams: [
      {
        title: 'UNIX Multi-Level Inode Disk Block Structure',
        caption: 'Fast O(1) direct access for small files; seamless multi-level indexing for gigabyte/terabyte files.',
        ascii: `+-----------------------+
|         INODE         |
| owner, perms, size    |
|-----------------------|
| Direct [0..9] --------+---> [ Data Blocks ] (fast small files)
| Single Indirect ------+---> [ P ptrs ] ---> [ Data Blocks ]
| Double Indirect ------+---> [ P ptrs ] ---> [ P ptrs ] ---> [ Data ]
| Triple Indirect ------+---> [ P ptrs ] ---> [ P ptrs ] ---> [ P ptrs ] -> [ Data ]
+-----------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Max Linux File Size from Inode Parameters (ch06-q0367)',
        problem:
          'A Linux filesystem has block size `B = 2 KB`, disk block address size `A = 32 bits (4 bytes)`, and each inode contains `10` direct pointers, `1` single-indirect pointer, and `1` double-indirect pointer. Find the maximum file size.',
        steps: [
          'Step 1: Pointers per indirect block `P = B / A = 2048 B / 4 B = 512 = 2^9`.',
          'Step 2: Direct capacity = `10 × 2 KB = 20 KB` (≈ 0.02 MB).',
          'Step 3: Single-indirect capacity = `512 × 2 KB = 1024 KB = 1 MB`.',
          'Step 4: Double-indirect capacity = `512 × 512 × 2 KB = 512 MB`.',
          'Step 5: Total Max File Size = `512 MB + 1 MB + 0.02 MB ≈ 513 MB`!',
        ],
        finalAnswer: '`513 MBytes`.',
      },
    ],
    commonMisconceptions: [
      'Trap: "Every UNIX inode is fixed at 256 bytes and stores the filename." FALSE (ch06-q0336) — classic UNIX inodes were 64 or 128 bytes (modern ext4 uses 256B), and the filename is NEVER stored in the inode (it lives in the directory entry mapping `name -> inode#`, which is why Hard Links work!).',
      'Trap: "The `init` process (PID 1) is the very first process created." Subtle UNIX kernel exam fact (ch06-q0124): Process **PID 0 (`swapper`/`sched`)** is created first by the kernel; PID 0 then spawns **PID 1 (`init`)** as the first *user-space* process!',
    ],
    examTips: [
      'ch06-q0333: Memorize octal modes — `0755` = `rwxr-xr-x`, `0644` = `rw-r--r--`, `0777` = `rwxrwxrwx`; adding execute for all can be written `chmod a+x f`, `chmod ugo+x f`, or `chmod +x f` (ch06-q0354)!',
      'ch06-q0361: Linux interrupt protection increasing priority order: User processes -> Kernel system calls -> Kernel bottom halves -> Hardware interrupts.',
    ],
    realWorldApplications: [
      'Docker containers are built directly on Linux `clone()` namespaces, cgroups, and union filesystems — the exact primitives studied here.',
    ],
    connectionsToOtherTopics: [
      'Flows directly into Shell Scripting and Windows OS Architecture / Win32 Programming in th-06-06-02.',
    ],
    pdfQuestionIds: [
      'ch06-q0124', 'ch06-q0324', 'ch06-q0331', 'ch06-q0333', 'ch06-q0334', 'ch06-q0335',
      'ch06-q0336', 'ch06-q0337', 'ch06-q0338', 'ch06-q0341', 'ch06-q0342', 'ch06-q0343',
      'ch06-q0346', 'ch06-q0350', 'ch06-q0351', 'ch06-q0352', 'ch06-q0354', 'ch06-q0355',
      'ch06-q0356', 'ch06-q0357', 'ch06-q0359', 'ch06-q0360', 'ch06-q0361', 'ch06-q0362',
      'ch06-q0363', 'ch06-q0364', 'ch06-q0365', 'ch06-q0367', 'ch06-q0368', 'ch06-q0369',
      'ch06-q0371', 'ch06-q0372', 'ch06-q0373', 'ch06-q0374', 'ch06-q0375', 'ch06-q0376',
      'ch06-q0378',
    ],
  },
  {
    subChapterId: '06-06',
    topicId: 'th-06-06-02',
    title: 'UNIX Shell Programming (Special Variables, Control Flow, `cron`) & Windows OS Architecture / Win32 API',
    summaryIntro:
      'UNIX Shell Scripts automate administrative workflows via an interpreted command language with rich positional parameters, pipelines, and `cron` scheduling. On the desktop and enterprise side, Windows OS combines a layered HAL/Executive hybrid architecture, the Win32 API, Registry, NTFS, Unicode, and .NET CLR/JIT compilation.',
    definitions: [
      {
        term: 'Shell Script (Interpreted Language)',
        englishDefinition:
          'A plain-text executable file (typically beginning with a shebang `#!/bin/bash`) containing shell commands, variables, conditionals, and loops executed line-by-line by the Shell **interpreter** (NOT compiled into binary machine code — ch06-q0325!).',
        hinglishExplanation:
          'Shell script ek text file hoti hai jisme Linux commands, `if`, aur loops likhe hote hain. Yeh C ki tarah compile nahi hoti, balki Shell isey line-by-line **interpret** karta hai!',
      },
      {
        term: '`cron` Daemon & `crontab`',
        englishDefinition:
          'A background UNIX/Linux scheduling daemon that executes commands/scripts automatically at specified recurring times (minute, hour, day, month, weekday). Individual users maintain their own separate scheduled jobs inside per-user `crontab` files (ch06-q0332).',
        hinglishExplanation:
          '`cron` UNIX ka automatic alarm-clock daemon hai jo scheduled backups ya scripts exact time par chalata hai. Har user ki apni alag `crontab` file store hoti hai!',
      },
      {
        term: 'Windows HAL, Executive, Registry & NTFS',
        englishDefinition:
          'Windows NT/2000/XP/10/11 uses a modular **Hybrid Kernel** with a **Hardware Abstraction Layer (HAL)** isolating hardware specifics, Kernel/Executive subsystems, a hierarchical **Windows Registry** database storing OS/app configuration, **NTFS** (journaling file system with ACL security), and native **16-bit Unicode (UTF-16)** text encoding (ch06-q0353).',
        hinglishExplanation:
          'Windows mein hardware differences ko HAL chhupata hai, saari system settings Windows Registry mein save hoti hain, files NTFS par store hoti hain, aur Windows 2000 ke baad se andar 16-bit Unicode use hota hai.',
      },
      {
        term: 'WOW32 & JIT Compilation (.NET CLR)',
        englishDefinition:
          '**WOW32** (Windows-on-Windows 32) is a compatibility execution subsystem enabling legacy 16-bit Windows applications to run on 32-bit Windows NT/2000/XP (ch06-q0349). **JIT (Just-In-Time) Compilation** converts .NET Intermediate Language (IL / MSIL) bytecode into native target machine code right before execution (ch06-q0340).',
        hinglishExplanation:
          '32-bit Windows par purane 16-bit apps chalane wala special layer WOW32 kehlata hai. Aur .NET/VB.NET mein Intermediate Language (IL) ko chalne se theek pehle machine code mein badalna JIT Compilation kehlata hai.',
      },
    ],
    detailedContent: `### Essential UNIX Shell Special Variables (GUARANTEED MATCH-THE-FOLLOWING! ch06-q0345, ch06-q0370)
Memorize every single one of these special positional parameters:
- **\`$0\`** — Filename of the current shell script!
- **\`$1, $2, ...\`** — 1st, 2nd, ... command-line arguments passed to the script.
- **\`$#\`** — Total **number of command-line arguments** supplied (ch06-q0370)!
- **\`$*\` / \`$@\`** — List of **all command-line arguments** passed to the script.
- **\`$?\`** — **Exit status** of the last executed command (\`0\` = success, non-zero = failure).
- **\`$$\`** — Process ID (**PID**) of the current shell process.
- **\`$!\`** — PID of the last background command.
- **Changing the Command Prompt (ch06-q0377)**: Set environment variable **\`PS1\`** (Primary Prompt String, e.g., \`PS1="MyOS> "\`; note PDF typo "PSL" in one scan refers to \`PS1\`!), whereas system login prompt config historically lived in \`/etc/gettydefs\` (ch06-q0352).

### Shell Variables, Conditionals & Loops Syntax Rules
- **NO spaces around \`=\`** when assigning shell variables: \`count=10\` (writing \`count = 10\` fails!). Reference with \`$count\`.
- **Conditionals**: \`if [ "$a" -gt "$b" ]; then ... elif ... else ... fi\` (numeric tests: \`-eq\`, \`-ne\`, \`-gt\`, \`-lt\`, \`-ge\`, \`-le\`; string tests: \`=\`, \`!=\`; file tests: \`-f\`, \`-d\`, \`-x\`).
- **Loops**: \`for i in 1 2 3; do ... done\` and \`while [ $n -le 5 ]; do ... done\`.

### Windows OS Programming & Key Exam Facts (Direct Grounding from 06-06 PDF!)
- **UNIX vs Windows Win32 System Call Equivalents (ch06-q0358 — MUST MEMORIZE!)**:
  - Process creation: UNIX \`fork()\` <-> Windows **\`CreateProcess()\`**
  - Process exit: UNIX \`exit()\` <-> Windows **\`ExitProcess()\`**
  - Wait for child: UNIX \`wait()\` <-> Windows **\`WaitForSingleObject()\`**
  - Open/create file: UNIX \`open()\` <-> Windows **\`CreateFile()\`**
  - Read/Write file: UNIX \`read()\` / \`write()\` <-> Windows **\`ReadFile()\`** / **\`WriteFile()\`**
  - Close file: UNIX \`close()\` <-> Windows **\`CloseHandle()\`** *(Watch Trap ch06-q0315: \`CloseFile()\` is NOT a valid Win32 syscall — it is \`CloseHandle()\`!)*
- **Windows Architecture & Versions Exam Facts**:
  - **Valid Windows Versions**: Windows 95, 98, ME, NT, 2000, XP (supports both peer-to-peer & client-server networks, ch06-q0366), Vista (**first version with built-in Partition Manager** to shrink/expand drives, ch06-q0348!), 7, 8, 10, 11. **Windows-96 DOES NOT EXIST** (ch06-q0326)!
  - **Windows 2000 Non-Portable Part (ch06-q0344)**: Hardware-dependent **Virtual Memory Management** (page table hardware specifics) and HAL.
  - **Windows Security & Admin**: **Windows Defender** protects against malware (ch06-q0327); Control Panel -> **Programs and Features** uninstalls software (ch06-q0328); standard user interface is **GUI** (ch06-q0329).
  - **Windows 2000 Character Set**: **16-bit Unicode** (ch06-q0353).`,
    keyPoints: [
      'Shell scripts are INTERPRETED, NEVER compiled (ch06-q0325).',
      'Special Shell Variables (ch06-q0345, ch06-q0370): `$0` = script name, `$#` = argument count, `$*` = all arguments, `$?` = last exit status, `$$` = current PID, `PS1` = command prompt.',
      '`cron` daemon DOES store per-user `crontab` files (ch06-q0332).',
      'Win32 API uses `CloseHandle()` (NOT `CloseFile()`!), `CreateProcess()`, `CreateFile()`, `ReadFile()`, `WriteFile()`, `ExitProcess()` (ch06-q0315, ch06-q0358).',
      'Windows-96 is NOT a real Windows version (ch06-q0326); Windows Vista introduced the built-in Partition Manager (ch06-q0348).',
      'WOW32 runs 16-bit Windows apps on 32-bit Windows (ch06-q0349); Windows 2000 uses 16-bit Unicode (ch06-q0353).',
      'JIT (Just-In-Time) compiler translates .NET Intermediate Language (IL) into native machine code before execution (ch06-q0340).',
    ],
    tables: [
      {
        title: 'UNIX/POSIX vs Windows Win32 System Call Equivalents (ch06-q0358)',
        headers: ['Category', 'Operation', 'UNIX / POSIX System Call', 'Windows Win32 API Call'],
        rows: [
          ['Process Control', 'Create Process', '`fork()` + `exec()`', '`CreateProcess()`'],
          ['Process Control', 'Terminate Process', '`exit()`', '`ExitProcess()`'],
          ['Process Control', 'Wait for Process', '`wait()` / `waitpid()`', '`WaitForSingleObject()`'],
          ['File Management', 'Create / Open File', '`open()`', '`CreateFile()`'],
          ['File Management', 'Read / Write File', '`read()` / `write()`', '`ReadFile()` / `WriteFile()`'],
          ['File Management', 'Close File Handle', '`close()`', '`CloseHandle()` (NOT CloseFile!)'],
        ],
      },
      {
        title: 'UNIX Shell Special Variables Quick Reference (ch06-q0345)',
        headers: ['Variable', 'Meaning'],
        rows: [
          ['`$0`', 'Filename of the current script'],
          ['`$1 .. $9`', 'Positional command-line arguments 1 through 9'],
          ['`$#`', 'Total count of command-line arguments passed'],
          ['`$*` / `$@`', 'All command-line arguments'],
          ['`$?`', 'Exit status of most recently executed foreground command (`0` = success)'],
          ['`$$`', 'Process ID (PID) of the current shell'],
          ['`PS1`', 'Primary shell command prompt string'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Complete Bash Shell Script Using Positional Args, Conditionals & Loops',
        language: 'bash',
        code: `#!/bin/bash
# Usage: ./sum_odds.sh 10
echo "Script Name (\\$0): $0"
echo "Arg Count (\\$#): $#"

if [ "$#" -lt 1 ]; then
    echo "Error: provide upper limit"
    exit 1
fi

limit=$1
sum=0
for num in $(seq 1 2 "$limit"); do
    sum=$((sum + num))
done
echo "Odd numbers up to $limit sum to: $sum"
echo "Last exit status (\\$?): $?"`,
        output: `Script Name ($0): ./sum_odds.sh
Arg Count ($#): 1
Odd numbers up to 10 sum to: 25
Last exit status ($?): 0`,
        explanation:
          'Demonstrates `$0`, `$#`, `$1`, `$?`, `if [ ... ]; then ... fi`, `for ... in $(seq 1 2 10)` (`1 3 5 7 9`, sum = 25), and integer arithmetic `$((...))` — combining four separate PDF exam questions into one verified script.',
      },
    ],
    commonMisconceptions: [
      'Trap: "CloseFile() closes a file in Win32 API." FALSE (ch06-q0315)! Win32 uses the unified handle model, so `CloseHandle()` closes files, threads, processes, mutexes, and pipes alike!',
      'Trap: "Shell scripts must be compiled before running." FALSE (ch06-q0325) — shell scripts are directly interpreted by `/bin/sh` or `/bin/bash`.',
    ],
    examTips: [
      'ch06-q0345 match-the-following is a guaranteed scorer: `$?` = exit status, `$#` = argument count, `$0` = script filename, `$*` = list of arguments.',
      'ch06-q0326..329: Easy Windows GK points — Windows-96 (fake), Windows Defender (anti-malware), Programs and Features (uninstall), GUI (normal interface).',
    ],
    realWorldApplications: [
      'DevOps engineers write Bash scripts with `cron`, `grep`, `awk`, and `sed` for CI/CD automation, while enterprise desktop/cloud developers target Win32 APIs and .NET CLR on Windows Server.',
    ],
    connectionsToOtherTopics: [
      'Ties together Process Management (06-03), File Systems (06-05), and System Calls (06-02) across both UNIX/Linux and Windows!',
    ],
    pdfQuestionIds: [
      'ch06-q0325', 'ch06-q0326', 'ch06-q0327', 'ch06-q0328', 'ch06-q0329', 'ch06-q0330',
      'ch06-q0332', 'ch06-q0339', 'ch06-q0340', 'ch06-q0344', 'ch06-q0345', 'ch06-q0347',
      'ch06-q0348', 'ch06-q0349', 'ch06-q0353', 'ch06-q0358', 'ch06-q0366', 'ch06-q0370',
      'ch06-q0377',
    ],
  },
];

const learningChecklist = [
  'Contrast Batch, Multiprogramming, Time-Sharing, Hard/Soft Real-Time (RTOS), Network, and Distributed Operating Systems by their primary design goals.',
  'Explain Monolithic, Layered, Microkernel, and Hybrid kernel architectures, Dual-Mode protection, System Calls (software interrupts/traps), Booting sequence, and Long/Medium/Short-term Schedulers.',
  'Trace the 5-state and 7-state process diagrams (knowing why `Blocked -> Running` is impossible), PCB contents, Context Switching, and User-Level vs Kernel-Level Threads.',
  'Solve CPU Scheduling Gantt charts and compute TAT, WT, Response Time, CPU utilization (`ρ = λ/μ`), RR max wait `(n-1)q`, and HRRN across FCFS, SJF, SRTF, Priority (Aging), RR, and MLFQ.',
  'Compute Contiguous Memory Allocation (First/Best/Worst Fit), Internal vs External Fragmentation, Paging bit splits, Optimal Page Size `√(2·x·z)`, TLB EMAT, and Segmentation translations.',
  'Trace Demand Paging Page Replacement (FIFO + Belady’s Anomaly, Optimal, LRU), compute Demand Paging EAT, and explain Dirty Bit, Thrashing, and Working Set.',
  'Apply Critical Section 3 requirements, Bernstein’s Conditions, Peterson’s Solution, Semaphores (`wait`/`signal`), Mutex/Monitors, Classic IPC problems, and Amdahl’s Law.',
  'Identify Coffman’s 4 Deadlock conditions, evaluate single vs multi-instance RAG cycles, compute deadlock-free minimum resources `n(k-1)+1`, and execute Banker’s Algorithm Safety & Request checks.',
  'Compare File Allocation methods (Contiguous, Linked, Indexed/Inode), Directory structures, FAT32/NTFS, Spooling, Disk Capacity/Addressing, Disk Scheduling (FCFS..C-LOOK), and RAID 0/1/5/6/10.',
  'Compute UNIX Inode max file size, apply 9-bit `chmod` permissions, trace `fork()`/`clone()`/Zombie/Signals, use essential UNIX commands & Shell special variables (`$0`, `$#`, `$*`, `$?`), and map Win32 API calls to UNIX equivalents.',
];

const importantConceptsToRemember = [
  {
    category: 'Difference',
    title: 'OS Type Goals (Guaranteed Match)',
    detail: 'Batch = Auto job sequencing; Multiprogramming = Max CPU utilization; Time-Sharing = Good Response Time; Real-Time = Meeting strict deadlines (Palm OS is NOT RTOS).',
  },
  {
    category: 'Rule',
    title: 'System Call = Software Interrupt (Trap)',
    detail: 'System calls switch User -> Kernel mode via software trap (NOT hardware interrupt). Long-term = Job, Medium-term = Swapping, Short-term = CPU scheduling.',
  },
  {
    category: 'Rule',
    title: 'Impossible Process Transition',
    detail: '`Blocked -> Running` NEVER happens directly; on I/O completion a Blocked process ALWAYS transitions to `Ready`. TLB is NOT saved on context switch.',
  },
  {
    category: 'Formula',
    title: 'CPU Scheduling Core Formulas',
    detail: '`TAT = CT - AT`, `WT = TAT - BT`; SJF/SRTF minimize Avg WT; Aging prevents Starvation; RR max first-turn wait = `(n-1)·q`; HRRN = `(W+S)/S`.',
  },
  {
    category: 'Formula',
    title: 'TLB Effective Memory Access Time (EMAT)',
    detail: '`EMAT = h(t_TLB + t_mem) + (1 - h)(t_TLB + 2·t_mem)`. Optimal Page Size = `√(2 · ProcessSize · PTESize)`. Page Size == Frame Size always.',
  },
  {
    category: 'Fact',
    title: 'Belady’s Anomaly & Stack Algorithms',
    detail: 'FIFO suffers from Belady’s Anomaly (`0,1,2,3,0,1,4,0,1,2,3,4` -> 9 faults for 3 frames, 10 faults for 4 frames!). LRU and Optimal are Stack Algorithms and NEVER suffer.',
  },
  {
    category: 'Rule',
    title: 'Critical Section & Bernstein’s Conditions',
    detail: 'CS needs Mutual Exclusion, Progress, Bounded Waiting. Peterson’s works for max 2 processes. Bernstein’s does NOT require `R(Pi) ∩ R(Pj) = Φ` (parallel reads are safe!).',
  },
  {
    category: 'Formula',
    title: 'Deadlock Coffman Conditions & Pigeonhole Bound',
    detail: '4 conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Deadlock-free min resources: `R_min = Σ(M_i - 1) + 1 = n(k - 1) + 1`. Banker’s `Need = Max - Alloc`.',
  },
  {
    category: 'Difference',
    title: 'RAG Cycle Rule (Single vs Multi-Instance)',
    detail: 'Cycle in single-instance RAG = DEFINITE Deadlock; Cycle in multi-instance RAG = Necessary but NOT sufficient (may have NO deadlock!).',
  },
  {
    category: 'Difference',
    title: 'File Allocation & Disk Scheduling',
    detail: 'Linked = easy insertion/deletion; Indexed = sequential + direct access with no external frag. SCAN touches disk ends; LOOK stops at last request; RAID 1 = Mirroring, RAID 5 = Distributed Parity.',
  },
  {
    category: 'Formula',
    title: 'UNIX Inode Max File Size & `fork()`',
    detail: '`Max Size = (D + P + P² + P³) × B` where `P = B / AddrSize`. `fork()` returns `0` to child, child PID to parent; `SIGKILL` cannot be blocked; Superblock holds free disk block list.',
  },
  {
    category: 'Fact',
    title: 'Shell Variables & Win32 API Traps',
    detail: '`$0` = script name, `$#` = arg count, `$*` = all args, `$?` = exit status; Shell scripts are INTERPRETED. Win32 closes files with `CloseHandle()` (NOT `CloseFile()`!).',
  },
];

writeTheoryChapter({
  chapterId: '06',
  overview:
    'Chapter 06 (Operating System, Book Pages 259–324, 378 Original PDF MCQs) is the largest and highest-weightage core systems chapter in Computer Science examinations. Grounded across all 6 original subchapters and every single PDF numerical and trap, these textbook-level study notes combine rigorous academic English definitions with intuitive Hinglish explanations, step-by-step Gantt/Paging/Banker/Disk/Inode worked numericals, ASCII architecture diagrams, comparison tables, and verified Bash/C code.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH06_REFERENCES,
});
