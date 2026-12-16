// Builder for Chapter 02: Computer Organization and Architecture
// Strictly grounded in all 265 original PDF MCQs (public/data/chapters/ch-02.json)
// and standard CS textbooks (Patterson & Hennessy, William Stallings, M. Morris Mano, Ramesh Gaonkar).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH02_REFERENCES = [
  'M. Morris Mano, Computer System Architecture, 3rd Ed., Pearson.',
  'William Stallings, Computer Organization and Architecture: Designing for Performance, 10th/11th Ed., Pearson.',
  'David A. Patterson & John L. Hennessy, Computer Organization and Design: The Hardware/Software Interface, 5th/6th Ed., Morgan Kaufmann.',
  'Carl Hamacher, Zvonko Vranesic & Safwat Zaky, Computer Organization, 5th Ed., McGraw-Hill.',
  'Ramesh S. Gaonkar, Microprocessor Architecture, Programming, and Applications with the 8085, 6th Ed., Penram.',
];

const topics = [
  // =========================================================================
  // SUBCHAPTER 02-01: STORED PROGRAM CONCEPT (6 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-01',
    title: 'Stored Program Concept: Von Neumann vs Harvard Architecture & Computer Classes',
    summaryIntro:
      'Proposed by John von Neumann in 1945 (EDVAC), the Stored Program Concept revolutionized computing by storing both program instructions and data together inside main memory. This topic contrasts Von Neumann vs Harvard architectures, Computer Architecture vs Organization, computer classes (Supercomputer FLOPS, Mainframe), and Booth’s signed multiplication.',
    definitions: [
      {
        term: 'Stored Program Concept (Von Neumann Architecture)',
        englishDefinition:
          'A computer architecture in which BOTH machine instructions (programs) and operand data are stored as binary words in a single shared main memory (RAM) and fetched sequentially over a shared system bus.',
        hinglishExplanation:
          'Von Neumann ke Stored Program Concept ke mutabik program ke instructions aur data DONO ek hi Main Memory (RAM) mein binary form mein store hote hain (secondary memory mein nahi!), aur CPU unhe ek-ek karke fetch aur execute karta hai.',
      },
      {
        term: 'Harvard Architecture',
        englishDefinition:
          'A computer architecture employing physically separate memory units and separate buses for instructions and data, enabling simultaneous instruction fetch and data read/write.',
        hinglishExplanation:
          'Harvard architecture mein Instructions ke liye alag memory/bus aur Data ke liye alag memory/bus hoti hai — isliye CPU ek hi clock cycle mein agla instruction fetch kar sakta hai aur data bhi padh sakta hai (Von Neumann bottleneck khatam!).',
      },
      {
        term: 'Computer Architecture vs Computer Organization',
        englishDefinition:
          'Computer Architecture refers to system attributes visible to a programmer that directly impact logical program execution (instruction set, data types, addressing modes, I/O mechanisms). Computer Organization refers to operational hardware units and interconnections implementing the architecture (control signals, memory technology, bus width).',
        hinglishExplanation:
          'Computer Architecture wo attributes hain jo programmer ko dikhte hain (kya instructions hain, kitne bits ka data hai, addressing modes kya hain). Computer Organization unhe hardware mein kaise implement kiya gaya hai (control signals, SRAM vs DRAM, bus design) batata hai.',
      },
    ],
    detailedContent: `### 1. Von Neumann Architecture & The Von Neumann Bottleneck
- **Core Rule**: Instructions and data reside in **Main Memory (Primary Memory)**, NOT secondary memory! (Exam trap \`ch02-q0003\`: "Programs and data are stored in secondary memory" is **FALSE** about Von Neumann architecture!).
- **Flynn Classification**: Classical Von Neumann machine is **SISD (Single Instruction, Single Data)** — one Control Unit fetches one instruction stream acting on one data stream.
- **Von Neumann Bottleneck**: Because instructions and data share the **same bus**, the CPU cannot fetch an instruction and read/write memory data at the exact same instant, limiting throughput. Modern CPUs mitigate this using **Modified Harvard L1 Caches** (separate L1-I instruction cache and L1-D data cache backed by unified L2/L3 & RAM!).

### 2. Classification of Computer Systems
- **Supercomputers**: Highest-speed massively parallel machines used for weather forecasting, nuclear simulation, and AI training. Speed is measured in **FLOPS (Floating-Point Operations Per Second)** — GigaFLOPS, TeraFLOPS, PetaFLOPS, ExaFLOPS!
- **Mainframe Computers**: Large, ultra-reliable multi-user enterprise computers (smaller than supercomputers in raw scientific FLOPS, but unmatched in I/O throughput and transaction processing) used by banks, railways, and insurance corporations for massive databases.
- **Minicomputers & Microcomputers**: Mid-range departmental servers and single-microprocessor personal computers/workstations.

### 3. Booth’s Algorithm for Signed Binary Multiplication
Tested in \`ch02-q0006\`: **Booth's Algorithm** multiplies two signed **2's complement** binary numbers uniformly (handling both positive and negative multipliers without separate sign correction!).
- Examines adjacent multiplier bit pairs \`(Q_0, Q_{-1})\` at each step:
  - \`00\` or \`11\`: Do nothing, perform **Arithmetic Shift Right (ASR)** of \`(A, Q, Q_{-1})\`.
  - \`10\` (start of a run of 1s): Subtract Multiplicand (\`A ← A - M\`), then ASR.
  - \`01\` (end of a run of 1s): Add Multiplicand (\`A ← A + M\`), then ASR.
- Efficiency: Skips long runs of consecutive 1s or 0s (fastest for strings like \`0111110\`, worst-case for alternating \`01010101\`).`,
    keyPoints: [
      'In Von Neumann’s stored program architecture, BOTH instructions and data are stored in Main Memory (RAM) — NOT secondary memory.',
      'Von Neumann architecture corresponds to SISD (Single Instruction, Single Data) in Flynn’s taxonomy.',
      'Supercomputer speed is measured in FLOPS (Floating-Point Operations Per Second); large enterprise database machines other than supercomputers are Mainframes.',
      'Computer Architecture = programmer-visible attributes (ISA, addressing modes); Computer Organization = hardware implementation details.',
      'Harvard architecture eliminates the Von Neumann bottleneck by using separate instruction and data memories/buses.',
    ],
    formulas: [
      {
        name: 'FLOPS Performance Metric',
        formula: 'FLOPS = (Total Floating-Point Operations) / (Execution Time in seconds)',
        variables: 'MFLOPS = 10⁶, GFLOPS = 10⁹, TFLOPS = 10¹², PFLOPS = 10¹⁵, EFLOPS = 10¹⁸',
        derivationOrNote: 'Standard scientific computing and supercomputer benchmark unit.',
        example: '1 ExaFLOP computer executes 10¹⁸ floating-point operations every second.',
      },
    ],
    tables: [
      {
        title: 'Von Neumann Architecture vs Harvard Architecture',
        headers: ['Feature', 'Von Neumann Architecture', 'Harvard Architecture'],
        rows: [
          ['Memory Space', 'Single shared main memory for code & data', 'Separate instruction memory & data memory'],
          ['Bus Structure', 'Single shared address/data bus', 'Independent instruction bus & data bus'],
          ['Parallelism', 'Cannot fetch instruction & data simultaneously', 'Simultaneous instruction fetch + data access'],
          ['Hardware Cost', 'Simpler, lower cost', 'Higher pin/bus complexity'],
          ['Typical Usage', 'General-purpose PCs, laptops, servers', 'DSPs, AVR/PIC microcontrollers, L1 CPU caches'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Von Neumann (Shared Bus) vs Harvard (Split Bus) Architecture',
        caption: 'Harvard decouples Instruction Fetch from Data Read/Write',
        ascii: `VON NEUMANN (SISD):                 HARVARD:
+-----+   Shared Bus   +--------+   +------------+         +-----+         +------------+
| CPU |<==============>|  Main  |   | Instruction|<=======>| CPU |<=======>|    Data    |
|     |  Code + Data   | Memory |   |   Memory   |  I-Bus  |     |  D-Bus  |   Memory   |
+-----+                +--------+   +------------+         +-----+         +------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Booth’s Algorithm Decision Table Trace (4-Bit Example: 3 × (-3))',
        problem: 'Show the Booth operation decisions for multiplying M = +3 (0011) by Q = -3 (1101) in 4-bit 2’s complement.',
        steps: [
          'Initialize A = 0000, Q = 1101, Q_-1 = 0, M = 0011, -M = 1101.',
          'Cycle 1: (Q0, Q-1) = (1, 0) => A ← A - M = 1101; ASR(A,Q,Q-1) => A=1110, Q=1110, Q-1=1.',
          'Cycle 2: (Q0, Q-1) = (0, 1) => A ← A + M = 0001; ASR => A=0000, Q=1111, Q-1=0.',
          'Cycle 3: (Q0, Q-1) = (1, 0) => A ← A - M = 1101; ASR => A=1110, Q=1111, Q-1=1.',
          'Cycle 4: (Q0, Q-1) = (1, 1) => No add/sub; ASR => A=1111, Q=0111, Q-1=1. Result AQ = 1111 0111 = -9!',
        ],
        finalAnswer: '1111 0111₂ = -9₁₀ (3 × -3 = -9)',
      },
    ],
    exceptionsAndSpecialCases: [
      'Modern x86/ARM CPUs are "Modified Harvard" internally (split L1 Instruction Cache & L1 Data Cache) and Von Neumann externally (unified Main RAM).',
    ],
    commonMisconceptions: [
      'Thinking Von Neumann stores currently executing programs in secondary memory (hard disk) — FALSE! The stored-program concept explicitly puts executing code + data in MAIN MEMORY (RAM).',
      'Confusing Computer Architecture (programmer-visible ISA) with Computer Organization (hardware implementation).',
    ],
    examTips: [
      'Quick pairings from PDF: Supercomputer -> FLOPS; Von Neumann -> SISD & Main Memory; Enterprise large DB machine -> Mainframe.',
    ],
    realWorldApplications: [
      'Every smartphone, laptop, and cloud server runs the stored-program model (allowing one hardware chip to run compilers, games, and browsers simply by loading different binaries into RAM).',
    ],
    connectionsToOtherTopics: [
      'Sets the stage for Computer Components (Topic 02-02), Instruction Cycle (Topic 02-05), and Flynn’s Taxonomy (Topic 02-16).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0001', 'ch02-q0002', 'ch02-q0003', 'ch02-q0004', 'ch02-q0005', 'ch02-q0006'],
  },

  // =========================================================================
  // SUBCHAPTER 02-02: COMPONENTS OF A COMPUTER SYSTEM (84 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-02',
    title: 'Components of a Computer System: CPU, Motherboard, I/O Devices & Memory Units',
    summaryIntro:
      'Subchapter 02-02 has the largest MCQ weightage in Chapter 02 (84 PDF questions!). This topic covers the functional units of a computer (CPU = ALU + CU + Registers), silicon chips & motherboard, input/output devices (OMR, MICR, impact/non-impact printers, VGA, VDU), buffers, passive programs, and binary storage units from Bit to Yottabyte.',
    definitions: [
      {
        term: 'Central Processing Unit (CPU)',
        englishDefinition:
          'The "brain" of a computer system consisting of the Arithmetic Logic Unit (ALU), Control Unit (CU), and internal Registers that fetch, decode, and execute machine instructions.',
        hinglishExplanation:
          'CPU ko computer ka "brain" kehte hain. Iske 3 main parts hote hain: ALU (saari arithmetic + logic calculations aur decision making), Control Unit (nerve centre jo sabhi components ko coordinate aur command deta hai), aur Registers (sabse fast temporary storage).',
      },
      {
        term: 'Control Unit (CU)',
        englishDefinition:
          'The "nerve centre" of the CPU that manages and coordinates all computer components by issuing timing and control signals, without performing actual arithmetic calculations itself.',
        hinglishExplanation:
          'Control Unit khud koi calculation (data processing) nahi karta — balki yeh computer ka "nerve centre" hai jo ALU, memory, aur I/O devices ko control signals bhejkar unhe coordinate karta hai.',
      },
      {
        term: 'Buffer & Interface',
        englishDefinition:
          'A Buffer is a temporary storage area (register or RAM block) used to compensate for differences in data flow rate between two devices (e.g., fast CPU and slow printer).',
        hinglishExplanation:
          'Do devices ki data transfer speed mein farq (mismatch) ko handle karne ke liye beech mein jo temporary memory rakhi jaati hai usey Buffer kehte hain.',
      },
      {
        term: 'Program (Passive) vs Process (Active)',
        englishDefinition:
          'A Program is a passive entity — a static sequence of instructions stored on disk; when loaded into memory and executing, it becomes an active entity called a Process.',
        hinglishExplanation:
          'Hard disk par rakha hua Program ek passive (nishkriya) entity hai; jab wo RAM mein load hokar CPU par run hone lagta hai tab usey active Process kehte hain.',
      },
    ],
    detailedContent: `### 1. Core Hardware & Functional Units
- **CPU ("Brain")**: Contains **ALU** (binary addition, subtraction, multiplication, division, shifting, logical comparisons/decisions) + **Control Unit ("Nerve Centre")** (fetches/decodes instructions, sends commands to ALU & peripherals, does NOT process data itself) + **Registers** (store operands, addresses, and intermediate results — fastest storage!).
- **Silicon**: Primary semiconductor element used to manufacture computer IC chips.
- **Motherboard**: Main printed circuit board (PCB) mounting the CPU, RAM slots, expansion slots, chipset, and device connectors.
- **Output Interfaces**: Transform binary internal machine data back into human-readable form.

### 2. Input, Output & Dual I/O Devices (Heavy PDF Coverage!)
- **Input Devices**:
  - **Keyboard**: Most common text input device today.
  - **Joystick**: Cursor/directional gaming & CAD input device.
  - **OMR (Optical Mark Recognition / Reader)**: Reads pencil/pen bubble marks on exam OMR answer sheets and surveys!
  - **MICR (Magnetic Ink Character Recognition)**: Used by the **banking industry** to read magnetic-ink pre-printed cheque numbers rapidly and securely!
  - *(Trap: **COM — Computer Output on Microfilm** is an OUTPUT technology, NOT a data-entry input device!)*
- **Output Devices**:
  - **VDU (Visual Display Unit)**: Monitor/display output device; **VGA** stands for **Video Graphics Array**.
  - **Impact Printers**: Strike an inked ribbon against paper (noisy, supports carbon copies): **Dot-Matrix Printer**, **Daisy-Wheel Printer**, **Line Printer** (used in large computer systems for high-volume printing).
  - **Non-Impact Printers**: No physical strike (quiet, high quality): **Inkjet Printer**, **Laser Printer**, **Thermal Printer**.
  - **Printer Resolution**: Measured in **DPI (Dots Per Inch)**.
- **Both Input & Output Devices**: **Interactive Panel (Touchscreen)**, Modem, Network Interface Card (NIC).

### 3. Binary Memory Size Units (Exact Powers of 2!)
Memorize the exact ladder in **both ascending and descending order**:
- **1 Bit**: Single binary digit (\`0\` or \`1\`).
- **1 Nibble**: **4 bits** (1 Hexadecimal digit).
- **1 Byte**: **8 bits** (2 Nibbles).
- **KB (Kilobyte)**: \`2^{10}\` bytes = 1,024 bytes.
- **MB (Megabyte)**: \`2^{20}\` bytes.
- **GB (Gigabyte)**: **\`2^{30}\`** bytes.
- **TB (Terabyte)**: **\`2^{40}\`** bytes (Note: Tera = \`10^{12}\` decimal or \`2^{40}\` binary!).
- **PB (Petabyte)**: **\`2^{50}\`** bytes.
- **EB (Exabyte)**: \`2^{60}\` bytes.
- **ZB (Zettabyte)**: \`2^{70}\` bytes.
- **YB (Yottabyte)**: \`2^{80}\` bytes.
- **Descending Order (PDF \`ch02-q0023\`)**: **Yottabyte > Zettabyte > Exabyte > Petabyte > Terabyte > Gigabyte > Megabyte > Kilobyte > Byte > Nibble > Bit**!`,
    keyPoints: [
      'CPU ("brain") consists of ALU (arithmetic/logic/decision making), Control Unit ("nerve centre", issues commands without doing data processing), and Registers (store intermediate results).',
      'Silicon is the primary element in computer chips; Motherboard mounts the CPU, memory, and expansion slots.',
      'OMR reads exam answer bubbles; MICR is used by banks for cheques; Dot-Matrix & Line printers are Impact printers; printer resolution is in DPI; VGA = Video Graphics Array; Interactive Panel is both I/O.',
      'A Buffer compensates for speed mismatches between devices; a Program is a passive entity (Process is active).',
      'Memory ladder (ascending): Bit < Nibble (4 bits) < Byte (8 bits) < KB (2¹⁰) < MB (2²⁰) < GB (2³⁰) < TB (2⁴⁰) < PB (2⁵⁰) < EB (2⁶⁰) < ZB (2⁷⁰) < YB (2⁸⁰).',
    ],
    formulas: [
      {
        name: 'Binary Capacity Powers of 2',
        formula: 'KB = 2¹⁰ | MB = 2²⁰ | GB = 2³⁰ | TB = 2⁴⁰ | PB = 2⁵⁰ | EB = 2⁶⁰ | ZB = 2⁷⁰ | YB = 2⁸⁰',
        variables: 'Measured in bytes (1 byte = 8 bits, 1 nibble = 4 bits)',
        derivationOrNote: 'Each step multiplies by 2¹⁰ = 1024.',
        example: '2³⁰ bytes = 1 Gigabyte; 2⁵⁰ bytes = 1 Petabyte.',
      },
    ],
    tables: [
      {
        title: 'Quick Reference: Exam-Tested Peripheral & Hardware Terms',
        headers: ['Device / Term', 'Category', 'Key Exam Fact'],
        rows: [
          ['OMR', 'Input', 'Reads shaded answer bubbles in tests/surveys'],
          ['MICR', 'Input', 'Banking cheques with magnetic iron-oxide ink'],
          ['Dot-Matrix / Line Printer', 'Output (Impact)', 'Physical hammer/pins strike ribbon; Line printer for large systems'],
          ['Laser / Inkjet Printer', 'Output (Non-Impact)', 'Silent, high DPI resolution'],
          ['VDU / VGA', 'Output', 'Visual Display Unit / Video Graphics Array'],
          ['Interactive Panel', 'Input & Output', 'Touch-enabled display working both ways'],
          ['COM', 'Output (NOT Input)', 'Computer Output on Microfilm'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Functional Block Diagram of a Digital Computer',
        caption: 'Control signals flow from CU; data flows Input → Memory ↔ ALU → Output',
        ascii: `                 +-----------------------------------+
                 |       Central Processing Unit     |
                 |  +-------------+  +------------+  |
+-------+        |  | Control Unit|  |  Registers |  |        +--------+
| Input |=======>|  +------+------+  +-----+------+  |=======>| Output |
+-------+        |         | (Control)     | (Data)  |        +--------+
                 |         v               v         |
                 |  +-----------------------------+  |
                 |  | Arithmetic Logic Unit (ALU) |  |
                 |  +--------------+--------------+  |
                 +-----------------|-----------------+
                                   ▲
                                   ▼
                 +-----------------------------------+
                 |   Primary Memory (RAM / ROM)      |
                 +-----------------+-----------------+
                                   ▲
                                   ▼
                 +-----------------------------------+
                 | Secondary Storage (SSD/HDD/Tape)  |
                 +-----------------------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Ordering Large Memory Units (PDF Pattern)',
        problem: 'Arrange Gigabyte, Megabyte, Exabyte, Zettabyte, Petabyte, and Yottabyte in descending order of size.',
        steps: [
          'Map each unit to its binary power of 2: MB=2²⁰, GB=2³⁰, PB=2⁵⁰, EB=2⁶⁰, ZB=2⁷⁰, YB=2⁸⁰.',
          'Sort from largest exponent (80) down to smallest (20): 80 > 70 > 60 > 50 > 30 > 20.',
          'Order: Yottabyte, Zettabyte, Exabyte, Petabyte, Gigabyte, Megabyte.',
        ],
        finalAnswer: 'Yottabyte > Zettabyte > Exabyte > Petabyte > Gigabyte > Megabyte',
      },
    ],
    exceptionsAndSpecialCases: [
      'Remember both decimal (SI: Tera = 10¹²) and binary (IEC/classic CS: TB = 2⁴⁰ bytes) definitions — check whether the MCQ options use powers of 10 or powers of 2!',
      'A stack in computer architecture is simply a reserved region of RAM address space managed in LIFO order by the Stack Pointer (SP).',
    ],
    commonMisconceptions: [
      'Thinking registers cannot store intermediate results — FALSE! Storing intermediate ALU results is one of a register’s primary jobs.',
      'Thinking COM is an input device — COM stands for Computer Output on Microfilm.',
    ],
    examTips: [
      'Mnemonic for large storage units ascending: "**K**ing **M**an **G**ave **T**o **P**eople **E**xtra **Z**ero **Y**ears" (KB, MB, GB, TB, PB, EB, ZB, YB)!',
      'Watch out for "Nerve centre" (= Control Unit) vs "Brain" (= CPU).',
    ],
    realWorldApplications: [
      'Modern cloud data centers measure aggregate storage in Exabytes and Zettabytes, while consumer NVMe SSDs operate in Terabytes.',
    ],
    connectionsToOtherTopics: [
      'Leads directly into Memory Hierarchy & Semiconductor Memory types (next topic) and I/O Organization (Topic 02-09).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0007', 'ch02-q0008', 'ch02-q0010', 'ch02-q0011', 'ch02-q0014', 'ch02-q0016',
      'ch02-q0018', 'ch02-q0020', 'ch02-q0021', 'ch02-q0022', 'ch02-q0023', 'ch02-q0029',
      'ch02-q0035', 'ch02-q0036', 'ch02-q0041', 'ch02-q0042', 'ch02-q0047', 'ch02-q0048',
      'ch02-q0049', 'ch02-q0050', 'ch02-q0051', 'ch02-q0052', 'ch02-q0053', 'ch02-q0057',
      'ch02-q0061', 'ch02-q0064', 'ch02-q0069', 'ch02-q0079', 'ch02-q0083', 'ch02-q0085',
      'ch02-q0086', 'ch02-q0087', 'ch02-q0088', 'ch02-q0089', 'ch02-q0090',
    ],
  },
  {
    subChapterId: '02-02',
    title: 'Memory Hierarchy, Primary Memory (SRAM, DRAM, ROM Variants) & Secondary Storage',
    summaryIntro:
      'No single memory technology is simultaneously ultra-fast, huge, non-volatile, and cheap. Computers therefore stack a Memory Hierarchy from CPU Registers down to Magnetic Tape. Master SRAM vs DRAM, ROM/PROM/EPROM/EEPROM/Flash, Cache levels (L1 < L2 < L3), and optical/magnetic storage physics.',
    definitions: [
      {
        term: 'Memory Hierarchy',
        englishDefinition:
          'A multi-tier organization of storage technologies ordered by speed, capacity, and cost per bit: CPU Registers → Cache (L1, L2, L3) → Main Memory (RAM) → SSD → Magnetic Disk (HDD) → Optical Disc → Magnetic Tape.',
        hinglishExplanation:
          'CPU ke sabse paas sabse chhoti, mehangi aur fastest memory (Registers, Cache) hoti hai, aur neeche jaate-jaate size badhta jaata hai, cost per bit ghatti jaati hai, aur speed kam hoti jaati hai (Magnetic Tape sabse sasta aur slowest).',
      },
      {
        term: 'SRAM (Static RAM) vs DRAM (Dynamic RAM)',
        englishDefinition:
          'SRAM stores each bit in a 6-transistor flip-flop latch (no refresh needed, ultra-fast, lower density, expensive — used in Cache). DRAM stores each bit as electric charge on a tiny 1-transistor + 1-capacitor cell (needs periodic refresh, slower, higher packing density, cheaper — used in Main Memory).',
        hinglishExplanation:
          'SRAM flip-flop (transistors) use karta hai isliye refresh ki zaroorat nahi padti aur bohot fast hota hai (Cache memory mein lagta hai). DRAM capacitor mein charge store karta hai jo leak hota rehta hai, isliye periodic refresh chahiye — yeh dense aur sasta hota hai (Main RAM mein lagta hai).',
      },
      {
        term: 'Non-Volatile Memory (ROM, PROM, EPROM, EEPROM, Flash)',
        englishDefinition:
          'Memory that retains stored data even when power supply is turned off. Used for firmware/BIOS boot code (ROM family) and persistent storage (Flash/SSD/HDD).',
        hinglishExplanation:
          'Power off hone par bhi jo memory apna data nahi khoti usey Non-Volatile memory kehte hain (jaise ROM, PROM, EPROM, EEPROM, Flash, SSD, Hard Disk). RAM volatile hoti hai.',
      },
    ],
    detailedContent: `### 1. Memory Hierarchy Trade-offs (Speed vs Access Time vs Cost/Bit)
Watch the direction of wording in MCQs — **Increasing Access Time** is the EXACT OPPOSITE of **Increasing Speed**!
- **Increasing Access Time (Fastest → Slowest)**: \`CPU Registers < L1 Cache < L2 Cache < L3 Cache < Main Memory (DRAM) < SSD < Magnetic Disk (HDD) < Optical Disc (CD/DVD) < Magnetic Tape\`.
- **Increasing Accessing Speed (Slowest → Fastest)**: \`Magnetic Tape → Optical Disk → Magnetic Disk → SSD → Main Memory (RAM) → Cache → CPU Registers\`.
- **Capacity & Cost**:
  - Cache size relationship: **\`L1 < L2 < L3\`** (L1 is smallest & fastest; L3 is largest & shared across cores).
  - **Minimum cost per bit**: **Magnetic Tape** (sequential access, ideal for archival backups).
  - **Hard Disk**: Largest local capacity among typical PC storage devices; also provides disk swap space backing **Virtual Memory**!

### 2. Primary Memory: RAM vs ROM Variants
- **Main Memory Categories**: Both **RAM** and **ROM** constitute Primary/Main memory (RAM is volatile read/write; ROM is non-volatile permanent firmware that does not routinely update).
- **SRAM vs DRAM**:
  - DRAM is slower than SRAM, has **higher packing density** (more bits per mm²), lower cost/bit, and **requires periodic refreshing**.
  - **CMOS Chip on Motherboard**: Battery-backed low-power **CMOS RAM** storing BIOS settings and real-time clock! (PDF \`ch02-q0033\`!).
- **ROM Family**:
  - **Masked ROM**: Permanently programmed at factory.
  - **PROM**: Programmable once by blowing fuses.
  - **EPROM** (*Erasable Programmable ROM*): Erased by shining **Ultraviolet (UV) light** through a quartz window (erases entire chip).
  - **EEPROM** (*Electrically Erasable Programmable ROM*): Erased and reprogrammed **electrically** byte-by-byte in-circuit.
  - **EAROM** (*Electrically Alterable ROM*): Allows selective erasure/rewriting of part of memory upon error detection!
  - **Flash Memory**: Similar to EEPROM (electrically erasable, non-volatile) but erased in **blocks** for far higher density and **cost-effectiveness** (used in SSDs, USB drives, SD cards).

### 3. Access Methods & Physical Media Geometry
- **Random Access (RAM)**: Any memory location is reached in a **fixed, constant amount of time** independent of its physical address.
- **Sequential Access (Magnetic Tape)**: Must traverse preceding records linearly.
- **Direct / Semi-Random Access (Magnetic Disk, Optical Disk)**: Seek to track/cylinder directly, then rotate sequentially to sector. **Bubble Memory** combines sequential shift-register loops with direct loop selection (combination of sequential & direct access!).
- **CD-ROM Track Geometry**: Stores data on a **single continuous spiral groove/track** (unlike HDD's concentric circular tracks!).
- **Magnetic Disk Capacity**: Depends on tracks per surface × bits/sectors per track × number of recording surfaces (all three!).`,
    keyPoints: [
      'Fastest memory = CPU Registers; smallest to largest cache = L1 < L2 < L3; lowest cost per bit = Magnetic Tape.',
      'SRAM is faster than DRAM and needs no refresh (used for Cache); DRAM has higher packing density, lower cost, and requires periodic refresh (used for Main RAM).',
      'CMOS on a motherboard is a battery-backed RAM chip; Flash memory is a block-erasable, cost-effective variant of EEPROM.',
      'ROM, PROM, EPROM (UV-erasable), EEPROM (electrically erasable), and Flash are Non-Volatile; RAM is Volatile.',
      'CD-ROM stores data on a single continuous spiral groove; Magnetic Disks use concentric tracks; Bubble memory combines sequential and direct access.',
    ],
    formulas: [
      {
        name: 'Magnetic Disk Storage Capacity',
        formula: 'Capacity = (Surfaces) × (Tracks / Surface) × (Sectors / Track) × (Bytes / Sector)',
        variables: 'Double-sided platters give 2 surfaces per platter',
        derivationOrNote: 'Storage capacity depends on all physical geometry factors simultaneously.',
        example: '4 surfaces × 1000 tracks × 64 sectors × 512 B = 128 MB.',
      },
    ],
    tables: [
      {
        title: 'SRAM vs DRAM Detailed Comparison',
        headers: ['Property', 'SRAM (Static RAM)', 'DRAM (Dynamic RAM)'],
        rows: [
          ['Storage Cell', '6-Transistor Flip-Flop latch', '1-Transistor + 1-Capacitor'],
          ['Refresh Required?', 'No', 'Yes (every few milliseconds)'],
          ['Speed (Access Time)', 'Very Fast (1–5 ns)', 'Slower (40–70 ns)'],
          ['Packing Density', 'Low (larger cell area)', 'High (compact cell)'],
          ['Cost per Bit', 'High', 'Low'],
          ['Primary Role', 'CPU Cache (L1/L2/L3)', 'Main System Memory (DDR4/DDR5)'],
        ],
      },
      {
        title: 'Memory Access Mechanisms & Media Examples',
        headers: ['Access Mode', 'How Location is Reached', 'Examples'],
        rows: [
          ['Random Access', 'Constant O(1) time for any address', 'RAM (SRAM, DRAM), ROM'],
          ['Direct Access', 'Direct jump to vicinity + short sequential scan', 'Magnetic Disk (HDD), Optical Disc (CD/DVD)'],
          ['Sequential Access', 'Linear traversal from start', 'Magnetic Tape'],
          ['Associative (Content)', 'Parallel search by key/tag content', 'TLB, Fully Associative Cache'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'The Computer Memory Hierarchy Pyramid',
        caption: 'Moving down: Speed ↓, Cost/bit ↓, Access Time ↑, Capacity ↑',
        ascii: `                 /\\          CPU Registers   (<1 ns, Bytes)
                /  \\         L1 / L2 / L3    (1–15 ns, KB–MB)
               /----\\        Main RAM (DRAM) (50–100 ns, GB)
              /------\\       Flash / SSD     (25–100 μs, TB)
             /--------\\      Magnetic HDD    (5–10 ms, Multi-TB)
            /----------\\     Optical CD/DVD  (50–150 ms)
           /____________\\    Magnetic Tape   (Seconds, Lowest Cost/Bit)`,
      },
    ],
    workedExamples: [
      {
        title: 'Ordering Storage Devices by Access Time (PDF Pattern)',
        problem: 'Arrange (A) SSD, (B) Optical Disc, (C) DRAM, (D) Cache, (E) Registers in INCREASING order of access time.',
        steps: [
          'Increasing access time means SMALLEST access time (fastest) FIRST, LARGEST access time (slowest) LAST.',
          'Fastest to slowest: Registers (E) < Cache (D) < DRAM (C) < SSD (A) < Optical Disc (B).',
        ],
        finalAnswer: 'E, D, C, A, B',
      },
    ],
    exceptionsAndSpecialCases: [
      'Read carefully whether an MCQ asks for "increasing order of access TIME" (Fastest → Slowest) or "increasing order of access SPEED" (Slowest → Fastest)!',
      'Unit of transfer for Main Memory is the memory word (width of data bus), whereas for Secondary Disk it is a Block/Sector — watch true/false traps like ch02-q0027!',
    ],
    commonMisconceptions: [
      'Saying "RAM and ROM are both volatile" — FALSE! RAM is volatile; ROM is non-volatile.',
      'Thinking CD-ROM has concentric circular tracks like an HDD — CD-ROM has ONE continuous spiral track from center to outer edge!',
    ],
    examTips: [
      'Spot the buzzwords: "needs periodic refresh" => DRAM; "similar to EEPROM but cost-effective" => Flash memory; "motherboard CMOS chip" => RAM; "single continuous spiral groove" => CD-ROM.',
    ],
    realWorldApplications: [
      'Modern computers combine 64 KB L1 SRAM, 32 MB L3 SRAM, 16–64 GB DDR5 DRAM, and 1–4 TB NVMe NAND Flash SSD to deliver near-SRAM speed at near-SSD capacity.',
    ],
    connectionsToOtherTopics: [
      'Directly prepares for AMAT calculations (Topic 02-06) and Cache Mapping / Chip Sizing (Topic 02-08).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0012', 'ch02-q0013', 'ch02-q0015', 'ch02-q0017', 'ch02-q0019', 'ch02-q0024',
      'ch02-q0025', 'ch02-q0026', 'ch02-q0027', 'ch02-q0028', 'ch02-q0030', 'ch02-q0031',
      'ch02-q0032', 'ch02-q0033', 'ch02-q0034', 'ch02-q0037', 'ch02-q0038', 'ch02-q0039',
      'ch02-q0040', 'ch02-q0043', 'ch02-q0044', 'ch02-q0045', 'ch02-q0046', 'ch02-q0055',
      'ch02-q0060', 'ch02-q0068', 'ch02-q0073', 'ch02-q0074', 'ch02-q0076', 'ch02-q0077',
      'ch02-q0078', 'ch02-q0080', 'ch02-q0081', 'ch02-q0082',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 02-03: MACHINE INSTRUCTION (7 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-03',
    title: 'Machine Instructions, Register Transfer Language (RTL) & Micro-Operations',
    summaryIntro:
      'At the hardware boundary, every high-level statement compiles into binary Machine Instructions, and each machine instruction executes as a sequence of elementary hardware Micro-Operations described in Register Transfer Language (RTL).',
    definitions: [
      {
        term: 'Machine Code (Machine Instruction)',
        englishDefinition:
          'A binary bit pattern (sequence of 0s and 1s) directly understood and executed by the CPU hardware to perform a primitive operation.',
        hinglishExplanation:
          'Computer hardware sirf 0 aur 1 ke patterns samajhta hai — inhi binary bits se bane instructions ko Machine Code / Machine Instructions kehte hain.',
      },
      {
        term: 'Micro-Operation',
        englishDefinition:
          'An elementary operation executed directly on data stored inside CPU registers during a single clock pulse (classified into 4 categories: Register Transfer, Arithmetic, Logic, and Shift).',
        hinglishExplanation:
          'CPU ke registers mein rakhe data par ek clock cycle mein hone wale sabse chhote elementary operation ko Micro-operation kehte hain. Iske 4 types hote hain: Register Transfer, Arithmetic, Logic, aur Shift.',
      },
      {
        term: 'Register Transfer Language (RTL)',
        englishDefinition:
          'A symbolic hardware notation using arrows (←) to express micro-operations among CPU registers concisely, e.g., R3 ← R1 + R2’ + 1 (2’s complement subtraction).',
        hinglishExplanation:
          'RTL ek symbolic notation hai jisme arrow (←) se dikhate hain ki kis register se kis register mein data transfer ya operate ho raha hai — jaise R3 ← R1 + R2’ + 1 ka matlab hai R1 mein R2 ka 2’s complement jodkar R3 mein rakhna (yaani R1 - R2)!',
      },
    ],
    detailedContent: `### 1. The Four Classes of Micro-Operations (Mano Classification)
Digital computer micro-operations are classified into **4 categories** (\`ch02-q0092\`):
1. **Register Transfer Micro-operations**: Move binary data unmodified between registers (\`R2 ← R1\`, \`MAR ← PC\`).
2. **Arithmetic Micro-operations**: Perform numeric operations on register contents:
   - Addition: \`R3 ← R1 + R2\`
   - 1's Complement: \`R2 ← R2'\`
   - 2's Complement (Negation): \`R2 ← R2' + 1\`
   - **Subtraction via 2's Complement (\`ch02-q0091\`)**: \`R3 ← R1 + R2' + 1\` (Content of \`R1\` plus the 2's complement of \`R2\` transferred to \`R3\`!).
   - Increment / Decrement: \`R1 ← R1 + 1\`, \`R1 ← R1 - 1\`.
3. **Logic Micro-operations**: Bitwise operations on each bit independently (\`R1 ← R1 ⊕ R2\`, AND/Mask, OR/Selective-Set, XOR/Selective-Complement).
   - Example (\`ch02-q0093\`): \`R1 = 1010\`, \`R2 = 1100\`. Executing \`R1 ← R1 ⊕ R2\` yields \`R1 = 1010 ⊕ 1100 = 0110\`, while \`R2\` remains unchanged (\`1100\`)!
4. **Shift Micro-operations**: Logical shift (\`shl, shr\`), Circular/Rotate (\`cil, cir\`), and Arithmetic shift (\`ashl, ashr\`).

### 2. Address Bus Width & Addressable Memory Units
If a processor has a \`k\`-bit address bus, it can generate **\`2^k\` distinct memory addresses** (addressable locations):
- \`10\`-bit address bus → \`2^{10} = 1024\` locations (\`1 K\`).
- \`16\`-bit address bus (Intel 8085) → \`2^{16} = 65,536 = 64 K\` locations (last address \`FFFFH\`).
- \`20\`-bit address bus (Intel 8086) → \`2^{20} = 1 MB\`.
- \`32\`-bit address bus → \`2^{32} = 4 GB\`.

### 3. Evaluating Expressions Using Machine Instructions
Evaluating \`Y = (A - B) / (C + D × E)\` demonstrates how machine instructions map to CPU organizations (\`ch02-q0096, ch02-q0097\`):
- **3-Address Instructions** (short code, needs 3 operand fields):
  \`SUB Y, A, B\` → \`MPY T, D, E\` → \`ADD T, T, C\` → \`DIV Y, Y, T\` (4 instructions!).
- **1-Address Instructions** (Accumulator-based, all ops use implicit \`AC\`):
  \`LOAD D\` → \`MPY E\` → \`ADD C\` → \`STORE Y\` (temp) → \`LOAD A\` → \`SUB B\` → \`DIV Y\` → \`STORE Y\` (8 instructions!).`,
    keyPoints: [
      'Micro-operations are classified into 4 types: Register Transfer, Arithmetic, Logic, and Shift.',
      'RTL statement R3 ← R1 + R2’ + 1 computes R1 plus the 2’s complement of R2 (i.e., R1 - R2) and stores it in R3.',
      'A k-bit address bus addresses 2^k memory locations (10-bit -> 1024; 16-bit -> 64K up to FFFFH).',
      'In R1 ← R1 ⊕ R2, only the destination register R1 changes; source register R2 remains unmodified.',
    ],
    formulas: [
      {
        name: 'Addressable Memory Locations',
        formula: 'Addressable Units = 2^k',
        variables: 'k = number of bits (lines) in the address bus',
        derivationOrNote: 'Each binary pattern on the k lines selects one unique memory cell (typically 1 byte).',
        example: 'k = 10 => 2¹⁰ = 1024 locations.',
      },
    ],
    tables: [
      {
        title: 'Four Classes of Hardware Micro-Operations',
        headers: ['Class', 'RTL Examples', 'Hardware Unit Used'],
        rows: [
          ['Register Transfer', 'MAR ← PC, IR ← M[MAR]', 'Internal Bus & MUX'],
          ['Arithmetic', 'R3 ← R1 + R2, R3 ← R1 + R2’ + 1', 'Binary Adder / ALU'],
          ['Logic', 'R1 ← R1 ∧ R2 (Mask), R1 ← R1 ⊕ R2', 'Bitwise Logic Gates'],
          ['Shift', 'R1 ← shl R1, R1 ← ashr R1', 'Combinational Shifter'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Evaluating Y = (A - B) / (C + D * E) in 3-Address vs 1-Address Code',
        language: 'asm',
        code: `; --- 3-Address Format (4 instructions) ---
SUB Y, A, B      ; Y ← M[A] - M[B]
MPY T, D, E      ; T ← M[D] * M[E]
ADD T, T, C      ; T ← T + M[C]
DIV Y, Y, T      ; Y ← Y / T

; --- 1-Address Accumulator Format (8 instructions) ---
LOAD  D          ; AC ← M[D]
MPY   E          ; AC ← AC * M[E]
ADD   C          ; AC ← AC + M[C]
STORE Y          ; M[Y] ← AC  (save denominator)
LOAD  A          ; AC ← M[A]
SUB   B          ; AC ← AC - M[B]
DIV   Y          ; AC ← AC / M[Y]
STORE Y          ; M[Y] ← AC`,
        explanation:
          '3-address code minimizes instruction count using explicit destinations, whereas 1-address code uses an implicit Accumulator (AC) and must temporarily spill the denominator to memory.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'Tracing 8085 Bitwise XOR & Accumulator Arithmetic (PDF Pattern)',
        problem: 'Trace: MVI A, 35H ; MOV B, A ; STC ; CMC ; RAR ; XRA B — or simple R1=1010, R2=1100 with R1 ← R1 ⊕ R2.',
        steps: [
          'Given R1 = 1010 and R2 = 1100.',
          'Compute bitwise XOR: bit3: 1⊕1=0, bit2: 0⊕1=1, bit1: 1⊕0=1, bit0: 0⊕0=0 -> 0110.',
          'Store result into destination R1 = 0110; source R2 stays 1100.',
        ],
        finalAnswer: 'R1 = 0110, R2 = 1100',
      },
    ],
    exceptionsAndSpecialCases: [
      'When evaluating Y = (A - B)/(C + D×E) in 1-address code, always compute the denominator (C + D×E) FIRST and store it in Y, then compute the numerator in AC and execute DIV Y — because DIV divides AC by M[Y] (not M[Y] by AC)!',
    ],
    commonMisconceptions: [
      'Thinking R3 ← R1 + R2’ + 1 computes R1 + R2 + 1 — the bar/prime on R2 means 1’s complement, so R2’ + 1 is the 2’s complement (-R2)!',
    ],
    examTips: [
      'Check numerator vs denominator order in 1-address DIV instructions: AC is always the dividend and the memory operand is the divisor.',
    ],
    realWorldApplications: [
      'RTL notation is directly compiled into hardware description languages (Verilog/VHDL) to synthesize modern CPU datapaths.',
    ],
    connectionsToOtherTopics: [
      'Connects to Opcodes & Operands (Topic 02-04), Instruction Formats (Topic 02-11), and 8085 Assembly (Topic 02-14).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0091', 'ch02-q0092', 'ch02-q0093', 'ch02-q0094', 'ch02-q0095', 'ch02-q0096', 'ch02-q0097'],
  },

  // =========================================================================
  // SUBCHAPTER 02-04: OP CODES AND OPERANDS (5 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-04',
    title: 'Opcodes, Operands, Basic Computer Instruction Classification & Indirect Mode',
    summaryIntro:
      'Every machine instruction consists of two fundamental parts: the Opcode (what operation to perform) and the Operand(s) (what data or address to operate on). This topic covers opcode bit capacity, Mano’s Basic Computer instruction encoding, indirect addressing memory references, and disk rotational latency.',
    definitions: [
      {
        term: 'Opcode (Operation Code) & Operand',
        englishDefinition:
          'The Opcode is the bit field of a machine instruction specifying the operation to be executed (ADD, LOAD, JMP); an n-bit opcode supports up to 2^n distinct operations. The Operand specifies the data value, register, or memory address on which the operation acts.',
        hinglishExplanation:
          'Machine instruction ke do main hisse hote hain: OPCODE (batata hai KYA kaam karna hai, jaise ADD ya MOV — n bits se 2^n alag operations ban sakte hain) aur OPERAND (batata hai KIS data ya address par kaam karna hai).',
      },
      {
        term: 'Direct vs Indirect Mode Bit (I)',
        englishDefinition:
          'A 1-bit field in an instruction distinguishing Direct Addressing (I = 0: address field holds the Effective Address, requiring 1 memory reference for operand) from Indirect Addressing (I = 1: address field points to a memory word holding the Effective Address, requiring 2 memory references for operand).',
        hinglishExplanation:
          'Direct aur Indirect addressing mein farq batane ke liye sirf 1 mode bit (I) chahiye: I=0 matlab Direct (1 memory access mein operand mil jaata hai), I=1 matlab Indirect (pehle pointer padho, phir us address se operand padho — total 2 memory references!).',
      },
    ],
    detailedContent: `### 1. Anatomy of a Machine Instruction (Mano's 16-Bit Basic Computer)
In M. Morris Mano's classic 16-bit Basic Computer architecture (directly tested in PDF \`ch02-q0099\`!):
- Bit \`15\`: Mode bit \`I\` (\`0\` = Direct, \`1\` = Indirect).
- Bits \`14–12\`: **3-bit Opcode** (\`000\` to \`111\`).
- Bits \`11–0\`: 12-bit Address / Operation field.

This cleanly divides ALL instructions into **3 mutually exclusive classes**:
1. **Memory-Reference Instructions**: Opcode is **\`000\` through \`110\`** (7 opcodes: \`AND, ADD, LDA, STA, BUN, BSA, ISZ\`), with \`I = 0\` (direct) OR \`I = 1\` (indirect).
2. **Register-Reference Instructions**: Opcode = **\`111\`** AND Mode bit **\`I = 0\`** (bits 11–0 specify 12 register ops like \`CLA, CMA, INC, HLT\` — does NOT reference memory!).
3. **Input-Output (I/O) Instructions**: Opcode = **\`111\`** AND Mode bit **\`I = 1\`** (bits 11–0 specify I/O ops like \`INP, OUT, SKI, ION\` — does NOT reference memory!).

### 2. Opcode Capacity & Memory References
- An \`n\`-bit fixed opcode encodes **\`2^n\`** distinct operations (e.g., 4-bit opcode → 16 ops; 6-bit opcode → 64 ops).
- **Operand Fetch Memory References** (excluding instruction fetch itself):
  - Immediate / Register: **0** memory references.
  - Direct / Register Indirect: **1** memory reference.
  - Memory Indirect: **2** memory references (1st to read pointer EA, 2nd to read actual operand!).

### 3. Magnetic Disk Access Time Components (PDF Overlap in 02-04/02-05)
Total disk read/write latency = **Seek Time + Rotational Delay (Latency) + Data Transfer Time**:
- **Seek Time**: Time to move the R/W head radially in or out to the target **track/cylinder**.
- **Rotational Delay (Latency)**: Time waiting for the spinning platter to bring the desired **sector** directly under the R/W head (average = \`0.5 × revolution time\`).`,
    keyPoints: [
      'A machine instruction consists of Opcode + Operand(s); an n-bit opcode represents up to 2^n distinct operations.',
      'In Mano’s Basic Computer: Opcode 000–110 = Memory-Reference; (I=0, Opcode=111) = Register-Reference; (I=1, Opcode=111) = I/O Instruction.',
      'Fetching an operand in Memory Indirect addressing requires 2 memory references (1 for effective address, 1 for operand).',
      'Disk Seek Time = moving head to track; Rotational Delay = waiting for desired sector to spin under the R/W head.',
    ],
    formulas: [
      {
        name: 'Maximum Operations from Fixed Opcode Width',
        formula: 'Max Operations = 2^n',
        variables: 'n = opcode width in bits',
        derivationOrNote: 'Can be extended beyond 2^n for shorter-operand instructions via Expanding Opcodes.',
        example: '8-bit opcode supports 2⁸ = 256 operations.',
      },
      {
        name: 'Average Disk Access Time',
        formula: 'T_access = T_seek + T_rotational + T_transfer  (where avg T_rotational = 1 / (2 × RPS))',
        variables: 'RPS = revolutions per second (RPM / 60)',
        derivationOrNote: 'Seek moves radially across tracks; Rotational delay waits for target sector.',
        example: 'At 6000 RPM (100 RPS), 1 revolution = 10 ms, so average rotational delay = 5 ms.',
      },
    ],
    tables: [
      {
        title: 'Mano Basic Computer Instruction Classification (16-Bit Format)',
        headers: ['Instruction Class', 'Mode Bit (I)', 'Opcode (Bits 14–12)', 'Bits 11–0 Meaning'],
        rows: [
          ['Memory-Reference (Direct)', '0', '000 to 110', '12-bit Effective Address'],
          ['Memory-Reference (Indirect)', '1', '000 to 110', '12-bit Pointer Address'],
          ['Register-Reference', '0', '111', 'Register operation selector'],
          ['Input-Output (I/O)', '1', '111', 'I/O operation selector'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '16-Bit Basic Computer Instruction Word Format',
        caption: 'Bit 15 = Mode (I), Bits 14-12 = Opcode, Bits 11-0 = Address / Micro-op',
        ascii: `+----+--------------+-----------------------------------------+
| 15 | 14   13   12 | 11  10   9   8   7   6   5  4  3  2  1 0|
+----+--------------+-----------------------------------------+
| I  |    Opcode    |           Address / Operation           |
+----+--------------+-----------------------------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Non-Memory-Reference Instructions (PDF Pattern)',
        problem: 'Which of these do NOT represent a memory-reference instruction? (A) I=1, op=010; (B) I=0, op=111; (C) I=0, op=101; (D) I=1, op=111.',
        steps: [
          'Memory-reference instructions have opcodes 000 through 110 (regardless of whether I=0 or I=1).',
          '(A) op=010 -> Memory-reference (indirect). (C) op=101 -> Memory-reference (direct).',
          '(B) I=0, op=111 -> Register-reference (NOT memory-reference).',
          '(D) I=1, op=111 -> I/O instruction (NOT memory-reference).',
        ],
        finalAnswer: '(B) and (D) only',
      },
    ],
    exceptionsAndSpecialCases: [
      'When counting TOTAL memory references for an indirect instruction (including instruction fetch itself), the total is 3 (1 fetch instruction + 1 fetch EA + 1 fetch operand); when asked "to fetch an operand in indirect addressing", the answer is 2!',
    ],
    commonMisconceptions: [
      'Thinking I=1 with opcode 010 is an I/O instruction — I/O instructions require BOTH I=1 AND opcode=111!',
      'Swapping Seek Time (moving arm to track) and Rotational Delay (waiting for sector under head).',
    ],
    examTips: [
      'Memorize the single rule: opcode 111 is NEVER a memory-reference instruction in Mano’s basic computer!',
    ],
    realWorldApplications: [
      'x86 and ARM ISAs use prefix/escape opcodes (exact generalization of Mano’s opcode=111) to pack hundreds of vector/SIMD and system instructions cleanly.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Instruction Cycle (Topic 02-05), Expanding Opcodes (Topic 02-11), and Addressing Modes (Topic 02-13).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0098', 'ch02-q0099', 'ch02-q0100', 'ch02-q0101', 'ch02-q0102'],
  },

  // =========================================================================
  // SUBCHAPTER 02-05: INSTRUCTION CYCLE (22 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-05',
    title: 'Instruction Cycle, Fetch-Decode-Execute Micro-Sequence & Bus Bandwidth',
    summaryIntro:
      'Every program runs by repeating one fundamental loop inside the CPU: the Instruction Cycle (Fetch → Decode → Effective Address / Operand Fetch → Execute → Store). Understanding the exact register-level fetch sequence (PC → MAR → Memory → MBR → IR), datapath structure, and bus bandwidth numericals is crucial for Chapter 02.',
    definitions: [
      {
        term: 'Instruction Cycle',
        englishDefinition:
          'The complete sequence of steps performed by the CPU to process a single machine instruction: Fetch Instruction (FI) → Decode Instruction (DI) → Calculate Effective Address (EA) → Fetch Operands (FO) → Execute (E) → Store Result (SR).',
        hinglishExplanation:
          'Ek machine instruction ko memory se laakar poora execute karne mein CPU jo steps leta hai usey Instruction Cycle kehte hain: Fetch -> Decode -> Effective Address / Operand Fetch -> Execute -> Store Result.',
      },
      {
        term: 'Datapath',
        englishDefinition:
          'The collection of functional hardware units inside the CPU that hold and process data and instructions — specifically the Fetch/Decode unit (FD), ALU, Register File, and internal connecting buses.',
        hinglishExplanation:
          'CPU ke andar jahan se actual data aur instructions guzarte aur process hote hain (Fetch/Decode hardware + ALU + Register File + internal buses), us poori assembly ko Datapath kehte hain.',
      },
      {
        term: 'Instruction Cycle vs Machine Cycle vs T-State',
        englishDefinition:
          'A T-state is one clock period. A Machine Cycle is one bus operation (opcode fetch, memory read/write, I/O read/write) lasting several T-states. An Instruction Cycle consists of 1 or more machine cycles (in a single-cycle generic processor, 1 instruction cycle = 1 machine cycle).',
        hinglishExplanation:
          'Ek clock tick = 1 T-state; ek memory/IO bus operation = 1 Machine Cycle (3–6 T-states); aur ek poora instruction execute hone mein 1 ya zyada Machine Cycles lagte hain.',
      },
    ],
    detailedContent: `### 1. Exact Step-by-Step Fetch Cycle Micro-Operations (PDF \`ch02-q0109\`!)
During the **Fetch phase**, data flows through registers in this strict order:
**\`PC → MAR → Memory → MBR (MDR) → IR\`** (Order: **D → C → A → B → E**!)
1. \`T_0\`: \`MAR ← PC\` (Place address of next instruction onto address bus via MAR).
2. \`T_1\`: \`MBR ← M[MAR]\`, \`PC ← PC + 1\` (Read instruction word from Main Memory into Memory Buffer Register AND increment Program Counter simultaneously!).
3. \`T_2\`: \`IR ← MBR\` (Load fetched instruction into Instruction Register for decoding).

### 2. Complete 6-Stage Instruction Execution Sequence (\`ch02-q0104, q0108, q0110, q0113\`)
- **Minimal 3-step cycle**: **Fetch → Decode → Execute**.
- **Mano 4-step cycle**: **Fetch instruction → Decode instruction → Read Effective Address (if indirect) → Execute instruction**.
- **Detailed 6-step cycle**: **Fetch Instruction (FI) → Decode Instruction (DI) → Calculate Effective Address (EA) → Fetch Operands (FO) → Execute (E) → Store Result (SR)**.
- **Note on Interrupts (\`ch02-q0117\`)**: The basic instruction cycle comprises Fetch, Decode, Indirect, and Execute; handling an interrupt occurs in a separate *Interrupt Cycle* checked between instructions (so "Handle an interrupt" is not part of the basic core instruction execution cycle itself when contrasted with Fetch/Decode/Execute!).

### 3. Bus Data Transfer Rate & Memory Bandwidth Numericals (PDF \`ch02-q0106, q0107\`)
- **Formula**: \`Max Bandwidth = (Bus Clock Frequency / Clock Cycles per Bus Cycle) × (Data Bus Width in Bytes)\`.
- **Example 1 (\`ch02-q0106\`)**: 32-bit microprocessor with **16-bit (= 2 bytes)** external data bus, **8 MHz** clock, **4 clock cycles per bus cycle**:
  - Bus cycles/sec = \`8 × 10^6 / 4 = 2 × 10^6\` bus cycles/sec.
  - Max data transfer rate = \`2 × 10^6 × 2 bytes = 4 × 10^6 bytes/sec\` (4 MB/sec)! Notice the internal CPU width (32-bit) is a distractor — external bandwidth depends on the **16-bit external data bus**!
- **Example 2 (\`ch02-q0107\`)**: 1 MIPS CPU, 4 machine cycles/instruction, 50% of machine cycles are bus cycles (2 bus cycles/instruction), each bus cycle transfers 1 byte or let's check DMA/bus rate — with 1M instructions/sec × 4 cycles = 4M cycles/sec; if a device steals or uses bandwidth, compute exact bytes/sec cleanly!`,
    keyPoints: [
      'Exact Fetch sequence: PC → MAR → Memory → MBR → IR (simultaneously PC ← PC + 1).',
      'Full 6-step instruction cycle order: FI → DI → EA → FO → E → SR (short form: Fetch → Decode → Execute).',
      'CPU Datapath = Fetch/Decode hardware (FD) + ALU + Register File.',
      'External bus data transfer rate = (Clock Frequency / Clocks per Bus Cycle) × (External Data Bus Width in Bytes).',
    ],
    formulas: [
      {
        name: 'Maximum External Bus Bandwidth',
        formula: 'Bandwidth = (f_clock / C_bus) × (W_data / 8)  bytes/sec',
        variables: 'f_clock = clock Hz, C_bus = clocks per bus cycle, W_data = external data bus width in bits',
        derivationOrNote: 'External bus width (not internal register width!) caps memory transfer speed.',
        example: '8 MHz clock, 4 clocks/bus cycle, 16-bit (2 B) data bus => (8M/4) × 2 = 4 × 10⁶ bytes/sec.',
      },
    ],
    tables: [
      {
        title: 'Fetch Phase RTL Micro-Operations',
        headers: ['Clock Step', 'RTL Micro-Operation', 'Purpose'],
        rows: [
          ['T0', 'MAR ← PC', 'Transfer next instruction address to Memory Address Register'],
          ['T1', 'MBR ← Memory[MAR] ; PC ← PC + 1', 'Fetch word from RAM into MBR and advance PC'],
          ['T2', 'IR ← MBR', 'Move instruction to Instruction Register for CU decoding'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'RTL of Basic Instruction Cycle (Fetch + Indirect + Execute)',
        language: 'text',
        code: `T0: MAR ← PC
T1: MBR ← M[MAR],  PC ← PC + 1
T2: IR  ← MBR,     Decode Opcode(IR[14:12]),  I ← IR[15],  MAR ← IR[11:0]
T3: IF (Opcode != 111 AND I == 1) THEN MAR ← M[MAR]   ; Indirect cycle
T4+: Execute decoded operation in ALU / Memory / I/O`,
        explanation:
          'Shows how every instruction starts identically with T0–T2 before branching based on Opcode and Mode bit I.',
      },
    ],
    diagrams: [
      {
        title: 'Instruction Fetch Data Flow Through CPU Registers',
        caption: 'Strict sequence: PC → MAR → Main Memory → MBR → IR',
        ascii: `+----+     +-----+     +-------------+     +-----+     +----+
| PC |────►| MAR |────►| Main Memory |────►| MBR |────►| IR |──► Control Unit
+----+     +-----+     +-------------+     +-----+     +----+
  │
  └──► (+1) ──► Next Instruction Address`,
      },
    ],
    workedExamples: [
      {
        title: 'Maximum External Bus Transfer Rate (PDF Pattern)',
        problem:
          'A 32-bit microprocessor has a 16-bit external data bus, an 8 MHz clock, and a minimum bus cycle of 4 clock cycles. Compute the maximum data transfer rate.',
        steps: [
          'Bus cycles per second = 8,000,000 / 4 = 2,000,000 bus cycles/sec.',
          'Bytes transferred per bus cycle = 16 bits / 8 = 2 bytes.',
          'Maximum transfer rate = 2,000,000 × 2 bytes/sec = 4 × 10⁶ bytes/sec (4 MB/s).',
        ],
        finalAnswer: '4 × 10⁶ bytes/sec',
      },
    ],
    exceptionsAndSpecialCases: [
      'In a byte-addressable 32-bit machine (4-byte fixed instructions), PC increments by +4 (not +1) during fetch!',
    ],
    commonMisconceptions: [
      'Using the internal CPU word size (32-bit) instead of the external data bus width (16-bit) when computing memory bus bandwidth.',
      'Putting IR before MBR in the fetch sequence — memory always reads into MBR/MDR first, then transfers to IR!',
    ],
    examTips: [
      'Remember the fetch chain acronym **P-M-M-M-I**: **P**C → **M**AR → **M**emory → **M**BR → **I**R!',
      'Remember 6-step order: **FI → DI → EA → FO → E → SR**.',
    ],
    realWorldApplications: [
      'Modern out-of-order superscalar CPUs still preserve the exact architectural semantics of Fetch-Decode-Execute while overlapping hundreds of micro-ops internally.',
    ],
    connectionsToOtherTopics: [
      'Directly leads to RISC/CISC & Pipelining (next topic & Topic 02-10) and Control Unit design (Topic 02-07).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0104', 'ch02-q0105', 'ch02-q0106', 'ch02-q0107', 'ch02-q0108', 'ch02-q0109',
      'ch02-q0110', 'ch02-q0113', 'ch02-q0116', 'ch02-q0117', 'ch02-q0122',
    ],
  },
  {
    subChapterId: '02-05',
    title: 'RISC vs CISC Design Philosophy & Dynamic Pipeline Reservation Tables',
    summaryIntro:
      'Processor instruction sets evolved along two classic philosophies — CISC (Complex Instruction Set Computer) and RISC (Reduced Instruction Set Computer) — and modern pipelines schedule multi-function units using Reservation Tables. Both topics are high-yield in BPSC, GATE, and UGC-NET.',
    definitions: [
      {
        term: 'RISC (Reduced Instruction Set Computer)',
        englishDefinition:
          'An ISA design philosophy featuring a small set of simple, fixed-length instructions, a strict Load/Store memory model, a large general-purpose register file, hardwired control, and single-cycle pipelined execution.',
        hinglishExplanation:
          'RISC mein sirf essential, simple aur FIXED-LENGTH instructions hote hain (variable-length nahi!), saare arithmetic ops sirf registers par hote hain (Load/Store architecture), aur hardwired control + pipelining ki wajah se speed bohot tez hoti hai (jaise ARM, RISC-V, MIPS).',
      },
      {
        term: 'CISC (Complex Instruction Set Computer)',
        englishDefinition:
          'An ISA philosophy featuring a large repertoire of complex, variable-length instructions, rich memory-to-memory addressing modes, fewer general-purpose registers, and microprogrammed control units.',
        hinglishExplanation:
          'CISC mein bohot saare complex aur VARIABLE-LENGTH instructions hote hain jo ek hi instruction mein memory access + calculation kar sakte hain, aur zyada tar microprogrammed control unit use hota hai (jaise Intel x86).',
      },
      {
        term: 'Reservation Table (Dynamic / Nonlinear Pipeline)',
        englishDefinition:
          'A 2D timing matrix (rows = pipeline stages/resources, columns = clock cycles) marking with an "X" which stages are used at each clock tick by a task; essential for analyzing collisions in nonlinear dynamic pipelines.',
        hinglishExplanation:
          'Dynamic / nonlinear pipeline mein jab koi task ek hi stage ko dobara reuse kare (feedback loops), toh kis clock cycle mein kaun si stage busy hai yeh dikhane ke liye Reservation Table banayi jaati hai taaki structural collisions se bacha ja sake.',
      },
    ],
    detailedContent: `### 1. RISC vs CISC — Point-by-Point Exam Comparison
- **Instruction Length**: RISC uses **Fixed-length** (easily decoded in 1 cycle; "variable-length instruction format" is **NOT** a RISC characteristic — PDF \`ch02-q0112\`!); CISC uses **Variable-length** (1 to 15 bytes in x86).
- **Memory Access**: RISC is strictly **Load/Store** (only LOAD and STORE touch memory; ALU ops use registers only). CISC allows memory-to-memory & register-to-memory ALU instructions.
- **Control Unit**: RISC uses **Hardwired Control** (fast); CISC traditionally uses **Microprogrammed Control** (flexible for complex instructions).
- **Register Count & Addressing Modes**: RISC has **many registers** (32–128, register windows) and **few addressing modes** (3–5); CISC has **fewer registers** and **many addressing modes** (12–24).
- **Compiler vs Hardware**: RISC relies more on an optimizing compiler and achieves **CPI ≈ 1** with deep pipelining; CISC minimizes assembly code size.

### 2. Pipelining Basics & Reservation Tables
- **Pipelining Principle**: Exploits **Instruction-Level Parallelism (ILP)** by overlapping execution of multiple instructions across \`k\` stages.
- **Completion Time Formula**: For a \`k\`-stage pipeline executing \`N\` instructions (1 clock cycle per stage, no stalls):
  - First instruction finishes after **\`k\` cycles**; thereafter **1 instruction rolls out every single clock cycle**!
  - \`N\`-th instruction finishes after **\`k + N - 1\`** clock cycles!
    - Example 1 (\`ch02-q0120\`): In a **5-stage** pipeline, after **4 clock cycles** (i.e., starting at cycle 5), one instruction finishes every clock cycle!
    - Example 2 (\`ch02-q0121\`): In a **7-stage** pipeline, the **2nd instruction** completes at cycle \`7 + 2 - 1 = 8\`!
- **Speedup Formula (\`ch02-q0114\`)**: With equal stage times \`τ\`, non-pipelined time \`= k · N · τ\` and pipelined time \`= (k + N - 1) · τ\`:
  - **\`S = (k · N) / (k + N - 1)\`** (approaches \`k\` as \`N → ∞\`).
- **Nonlinear Pipeline Reservation Table**:
  - **Forbidden Latency Set \`F\`**: Differences between column indices of \`X\`s in the **same row** (launching a second task after a forbidden latency causes a hardware collision!).
  - **Collision Vector \`C\`**: Binary vector with \`1\` at forbidden latencies and \`0\` at permissible latencies.`,
    keyPoints: [
      'RISC features fixed-length easily decoded instructions, Load/Store architecture, large register files, and hardwired control; variable-length instructions belong to CISC.',
      'Pipelining exploits Instruction-Level Parallelism (ILP); N instructions through a k-stage ideal pipeline take (k + N - 1) clock cycles.',
      'Ideal pipeline speedup S = (k · N) / (k + N - 1), approaching k for large N.',
      'Reservation Tables track resource usage across clock cycles in nonlinear/dynamic pipelines to prevent stage collisions.',
    ],
    formulas: [
      {
        name: 'Ideal k-Stage Pipeline Completion Time & Speedup',
        formula: 'T_pipe = (k + N - 1) · τ   |   Speedup S = (k · N) / (k + N - 1)',
        variables: 'k = pipeline stages, N = number of instructions, τ = stage clock period',
        derivationOrNote: 'Unpipelined execution takes k·N·τ; as N → ∞, S → k.',
        example: '7-stage pipeline, 2nd instruction finishes at 7 + 2 - 1 = 8th clock cycle.',
      },
    ],
    tables: [
      {
        title: 'RISC vs CISC Architecture Comparison',
        headers: ['Characteristic', 'RISC', 'CISC'],
        rows: [
          ['Instruction Length', 'Fixed-length (e.g., 32-bit)', 'Variable-length (1–15 bytes)'],
          ['Instruction Count', 'Small, simple, essential set', 'Large, complex set'],
          ['Memory Operations', 'Load/Store only', 'Memory-to-memory allowed'],
          ['Control Unit', 'Hardwired', 'Microprogrammed'],
          ['Registers', 'Large register file (32+)', 'Fewer registers'],
          ['Target CPI', 'Close to 1 (pipelined)', 'Multi-cycle (2–15+ cycles)'],
          ['Examples', 'ARM, RISC-V, MIPS, SPARC', 'Intel x86, VAX, Motorola 68000'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Example 3-Stage Nonlinear Pipeline Reservation Table',
        caption: 'Stage S1 is used at t=1 and t=4 => Forbidden latency = 4 - 1 = 3',
        ascii: `Stage \\ Time | t1 | t2 | t3 | t4 | t5 |
-------------+----+----+----+----+----+
     S1      | X  |    |    | X  |    |  -> diff = 3
     S2      |    | X  |    |    | X  |  -> diff = 3
     S3      |    |    | X  |    |    |
Forbidden Set F = {3}  =>  Collision Vector C = (1 0 0)`,
      },
    ],
    workedExamples: [
      {
        title: 'Pipeline Instruction Completion Timing (PDF Pattern)',
        problem: 'In a 7-stage pipeline (1 cycle/stage, no stalls), after how many clock cycles does the 2nd instruction finish, and after how many cycles does a 5-stage pipeline start outputting 1 instruction per cycle?',
        steps: [
          'For 7-stage pipeline, N = 2: T = k + N - 1 = 7 + 2 - 1 = 8 clock cycles.',
          'For 5-stage pipeline, 1st instruction finishes at cycle 5 (after 4 initial fill cycles), and from cycle 5 onward 1 instruction completes every clock cycle.',
        ],
        finalAnswer: '8 clock cycles; after 4 fill cycles',
      },
    ],
    exceptionsAndSpecialCases: [
      'Modern x86 CPUs (Intel Core / AMD Zen) present a CISC ISA externally, but their front-end decoder translates variable-length x86 instructions into fixed-length RISC-like micro-ops (μops) internally!',
    ],
    commonMisconceptions: [
      'Thinking pipelining reduces the latency of a SINGLE instruction — FALSE! Pipelining increases THROUGHPUT (instructions/sec); single-instruction latency actually slightly increases due to inter-stage latch overhead!',
    ],
    examTips: [
      'Whenever an MCQ asks "Which is NOT a RISC feature?", immediately pick "Variable-length instructions" or "Microprogrammed control"!',
      'Notice the subtle wording in ch02-q0120: "after how many clock cycles does one-one instruction roll out every cycle" in a 5-stage pipeline -> 4 cycles (fill time = k - 1; 1st exits on cycle 5).',
    ],
    realWorldApplications: [
      'ARM (RISC) powers over 95% of smartphones and Apple M-series laptops, while x86-64 (CISC externally, RISC micro-ops internally) powers PCs and cloud servers.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to Pipeline Hazards & CPI Speedup Analysis (Topic 02-10) and Microprogrammed Control (Topic 02-07).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0103', 'ch02-q0111', 'ch02-q0112', 'ch02-q0114', 'ch02-q0115', 'ch02-q0118', 'ch02-q0119', 'ch02-q0120', 'ch02-q0121', 'ch02-q0123', 'ch02-q0124'],
  },

  // =========================================================================
  // SUBCHAPTER 02-06: ORGANIZATION OF CENTRAL PROCESSING (12 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-06',
    title: 'CPU Internal Organization, Logical Micro-Operations & Memory Hierarchy Performance (AMAT)',
    summaryIntro:
      'CPU performance depends equally on internal register/ALU organization (logical micro-ops & datapath control) and on keeping the processor fed via Cache and TLB memory hierarchies. Master logical bit-manipulation micro-operations, Write-Through vs Write-Back policies, and 2-level / 3-level AMAT numericals.',
    definitions: [
      {
        term: 'Mask Logical Micro-Operation',
        englishDefinition:
          'A bitwise AND operation (A ← A ∧ B) that clears (zeros out) bits of register A wherever the corresponding mask bits in B are 0, while preserving bits where B is 1.',
        hinglishExplanation:
          'Mask micro-operation exactly AND gate ke barabar hota hai — jahan mask bit 0 hoti hai wahan data bit 0 (clear) ho jaati hai aur jahan mask bit 1 hoti hai wahan original bit safe rehti hai.',
      },
      {
        term: 'Write-Through vs Write-Back Cache Policy',
        englishDefinition:
          'In Write-Through, every CPU write updates BOTH the cache block and main memory simultaneously (in parallel), ensuring strict consistency at higher bus traffic. In Write-Back, writes update only the cache (setting a Dirty bit) and write to main memory only when the modified block is evicted.',
        hinglishExplanation:
          'Write-Through mein jab CPU koi data write karta hai toh wo Cache aur Main Memory DONO mein parallel update hota hai. Write-Back mein sirf Cache update hota hai (dirty bit = 1) aur Main Memory mein tabhi likha jaata hai jab wo block cache se replace ho.',
      },
      {
        term: 'Translation Lookaside Buffer (TLB)',
        englishDefinition:
          'A small, high-speed hardware cache organized as an Associative (Content-Addressable) Memory inside the MMU that caches recent virtual-to-physical page number translations.',
        hinglishExplanation:
          'TLB ek chhoti ultra-fast Associative Cache hoti hai jo haal hi mein use hue Page Table entries (virtual page → physical frame) ko store rakhti hai, taaki har memory access par slow RAM mein page table na padhna pade.',
      },
      {
        term: 'Average Memory Access Time (AMAT)',
        englishDefinition:
          'The expected time per memory reference across a multi-level memory hierarchy, weighted by the hit ratio (h) and miss penalty of each tier.',
        hinglishExplanation:
          'Cache hit hone par kam time aur miss hone par zyada time lagta hai — dono ka weighted average nikalne par Average Memory Access Time (AMAT) milta hai.',
      },
    ],
    detailedContent: `### 1. Logical Micro-Operations (Mano's Four Bit-Manipulation Tricks)
Given register \`A\` and operand mask \`B\`:
- **Selective-Set**: \`A ← A ∨ B\` (**OR gate**) — sets bits of \`A\` to \`1\` wherever \`B\` has \`1\`.
- **Selective-Complement**: \`A ← A ⊕ B\` (**XOR gate**) — flips bits of \`A\` wherever \`B\` has \`1\`.
- **Mask**: \`A ← A ∧ B\` (**AND gate** — PDF \`ch02-q0125\`!) — clears bits of \`A\` wherever \`B\` has \`0\`.
- **Selective-Clear**: \`A ← A ∧ B'\` — clears bits of \`A\` wherever \`B\` has \`1\`.

### 2. Two-Level & Three-Level AMAT Formulas (Guaranteed Exam Numericals!)
Two access architectures appear in Indian CS exams (GATE / UGC-NET / BPSC):
1. **Simultaneous (Parallel) Access** (CPU checks Cache & Main Memory concurrently, or next level access time is counted independently on miss):
   - **2-Level**: \`T_{avg} = h_1 · t_1 + (1 - h_1) · t_2\`
   - **3-Level (Cache \`t_1, h_1\`, Main \`t_2, h_2\`, Virtual/Disk \`t_3, h_3=1\`)**:
     **\`T_{avg} = h_1 · t_1 + (1 - h_1) · h_2 · t_2 + (1 - h_1)(1 - h_2) · t_3\`**
     - *Check PDF \`ch02-q0131 / q0136\`*: \`(5 ns, 80%)\`, \`(100 ns, 99.5%)\`, \`(10 ms = 10^7 ns, 100%)\`:
       \`0.80(5) + 0.20(0.995)(100) + 0.20(0.005)(10,000,000) = 4 + 19.9 + 10,000 = 10,023.9 ns ≈ 10,024 ns\`!
2. **Hierarchical (Sequential) Access** (Check Cache first; ONLY on miss pay Main Memory time):
   - **2-Level**: \`T_{avg} = h_1 · t_1 + (1 - h_1)(t_1 + t_2) = t_1 + (1 - h_1) · t_2\`
   - *Check PDF \`ch02-q0135\`*: Given \`T_{avg} = 20 ns\`, \`t_1 = 10 ns\`, \`t_2 = 110 ns\` (simultaneous): \`20 = 10h + 110(1 - h) = 110 - 100h => 100h = 90 => h = 90%\`!

### 3. Unpipelined vs Pipelined Speedup with Instruction Mix (PDF \`ch02-q0130\`)
When instruction classes have different CPIs:
- Compute **Average CPI** = \`Σ (frequency_i × CPI_i)\`.
- Unpipelined execution time per instruction = \`CPI_{avg} × T_{clk,unpipe}\`.
- Pipelined execution time per instruction (ideal CPI = 1) = \`1 × (T_{clk,unpipe} + T_{latch\_overhead})\`.
- **Speedup** = \`(CPI_{avg} × T_{clk,unpipe}) / T_{clk,pipe}\`!`,
    keyPoints: [
      'Mask micro-operation = AND gate; Selective-Set = OR gate; Selective-Complement = XOR gate.',
      'Write-Through writes to BOTH cache and main memory in parallel; Write-Back writes to main memory only on dirty-block eviction.',
      'TLB is organized as a fast Associative Cache; Cache memory bridges the CPU-RAM speed gap.',
      'Simultaneous 2-level AMAT: T_avg = h·t_c + (1 - h)·t_m; Hierarchical 2-level AMAT: T_avg = t_c + (1 - h)·t_m.',
      'Control Unit generates control signals; Interface Unit resolves differences between CPU and peripheral devices.',
    ],
    formulas: [
      {
        name: 'Simultaneous vs Hierarchical 2-Level AMAT',
        formula: 'Simultaneous: T_avg = h·t_1 + (1 - h)·t_2  |  Hierarchical: T_avg = t_1 + (1 - h)·t_2',
        variables: 'h = cache hit ratio, t_1 = cache access time, t_2 = main memory access time',
        derivationOrNote: 'In hierarchical access, cache lookup time t_1 is paid on BOTH hits and misses.',
        example: 'T_avg=20ns, t_1=10ns, t_2=110ns (simultaneous) => 20 = 110 - 100h => h = 0.90 (90%).',
      },
      {
        name: '3-Level Memory Hierarchy AMAT (Simultaneous)',
        formula: 'T_avg = h₁·t₁ + (1 - h₁)·h₂·t₂ + (1 - h₁)(1 - h₂)·t₃',
        variables: 'h₁, h₂ = local hit ratios of Cache & Main Memory; t₁, t₂, t₃ = access times',
        derivationOrNote: 'Because t₃ (disk = 10 ms = 10⁷ ns) dominates, even a 0.1% page fault rate dominates AMAT!',
        example: '0.8(5) + 0.2(0.995)(100) + 0.2(0.005)(10⁷) = 4 + 19.9 + 10000 = 10,023.9 ns ≈ 10,024 ns.',
      },
    ],
    tables: [
      {
        title: 'Write-Through vs Write-Back Cache Update Policies',
        headers: ['Feature', 'Write-Through', 'Write-Back (Copy-Back)'],
        rows: [
          ['Memory Update Timing', 'Parallel write to Cache + RAM immediately', 'Writes to Cache only; RAM updated on eviction'],
          ['Dirty Bit Needed?', 'No', 'Yes (1 dirty bit per cache line)'],
          ['Bus Traffic', 'High', 'Low (coalesces repeated writes)'],
          ['Coherence / Safety', 'Main memory always up-to-date', 'Risk of stale RAM until write-back'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: '3-Level Memory Hierarchy AMAT Numerical (PDF Pattern)',
        problem:
          'Access time and hit ratio pairs for Cache, Main Memory, and Virtual Memory are (5 ns, 80%), (100 ns, 99.5%), and (10 ms, 100%). Find the average access time.',
        steps: [
          'Convert all times to nanoseconds: t1 = 5 ns, t2 = 100 ns, t3 = 10 ms = 10 × 10⁶ ns = 10,000,000 ns.',
          'Cache hit term: 0.80 × 5 ns = 4.0 ns.',
          'Cache miss (0.20) & Main Memory hit (0.995): 0.20 × 0.995 × 100 ns = 19.9 ns.',
          'Both miss (0.20 × 0.005 = 0.001) & Virtual Memory hit (1.0): 0.001 × 10,000,000 ns = 10,000.0 ns.',
          'Total AMAT = 4.0 + 19.9 + 10,000.0 = 10,023.9 ns ≈ 10,024 ns.',
        ],
        finalAnswer: '10,024 ns',
      },
      {
        title: 'Unpipelined vs Pipelined Speedup with Clock Skew (PDF Pattern)',
        problem:
          'An unpipelined CPU has a 10 ns clock, using 4 cycles for ALU (40%) and Branch (20%) and 5 cycles for Memory (40%). Pipelining adds 1 ns clock overhead (so new clock = 11 ns, CPI = 1). Find speedup.',
        steps: [
          'Average unpipelined CPI = 0.40(4) + 0.20(4) + 0.40(5) = 1.6 + 0.8 + 2.0 = 4.4 cycles.',
          'Average unpipelined time per instruction = 4.4 × 10 ns = 44 ns.',
          'Pipelined time per instruction = 1 × (10 + 1) ns = 11 ns.',
          'Speedup = 44 ns / 11 ns = 4 times!',
        ],
        finalAnswer: '4 times',
      },
    ],
    exceptionsAndSpecialCases: [
      'Always convert milliseconds (ms = 10⁶ ns) and microseconds (μs = 10³ ns) into nanoseconds BEFORE adding AMAT terms!',
    ],
    commonMisconceptions: [
      'Forgetting that 10 ms = 10,000,000 ns (10⁷ ns), not 10,000 ns!',
      'Thinking Mask uses OR — Mask uses AND (clears 0-mask positions); Selective-Set uses OR!',
    ],
    examTips: [
      'In 2-level AMAT MCQs, check whether Simultaneous (h·t1 + (1-h)·t2) or Hierarchical (t1 + (1-h)·t2) matches the given options — both differ by only h·t1, which is easy to spot!',
    ],
    realWorldApplications: [
      'Modern Intel/AMD CPUs use Write-Back L1/L2/L3 caches and multi-level associative TLBs (L1 dTLB/iTLB + L2 STLB) to keep AMAT near 1–2 ns.',
    ],
    connectionsToOtherTopics: [
      'Directly connects to Cache Mapping (Topic 02-08) and Virtual Memory Paging in OS (Chapter 06).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0125', 'ch02-q0126', 'ch02-q0127', 'ch02-q0128', 'ch02-q0129', 'ch02-q0130',
      'ch02-q0131', 'ch02-q0132', 'ch02-q0133', 'ch02-q0134', 'ch02-q0135', 'ch02-q0136',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 02-07: ALU, HARDWIRED & MICROPROGRAMMED CONTROL UNIT (7 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-07',
    title: 'ALU Architecture, Hardwired Control Unit & Microprogrammed Control Unit',
    summaryIntro:
      'The ALU executes every arithmetic, logical, and shift transformation, while the Control Unit orchestrates the entire processor by asserting timed control signals. Compare Hardwired vs Microprogrammed Control Units, Horizontal vs Vertical Microprogramming, and Control Word bit-width sizing.',
    definitions: [
      {
        term: 'Hardwired Control Unit',
        englishDefinition:
          'A control unit implemented directly with fixed combinational logic gates, decoders, and state counters (FSM) that generates control signals directly from opcode, timing counter, and status flags.',
        hinglishExplanation:
          'Hardwired Control Unit mein control signals seedhe hardware logic gates aur flip-flops se bante hain. Yeh bohot FAST hota hai (RISC CPUs mein use hota hai), par instruction set change karna ya debug karna mushkil hota hai.',
      },
      {
        term: 'Microprogrammed Control Unit',
        englishDefinition:
          'A control unit in which control signals are stored as binary words (microinstructions) inside a fast internal Control Memory (ROM/WCS), addressed by a Control Address Register (CAR) and fetched sequentially by a Microprogram Counter / Sequencer.',
        hinglishExplanation:
          'Microprogrammed Control Unit mein control signals hardware gates ke bajay ek internal Control Memory mein software (microprograms) ki tarah store rehte hain. Isey modify aur diagnose karna aasaan hota hai (CISC CPUs mein popular).',
      },
      {
        term: 'Horizontal vs Vertical Microprogramming',
        englishDefinition:
          'Horizontal microprogramming assigns 1 dedicated bit per individual control signal (wide control word, zero/minimal decoding, maximum parallelism, faster). Vertical microprogramming encodes mutually exclusive signals into compact k-bit fields decoded by k:2^k decoders (narrow word, slower, less parallelism).',
        hinglishExplanation:
          'Horizontal mein har control signal ke liye alag bit hoti hai (lamba microinstruction, no decoder, maximum parallel micro-ops). Vertical mein signals ko encode karke chhote fields mein pack karte hain (chhota word, decoder chahiye, kam parallelism).',
      },
    ],
    detailedContent: `### 1. ALU & Shift Micro-Operations
A digital computer has 3 primary subsystems: **CPU, Memory, and I/O**. Inside the CPU, the ALU combines an Arithmetic circuit (parallel adder + controlled inverter), a Logic circuit (AND/OR/XOR/NOT), and a Shifter:
- **Logical Shift Left (\`SHL\`) / Arithmetic Shift Left**: Shifts bits left, inserts \`0\` at LSB → multiplies unsigned/signed integer by **2** (watch for overflow!).
- **Arithmetic Shift Right (\`ASR\` — PDF \`ch02-q0137\`)**: Shifts bits right while **preserving (replicating) the MSB Sign Bit**! Divides a signed 2's complement binary number by **2** (rounding toward \`-∞\`).
  - Example: \`-6 = 1111 1010\` → ASR gives \`1111 1101 = -3\`! (Logical shift right would insert \`0\` at MSB, turning a negative number positive — wrong for signed division!).

### 2. Microprogrammed Control Unit Architecture (PDF \`ch02-q0141, q0142, q0143\`)
Block diagram flow from left to right:
1. **Next-Address Generator (Sequencer)** → computes next microinstruction address (using external opcode mapping, incrementer, or branch address + status flags).
2. **Control Address Register (CAR)** *(Block B in PDF)* → holds the address of the microinstruction to be read from control memory (read sequentially via **Microprogram Counter**).
3. **Control Memory (CM)** *(Block C in PDF)* → ROM/WCS holding microprograms (sequences of microinstructions specifying micro-operations).
4. **Control Data Register (CDR / Pipeline Register)** → holds the currently executing control word whose bits drive CPU control lines!
- **Fault Diagnosis (\`ch02-q0163\`)**: Microprogrammed CUs simplify fault diagnosis by inspecting **flags, registers, and counters** via diagnostic micro-routines.

### 3. Calculating Microinstruction Bit Width (PDF \`ch02-q0156\` Classic!)
When a microinstruction has encoded mutually exclusive subfields, ALWAYS add **+1 for the NOP (no operation)** code inside each subfield before taking \`⌈log_2(...)⌉\`!
- **PDF Problem (\`ch02-q0156\`)**:
  - 3 micro-op subfields \`F1, F2, F3\`, each with **7 distinct micro-operations** (+1 NOP = 8 choices) → \`⌈log_2(8)⌉ = 3 bits\` each → \`3 × 3 = 9 bits\`.
  - Condition field \`CD\` for **4 status bits** → \`⌈log_2(4)⌉ = 2 bits\`.
  - Branch field \`BR\` with **4 branch options** → \`⌈log_2(4)⌉ = 2 bits\`.
  - Control Memory size = **128 words** → Address field \`AD\` = \`⌈log_2(128)⌉ = 7 bits\`.
  - **Total Microinstruction Width** = \`9 + 2 + 2 + 7 = 20 bits\`!`,
    keyPoints: [
      'Arithmetic Shift Right (ASR) preserves the sign bit (MSB) and divides a signed 2’s complement number by 2; Shift Left multiplies by 2.',
      'Control Unit is the "nervous system" of the computer; Microprogramming is the technique of programming the control steps of a computer inside Control Memory.',
      'Key Microprogrammed CU blocks: Sequencer → Control Address Register (CAR) → Control Memory (CM) → Control Data Register (CDR).',
      'Horizontal microprogramming = unencoded wide control word, fast, high parallelism; Vertical = encoded narrow word, requires decoders.',
      'When sizing encoded micro-op fields (F1, F2, F3), remember to add +1 for NOP before taking ceil(log2)!',
    ],
    formulas: [
      {
        name: 'Encoded Micro-op Subfield Width',
        formula: 'Bits(F_i) = ⌈log₂(k_i + 1)⌉',
        variables: 'k_i = number of distinct micro-operations in subfield F_i (+1 for NOP)',
        derivationOrNote: 'Each encoded field must reserve one all-zero code for "do nothing" (NOP).',
        example: '7 distinct micro-ops + 1 NOP = 8 => 3 bits per subfield.',
      },
      {
        name: 'Total Microinstruction Word Size',
        formula: 'Width = Σ Bits(F_i) + ⌈log₂(CD)⌉ + ⌈log₂(BR)⌉ + ⌈log₂(CM_words)⌉',
        variables: 'CD = condition codes, BR = branch modes, CM_words = control memory size',
        derivationOrNote: 'Standard Mano vertical/hybrid microinstruction format.',
        example: '(3+3+3) + 2 + 2 + 7 = 20 bits (PDF ch02-q0156).',
      },
    ],
    tables: [
      {
        title: 'Hardwired Control Unit vs Microprogrammed Control Unit',
        headers: ['Feature', 'Hardwired CU', 'Microprogrammed CU'],
        rows: [
          ['Implementation', 'Combinational gates + FSM hardware', 'Control Memory (ROM) storing microcode'],
          ['Execution Speed', 'Faster', 'Slower (extra control memory lookup)'],
          ['Flexibility / Bug Fix', 'Requires hardware redesign', 'Easy (just update microprogram)'],
          ['Cost for Complex ISA', 'Very high (complex wiring)', 'Lower & systematic'],
          ['Typical Architecture', 'RISC (ARM, MIPS, RISC-V)', 'CISC (x86, IBM mainframes)'],
        ],
      },
      {
        title: 'Horizontal vs Vertical Microprogramming',
        headers: ['Feature', 'Horizontal Microcode', 'Vertical Microcode'],
        rows: [
          ['Word Length', 'Long (many bits)', 'Short (compact encoded fields)'],
          ['External Decoders', 'None / Minimal', 'Required (k-to-2^k decoders)'],
          ['Parallelism', 'High (many simultaneous micro-ops)', 'Low (1 micro-op per encoded field)'],
          ['Control Memory Size', 'Larger', 'Smaller'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Microprogrammed Control Unit General Configuration (PDF Pattern)',
        caption: 'Block B = Control Address Register (CAR); Block C = Control Memory (CM)',
        ascii: `External Input (Opcode)
         │
         ▼
+------------------+     +-----------------+     +------------------+
|  Next-Address    |────►| Control Address |────►|  Control Memory  |
|   Generator      |     |  Register (CAR) |     |      (ROM)       |
|   (Sequencer)    |     |    [Block B]    |     |    [Block C]     |
+--------+---------+     +-----------------+     +--------+---------+
         ▲                                                │
         │ Next-Addr Info                                 ▼
         │                                       +------------------+
         └───────────────────────────────────────┤ Control Data Reg |──► Control Signals
                                                 |      (CDR)       |
                                                 +------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Microinstruction Bit-Width Calculation (PDF Pattern)',
        problem:
          'A microinstruction has 3 micro-op subfields F1, F2, F3 (7 distinct ops each), condition field CD (4 status bits), branch field BR (4 options), and 128-word Control Memory. Find total microinstruction width.',
        steps: [
          'Each F1, F2, F3 needs 7 ops + 1 NOP = 8 combinations => log₂(8) = 3 bits each => 3 × 3 = 9 bits.',
          'Condition field CD: 4 status bits => log₂(4) = 2 bits.',
          'Branch field BR: 4 options => log₂(4) = 2 bits.',
          'Address field AD for 128-word Control Memory: log₂(128) = 7 bits.',
          'Total width = 9 + 2 + 2 + 7 = 20 bits.',
        ],
        finalAnswer: '20 bits',
      },
    ],
    exceptionsAndSpecialCases: [
      'In MPI (Message Passing Interface — tested in ch02-q0140), parallelism is EXPLICIT (the programmer manually writes MPI_Send/MPI_Recv), NOT implicit!',
    ],
    commonMisconceptions: [
      'Forgetting the +1 NOP state in F1/F2/F3 micro-op subfields (7 ops needs 3 bits, and 8 ops needs 4 bits because 8 + 1 = 9!).',
      'Confusing Logical Shift Right (inserts 0, unsigned ÷2) with Arithmetic Shift Right (replicates sign bit, signed ÷2).',
    ],
    examTips: [
      'Remember Mano’s block order: Sequencer → CAR → Control Memory → CDR!',
      'Memorize 20-bit Mano basic microinstruction layout: F1(3) + F2(3) + F3(3) + CD(2) + BR(2) + AD(7) = 20 bits.',
    ],
    realWorldApplications: [
      'Intel & AMD ship microcode firmware updates via BIOS/OS to patch CPU security bugs (Spectre/Meltdown) without replacing physical silicon — a direct benefit of microprogrammed control!',
    ],
    connectionsToOtherTopics: [
      'Directly connects to ALU Adders/Shifters (Ch 01) and Registers / Instruction Cycle (Topics 02-05 & 02-08).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0137', 'ch02-q0138', 'ch02-q0139', 'ch02-q0140', 'ch02-q0141', 'ch02-q0142', 'ch02-q0143', 'ch02-q0156', 'ch02-q0163', 'ch02-q0165'],
  },

  // =========================================================================
  // SUBCHAPTER 02-08: REGISTERS & MEMORY ORGANIZATION (29 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-08',
    title: 'Special Purpose & General Purpose Registers, Stack Organization & Flag Operations',
    summaryIntro:
      'Registers are the fastest flip-flop storage inside the CPU. This topic covers every Special Purpose Register (PC, IR, MAR, MBR, AC, SP, PSW/Flags, IMR), General Purpose Registers & CPU organizations (Stack, Accumulator, General-Register), and x86/8085 shift/rotate/flag assembly tracing.',
    definitions: [
      {
        term: 'Program Counter (PC) & Instruction Register (IR)',
        englishDefinition:
          'PC holds the memory address of the NEXT instruction to be fetched and executed. IR holds the binary opcode/word of the instruction CURRENTLY being decoded and executed by the Control Unit.',
        hinglishExplanation:
          'PC (Program Counter) mein AGLE execute hone wale instruction ka address rehta hai, jabki IR (Instruction Register) mein wo instruction rakha hota hai jo ABHI execute ho raha hai.',
      },
      {
        term: 'MAR, MBR (MDR) & Accumulator (AC)',
        englishDefinition:
          'MAR (Memory Address Register) holds the address of the memory location being read/written. MBR/MDR (Memory Buffer/Data Register) holds the actual data word transferred to/from memory. Accumulator (AC) is the primary register holding operands and results of ALU operations.',
        hinglishExplanation:
          'MAR memory ka address pakadta hai, MBR/MDR aane-jaane wala data pakadta hai, aur Accumulator (AC) ALU ke arithmetic/logic operations ka result store karta hai.',
      },
      {
        term: 'Stack Pointer (SP) & Interrupt Mask Register (IMR)',
        englishDefinition:
          'SP is a dedicated register (16-bit in 8085) pointing to the Top of Stack in RAM; in memory stacks growing toward lower addresses, SP is decremented first during PUSH and incremented after POP. IMR holds mask bits that selectively enable or disable individual interrupt lines.',
        hinglishExplanation:
          'Stack Pointer (SP) hamesha Stack ke top element ka address rakhta hai (standard downward-growing stack mein PUSH ke waqt SP pehle decrement hota hai, phir data store hota hai). IMR interrupts ko enable/disable (mask) karne ke bits store karta hai.',
      },
    ],
    detailedContent: `### 1. Special Purpose Registers Master Map
- **PC (Program Counter)**: Tracks address of the **next** instruction.
- **IR (Instruction Register)**: Holds the **currently executing** instruction for the CU.
- **MAR (Memory Address Register)**: Connects to the **Address Bus**.
- **MBR / MDR (Memory Buffer/Data Register)**: Connects to the **Data Bus**.
- **AC (Accumulator)**: Holds ALU operands and tracks arithmetic/logic results.
- **SP (Stack Pointer)**: Points to Top of Stack (used automatically by \`PUSH, POP, CALL, RET\`). On standard memory/register stacks growing downward (\`ch02-q0144\`): **PUSH decrements SP first, then writes**; **POP reads first, then increments SP**!
- **PSW / Status / Flag Register (IA-32 / x86 & 8085)**:
  - **CF (Carry Flag)**: Unsigned carry-out / borrow-out from MSB.
  - **ZF (Zero Flag)**: Set to \`1\` if ALU result equals \`0\`.
  - **SF (Sign Flag)**: Copy of result's MSB (\`1\` = negative in 2's complement).
  - **OF (Overflow Flag)**: Signed 2's complement overflow (\`C_{in}(MSB) ⊕ C_{out}(MSB)\`).
  - **PF (Parity Flag)**: \`1\` if lower 8 bits have even number of 1s.
  - **AF / AC (Auxiliary Carry)**: Carry from bit 3 to bit 4 (used in BCD adjustment).
- **IMR (Interrupt Mask Register)**: Stores bits masking/unmasking hardware interrupts.
- **Buffer Registers**: Smooth out data-transfer speed mismatches between devices.

### 2. Three CPU Organizations (PDF \`ch02-q0164\`)
- **Single Accumulator (SA)**: Uses **1-address** instructions (\`ADD X\` → \`AC ← AC + M[X]\`).
- **General Register (GR)**: Uses **2-address or 3-address** instructions (\`ADD R1, R2, R3\`).
- **Stack Organization (S)**: Uses **0-address** instructions (\`ADD\` pops top two items, pushes sum).

### 3. Tracing x86 / 8085 Register, Shift, Rotate & Loop Code (PDF \`ch02-q0158..q0161\`)
- **16-bit x86 Register Split**: \`AX = [AH (high 8 bits) : AL (low 8 bits)]\`.
- **Example 1 (\`ch02-q0158\`)**:
  - \`mov al, 15\` (\`0FH\`), \`mov ah, 15\` (\`0FH\`) → \`AX = 0F0FH\`.
  - \`xor al, al\` → clears \`AL\` to \`00H\`, so \`AX = 0F00H\`.
  - \`mov cl, 3\` → \`shr ax, cl\` (shift \`0F00H\` right by 3 bits = divide by 8): \`0F00H = 0000 1111 0000 0000_2\` → \`0000 0001 1110 0000_2 = 01E0H\`.
  - \`add al, 90H\`: \`E0H + 90H = 170H\` → \`AL = 70H\`, \`CF = 1\`.
  - \`adc ah, 0\`: \`AH = 01H + 0 + CF(1) = 02H\` → **\`AX = 0270H\`**!
- **Example 2 (\`ch02-q0160\`)**:
  - \`mov ax, 0h ; mov cx, 0Ah\` (loop 10 times): \`doloop: dec ax ; loop doloop\`.
  - Each \`loop\` decrements \`CX\` and jumps until \`CX = 0\`. \`AX\` decrements 10 times from \`0000H\`: \`0 - 10 = -10\` in 16-bit 2's complement = \`FFFFH - 9 = FFF6H\`! Final: **\`AX = FFF6H, CX = 0H\`**!`,
    keyPoints: [
      'PC holds address of NEXT instruction; IR holds CURRENT instruction; MAR holds memory address; AC holds ALU results; IMR masks interrupts.',
      'In a downward-growing stack, PUSH decrements SP first then writes; POP reads then increments SP.',
      'CPU organizations map to instruction formats: Single Accumulator = 1-address, General Register = 2 or 3-address, Stack = 0-address.',
      'Shifting a register left by 1 bit multiplies by 2; XORing a register with itself (xor al, al) clears it to 0.',
      'IA-32 conditional flags include CF, ZF, SF, OF, PF, and AF.',
    ],
    formulas: [
      {
        name: 'Bit Shift Arithmetic Equivalence',
        formula: 'Shift Left by k bits ≡ × 2^k   |   Shift Right by k bits ≡ ÷ 2^k',
        variables: 'k = number of bit positions shifted',
        derivationOrNote: 'Unsigned uses logical shift; signed 2’s complement division uses arithmetic shift right (SAR/ASR).',
        example: '0F00H >> 3 = 3840 / 8 = 480 = 01E0H.',
      },
    ],
    tables: [
      {
        title: 'Special Purpose Registers Quick Summary',
        headers: ['Register', 'Full Name', 'Primary Function'],
        rows: [
          ['PC', 'Program Counter', 'Holds address of NEXT instruction to fetch'],
          ['IR', 'Instruction Register', 'Holds CURRENT instruction being decoded/executed'],
          ['MAR', 'Memory Address Register', 'Holds target RAM address for Read/Write'],
          ['MBR / MDR', 'Memory Buffer / Data Reg', 'Holds data word read from or written to RAM'],
          ['AC', 'Accumulator', 'Holds operands and results of ALU operations'],
          ['SP', 'Stack Pointer', 'Points to Top of Stack (16-bit in 8085)'],
          ['IMR', 'Interrupt Mask Register', 'Stores enable/disable mask bits for interrupts'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'x86 Assembly Trace: Bitwise Clear, Shift & Add-with-Carry (PDF ch02-q0158)',
        language: 'asm',
        code: `mov al, 15      ; AL = 0FH
mov ah, 15      ; AH = 0FH  => AX = 0F0FH
xor al, al      ; AL = 00H  => AX = 0F00H
mov cl, 3
shr ax, cl      ; AX = 0F00H >> 3 = 01E0H  (AH=01H, AL=E0H)
add al, 90H     ; AL = E0H + 90H = 70H, CF = 1
adc ah, 0       ; AH = 01H + 0 + CF(1) = 02H`,
        output: 'AX = 0270H',
        explanation:
          'Demonstrates how 8-bit sub-registers AL and AH form the 16-bit AX register and how ADC propagates the Carry Flag from AL into AH.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'x86 Loop & 16-Bit 2’s Complement Underflow Trace (PDF Pattern)',
        problem: 'Find final values of AX and CX after: mov ax, 0h ; mov cx, 0Ah ; doloop: dec ax ; loop doloop.',
        steps: [
          'CX starts at 0Ah = 10 decimal, so the loop executes exactly 10 times until CX reaches 0.',
          'AX starts at 0000H and is decremented 10 times: 0000H → FFFFH (-1) → FFFEH (-2) → ... → FFF6H (-10).',
          'Check: 10000H - 000AH = FFF6H (since 16 - 10 = 6 in units, borrowing down to FFF).',
        ],
        finalAnswer: 'AX = FFF6H, CX = 0H',
      },
    ],
    exceptionsAndSpecialCases: [
      'Note the difference between ROL/ROR (8-bit rotate without Carry Flag) and RCL/RCR (9-bit rotate THROUGH Carry Flag)!',
    ],
    commonMisconceptions: [
      'Swapping PC (next instruction address) and IR (current instruction contents).',
      'Assuming ADD AL, 90H automatically carries into AH — 8-bit ADD sets CF=1 without modifying AH; you MUST execute ADC AH, 0 to propagate the carry!',
    ],
    examTips: [
      'Remember `SA-1, GR-2/3, S-0` for CPU organization address counts!',
      'In loop traces, `0Ah` is hexadecimal 10 (NOT 10 in octal or 16)!',
    ],
    realWorldApplications: [
      'Every compiler backend maps hot local variables into general-purpose registers and manages function activation records using the Stack Pointer (SP/RSP).',
    ],
    connectionsToOtherTopics: [
      'Connects directly to 8085/8086 Microprocessors (Topic 02-14) and Memory Organization (next topic).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0144', 'ch02-q0145', 'ch02-q0146', 'ch02-q0147', 'ch02-q0148', 'ch02-q0149',
      'ch02-q0150', 'ch02-q0151', 'ch02-q0153', 'ch02-q0157', 'ch02-q0158', 'ch02-q0159',
      'ch02-q0160', 'ch02-q0161', 'ch02-q0162', 'ch02-q0164', 'ch02-q0166', 'ch02-q0167',
      'ch02-q0168', 'ch02-q0169', 'ch02-q0170',
    ],
  },
  {
    subChapterId: '02-08',
    title: 'Memory Organization, Chip Sizing, Cache Mapping Techniques & Virtual Memory',
    summaryIntro:
      'Memory organization determines how RAM chips are arrayed to build large main memory, how main memory blocks map into high-speed Cache lines (Direct, Associative, Set-Associative), and how Virtual Memory extends address space cleanly. Master chip-count math, cache tag-index-offset bit splitting, and replacement policies.',
    definitions: [
      {
        term: 'Memory Access Time vs Memory Cycle Time',
        englishDefinition:
          'Access Time is the latency from presenting an address until valid data appears on the bus. Memory Cycle Time is the minimum total time delay required between initiating two successive independent memory operations (Access Time + recovery/precharge time).',
        hinglishExplanation:
          'Access Time data milne ka time hai, jabki Memory Cycle Time do lagataar memory operations shuru karne ke beech ka minimum total delay hai (Cycle Time hamesha Access Time ≥ hota hai).',
      },
      {
        term: 'Direct, Fully Associative & k-Way Set-Associative Cache Mapping',
        englishDefinition:
          'Direct Mapping restricts each main memory block j to exactly ONE cache line (j mod C). Fully Associative allows a block into ANY cache line. k-Way Set-Associative groups cache lines into S = C/k sets, mapping block j to set (j mod S) where it can occupy any of the k lines.',
        hinglishExplanation:
          'Direct Mapping mein har memory block sirf EK fixed cache line mein ja sakta hai (simple par conflict misses zyada). Associative mein block KAHI bhi ja sakta hai (zero conflict miss par mehanga parallel tag comparator). Set-Associative dono ka best balance hai (har set mein k slots)!',
      },
    ],
    detailedContent: `### 1. RAM Chip Sizing & Byte-Addressable Instruction Sizing
- **Number of Chips Needed**:
  **\`Chips = (Target Capacity in Bits) / (Single Chip Capacity in Bits)\`**
  - *PDF Example (\`ch02-q0152\`)*: Build \`128K × 1 byte\` (\`= 128K × 8 bits\`) using \`16K × 1 bit\` RAM chips:
    - Vertical rows (address expansion): \`128K / 16K = 8\`.
    - Horizontal columns (word-width expansion): \`8 bits / 1 bit = 8\`.
    - Total chips = \`8 × 8 = 64 chips\`!
- **Byte-Addressable Instruction Length (\`ch02-q0154\`)**:
  - Memory capacity = \`2^m KB = 2^m × 2^{10} bytes = 2^{m+10} bytes\` → each memory address requires **\`(m + 10)\` bits**.
  - \`2^n\` operations → opcode requires **\`n\` bits**.
  - A 3-operand instruction (\`Opcode | Addr1 | Addr2 | Addr3\`) needs: \`n + 3(m + 10) = 3m + n + 30 bits\`!

### 2. Cache Mapping Address Bit Breakdown (Physical Address = \`P\` bits)
Suppose Main Memory = \`2^P\` bytes, Block (Line) Size = \`B = 2^b\` bytes, Cache Size = \`C_bytes\`, so total Cache Lines = \`L = C_bytes / B = 2^l\`:
1. **Direct Mapping** (each block maps to **ONLY ONE** cache line — PDF \`ch02-q0199\`!):
   - \`| Tag (P - l - b) | Line Index (l) | Block Offset (b) |\`
   - Fast & cheap (only **1** tag comparator!), but suffers from **conflict misses (thrashing)**.
2. **Fully Associative Mapping**:
   - \`| Tag (P - b) | Block Offset (b) |\`
   - Needs \`L\` parallel comparators (expensive CAM hardware), zero conflict misses.
3. **k-Way Set-Associative Mapping** (Number of sets \`S = L / k = 2^s\`):
   - \`| Tag (P - s - b) | Set Index (s) | Block Offset (b) |\`
   - Needs \`k\` parallel comparators; \`k = 1\` reduces to Direct Mapping, \`k = L\` reduces to Fully Associative!
- **Cache Tag Directory Size**: \`Total Cache Lines × (Tag Bits + Valid Bit + Dirty Bit if Write-Back)\`.

### 3. Cache Replacement Policies & Virtual Memory
- **Replacement Policies** (needed in Associative & Set-Associative caches — NOT Direct Mapped!):
  - **LRU (Least Recently Used)**: Evicts line unused for longest time (best practical temporal locality).
  - **FIFO (First-In, First-Out)**: Evicts oldest loaded line (simple queue; suffers Belady's anomaly in paging).
  - **Random**: Low hardware overhead, surprisingly close to LRU in large caches.
- **Virtual Memory & Paging**: Uses Hard Disk as an extension of Main Memory so programs larger than physical RAM can run. CPU generates **Virtual (Logical) Address** → MMU translates via **TLB / Page Table** into **Physical Address** in Main Memory!
- **Indexed File Block Allocation (\`ch02-q0155\`)**: Maximum file size depends on **Block Size** and **Disk Address (Pointer) Size** (since pointers per index block = \`Block Size / Address Size\`).`,
    keyPoints: [
      'Memory Cycle Time = minimum delay between two successive memory operations (always ≥ Access Time).',
      'RAM chip count = (Target Words / Chip Words) × (Target Width / Chip Width): 128K×8 from 16K×1 needs 8 × 8 = 64 chips.',
      'Direct mapping maps each main memory block to ONLY ONE cache line (index = block_num mod num_lines); uses 1 comparator.',
      'Address split: Direct = [Tag | Line | Offset]; Fully Associative = [Tag | Offset]; k-way Set-Associative = [Tag | Set | Offset].',
      'Main Memory addresses are Physical Addresses; Virtual Memory uses secondary disk + Page Table + associative TLB.',
    ],
    formulas: [
      {
        name: 'RAM Chip Expansion Formula',
        formula: 'Total Chips = (Target_Capacity / Chip_Capacity) × (Target_Bits / Chip_Bits)',
        variables: 'Always convert bytes to bits (1 byte = 8 bits) before dividing!',
        derivationOrNote: 'Vertical cascading expands address space; horizontal cascading expands word width.',
        example: '128K×1 byte using 16K×1 bit => (128K/16K) × (8/1) = 8 × 8 = 64 chips.',
      },
      {
        name: 'k-Way Set-Associative Tag Bits',
        formula: 'Offset = log₂(Block_Size) | Set = log₂(Cache_Lines / k) | Tag = Addr_Bits - Set - Offset',
        variables: 'Addr_Bits = physical address width, k = associativity',
        derivationOrNote: 'Direct mapping is k = 1; Fully associative is k = Cache_Lines (Set = 0 bits).',
        example: '32-bit addr, 64 B block (6b), 4-way 32 KB cache (512 lines / 4 = 128 sets => 7b) => Tag = 32 - 7 - 6 = 19 bits.',
      },
    ],
    tables: [
      {
        title: 'Comparison of the Three Cache Mapping Techniques',
        headers: ['Feature', 'Direct Mapped', 'k-Way Set-Associative', 'Fully Associative'],
        rows: [
          ['Allowed Lines / Block', 'Exactly 1', 'k lines in 1 set', 'Any line in cache'],
          ['Address Fields', 'Tag | Line | Offset', 'Tag | Set | Offset', 'Tag | Offset'],
          ['Tag Comparators', '1', 'k', 'All L lines'],
          ['Replacement Policy?', 'Not needed', 'Needed (LRU/FIFO)', 'Needed (LRU/FIFO)'],
          ['Conflict Misses', 'High', 'Low', 'Zero'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '32-Bit Physical Address Split Across Cache Mapping Schemes',
        caption: 'Example: 32 KB Cache, 64-Byte Block Size (512 Cache Lines)',
        ascii: `Direct Mapped (512 lines):    [ Tag: 17 bits | Line: 9 bits | Offset: 6 bits ]
4-Way Set Assoc (128 sets):   [ Tag: 19 bits | Set:  7 bits | Offset: 6 bits ]
Fully Associative (1 set):    [ Tag: 26 bits                | Offset: 6 bits ]`,
      },
    ],
    workedExamples: [
      {
        title: 'Instruction Bit Length in Byte-Addressable Memory (PDF Pattern)',
        problem:
          'A byte-addressable computer has memory capacity 2^m KB and supports 2^n operations. Find the bit length of a 3-operand instruction.',
        steps: [
          'Total bytes = 2^m × 1 KB = 2^m × 2^10 = 2^(m + 10) bytes.',
          'Each memory address needs (m + 10) bits; 3 operand addresses need 3(m + 10) = 3m + 30 bits.',
          'Opcode for 2^n operations needs n bits.',
          'Total instruction length = 3m + n + 30 bits.',
        ],
        finalAnswer: '3m + n + 30 bits',
      },
    ],
    exceptionsAndSpecialCases: [
      'EAROM (Electrically Alterable ROM) allows selective partial erasure when an error is detected (PDF ch02-q0172).',
      'In Direct Mapping, NO replacement algorithm (LRU/FIFO) is required because every incoming block has only one legal slot!',
    ],
    commonMisconceptions: [
      'Forgetting to convert "1 byte" to "8 bits" in chip sizing (yielding 8 chips instead of 64 chips!).',
      'Confusing Cache Size with Number of Cache Lines — always divide Cache Size by Block Size first!',
    ],
    examTips: [
      'Quick sanity check: in every cache mapping formula, Tag + Index + Offset MUST sum exactly to Physical Address bits!',
    ],
    realWorldApplications: [
      'Modern Intel/AMD L1 caches are typically 8-way or 12-way Set-Associative (64-byte cache lines), balancing low conflict misses with single-cycle tag lookup.',
    ],
    connectionsToOtherTopics: [
      'Pairs with AMAT calculations (Topic 02-06), Cache Coherence MESI (Topic 02-15), and OS Paging/Virtual Memory (Chapter 06).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0152', 'ch02-q0154', 'ch02-q0155', 'ch02-q0171', 'ch02-q0172', 'ch02-q0199'],
  },

  // =========================================================================
  // SUBCHAPTER 02-09: I/O ORGANIZATION (21 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-09',
    title: 'I/O Interface, Memory-Mapped vs Isolated I/O, Programmed & Interrupt-Driven I/O',
    summaryIntro:
      'Peripherals (keyboards, disks, printers) operate orders of magnitude slower than CPUs and use different signal voltages and data formats. The I/O subsystem bridges this gap via I/O Interfaces, Memory-Mapped vs Isolated I/O addressing, Strobe/Handshaking protocols, and Programmed vs Interrupt-Driven I/O.',
    definitions: [
      {
        term: 'I/O Interface Unit',
        englishDefinition:
          'A hardware module connecting peripherals to the system bus to resolve differences in speed, data format (serial vs parallel), electromechanical timing, and signal levels between the CPU and I/O devices.',
        hinglishExplanation:
          'CPU aur slow peripheral devices ke beech speed, signal voltage aur format ke farq ko solve karne ke liye beech mein jo hardware circuit lagta hai usey I/O Interface Unit kehte hain.',
      },
      {
        term: 'Memory-Mapped I/O vs Isolated (I/O-Mapped) I/O',
        englishDefinition:
          'In Memory-Mapped I/O, RAM and I/O ports share ONE common address space and common Read/Write control lines (using standard LOAD/STORE instructions). In Isolated I/O, RAM and I/O have SEPARATE address spaces, separate control lines (IOR/IOW vs MEMR/MEMW), and dedicated IN/OUT instructions.',
        hinglishExplanation:
          'Memory-Mapped I/O mein Memory aur I/O devices EK HI address space aur control lines share karte hain (koi alag IN/OUT instruction nahi chahiye). Isolated I/O mein dono ke address spaces aur control signals bilkul alag hote hain aur special IN/OUT instructions use hote hain.',
      },
      {
        term: 'Programmed I/O (Polling)',
        englishDefinition:
          'An I/O transfer mode in which the CPU continuously monitors (polls) a device’s status flag in a tight busy-wait loop until the device is ready for each byte/word transfer.',
        hinglishExplanation:
          'Programmed I/O mein CPU baar-baar status flag check karta rehta hai (polling / constant monitoring) — jab tak device ready na ho CPU ka time waste hota rehta hai!',
      },
    ],
    detailedContent: `### 1. Memory-Mapped I/O vs Isolated I/O (Top Exam Comparison!)
- **Memory-Mapped I/O**:
  - Common bus, **common address space**, **common Read/Write control signals**.
  - Every memory instruction (\`MOV, ADD, LOAD, STORE\`) works directly on I/O registers!
  - Reduces maximum usable RAM address space slightly (since I/O ports occupy some addresses). Used in ARM, RISC-V, Motorola 68000, PCIe MMIO.
- **Isolated (I/O-Mapped) I/O**:
  - Isolates memory and I/O address spaces completely; uses **dedicated control lines** (\`IOR, IOW\`) and **dedicated instructions** (\`IN, OUT\`).
  - Full memory address space remains available for RAM. Used in Intel 8085 / x86 (\`IN/OUT\` ports).

### 2. I/O Commands & Asynchronous Transfer Protocols
- **Four I/O Interface Commands**:
  1. **Control command**: Activates/configures peripheral (e.g., rewind tape).
  2. **Status command**: Tests device readiness/error flags.
  3. **Data Output command**: Causes interface to read data from data bus into its buffer.
  4. **Data Input command (\`ch02-q0175\`)**: Causes interface to transfer an item of data from its buffer onto the data bus for the CPU!
- **Asynchronous Data Transfer (No Shared Clock)**:
  - **Strobe Control**: Single control line pulses to signal valid data (no acknowledgement — risk of lost data if receiver is slow).
  - **Handshaking (\`ch02-q0184\`)**: Two-wire closed-loop protocol (**Request / Data Valid** + **Acknowledge / Data Accepted**) ensuring reliable speed-independent transfer!

### 3. Programmed I/O vs Interrupt-Driven I/O & Protection
- **Programmed I/O**: CPU constantly polls status flags → wastes massive CPU cycles on slow peripherals.
- **Interrupt-Driven I/O**: Interface sends an **Interrupt signal** to CPU ONLY when ready → CPU runs useful programs meanwhile, pauses briefly to run the Interrupt Service Routine (ISR), then resumes!
- **I/O Protection (\`ch02-q0183\`)**: Even when a CPU has no separate privileged \`IN/OUT\` instructions (i.e., Memory-Mapped I/O), user programs are prevented from directly accessing I/O by **Operating System routines using hardware memory protection (page table supervisor bits)**!
- **Storage Bus Acronyms**: **SATA** = *Serial Advanced Technology Attachment*; **SCSI** = *Small Computer System Interface*.`,
    keyPoints: [
      'Memory-Mapped I/O shares ONE address space and common control signals with RAM (no special IN/OUT instructions); Isolated I/O uses SEPARATE address spaces, separate control lines, and dedicated IN/OUT instructions.',
      'Programmed I/O requires constant CPU monitoring (polling status flags); Interrupt-Driven I/O notifies CPU only when device is ready.',
      'Handshaking uses two control signals (Data Valid + Data Accepted) for reliable asynchronous transfer without a common clock.',
      'Major I/O module functions: Control & timing, CPU communication, Device communication, Data buffering, and Error detection.',
      'SATA = Serial Advanced Technology Attachment; SCSI = Small Computer System Interface.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Memory-Mapped I/O vs Isolated (I/O-Mapped) I/O',
        headers: ['Feature', 'Memory-Mapped I/O', 'Isolated (Port-Mapped) I/O'],
        rows: [
          ['Address Space', 'Shared with Main Memory', 'Separate from Main Memory'],
          ['Control Signals', 'Same MEMR / MEMW lines', 'Dedicated IOR / IOW lines'],
          ['CPU Instructions', 'All memory instructions (LOAD/STORE)', 'Special IN and OUT instructions only'],
          ['Available RAM Space', 'Slightly reduced by I/O ports', 'Full memory address space intact'],
          ['Protection Mechanism', 'OS virtual memory / page permissions', 'Privileged (kernel-mode) IN/OUT opcodes'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Matching Asynchronous & I/O Transfer Terms (PDF Pattern)',
        problem: 'Match: (A) Handshaking, (B) Programmed I/O, (C) Interrupt-initiated I/O, (D) DMA.',
        steps: [
          'Handshaking -> Two-wire asynchronous control signals confirming data transfer between units.',
          'Programmed I/O -> CPU continuously polls status register flags in a loop.',
          'Interrupt-initiated I/O -> I/O interface alerts CPU via interrupt line when ready.',
          'DMA -> Direct high-speed block transfer between peripheral and RAM bypassing CPU.',
        ],
        finalAnswer: 'Matched cleanly to all 4 standard I/O mechanisms.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Even on x86 (which supports Isolated I/O via IN/OUT), modern high-speed PCIe devices (GPUs, NVMe SSDs) overwhelmingly use Memory-Mapped I/O (MMIO) + DMA!',
    ],
    commonMisconceptions: [
      'Thinking Memory-Mapped I/O uses separate control lines — FALSE! Memory-Mapped I/O uses the SAME bus AND the SAME Read/Write control lines as RAM.',
    ],
    examTips: [
      'Spot the keywords immediately: "repeatedly checking status flags / constant monitoring" => Programmed I/O; "same address space & control signals" => Memory-Mapped I/O; "resolves difference between CPU and peripheral" => Interface unit.',
    ],
    realWorldApplications: [
      'Every Linux/Windows device driver maps hardware device registers via MMIO (`ioremap`) and relies on interrupts + DMA for high-throughput networking and disk I/O.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to DMA & Bus Arbitration (next topic) and OS I/O Subsystem (Chapter 06).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0173', 'ch02-q0174', 'ch02-q0175', 'ch02-q0177', 'ch02-q0180', 'ch02-q0183',
      'ch02-q0184', 'ch02-q0185', 'ch02-q0186', 'ch02-q0188', 'ch02-q0190', 'ch02-q0192',
      'ch02-q0193',
    ],
  },
  {
    subChapterId: '02-09',
    title: 'Direct Memory Access (DMA) & Bus Arbitration Techniques',
    summaryIntro:
      'For high-speed block devices like SSDs and NICs, interrupting the CPU for every single byte is too slow. Direct Memory Access (DMA) lets a dedicated controller transfer blocks directly between peripherals and RAM while Bus Arbitration decides who owns the shared system bus.',
    definitions: [
      {
        term: 'Direct Memory Access (DMA)',
        englishDefinition:
          'A hardware I/O transfer mechanism in which a DMA Controller takes temporary control of the system buses (Address, Data, R/W) to transfer blocks of data directly between an I/O device and Main Memory WITHOUT routing each word through the CPU.',
        hinglishExplanation:
          'DMA mein CPU ko har byte transfer mein involve nahi kiya jaata — CPU sirf starting address aur word count DMA Controller ko de deta hai, aur DMA Controller seedhe Peripheral aur RAM ke beech high-speed data transfer kar deta hai!',
      },
      {
        term: 'DMA Transfer Modes (Burst, Cycle Stealing, Transparent)',
        englishDefinition:
          'In Burst Mode, DMA locks the bus until the ENTIRE block transfer completes (fastest, stalls CPU). In Cycle Stealing, DMA steals 1 bus cycle at a time per word (minimal CPU slowdown). In Transparent Mode, DMA transfers only when CPU is not using the bus.',
        hinglishExplanation:
          'Burst Mode mein DMA poora block ek lagataar sequence mein transfer karta hai (CPU tab tak ruka rehta hai). Cycle Stealing mein DMA ek-ek word ke liye 1 bus cycle churaata hai jisse CPU barely slow hota hai (jaise sirf 0.12%!).',
      },
    ],
    detailedContent: `### 1. DMA Controller Architecture & Exact Transfer Sequence (PDF \`ch02-q0176, q0181\`)
A DMA Controller has 3 key internal registers: **Address Register** (current RAM pointer), **Word Count Register** (remaining words), and **Control/Status Register**.
- **Control Signals**: **\`BR\` (Bus Request / HOLD)** sent from DMA → CPU; **\`BG\` (Bus Grant / HLDA)** sent from CPU → DMA.
- **Crucial Hardware Fact (\`ch02-q0176\`)**:
  - When \`BG = 0\`, CPU is bus master; DMA's Read/Write pins act as **inputs** (so CPU can program DMA registers).
  - When **\`BG = 1\`**, CPU tri-states (releases) its buses and DMA becomes bus master; DMA's **Read and Write lines act as OUTPUT lines from the DMA** to drive Main Memory directly!
- **Exact Step-by-Step DMA Transfer Order (\`ch02-q0181\`)**:
  1. **Initiate DMA transfer** (CPU writes starting memory address, word count, direction to DMA registers).
  2. **DMA requests bus (\`BR = 1\`) and CPU grants bus (\`BG = 1\`)** after finishing current bus cycle.
  3. **DMA transfers data directly** between peripheral and Main Memory (incrementing Address, decrementing Word Count).
  4. **Transfer complete (Word Count = 0)**: DMA releases bus (\`BR = 0\`) and sends a single **Interrupt** to CPU!

### 2. Cycle Stealing CPU Slowdown Numerical (PDF \`ch02-q0179\` Classic!)
- Suppose a device generates characters at \`4800 bytes/sec\`, assembled into **32-bit (= 4-byte)** words, transferred via **Cycle Stealing** to a CPU executing **1 million (\`10^6\`) instructions/sec** (1 cycle stolen per word):
  - Words transferred per second = \`4800 / 4 = 1200 words/sec\`.
  - Cycles stolen per second = \`1200 cycles/sec\`.
  - Percentage CPU slowdown = \`(1200 / 1,000,000) × 100% = 0.12%\`!

### 3. Bus Arbitration Policies (PDF \`ch02-q0187\`)
When multiple bus masters (CPU, DMA controllers, GPUs) request the bus simultaneously, a **Bus Arbitration** scheme chooses the winner:
1. **Daisy Chaining** (Centralized, serial grant propagation — simple, fixed priority by physical proximity, risk of starvation).
2. **Polling** (Centralized, arbiter polls device IDs sequentially — flexible priority, slower).
3. **Independent Requesting** (Centralized, dedicated \`BR_i/BG_i\` pair per device — fastest, highest wiring cost).
4. **Distributed Arbitration** (Decentralized self-selection via ID lines).
- **Exam Trap (\`ch02-q0187\`)**: **"DMA control method"** is **NOT** a bus arbitration policy!`,
    keyPoints: [
      'DMA transfers blocks directly between I/O peripherals and Main Memory bypassing CPU registers, interrupting CPU only ONCE at the end of the entire block.',
      'When Bus Grant (BG) = 1, the DMA becomes bus master and its Read and Write lines act as OUTPUT lines driving Main Memory.',
      'Burst mode transfers an entire contiguous block at once; Cycle Stealing transfers 1 word per stolen bus cycle.',
      'Valid bus arbitration methods: Daisy Chaining, Polling, Independent Requesting (NOT "DMA control method"!).',
    ],
    formulas: [
      {
        name: 'DMA Cycle-Stealing CPU Slowdown',
        formula: 'Slowdown (%) = (Words_transferred_per_sec / CPU_cycles_per_sec) × 100%',
        variables: 'Words/sec = (Device Byte Rate) / (Word Size in Bytes)',
        derivationOrNote: 'Assumes 1 bus/memory cycle stolen per word transferred.',
        example: '4800 B/s into 4-B words = 1200 words/s; against 10⁶ instr/s => (1200/10⁶)×100 = 0.12%.',
      },
    ],
    tables: [
      {
        title: 'Comparison of DMA Transfer Modes',
        headers: ['Mode', 'Bus Hold Duration', 'Transfer Speed', 'CPU Blocking'],
        rows: [
          ['Burst (Block) Mode', 'Entire block continuously', 'Fastest', 'CPU halted during entire block'],
          ['Cycle Stealing', '1 bus cycle per word', 'Moderate-Fast', 'Tiny CPU slowdown (e.g., 0.12%)'],
          ['Transparent (Hidden)', 'Only during idle CPU bus cycles', 'Slowest', 'Zero CPU slowdown'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'DMA Handshake Signals (BR / BG) Between CPU, DMA & Memory',
        caption: 'When BG = 1, CPU tri-states bus; DMA R/W lines become OUTPUTS',
        ascii: `+---------+  BR (Bus Request)   +---------------+
|   CPU   |◄────────────────────| DMA Controller|◄──► Peripheral
|         |────────────────────►| (Addr, Count) |
+----+----+  BG (Bus Grant)     +-------+-------+
     │ (Hi-Z when BG=1)                 │ (Active Master when BG=1)
=====╧==================================╧================== System Bus
                       │
                +------+------+
                | Main Memory |
                +-------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'DMA Cycle Stealing CPU Slowdown Calculation (PDF Pattern)',
        problem:
          'A DMA controller transfers 32-bit words via cycle stealing from a 4800-char/sec device while the CPU fetches/executes 1 million instructions/sec. By what percentage is the CPU slowed down?',
        steps: [
          '1 character = 1 byte; 1 word = 32 bits = 4 bytes.',
          'Words assembled per second = 4800 bytes/sec ÷ 4 bytes/word = 1200 words/sec.',
          'DMA steals 1200 cycles out of 1,000,000 cycles per second.',
          'Percentage slowdown = (1200 / 1,000,000) × 100% = 0.12%.',
        ],
        finalAnswer: '0.12%',
      },
    ],
    exceptionsAndSpecialCases: [
      'In systems with caches, DMA writing directly into Main Memory can cause Cache-DMA incoherence (stale cache data) unless snooping hardware or OS cache-flushing is used!',
    ],
    commonMisconceptions: [
      'Thinking DMA runs with zero CPU involvement at all — CPU STILL initializes DMA registers at the start and handles the completion interrupt at the end!',
      'Saying DMA Read/Write pins are inputs when BG = 1 — when BG = 1 they switch direction to become OUTPUTS!',
    ],
    examTips: [
      'Remember the 3 valid centralized Bus Arbitration names: **Daisy Chaining, Polling, Independent Requesting**.',
      'Spot Burst mode keyword: "a block sequence of memory words transferred in a continuous burst".',
    ],
    realWorldApplications: [
      'NVMe SSDs, 100 Gbps Ethernet NICs, and GPU PCIe transfers rely on Scatter-Gather DMA to move gigabytes per second without pegging CPU cores.',
    ],
    connectionsToOtherTopics: [
      'Connects to System Buses & Interrupts (Topic 02-10) and Cache Coherence (Topic 02-15).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0009', 'ch02-q0176', 'ch02-q0178', 'ch02-q0179', 'ch02-q0181', 'ch02-q0182', 'ch02-q0187', 'ch02-q0189', 'ch02-q0191'],
  },

  // =========================================================================
  // SUBCHAPTER 02-10: FUNCTIONING OF CPU (23 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-10',
    title: 'System Buses, Interrupt Architecture & CPU Execution Mechanics',
    summaryIntro:
      'A CPU communicates with memory and peripherals over a structured System Bus (Data, Address, Control lines) and handles asynchronous external events and privileged OS requests via Hardware and Software Interrupts. Master bus timing, interrupt classification, user-to-supervisor transitions, and CPU utilization.',
    definitions: [
      {
        term: 'System Bus (Data, Address & Control Lines)',
        englishDefinition:
          'A shared set of parallel conducting wires linking CPU, Memory, and I/O: Data Bus carries actual data (its number of lines = bus width, bidirectional), Address Bus carries memory/port addresses (unidirectional from CPU), and Control Bus carries timing & access-control signals (R/W, Clock, BR/BG, IRQ).',
        hinglishExplanation:
          'System Bus ke 3 hisse hote hain: Data Bus (data le jaata hai, lines ki sankhya ko bus "width" kehte hain), Address Bus (location batata hai), aur Control Lines (address aur data lines ke access ko control karti hain).',
      },
      {
        term: 'Synchronous vs Asynchronous Bus',
        englishDefinition:
          'In a Synchronous Bus, all data transfers occur within fixed time slices governed by a shared global bus clock known in advance to both sender and receiver. In an Asynchronous Bus, transfers are coordinated dynamically via handshaking without a shared clock.',
        hinglishExplanation:
          'Synchronous bus mein har device ko pehle se pata hota hai ki common clock ke kis time-slice mein data transfer hoga. Asynchronous bus mein common clock nahi hota — handshaking se speed adjust hoti hai.',
      },
      {
        term: 'Hardware Interrupt vs Software Interrupt (Trap / System Call)',
        englishDefinition:
          'A Hardware Interrupt is an asynchronous external signal sent by an I/O device to notify the CPU. A Software Interrupt (Trap / Exception) is triggered synchronously by an executing instruction (e.g., SYSCALL / INT 80h) to switch the CPU from User Mode to Supervisor (Kernel) Mode for privileged OS services.',
        hinglishExplanation:
          'Hardware Interrupt bahar ke I/O devices CPU ko bhejte hain. Software Interrupt (Trap) program khud trigger karta hai jab usey User Mode se Supervisor (Kernel) Mode mein jaakar OS ki privileged service chahiye hoti hai!',
      },
    ],
    detailedContent: `### 1. System Buses, PCI Extension & Propagation Delay
- **Bus Width**: Number of parallel lines in the Data Bus (measured in **bits**, e.g., 32-bit, 64-bit).
- **Control Lines**: Control access to and usage of the Data and Address lines (\`ch02-q0197\`).
- **PCI Bus**: Standard expansion bus used to extend connectivity of the processor bus (\`ch02-q0194\`).
- **Propagation Delay (\`ch02-q0198\`)**: Determines the time it takes for signals to travel across the bus and for devices to coordinate bus usage (longer buses = higher propagation delay = lower max clock!).
- **Primary vs Secondary Memory Access (\`ch02-q0204, q0205\`)**: The CPU has **direct access ONLY to Primary Memory (Cache/RAM)** — NEVER directly to Secondary Memory (HDD/SSD)! Data on disk must first be copied into RAM before CPU can execute or read it!

### 2. Complete Interrupt Architecture & Subroutine CALL
- **Who sends/receives hardware interrupts?** Sent by **I/O Devices**, received by **CPU**.
- **When does CPU check for interrupts? (\`ch02-q0203\`)**: CPU checks the interrupt register **at the END of executing the current instruction** (never mid-instruction for external interrupts!), saves the current \`PC\` (and flags) onto the **Stack**, and jumps to the **Interrupt Service Routine (ISR)**.
- **Subroutine CALL (\`ch02-q0212\`)**: When a subroutine is called, the return address (address of the instruction immediately following \`CALL\`) is automatically pushed onto the **Stack**!
- **Types of Interrupts**:
  - **External / Hardware Interrupts** (Maskable vs Non-Maskable; Vectored vs Non-Vectored).
  - **Internal Interrupts (Exceptions/Traps)**: Divide-by-zero, invalid opcode, overflow, page fault.
  - **Software Interrupts**: Executed intentionally to **switch User Mode → Supervisor Mode** and invoke OS system calls!
  - *(Trap \`ch02-q0206\`: **"Memory interrupt"** is NOT a standard interrupt category!)*

### 3. CPU Utilization & Musa Reliability Rate (PDF \`ch02-q0200, q0201\`)
- **CPU Utilization**: \`U = Arrival Rate (λ) × Service Time per Process (S)\`.
  - *PDF Example (\`ch02-q0200\`)*: 5 processes arrive per minute (\`λ = 5/60\` proc/sec), each needs **6 seconds** of CPU service → \`U = (5/60) × 6 = 30/60 = 0.50 = 50%\`!
- **Musa Basic Execution Time Failure Intensity (\`ch02-q0201\`)**: \`λ(μ) = λ_0 · (1 - μ / v_0)\`. With \`v_0 = 200\`, \`μ = 100\`, \`λ_0 = 20\`: \`λ = 20 × (1 - 100/200) = 10 failures/CPU-hr\`!`,
    keyPoints: [
      'System Bus = Data Bus (width in bits) + Address Bus + Control Lines (control access to data/address lines); PCI extends processor bus.',
      'CPU can directly access ONLY Primary Memory (RAM/Cache), NEVER Secondary Memory (Disk) directly!',
      'Software interrupts (Traps) switch CPU from User Mode to Supervisor Mode to request privileged OS services.',
      'CPU checks the interrupt register after finishing the current instruction; both Interrupts and CALL instructions save return addresses on the Stack.',
      'Synchronous bus transfers occur in fixed pre-known clock time slices; bus coordination time depends on Propagation Delay.',
    ],
    formulas: [
      {
        name: 'Uniprocessor CPU Utilization',
        formula: 'U = λ × S  (or Total CPU Busy Time / Total Observation Time)',
        variables: 'λ = process arrival rate, S = average CPU time per process',
        derivationOrNote: 'Valid when λ·S ≤ 1 (stable non-overloaded system).',
        example: '5 processes/min × 6 sec/process = 30 sec busy per 60 sec => 50% CPU utilization.',
      },
    ],
    tables: [
      {
        title: 'Hardware Interrupt vs Software Interrupt (Trap) vs Subroutine CALL',
        headers: ['Feature', 'Hardware Interrupt', 'Software Interrupt (Trap)', 'Subroutine CALL'],
        rows: [
          ['Trigger Source', 'External I/O device (async)', 'Special instruction (sync)', 'Program CALL instruction (sync)'],
          ['Timing', 'Checked after current instruction', 'Immediate during instruction', 'Immediate during instruction'],
          ['Mode Switch?', 'Usually switches to Kernel mode', 'Yes: User → Supervisor mode', 'No (stays in User mode)'],
          ['Return Address Saved', 'Pushed onto Stack (+ Flags)', 'Pushed onto Stack (+ Flags)', 'Pushed onto Stack (PC only)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'CPU Utilization Numerical (PDF Pattern)',
        problem: 'In a uniprocessor system, processes arrive at 5 processes/minute and each requires 6 seconds of CPU service. What is the CPU utilization?',
        steps: [
          'In 1 minute (60 seconds), 5 processes arrive.',
          'Total CPU busy time per minute = 5 × 6 seconds = 30 seconds.',
          'CPU Utilization = 30 / 60 = 0.50 = 50%.',
        ],
        finalAnswer: '50%',
      },
    ],
    exceptionsAndSpecialCases: [
      'Non-Maskable Interrupts (NMI, e.g., power failure or hardware parity error) CANNOT be disabled by the Interrupt Mask Register (IMR).',
    ],
    commonMisconceptions: [
      'Thinking CPU can execute instructions directly from a Hard Disk or SSD — FALSE! Every program must first be loaded into Primary Memory (RAM).',
      'Thinking hardware interrupts switch User → Supervisor mode for OS system calls — system calls use SOFTWARE interrupts (Traps)!',
    ],
    examTips: [
      'Remember the exact phrase: "Switching from User mode to Supervisor mode" => **Software Interrupt**!',
      'When a question asks "NOT a type of interrupt", pick **Memory interrupt**!',
    ],
    realWorldApplications: [
      'Linux `syscall` / x86 `INT 0x80` software traps guard kernel memory while PCIe MSI-X hardware interrupts notify the OS of completed disk/network I/O.',
    ],
    connectionsToOtherTopics: [
      'Connects to Instruction Pipelining (next topic), 8085 Hardware Interrupts (Topic 02-14), and OS Process Scheduling (Chapter 06).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0194', 'ch02-q0195', 'ch02-q0196', 'ch02-q0197', 'ch02-q0198', 'ch02-q0200',
      'ch02-q0201', 'ch02-q0202', 'ch02-q0203', 'ch02-q0204', 'ch02-q0205', 'ch02-q0206',
      'ch02-q0207', 'ch02-q0208', 'ch02-q0209', 'ch02-q0210', 'ch02-q0211', 'ch02-q0212',
      'ch02-q0213', 'ch02-q0214', 'ch02-q0215', 'ch02-q0232',
    ],
  },
  {
    subChapterId: '02-10',
    title: 'Instruction Pipelining, Speedup, CPI & Pipeline Hazards',
    summaryIntro:
      'Instruction Pipelining is the single most impactful hardware optimization in modern CPUs, overlapping Fetch, Decode, Execute, Memory, and Write-Back across consecutive instructions. Master the 5-stage pipeline, clock period bottleneck, CPI with stalls, and the 3 classes of Pipeline Hazards (including the famous RAR harmless-hazard rule!).',
    definitions: [
      {
        term: '5-Stage Classic RISC Pipeline (IF-ID-EX-MEM-WB)',
        englishDefinition:
          'A linear instruction pipeline divided into five balanced stages: Instruction Fetch (IF), Instruction Decode / Register Read (ID), Execute / ALU (EX), Memory Access (MEM), and Write-Back (WB).',
        hinglishExplanation:
          'Classic 5-stage pipeline mein ek hi clock cycle mein 5 alag-alag instructions ek saath alag stages mein kaam karte hain (jaise factory assembly line): IF → ID → EX → MEM → WB.',
      },
      {
        term: 'Pipeline Hazards (Structural, Data, Control)',
        englishDefinition:
          'Situations preventing the next instruction in the stream from executing in its designated clock cycle: Structural (hardware resource conflict), Data (operand dependency), and Control (branch/jump target uncertainty).',
        hinglishExplanation:
          'Jo rukawatein pipeline mein stall (bubble) daalti hain unhe Hazards kehte hain: Structural (ek hi hardware 2 instructions maangein), Data (agla instruction pichhle ke result par depend kare), aur Control (branch/jump ki wajah se galat instruction fetch ho jaaye).',
      },
    ],
    detailedContent: `### 1. Pipeline Clock Cycle & Actual Speedup with Stalls
- **Clock Period of a Non-Uniform \`k\`-Stage Pipeline**:
  **\`T_{clk} = max(t_1, t_2, ..., t_k) + t_{buffer}\`** (The **slowest stage** sets the clock period for ALL stages!).
- **Cycles Per Instruction (CPI) with Stalls**:
  **\`CPI_{actual} = CPI_{ideal} + Stall\_Cycles\_Per\_Instruction = 1 + Σ (freq_i × penalty_i)\`**
- **Actual Speedup**: \`S = (CPI_{unpipe} × T_{unpipe}) / (CPI_{pipe} × T_{pipe})\`.

### 2. The Three Pipeline Hazards & Mitigations
1. **Structural Hazards** (Resource conflict, e.g., unified RAM accessed simultaneously by IF and MEM):
   - *Cure*: Separate L1-I and L1-D caches (Harvard caches), duplicate functional units, or stall 1 cycle.
2. **Data Hazards** (Instruction \`I_2\` follows \`I_1\`):
   - **RAW (Read After Write — True Dependency)**: \`I_2\` reads a register before \`I_1\` writes it. (Occurs in ALL pipelines!).
   - **WAR (Write After Read — Anti-Dependency)**: \`I_2\` writes before \`I_1\` reads (only in out-of-order pipelines).
   - **WAW (Write After Write — Output Dependency)**: \`I_2\` writes before \`I_1\` finishes writing (only in out-of-order pipelines).
   - **RAR (Read After Read — HARMLESS! PDF \`ch02-q0115\`!)**: Two instructions simply reading the same register NEVER conflict — RAR is a **harmless hazard** (no dependency at all!).
   - *Cures*: **Operand Forwarding (Bypassing)** (routes EX/MEM output straight back to ALU input, cutting most ALU-ALU stalls to 0!), Register Renaming (eliminates WAR & WAW), Compiler Instruction Scheduling, or Stalling (inserting NOP bubbles).
3. **Control (Branch) Hazards**: Conditional branch target/outcome isn't known until EX/ID stage, risking fetching wrong instructions.
   - *Cures*: **Branch Prediction** (static/dynamic 2-bit predictors), Delayed Branching (delay slots), Speculative Execution, or Pipeline Flush (penalty).`,
    keyPoints: [
      'Pipeline clock cycle time is dictated by the SLOWEST stage: T_clk = max(stage_delays) + latch_delay.',
      'Data Hazards: RAW (true), WAR (anti), WAW (output). Read After Read (RAR) is completely HARMLESS!',
      'Operand Forwarding (Bypassing) resolves ALU-to-ALU RAW hazards without stalling; Load-Use RAW still costs 1 stall cycle.',
      'Register Renaming eliminates false dependencies (WAR and WAW); Separate I-Cache & D-Cache eliminate Memory Structural Hazards.',
      'Actual Pipeline CPI = 1 + Stall cycles per instruction.',
    ],
    formulas: [
      {
        name: 'Non-Uniform Pipeline Clock Cycle & Throughput',
        formula: 'T_clk = max(t₁, t₂, ..., t_k) + t_latch   |   Throughput = 1 / (CPI · T_clk)',
        variables: 't_i = delay of stage i, t_latch = inter-stage pipeline register delay',
        derivationOrNote: 'Balancing stage delays maximizes clock frequency and speedup.',
        example: 'Stages (2, 3, 5, 4, 2 ns) + 0.5 ns latch => T_clk = 5 + 0.5 = 5.5 ns.',
      },
      {
        name: 'CPI with Branch Penalty',
        formula: 'CPI_pipe = 1 + (f_branch × p_mispredict × Penalty_cycles)',
        variables: 'f_branch = fraction of branch instructions, p_mispredict = misprediction rate',
        derivationOrNote: 'Each mispredicted branch flushes the pipeline, costing Penalty_cycles stalls.',
        example: '20% branches, 25% mispredicted, 2-cycle penalty => CPI = 1 + 0.2×0.25×2 = 1.10.',
      },
    ],
    tables: [
      {
        title: 'Summary of Data Dependencies & Pipeline Hazards',
        headers: ['Type', 'Name', 'True / False?', 'Hardware Fix'],
        rows: [
          ['RAW', 'Read After Write', 'True Dependency (Hazard)', 'Forwarding / Bypassing or Stall'],
          ['WAR', 'Write After Read', 'Anti-Dependency (False)', 'Register Renaming'],
          ['WAW', 'Write After Write', 'Output Dependency (False)', 'Register Renaming'],
          ['RAR', 'Read After Read', 'HARMLESS (Not a Hazard!)', 'None needed'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '5-Stage Pipeline Space-Time Diagram (4 Ideal Instructions)',
        caption: 'Total cycles = k + N - 1 = 5 + 4 - 1 = 8 cycles',
        ascii: `Instr \\ Cycle | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
--------------+----+----+----+----+----+----+----+----+
     I1       | IF | ID | EX |MEM | WB |    |    |    |
     I2       |    | IF | ID | EX |MEM | WB |    |    |
     I3       |    |    | IF | ID | EX |MEM | WB |    |
     I4       |    |    |    | IF | ID | EX |MEM | WB |`,
      },
    ],
    workedExamples: [
      {
        title: 'Speedup of Balanced vs Unbalanced 5-Stage Pipeline',
        problem:
          'A non-pipelined CPU executes an instruction in 5 stages taking 4, 5, 8, 5, 3 ns (total 25 ns). Converting to a 5-stage pipeline adds 1 ns latch overhead per stage. Find steady-state speedup.',
        steps: [
          'Unpipelined execution time per instruction = 4 + 5 + 8 + 5 + 3 = 25 ns.',
          'Slowest pipeline stage = max(4, 5, 8, 5, 3) = 8 ns.',
          'Pipelined clock cycle = 8 + 1 = 9 ns (ideal CPI = 1 => 9 ns/instruction).',
          'Steady-state speedup = 25 / 9 = 2.78× (far below ideal 5× because of the unbalanced 8 ns stage!).',
        ],
        finalAnswer: '2.78×',
      },
    ],
    exceptionsAndSpecialCases: [
      'A classic Load-Use hazard (`LW R1, 0(R2)` followed immediately by `ADD R3, R1, R4`) CANNOT be eliminated by forwarding alone because `R1` is only ready at the end of MEM, while `ADD` needs it at the start of EX — requires 1 mandatory stall cycle!',
    ],
    commonMisconceptions: [
      'Calling RAR a data hazard — RAR (Read After Read) is completely harmless!',
      'Using average stage delay instead of MAX stage delay to compute pipeline clock period.',
    ],
    examTips: [
      'Spot `ch02-q0115` instantly: "harmless data hazard" => **Read After Read (RAR)**!',
      'Always check if a problem mentions "with operand forwarding" vs "without operand forwarding" before counting RAW stalls.',
    ],
    realWorldApplications: [
      'Modern CPUs feature 14–19 stage superscalar out-of-order pipelines with TAGE branch predictors achieving >98% accuracy.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Instruction Cycle (Topic 02-05), Pipeline Execution Trace (Topic 02-12), and Multi-core Amdahl’s Law (Topic 02-15).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0103', 'ch02-q0114', 'ch02-q0115', 'ch02-q0130', 'ch02-q0216'],
  },

  // =========================================================================
  // SUBCHAPTER 02-11: INSTRUCTION FORMATS (4 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-11',
    title: 'Instruction Formats (0/1/2/3-Address), Expanding Opcodes & Assembler Directives',
    summaryIntro:
      'Instruction format design balances instruction bit-width, register availability, and program length. Master 3-, 2-, 1-, and 0-address formats, the Expanding Opcode encoding technique (a GATE/BPSC numerical classic), Pseudo-instructions, and Intermediate Languages.',
    definitions: [
      {
        term: '0, 1, 2, and 3-Address Instruction Formats',
        englishDefinition:
          'Classification of machine instructions by the number of explicit operand address fields: 3-address (Dest, Src1, Src2), 2-address (Dest/Src1, Src2), 1-address (implicit Accumulator + 1 memory/reg operand), and 0-address (implicit Stack Top + Next-to-Top operands).',
        hinglishExplanation:
          'Instruction mein kitne explicit operand addresses likhe hain uske hisaab se 4 formats hote hain: 3-address (shortest program, longest instruction), 2-address (x86 style), 1-address (Accumulator based, general-purpose registers ki zaroorat nahi), aur 0-address (Stack machine, sirf PUSH/POP mein address lagta hai).',
      },
      {
        term: 'Expanding Opcode Technique',
        englishDefinition:
          'An instruction encoding scheme that uses fixed-length instruction words while supporting different numbers of operands by reserving one or more opcode patterns as "escape prefixes" to extend the opcode into unused operand bit fields.',
        hinglishExplanation:
          'Fixed-length instruction mein jab 2-address, 1-address aur 0-address sabhi instructions fit karne hon, toh kam-operand wale instructions ke khali address bits ko opcode extend karne ke liye use kiya jaata hai — isey Expanding Opcode kehte hain.',
      },
      {
        term: 'Pseudo-Instruction (Assembler Directive)',
        englishDefinition:
          'A symbolic command written in assembly source code intended for the Assembler itself (e.g., ORG, EQU, DB, DW, END) rather than translating into a hardware CPU opcode.',
        hinglishExplanation:
          'Pseudo-instruction CPU ke liye nahi balki ASSEMBLER ko instruction dene ke liye hota hai (jaise memory location set karna ya constant define karna).',
      },
    ],
    detailedContent: `### 1. Comparing 3, 2, 1, and 0-Address Instruction Formats
- **3-Address** (\`ADD R1, R2, R3\` → \`R1 ← R2 + R3\`): Shortest programs, largest instruction bit-width, requires General Register organization.
- **2-Address** (\`ADD R1, R2\` → \`R1 ← R1 + R2\`): Overwrites first operand; moderate instruction width & program length.
- **1-Address** (\`ADD X\` → \`AC ← AC + M[X]\`): Uses a single implicit **Accumulator** — programmer does NOT generally have access to multiple general-purpose registers (\`ch02-q0219\` statement (i) is **TRUE**!).
- **0-Address (Stack Machine)** (\`ADD\` → pops top 2 items, pushes sum): Applicable ONLY to arithmetic/logic instructions; \`PUSH X\` and \`POP X\` still require 1 memory address (\`ch02-q0219\` statement (ii) is **TRUE**! Also uses Reverse Polish / Postfix notation!).

### 2. Expanding Opcode Encoding Formula (Guaranteed GATE/NET/BPSC Pattern!)
Suppose instructions are \`L\` bits wide, each address/register field takes \`r\` bits, and we need:
- \`N_2\` two-address instructions, \`N_1\` one-address instructions, and \`N_0\` zero-address instructions.
- **Conservation of Encoding Space**:
  **\`N_2 · 2^{2r} + N_1 · 2^{r} + N_0 ≤ 2^L\`**!
- Intuitively: each 2-address instruction consumes \`2^{2r}\` total bit-patterns out of \`2^L\`; each 1-address instruction consumes \`2^r\` patterns; each 0-address instruction consumes \`1\` pattern!

### 3. Intermediate Language & Pseudo-Instructions
- **Pseudo-instruction (\`ch02-q0218\`)**: Given directly to the **Assembler** (e.g., \`ORG 100H\`, \`END\`).
- **Intermediate Language (CIL / MSIL — \`ch02-q0217\`)**: CPU-independent machine-language-style instruction set into which **.NET Framework** languages (C#, VB.NET) are compiled before JIT compilation to native machine code (analogous to Java Bytecode for JVM).`,
    keyPoints: [
      '3-address = shortest program, widest instruction; 0-address = stack machine (uses Reverse Polish/Postfix notation, PUSH/POP still take 1 address).',
      'With 1-address instructions, the programmer relies on an implicit Accumulator rather than general-purpose registers.',
      'Expanding Opcode budget equation: N_2·2^(2r) + N_1·2^r + N_0 ≤ 2^L.',
      'Pseudo-instructions are directives for the Assembler; .NET compiles into CPU-independent Intermediate Language (IL/CIL).',
    ],
    formulas: [
      {
        name: 'Expanding Opcode Encoding Capacity Bound',
        formula: 'N_2 · 2^(2r) + N_1 · 2^r + N_0 ≤ 2^L',
        variables: 'L = instruction word bits, r = bits per operand field, N_k = count of k-address instructions',
        derivationOrNote: 'Total bit patterns consumed across all formats cannot exceed 2^L.',
        example: '16-bit word (2¹⁶=65536), 6-bit regs (2⁶=64): 15 two-addr uses 15×4096=61440; leaves 4096 patterns = 64 one-addr (or 63 one-addr + 64 zero-addr)!',
      },
    ],
    tables: [
      {
        title: 'Trade-off Comparison of 3, 2, 1, and 0-Address Formats',
        headers: ['Format', 'CPU Organization', 'Example Instruction', 'Instruction Width', 'Code Length'],
        rows: [
          ['3-Address', 'General Register', 'ADD R1, R2, R3', 'Largest', 'Shortest'],
          ['2-Address', 'General Register', 'ADD R1, R2', 'Medium-Large', 'Short'],
          ['1-Address', 'Accumulator (AC)', 'ADD X', 'Medium-Small', 'Long'],
          ['0-Address', 'Stack (LIFO)', 'ADD (plus PUSH/POP X)', 'Smallest', 'Longest'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: '0-Address Stack Code for Y = (A + B) * (C + D)',
        language: 'asm',
        code: `PUSH A    ; Stack: [A]
PUSH B    ; Stack: [A, B]
ADD       ; Stack: [A+B]
PUSH C    ; Stack: [A+B, C]
PUSH D    ; Stack: [A+B, C, D]
ADD       ; Stack: [A+B, C+D]
MUL       ; Stack: [(A+B)*(C+D)]
POP  Y    ; M[Y] ← Top of Stack`,
        explanation: 'Stack instructions evaluate expressions directly in Postfix (Reverse Polish) order: A B + C D + *.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'Expanding Opcode Calculation',
        problem: 'A 16-bit instruction processor has 64 registers (6 bits each). If there are 14 two-address instructions and 100 one-address instructions, what is the MAXIMUM number of zero-address instructions supported?',
        steps: [
          'Total available 16-bit patterns = 2¹⁶ = 65,536.',
          'Patterns used by 14 two-address instructions (each has 2×6 = 12 operand bits): 14 × 2¹² = 14 × 4,096 = 57,344.',
          'Remaining patterns = 65,536 - 57,344 = 8,192.',
          'Patterns used by 100 one-address instructions (each has 6 operand bits): 100 × 2⁶ = 100 × 64 = 6,400.',
          'Remaining patterns for zero-address instructions = 8,192 - 6,400 = 1,792.',
        ],
        finalAnswer: '1,792 zero-address instructions',
      },
    ],
    exceptionsAndSpecialCases: [
      'Stack (0-address) machines still require 1-address PUSH and POP instructions to move data between memory and the stack!',
    ],
    commonMisconceptions: [
      'Thinking pseudo-instructions execute on the CPU ALU — they are purely compile-time directives for the Assembler!',
    ],
    examTips: [
      'The single conservation equation N₂·2^(2r) + N₁·2^r + N₀ ≤ 2^L solves 100% of expanding opcode problems without needing tree diagrams!',
    ],
    realWorldApplications: [
      'Java Virtual Machine (JVM), WebAssembly (WASM), and Python bytecode are all 0-address stack-based virtual ISAs for compact platform-independent code.',
    ],
    connectionsToOtherTopics: [
      'Connects to Machine Instructions (Topic 02-03), Addressing Modes (Topic 02-13), and Compilers/Postfix Expressions (Chapter 04).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0217', 'ch02-q0218', 'ch02-q0219', 'ch02-q0220'],
  },

  // =========================================================================
  // SUBCHAPTER 02-12: INSTRUCTION TYPES (2 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-12',
    title: 'Classification of Instruction Types & Multi-Stage Pipeline Execution Analysis',
    summaryIntro:
      'Every CPU instruction set organizes its operations into three clean functional families — Data Transfer, Data Manipulation, and Program Control — and executes them across multi-stage pipelines where fixed-length RISC decoding unlocks peak throughput.',
    definitions: [
      {
        term: 'Three Functional Classes of Machine Instructions',
        englishDefinition:
          '(1) Data Transfer instructions move data unmodified between memory, registers, and I/O (LOAD, STORE, MOV, PUSH, POP, IN, OUT); (2) Data Manipulation instructions perform arithmetic, logical, and shift/rotate operations in the ALU; (3) Program Control instructions alter the Program Counter (JMP, Branch, CALL, RET, CMP, HLT).',
        hinglishExplanation:
          'CPU instructions ko 3 main types mein baanta jaata hai: Data Transfer (data copy karna bina badle), Data Manipulation (ALU mein calculation/logic/shift karna), aur Program Control (PC badalkar jump, loop, ya subroutine call karna).',
      },
    ],
    detailedContent: `### 1. Functional Instruction Types
1. **Data Transfer Instructions** (Do NOT change data values; usually do NOT affect status flags):
   - \`LOAD\` (Memory → Register), \`STORE\` (Register → Memory), \`MOV\` (Register ↔ Register), \`XCHG\` (Swap), \`PUSH/POP\` (Stack), \`IN/OUT\` (I/O ports).
2. **Data Manipulation Instructions** (Update ALU results & Status Flags):
   - *Arithmetic*: \`ADD, SUB, MUL, DIV, INC, DEC, ADC, SBB, NEG\`.
   - *Logical & Bit Manipulation*: \`AND, OR, XOR, NOT, CLEAR, SET, COMPLEMENT\`.
   - *Shift & Rotate*: \`SHL, SHR, SAL, SAR, ROL, ROR, RCL, RCR\`.
3. **Program Control Instructions** (Modify \`PC\` to break sequential execution):
   - *Unconditional Branch*: \`JMP / BUN\`.
   - *Conditional Branch*: \`JZ, JNZ, JC, JNC, BEQ, BNE\` (inspect status flags set by \`CMP\` or \`TST\`).
   - *Subroutine*: \`CALL\` (pushes \`PC\` to stack, loads target), \`RET\` (pops \`PC\` from stack).
   - *Control/Interrupt*: \`NOP, HLT, INT, IRET\`.

### 2. RISC Fixed-Length Advantage & 5-Stage Pipeline Cycle Count (PDF \`ch02-q0221, q0222\`)
- **Why RISC Decodes Faster (\`ch02-q0221\`)**: Fixed-length instructions (e.g., every instruction is 32 bits) place opcode and register-ID bits in identical fixed positions, enabling single-cycle parallel decoding and register-file pre-reading!
- **Multi-Instruction 5-Stage Pipeline Timing (\`ch02-q0222\`)**:
  - For \`N\` independent instructions through a 5-stage pipeline (\`F, D, E, M, W\`, 1 cycle/stage, zero stalls):
    **\`Total Cycles = k + N - 1 = 5 + N - 1 = N + 4\`**.
  - Example: \`N = 10\` instructions → \`10 + 4 = 14 clock cycles\`! (Wait: compare with non-pipelined \`10 × 5 = 50\` cycles → speedup \`50 / 14 = 3.57×\`!).`,
    keyPoints: [
      'Machine instructions fall into 3 core classes: Data Transfer (LOAD/STORE/MOV), Data Manipulation (Arithmetic/Logic/Shift), and Program Control (JMP/Branch/CALL/RET).',
      'CMP (Compare) subtracts two operands purely to set Status Flags (Z, S, C) without modifying either operand!',
      'A signature characteristic of RISC processors is a fixed-length, easily decoded instruction format.',
      'In a stall-free 5-stage pipeline (F, D, E, M, W), N instructions complete in exactly (N + 4) clock cycles (10 instructions -> 14 cycles).',
    ],
    formulas: [
      {
        name: '5-Stage Stall-Free Pipeline Cycle Count',
        formula: 'Total Clock Cycles = N + (k - 1) = N + 4  (for k = 5)',
        variables: 'N = number of instructions, k = 5 pipeline stages',
        derivationOrNote: 'First instruction needs 5 cycles; each of the remaining (N - 1) instructions adds 1 cycle.',
        example: 'N = 10 instructions in 5-stage pipeline => 10 + 4 = 14 clock cycles.',
      },
    ],
    tables: [
      {
        title: 'Instruction Types & Effect on PC / Flags',
        headers: ['Instruction Class', 'Examples', 'Modifies Flags?', 'Alters PC Non-Sequentially?'],
        rows: [
          ['Data Transfer', 'MOV, LOAD, STORE, PUSH, POP', 'Usually No', 'No'],
          ['Data Manipulation', 'ADD, SUB, AND, XOR, SHR', 'Yes (Z, C, S, O, P)', 'No'],
          ['Test / Compare', 'CMP, TEST', 'Yes (only flags!)', 'No'],
          ['Program Control', 'JMP, JZ, CALL, RET, INT', 'No (except IRET)', 'Yes'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: '5-Stage Pipeline Execution Time for 10 Instructions (PDF Pattern)',
        problem: 'A 5-stage pipeline (F, D, E, M, W) takes 1 clock cycle per stage with no stalls. How many clock cycles are needed to complete 10 instructions?',
        steps: [
          'Number of stages k = 5; number of instructions N = 10.',
          'Apply ideal pipeline time formula: Total Cycles = k + N - 1 = 5 + 10 - 1 = 14.',
          'Check: Instruction 1 finishes at cycle 5; Instruction 2 at cycle 6; ...; Instruction 10 finishes at cycle 14.',
        ],
        finalAnswer: '14 clock cycles',
      },
    ],
    exceptionsAndSpecialCases: [
      'In RISC architectures like MIPS/ARM, even `MOV R1, R2` is often synthesized as `ADD R1, R2, R0` (where R0 is hardwired to 0) to keep the opcode set minimal!',
    ],
    commonMisconceptions: [
      'Multiplying 5 × 10 = 50 cycles for a pipelined CPU — 50 cycles is the UNPIPELINED execution time; pipelined takes only 14 cycles!',
    ],
    examTips: [
      'Always verify whether a pipeline question has stalls/hazards or says "Assume there are no pipeline stalls" (then directly use k + N - 1)!',
    ],
    realWorldApplications: [
      'RISC-V’s clean 32-bit fixed instruction formats (R, I, S, B, U, J types) place rs1/rs2/rd in fixed bit positions across almost all instructions for minimal decoder hardware.',
    ],
    connectionsToOtherTopics: [
      'Directly bridges RISC/CISC (Topic 02-05), Pipeline Hazards (Topic 02-10), and Addressing Modes (Topic 02-13).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0221', 'ch02-q0222'],
  },

  // =========================================================================
  // SUBCHAPTER 02-13: ADDRESSING MODES (16 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-13',
    title: 'Addressing Modes: Effective Address Formulas, Memory Access Costs & Program Relocation',
    summaryIntro:
      'Addressing modes define the rules by which the CPU interprets the address field of an instruction to compute the Effective Address (EA) of an operand. This is one of the highest-yield topics in Computer Architecture — covering all 12 modes, EA formulas, memory access counts, runtime relocation, and 8085 instruction mappings.',
    definitions: [
      {
        term: 'Effective Address (EA)',
        englishDefinition:
          'The actual physical/logical memory address where the required operand resides after applying the instruction’s addressing mode transformation.',
        hinglishExplanation:
          'Instruction ke address field par addressing mode ka rule lagane ke baad jo final memory address milta hai jahan asli operand rakha hai, usey Effective Address (EA) kehte hain.',
      },
      {
        term: 'Displacement Addressing (PC-Relative, Base Register, Indexed)',
        englishDefinition:
          'A powerful family of addressing modes computing Effective Address by adding a constant offset/address field A in the instruction to the contents of a CPU register R: EA = A + (R).',
        hinglishExplanation:
          'Register Indirect mein bas ek register se address milta hai; Displacement mode mein us register ki value ke saath instruction ka offset (A) jod diya jaata hai: EA = A + (R). Iske 3 types hain: PC-Relative, Base Register, aur Indexed!',
      },
    ],
    detailedContent: `### 1. Complete Guide to All 12 Addressing Modes
1. **Implied (Implicit) Mode**: Operand is fixed inside the instruction definition itself (no operand address field needed! E.g., \`CMA\` — complement accumulator, \`CLC\`, \`STC\`). Memory accesses = **0**.
2. **Immediate Mode**: The actual constant operand value is embedded directly inside the instruction itself (e.g., \`MVI A, FFH\`, \`ADD #5\`). Memory accesses = **0**. Fast, great for constants.
3. **Register Mode**: Operand is inside a named CPU register (e.g., \`MOV A, B\`, \`ADD R1, R2\`). Memory accesses = **0**. Very short instruction & fastest execution.
4. **Direct (Absolute) Mode**: Instruction directly contains the operand's memory address \`A\`: **\`EA = A\`** (e.g., \`LDA 2500H\`, \`ADD X, Y\`). Memory accesses = **1**.
5. **Memory Indirect Mode**: Instruction contains address \`A\` of a memory cell that holds the EA: **\`EA = M[A]\`**. Memory accesses = **2** (highest memory references among basic modes — PDF \`ch02-q0237\`!). Needs **1 bit** (\`I\`) to distinguish from Direct (\`ch02-q0224\`). Used for **pointers**.
6. **Register Indirect Mode**: Instruction names a CPU register \`R\` whose content IS the operand's memory address: **\`EA = (R)\`** (e.g., \`MOV A, M\` where \`HL\` holds address). Memory accesses = **1**. Major advantage (\`ch02-q0229\`): **references full memory without paying for a full memory address inside the instruction!**
7. **PC-Relative Mode**: **\`EA = PC + offset\`**. Used for conditional branches/loops and **position-independent code (runtime program relocation)**!
8. **Base Register Mode**: **\`EA = Base_Reg + offset\`**. Primary mode for **runtime program relocation** (move entire program in RAM simply by changing the Base Register — PDF \`ch02-q0236\`!).
9. **Indexed Mode**: **\`EA = Base_Address(A) + Index_Reg\`**. Ideal for accessing **array elements** \`A[i]\`!
10. **Auto-Increment / Auto-Decrement Mode**: Like Register Indirect (\`EA = (R)\`), plus automatically increments \`(R)\` after access or decrements \`(R)\` before access. Ideal for **loops & stacks**.
11. **Stack Addressing**: Operands implicitly sit on Top of Stack — identical to **Zero-Address (0-address)** instructions (\`ch02-q0238\`)!

### 2. High-Yield Exam Matchings & Rules
- **Runtime Program Relocation (\`ch02-q0236\`)**: Suitable modes are **Base Register Addressing** and **PC-Relative Addressing** (NOT Direct/Absolute addressing, which hardcodes fixed memory addresses!).
- **\`EA = Address Part + Content of CPU Register\` (\`ch02-q0235\`)**: Applies to **PC-Relative, Indexed, and Base Register** (all forms of Displacement addressing!).
- **8085 Matching (\`ch02-q0233\`)**:
  - Immediate: \`MVI A, FFH\`
  - Register: \`MOV A, B\`
  - Direct: \`LDA 2000H\`
  - Indirect (Register Indirect): \`LDAX B\` or \`MOV A, M\`.
- **Last Address of 64K Memory (\`ch02-q0227\`)**: \`64K = 2^{16} = 65,536\` locations → addresses \`0000H\` through **\`FFFFH\`**!`,
    keyPoints: [
      'Memory Indirect addressing requires 2 memory references for the operand (most among basic modes); 1 mode bit distinguishes Direct from Indirect.',
      'Register Indirect addressing references memory via a CPU register without needing a full memory address field inside the instruction.',
      'Displacement Addressing (EA = A + (R)) encompasses PC-Relative, Base Register, and Indexed modes.',
      'Base Register and PC-Relative addressing modes support runtime program relocation (Direct/Absolute does NOT!).',
      'Implied mode specifies operand in instruction definition (e.g., CMA); Immediate embeds constant (MVI A, FFH); Stack addressing = Zero addressing.',
    ],
    formulas: [
      {
        name: 'Effective Address (EA) Master Formulas',
        formula: 'Direct: A | Indirect: M[A] | Reg-Indirect: (R) | PC-Rel: PC+A | Indexed: A+(IX) | Base: (BR)+A',
        variables: 'A = address/offset field, R = register, M[...] = memory content',
        derivationOrNote: 'Remember: PC is ALREADY incremented to point to the next instruction when PC-Relative EA is computed!',
        example: '2-byte branch at 2000H with offset +10 => PC = 2002H => EA = 2002 + 10 = 2012H.',
      },
    ],
    tables: [
      {
        title: 'Complete Comparison of Addressing Modes (EA, Memory Accesses & Uses)',
        headers: ['Addressing Mode', 'Effective Address (EA)', 'Mem Accesses (Operand)', 'Primary Use / Example'],
        rows: [
          ['Implied', 'Implicit in opcode', '0', 'CMA, CLC, STC'],
          ['Immediate', 'Operand = A (in instr)', '0', 'Constants (MVI A, FFH)'],
          ['Register', 'Operand = (R)', '0', 'Fast variables (MOV A, B)'],
          ['Direct / Absolute', 'EA = A', '1', 'Global/static variables (LDA 8000H)'],
          ['Memory Indirect', 'EA = M[A]', '2', 'Pointers (*ptr)'],
          ['Register Indirect', 'EA = (R)', '1', 'Pointer in reg, compact instr (MOV A, M)'],
          ['PC-Relative', 'EA = PC + offset', '1', 'Branches, position-independent code'],
          ['Base Register', 'EA = (BR) + offset', '1', 'Runtime program relocation, structs'],
          ['Indexed', 'EA = A + (IX)', '1', 'Array traversal A[i]'],
          ['Auto-Inc / Dec', 'EA = (R); R±d', '1', 'Loops, LIFO Stacks'],
          ['Stack (0-Addr)', 'EA = (SP)', '1 (if RAM stack)', 'Expression evaluation (ADD)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Computing Effective Addresses Across Multiple Modes',
        problem:
          'A 2-word instruction is stored at memory address 200 (word 200 = opcode, word 201 = address field 500). Register R1 = 400, Index XR = 100, and Memory[500] = 800. Compute EA for Direct, Indirect, PC-Relative, and Indexed modes.',
        steps: [
          'After fetching the 2-word instruction (200 & 201), PC points to the NEXT instruction: PC = 202.',
          'Direct Mode: EA = Address field = 500.',
          'Indirect Mode: EA = Memory[500] = 800.',
          'PC-Relative Mode: EA = PC + Address field = 202 + 500 = 702.',
          'Indexed Mode: EA = Address field + XR = 500 + 100 = 600.',
        ],
        finalAnswer: 'Direct=500, Indirect=800, PC-Relative=702, Indexed=600',
      },
    ],
    exceptionsAndSpecialCases: [
      'CRITICAL PC-RELATIVE TRAP: Always use the UPDATED PC (current instruction address + instruction length) when computing `EA = PC + offset`, NEVER the starting address of the current instruction!',
    ],
    commonMisconceptions: [
      'Saying Direct addressing supports runtime program relocation — FALSE! Moving a program in RAM breaks hardcoded Direct addresses; ONLY Base Register and PC-Relative modes relocate cleanly.',
      'Confusing Register mode (data is IN register, 0 RAM accesses) with Register Indirect mode (memory ADDRESS is in register, 1 RAM access).',
    ],
    examTips: [
      'Memorize this 4-item cheat sheet: **Constants** → Immediate; **Pointers** → Indirect; **Arrays** → Indexed; **Relocation** → Base Register & PC-Relative!',
    ],
    realWorldApplications: [
      'Position-Independent Code (`-fPIC` shared libraries `.so`/`.dll`) relies heavily on PC-Relative addressing (`RIP`-relative in x86-64) so OS loaders can place libraries at randomized ASLR addresses.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to 8085/8086 Microprocessor Instructions (next topic) and Instruction Formats (Topic 02-11).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0223', 'ch02-q0224', 'ch02-q0225', 'ch02-q0226', 'ch02-q0227', 'ch02-q0228',
      'ch02-q0229', 'ch02-q0230', 'ch02-q0231', 'ch02-q0233', 'ch02-q0234', 'ch02-q0235',
      'ch02-q0236', 'ch02-q0237', 'ch02-q0238',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 02-14: COMMON MICROPROCESSOR INSTRUCTIONS (19 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-14',
    title: 'Microprocessor Architecture: Generations, Intel 8085/8086 & ARM Processors',
    summaryIntro:
      'A Microprocessor puts an entire CPU on a single silicon IC chip. Subchapter 02-14 tests microprocessor generations, deep Intel 8085 architecture (registers, 5 flags, 5 hardware interrupts, key instructions like LXI, LDA, STA, DAD H), Intel 8086 segmentation, ARM mobile RISC chips, and smart cards.',
    definitions: [
      {
        term: 'Microprocessor vs Microcomputer vs Microcontroller',
        englishDefinition:
          'A Microprocessor is a "CPU on a single chip" (ALU + CU + Registers — NO built-in RAM/ROM/I/O). Adding memory and I/O devices makes a Microcomputer. A Microcontroller (MCU) is a complete "Computer on a single chip" integrating CPU + RAM + ROM/Flash + Timers + I/O ports for dedicated embedded tasks.',
        hinglishExplanation:
          'Microprocessor = sirf "CPU on a single chip" (isme inbuilt I/O ya RAM nahi hota). Jab isme memory aur I/O jod do toh Microcomputer banta hai. Aur Microcontroller = poora "Computer on a single chip" (CPU + RAM + ROM + I/O ek hi chip mein)!',
      },
      {
        term: 'ARM (Advanced RISC Machines) Processor',
        englishDefinition:
          'A family of high-speed 32/64-bit RISC microprocessors celebrated for small silicon die size and ultra-low power consumption, dominating smartphones, tablets, and IoT embedded systems.',
        hinglishExplanation:
          'ARM ek high-speed RISC processor architecture hai jo chhote die size aur bohot kam power consumption ke liye famous hai — isi wajah se lagbhag saare smartphones aur embedded devices mein ARM chips lagti hain.',
      },
    ],
    detailedContent: `### 1. Microprocessor Generations (Exam Facts!)
- **1st Generation (4-bit, 1971)**: Intel **4004** (PMOS, world's first commercial microprocessor).
- **2nd Generation (8-bit, 1973–1977)**: Intel 8008, 8080, **Intel 8085** (NMOS, **2nd Generation** — PDF \`ch02-q0241\`!).
- **3rd Generation (16-bit, 1978–1982)**: Intel **8086** (1 MB), **80286** (24-bit address bus → **16 MB maximum memory** — PDF \`ch02-q0242\`!), Motorola 68000.
- **4th Generation (32-bit)**: Intel 80386, 80486, Pentium (4 GB addressable).
- **5th Generation (64-bit / Multi-Core)**: Intel Core i-series, AMD Ryzen, Apple M-series, ARMv8/v9.

### 2. Intel 8085 Microprocessor Complete Reference (Heavy PDF Focus!)
- **What does the "5" in 8085 signify? (\`ch02-q0250\`)**: Operates on a single **\`+5 Volts\` DC power supply** (unlike 8080 which needed +5V, -5V, +12V!).
- **Buses & ALU**: **8-bit ALU**, **8-bit Data Bus** (multiplexed \`AD0–AD7\`), **16-bit Address Bus** (\`A8–A15\` + \`AD0–AD7\`) → addresses **\`2^{16} = 64 KB\`** memory!
- **Registers**:
  - 8-bit Accumulator \`A\` + six 8-bit General Purpose registers \`B, C, D, E, H, L\` (pairable as 16-bit \`BC, DE, HL\`, where \`HL\` is the default memory pointer \`M\`).
  - Two 16-bit special registers: \`PC\` (Program Counter) and \`SP\` (Stack Pointer).
- **5 Status Flags** (in 8-bit Flag Register \`[S | Z | X | AC | X | P | X | CY]\`):
  - **S** (Sign), **Z** (Zero), **AC** (Auxiliary Carry), **P** (Parity), **CY** (Carry). Arithmetic instructions affect **all 5 flags** (including \`AC, CY, Z\` — PDF \`ch02-q0245\`!).
- **5 Hardware Interrupts (STRICT Highest → Lowest Priority!)**:
  1. **\`TRAP\`** (Highest priority, **Non-Maskable**, edge + level triggered, Vector \`0024H\`).
  2. **\`RST 7.5\`** (Maskable, edge-triggered, Vector \`003CH\`).
  3. **\`RST 6.5\`** (Maskable, level-triggered, Vector \`0034H\`).
  4. **\`RST 5.5\`** (Maskable, level-triggered, Vector \`002CH\`).
  5. **\`INTR\`** (**Lowest priority**, Maskable, Non-Vectored — PDF \`ch02-q0244\`!).
- **High-Yield 8085 Instructions Tested in PDF**:
  - \`MVI reg, 8-bit\`: Move immediate 8-bit data into register.
  - \`LXI rp, 16-bit\` (\`ch02-q0251\`): **Load Register Pair Immediate** (loads 16-bit constant into \`BC, DE, HL,\` or \`SP\`).
  - \`LDA addr\` / \`STA addr\`: Load/Store Accumulator directly from/to 16-bit memory address.
  - \`DAD rp\` (\`ch02-q0249\`): Double Add (\`HL ← HL + rp\`). Thus **\`DAD H\`** computes **\`HL ← HL + HL\`** (doubles HL / 16-bit left shift!).

### 3. Intel 8086 Overview & Smart Cards / Array Processors
- **Intel 8086**: **16-bit ALU & 16-bit Data Bus** (does NOT have 8 data lines — PDF \`ch02-q0239\`!), **20-bit Address Bus** → **\`2^{20} = 1 MB\`** memory!
- **8086 Architecture**: Split into **BIU (Bus Interface Unit)** (6-byte prefetch instruction queue, segment registers \`CS, DS, SS, ES\`) and **EU (Execution Unit)** (ALU, 9 flags, general regs \`AX, BX, CX, DX\`).
  - **20-Bit Physical Address Formula**: **\`PA = (Segment Register × 16) + Offset\`** (shift segment left by 4 bits / append hex \`0\`, then add 16-bit offset!).
- **Smart Cards (\`ch02-q0257\`)**: Plastic payment/ID/SIM cards with an **embedded microchip** (microcontroller/secure element).
- **Array Processors (\`ch02-q0254\`)**: SIMD machines where a single Control Unit broadcasts instructions executed simultaneously by an array of Processing Elements.`,
    keyPoints: [
      'Microprocessor = CPU on a single chip (lacks built-in I/O); Microcontroller = Computer on a single chip.',
      'Intel 8085: 2nd generation, +5V supply, 8-bit ALU & data bus, 16-bit address bus (64 KB), 5 flags (S, Z, AC, P, CY).',
      '8085 Hardware Interrupt Priority (Highest to Lowest): TRAP (non-maskable) > RST 7.5 > RST 6.5 > RST 5.5 > INTR (lowest, non-vectored).',
      '8085 key instructions: LXI rp, data (Load Register Pair Immediate); DAD H (HL ← HL + HL); LDA/STA (Direct load/store A).',
      'Intel 8086 has 16 data lines (not 8!) and 20 address lines (1 MB) using Physical Address = Segment × 16 + Offset; 3rd-gen 80286 reaches 16 MB; ARM = low-power mobile RISC.',
    ],
    formulas: [
      {
        name: 'Intel 8086 Segmented Physical Address',
        formula: 'Physical Address (20-bit) = (Segment × 10H) + Offset',
        variables: 'Segment = 16-bit CS/DS/SS/ES, Offset = 16-bit IP/SI/DI/BX/SP',
        derivationOrNote: 'Multiplying a 16-bit hex segment by 16 (10H) shifts it left by 1 hex digit (4 bits).',
        example: 'CS = 2000H, IP = 1234H => PA = 20000H + 1234H = 21234H.',
      },
      {
        name: '8085 RST Vector Address Formula',
        formula: 'Vector Address = (RST Number) × 8  (converted to 4-digit Hex)',
        variables: 'TRAP = RST 4.5 (4.5×8 = 36 = 0024H), RST 7.5 = 60 = 003CH',
        derivationOrNote: 'Instant formula to recall every 8085 interrupt vector without memorizing hex codes!',
        example: 'RST 6.5 => 6.5 × 8 = 52₁₀ = 0034H; RST 5.5 => 5.5 × 8 = 44₁₀ = 002CH.',
      },
    ],
    tables: [
      {
        title: 'Intel 8085 vs Intel 8086 Key Architectural Specs',
        headers: ['Specification', 'Intel 8085', 'Intel 8086'],
        rows: [
          ['Generation & Word Size', '2nd Gen, 8-bit', '3rd Gen, 16-bit'],
          ['Data Bus / Address Bus', '8-bit / 16-bit (64 KB)', '16-bit / 20-bit (1 MB)'],
          ['Pipelining / Prefetch', 'None', '2-stage (BIU 6-byte queue + EU)'],
          ['Memory Segmentation', 'No (flat 64 KB)', 'Yes (4 segments: CS, DS, SS, ES)'],
          ['Flags', '5 flags (S, Z, AC, P, CY)', '9 flags (6 status + 3 control)'],
          ['Mul / Div Instructions', 'No (done via software loop)', 'Yes (hardware MUL, DIV)'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Tracing an 8085 Assembly Program (PDF ch02-q0252)',
        language: 'asm',
        code: `LDA 8000H     ; Load Accumulator A from memory address 8000H
MVI B, 30H    ; Load immediate constant 30H into register B
ADD B         ; A ← A + B  (add 30H to the number read from 8000H)
STA 8001H     ; Store result from Accumulator A into memory address 8001H`,
        explanation:
          'Reads a number from memory location 8000H, adds 30H to it, and stores the sum into memory location 8001H.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: '8086 Physical Address & 8085 DAD H Verification',
        problem: '(a) In 8086, if DS = 3450H and Offset = 0120H, find the 20-bit physical address. (b) In 8085, if HL = 1234H, what does DAD H produce?',
        steps: [
          '(a) Shift DS left by 4 bits: 3450H × 10H = 34500H. Add offset: 34500H + 0120H = 34620H.',
          '(b) DAD H adds HL to HL: 1234H + 1234H = 2468H (stored back in HL).',
        ],
        finalAnswer: '(a) 34620H | (b) HL = 2468H',
      },
    ],
    exceptionsAndSpecialCases: [
      'Watch out for Intel 8088 (used in the original IBM PC): it has a 16-bit internal ALU like 8086, but only an 8-bit external data bus — whereas 8086 has a FULL 16-bit external data bus!',
    ],
    commonMisconceptions: [
      'Thinking TRAP is maskable — TRAP is the ONLY Non-Maskable Interrupt (NMI) on the 8085!',
      'Thinking "5" in 8085 means 5 MHz clock — it means single +5V power supply (its clock was ~3 MHz)!',
    ],
    examTips: [
      'Memorize the 5-item 8085 priority chain: **TRAP > RST 7.5 > RST 6.5 > RST 5.5 > INTR**.',
      'To achieve true hardware parallelism, a system needs a minimum of **2 processors** (ch02-q0240).',
    ],
    realWorldApplications: [
      'ARM cores power smartphones and IoT boards (Raspberry Pi), while x86-64 evolved directly from the Intel 8086 lineage.',
    ],
    connectionsToOtherTopics: [
      'Connects to Registers (Topic 02-08), Addressing Modes (Topic 02-13), and Multi-core / Microcontroller (Topic 02-15).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: [
      'ch02-q0239', 'ch02-q0240', 'ch02-q0241', 'ch02-q0242', 'ch02-q0243', 'ch02-q0244',
      'ch02-q0245', 'ch02-q0246', 'ch02-q0247', 'ch02-q0248', 'ch02-q0249', 'ch02-q0250',
      'ch02-q0251', 'ch02-q0252', 'ch02-q0253', 'ch02-q0254', 'ch02-q0255', 'ch02-q0256',
      'ch02-q0257',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 02-15: MULTI-CORE ARCHITECTURE (1 Original PDF MCQ)
  // =========================================================================
  {
    subChapterId: '02-15',
    title: 'Multi-Core Architecture, Cache Coherence (MESI) & Amdahl’s Law',
    summaryIntro:
      'Around 2005, single-core clock scaling hit the Power Wall (dynamic power scales with CV²f). Modern processors shifted to Chip Multiprocessors (Multi-Core CPUs) and single-chip Microcontrollers. Master Multi-core cache hierarchies, MESI Cache Coherence, False Sharing, and Amdahl’s Law speedup bounds.',
    definitions: [
      {
        term: 'Microcontroller (MCU) vs Multi-Core Processor (CMP)',
        englishDefinition:
          'A Microcontroller is a complete "computer on a single chip" (CPU + RAM + ROM/Flash + I/O peripherals) for embedded control. A Multi-Core Processor (Chip Multiprocessor) integrates two or more independent CPU execution cores onto a single die to run multiple threads in true parallel.',
        hinglishExplanation:
          'Microcontroller ek single chip par poora chhota computer (CPU + RAM + ROM + I/O) hota hai (jaise Arduino/washing machine). Multi-core processor mein ek hi silicon chip ke andar kai independent CPU cores (Dual/Quad/Octa-core) hote hain jo parallel threads execute karte hain.',
      },
      {
        term: 'Cache Coherence & MESI Protocol',
        englishDefinition:
          'Cache Coherence ensures that all cores observe a consistent, up-to-date view of shared memory even when multiple private L1/L2 caches copy the same memory block. MESI is the standard 4-state snooping coherence protocol: Modified (M), Exclusive (E), Shared (S), and Invalid (I).',
        hinglishExplanation:
          'Jab do CPU cores ke paas apni-apni private L1 cache mein ek hi memory variable ki copy ho aur ek core usey badal de, toh dusre core ke paas purana (stale) data reh jaata hai — isey Cache Coherence Problem kehte hain. Isey solve karne ke liye MESI protocol (Modified, Exclusive, Shared, Invalid) use hota hai.',
      },
      {
        term: "Amdahl's Law",
        englishDefinition:
          'A fundamental law of parallel computing stating that the maximum speedup of a program using N processors is strictly limited by its sequential (non-parallelizable) fraction s: Speedup(N) = 1 / [s + (1 - s)/N], which caps at 1/s even with infinite processors.',
        hinglishExplanation:
          'Amdahl’s Law batata hai ki chahe tum kitne bhi CPU cores (infinite cores) laga do, program ka jo hissa sequential hai (parallel nahi ho sakta, fraction s), wahi maximum speedup ko 1/s par rok deta hai! Jaise 5% sequential code par maximum speedup sirf 1 / 0.05 = 20× hoga.',
      },
    ],
    detailedContent: `### 1. Why Multi-Core? The Power Wall & On-Chip Hierarchy
- Dynamic CMOS power obeys \`P = α · C · V² · f\`. Pushing single-core frequency \`f\` past ~4–5 GHz caused exponential heat dissipation (the **Power Wall**). Placing multiple moderate-frequency cores on one die multiplies throughput within the same thermal budget!
- **Typical Multi-Core Cache Topology**: Each core has its own **Private L1 (I + D)** and **Private L2** caches, sharing a large unified **Shared L3 (Last-Level Cache)** connected via a ring bus or on-chip mesh.
- **SMT (Simultaneous Multithreading / Intel Hyper-Threading)**: Duplicates architectural registers/PC per physical core so 1 core appears as 2 logical CPUs, hiding memory-stall bubbles.

### 2. MESI Snooping Cache Coherence Protocol
Every cache line carries 2 state bits encoding one of **4 states**:
- **M (Modified)**: Line is present **ONLY in this cache**, and is **dirty** (differs from Main Memory). Must write-back before eviction or supply data to another core's read.
- **E (Exclusive)**: Line is present **ONLY in this cache**, and is **clean** (matches RAM). Can silently transition \`E → M\` on a local write WITHOUT broadcasting on the bus!
- **S (Shared)**: Line is **clean** and may exist in **multiple caches**. A local write must broadcast an Invalidate signal to other caches before transitioning \`S → M\`.
- **I (Invalid)**: Line contains stale/invalid data; accessing it triggers a cache miss.
- **False Sharing**: Occurs when Core 1 modifies variable \`X\` and Core 2 modifies an unrelated variable \`Y\` that happen to sit inside the **same 64-byte cache line**, causing constant MESI invalidation ping-pong! Fix: pad variables to separate cache lines.

### 3. Amdahl's Law vs Gustafson's Law (PDF \`ch02-q0216\`!)
- **Amdahl's Law (Fixed Problem Size)**: \`S(N) = 1 / [s + (1 - s) / N]\`.
  - As \`N → ∞\`: **\`S_{max} = 1 / s\`**!
  - *PDF Example (\`ch02-q0216\`)*: If **5%** (\`s = 0.05\`) of a program is sequential and 95% is parallelizable, maximum speedup with infinite processors = \`1 / 0.05 = 20\`!
- **Gustafson's Law (Scaled Problem Size)**: Assumes larger machines solve proportionally larger problems in fixed time: \`S(N) = s + N(1 - s) = N - s(N - 1)\` (linear scaling!).`,
    keyPoints: [
      'A Microcontroller is a "computer on a single chip" (CPU + RAM + ROM + I/O); a Microprocessor is a "CPU on a single chip".',
      'Amdahl’s Law: S(N) = 1 / [s + (1 - s)/N]; for infinite processors, S_max = 1 / s (5% sequential => max speedup = 20×!).',
      'MESI cache coherence states: Modified (only here, dirty), Exclusive (only here, clean), Shared (multiple caches, clean), Invalid (stale).',
      'Exclusive (E) state optimizes single-threaded read-then-write sequences by avoiding unnecessary bus invalidation traffic.',
      'False sharing degrades multi-core performance when unrelated variables written by different cores share the same cache line.',
    ],
    formulas: [
      {
        name: "Amdahl's Law (Finite & Infinite Cores)",
        formula: 'S(N) = 1 / [s + (1 - s)/N]   |   S(∞) = 1 / s',
        variables: 's = sequential fraction (0 < s ≤ 1), (1 - s) = parallel fraction, N = number of cores',
        derivationOrNote: 'Even a tiny sequential bottleneck severely caps speedup across massive core counts.',
        example: 's = 5% = 0.05 => S(∞) = 1 / 0.05 = 20×.',
      },
    ],
    tables: [
      {
        title: 'MESI Cache Coherence Protocol State Matrix',
        headers: ['State', 'Valid?', 'Copies in Other Caches?', 'Matches Main RAM (Clean)?', 'On Local Write'],
        rows: [
          ['M (Modified)', 'Yes', 'No (Unique)', 'No (Dirty)', 'Write silently, stay M'],
          ['E (Exclusive)', 'Yes', 'No (Unique)', 'Yes (Clean)', 'Write silently, E → M'],
          ['S (Shared)', 'Yes', 'Possibly Yes', 'Yes (Clean)', 'Broadcast Invalidate, S → M'],
          ['I (Invalid)', 'No', 'Unknown', 'N/A', 'Read-For-Ownership miss → M'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Dual-Core Processor Cache Hierarchy with Snooping Bus',
        caption: 'Private L1/L2 caches maintain coherence via MESI snooping over the shared interconnect',
        ascii: `   +---------+         +---------+
   | Core 0  |         | Core 1  |
   +----+----+         +----+----+
   | L1 (I/D)|         | L1 (I/D)|  <- Private (MESI State Bits)
   +----+----+         +----+----+
        |    Snooping Bus   |
   =====╧===================╧=====
                 |
         +-------+-------+
         | Shared L3 /   |
         |  Main Memory  |
         +---------------+`,
      },
    ],
    workedExamples: [
      {
        title: "Amdahl's Law Maximum Speedup (PDF Pattern)",
        problem: 'If 5% of a program is strictly sequential and 95% can be parallelized, calculate the speedup with (a) 19 processors and (b) infinite processors.',
        steps: [
          'Sequential fraction s = 0.05; parallel fraction (1 - s) = 0.95.',
          '(a) For N = 19: S(19) = 1 / [0.05 + 0.95/19] = 1 / [0.05 + 0.05] = 1 / 0.10 = 10×.',
          '(b) For N = ∞: S(∞) = 1 / 0.05 = 20×.',
        ],
        finalAnswer: '(a) 10× | (b) 20×',
      },
    ],
    exceptionsAndSpecialCases: [
      'Amdahl’s Law assumes fixed workload size; superlinear speedup (> N) can occasionally happen in practice if splitting data across N cores lets the entire working set fit inside aggregate L2/L3 caches (eliminating DRAM misses)!',
    ],
    commonMisconceptions: [
      'Thinking 100 cores automatically gives 100× speedup — if even 10% is sequential, max speedup is capped below 10×!',
      'Confusing Microprocessor (CPU on a chip) with Microcontroller (Computer on a chip).',
    ],
    examTips: [
      'Direct PDF recall: "Computer on a single chip" => **Microcontroller** (`ch02-q0258`); "CPU on a single chip" => **Microprocessor** (`ch02-q0243`)!',
    ],
    realWorldApplications: [
      'Modern AMD EPYC and Intel Xeon server CPUs integrate 64–192 cores on chiplets using directory-based MOESI/MESIF coherence protocols.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to Multiprocessors, NUMA, and Interconnection Networks (Topic 02-16).',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0258', 'ch02-q0216'],
  },

  // =========================================================================
  // SUBCHAPTER 02-16: MULTIPROCESSOR AND MULTICOMPUTER (7 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '02-16',
    title: 'Multiprocessor & Multicomputer Systems: Flynn’s Taxonomy, UMA/NUMA & Interconnection Networks',
    summaryIntro:
      'Scaling beyond a single core leads to tightly coupled Shared-Memory Multiprocessors (UMA/NUMA) and loosely coupled Distributed-Memory Multicomputers (Clusters). Master Flynn’s 4-class taxonomy, UMA vs NUMA properties, Non-blocking Crossbar switches, and 2D Mesh/Grid worst-case hop-delay calculations.',
    definitions: [
      {
        term: "Flynn's Taxonomy (SISD, SIMD, MISD, MIMD)",
        englishDefinition:
          'Michael Flynn’s classic 1966 classification of computer architectures by the multiplicity of Instruction Streams (Single/Multiple) and Data Streams (Single/Multiple): SISD, SIMD, MISD, and MIMD.',
        hinglishExplanation:
          'Flynn ne parallel computers ko Instruction streams aur Data streams ke hisaab se 4 classes mein baanta: SISD (Von Neumann), SIMD (ek instruction sab data par — GPUs & Array processors), MISD (fault-tolerant/systolic), aur MIMD (sabhi modern Multi-core, Multiprocessor aur Clusters).',
      },
      {
        term: 'Tightly Coupled Multiprocessor vs Loosely Coupled Multicomputer',
        englishDefinition:
          'A Multiprocessor (Shared Memory) shares a single global physical address space across all CPUs communicating via LOAD/STORE (UMA/SMP or NUMA). A Multicomputer (Distributed Memory / Cluster) consists of autonomous computers with private local memories communicating via explicit Message Passing (e.g., MPI) over an interconnection network.',
        hinglishExplanation:
          'Multiprocessor mein sabhi CPUs ek shared global memory share karte hain (LOAD/STORE se communication), jabki Multicomputer (jaise HPC Clusters) mein har node ki apni private memory hoti hai aur wo network par Message Passing (MPI) se baat karte hain.',
      },
      {
        term: 'Crossbar Switch (Non-Blocking Network)',
        englishDefinition:
          'A dynamic interconnection network with an N × M grid of switches allowing every processor to connect simultaneously to any distinct memory module without blocking other paths — O(N²) switch cost, zero blocking.',
        hinglishExplanation:
          'Crossbar Switch ek Non-Blocking interconnection network hai jisme har processor bina kisi conflict ke kisi bhi free memory module se direct connect ho sakta hai (bas hardware cost O(N²) hoti hai).',
      },
    ],
    detailedContent: `### 1. Flynn's Taxonomy Summary
- **SISD (Single Instruction, Single Data)**: Traditional uniprocessor **Von Neumann** machine.
- **SIMD (Single Instruction, Multiple Data)**: Single Control Unit broadcasts one instruction executed in lockstep on multiple data items — **Array Processors**, Vector Processors, CPU AVX/NEON, and GPU warps!
- **MISD (Multiple Instruction, Single Data)**: Rare commercially; used in ultra-reliable fault-tolerant flight controllers (Triple Modular Redundancy) and systolic arrays.
- **MIMD (Multiple Instruction, Multiple Data)**: Independent processors executing independent code on independent data — **Multi-core CPUs, SMP/NUMA Multiprocessors, and HPC Multicomputer Clusters**.

### 2. Shared-Memory Multiprocessors: UMA vs NUMA (PDF \`ch02-q0220\`)
- **UMA (Uniform Memory Access / SMP)**: Every CPU accesses every main memory address with the **exact same latency** (via shared bus or crossbar). Easy to program, poor scalability past ~8–16 sockets.
- **NUMA (Non-Uniform Memory Access)**: Memory is physically distributed among nodes, yet forms **one unified global address space**!
  - Accessing **local** memory is fast; accessing **remote** memory (on another node) is slower — yet STILL uses normal **\`LOAD\` and \`STORE\` instructions** (NOT explicit send/receive!).
  - **NUMA Exam Traps (\`ch02-q0220\`)**:
    - TRUE: \`LOAD\` and \`STORE\` access remote memory; access to remote memory is slower than local memory.
    - FALSE: NUMA is NOT identical to distributed message-passing clusters without shared address space, and remote access is NEVER faster than local access!
- **Clustered Systems (\`ch02-q0263\`)**: Loosely coupled multicomputers networked together for **High-Performance Computing (HPC)** and High Availability (HA).

### 3. Interconnection Networks & 2D Grid Worst-Case Delay (PDF \`ch02-q0259, q0262\`)
- **Dynamic Networks**:
  - *Shared Bus*: Cheapest \`O(1)\`, single bottleneck.
  - *Multistage Omega Network*: \`O(N log N)\` switches, **blocking** (some simultaneous permutations conflict).
  - *Crossbar Switch*: \`O(N²)\` switches, **Non-Blocking** (\`ch02-q0262\`)!
- **Static Topologies (Multicomputers) & Network Diameter (Worst-Case Hops)**:
  - **2D Mesh / Grid (\`m × n\`)**: Corner-to-opposite-corner Manhattan distance = **\`(m - 1) + (n - 1)\`** hops!
    - *PDF Example (\`ch02-q0259\`)*: **256 CPUs** organized as a **\`16 × 16\` grid** → worst-case delay = \`(16 - 1) + (16 - 1) = 15 + 15 = 30 hops\`!
  - **Hypercube (\`N = 2^d\` nodes)**: Diameter = **\`d = log_2(N)\`** hops (for 256 nodes, only 8 hops!).
  - **Ring (\`N\` nodes)**: Bidirectional diameter = \`⌊N / 2⌋\` hops.

### 4. Macro Pre-Processor & Microcomputer Essentials (\`ch02-q0260, q0261, q0264, q0265\`)
- **Macro Pre-Processor**: The translator that expands macro calls inline into assembly/source code prior to compilation/assembly.
- **Microprocessor vs Microcomputer**: A microprocessor lacks integrated I/O devices and main memory; an ideal microcomputer uses **Memory** to temporarily hold instructions/data during processing and measures data bus width in **bits**.`,
    keyPoints: [
      'Flynn’s Taxonomy: SISD = Von Neumann; SIMD = Array/Vector processors; MISD = Fault-tolerant; MIMD = Multiprocessors & Multicomputers.',
      'In NUMA, LOAD and STORE access both local and remote shared memory, with remote access strictly slower than local access.',
      'Crossbar Switch is a Non-Blocking interconnection network (O(N²) switches); Clustered systems provide High-Performance Computing (HPC).',
      'Worst-case hop delay (diameter) of an m × n 2D grid multicomputer is (m - 1) + (n - 1): for 16 × 16 (256 CPUs), worst delay = 30 hops.',
      'Macro calls are expanded by a Macro Pre-processor; Microprocessors do not contain built-in I/O devices.',
    ],
    formulas: [
      {
        name: '2D Grid / Mesh Network Diameter (Worst-Case Hops)',
        formula: 'Diameter(m × n Mesh) = (m - 1) + (n - 1)',
        variables: 'm = rows, n = columns (total CPUs = m × n)',
        derivationOrNote: 'Longest shortest-path is between diagonally opposite corners (Manhattan distance).',
        example: '16 × 16 grid (256 CPUs) => (16 - 1) + (16 - 1) = 30 hops.',
      },
      {
        name: 'Hypercube Topology Diameter & Degree',
        formula: 'Diameter = Degree = log₂(N)   |   Total Links = (N · log₂ N) / 2',
        variables: 'N = 2^d processing nodes',
        derivationOrNote: 'Each node connects to every node whose binary ID differs in exactly 1 bit.',
        example: 'N = 256 (8-cube) => diameter = 8 hops.',
      },
    ],
    tables: [
      {
        title: 'Tightly Coupled Multiprocessor vs Loosely Coupled Multicomputer',
        headers: ['Attribute', 'Multiprocessor (UMA / NUMA)', 'Multicomputer (Cluster)'],
        rows: [
          ['Memory Architecture', 'Single Shared Global Address Space', 'Private Distributed Local Memories'],
          ['Communication', 'Implicit via LOAD / STORE', 'Explicit Message Passing (MPI)'],
          ['Coupling', 'Tightly Coupled', 'Loosely Coupled'],
          ['Scalability', 'Moderate (dozens to hundreds of cores)', 'Massive (thousands to millions of nodes)'],
          ['OS Instance', 'Single shared OS kernel', 'Independent OS per node'],
        ],
      },
      {
        title: "Flynn's Taxonomy Quick Mapping",
        headers: ['Class', 'Instruction Streams', 'Data Streams', 'Representative Architectures'],
        rows: [
          ['SISD', 'Single', 'Single', 'Classical Von Neumann uniprocessor'],
          ['SIMD', 'Single', 'Multiple', 'Array processors, Vector units, GPU warps'],
          ['MISD', 'Multiple', 'Single', 'Fault-tolerant triple-redundant controllers'],
          ['MIMD', 'Multiple', 'Multiple', 'Multi-core CPUs, SMP/NUMA, HPC Clusters'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '4 × 4 Mesh Grid Worst-Case Corner-to-Corner Path',
        caption: 'Generalizes directly to 16 × 16 grid: (16-1) + (16-1) = 30 hops',
        ascii: `(0,0)──►(0,1)──►(0,2)──►(0,3)   [3 horizontal hops]
  │       │       │       │
(1,0)───(1,1)───(1,2)───(1,3)   ▼
  │       │       │       │     [3 vertical hops]
(2,0)───(2,1)───(2,2)───(2,3)   ▼
  │       │       │       │
(3,0)───(3,1)───(3,2)───(3,3)   Total = (4-1) + (4-1) = 6 hops`,
      },
    ],
    workedExamples: [
      {
        title: 'Worst-Case Hop Delay in a 256-CPU Grid Multicomputer (PDF Pattern)',
        problem: 'A multicomputer with 256 CPUs is organized as a 16 × 16 2D grid. Find the worst-case delay (in hops) for a message between any two CPUs.',
        steps: [
          'The farthest pair of nodes sits at diagonally opposite corners: (0, 0) and (15, 15).',
          'Horizontal hops needed = 16 - 1 = 15 hops.',
          'Vertical hops needed = 16 - 1 = 15 hops.',
          'Total worst-case hops = 15 + 15 = 30 hops.',
        ],
        finalAnswer: '30 hops',
      },
    ],
    exceptionsAndSpecialCases: [
      'A 2D **Torus** wraps opposite edges around (like a donut!), cutting worst-case diameter in HALF to ⌊m/2⌋ + ⌊n/2⌋ (= 16 hops for a 16×16 torus vs 30 hops for an open 16×16 grid)!',
    ],
    commonMisconceptions: [
      'Saying a 16 × 16 grid has worst-case delay 16 + 16 = 32 hops — always subtract 1 from each dimension because n nodes have (n - 1) edges between them!',
      'Thinking NUMA uses MPI send/receive instead of LOAD/STORE — NUMA is a shared-memory multiprocessor, so LOAD/STORE directly access remote memory!',
    ],
    examTips: [
      'Instant PDF matches: "Crossbar switch" => **Non-blocking network**; "Clustered systems" => **High Performance Computing (HPC)**; "Macro call expansion" => **Macro pre-processor**.',
    ],
    realWorldApplications: [
      'Top500 Exascale supercomputers (Frontier, El Capitan) are hybrid MIMD clusters combining multi-socket NUMA CPU+GPU nodes over high-radix Slingshot/InfiniBand fabrics.',
    ],
    connectionsToOtherTopics: [
      'Completes the Chapter 02 hardware arc from Von Neumann SISD (Topic 02-01) through Multi-core MESI (Topic 02-15) to Exascale MIMD Clusters.',
    ],
    references: CH02_REFERENCES,
    pdfQuestionIds: ['ch02-q0259', 'ch02-q0260', 'ch02-q0261', 'ch02-q0262', 'ch02-q0263', 'ch02-q0264', 'ch02-q0265'],
  },
];

const learningChecklist = [
  'Contrast Von Neumann (SISD, shared main memory & bus bottleneck) vs Harvard architecture, and Computer Architecture vs Organization.',
  'Identify CPU components (ALU, Control Unit "nerve centre", Registers), I/O devices (OMR, MICR, Impact vs Non-Impact printers, VGA/VDU), and order memory units from Bit to Yottabyte.',
  'Order the entire Memory Hierarchy by access time, speed, and cost/bit; contrast SRAM vs DRAM and ROM/PROM/EPROM/EEPROM/EAROM/Flash.',
  'Interpret Register Transfer Language (RTL) across all 4 micro-operation classes (including 2’s complement subtraction R3 ← R1 + R2’ + 1) and compute 2^k addressable space.',
  'Classify Mano Basic Computer instructions (Memory-Reference vs Register-Reference vs I/O), opcode capacity 2^n, and disk Seek vs Rotational latency.',
  'Trace the exact Fetch micro-sequence (PC → MAR → Memory → MBR → IR), full 6-stage Instruction Cycle (FI→DI→EA→FO→E→SR), and external bus bandwidth.',
  'Compare RISC vs CISC philosophies, compute ideal pipeline completion times (k + N - 1) and speedup, and read dynamic pipeline Reservation Tables.',
  'Apply logical micro-operations (Mask = AND), Write-Through vs Write-Back cache policies, TLB associative lookup, and 2-level / 3-level AMAT numericals.',
  'Compare Hardwired vs Microprogrammed Control Units (CAR, CM, CDR), Horizontal vs Vertical microcode, and calculate encoded microinstruction bit widths.',
  'Map all Special Purpose Registers (PC, IR, MAR, MBR, AC, SP, IMR, Flags), trace x86 shift/ADC/loop programs, size RAM chip arrays, and split Direct/Associative/Set-Associative cache addresses.',
  'Contrast Memory-Mapped vs Isolated I/O, Programmed vs Interrupt-Driven I/O, Handshaking vs Strobe, DMA modes (Burst vs Cycle Stealing slowdown), and Bus Arbitration.',
  'Explain System Bus lines, Synchronous vs Asynchronous buses, Hardware vs Software interrupts (User → Supervisor mode switch), and Pipeline Hazards (RAW/WAR/WAW vs harmless RAR).',
  'Write expressions in 0/1/2/3-address instruction formats, solve Expanding Opcode bit budgets, and distinguish Pseudo-instructions and CIL.',
  'Compute Effective Addresses and memory-access counts for all 12 Addressing Modes, identifying Base Register & PC-Relative modes for runtime relocation.',
  'Master Intel 8085 (+5V, 8-bit ALU, 16-bit addr, 5 flags, TRAP..INTR priority, LXI/LDA/STA/DAD H), Intel 8086 segmentation (Seg×16+Off), and ARM RISC.',
  'Apply Amdahl’s Law (S_max = 1/s), MESI cache coherence states, Flynn’s Taxonomy, UMA vs NUMA, Non-blocking Crossbar switches, and 2D Grid hop diameters.',
];

const importantConceptsToRemember = [
  { category: 'Fact', title: 'Von Neumann Stored Program Rule', detail: 'Instructions AND data are stored together in MAIN MEMORY (RAM), NOT secondary memory; classified as SISD in Flynn’s taxonomy.' },
  { category: 'Difference', title: 'CPU Brain vs CU Nerve Centre', detail: 'CPU = brain of computer (ALU + CU + Registers). Control Unit = nerve centre (coordinates units via control signals, does NOT process data).' },
  { category: 'Fact', title: 'Binary Storage Unit Ladder', detail: 'Nibble = 4 bits, Byte = 8 bits, GB = 2³⁰ B, TB = 2⁴⁰ B, PB = 2⁵⁰ B; Descending: YB > ZB > EB > PB > TB > GB > MB > KB.' },
  { category: 'Difference', title: 'SRAM vs DRAM & Flash vs EEPROM', detail: 'SRAM = faster, no refresh, Cache. DRAM = slower, higher density, needs periodic refresh, Main RAM. Flash = cost-effective block-erasable EEPROM. CMOS = motherboard RAM.' },
  { category: 'Rule', title: 'Exact Instruction Fetch Sequence', detail: 'PC → MAR → Memory → MBR (MDR) → IR (with simultaneous PC ← PC + 1). Full cycle: FI → DI → EA → FO → E → SR.' },
  { category: 'Rule', title: 'Mano Basic Computer Opcodes', detail: 'Opcode 000–110 = Memory-Reference; (I=0, op=111) = Register-Reference; (I=1, op=111) = I/O Instruction.' },
  { category: 'Formula', title: 'External Bus Bandwidth', detail: 'Max Rate = (Clock Freq / Clocks per Bus Cycle) × (External Data Bus Width in Bytes). 8 MHz, 4 clocks, 16-bit bus => 4 × 10⁶ B/s.' },
  { category: 'Formula', title: '2-Level & 3-Level AMAT', detail: 'Simultaneous 2-level: h·t1 + (1-h)·t2; Hierarchical: t1 + (1-h)·t2. Remember 10 ms = 10⁷ ns!' },
  { category: 'Rule', title: 'Logical Mask & Arithmetic Shift Right', detail: 'Mask micro-op = AND gate; Arithmetic Shift Right (ASR) preserves MSB sign bit to divide signed 2’s complement by 2; Shift Left multiplies by 2.' },
  { category: 'Formula', title: 'Microinstruction Encoded Width', detail: 'Each encoded micro-op subfield of k ops needs ⌈log₂(k + 1)⌉ bits (+1 for NOP!). Mano 3×7 ops + 4 CD + 4 BR + 128-word CM = 9+2+2+7 = 20 bits.' },
  { category: 'Formula', title: 'RAM Chip Expansion & Cache Mapping', detail: '128K×8 from 16K×1 needs 8×8 = 64 chips. Direct mapping maps each block to ONLY ONE cache line; Tag + Index + Offset = Physical Address bits.' },
  { category: 'Difference', title: 'Memory-Mapped vs Isolated I/O', detail: 'Memory-Mapped shares ONE address space & common R/W control lines with RAM; Isolated I/O uses SEPARATE address spaces, control lines, and IN/OUT instructions.' },
  { category: 'Rule', title: 'DMA Signals & Bus Arbitration', detail: 'When BG = 1, DMA R/W lines become OUTPUTS driving RAM. Burst = whole block; Cycle Stealing = 1 cycle/word. Valid arbitration: Daisy Chaining, Polling, Independent Requesting.' },
  { category: 'Fact', title: 'Interrupts & Direct Memory Access Rule', detail: 'Software Interrupt (Trap) switches User → Supervisor mode. CPU directly accesses ONLY Primary Memory (never Secondary Disk directly!). CALL pushes return address on Stack.' },
  { category: 'Formula', title: 'Pipelining Time, Speedup & Harmless Hazard', detail: 'Ideal k-stage time = k + N - 1; Speedup = kN/(k+N-1); T_clk = max(stage_i) + latch. Data hazards: RAW, WAR, WAW — RAR is completely HARMLESS!' },
  { category: 'Formula', title: 'Expanding Opcode Conservation', detail: 'N_2·2^(2r) + N_1·2^r + N_0 ≤ 2^L. CPU styles: Single Accumulator = 1-addr, General Register = 2/3-addr, Stack = 0-addr.' },
  { category: 'Rule', title: 'Addressing Modes Golden Rules', detail: 'Memory Indirect = 2 memory refs (most); Displacement (PC-Relative/Indexed/Base) = A + (R); Runtime relocation = Base Register & PC-Relative ONLY!' },
  { category: 'Fact', title: 'Intel 8085 & 8086 Must-Knows', detail: '8085: +5V, 8-bit ALU, 16-bit addr (64K), 5 flags, priority TRAP > RST7.5 > RST6.5 > RST5.5 > INTR; DAD H does HL←HL+HL. 8086: 16-bit data, 20-bit addr = Seg×16 + Off.' },
  { category: 'Formula', title: "Amdahl's Law & MESI Coherence", detail: 'S(N) = 1 / [s + (1-s)/N]; S(∞) = 1/s (5% sequential => 20× max). MESI states: Modified, Exclusive, Shared, Invalid. Microcontroller = Computer on a single chip.' },
  { category: 'Formula', title: 'Flynn’s Taxonomy, NUMA & 2D Grid Diameter', detail: 'SISD (Von Neumann), SIMD (Array/Vector), MIMD (Multi-core/Clusters). Crossbar = Non-blocking. m×n Grid worst-case delay = (m-1)+(n-1) hops (16×16 => 30 hops).' },
];

writeTheoryChapter({
  chapterId: '02',
  overview:
    'Chapter 02 delivers a complete textbook treatment of Computer Organization and Architecture — spanning Von Neumann vs Harvard stored-program foundations, computer hardware components & memory hierarchy, RTL micro-operations, Instruction Cycle & Pipelining, Hardwired vs Microprogrammed Control Units, Cache Mapping & AMAT, I/O & DMA, all 12 Addressing Modes, Intel 8085/8086 & ARM microprocessors, Multi-core MESI coherence, and MIMD Multiprocessor/Multicomputer networks. Grounded in an exhaustive analysis of all 265 original PDF MCQs across all 16 subchapters.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH02_REFERENCES,
});
