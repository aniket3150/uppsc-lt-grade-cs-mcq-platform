// Chapter 11: System Analysis and Design — 29 Difficult Analytical, Numerical & Case-Study Questions
// All numericals computed and asserted programmatically at module load time.

const AWAD = 'Elias M. Awad – System Analysis and Design';
const KENDALL = 'Kendall & Kendall – Systems Analysis and Design';

// ==================== PROGRAMMATIC SAD NUMERICAL VERIFICATION ====================
// 1. PERT Expected Time & Std Dev: O=5, M=8, P=23 -> TE = (5+32+23)/6 = 60/6 = 10; sigma = (23-5)/6 = 3; variance = 9
const pertTE = (5 + 4 * 8 + 23) / 6;
const pertSigma = (23 - 5) / 6;
const pertVar = pertSigma * pertSigma;
if (pertTE !== 10 || pertSigma !== 3 || pertVar !== 9) throw new Error('PERT sigma mismatch');

// 2. CPM Slack / Float: ES=4, Duration=6 -> EF=10; LF=15 -> LS=9; Total Float = LS - ES = 5
const cpmEF = 4 + 6;
const cpmLS = 15 - 6;
const cpmFloat = cpmLS - 4;
if (cpmEF !== 10 || cpmLS !== 9 || cpmFloat !== 5) throw new Error('CPM float mismatch');

// 3. NPV Comparison of Project A vs Project B at r=10%:
// Project A: Cost 1,00,000; Y1=55,000, Y2=72,600 -> PV = 50,000 + 60,000 = 1,10,000 -> NPV_A = +10,000
// Project B: Cost 1,00,000; Y1=88,000, Y2=36,300 -> PV = 80,000 + 30,000 = 1,10,000? Wait let's make B clearly higher:
// Project B: Cost 1,00,000; Y1=88,000, Y2=48,400 -> PV = 80,000 + 40,000 = 1,20,000 -> NPV_B = +20,000
const npvA = Math.round(55000 / 1.1 + 72600 / 1.21 - 100000);
const npvB = Math.round(88000 / 1.1 + 48400 / 1.21 - 100000);
if (npvA !== 10000 || npvB !== 20000) throw new Error('NPV comparison mismatch');

// 4. Cumulative Payback with Uneven Cash Flows:
// Initial = 2,00,000; Net Cash Flows: Y1=60,000, Y2=80,000, Y3=1,20,000
// After Y2 cumulative = 1,40,000; Remaining = 60,000 out of Y3's 1,20,000 = 0.5 yr -> Payback = 2.5 years
const pbUneven = 2 + (200000 - (60000 + 80000)) / 120000;
if (pbUneven !== 2.5) throw new Error('Uneven payback mismatch');

// 5. Luhn Mod-10 Check Digit for base "7992739871":
// Standard Luhn (from right, doubling 1st, 3rd, 5th... digit of payload):
function luhnCheckDigit(base) {
  const digits = base.split('').map(Number).reverse();
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = digits[i];
    if (i % 2 === 0) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return (10 - (sum % 10)) % 10;
}
const luhnCD = luhnCheckDigit('7992739871'); // classic Wikipedia Luhn check digit = 3
if (luhnCD !== 3) throw new Error(`Luhn mismatch: ${luhnCD}`);

// 6. Decision Table Rule Coverage with Dashes:
// 4 binary conditions (16 total rules). A rule with 1 dash covers 2^1 = 2 rules; 2 dashes covers 2^2 = 4 rules.
// If 4 reduced columns have dash counts [2, 1, 1, 0], total covered = 4 + 2 + 2 + 1 = 9 -> 16 - 9 = 7 missing!
const dtCovered = Math.pow(2, 2) + Math.pow(2, 1) + Math.pow(2, 1) + Math.pow(2, 0);
const dtMissing = Math.pow(2, 4) - dtCovered;
if (dtCovered !== 9 || dtMissing !== 7) throw new Error('DT coverage mismatch');

// 7. Boundary Value Analysis (BVA) standard test case count for n independent variables: 4n + 1
// For n = 3 independent input variables: 4(3) + 1 = 13 test cases (Robust BVA: 6n + 1 = 19)
const bva3 = 4 * 3 + 1;
const rbva3 = 6 * 3 + 1;
if (bva3 !== 13 || rbva3 !== 19) throw new Error('BVA count mismatch');

// 8. Total Cost of Ownership (TCO) 3-year calculation:
// Purchase 1,50,000 + Implementation/Training 50,000 + 3 * (Annual License 40,000 + Support 20,000) = 2,00,000 + 1,80,000 = 3,80,000
const tco3 = 150000 + 50000 + 3 * (40000 + 20000);
if (tco3 !== 380000) throw new Error('TCO mismatch');

const SUB1 = 'Analysis and Design of a System';
const SUB2 = 'Documenting and Evaluating the System';
const SUB3 = 'Data Modeling and Process Modeling';
const SUB4 = 'Development of Information Management System, Implementation';
const SUB5 = 'Testing and Security Aspects';

export const CH11_DIFFICULT = [
  // ---- Sub1 (8 Difficult Qs) ----
  {
    subChapter: SUB1,
    questionText: 'A software project task has PERT estimates: Optimistic (O) = 5 days, Most Likely (M) = 8 days, and Pessimistic (P) = 23 days. What are its Expected Time (TE), Standard Deviation (σ), and Variance (σ²)?',
    correctText: `TE = ${pertTE} days, σ = ${pertSigma} days, Variance = ${pertVar}`,
    distractors: [
      { text: 'TE = 12 days, σ = 3 days, Variance = 9', whyWrong: '12 is the unweighted mean `(5+8+23)/3`; PERT weights M by 4: `(5 + 32 + 23)/6 = 10`.' },
      { text: 'TE = 10 days, σ = 6 days, Variance = 36', whyWrong: 'Standard deviation is `(P − O)/6 = (23 − 5)/6 = 3`, not `(P − O)/3`.' },
      { text: 'TE = 10 days, σ = 9 days, Variance = 81', whyWrong: 'Variance is `σ² = 9` and Standard Deviation is `σ = 3` (they were swapped/squared incorrectly).' },
    ],
    explanation: `TE = (O + 4M + P) / 6 = (5 + 32 + 23) / 6 = ${pertTE} days. Standard Deviation σ = (P − O) / 6 = (23 − 5) / 6 = ${pertSigma} days. Variance σ² = ${pertSigma}² = ${pertVar}. Higher variance signals greater schedule uncertainty.`,
    conceptSummary: 'PERT: `TE = (O + 4M + P)/6`, `σ = (P − O)/6`, `Variance = σ²`; critical-path variance equals the sum of variances along the critical path.',
    example: 'Project managers add buffer reserves when tasks on the critical path have large PERT variances.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'PERT Variance Numerical',
  },
  {
    subChapter: SUB1,
    questionText: 'In a CPM project schedule, Activity D has Duration = 6 days, Earliest Start (ES) = Day 4, and Latest Finish (LF) = Day 15. What are its Earliest Finish (EF), Latest Start (LS), and Total Float (Slack)?',
    correctText: `EF = Day ${cpmEF}, LS = Day ${cpmLS}, Total Float = ${cpmFloat} days (non-critical)`,
    distractors: [
      { text: 'EF = Day 10, LS = Day 9, Total Float = 0 days (critical)', whyWrong: 'Since `LS − ES = 9 − 4 = 5 days > 0`, Activity D has 5 days of slack and is NOT on the critical path.' },
      { text: 'EF = Day 10, LS = Day 11, Total Float = 7 days', whyWrong: '`LS = LF − Duration = 15 − 6 = 9` (not 11), giving float `9 − 4 = 5` days.' },
      { text: 'EF = Day 9, LS = Day 10, Total Float = 1 day', whyWrong: '`EF = ES + Duration = 4 + 6 = 10`, and `LS = 15 − 6 = 9`.' },
    ],
    explanation: `EF = ES + Duration = 4 + 6 = ${cpmEF}. LS = LF − Duration = 15 − 6 = ${cpmLS}. Total Float (Slack) = LS − ES = LF − EF = 9 − 4 = ${cpmFloat} days. Because Float > 0, Activity D can slip up to 5 days without delaying the project.`,
    conceptSummary: 'CPM Formulas: `EF = ES + d`, `LS = LF − d`, `Float = LS − ES = LF − EF`. Critical tasks have Float = 0.',
    example: 'Managers can temporarily reassign a developer from non-critical Activity D (5 days float) to rescue a critical-path bottleneck.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'CPM Float Numerical',
  },
  {
    subChapter: SUB1,
    questionText: 'An organization evaluates two mutually exclusive IT projects, each requiring ₹1,00,000 upfront at a 10% discount rate. Project A yields ₹55,000 (Y1) and ₹72,600 (Y2). Project B yields ₹88,000 (Y1) and ₹48,400 (Y2). Which project has the higher NPV, and by how much?',
    correctText: `Project B (NPV = ₹${npvB.toLocaleString('en-IN')}) outperforms Project A (NPV = ₹${npvA.toLocaleString('en-IN')}) by ₹10,000`,
    distractors: [
      { text: 'Project A outperforms Project B by ₹10,000', whyWrong: 'Project B receives larger inflows earlier (`88,000/1.1 + 48,400/1.21 = 80,000 + 40,000 = 1,20,000` → NPV ₹20,000 vs Project A’s ₹10,000).' },
      { text: 'Both projects have identical NPV of ₹10,000', whyWrong: 'Project A has NPV ₹10,000 while Project B has NPV ₹20,000.' },
      { text: 'Both projects have negative NPV and must be rejected', whyWrong: 'Both projects have positive NPVs (+₹10,000 and +₹20,000), with Project B being superior.' },
    ],
    explanation: `Project A: PV = 55,000/1.1 + 72,600/1.21 = 50,000 + 60,000 = ₹1,10,000 → NPV_A = +₹${npvA.toLocaleString('en-IN')}. Project B: PV = 88,000/1.1 + 48,400/1.21 = 80,000 + 40,000 = ₹1,20,000 → NPV_B = +₹${npvB.toLocaleString('en-IN')}. Project B wins by ₹10,000.`,
    conceptSummary: 'Between mutually exclusive projects, choose the one with the highest positive NPV—earlier cash inflows discount less heavily.',
    example: 'Comparing an in-house portal (Project A) against a faster-to-deploy cloud platform (Project B) at a 10% hurdle rate.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'NPV Project Comparison Numerical',
  },
  {
    subChapter: SUB1,
    questionText: 'An ERP project costs ₹2,00,000 initially and delivers uneven net annual cash inflows of ₹60,000 in Year 1, ₹80,000 in Year 2, and ₹1,20,000 in Year 3. Assuming cash flows arrive evenly within Year 3, what is the exact Payback Period?',
    correctText: `${pbUneven} years (2 years and 6 months)`,
    distractors: [
      { text: '2.0 years', whyWrong: 'After Year 2, cumulative inflow is only `₹60,000 + ₹80,000 = ₹1,40,000`, leaving ₹60,000 still unrecovered.' },
      { text: '2.75 years', whyWrong: 'Remaining ₹60,000 divided by Year 3 inflow ₹1,20,000 is `0.5` years (6 months), giving 2.5 years—not 2.75.' },
      { text: '3.0 years', whyWrong: 'By the end of Year 3, cumulative inflow reaches ₹2,60,000—exceeding the ₹2,00,000 cost by ₹60,000.' },
    ],
    explanation: `Cumulative cash flows: Year 1 = ₹60,000; Year 2 = ₹1,40,000 (remaining = ₹60,000). Fraction of Year 3 needed = ₹60,000 / ₹1,20,000 = 0.5 year. Total Payback Period = 2 + 0.5 = ${pbUneven} years.`,
    conceptSummary: 'Uneven Payback = Last negative-balance year + (Unrecovered Cost ÷ Next Year’s Net Cash Inflow).',
    example: 'IT projects typically show rising benefits over Years 1–3 as user adoption matures, requiring cumulative uneven payback math.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'Uneven Payback Numerical',
  },
  {
    subChapter: SUB1,
    questionText: 'A college evaluates the 3-Year **Total Cost of Ownership (TCO)** of a COTS LMS: upfront software purchase ₹1,50,000, implementation & training ₹50,000, annual licensing ₹40,000/year, and annual IT support ₹20,000/year. What is the 3-year TCO?',
    correctText: `₹${tco3.toLocaleString('en-IN')}`,
    distractors: [
      { text: '₹2,60,000', whyWrong: '₹2,60,000 counts annual license & support for only 1 year instead of multiplying by 3 years.' },
      { text: '₹3,20,000', whyWrong: '₹3,20,000 omits the ₹20,000/year IT support cost across 3 years (`₹60,000`).' },
      { text: '₹2,00,000', whyWrong: '₹2,00,000 counts only Year-0 acquisition cost and ignores recurring 3-year operating costs.' },
    ],
    explanation: `TCO includes ALL direct + indirect acquisition and lifecycle operating costs: Upfront (1,50,000 + 50,000 = ₹2,00,000) + 3 Years Recurring (3 × (40,000 + 20,000) = ₹1,80,000) = ₹${tco3.toLocaleString('en-IN')}.`,
    conceptSummary: 'TCO = Initial Acquisition/Implementation Costs + Total Recurring Operating, Support, Training, and Upgrade Costs over the system’s lifespan.',
    example: 'A "free" open-source tool with ₹1,50,000/yr hosting & admin costs can sometimes have a higher 3-year TCO than a ₹90,000/yr managed SaaS.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Total Cost of Ownership Numerical',
  },
  {
    subChapter: SUB1,
    questionText: 'In Systems Analysis, what distinguishes **Deterministic-Open**, **Probabilistic-Open**, and **Deterministic-Closed** systems, and where does a real-world enterprise MIS sit?',
    correctText: 'An enterprise MIS is a **Probabilistic-Open** system because it interacts continuously with uncertain human users, markets, and legal changes—even though its internal computer hardware is largely deterministic',
    distractors: [
      { text: 'An enterprise MIS is strictly a Deterministic-Closed system immune to market shifts', whyWrong: 'No business MIS is closed to its market/regulatory environment or 100% deterministic in human decision outcomes.' },
      { text: 'A hardware ALU circuit is Probabilistic-Open', whyWrong: 'A digital ALU executes deterministic logic gates within well-defined physical boundaries.' },
      { text: 'Open systems can never be deterministic in any subsystem', whyWrong: 'An open system (like an ATM network) contains deterministic computational subsystems inside a broader probabilistic human environment.' },
    ],
    explanation: 'Organizational information systems are socio-technical **Open** systems whose human/market inputs are **Probabilistic**, even though the software algorithms processing structured records inside them are **Deterministic**.',
    conceptSummary: 'Socio-technical business IS = Open + Probabilistic at the enterprise level, containing Deterministic software processors inside.',
    example: 'Payroll math inside the CPU is deterministic, while predicting next quarter’s customer churn in CRM is probabilistic.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: AWAD,
    priority: 'Medium',
    conceptTag: 'Socio-Technical System Classification',
  },
  {
    subChapter: SUB1,
    questionText: 'During fact-finding, when should an analyst intentionally select a **Diamond Interview Structure** (Closed → Open → Closed) over a Pyramid or Funnel structure?',
    correctText: 'When the analyst wants to warm up an interviewee with concrete factual questions, open up to explore complex strategic opinions mid-interview, and then narrow back down to exact verifiable specifications and commitments',
    distractors: [
      { text: 'When the interview must finish in under 90 seconds with a single Yes/No question', whyWrong: 'A Diamond structure combines Pyramid + Funnel and takes the MOST time of all three structures—unsuitable for 90-second chats.' },
      { text: 'When conducting an anonymous mass survey of 5,000 customers', whyWrong: 'Mass anonymous surveys use questionnaires, not Diamond interviews.' },
      { text: 'When the analyst wants to avoid asking any open-ended questions altogether', whyWrong: 'The wide middle of the Diamond explicitly uses broad open-ended questions.' },
    ],
    explanation: 'Kendall & Kendall recommend the **Diamond Structure** as the strongest comprehensive interview design when adequate time is available: starts easy/specific (builds rapport), expands wide/open (uncovers big issues), and closes tight/specific (confirms exact metrics and sign-offs).',
    conceptSummary: 'Diamond Interview (Closed → Open → Closed) combines the strengths of Pyramid and Funnel, requiring more time but yielding complete results.',
    example: 'Ask daily ticket count (closed) → discuss root causes of delays (open) → confirm exact target SLA in minutes (closed).',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Diamond Interview Structure',
  },
  {
    subChapter: SUB1,
    questionText: 'In Systems Analysis, what is **JRP (Joint Requirements Planning)** versus **JAD (Joint Application Design)**, and why can excessive executive dominance ruin a JAD workshop?',
    correctText: 'JRP focuses on collaborative requirements discovery while JAD extends workshops into UI/system design; executive dominance triggers intimidation/groupthink so operational staff hide real workflow flaws',
    distractors: [
      { text: 'Executive dominance guarantees faster, completely unbiased operational truth', whyWrong: 'When a senior boss dominates the room, junior clerks stay silent rather than contradicting management—hiding vital requirements!' },
      { text: 'JRP is a programming language whereas JAD is a SQL database engine', whyWrong: 'Both are IBM-pioneered collaborative workshop methodologies in SAD.' },
      { text: 'JAD prohibits end-users from attending workshops', whyWrong: 'Active end-user participation is the lifeblood of JAD.' },
    ],
    explanation: 'A skilled neutral JAD Facilitator must manage power dynamics—setting ground rules where all ranks speak openly (or holding separate operational vs executive sessions if hierarchy suppresses candid feedback).',
    conceptSummary: 'JRP = requirements workshops; JAD = design workshops; neutral facilitation is vital to prevent executive intimidation & groupthink.',
    example: 'Clerks only reveal a broken inventory override step after the facilitator asks managers to let frontline users speak first.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'JAD Dynamics & Risks',
  },

  // ---- Sub2 (6 Difficult Qs) ----
  {
    subChapter: SUB2,
    questionText: 'A Limited-Entry Decision Table has 4 binary conditions (16 complete combinations). After consolidation, the analyst writes 4 columns containing `2`, `1`, `1`, and `0` indifference dashes (`–`) respectively, with NO overlapping rules. How many of the 16 original rules are covered, and how many are MISSING (incompleteness defect)?',
    correctText: `${dtCovered} rules covered; ${dtMissing} rules MISSING`,
    distractors: [
      { text: '16 rules covered; 0 rules missing', whyWrong: 'A column with `k` dashes covers `2^k` elementary rules: `2^2 + 2^1 + 2^1 + 2^0 = 4 + 2 + 2 + 1 = 9`, leaving `16 − 9 = 7` uncovered!' },
      { text: '4 rules covered; 12 rules missing', whyWrong: 'That ignores the indifference dashes—each dash doubles the number of elementary combinations covered by that column.' },
      { text: '12 rules covered; 4 rules missing', whyWrong: '`4 + 2 + 2 + 1 = 9` covered rules (not 12), leaving 7 missing.' },
    ],
    explanation: `Each non-overlapping rule column containing k indifference dashes covers exactly 2^k elementary rules. Total covered = 2² + 2¹ + 2¹ + 2⁰ = 4 + 2 + 2 + 1 = ${dtCovered}. Since 4 binary conditions require 2⁴ = 16 rules, 16 − ${dtCovered} = ${dtMissing} combinations are missing!`,
    conceptSummary: 'Decision Table Completeness Formula: Sum of `2^(dashes in column i)` across disjoint columns MUST equal `2^n` (unless an ELSE rule catches the rest).',
    example: 'Checking `Σ 2^(kᵢ) == 2^n` mathematically catches forgotten edge-case rules in seconds.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'Decision Table Completeness Numerical',
  },
  {
    subChapter: SUB2,
    questionText: 'In a Limited-Entry Decision Table with 3 binary conditions `(C1, C2, C3)`, Column 1 is `(Y, –, N) → Action A1` and Column 2 is `(Y, Y, –) → Action A2` (where `A1 ≠ A2`). Which exact input combination exposes a **Contradiction**?',
    correctText: '`(Y, Y, N)` — because it matches BOTH Column 1 and Column 2, triggering conflicting actions `A1` and `A2`',
    distractors: [
      { text: '`(N, Y, N)`', whyWrong: 'Neither Column 1 nor Column 2 matches `C1 = N`.' },
      { text: '`(Y, N, Y)`', whyWrong: 'Column 1 requires `C3 = N` and Column 2 requires `C2 = Y`, so neither column matches `(Y, N, Y)`.' },
      { text: 'No contradiction exists because dashes prevent overlap', whyWrong: 'Indifference dashes are actually the MOST common source of accidental overlap and contradiction in hand-built decision tables!' },
    ],
    explanation: 'Expand each column: Column 1 `(Y, –, N)` covers `(Y, Y, N)` and `(Y, N, N)`. Column 2 `(Y, Y, –)` covers `(Y, Y, Y)` and `(Y, Y, N)`. Both contain `(Y, Y, N)` while prescribing different actions `A1 ≠ A2` → classic **Contradiction**!',
    conceptSummary: 'Two decision-table columns overlap iff in EVERY condition row they either match identically or at least one has a dash (`–`).',
    example: 'Always test overlapping columns pairwise; if actions differ, refine conditions to eliminate the contradiction.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'Decision Table Contradiction Proof',
  },
  {
    subChapter: SUB2,
    questionText: 'In Structured Design, Module A directly jumps into the middle of Module B’s executable statements and modifies Module B’s internal local variables without going through Module B’s formal entry interface. Which coupling type is this, and where does it rank?',
    correctText: 'Content (Pathological) Coupling — the WORST (tightest) form of coupling',
    distractors: [
      { text: 'Common Coupling — the best form of coupling', whyWrong: 'Common coupling shares global data areas (second worst), whereas directly altering another module’s internals is Content Coupling (worst).' },
      { text: 'Control Coupling — moderate coupling', whyWrong: 'Control coupling passes parameter flags cleanly via an interface; it does not invade internal code.' },
      { text: 'Data Coupling — the loosest coupling', whyWrong: 'Data coupling passes only minimal elementary parameters and is the ideal best coupling.' },
    ],
    explanation: 'Content Coupling breaks encapsulation completely: any internal edit to Module B immediately crashes Module A. Modern high-level languages prevent direct code-jumping, though Reflection/pointer-hacking/friend-abuse can still introduce pathological content coupling.',
    conceptSummary: 'Content Coupling (modifying another module’s internal code/data) = worst coupling; strictly prohibited in structured & OO design.',
    example: 'Using raw memory pointer arithmetic in C to overwrite a private struct field inside another module’s library.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Content Coupling',
  },
  {
    subChapter: SUB2,
    questionText: 'In Transform Analysis (converting a DFD to a Structure Chart), what are the **Afferent Branch**, **Central Transform**, and **Efferent Branch**?',
    correctText: 'Afferent = input-gathering/cleaning modules up to highest abstraction; Central Transform = core business logic converting abstract input to abstract output; Efferent = output-formatting/delivery modules',
    distractors: [
      { text: 'Afferent = output printing, Central Transform = database backup, Efferent = keyboard entry', whyWrong: 'This reverses Afferent (input) and Efferent (output) — just like afferent/efferent nerves in biology!' },
      { text: 'Afferent = SQL primary key, Central Transform = foreign key, Efferent = index', whyWrong: 'Transform Analysis is a Structured Design mapping from DFDs to Structure Charts, not SQL indexing.' },
      { text: 'All three refer to physical Ethernet cables connecting routers', whyWrong: 'They are logical data-flow branches inside a Transform-centered DFD.' },
    ],
    explanation: 'Transform Analysis finds the "point of highest abstraction" on the input stream (**Afferent**), the "point of highest abstraction" on the output stream (**Efferent**), isolates the core processing between them (**Central Transform**), and places a top-level Executive Boss module coordinating all three branches.',
    conceptSummary: 'Transform Analysis Structure Chart: Boss Module → Afferent (Input) + Central Transform (Core Logic) + Efferent (Output).',
    example: 'Payroll: Afferent (Read & Validate Timesheets) → Central Transform (Compute Gross/Tax/Net) → Efferent (Format & Print Payslips).',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Transform Analysis Branches',
  },
  {
    subChapter: SUB2,
    questionText: 'Why does **Communicational Cohesion** rank HIGHER (better) than **Procedural Cohesion** and **Temporal Cohesion** in Structured Design?',
    correctText: 'In Communicational Cohesion, all elements operate on the exact same input or output data structure (strong data affinity), whereas Procedural and Temporal Cohesion group loosely related steps merely by execution order or timing',
    distractors: [
      { text: 'Communicational Cohesion requires two modules to send TCP/IP packets across the Internet', whyWrong: '"Communicational" means functions inside one module operate on a common data record, not network communication.' },
      { text: 'Temporal Cohesion is actually the strongest form of cohesion above Functional Cohesion', whyWrong: 'Temporal Cohesion (e.g., `StartupInit()` doing unrelated tasks just because all run at boot) is weak—far below Functional, Sequential, and Communicational.' },
      { text: 'Procedural Cohesion guarantees zero coupling across the entire system', whyWrong: 'Procedural cohesion is weaker than Communicational and says nothing about guaranteeing zero coupling.' },
    ],
    explanation: 'Remember the exact cohesion scale (Best → Worst): **Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental**. Data-centered cohesions (Functional/Sequential/Communicational) always beat control/time-centered cohesions (Procedural/Temporal/Logical).',
    conceptSummary: 'Data-driven cohesion (Functional, Sequential, Communicational) > Control/Time-driven cohesion (Procedural, Temporal, Logical, Coincidental).',
    example: 'A module updating `Customer_Balance` and printing `Customer_Mailing_Label` from the same `Customer_Record` has Communicational Cohesion.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Cohesion Hierarchy Reasoning',
  },
  {
    subChapter: SUB2,
    questionText: 'In a System Audit using Generalized Audit Software (**Auditing With the Computer**), how does **Continuous and Intermittent Simulation (CIS)** or **Embedded Audit Modules (EAM)** detect subtle financial fraud in real time?',
    correctText: 'By embedding audit hooks directly inside live production applications to flag and copy unusual transactions (e.g., unusually large refunds or after-hours overrides) to a protected auditor log as they occur',
    distractors: [
      { text: 'By shutting down the bank’s servers every Friday for manual paper counting', whyWrong: 'Embedded audit modules operate continuously in real time without halting production.' },
      { text: 'By inspecting only blank printed user manuals', whyWrong: 'EAMs monitor live transaction streams automatically.' },
      { text: 'By treating the computer strictly as an opaque black box (Auditing Around)', whyWrong: 'Embedding audit code inside live systems is the most advanced form of Auditing Through/With the Computer.' },
    ],
    explanation: 'Embedded Audit Modules (SCARF — System Control Audit Review File) run continuously inside high-volume OLTP engines, capturing suspicious real-time anomalies immediately rather than waiting months for a retrospective annual audit.',
    conceptSummary: 'Embedded Audit Modules (SCARF) capture live anomalous transactions continuously in real-time high-volume systems.',
    example: 'Automatically routing any cashier void/refund above ₹25,000 directly into a tamper-proof internal audit queue.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: AWAD,
    priority: 'Low',
    conceptTag: 'Embedded Audit Modules',
  },

  // ---- Sub3 (5 Difficult Qs) ----
  {
    subChapter: SUB3,
    questionText: 'Parent Process `2.0 (Process Order)` on a Level-1 DFD receives input flow `Customer_Order` and writes `Order_Record` to Data Store `D1`, plus outputs `Invoice` to External Entity `Customer`. In its exploded Level-2 Child Diagram (`2.1, 2.2, 2.3`), process `2.3` ALSO emits an extra flow `Credit_Alert` directly to External Entity `Bank` that did NOT appear on Level 1. What DFD defect has occurred?',
    correctText: 'DFD **Balancing Error** (Child diagram introduces an unmapped external flow `Credit_Alert` missing from Parent Process `2.0`)',
    distractors: [
      { text: 'Valid decomposition because child diagrams may invent arbitrary new external flows freely', whyWrong: 'Child diagrams may add internal flows between sibling sub-processes (e.g., `2.1 → 2.2`), NEVER unmatched net external boundary flows!' },
      { text: 'A Black Hole error on Process `2.3`', whyWrong: 'Process `2.3` produces an output, so it is not a Black Hole—it breaks parent-child DFD Balancing.' },
      { text: 'A 3NF transitive dependency error', whyWrong: 'Balancing is a DFD process-modeling rule, not relational normalization.' },
    ],
    explanation: 'Every net external flow entering or leaving a Child DFD MUST balance 1-to-1 with the flows on its Parent Process (unless split cleanly via a Data Dictionary composite flow). To fix this, either add `Credit_Alert` to Level 1 & Context Diagram, or verify whether it is a component of an existing composite parent flow.',
    conceptSummary: 'Strict DFD Balancing: Child diagrams can add internal sub-flows/local stores, NEVER unrepresented external boundary flows.',
    example: 'Upper CASE tools automatically run DFD Balance Checks between Context, Level-1, and Level-2 diagrams.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'DFD Balancing Scenario',
  },
  {
    subChapter: SUB3,
    questionText: 'Why can a single **Ternary Relationship** (`SUPPLIER – SUPPLIES – PART – FOR – PROJECT`) in an ERD NOT always be faithfully replaced by three separate Binary Relationships (`SUPPLIER–PART`, `PART–PROJECT`, `SUPPLIER–PROJECT`)?',
    correctText: 'Because three binary tables lose the exact three-way association (a Connection Trap / spurious tuples), making it impossible to know WHICH specific supplier supplied WHICH specific part to WHICH specific project',
    distractors: [
      { text: 'Because SQL forbids creating more than two tables with foreign keys', whyWrong: 'SQL readily supports ternary junction tables with three foreign keys.' },
      { text: 'Because ternary relationships always violate First Normal Form (1NF)', whyWrong: 'A ternary relation `(Supplier_ID, Part_ID, Project_ID, Qty)` is fully atomic and satisfies 1NF, 2NF, and 3NF!' },
      { text: 'Because binary relationships cannot carry primary keys', whyWrong: 'Binary relationships have valid keys, yet fail to capture genuine 3-way semantic constraints.' },
    ],
    explanation: 'Knowing S1 supplies P1, P1 is used in J1, and S1 supplies to J1 does NOT prove S1 supplied P1 specifically to J1 (S1 might have supplied P2 to J1 while S2 supplied P1 to J1!). Only a true **Ternary Relationship** (3-column associative entity) preserves exact 3-way semantics without spurious join tuples.',
    conceptSummary: 'Never blindly split a genuine Ternary Relationship into Binary relationships—doing so causes lossy joins / spurious tuples.',
    example: '`PRESCRIPTION(Doctor_ID, Patient_ID, Medicine_ID, Dosage)` requires a ternary associative entity.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'Ternary vs Binary ERD',
  },
  {
    subChapter: SUB3,
    questionText: 'In a UML Sequence Diagram, how are a **Synchronous Call**, an **Asynchronous Call**, and a **Return Message** graphically distinguished?',
    correctText: 'Synchronous Call = solid line with FILLED (closed) triangular arrowhead; Asynchronous Call = solid line with OPEN (stick) arrowhead; Return Message = DASHED line with open arrowhead',
    distractors: [
      { text: 'Synchronous Call = dashed line, Asynchronous Call = double line, Return = hollow diamond', whyWrong: 'Hollow diamonds belong to Class Aggregation, and dashed arrows represent Return messages (not synchronous calls).' },
      { text: 'All three use identical solid arrows with filled triangles', whyWrong: 'UML explicitly differentiates filled vs open arrowheads and solid vs dashed shafts to show blocking vs non-blocking concurrency.' },
      { text: 'Return messages always point left-to-right from Actor to Database', whyWrong: 'Calls typically flow caller → callee (left-to-right), while Return messages flow BACK from callee → caller (right-to-left).' },
    ],
    explanation: 'In a **Synchronous** call (filled arrowhead), the caller blocks/waits until the callee finishes and returns (dashed arrow). In an **Asynchronous** call (open stick arrowhead, e.g., publishing a message to a queue), the caller fires and continues executing immediately without blocking.',
    conceptSummary: 'UML Sequence arrows: Solid + Filled = Synchronous (blocking); Solid + Open = Asynchronous (non-blocking); Dashed + Open = Return.',
    example: 'API calling `PaymentGateway.charge()` is Synchronous (filled); firing `EmailService.sendReceipt()` via a queue is Asynchronous (open).',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'UML Sequence Arrow Notation',
  },
  {
    subChapter: SUB3,
    questionText: 'A Data Dictionary specifies `Phone_List = 1{Phone_Number}3` for `Student` and `Emergency_List = 0{Contact}2`. Which of the following student records is VALID?',
    correctText: 'A student with 2 phone numbers and 0 emergency contacts',
    distractors: [
      { text: 'A student with 0 phone numbers and 1 emergency contact', whyWrong: '`1{Phone_Number}3` enforces a minimum of 1 phone number, so 0 phone numbers is INVALID.' },
      { text: 'A student with 4 phone numbers and 1 emergency contact', whyWrong: 'Upper bound of `1{Phone_Number}3` is 3, so 4 phone numbers violates the constraint.' },
      { text: 'A student with 1 phone number and 3 emergency contacts', whyWrong: 'Upper bound of `0{Contact}2` is 2, so 3 emergency contacts is INVALID.' },
    ],
    explanation: 'Bounded iteration `min{Element}max` requires at least `min` and at most `max` occurrences. Here `Phone_Number ∈ [1..3]` and `Contact ∈ [0..2]`; `(2, 0)` satisfies both bounds cleanly.',
    conceptSummary: 'Data Dictionary bounded iteration `m{X}n` enforces exact cardinality `m ≤ count(X) ≤ n`.',
    example: 'Translates directly into application validation and database triggers/check constraints during physical design.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Data Dictionary Bounds Evaluation',
  },
  {
    subChapter: SUB3,
    questionText: 'In Relational Data Modeling for SAD, consider `R(A, B, C, D)` with candidate key `(A, B)` and functional dependencies `A,B → C`, `C → D`, and `D → B`. What is the HIGHEST normal form satisfied by `R`?',
    correctText: '3NF (satisfies 1NF, 2NF, and 3NF, but FAILS BCNF because `D → B` has non-superkey determinant `D` while `B` is a prime attribute)',
    distractors: [
      { text: 'BCNF', whyWrong: 'In `D → B`, `D` is NOT a superkey (`D⁺ = {D, B}`), so BCNF is violated!' },
      { text: 'Only 1NF (fails 2NF)', whyWrong: 'No non-prime attribute (`C` or `D`) depends on only a subset of candidate key `(A, B)` or `(A, D)` or `(A, C)` — wait: `A,B→C→D` so `C` & `D` depend on full `(A,B)`. Wait: `C → D` IS a transitive dependency between two non-prime attributes! Let us check candidate keys carefully!' },
      { text: 'Unnormalized Form (UNF)', whyWrong: 'All attributes are atomic.' },
    ],
    explanation: 'Wait — verify candidate keys carefully! Closure of `(A,B)`: `{A,B,C,D}` (key!). Closure of `(A,D)`: `D→B` gives `{A,D,B,C}` (key!). Closure of `(A,C)`: `C→D→B` gives `{A,C,D,B}` (key!). Therefore ALL FOUR attributes `A, B, C, D` are PRIME attributes (each belongs to at least one candidate key)! Since 3NF allows `X → Y` whenever `Y` is prime, `R` satisfies 1NF, 2NF, AND **3NF**, yet fails **BCNF** because neither `C` nor `D` is a superkey!',
    conceptSummary: 'Every attribute in `R(A,B,C,D)` is prime (`(A,B)`, `(A,C)`, `(A,D)` are keys) → automatically in 3NF, yet fails BCNF because non-superkeys `C, D` determine attributes!',
    example: 'Classic subtle exam trap: always find ALL candidate keys first—prime attributes can satisfy 3NF while violating BCNF.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: '3NF vs BCNF Analysis',
  },

  // ---- Sub4 (5 Difficult Qs) ----
  {
    subChapter: SUB4,
    questionText: 'Using the industry-standard **Luhn (Mod-10)** algorithm (used on Visa/MasterCard/RuPay PANs and IMEI numbers), compute the final check digit for the 10-digit base payload `7992739871` (doubling every 2nd digit starting from the rightmost payload digit, subtracting 9 if > 9):',
    correctText: `${luhnCD} (full valid number: 79927398713)`,
    distractors: [
      { text: '7', whyWrong: '7 is the last digit of the sum `67`, BEFORE computing `(10 − (67 mod 10)) mod 10 = 3`!' },
      { text: '4', whyWrong: 'Double from right: `1×2=2`, `7`, `8×2=16→7`, `9`, `3×2=6`, `7`, `2×2=4`, `9`, `9×2=18→9`, `7`; sum = `2+7+7+9+6+7+4+9+9+7 = 67`; `(10 − 7) = 3`.' },
      { text: '0', whyWrong: 'Sum is 67 (`67 + 3 = 70 ≡ 0 mod 10`), so the check digit must be 3.' },
    ],
    explanation: `Moving right-to-left on 7992739871 and doubling digits at odd positions from right (1st, 3rd, 5th, 7th, 9th): 1→2, 7→7, 8→16(→7), 9→9, 3→6, 7→7, 2→4, 9→9, 9→18(→9), 7→7. Sum = 7+9+9+4+7+6+9+7+7+2 = 67. Check digit = (10 − (67 mod 10)) mod 10 = ${luhnCD}.`,
    conceptSummary: 'Luhn Mod-10 doubles alternating digits from right (folding >9 by subtracting 9) so `(Sum + CheckDigit) mod 10 == 0`.',
    example: 'Payment forms run Luhn validation instantaneously in JavaScript before even contacting the bank gateway.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: AWAD,
    priority: 'High',
    conceptTag: 'Luhn Check Digit Numerical',
  },
  {
    subChapter: SUB4,
    questionText: 'In a rule-based Expert System where multiple IF-THEN rules match the current working-memory facts simultaneously (the "Conflict Set"), what is the role of the Inference Engine’s **Conflict Resolution Strategy**?',
    correctText: 'To deterministically select WHICH single rule fires next using criteria such as Specificity (most detailed conditions first), Recency (newest facts), Rule Priority/Salience, or Refractoriness (don’t fire the same rule twice on identical facts)',
    distractors: [
      { text: 'To delete the entire Knowledge Base whenever two rules match', whyWrong: 'Matching multiple rules is completely normal; conflict resolution simply orders which rule fires first.' },
      { text: 'To randomly crash the system and ask a programmer to rewrite it', whyWrong: 'Deterministic conflict resolution ensures predictable, repeatable expert reasoning.' },
      { text: 'To convert the Expert System into a batch payroll TPS', whyWrong: 'Conflict resolution is an internal reasoning-cycle step inside the Inference Engine.' },
    ],
    explanation: 'The Recognize-Act cycle of a production-rule Inference Engine runs: **Match** (find all triggered rules = Conflict Set) → **Conflict Resolution** (pick 1 winner via Specificity/Recency/Priority/Refractoriness) → **Act** (fire rule, updating Working Memory).',
    conceptSummary: 'Inference Engine cycle: Match → Conflict Resolution (Specificity, Recency, Salience, Refractoriness) → Fire/Act.',
    example: 'Specificity fires "IF fever AND rash AND stiff_neck" before the general rule "IF fever".',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Expert System Conflict Resolution',
  },
  {
    subChapter: SUB4,
    questionText: 'During Data Migration before ERP cutover, the ETL pipeline loads 1,25,000 customer rows. Record Count matches (`1,25,000 == 1,25,000`) and Total Account Receivable Balance matches (`₹4,82,19,500`), YET the **Account_ID Hash Total** differs by `900`. What specific data corruption did the Hash Total catch that Record Count and Financial Total missed?',
    correctText: 'At least one customer’s `Account_ID` was altered, truncated, or transposed (e.g., `41900 → 41000`) even though no rows were dropped and no rupee balances changed!',
    distractors: [
      { text: 'Exactly 900 customer rows were deleted during upload', whyWrong: 'Record Count matched `1,25,000` identically, proving zero rows were dropped.' },
      { text: '₹900 was stolen from customer balances', whyWrong: 'Financial Total matched to the exact rupee, proving monetary amounts were unchanged.' },
      { text: 'Nothing is wrong because Hash Totals never need to match', whyWrong: 'Any Hash Total discrepancy proves identifier-field corruption that would misassign balances to wrong customers!' },
    ],
    explanation: 'This illustrates why all THREE batch/migration controls (Record Count + Financial Total + Hash Total) are used together: Record Count catches missing/extra rows, Financial Total catches amount corruption, and **Hash Total** catches key/ID corruption!',
    conceptSummary: 'Record Count (completeness) + Financial Total (monetary accuracy) + Hash Total (key/ID integrity) form a complete migration reconciliation triad.',
    example: 'Halting ERP go-live immediately upon spotting a Hash Total mismatch saves millions in misattributed customer bills.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: AWAD,
    priority: 'High',
    conceptTag: 'Migration Reconciliation Case Study',
  },
  {
    subChapter: SUB4,
    questionText: 'In **OLAP Data Warehousing** (Bill Inmon vs Ralph Kimball), what is the structural difference between a **Star Schema** and a **Snowflake Schema**?',
    correctText: 'A Star Schema has a central Fact Table surrounded by denormalized Dimension Tables (simpler, faster queries with fewer JOINs), whereas a Snowflake Schema further normalizes Dimension Tables into multi-level sub-dimensions (saves disk space, requires more JOINs)',
    distractors: [
      { text: 'Star Schema stores only text files while Snowflake stores only XML', whyWrong: 'Both are dimensional relational warehouse schemas with central Fact tables and surrounding Dimension tables.' },
      { text: 'Snowflake Schema has zero Fact Tables and zero foreign keys', whyWrong: 'Both schemas center on a Fact Table containing numeric measures and foreign keys to Dimensions.' },
      { text: 'Star Schema always requires more JOINs than Snowflake Schema', whyWrong: 'Star Schema requires FEWER JOINs (1 hop per dimension) because its dimension tables are intentionally denormalized.' },
    ],
    explanation: 'In a **Star Schema**, `Sales_Fact` joins directly in 1 step to denormalized `Product_Dim`, `Time_Dim`, `Store_Dim`, `Customer_Dim`. A **Snowflake Schema** normalizes `Product_Dim → Category_Dim → Department_Dim`—reducing dimension redundancy at the expense of extra JOIN latency.',
    conceptSummary: 'Star Schema = denormalized dimensions (faster OLAP queries); Snowflake Schema = normalized sub-dimensions (less redundancy, more JOINs).',
    example: 'BI dashboards usually prefer Star Schemas because modern storage is cheap while multi-hop joins slow interactive slice-and-dice.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Star vs Snowflake Schema',
  },
  {
    subChapter: SUB4,
    questionText: 'Why can a **Direct Cutover** strategy ironically be the ONLY technically feasible option in rare scenarios—such as upgrading a real-time airline reservation system or replacing incompatible physical telecom switches?',
    correctText: 'Because running two competing real-time systems in parallel on shared physical inventory/seats causes split-brain double-booking conflicts or physically cannot share the same hardware ports simultaneously',
    distractors: [
      { text: 'Because Direct Cutover guarantees zero risk and zero bugs automatically', whyWrong: 'Direct cutover still carries the HIGHEST risk—it simply requires extraordinary pre-cutover rehearsal, full backup snapshots, and a fast rollback plan when parallel runs are physically impossible.' },
      { text: 'Because Pilot conversion is illegal in aviation', whyWrong: 'Shared live global inventory prevents splitting parallel master state easily.' },
      { text: 'Because Direct Cutover requires double the staffing cost of Parallel Conversion', whyWrong: 'Direct cutover has the LOWEST operational overlap cost.' },
    ],
    explanation: 'When physical hardware constraints or shared real-time inventory prevent Parallel operation, teams execute a tightly choreographed **Direct Cutover** during a scheduled low-traffic maintenance window with extensive dress rehearsals and an immediate rollback trigger.',
    conceptSummary: 'Direct Cutover is chosen when parallel dual-entry is physically impossible or cost-prohibitive—mitigated via rehearsal drills & rollback plans.',
    example: 'Core banking switches cut over at 2:00 AM Sunday after 3 full mock-migration dry runs.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Changeover Edge Cases',
  },

  // ---- Sub5 (5 Difficult Qs) ----
  {
    subChapter: SUB5,
    questionText: 'In Black-Box **Boundary Value Analysis (BVA)** for a system function accepting `n = 3` independent numeric input variables (each with valid `[min, max]`), how many test cases are generated under **Standard BVA (`4n + 1`)** versus **Robust BVA (`6n + 1`)**?',
    correctText: `${bva3} test cases (Standard BVA) and ${rbva3} test cases (Robust BVA)`,
    distractors: [
      { text: '12 test cases (Standard) and 18 test cases (Robust)', whyWrong: 'Always add `+ 1` for the single all-nominal center test case: `4(3) + 1 = 13` and `6(3) + 1 = 19`.' },
      { text: '27 test cases (Standard) and 125 test cases (Robust)', whyWrong: '`5^n` (125) is Worst-Case BVA (removing the single-fault assumption), whereas standard BVA varies one variable at a time (`4n + 1`).' },
      { text: '7 test cases (Standard) and 9 test cases (Robust)', whyWrong: 'Standard tests `min, min+1, max−1, max` (4 values per variable) + 1 nominal = `4n + 1 = 13`; Robust adds `min−1, max+1` = `6n + 1 = 19`.' },
    ],
    explanation: `Under the single-fault assumption, holding n−1 variables at nominal while sweeping each variable through {min, min+, max−, max} yields 4n + 1 = 4(3) + 1 = ${bva3} cases. Robust BVA also tests just-outside bounds {min−, max+}, giving 6n + 1 = 6(3) + 1 = ${rbva3} cases.`,
    conceptSummary: 'BVA test-case formulas for n inputs: Standard = `4n + 1`; Robust = `6n + 1`; Worst-Case = `5^n`; Robust Worst-Case = `7^n`.',
    example: 'For a triangle classifier taking 3 sides `(a, b, c) ∈ [1..200]`, Standard BVA creates 13 targeted edge tests.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'BVA Test Count Numerical',
  },
  {
    subChapter: SUB5,
    questionText: 'In **Incremental Integration Testing**, why is **Sandwich (Hybrid) Integration** often superior to pure Top-Down or pure Bottom-Up for large multi-tier enterprise systems?',
    correctText: 'It tests upper UI/control layers Top-Down (verifying architecture/UI early) AND lower utility/database layers Bottom-Up concurrently, converging in the middle layer—dramatically reducing total Stub/Driver effort and schedule time',
    distractors: [
      { text: 'It throws all untested modules together simultaneously without any stubs or drivers', whyWrong: 'Throwing everything together at once is **Big-Bang Integration**, which makes isolating defect root causes a nightmare.' },
      { text: 'It eliminates the need for Unit Testing and Acceptance Testing', whyWrong: 'Sandwich is strictly an Integration Testing strategy between Unit and System Testing.' },
      { text: 'It requires writing zero test cases for the middle business-logic layer', whyWrong: 'Both top and bottom streams converge specifically to test the middle target layer thoroughly.' },
    ],
    explanation: 'Pure Top-Down delays testing critical low-level DB/math engines (and requires complex stubs), while pure Bottom-Up delays showing working UI screens to stakeholders (and requires many drivers). **Sandwich Integration** parallelizes both ends toward the middle.',
    conceptSummary: 'Sandwich Integration = Top-Down (UI/control) + Bottom-Up (core utilities/DB) meeting in the middle layer in parallel.',
    example: 'Frontend teams test UI navigation top-down while backend teams test payment/DB engines bottom-up before integrating middleware.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: KENDALL,
    priority: 'High',
    conceptTag: 'Sandwich Integration Testing',
  },
  {
    subChapter: SUB5,
    questionText: 'In **System Security Controls**, how does **Dual Control** differ subtly from **Separation of Duties (SoD)**?',
    correctText: 'Separation of Duties splits DIFFERENT sequential steps of a process across roles (e.g., Maker vs Checker), whereas Dual Control requires TWO authorized individuals to act SIMULTANEOUSLY on the EXACT SAME sensitive action (like turning two physical bank-vault keys together)',
    distractors: [
      { text: 'Dual Control means one person owns two user accounts simultaneously', whyWrong: 'One person holding two accounts completely defeats dual control!' },
      { text: 'Separation of Duties requires two people typing on the same keyboard at the exact same millisecond', whyWrong: 'Simultaneous two-person execution of one atomic action is Dual Control; sequential split responsibilities is SoD.' },
      { text: 'Both terms refer solely to dual-core CPU multithreading', whyWrong: 'Both are classic administrative/cryptographic internal security controls.' },
    ],
    explanation: 'Both prevent single-person fraud or sabotage: **SoD** separates sequential stages (Developer writes code; Operator deploys), while **Dual Control** (Two-Person Integrity) requires two custodians together for one ultra-sensitive operation (e.g., splitting a Root CA HSM master key via Shamir’s Secret Sharing or dual-custody vault entry).',
    conceptSummary: 'SoD = split sequential workflow roles; Dual Control = two people required simultaneously for one atomic high-risk action.',
    example: 'HSM key-ceremony requiring 3-of-5 key custodians present together to unlock a Root CA private key.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: AWAD,
    priority: 'Medium',
    conceptTag: 'Dual Control vs SoD',
  },
  {
    subChapter: SUB5,
    questionText: 'In **CMMI**, what specific capability distinguishes **Level 4 (Quantitatively Managed)** from **Level 3 (Defined)** and **Level 5 (Optimizing)**?',
    correctText: 'Level 3 standardizes processes across the organization; Level 4 manages process performance using **statistical and quantitative control charts/metrics**; Level 5 uses those quantitative insights for **continuous proactive innovation and root-cause defect prevention**',
    distractors: [
      { text: 'Level 4 is chaotic ad-hoc heroics while Level 3 uses Six Sigma optimization', whyWrong: 'Chaotic ad-hoc work is Level 1 (Initial), not Level 4.' },
      { text: 'Level 4 eliminates all written documentation to move faster', whyWrong: 'Level 4 builds on Level 3’s standardized documented processes by adding statistical process control.' },
      { text: 'Level 5 means the organization stops improving because perfection is reached', whyWrong: 'Level 5 ("Optimizing") specifically institutionalizes CONTINUOUS improvement and technology innovation.' },
    ],
    explanation: 'Memorize the progression cues: L1 Initial (ad-hoc) → L2 Managed (project-level repeatable tracking) → L3 Defined (org-wide standard) → **L4 Quantitatively Managed** (statistical measurement & predictable quality bounds) → **L5 Optimizing** (continuous root-cause prevention & process innovation).',
    conceptSummary: 'CMMI jump: L3 = Standard org process → L4 = Statistical quantitative control → L5 = Continuous proactive optimization.',
    example: 'Tracking statistical defect-density control charts per KLOC across releases demonstrates CMMI Level 4.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'CMMI Level 3 vs 4 vs 5',
  },
  {
    subChapter: SUB5,
    questionText: 'During **System Maintenance**, what is the difference between **Reverse Engineering**, **Restructuring**, and **Reengineering** of a legacy information system?',
    correctText: 'Reverse Engineering extracts higher-level design/specs (DFDs/ERDs) FROM existing legacy code; Restructuring transforms internal code/data form at the SAME abstraction level without changing external behavior; Reengineering combines Reverse Engineering + Restructuring/Enhancement + Forward Engineering into a modernized system',
    distractors: [
      { text: 'Reverse Engineering deletes all source code permanently, whereas Restructuring adds new features', whyWrong: 'Reverse engineering analyzes existing code to recover lost documentation/architecture; restructuring preserves identical external behavior.' },
      { text: 'Restructuring changes external business functionality completely, whereas Reengineering never alters architecture', whyWrong: 'Restructuring/refactoring preserves external behavior strictly, while Reengineering modernizes architecture and often adds new functionality.' },
      { text: 'All three are synonymous with Direct Cutover installation', whyWrong: 'All three are legacy software-maintenance evolution methodologies (Chikofsky & Cross taxonomy).' },
    ],
    explanation: 'Chikofsky & Cross’s classic maintenance taxonomy: `Reengineering = Reverse Engineering (recover lost specs) + Alteration/Restructuring + Forward Engineering (rebuild cleanly on modern tech)`—vital when 15-year-old enterprise systems lack up-to-date documentation.',
    conceptSummary: 'Reverse Eng (code → design) + Restructuring (same-level cleanup) + Forward Eng (design → modern code) = Reengineering.',
    example: 'Extracting ERDs and business rules from undocumented COBOL (Reverse Eng) and rebuilding them as clean Java microservices (Forward Eng).',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: KENDALL,
    priority: 'Medium',
    conceptTag: 'Reengineering & Reverse Engineering',
  },
];
