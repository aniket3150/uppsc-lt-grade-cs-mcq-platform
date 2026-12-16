// Builder for Chapter 11: System Analysis and Design
// Strictly grounded in all 59 original PDF MCQs (public/data/chapters/ch-11.json)
// and standard CS textbooks (Elias M. Awad, Kendall & Kendall, Roger S. Pressman, Ian Sommerville).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH11_REFERENCES = [
  'Elias M. Awad, Systems Analysis and Design, 2nd Ed., Galgotia Publications.',
  'Kenneth E. Kendall & Julie E. Kendall, Systems Analysis and Design, 9th/10th Ed., Pearson.',
  'Roger S. Pressman & Bruce R. Maxim, Software Engineering: A Practitioner’s Approach, 8th/9th Ed., McGraw-Hill.',
  'Ian Sommerville, Software Engineering, 10th Ed., Pearson.',
  'Jeffrey L. Whitten & Lonnie D. Bentley, Systems Analysis and Design Methods, 7th Ed., McGraw-Hill.',
  'Rajib Mall, Fundamentals of Software Engineering, 5th Ed., PHI Learning.',
];

const topics = [
  // =========================================================================
  // SUBCHAPTER 11-01: ANALYSIS AND DESIGN OF A SYSTEM (8 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '11-01',
    title: 'System Concepts, Characteristics, SDLC Phases & Role of the Systems Analyst',
    summaryIntro:
      'System Analysis and Design (SAD) provides the disciplined engineering methodology for studying organizational problems and architecting reliable computer-based information systems. This topic covers core system characteristics, Open vs Closed systems, the distinction between System Analysis and System Design, Stepwise Refinement, System Proposals, Fact-Finding techniques, and the end-to-end SDLC.',
    definitions: [
      {
        term: 'System',
        englishDefinition:
          'An orderly grouping of interdependent components linked together according to a plan to achieve a specific central objective by transforming inputs into desired outputs.',
        hinglishExplanation:
          'System ek aisa organized group hota hai jisme alag-alag components (parts) aapas mein milkar ek common goal (central objective) poora karte hain — jaise human body ya university admission system.',
      },
      {
        term: 'System Analysis',
        englishDefinition:
          'A structured problem-solving technique that decomposes an existing system into its component pieces to study how well they work, diagnose inefficiencies, and specify WHAT the new system must do to improve performance.',
        hinglishExplanation:
          'System Analysis ek problem-solving technique hai jo existing system ko detail mein study karti hai, problems pakadti hai, aur yeh tay karti hai ki "system ko KYA karna chahiye" (WHAT) taaki sab components efficiently kaam karein.',
      },
      {
        term: 'System Design',
        englishDefinition:
          'The architectural and engineering process of defining the modules, components, interfaces, databases, and data structures of a system to satisfy specified requirements — answering HOW the system will work.',
        hinglishExplanation:
          'System Design blueprint banane ka process hai: isme modules, architecture, interfaces aur data structures define kiye jaate hain — yani "system KAISE kaam karega" (HOW) taaki user requirements poori hon.',
      },
      {
        term: 'Stepwise Refinement (Design Refinement)',
        englishDefinition:
          'A top-down design elaboration strategy (pioneered by Niklaus Wirth) complementary to abstraction, in which high-level functional statements are successively decomposed into finer procedural and data details.',
        hinglishExplanation:
          'Refinement abstraction ka ulta/complementary process hai: top-down approach mein hum broad high-level idea se shuru karke dheere-dheere detail mein (elaborate karte hue) exact implementation steps tak pahunchte hain.',
      },
      {
        term: 'System Proposal',
        englishDefinition:
          'A formal document prepared by the systems analyst at the end of the analysis phase presenting findings, proposed solutions, cost-benefit justification, and an action plan to persuade management to approve development.',
        hinglishExplanation:
          'System Proposal sirf information dene ke liye nahi hota — iske do mukhya kaam (functions) hote hain: (1) Management ko action lene ke liye persuade (raazi) karna, aur (2) Naye system ke benefits clearly highlight karna.',
      },
    ],
    detailedContent: `### 1. Characteristics & Elements of a System
According to Elias Awad and Kendall & Kendall, every effective system exhibits **five core characteristics**:
1. **Organization**: Implies structure, hierarchy, and orderly arrangement of components.
2. **Interaction**: Refers to the manner in which each component functions with other components (e.g., Purchasing interacts with Production; Payroll interacts with Accounting).
3. **Interdependence**: Parts depend on one another; the output of one subsystem becomes the input of another.
4. **Integration**: Concerns how tightly subsystems are tied together to work as a unified whole rather than isolated silos.
5. **Central Objective**: Every system has a clear overarching goal known to its stakeholders; real objectives must align with stated objectives.

**Seven Basic Elements of a System**:
- **Inputs & Outputs**: Raw data/materials entering the system and processed information/products leaving it.
- **Processor(s)**: Operational element that transforms inputs into outputs.
- **Control**: Decision-making subsystem that guides activities (e.g., management policies, OS kernel).
- **Feedback**: Comparing actual output against a standard to adjust input/processing (**Negative Feedback** stabilizes the system and corrects errors; **Positive Feedback** amplifies growth/change).
- **Environment**: External suprasystem outside the system's control that supplies inputs and constraints.
- **Boundaries & Interfaces**: Limits separating the system from its environment and the points where data crosses.

### 2. Open vs Closed Systems & Classification
- **Open Systems** freely exchange information, energy, or materials with their environment (e.g., an e-commerce platform, a university, a living cell). They adapt to survive and counteract **entropy** (the natural tendency of systems to run down/decay) via **negative entropy (negentropy)** and maintain equilibrium via **homeostasis**.
- **Closed Systems** are isolated from their environment and do not interact with outside influences. Purely closed systems are rare in business (mostly theoretical or sealed physical systems like a chemical reaction in a sealed flask) and eventually succumb to maximum entropy.
- **Deterministic vs Probabilistic**: A deterministic system behaves in a completely predictable manner (e.g., a compiler or payroll formula), whereas a probabilistic system involves statistical uncertainty (e.g., inventory demand forecasting or stock market predictors).

### 3. System Analysis vs System Design & Design Refinement
A perennial exam distinction:
- **System Analysis** focuses on **problem-solving** and improving existing operations so all components function efficiently. Deliverable: **SRS (Software Requirements Specification)** and **System Proposal**.
- **System Design** defines **architecture, modules, components, interfaces, and data** based on requirements. Deliverable: **SDD (System Design Document)** covering Logical Design (what flows where) and Physical Design (actual DB tables, screens, hardware).
- **Refinement** is simultaneously a **top-down approach**, **complementary to abstraction** (abstraction hides details; refinement reveals them gradually), and a **process of elaboration**.
- **System Proposal Functions**: Writing a winning proposal performs two dual functions simultaneously — **persuading actions** (getting go-ahead/funding) and **highlighting benefits** (tangible ROI and intangible gains).

### 4. The 7 Phases of the Systems Development Life Cycle (SDLC)
1. **Preliminary Investigation (Problem Recognition & Feasibility)**: Define problem scope, conduct TELOS feasibility study, decide Go/No-Go.
2. **Systems Analysis (Requirements Determination)**: Gather facts via interviews, questionnaires, JAD, observation; model current & proposed logic (DFDs, ERDs).
3. **Systems Design**: Produce Logical Design (specs) and Physical Design (UI, database schema, program specs, security controls).
4. **System Development (Coding & Unit Construction)**: Write programs, build databases, configure networks, prepare documentation.
5. **System Testing**: Execute Verification, Unit, Integration, System, and Acceptance (Alpha/Beta) tests.
6. **Implementation (Conversion / Cutover)**: Train users, migrate data, switch from legacy system via Direct, Parallel, Phased, or Pilot cutover.
7. **Post-Implementation Review & Maintenance**: Audit system performance and perform Corrective, Adaptive, Perfective, and Preventive maintenance.

### 5. Role of the Systems Analyst & Fact-Finding Techniques
The **Systems Analyst** acts as a **Change Agent**, **Investigator/Monitor**, **Architect**, **Psychologist**, and **Bridge** between business stakeholders and technical developers. Key **Fact-Finding (Requirements Elicitation) Techniques**:
- **Interviews**: Best for rich qualitative insights and exploring "why" questions; structured (fixed questions) or unstructured (open-ended). Time-consuming for large groups.
- **Questionnaires / Surveys**: Best for gathering standardized quantitative data from large, geographically dispersed user groups quickly and cheaply. Low response rates and limited depth.
- **JAD (Joint Application Development)**: Intensive, facilitated 3–5 day workshops bringing system owners, users, analysts, and designers into one room to reach rapid consensus and drastically reduce scope creep.
- **On-Site Observation**: Analyst silently watches users perform real tasks to uncover discrepancies between "what people say they do" and "what they actually do" (watch out for the **Hawthorne Effect**, where people behave differently when observed!).
- **Document Review & Sampling**: Inspecting existing invoices, forms, reports, SOPs, and statistical sampling of historical transactions.`,
    keyPoints: [
      'System Analysis = problem-solving technique to study and improve a system (WHAT); System Design = defining architecture, modules, components, interfaces, and data (HOW).',
      'Design Refinement is a top-down approach, complementary to abstraction, and a process of elaboration.',
      'A System Proposal plays two core functions: persuading actions AND highlighting benefits.',
      'Negative feedback stabilizes a system toward its target goal; entropy is a system’s tendency toward disorder/decay.',
      'JAD workshops unite users, managers, and analysts to resolve conflicting requirements rapidly.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Open Systems vs Closed Systems',
        headers: ['Dimension', 'Open System', 'Closed System'],
        rows: [
          ['Environment Interaction', 'Continuously exchanges inputs/outputs with environment', 'Isolated; zero or minimal environmental exchange'],
          ['Adaptability', 'High — adapts to market, policy, and user changes', 'None — rigid and self-contained'],
          ['Entropy Trend', 'Counters decay via negative entropy & feedback', 'Moves steadily toward maximum entropy (disorder)'],
          ['Equilibrium Mechanism', 'Dynamic equilibrium (Homeostasis)', 'Static equilibrium'],
          ['Examples', 'ERP, Banking MIS, E-Commerce, Human Body', 'Sealed thermodynamic container, theoretical isolated batch'],
        ],
      },
      {
        title: 'Fact-Finding (Requirements Gathering) Techniques Comparison',
        headers: ['Technique', 'Best Used For', 'Key Strength', 'Main Limitation'],
        rows: [
          ['Interviews', 'Deep understanding from key managers/SMEs', 'High richness; follow-up probing possible', 'Costly & time-consuming at scale'],
          ['Questionnaires', 'Large, geographically spread user base', 'Low cost, fast statistical aggregation', 'Low response rate; ambiguous replies'],
          ['JAD Workshops', 'Resolving conflicting cross-department needs', 'Rapid consensus; high user buy-in', 'Requires skilled neutral facilitator'],
          ['Observation', 'Verifying actual operational workflows', 'Reveals real habits vs written rules', 'Hawthorne Effect (altered behavior)'],
          ['Document Review', 'Understanding legacy forms, rules & volumes', 'Objective historical baseline', 'Documents may be outdated'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Feedback Control Loop & Seven-Phase SDLC Flow',
        caption: 'Closed-loop feedback mechanism inside an Open Information System',
        ascii: `                  +-------------------------------------------+
                  |         CONTROL & MANAGEMENT RULES        |
                  +---------------------+---------------------+
                                        | Adjustments
                                        v
  +-----------+   +-----------+   +-----------+   +-----------+   +-----------+
  |  INPUTS   |-->| PROCESSOR |-->|  OUTPUTS  |-->|  COMPARE  |-->| FEEDBACK  |
  | (Raw Data)|   | (Software)|   |  (Reports)|   | (vs Std.) |   | (Error Δ) |
  +-----------+   +-----------+   +-----------+   +-----+-----+   +-----+-----+
                                                        |               |
                                                        +---------------+
                                                       (Negative Feedback)

  SDLC Pipeline:
  [1.Preliminary] -> [2.Analysis] -> [3.Design] -> [4.Development] -> [5.Testing] -> [6.Implementation] -> [7.Maintenance]`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Even a "relatively closed" computer system (such as an air-gapped industrial controller) still requires human maintenance and software patches, so truly 100% closed information systems exist only in theory.',
    ],
    commonMisconceptions: [
      'Confusing System Analysis with System Design: Analysis NEVER picks database table schemas or programming languages — it specifies logical requirements; Design builds the architectural blueprint.',
      'Thinking Negative Feedback means "bad feedback": in Systems Theory, Negative Feedback is GOOD — it reduces deviation from the target (like a thermostat turning AC off at 24°C).',
    ],
    examTips: [
      'Keywords in MCQs: "problem solving technique that improves the system" → System Analysis (ch11-q0002); "defining elements like modules, architecture, interfaces, data" → System Design (ch11-q0003).',
      'For Design Refinement MCQs (UGC NET): remember ALL THREE descriptors apply — Top-down approach, Complementary of abstraction, AND Process of elaboration (ch11-q0005).',
      'For System Proposal MCQs (DSSSB): BOTH "Persuading actions" and "Highlighting benefits" are correct (ch11-q0004).',
    ],
    realWorldApplications: [
      'Designing nationwide platforms like IRCTC or university ERP portals starts with JAD workshops, formal system proposals, and stepwise top-down refinement before a single line of code is written.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to TELOS Feasibility Studies (Topic 11-01-02), Data Flow Modeling (Topic 11-03-02), and Software Engineering Lifecycle Models (Topic 11-03-01).',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: ['ch11-q0002', 'ch11-q0003', 'ch11-q0004', 'ch11-q0005'],
  },

  {
    subChapterId: '11-01',
    title: 'Feasibility Studies (TELOS), Financial Evaluation, OLAP & Expert Systems',
    summaryIntro:
      'Before committing capital and engineering effort, a systems analyst evaluates project viability across five TELOS feasibility pillars and financial metrics (Payback Period, ROI, NPV, Break-Even). This topic also covers analytical decision-support paradigms frequently tested in SAD — OLAP vs OLTP, Expert Systems, and specification-driven Black-Box design.',
    definitions: [
      {
        term: 'Feasibility Study (TELOS)',
        englishDefinition:
          'A preliminary assessment conducted during project initiation to determine whether a proposed information system is viable across five dimensions: Technical, Economic, Legal, Operational, and Schedule.',
        hinglishExplanation:
          'Project start karne se pehle check karna ki kya yeh banana practical aur faydemand hai — iske 5 pillars hote hain (TELOS): Technical (tech available hai?), Economic (paisa vasool hoga?), Legal (kanooni dikkat?), Operational (staff use kar payega?), aur Schedule (time par ban payega?).',
      },
      {
        term: 'OLAP (Online Analytical Processing)',
        englishDefinition:
          'A market- and subject-oriented analytical system used by knowledge workers (managers, executives, and analysts) to execute complex multidimensional aggregation queries on historical data warehouses.',
        hinglishExplanation:
          'OLAP managers aur analysts ke liye hota hai jo purane data par complex analysis (jaise "pichle 5 saal mein Bihar region ki quarterly sales trend") karte hain — isme transactions kam lekin queries heavy hoti hain.',
      },
      {
        term: 'Expert System (Knowledge-Based System)',
        englishDefinition:
          'An AI-based information system that emulates the decision-making reasoning of a human domain expert using a Knowledge Base and an Inference Engine to suggest alternative solutions and explanations.',
        hinglishExplanation:
          'Expert System domain experts ki knowledge ko rules (IF-THEN) mein store karke complex problems ke alternative solutions suggest karta hai — yeh human decision-makers ki madad karta hai, unhe poori tarah replace nahi karta.',
      },
    ],
    detailedContent: `### 1. The Five Pillars of Feasibility Analysis (TELOS)
1. **Technical Feasibility**: Does the organization possess (or can it acquire) the hardware, software, network bandwidth, and technical expertise needed to build and scale the system?
2. **Economic Feasibility (Cost-Benefit Analysis)**: Do the projected tangible and intangible benefits outweigh total development and operational costs? Evaluated using **Payback Period**, **ROI**, **NPV**, and **Break-Even Point**.
3. **Legal Feasibility**: Does the proposed system comply with statutory laws, data privacy regulations (e.g., Indian IT Act 2000 / DPDP Act 2023), software licensing, copyright, and industry compliance standards?
4. **Operational Feasibility**: Will end-users actually accept and use the system once deployed? Evaluates organizational culture, resistance to change, management support, and workflow fit (often checked using the **PIECES** framework: Performance, Information, Economics, Control, Efficiency, Service).
5. **Schedule Feasibility**: Can the system be delivered within the mandated business deadline or regulatory cutoff?

### 2. Financial Feasibility Metrics (Economic Evaluation)
- **Payback Period**: Time required for cumulative net cash inflows (benefits − operating costs) to recover the initial investment. *Shorter payback = lower risk*, though it ignores cash flows after payback and the time value of money.
- **Return on Investment (ROI)**: Percentage net return earned over the project's lifecycle relative to total cost.
- **Net Present Value (NPV)**: Accounts for the **Time Value of Money** by discounting future cash flows using a discount rate $r$ (cost of capital). A project is economically viable if **NPV > 0**.
- **Break-Even Point (BEP)**: The point in time (or volume of units/transactions) where Total Cumulative Benefits equal Total Cumulative Costs (zero net profit/loss).

### 3. OLTP vs OLAP in Information Systems
Modern enterprise SAD separates day-to-day operational databases (**OLTP**) from analytical data warehouses (**OLAP**):
- **OLTP (Online Transaction Processing)** is customer/clerical-oriented, handles thousands of short atomic Read/Write transactions per second (e.g., ATM withdrawals, railway ticket booking), uses highly normalized 3NF schemas, and prioritizes **throughput & ACID concurrency**.
- **OLAP (Online Analytical Processing)** is **market/subject-oriented**, used by **knowledge workers (managers, executives, analysts)**, executes low-volume but complex read-only aggregation queries (Roll-up, Drill-down, Slice, Dice, Pivot), uses Star/Snowflake multidimensional schemas, and uses **query response time** as its effectiveness measure.

### 4. Expert Systems: Architecture, Capabilities & Characteristics
An Expert System comprises four core components: **Knowledge Base** (domain facts & heuristics/IF-THEN rules), **Inference Engine** (Forward Chaining data-driven / Backward Chaining goal-driven reasoning), **Explanation Facility** (explains "Why" and "How" a conclusion was reached), and **User Interface**.
- **Key Capabilities**: Advising, instructing, diagnosing faults, interpreting data, predicting outcomes, and **suggesting alternative options to a problem** to assist human decision-makers. (Trap: Expert systems do NOT possess general human cognitive capabilities, cannot independently refine their own deep knowledge without knowledge engineers/ML, and do NOT blindly substitute human accountability.)
- **Key Characteristics**: **High Performance**, **Understandable**, **Reliable**, and **Highly Responsive**. (*Unreliable* is explicitly NOT a characteristic!)

### 5. Linking Requirements Specification to Black-Box Test Design
During System Analysis and Design, well-written functional specifications directly drive **Black-Box (Specification-Based) Test Case Design**. The two foundational Black-Box test design techniques are:
1. **Equivalence Class Partitioning (ECP)**: Partitioning the input domain into valid and invalid equivalence classes so one representative value tests the entire class.
2. **Boundary Value Analysis (BVA)**: Selecting test inputs at and immediately adjacent to boundary limits ($min-1, min, min+1, nom, max-1, max, max+1$), because off-by-one defects cluster at boundaries. *(Explored with full examples in Subchapter 11-05.)*`,
    keyPoints: [
      'TELOS Feasibility = Technical, Economic, Legal, Operational, Schedule.',
      'NPV accounts for the Time Value of Money (accept project if NPV > 0); Payback Period ignores time value of money.',
      'OLAP is market-oriented and used by knowledge workers (managers, executives, analysts) for multidimensional data analysis.',
      'Expert Systems are Understandable, Highly Responsive, High-Performing, and Reliable — they suggest alternative options to assist (not replace) humans.',
      'The two primary Black-Box test design approaches derived from requirements are Equivalence Class Partitioning (ECP) and Boundary Value Analysis (BVA).',
    ],
    formulas: [
      {
        name: 'Payback Period (Uniform Annual Net Benefit)',
        formula: 'Payback Period = Initial Investment / Annual Net Cash Inflow',
        variables: 'Annual Net Cash Inflow = Annual Benefits − Annual Operating Costs',
        derivationOrNote: 'Measures how many years it takes to recover upfront development cost; smaller is safer.',
        example: 'Investment = ₹6,00,000, Annual Net Benefit = ₹2,00,000 => Payback = 3.0 years.',
      },
      {
        name: 'Return on Investment (ROI)',
        formula: 'ROI (%) = [(Total Benefits − Total Costs) / Total Costs] × 100',
        variables: 'Total Costs = Initial Development Cost + Cumulative Operating Costs',
        derivationOrNote: 'Measures overall profitability across the system lifespan.',
        example: 'Total Benefits = ₹10,00,000, Total Costs = ₹8,00,000 => ROI = (2,00,000 / 8,00,000) × 100 = 25%.',
      },
      {
        name: 'Net Present Value (NPV)',
        formula: 'NPV = Σ [ CF_t / (1 + r)^t ] − C_0   (for t = 1 to n)',
        variables: 'CF_t = Net cash flow in year t, r = discount rate, C_0 = initial cost',
        derivationOrNote: 'Discounted cash flow metric; project is financially viable if NPV > 0.',
        example: 'If PV of future inflows = ₹5,45,000 and C_0 = ₹5,00,000 => NPV = +₹45,000 (Accept).',
      },
      {
        name: 'Break-Even Point (Units)',
        formula: 'BEP (Units) = Fixed Costs / (Selling Price per Unit − Variable Cost per Unit)',
        variables: 'Denominator = Contribution Margin per Unit',
        derivationOrNote: 'Minimum sales volume required to cover all fixed and variable expenses.',
        example: 'Fixed = ₹1,00,000, Price = ₹500, Variable = ₹300 => BEP = 1,00,000 / 200 = 500 units.',
      },
    ],
    tables: [
      {
        title: 'OLTP vs OLAP Systems Comparison',
        headers: ['Feature', 'OLTP (Online Transaction Processing)', 'OLAP (Online Analytical Processing)'],
        rows: [
          ['Orientation', 'Customer / Transaction-oriented', 'Market / Subject-oriented'],
          ['Primary Users', 'Clerks, cashiers, frontline IT staff', 'Knowledge workers (Managers, Executives, Analysts)'],
          ['Data Type', 'Current, detailed, operational', 'Historical, summarized, multidimensional'],
          ['Database Design', 'Normalized ER schema (3NF)', 'Denormalized Star / Snowflake schema'],
          ['Workload', 'High volume of short Read/Write queries', 'Low volume of complex Read-only aggregations'],
          ['Key Metric', 'Transaction throughput (TPS)', 'Query response time & analytical insight'],
        ],
      },
      {
        title: 'TELOS Feasibility Pillars & Evaluation Questions',
        headers: ['Pillar', 'Core Focus', 'Key Verification Check'],
        rows: [
          ['Technical', 'Hardware, software, skills', 'Can our team build & maintain this reliably?'],
          ['Economic', 'Costs vs Benefits (ROI, NPV)', 'Does financial return justify total outlay?'],
          ['Legal', 'Laws, licenses, privacy', 'Does it comply with IT Act, DPDP, copyright?'],
          ['Operational', 'People, culture, workflow', 'Will employees actually adopt and use it?'],
          ['Schedule', 'Deadlines & milestones', 'Can it go live before the business cutoff?'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Economic Feasibility: Payback Period, ROI & NPV Calculation',
        problem:
          'A proposed Inventory MIS requires an initial development cost of ₹4,00,000 (Year 0) and generates annual net cash inflows (benefits minus maintenance) of ₹1,80,000 per year for 3 years. At a 10% discount rate, compute Payback Period, 3-year ROI, and NPV.',
        steps: [
          'Payback Period = Initial Cost / Annual Net Cash Flow = 4,00,000 / 1,80,000 = 2.22 years (approx. 2 years 3 months).',
          'Total 3-Year Net Cash Inflows = 3 × ₹1,80,000 = ₹5,40,000. Net Gain = ₹5,40,000 − ₹4,00,000 = ₹1,40,000.',
          'ROI = (1,40,000 / 4,00,000) × 100 = 35%.',
          'Compute Present Value (PV) at r = 0.10: Year 1 = 1,80,000 / 1.10 = ₹1,63,636; Year 2 = 1,80,000 / 1.21 = ₹1,48,760; Year 3 = 1,80,000 / 1.331 = ₹1,35,237.',
          'Total PV = 1,63,636 + 1,48,760 + 1,35,237 = ₹4,47,633.',
          'NPV = Total PV − Initial Cost = ₹4,47,633 − ₹4,00,000 = +₹47,633 > 0 (Economically Feasible!).',
        ],
        finalAnswer: 'Payback = 2.22 years | ROI = 35% | NPV = +₹47,633 (Approve Project)',
      },
    ],
    exceptionsAndSpecialCases: [
      'A project with a positive ROI can still have a NEGATIVE NPV if benefits arrive very late and the discount rate (cost of capital) is high!',
    ],
    commonMisconceptions: [
      'Believing Expert Systems "substitute human decision-makers" — FALSE! In Bihar STET & standard AI/SAD texts, Expert Systems ASSIST humans by suggesting alternative options.',
      'Confusing OLAP with OLTP: remember "A" in OLAP = Analytical (Managers/Market-oriented), "T" in OLTP = Transaction (Day-to-day clerk operations).',
    ],
    examTips: [
      'RPSC CS 2012 (ch11-q0001): Two main approaches to designing black-box test cases = Equivalence Class Partitioning AND Boundary Value Analysis.',
      'UGC NET 2015 (ch11-q0006): "Market oriented and used by knowledge workers (managers, executives, analysts)" → OLAP.',
      'Bihar STET 2023 (ch11-q0007 & ch11-q0008): Expert System capability = Suggesting alternative options; NOT a characteristic = Unreliable.',
    ],
    realWorldApplications: [
      'MYCIN (medical bacterial diagnosis), DENDRAL (mass spectrometry), and modern hospital BI dashboards (OLAP cubes) demonstrate Expert Systems and OLAP in action.',
    ],
    connectionsToOtherTopics: [
      'Black-box test design connects directly to Subchapter 11-05 (Testing & Security); OLAP connects to Chapter 07 (Data Warehousing & Mining).',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: ['ch11-q0001', 'ch11-q0006', 'ch11-q0007', 'ch11-q0008'],
  },

  // =========================================================================
  // SUBCHAPTER 11-02: DOCUMENTING AND EVALUATING THE SYSTEM (3 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '11-02',
    title: 'System Documentation, Evolutionary Approaches, PERT/CPM, Linkers & Quality Evaluation',
    summaryIntro:
      'A system is only as maintainable as its documentation and evaluation discipline. This subchapter covers User & Technical Manuals, Structured Walkthroughs, Audits, Cost-Benefit Analysis, Six Sigma (DMAIC), Evolutionary Development flavors, Project Tracking under uncertainty (PERT vs CPM), CASE Tools, and Program Build Tools (Linker vs Loader).',
    definitions: [
      {
        term: 'System Documentation',
        englishDefinition:
          'The formal collection of written specifications, diagrams, code comments, operations guides, and user manuals produced throughout the SDLC to support development, operation, auditing, and future maintenance.',
        hinglishExplanation:
          'System Documentation poore software ka written record aur guidebook hota hai — isme user manuals (end-users ke liye), technical manuals (developers ke liye), aur operations manuals (admins ke liye) shamil hote hain.',
      },
      {
        term: 'PERT (Program Evaluation and Review Technique)',
        englishDefinition:
          'A probabilistic network-based project scheduling and tracking tool designed for complex R&D or IT projects where individual task durations are uncertain, using three time estimates (Optimistic, Most Likely, Pessimistic).',
        hinglishExplanation:
          'Jab project ke tasks ka exact time confirm na ho (uncertain ho), tab PERT use hota hai — yeh 3 estimates (Optimistic O, Most Likely M, Pessimistic P) lekar expected time aur critical path nikalta hai.',
      },
      {
        term: 'Structured Walkthrough',
        englishDefinition:
          'A peer-group static review meeting in which the author of a design document, DFD, or code module walks colleagues step-by-step through the artifact to uncover defects early without managerial appraisal.',
        hinglishExplanation:
          'Structured Walkthrough ek friendly peer review session hota hai jisme author apne design ya code ko team ke saath line-by-line walk-through karta hai taaki bugs coding/testing se pehle hi pakde ja sakein.',
      },
      {
        term: 'Linker',
        englishDefinition:
          'A system software utility that combines multiple compiled object modules and libraries into a single executable program by resolving externally defined symbols and relocating addresses.',
        hinglishExplanation:
          'Jab ek program kai files/modules mein banta hai, to ek module dusre module ke functions/variables (external symbols) ko call karta hai — Linker in sabhi externally defined symbols ko resolve karke ek executable banata hai.',
      },
    ],
    detailedContent: `### 1. Categories of System Documentation
Proper documentation protects an organization against staff turnover and reduces maintenance costs (which consume 60–70% of total lifecycle spend):
- **System / Technical Documentation**: SRS, DFDs, ERDs, Data Dictionary, Architecture diagrams, API specs, source code comments, and test plans — used by analysts and maintenance programmers.
- **User Documentation (User Manuals & Online Help)**: Step-by-step tutorials, screenshots, FAQ, troubleshooting guides, and error-message catalogs written in non-technical language for end-users.
- **Operations Documentation**: Backup schedules, batch job runbooks, disaster recovery checklists, server configurations, and escalation contacts for IT operators.

### 2. Evolutionary Development & Documentation Trade-offs
**Evolutionary Development** builds software incrementally through rapid user feedback rather than heavy upfront specifications. As noted in Ian Sommerville (and tested directly in RPSC CS), it has **two main flavors**:
1. **Exploratory Development**: Start with well-understood requirements and continuously evolve the working system with the customer until an adequate final product emerges.
2. **Throwaway Prototyping**: Build a quick-and-dirty prototype solely to clarify poorly understood requirements, discard it, and then engineer the real production system properly.
- *Evaluation Limitation*: Evolutionary development suffers from **lack of process visibility** (low volume of formal documentation makes project management harder, NOT easier!) and degrades structure on **very large, long-lived systems**.

### 3. Project Scheduling & Tracking: PERT, CPM, Gantt & CASE Tools
- **PERT (Program Evaluation and Review Technique)**: Event-oriented, **probabilistic** technique ideal when **task time estimates are uncertain** (e.g., novel software R&D). Uses Beta-distribution weighted average: $t_e = (O + 4M + P) / 6$.
- **CPM (Critical Path Method)**: Activity-oriented, **deterministic** technique ideal when task times are well-known (e.g., construction or repeatable deployments); supports time-cost trade-off (**crashing**).
- **Critical Path**: The **longest-duration path** through the project network; its tasks have **zero slack/float** — any delay on the critical path delays the entire project!
- **Gantt Chart**: Horizontal bar chart displaying task start/end dates and progress over time; intuitive for executives but weak at showing complex task interdependencies compared to PERT/CPM.
- **CASE Tools (Computer-Aided Software Engineering)**: Automated software tools supporting SDLC tasks — **Upper CASE** (planning, analysis, DFD/ERD diagramming), **Lower CASE** (code generation, testing, debugging), and **Integrated CASE (I-CASE)** spanning the entire lifecycle.

### 4. Build Toolchain Essentials: Editor, Compiler, Linker, Loader
During system construction and documentation of build pipelines, students must distinguish four core system utilities:
1. **Editor**: Creates and modifies human-readable source code files (\`.c\`, \`.java\`).
2. **Compiler**: Translates high-level source code into machine-level relocatable **object code** (\`.obj\` / \`.o\`), flagging syntax and semantic errors.
3. **Linker**: Combines object modules + static libraries and performs **resolution of externally defined symbols** (matching \`extern\` function/variable references to their exact definitions) to produce a runnable executable (\`.exe\`).
4. **Loader**: OS utility that loads the executable file from secondary storage into main memory (RAM), performs final address relocation if needed, and transfers CPU control to \`main()\`.

### 5. Evaluating System Quality: Walkthroughs, Audits, Cost-Benefit & Six Sigma (DMAIC)
- **Structured Walkthroughs & Fagan Inspections**: Static quality gates catching 50–70% of defects in requirements/design before expensive coding.
- **System Audits**: Independent formal examinations verifying compliance with security policies, accounting accuracy, SLA targets, and regulatory laws.
- **Cost-Benefit Analysis (CBA)**: Classifies costs and benefits as **Tangible** (quantifiable in rupees, e.g., hardware cost, reduced clerical hours) vs **Intangible** (hard to price, e.g., brand goodwill, faster customer satisfaction), **Direct vs Indirect**, and **Fixed vs Variable**.
- **Six Sigma (DMAIC)**: A data-driven quality evaluation framework targeting **≤ 3.4 defects per million opportunities (99.99966% defect-free)** using five structured phases: **D**efine → **M**easure → **A**nalyze → **I**mprove → **C**ontrol (for existing systems; **DMADV** for designing new systems).`,
    keyPoints: [
      'Evolutionary development has two flavors: Exploratory Development and Throwaway Prototyping; it is NOT well-suited for very large projects due to low documentation visibility.',
      'PERT is specifically used to track project tasks when task time estimation is uncertain (probabilistic 3-point estimate); CPM is deterministic.',
      'Resolution of externally defined symbols is performed by the Linker (NOT Loader, Compiler, or Editor).',
      'Six Sigma DMAIC = Define, Measure, Analyze, Improve, Control (targets ≤ 3.4 defects per million opportunities).',
      'Upper CASE tools support analysis/design diagrams; Lower CASE tools support coding/testing; I-CASE supports the full SDLC.',
    ],
    formulas: [
      {
        name: 'PERT Expected Task Time (Beta Distribution)',
        formula: 't_e = (O + 4M + P) / 6',
        variables: 'O = Optimistic time, M = Most likely time, P = Pessimistic time',
        derivationOrNote: 'Weights the most likely estimate four times more heavily than extreme estimates.',
        example: 'O = 4 days, M = 7 days, P = 16 days => t_e = (4 + 28 + 16)/6 = 48/6 = 8 days.',
      },
      {
        name: 'PERT Standard Deviation & Variance',
        formula: 'σ = (P − O) / 6   |   Variance V = σ² = [(P − O) / 6]²',
        variables: 'P = Pessimistic time, O = Optimistic time',
        derivationOrNote: 'Quantifies schedule uncertainty for a task; variances along the critical path sum additively.',
        example: 'P = 16, O = 4 => σ = (16 − 4)/6 = 2 days; Variance = 4.',
      },
    ],
    tables: [
      {
        title: 'PERT vs CPM vs Gantt Chart Comparison',
        headers: ['Feature', 'PERT', 'CPM', 'Gantt Chart'],
        rows: [
          ['Time Estimates', 'Probabilistic (3 estimates: O, M, P)', 'Deterministic (1 fixed estimate)', 'Deterministic bar lengths'],
          ['Orientation', 'Event-oriented (milestones)', 'Activity-oriented', 'Calendar / Timeline-oriented'],
          ['Best Suited For', 'Uncertain R&D & novel IT projects', 'Repetitive construction/deployment', 'Executive status & progress tracking'],
          ['Cost-Time Crashing', 'Not primary focus', 'Explicitly models time-cost trade-off', 'No'],
        ],
      },
      {
        title: 'System Build Toolchain Roles',
        headers: ['Tool', 'Input', 'Output', 'Primary Responsibility'],
        rows: [
          ['Editor', 'User keystrokes', 'Source file (.c/.cpp)', 'Creating & editing source code'],
          ['Compiler', 'Source file', 'Object file (.o/.obj)', 'Syntax/semantic check & machine code gen'],
          ['Linker', 'Object files + Libraries', 'Executable (.exe)', 'Resolving externally defined symbols'],
          ['Loader', 'Executable on disk', 'Running process in RAM', 'Memory allocation & execution start'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Six Sigma DMAIC Quality Evaluation Cycle',
        caption: 'Continuous data-driven evaluation and defect elimination loop',
        ascii: `  +----------+    +-----------+    +-----------+    +-----------+    +-----------+
  |  DEFINE  |--->|  MEASURE  |--->|  ANALYZE  |--->|  IMPROVE  |--->|  CONTROL  |
  | Scope &  |    | Baseline  |    | Root-Cause|    | Fix &     |    | Monitor & |
  | CTQ Goals|    | Metrics   |    | Analysis  |    | Optimize  |    | Sustain   |
  +----------+    +-----------+    +-----------+    +-----------+    +-----+-----+
        ^                                                                  |
        +----------------------- Continuous Feedback ----------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'PERT Expected Duration & Uncertainty Computation',
        problem:
          'A software integration task has Optimistic time O = 5 days, Most Likely time M = 8 days, and Pessimistic time P = 17 days. Find its expected completion time (t_e) and standard deviation (σ).',
        steps: [
          'Apply PERT expected time formula: t_e = (O + 4M + P) / 6.',
          'Substitute values: t_e = (5 + 4×8 + 17) / 6 = (5 + 32 + 17) / 6 = 54 / 6 = 9 days.',
          'Compute standard deviation: σ = (P − O) / 6 = (17 − 5) / 6 = 12 / 6 = 2 days.',
          'Variance V = σ² = 4 days².',
        ],
        finalAnswer: 'Expected time t_e = 9 days; Standard Deviation σ = 2 days.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Dynamic Linking (DLLs / `.so` files) defers symbol resolution until load time or run time, whereas Static Linking resolves all external symbols at link time.',
    ],
    commonMisconceptions: [
      'Thinking Evolutionary Development produces "high volume of documentation for easy project management" — FALSE! Its weakness is low documentation and poor visibility.',
      'Confusing Linker with Loader: remember **Linker links external symbols** across object files; **Loader loads** the final executable into RAM.',
    ],
    examTips: [
      'RPSC CS 2012 (ch11-q0009): Evolutionary development has TWO flavors — Exploratory Development and Throwaway Prototyping.',
      'LT Grade CS 2018 (ch11-q0010): Tracking project tasks when task time estimation is UNCERTAIN → PERT (NOT Decision Table, CASE Tools, or DFD).',
      'KVS PGT CS 2018 (ch11-q0011): Resolution of externally defined symbols is performed by → Linker.',
    ],
    realWorldApplications: [
      'NASA and modern SaaS engineering teams combine PERT/Critical Path tracking with automated CI/CD linkers and Six Sigma defect metrics to hit mission-critical launch windows.',
    ],
    connectionsToOtherTopics: [
      'Evolutionary development directly connects to SDLC Process Models in Subchapter 11-03 (Topic 11-03-01) and System Testing in Subchapter 11-05.',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: ['ch11-q0009', 'ch11-q0010', 'ch11-q0011'],
  },

  // =========================================================================
  // SUBCHAPTER 11-03: DATA MODELING (19 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '11-03',
    title: 'SDLC Process Models: Waterfall, Prototyping, Incremental, Spiral, RAD, Reuse & CMM',
    summaryIntro:
      'Selecting the right software process model determines how requirements evolve, how risks are contained, and how early users see working software. This high-weightage topic covers every classic and modern SDLC model tested across RPSC, ISRO, UGC NET, and GPSC — plus why CMM is a process maturity framework rather than an SDLC model.',
    definitions: [
      {
        term: 'Waterfall Model (Linear Sequential / Stage-Gate Model)',
        englishDefinition:
          'A classical sequential process model in which each phase (Requirements, Design, Implementation, Verification, Maintenance) must be formally completed and signed off before the next phase begins.',
        hinglishExplanation:
          'Waterfall model mein kaam ek seedhi line (stage-gate) mein neeche behta hai — ek phase poora hone ke baad hi agla shuru hota hai. Yeh tabhi best hai jab requirements bilkul fixed aur clear hon.',
      },
      {
        term: 'Prototyping Model',
        englishDefinition:
          'An iterative model that builds a quick, working mock-up (prototype) early in development to gather hands-on user feedback and refine unclear requirements before engineering the final product.',
        hinglishExplanation:
          'Jab user ko khud clearly nahi pata hota ki usey exact kya chahiye, tab Prototyping use hoti hai: ek quick dummy version dikhakar feedback lete hain, refine karte hain, aur phir final product engineer karte hain.',
      },
      {
        term: 'Incremental Process Model',
        englishDefinition:
          'A hybrid model combining elements of the Linear (Waterfall) Model and Prototyping that analyzes overall architecture upfront and delivers an operational, usable subset of the product in each increment.',
        hinglishExplanation:
          'Incremental model Linear + Prototyping ka combination hai: poora software ek saath dene ke bajay chhote-chhote usable parts (increments) mein deliver kiya jaata hai — har increment mein ek working operational product milta hai.',
      },
      {
        term: 'Spiral Model (Barry Boehm, 1986)',
        englishDefinition:
          'A risk-driven evolutionary process model that couples the iterative prototyping approach with the systematic, controlled discipline of the Waterfall model, exploring the system at greater depth on every loop.',
        hinglishExplanation:
          'Spiral model ka sabse bada superpower hai Risk Management! Har loop (spiral) mein 4 quadrants ghoomte hain — Objectives, Risk Analysis, Development/Prototype, aur Planning — aur har chakkar mein system aur zyada detailed hota jaata hai.',
      },
      {
        term: 'Capability Maturity Model (CMM / CMMI)',
        englishDefinition:
          'A 5-level organizational process-improvement and maturity assessment framework (developed by SEI at Carnegie Mellon) — NOT a software development life cycle model.',
        hinglishExplanation:
          'Exam ka classic trap: CMM koi SDLC model NAHI hai! Yeh ek organization ke software processes ki maturity measure karne ka 5-level grading scale hai (Initial, Repeatable, Defined, Managed, Optimizing).',
      },
    ],
    detailedContent: `### 1. Waterfall Model (Linear / Stage-Gate Model)
- **Phases**: Requirements → System Design → Implementation → Testing → Deployment → Maintenance.
- **When to Use**: Small-to-medium projects where requirements are **stable, well-understood, and unambiguous**.
- **Disadvantages**:
  1. High risk and uncertainty because **no working software is produced until late** in the lifecycle.
  2. Very difficult and expensive to go back and change earlier assumptions once the product reaches testing.
  3. Poor fit for complex, long, or object-oriented projects.
  4. **NOT suitable** when requirements have a moderate-to-high risk of changing! *(Watch the exam double-negative trap in ch11-q0023!)*

### 2. Prototyping Model
- **Six Standard Phases**: (1) Requirements Gathering & Analysis → (2) **Quick Design** → (3) Build a Prototype → (4) Initial User Evaluation → (5) **Prototype Refinement** → (6) **Engineer Product** (final implementation & maintenance).
- Notice that **"Coding"** is NOT listed as a standalone named phase inside the classic 6-phase Prototyping cycle — actual production coding happens during the final **Engineer Product** stage!
- **Dependency**: Fails completely without **active user participation**.

### 3. Incremental Process Model
- Combines **Linear (Waterfall) Model + Prototyping Model**: each increment passes sequentially through Analysis → Design → Code → Test, while delivering an **operational product in every increment**.
- First increment delivers the **core product** (essential functionality); subsequent increments add supplementary features based on user evaluation.
- Analyzes user needs and defines overall high-level architecture upfront, then ships incrementally.

### 4. Spiral Model (Barry Boehm)
- Explicitly **risk-driven** — the premier choice for large, complex, high-risk projects.
- **Couples**: Iterative nature of **Prototyping** + Controlled/systematic aspects of **Linear Sequential (Waterfall)**.
- **Four Quadrants per Spiral Loop**:
  1. **Determine Objectives**, alternatives, and constraints.
  2. **Identify & Resolve Risks** (explicit risk analysis + early **risk-driven prototypes**).
  3. **Develop & Verify** next-level product (coding/testing).
  4. **Plan Next Iteration** and review with stakeholders.
- With every iteration, the radius increases (cumulative cost) and **the system is explored at greater depth with more detail**.

### 5. RAD (Rapid Application Development) Model
- Emphasizes ultra-fast delivery (60–90 days) using **component reusability**, **CASE tools**, **time-boxed prototyping**, and heavy **user participation** (JAD).
- **Major Drawbacks**:
  - Requires **highly specialized, skilled developers and designers**;
  - Fails if the system cannot be cleanly modularized or if **user participation is missing**;
  - Not suitable for high technical risk or low-budget projects.
- **Exam Alert**: The two models that CANNOT achieve desired outcomes without continuous user participation are **RAD and Prototyping**.

### 6. Reuse-Oriented Software Engineering Model
- Built around systematic reuse of existing software artifacts: **COTS (Commercial Off-The-Shelf)** systems, component libraries, and web services.
- **Stages**: Component Analysis → Requirements Modification → System Design with Reuse → Development & Integration.
- Focuses on adapting/modifying requirements or old parts lightly to fit reusable components rather than rewriting everything from scratch.

### 7. Capability Maturity Model (CMM) — NOT an SDLC Model!
Developed by the Software Engineering Institute (SEI), CMM rates organizational maturity across **5 Levels**:
1. **Level 1 — Initial**: Ad-hoc, chaotic, hero-dependent processes.
2. **Level 2 — Repeatable (Managed in CMMI)**: Basic project tracking of cost, schedule, and functionality.
3. **Level 3 — Defined**: Standardized, documented organization-wide engineering processes.
4. **Level 4 — Managed (Quantitatively Managed)**: Statistical quality and process metrics control.
5. **Level 5 — Optimizing**: Continuous process improvement via quantitative feedback and defect prevention.`,
    keyPoints: [
      'Waterfall = Linear / Stage-Gate model; terrible for changing requirements and produces working software very late.',
      'Prototyping phases: Requirements, Quick Design, Build Prototype, User Evaluation, Prototype Refinement, Engineer Product ("Coding" is NOT a separate Prototyping phase).',
      'Incremental Model = Linear Model + Prototyping Model; delivers an operational product in EVERY increment.',
      'Spiral Model (Boehm) = Risk-driven + couples Prototyping & Waterfall; explores greater depth on every loop.',
      'RAD and Prototyping BOTH fail without continuous user participation; RAD demands highly skilled developers.',
      'CMM (Capability Maturity Model) is a 5-level organizational maturity model, NOT a software life cycle model!',
    ],
    formulas: [],
    tables: [
      {
        title: 'Master Comparison of SDLC Process Models',
        headers: ['Model', 'Core Principle', 'Risk Handling', 'User Involvement', 'Best Suited For'],
        rows: [
          ['Waterfall', 'Linear sequential stage-gate', 'Poor (high late risk)', 'Only at start & end', 'Fixed, crystal-clear requirements'],
          ['Prototyping', 'Quick mock-up & iterative refinement', 'Moderate (req. risk)', 'Very High (mandatory)', 'Unclear/ambiguous user requirements'],
          ['Incremental', 'Linear + Prototyping; staged delivery', 'Good (early core)', 'Moderate to High', 'Need core working product fast'],
          ['Spiral', 'Risk-driven 4-quadrant loops', 'Excellent (best)', 'High (every loop)', 'Large, complex, high-risk systems'],
          ['RAD', 'Component reuse + JAD + time-boxing', 'Low (tech risk)', 'Very High (mandatory)', 'Tight deadlines, modular business apps'],
          ['Reuse-Oriented', 'Integrate COTS / existing components', 'Moderate', 'Moderate', 'Enterprise apps leveraging existing modules'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Barry Boehm’s Spiral Model (Four Quadrants)',
        caption: 'Each clockwise loop increases cumulative cost (radius) and explores the system in greater depth',
        ascii: `             1. DETERMINE OBJECTIVES       |     2. IDENTIFY & RESOLVE RISKS
             (Goals, Alternatives,         |     (Risk Analysis, Early
              Constraints)                 |      Risk-Driven Prototypes)
                         \\                 |                 /
                          \\     +----------+----------+     /
                           \\    |  Loop 1 -> Loop 2   |    /
            --------------------+   (Deeper Detail)   +--------------------
                           /    |  Radius = Cost      |    \\
                          /     +----------+----------+     \\
                         /                 |                 \\
             4. PLAN NEXT PHASE            |     3. DEVELOP & VERIFY
             (Review, Commitment,          |     (Design, Code, Test
              Next-Loop Schedule)          |      Next-Level Product)`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In GPSC 2016 (ch11-q0013), check options carefully when asked about RAD drawbacks — primary drawback is requiring highly specialized/skilled developers & designers; component reusability and client feedback are advantages (watch flawed option wording in old exam keys).',
    ],
    commonMisconceptions: [
      'Treating CMM as an SDLC model — FALSE! CMM evaluates the organization’s process maturity (Levels 1–5), whereas Waterfall/Spiral/Prototyping are SDLC models.',
      'Confusing Incremental with Spiral: Incremental combines Linear + Prototyping and ships operational increments; Spiral explicitly adds Risk Analysis in every loop.',
    ],
    examTips: [
      'ISRO 2017 (ch11-q0015): "Which is NOT a life cycle model?" → Capability Maturity Model (CMM).',
      'RPSC 2014 (ch11-q0016, q0017, q0018): Spiral = Prototyping + Linear; Incremental = Linear + Prototyping; Fails without user participation = RAD and Prototyping.',
      'TANGEDCO 2018 (ch11-q0014): Incremental model delivers an operational product in each increment.',
      'GPSC 2016 (ch11-q0012): "Coding" is NOT a named phase of the Prototyping Model (the final phase is Engineer Product).',
      'Double-negative trap (ch11-q0023): "Cannot be a disadvantage of Waterfall" → "It is apt for projects where requirements are at moderate-to-high risk of changing" (false statement, so cannot be listed as a disadvantage!).',
    ],
    realWorldApplications: [
      'Defense/aerospace missions use Spiral for risk containment; enterprise SaaS uses Agile/Incremental sprints; internal BI tools often use RAD/Low-Code platforms.',
    ],
    connectionsToOtherTopics: [
      'Directly extends Evolutionary Development (Topic 11-02-01) and leads to RAD/JAD & Cleanroom Engineering in Subchapter 11-04.',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: [
      'ch11-q0012', 'ch11-q0013', 'ch11-q0014', 'ch11-q0015', 'ch11-q0016',
      'ch11-q0017', 'ch11-q0018', 'ch11-q0019', 'ch11-q0020', 'ch11-q0021',
      'ch11-q0022', 'ch11-q0023', 'ch11-q0024', 'ch11-q0026',
    ],
  },

  {
    subChapterId: '11-03',
    title: 'Structured Analysis Modeling: DFDs, Data Dictionary, Decision Tables, Trees & Structured English',
    summaryIntro:
      'Structured Analysis translates vague user narratives into unambiguous visual and logical models. This topic masters System Model classifications (Schematic vs Flow/Static/Dynamic), Data Flow Diagrams (Gane-Sarson & Yourdon-DeMarco notations, Context/Level-1/Level-2, Balancing Rules), Data Dictionary BNF notation, Decision Tables, Decision Trees, and Structured English.',
    definitions: [
      {
        term: 'Schematic Model',
        englishDefinition:
          'A two-dimensional (2D) chart or diagram that visually depicts system elements and their structural linkages (such as organization charts, flowcharts, and DFDs) without relying on physical scale.',
        hinglishExplanation:
          'Schematic Model ek 2D chart/diagram hota hai jo system ke parts aur unke aapas ke connections (linkages) ko dikhata hai — jaise org chart ya circuit schematic.',
      },
      {
        term: 'Data Flow Diagram (DFD / Bubble Chart)',
        englishDefinition:
          'A graphical process-modeling tool representing the flow of data through an information system using four primitives: External Entities, Processes, Data Stores, and Data Flows.',
        hinglishExplanation:
          'DFD (jise Bubble Chart bhi kehte hain) dikhata hai ki data system mein kahan se aata hai (External Entity), kaise process hota hai (Process), kahan save hota hai (Data Store), aur kahan jaata hai (Data Flow). DFD mein loops ya if-else control flow NAHI dikhaye jaate!',
      },
      {
        term: 'Data Dictionary',
        englishDefinition:
          'A centralized metadata repository ("data about data") that formally defines the exact composition, data types, domains, and aliases of every data flow, data store, and data element appearing in DFDs.',
        hinglishExplanation:
          'Data Dictionary poore system ke data ka encyclopaedia (metadata) hai — DFD mein dikhne wale har data flow aur data store ke andar kaun-kaun se fields hain, unka format aur optionality kya hai, sab yahan define hota hai.',
      },
      {
        term: 'Decision Table',
        englishDefinition:
          'A tabular matrix tool for representing complex multi-condition business rules across four quadrants: Condition Stub, Condition Entry, Action Stub, and Action Entry.',
        hinglishExplanation:
          'Jab business logic mein kai conditions ke combinations par alag-alag actions lene hon, tab Decision Table best hota hai — yeh ensure karta hai ki koi bhi condition-combination chhoot na jaaye ($n$ binary conditions = $2^n$ rules).',
      },
    ],
    detailedContent: `### 1. Classification of System Models
- **Schematic Model**: A **2D chart** showing system elements and their linkages (e.g., Organization Chart, Blueprint, DFD).
- **Flow System Model**: Shows the directional flow of materials, energy, or data (e.g., PERT network, supply-chain flow).
- **Static System Model**: Represents one pair of relationships at a fixed point in time (e.g., Gantt chart, Break-even chart).
- **Dynamic System Model**: Approximates an ongoing, continuously changing system over time (e.g., real-time flight simulator, queueing simulation).

### 2. Data Flow Diagrams (DFD): Notations, Levels & Balancing Rules
Two famous notations are used in SAD textbooks:
- **Gane & Sarson Notation**: External Entity = Shaded Square; Process = Rounded Rectangle (with top ID bar); Data Store = Open-ended Rectangle (left box for ID); Data Flow = Arrow.
- **Yourdon / DeMarco Notation**: External Entity = Rectangle; Process = Circle (Bubble); Data Store = Two Parallel Horizontal Lines; Data Flow = Arrow.

**DFD Hierarchy (Functional Decomposition)**:
1. **Context Diagram (Level-0 DFD)**: Contains **exactly ONE Process** (numbered \`0\`, representing the entire system), all **External Entities**, and major input/output Data Flows. **NO Data Stores** are shown at Context level!
2. **Level-1 DFD**: Explodes Process \`0\` into 3–7 major subsystems (numbered \`1.0\`, \`2.0\`, \`3.0\`...) and introduces internal **Data Stores** (\`D1\`, \`D2\`...).
3. **Level-2 DFD**: Explodes a complex Level-1 process (e.g., \`2.0\`) into finer sub-processes (\`2.1\`, \`2.2\`, \`2.3\`...).

**Mandatory DFD Syntax & Balancing Rules (Exam Favorites!)**:
- **Balancing Rule**: Every data flow entering or leaving a parent process MUST match the net inputs and outputs of its child diagram (Conservation of Data Flows).
- **Illegal Connections**: NEVER draw a direct data flow between: (a) External Entity → External Entity, (b) External Entity → Data Store, or (c) Data Store → Data Store. **Every flow MUST start or end at a Process!**
- **Forbidden Anomalies**:
  - **Black Hole Process**: Has inputs only and NO outputs (data disappears!).
  - **Miracle (Spontaneous Generation) Process**: Has outputs only and NO inputs!
  - **Gray Hole Process**: Inputs are logically insufficient to produce the stated output.

### 3. Data Dictionary Standard Notation (DeMarco / BNF)
- \`=\` : "is composed of" / "is equivalent to"
- \`+\` : AND (concatenation / sequence of elements)
- \`[ A | B ]\` : EITHER A OR B (selection)
- \`{ X }\` : Repetition / Iteration (zero or more occurrences; e.g., \`1{Item}50\`)
- \`( Y )\` : Optional element (may or may not be present)
- \`* comment *\` : Explanatory comment
- \`@\` or underline : Key field (identifier)

Example: \`Order_Record = @Order_ID + Customer_Name + (GST_Number) + 1{Item_Line}20 + [Cash | UPI | Card]\`

### 4. Process Logic Specification Tools
Because DFDs show *data movement* (NOT *decision logic* or *loops*), analysts specify primitive process logic using three tools:
1. **Structured English**: Restricted subset of plain English using structured programming constructs (\`IF-THEN-ELSE\`, \`CASE\`, \`DO WHILE\`, \`REPEAT UNTIL\`) and Data Dictionary terms — readable by both users and coders.
2. **Decision Tables**: Four quadrants — Top-Left (**Condition Stub**), Top-Right (**Condition Entry**: Y/N), Bottom-Left (**Action Stub**), Bottom-Right (**Action Entry**: X/blank). With $n$ binary conditions, a complete table has $2^n$ rule columns (can be compressed via don't-care \`-\` dashes). Best for **checking completeness and detecting contradictions/redundancy**.
3. **Decision Trees**: Left-to-right graphical branching diagram (Square = Decision/Condition Node, Branches = Outcomes, Leaves = Actions). Easier for non-technical managers to read visually, though cumbersome when > 4–5 conditions exist.`,
    keyPoints: [
      'A Schematic Model is a 2D chart depicting system elements and their linkages.',
      'Context Diagram (Level-0 DFD) has exactly ONE process (0), External Entities, and NO Data Stores.',
      'Every Data Flow in a DFD MUST connect to a Process at least at one end (no Entity-to-Entity or Store-to-Store flows).',
      'Black Hole = inputs with no output; Miracle = output with no input; Balancing = parent flows must equal child diagram flows.',
      'Decision Tables guarantee mathematical completeness across 2^n binary condition combinations; Decision Trees give superior visual readability.',
    ],
    formulas: [
      {
        name: 'Decision Table Total Rules (Binary Conditions)',
        formula: 'Number of Rules = 2^n',
        variables: 'n = number of binary (Yes/No) conditions',
        derivationOrNote: 'Each binary condition doubles the combination space; for mixed multi-valued conditions, multiply their branch counts (c_1 × c_2 × ... × c_n).',
        example: '3 binary conditions => 2^3 = 8 rule columns before indifference compression.',
      },
    ],
    tables: [
      {
        title: 'DFD Symbols: Gane & Sarson vs Yourdon / DeMarco',
        headers: ['DFD Primitive', 'Meaning', 'Gane & Sarson Symbol', 'Yourdon / DeMarco Symbol'],
        rows: [
          ['External Entity', 'Source or sink of data outside system', 'Shaded Square', 'Rectangle'],
          ['Process', 'Transforms input data into output data', 'Rounded Rectangle (ID bar)', 'Circle (Bubble)'],
          ['Data Store', 'Data at rest (file / database table)', 'Open-Ended Rectangle', 'Two Parallel Horizontal Lines'],
          ['Data Flow', 'Data in motion between primitives', 'Labeled Directed Arrow', 'Labeled Directed Arrow'],
        ],
      },
      {
        title: 'Worked Decision Table: E-Commerce Discount Policy (n = 2 => 4 Rules)',
        headers: ['Conditions / Actions', 'Rule 1', 'Rule 2', 'Rule 3', 'Rule 4'],
        rows: [
          ['C1: Order Amount ≥ ₹2,000?', 'Y', 'Y', 'N', 'N'],
          ['C2: Prime / Loyalty Member?', 'Y', 'N', 'Y', 'N'],
          ['A1: Apply 20% Discount', 'X', '', '', ''],
          ['A2: Apply 10% Discount', '', 'X', '', ''],
          ['A3: Free Express Shipping', 'X', '', 'X', ''],
          ['A4: Standard Shipping & No Discount', '', '', '', 'X'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Structured English Specification for Order Discount Process',
        language: 'text',
        code: `PROCESS 2.1: Calculate_Order_Total
FOR EACH Item_Line IN Order_Record DO
    Subtotal = Subtotal + (Item_Qty * Unit_Price)
END FOR
IF Subtotal >= 2000 THEN
    IF Customer_Type = "Prime" THEN
        Discount = Subtotal * 0.20
        Shipping_Fee = 0
    ELSE
        Discount = Subtotal * 0.10
        Shipping_Fee = 50
    END IF
ELSE
    Discount = 0
    IF Customer_Type = "Prime" THEN
        Shipping_Fee = 0
    ELSE
        Shipping_Fee = 50
    END IF
END IF
Final_Amount = Subtotal - Discount + Shipping_Fee`,
        output: 'Deterministic business logic ready for coder implementation and user sign-off.',
        explanation:
          'Structured English uses uppercase keywords (IF/THEN/ELSE/FOR EACH) combined with exact Data Dictionary identifiers, eliminating the ambiguity of normal prose.',
      },
    ],
    diagrams: [
      {
        title: 'Context Diagram (Level-0) Exploded to Level-1 DFD (Library System)',
        caption: 'Notice Balancing: External inputs/outputs of Process 0 match net external flows of Level-1',
        ascii: `LEVEL-0 (CONTEXT DIAGRAM — 1 Process, NO Data Stores):
  +----------+  Book_Req   +---------------------+  Issue_Slip  +----------+
  |  STUDENT |------------>|   0. LIBRARY MGMT   |------------->|  STUDENT |
  +----------+             |       SYSTEM        |              +----------+
                           +----------+----------+
                                      | Overdue_Report
                                      v
                               +-------------+
                               |  LIBRARIAN  |
                               +-------------+

LEVEL-1 DFD (Exploded — Internal Processes & Data Stores):
  +----------+  Book_Req   +----------------+  Avail_Check  +================+
  |  STUDENT |------------>| 1.0 Check Book |<------------->| D1 | Books_DB  |
  +----------+             +-------+--------+               +================+
                                   | Valid_Req
                                   v
                           +----------------+  Update_Loan  +================+
  +----------+  Issue_Slip | 2.0 Issue Book |-------------->| D2 | Loans_DB  |
  |  STUDENT |<------------|                |               +========+=======+
  +----------+             +----------------+                        | Overdue_Data
                                                                     v
                           +----------------+ Overdue_Report +-------------+
                           | 3.0 Gen Report |--------------->|  LIBRARIAN  |
                           +----------------+                +-------------+`,
      },
      {
        title: 'Decision Tree Equivalent of Discount Policy',
        caption: 'Reads left-to-right; ideal for management presentations',
        ascii: `                     +-- Prime Member (Y) ---> [20% Discount + Free Shipping]
  Order >= ₹2,000 (Y)+
                     +-- Non-Prime (N) ------> [10% Discount + ₹50 Shipping]
[START]
                     +-- Prime Member (Y) ---> [0% Discount + Free Shipping]
  Order < ₹2,000  (N)+
                     +-- Non-Prime (N) ------> [0% Discount + ₹50 Shipping]`,
      },
    ],
    workedExamples: [
      {
        title: 'Data Dictionary & Decision Table Completeness Check',
        problem:
          'A university admission rule checks 3 binary criteria: (C1) Marks ≥ 60%, (C2) Entrance Cleared, (C3) Fee Paid. How many rules exist in the full Decision Table, and how do we compress them if Fee Paid = No ALWAYS results in "Hold Application"?',
        steps: [
          'Total binary combinations = 2^3 = 8 rules.',
          'Whenever C3 = N (4 rules: YYN, YNN, NYN, NNN), the action is identically "Hold Application" regardless of C1 and C2.',
          'Replace C1 and C2 with indifference dashes ("-") for C3 = N, collapsing those 4 columns into 1 single rule column.',
          'Remaining 4 columns handle C3 = Y with combinations (YY, YN, NY, NN) => compressed table has 5 clean, non-overlapping rules covering all 8 cases.',
        ],
        finalAnswer: '8 full rules; compresses cleanly to 5 rules with zero ambiguity.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Physical DFDs include implementation details (e.g., "Clerk Rajesh", "Oracle Table", "Printed Receipt"), whereas Logical DFDs focus strictly on business activities independent of technology.',
    ],
    commonMisconceptions: [
      'Drawing a DFD like a Flowchart with diamond decision branches and loops — WRONG! DFDs NEVER show control flow, execution sequence, or loops.',
      'Showing Data Stores on a Context (Level-0) DFD — WRONG! Data stores belong inside the system boundary and appear starting at Level-1.',
    ],
    examTips: [
      'PDF Question (ch11-q0025): "Which model is a 2D chart that shows system elements and their linkages?" → Schematic Model.',
      'Memorize Data Dictionary symbols: `{ }` = repetition, `( )` = optional, `[ | ]` = either-or choice, `+` = AND.',
    ],
    realWorldApplications: [
      'Banking core-system modernization and threat modeling (STRIDE) rely heavily on Level-0/Level-1 DFDs to pinpoint trust boundaries and data stores.',
    ],
    connectionsToOtherTopics: [
      'Complements ERD & Normalization (Topic 11-03-03) and Chapter 07 (Relational Database Design).',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: ['ch11-q0025'],
  },

  {
    subChapterId: '11-03',
    title: 'ERD & Normalization in SAD, Object-Behavioral Modeling, Test Suites & Analytical Models',
    summaryIntro:
      'While DFDs model data in motion, Entity-Relationship Diagrams (ERDs) and Normalization model data at rest, and State Transition Diagrams capture dynamic object behavior. This topic also unifies four targeted modeling concepts tested in original Chapter 11 PDF MCQs: Object-Behavioral Modeling steps, Test Suites, Formal OS Protection Models, and Chi-Square Correlation Analysis.',
    definitions: [
      {
        term: 'Entity-Relationship Diagram (ERD)',
        englishDefinition:
          'A conceptual data-modeling diagram that represents real-world objects (Entities), their descriptive properties (Attributes), and logical associations with cardinality constraints (Relationships).',
        hinglishExplanation:
          'DFD batata hai data kahan flow hota hai, jabki ERD batata hai database mein data kaise structured aur connected hoga — Entities (rectangles), Attributes (ovals), aur Relationships (diamonds) + cardinality (1:1, 1:N, M:N).',
      },
      {
        term: 'Object-Behavioral Model',
        englishDefinition:
          'A dynamic UML/OOA model indicating how software objects respond to external events by transitioning between states, constructed using Use-Cases, Sequence/Event diagrams, and State Transition Diagrams (STDs).',
        hinglishExplanation:
          'Behavioral model batata hai ki external events aane par system ka behaviour kaise badalta hai — iske liye analyst sabhi use-cases evaluate karta hai, State Transition Diagram banata hai, aur accuracy review karta hai.',
      },
      {
        term: 'Test Suite',
        englishDefinition:
          'A structured container holding a cohesive set of test cases grouped together to verify specific behaviors or modules and track execution status (Active, In Progress, Completed).',
        hinglishExplanation:
          'Test Suite test cases ka ek organized collection/container hota hai jise testers ek saath execute aur report karte hain.',
      },
      {
        term: 'Chi-Square (χ²) Test of Independence',
        englishDefinition:
          'A non-parametric statistical test used in data mining and analytical modeling to evaluate correlation (association) between two categorical/nominal attributes by comparing observed vs expected frequencies.',
        hinglishExplanation:
          'Data mining mein do categorical attributes (jaise Gender aur Preferred Product) ke beech correlation hai ya nahi, yeh check karne ke liye Chi-Square (χ²) test use hota hai.',
      },
    ],
    detailedContent: `### 1. ERD & Normalization inside System Analysis and Design
In Logical Database Design during SAD:
1. **Identify Entities** (nouns in SRS, e.g., \`Student\`, \`Course\`, \`Enrollment\`), **Primary Keys**, and **Relationships** (\`1:1\`, \`1:N\`, \`M:N\` — resolve every \`M:N\` relationship using an associative/junction entity).
2. **Apply Normalization** to eliminate Insertion, Update, and Deletion anomalies:
   - **1NF**: Atomic (indivisible) attribute values; no repeating groups.
   - **2NF**: In 1NF + no **Partial Dependency** (every non-key attribute depends on the *entire* composite primary key).
   - **3NF**: In 2NF + no **Transitive Dependency** (non-key attribute cannot determine another non-key attribute).
   - **BCNF**: Every determinant is a candidate key.
3. **Cross-Check with DFD**: Every **Data Store** in the Level-1 DFD must correspond to one or more normalized entities in the ERD!

### 2. Building an Object-Behavioral Model (Roger Pressman Steps)
Per Roger Pressman (directly tested in UGC NET CS 2020), an analyst constructs an Object-Behavioral Model by performing these exact core steps:
1. **Evaluate all Use-Cases** to fully understand the sequence of interactions within the system.
2. **Identify Events** that drive the interaction sequence and understand how events relate to specific objects.
3. **Create a Sequence Diagram** for each use-case.
4. **Build a State Transition Diagram (STD)** for the system (and individual active classes).
5. **Review the Object-Behavioral Model** to verify accuracy and consistency.

### 3. Formal Model of Protection in Operating Systems
In secure systems design, a **Formal Model of Protection** (such as the **Access Matrix Model** by Lampson, Harrison-Ruzzo-Ullman / HRU, or Take-Grant model) provides a **mathematical framework for analyzing resource allocation and access rights** (subjects, objects, and permitted operations like read/write/execute). Its purpose is provable security verification — NOT UI guidelines, CPU scheduling, or memory speedups.

### 4. Test Suites & Verification Artifacts
A **Test Suite** consists of a **set of test cases** (each test case specifying Test ID, Preconditions, Input Data, Expected Output, Actual Output, and Pass/Fail status). Test suites are organized by scope (e.g., Smoke Suite, Regression Suite, Acceptance Suite).

### 5. Chi-Square ($\chi^2$) Correlation Analysis in Data Modeling / Mining
When analysts profile historical datasets during BI/DW modeling, numeric correlation uses Pearson's $r$, while **categorical (nominal) attribute correlation** uses the **Chi-Square ($\chi^2$) test**:
- High $\chi^2$ value (exceeding the critical threshold at degrees of freedom $df = (r-1)(c-1)$) rejects the null hypothesis of independence, proving the two attributes are **statistically correlated**.`,
    keyPoints: [
      'Every DFD Data Store maps to normalized ERD entities (1NF eliminates repeating groups, 2NF partial dependencies, 3NF transitive dependencies).',
      'Object-Behavioral Modeling core steps: Evaluate all use-cases, Build State Transition Diagram (STD), Review for accuracy & consistency.',
      'A Test Suite is a container consisting of a set of test cases (NOT defect cases or nest cases).',
      'A Formal Model of Protection in an OS provides a mathematical framework for analyzing resource allocation and access control.',
      'In data mining, the Chi-Square (χ²) test is used for Correlation Analysis of categorical attributes.',
    ],
    formulas: [
      {
        name: 'Chi-Square (χ²) Statistic for Correlation Analysis',
        formula: 'χ² = Σ [ (O_ij − E_ij)² / E_ij ]   where   E_ij = (RowTotal_i × ColTotal_j) / N',
        variables: 'O_ij = Observed count, E_ij = Expected count, N = Total samples, df = (r−1)(c−1)',
        derivationOrNote: 'Tests statistical independence between two nominal attributes in a contingency table.',
        example: 'If χ² > critical value at α = 0.05, attributes are correlated.',
      },
    ],
    tables: [
      {
        title: 'Complimentary Views in System Modeling',
        headers: ['Model Perspective', 'Primary Diagram / Tool', 'Core Question Answered'],
        rows: [
          ['Process / Functional Model', 'Data Flow Diagram (DFD)', 'How does data flow and get transformed?'],
          ['Data / Structural Model', 'ERD + Normalized Relations', 'How is persistent data structured and linked?'],
          ['Object-Behavioral Model', 'Use-Cases + State Transition Diagram', 'How does the system react to external events over time?'],
          ['Formal Protection Model', 'Access Matrix (Subjects × Objects)', 'Which principals may legally access which resources?'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'State Transition Diagram (Order Object Behavioral Model)',
        caption: 'Events trigger transitions between discrete lifecycle states',
        ascii: `  (●)---[placeOrder]--->[ PENDING ]---[paymentOK]--->[ CONFIRMED ]---[dispatch]--->[ SHIPPED ]
                             |                             |                            |
                        [cancelReq]                   [cancelReq]                  [deliver]
                             v                             v                            v
                        [ CANCELLED ]<---------------------+                       [ DELIVERED ]-->(◎)`,
      },
    ],
    workedExamples: [
      {
        title: 'Chi-Square (χ²) Calculation for Two Categorical Attributes',
        problem:
          'Out of 100 users surveyed, 40 prefer Dark Mode & Mobile, 10 prefer Light Mode & Mobile, 20 prefer Dark Mode & Desktop, and 30 prefer Light Mode & Desktop. Compute χ².',
        steps: [
          'Row totals: Mobile = 50, Desktop = 50. Column totals: Dark = 60, Light = 40. Total N = 100.',
          'Expected frequencies E_ij = (Row × Col) / 100: Mobile-Dark = 30, Mobile-Light = 20, Desktop-Dark = 30, Desktop-Light = 20.',
          'Compute (O − E)² / E for each cell: (40−30)²/30 = 3.33; (10−20)²/20 = 5.00; (20−30)²/30 = 3.33; (30−20)²/20 = 5.00.',
          'Sum χ² = 3.33 + 5.00 + 3.33 + 5.00 = 16.67 (df = (2−1)(2−1) = 1; critical value at α=0.05 is 3.84).',
        ],
        finalAnswer: 'χ² = 16.67 > 3.84 => Strong correlation between Device Type and Theme Preference!',
      },
    ],
    exceptionsAndSpecialCases: [
      'Chi-square is strictly for categorical/nominal frequency counts; never feed raw continuous averages directly without discretization/binning.',
    ],
    commonMisconceptions: [
      'Thinking Test Suite = set of defect cases — FALSE! A Test Suite is a set of TEST CASES; defects are logged separately in a Defect/Bug Tracker.',
    ],
    examTips: [
      'UGC NET 2023 (ch11-q0027): Test suite consists of → Set of test cases.',
      'UGC NET 2020 (ch11-q0028): Object-behavioral model steps → (A) Evaluate all use-cases, (B) Build state transition diagram, (C) Review object behavior model.',
      'Bihar STET 2023 (ch11-q0029): Formal model of protection in OS → Mathematical framework for analyzing resource allocation.',
      'RPSC 2016 (ch11-q0030): Chi-square (χ²) test in data mining → Correlation analysis.',
    ],
    realWorldApplications: [
      'UML State Machines drive embedded ATM controllers, e-commerce order engines, and telecom call-state processors.',
    ],
    connectionsToOtherTopics: [
      'Connects to Database Normalization (Chapter 07), OS Protection & Access Control (Chapter 06 & Chapter 12-06), and Testing (Topic 11-05-01).',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: ['ch11-q0027', 'ch11-q0028', 'ch11-q0029', 'ch11-q0030'],
  },

  // =========================================================================
  // SUBCHAPTER 11-04: DEVELOPMENT OF IMS, IMPLEMENTATION (10 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '11-04',
    title: 'Information Management Systems (TPS/MIS/DSS/ESS/ERP), System Conversion & Mobile Implementation',
    summaryIntro:
      'Deploying a system into live organizational operations requires understanding the Information Systems hierarchy (TPS, MIS, DSS, ESS, ERP), choosing the safest System Conversion/Cutover strategy (Direct, Parallel, Phased, Pilot), executing participative RAD/JAD development, managing organizational change, and addressing OS memory and mobile network implementation mechanisms.',
    definitions: [
      {
        term: 'Management Information System (MIS)',
        englishDefinition:
          'An integrated computer-based system that aggregates routine transaction data from TPS to produce scheduled summary and exception reports assisting middle managers in structured planning and control.',
        hinglishExplanation:
          'MIS middle-level managers ke liye hota hai — yeh rozmarra ke TPS data ko summarize karke weekly/monthly reports (jaise sales summary, inventory shortage) deta hai taaki routine decisions liye ja sakein.',
      },
      {
        term: 'System Conversion (Cutover)',
        englishDefinition:
          'The operational process of transitioning an organization from a legacy (old) information system to a newly developed system using Direct, Parallel, Phased, or Pilot changeover strategies.',
        hinglishExplanation:
          'Purane system ko band karke naye system ko live laane ke tarike ko System Conversion ya Cutover kehte hain — iske 4 standard strategies hain: Direct (ekdum switch), Parallel (dono ek saath), Phased (module-by-module), aur Pilot (pehle ek branch mein).',
      },
      {
        term: 'Handoff (Handover) Management',
        englishDefinition:
          'The mobility management task in cellular/mobile networks that seamlessly transfers an active voice or data connection from one base station (cell) to another as a mobile node moves across cell boundaries.',
        hinglishExplanation:
          'Jab aap chalti gaadi mein phone par baat kar rahe hote hain aur ek mobile tower (cell) se dusre cell mein jaate hain, to call cut hone se bachakar connectivity maintain karne ka kaam Handoff Management karta hai.',
      },
      {
        term: 'Location Management (Mobile Networks)',
        englishDefinition:
          'A mobility management scheme that tracks mobile users across cells via two fundamental operations: Search (Paging) to locate a node for incoming calls, and Register/Update when the node changes location areas.',
        hinglishExplanation:
          'Mobile network ko pata rakhna hota hai ki aapka phone kis area mein hai — Location Management do kaam karta hai: (1) Search (incoming call par phone dhoondhna) aur (2) Register/Update (naya area enter karte hi location update karna).',
      },
    ],
    detailedContent: `### 1. The Organizational Information Systems Pyramid
Different management tiers demand different information systems:
1. **TPS (Transaction Processing System)** — *Operational Level*: Records high-volume daily business events (ATM, POS billing, payroll, airline reservation). Emphasizes speed, accuracy, and ACID reliability.
2. **MIS (Management Information System)** — *Middle Management*: Consumes TPS data to generate periodic, scheduled, and exception reports for **structured decisions** (e.g., monthly regional budget variance).
3. **DSS (Decision Support System)** — *Middle/Senior Management & Analysts*: Interactive system combining data models, OLAP, and **"What-If" / Goal-Seeking / Sensitivity Analysis** for **semi-structured decisions** (e.g., optimal warehouse siting).
4. **ESS / EIS (Executive Support / Information System)** — *Top Strategic Executives*: High-level graphical dashboards blending internal KPIs with external competitor/economic trends for **unstructured long-term strategic decisions**.
5. **ERP (Enterprise Resource Planning)** — *Cross-Functional Backbone*: Integrates Finance, HR, Manufacturing, Supply Chain, and CRM onto a **single unified database** (e.g., SAP, Oracle ERP).
6. **Expert Systems (ES)** — *Knowledge Level*: Captures specialist domain heuristics in a Knowledge Base + Inference Engine to diagnose and recommend alternatives.

### 2. Participative Development: RAD vs JAD
- **RAD (Rapid Application Development)** is a complete system-development methodology emphasizing **participative development among system owners, users, designers, and builders** by uniting structured techniques, prototyping, CASE tools, and JAD workshops to build working systems rapidly.
- **JAD (Joint Application Development)** is the collaborative workshop technique frequently embedded inside RAD and SAD requirements sessions.

### 3. System Conversion (Cutover) Strategies
Choosing how to switch from the Old System to the New System balances **Cost** against **Business Risk**:
1. **Direct Conversion (Plunge / Cold Turkey)**: Shut off old system on Friday, start new system on Monday. *Lowest cost, HIGHEST risk* — no fallback if a catastrophic bug strikes! Suitable only for small, non-critical systems.
2. **Parallel Conversion**: Run BOTH old and new systems simultaneously on identical inputs and compare outputs until confident. *Lowest risk (safest), HIGHEST cost* (double staffing/processing). Mandatory for mission-critical banking/payroll systems.
3. **Phased (Modular) Conversion**: Introduce the new system one functional module at a time (e.g., Inventory first → Billing → Accounting). *Moderate risk, moderate cost*, requires temporary bridges/interfaces between old and new modules.
4. **Pilot Conversion**: Deploy the COMPLETE new system at a single test branch/department first; iron out bugs, then roll out enterprise-wide. *Low localized risk, economical* — ideal for multi-branch banks or retail chains.

### 4. User Training, Change Management & Post-Implementation Review (PIR)
- **Training**: Role-specific hands-on training (operators, end-users, admins) using sandboxes, manuals, and e-learning before go-live.
- **Change Management (Kurt Lewin's 3-Step Model)**: **Unfreeze** (build awareness & overcome inertia) → **Change / Move** (train, communicate, deploy) → **Refreeze** (anchor new workflows into SOPs & reward structures).
- **Post-Implementation Review (PIR)**: Conducted 3–6 months after cutover to verify whether promised ROI, response times, user satisfaction, and security objectives were actually met.

### 5. Operating System & Mobile System Implementation Nuances (PDF MCQs)
- **OS Memory Management**: **Paging** (fixed-size frames/pages) and **Segmentation** (variable logical segments) are legitimate memory management *techniques*. **Fragmentation** (Internal or External wasted memory gaps) is a *problem/drawback*, NOT a memory management technique!
- **Mobile Information Systems**: Two pillars of **Mobility Management**:
  1. **Handoff (Handover) Management**: Preserves an active session/connectivity while moving cell-to-cell (Hard Handoff = break-before-make; Soft Handoff = make-before-break).
  2. **Location Management**: Consists of exactly two operations — **Search (Paging)** and **Register/Update** (using HLR Home Location Register & VLR Visitor Location Register).`,
    keyPoints: [
      'IS Pyramid bottom-to-top: TPS (Operational) -> MIS (Routine reports) -> DSS (What-If semi-structured) -> ESS (Strategic dashboards); ERP integrates all functions.',
      'Conversion strategies: Direct (cheapest, riskiest), Parallel (safest, costliest), Phased (module-by-module), Pilot (one branch/site first).',
      'RAD emphasizes participative development among system owners, users, designers, and builders.',
      'Paging & Segmentation are OS memory management techniques; Fragmentation is a memory problem, NOT a technique!',
      'Handoff Management preserves cell-to-cell connectivity; Location Management = Search + Register/Update.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Comparison of Information Management Systems (TPS, MIS, DSS, ESS, ERP)',
        headers: ['System', 'Management Level', 'Decision Type', 'Primary Input', 'Primary Output'],
        rows: [
          ['TPS', 'Operational', 'Highly Structured', 'Daily transactions', 'Receipts, ledgers, bills'],
          ['MIS', 'Middle Management', 'Structured', 'Summarized TPS data', 'Scheduled & exception reports'],
          ['DSS', 'Middle / Analysts', 'Semi-Structured', 'Internal + models', 'What-If projections, simulations'],
          ['ESS / EIS', 'Top Executive', 'Unstructured', 'Internal KPIs + External', 'Strategic executive dashboards'],
          ['ERP', 'Enterprise-Wide', 'Cross-functional', 'Unified org database', 'Synchronized Finance/HR/SCM ops'],
        ],
      },
      {
        title: 'System Conversion (Cutover) Strategies Compared',
        headers: ['Strategy', 'How It Works', 'Cost', 'Risk', 'Best Use Case'],
        rows: [
          ['Direct (Plunge)', 'Old OFF, New ON immediately', 'Lowest', 'Highest', 'Small, non-critical apps'],
          ['Parallel', 'Old & New run together simultaneously', 'Highest', 'Lowest', 'Core banking, payroll, defense'],
          ['Phased', 'Roll out module-by-module over time', 'Moderate', 'Moderate', 'Large modular ERP migrations'],
          ['Pilot', 'Full new system at 1 test branch first', 'Low–Mod', 'Low (localized)', 'Multi-branch retail / bank chains'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Organizational Information Systems Pyramid',
        caption: 'Information becomes more summarized and strategic moving upward',
        ascii: `                      /\\
                     /  \\        ESS (Strategic / Unstructured)
                    /----\\
                   /  DSS \\      DSS (Tactical / Semi-Structured / What-If)
                  /--------\\
                 /    MIS   \\    MIS (Middle Mgmt / Routine & Exception Reports)
                /------------\\
               /     TPS      \\  TPS (Operational / Daily High-Volume Transactions)
              /________________\\
              [====== ERP ======]  (Unified Cross-Departmental Backbone)`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'A Hybrid Pilot-Parallel conversion is sometimes used in banks: run Parallel ONLY inside one Pilot branch before phased rollout to remaining branches.',
    ],
    commonMisconceptions: [
      'Listing Fragmentation as an OS memory management technique — FALSE! Paging and Segmentation are techniques; Fragmentation is a memory waste phenomenon.',
      'Confusing Handoff Management with Location Management: Handoff maintains an ACTIVE call across cells; Location Management tracks IDLE/roaming devices via Search & Register/Update.',
    ],
    examTips: [
      'BPSC 2024 (ch11-q0037): NOT a memory management technique → Fragmentation.',
      'LT Grade CS 2018 (ch11-q0038): Participative development among system owners, users, designers, and builders → RAD.',
      'RPSC 2016 (ch11-q0039 & q0040): Cell-to-cell connectivity = Handoff Management; Location Management two operations = Search and Register/Update.',
    ],
    realWorldApplications: [
      'Core Banking Migrations (e.g., SBI Finacle rollouts) use Pilot + Parallel conversion to avoid freezing millions of customer accounts.',
    ],
    connectionsToOtherTopics: [
      'Connects to Operating Systems Memory Management (Chapter 06) and Mobile/Wireless Security (Chapter 12-02).',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: ['ch11-q0037', 'ch11-q0038', 'ch11-q0039', 'ch11-q0040'],
  },

  {
    subChapterId: '11-04',
    title: 'Requirements Management, Software Configuration Management (SCM), Cleanroom Engineering & Maintenance',
    summaryIntro:
      'Sustaining an Information Management System across years of evolution requires rigorous engineering governance. This topic covers Requirements Management Plans, Software Configuration Management (SCM), Schedule/Budget Risk Mitigation, Cleanroom Software Engineering, and the four categories of Software Maintenance.',
    definitions: [
      {
        term: 'Requirements Management Plan (RMP)',
        englishDefinition:
          'A component of the Project Management Plan that defines how requirements will be analyzed, documented, prioritized, tracked, managed, and reported throughout the project lifecycle.',
        hinglishExplanation:
          'Requirements Management Plan (RMP) batata hai ki project mein requirements ko kaise collect, analyze, document, track aur manage kiya jayega (jabki individual requirement mapping Requirements Traceability Matrix / RTM mein hoti hai).',
      },
      {
        term: 'Software Configuration Management (SCM)',
        englishDefinition:
          'The disciplined umbrella activity of systematically identifying, controlling, tracking, and auditing changes to software configuration items (source code, specifications, documentation, test suites) across baselines and versions.',
        hinglishExplanation:
          'SCM software mein hone wale har change aur version ko track aur control karne ka discipline hai (jaise Git, Change Control Board) — taaki team ke alag-alag developers ek dusre ka code overwrite na karein.',
      },
      {
        term: 'Cleanroom Software Engineering',
        englishDefinition:
          'A formal, defect-prevention software engineering philosophy (pioneered by Harlan Mills at IBM) emphasizing mathematical specification, static verification, and statistical usage testing instead of traditional trial-and-error debugging.',
        hinglishExplanation:
          'Cleanroom approach ka motto hai "bugs ko baad mein dhoondhne ke bajay shuru se hi aane mat do" — isme Formal Specification, Static Verification (mathematical proofs), aur Statistical Testing hoti hai; Dynamic Verification (traditional debugging) iska hissa NAHI hai.',
      },
    ],
    detailedContent: `### 1. Requirements Management Plan (RMP) vs Requirements Traceability Matrix (RTM)
- **Requirements Management Plan (RMP)**: Describes **how requirements activities will be planned, analyzed, documented, tracked, and reported** (process governance).
- **Requirements Traceability Matrix (RTM)**: A table linking each specific requirement forward/backward to business objectives, WBS deliverables, design modules, and test cases.

### 2. Software Configuration Management (SCM) & Repository Hygiene
SCM comprises four core activities:
1. **Configuration Identification**: Naming and baselining Software Configuration Items (SCIs).
2. **Change Control**: Formal Change Requests (CRs), impact analysis, and Change Control Board (CCB) approval.
3. **Version Control**: Tracking revisions and branches across releases.
4. **Configuration Auditing & Status Accounting**: Verifying baseline completeness and logging who changed what and when.
- **What SHOULD be committed to a Source Control Repository (Git/SVN)?**
  - **YES**: **Source Code files** and **Documentation files** (plus build scripts, config templates, test scripts).
  - **NO**: Compiled **Output files** (\`.exe\`, \`.class\`, \`.o\`, \`dist/\`) and **Automatically Generated files** (build artifacts, logs, \`node_modules/\`), because they bloat repositories and cause merge conflicts!
- **Scope Note (Exam Nuance)**: Standard textbook SCM governs software source code, documentation changes, and software version baselines — it is NOT concerned with choosing physical hardware for an application. *(Note: In the ISRO 2016 PDF exam key for ch11-q0032, check the exact option wording carefully — textbook SCM explicitly covers code, docs, and versions, whereas hardware selection is outside software CM!)*

### 3. Risk Management for Unrealistic Schedules & Budgets
Barry Boehm's top schedule/budget risk mitigation techniques include:
- **Detailed multi-source cost and schedule estimation** (e.g., combining COCOMO, Function Points, and expert judgment);
- **Design-to-cost** (scoping features to fit fixed budget ceilings);
- **Incremental development** (shipping high-value core modules early);
- **Requirements scrubbing** and **Software reuse**.
- **Trap**: **Information Hiding** (David Parnas) is a *modular design principle* (encapsulating internal data structures inside modules), NOT a schedule/budget risk-management technique!

### 4. Cleanroom Software Engineering — The 5 Key Strategies
Built on **defect prevention** rather than defect removal, Cleanroom relies on **5 key strategies**:
1. **Formal Specification** (Box Structure Specification: Black Box, State Box, Clear Box).
2. **Incremental Development** (certified increments integrated continuously).
3. **Structured Programming** (strictly sequence, selection, iteration — no unstructured \`goto\`).
4. **Static Verification** (rigorous mathematical correctness proofs & team inspections — NO informal unit execution!).
5. **Statistical Testing of the System** (testing based on operational usage profiles to certify Mean Time To Failure / MTTF).
- **Exam Alert**: **Dynamic Verification** is explicitly **NOT** a key strategy of the Cleanroom approach!

### 5. The Four Categories of Software Maintenance (ISO/IEC 14764)
Maintenance consumes 60–80% of total software cost and is classified into four types:
1. **Corrective Maintenance (~20%)**: Fixing residual bugs, defects, and runtime failures discovered after deployment.
2. **Adaptive Maintenance (~25%)**: Modifying software to keep working in a changed external environment (new OS version, cloud migration, new GST/tax law, new hardware).
3. **Perfective Maintenance (~50% — Largest Share!)**: Enhancing existing functionality, improving performance, usability, or **modifying software by restructuring / refactoring** to meet evolving user needs.
4. **Preventive Maintenance (~5%)**: Proactively re-engineering, updating documentation, or patching latent design weaknesses to **prevent future problems** before they happen.`,
    keyPoints: [
      'Requirements Management Plan describes how requirements activities are analyzed, documented, tracked, and reported.',
      'Commit ONLY Code files and Documentation files to SCM/VCS repositories — NEVER compiled outputs or auto-generated files.',
      'Information Hiding is a modular design principle, NOT a risk-management technique for unrealistic schedules/budgets.',
      'Cleanroom 5 strategies: Formal specification, Incremental development, Structured programming, Static verification, Statistical testing — NOT Dynamic verification!',
      'Four maintenance types: Corrective (fix bugs), Adaptive (new environment), Perfective (enhance/restructure — largest share), Preventive (prevent future faults).',
    ],
    formulas: [],
    tables: [
      {
        title: 'Four Types of Software Maintenance',
        headers: ['Type', 'Trigger / Purpose', 'Approx. Effort Share', 'Concrete Example'],
        rows: [
          ['Corrective', 'Fix operational bugs & crashes', '~20%', 'Patching a divide-by-zero crash in billing'],
          ['Adaptive', 'Adapt to changed OS, hardware, or laws', '~25%', 'Updating app for Windows 11 or new GST slab'],
          ['Perfective', 'Add features, optimize speed, restructure code', '~50% (Largest)', 'Restructuring modules & adding dark mode'],
          ['Preventive', 'Prevent future failures & software aging', '~5%', 'Re-engineering legacy Y2K/Year-2038 date fields'],
        ],
      },
      {
        title: 'SCM Repository Commit Rules',
        headers: ['Artifact Type', 'Commit to Source Control?', 'Reason'],
        rows: [
          ['Source Code Files (.js, .py, .c)', 'YES', 'Primary versioned intellectual asset'],
          ['Documentation Files (.md, SRS)', 'YES', 'Tracks specification history alongside code'],
          ['Compiled Output Files (.exe, .o)', 'NO', 'Reproducible from source; causes binary conflicts'],
          ['Auto-Generated Files (logs, caches)', 'NO', 'Noise and bloated repository history'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Note on Restructuring: In UGC NET CS 2020 (ch11-q0036), "Modifying the software by restructuring" is keyed as Perfective Maintenance (improving maintainability/structure; some textbooks also associate preventive re-engineering with restructuring when aimed strictly at preventing future failure).',
    ],
    commonMisconceptions: [
      'Thinking Cleanroom uses heavy Dynamic Verification — FALSE! Cleanroom replaces traditional dynamic unit debugging with Static Mathematical Verification + Statistical System Testing.',
      'Thinking Corrective maintenance takes the biggest budget — FALSE! Perfective maintenance (new user enhancements & restructuring) accounts for ~50% of all maintenance effort.',
    ],
    examTips: [
      'UGC NET 2014 (ch11-q0033): NOT a schedule/budget risk management technique → Information hiding.',
      'UGC NET 2018 (ch11-q0034): NOT a Cleanroom strategy → Dynamic verification.',
      'UGC NET 2020 (ch11-q0035): Commit to SCM repository → Code files (A) and Documentation files (B) ONLY.',
      'UGC NET 2020 (ch11-q0036): Modifying software by restructuring → Perfective maintenance.',
      'PDF (ch11-q0031): Included in Requirements Management Plan → Describes how requirements activities are managed/tracked.',
    ],
    realWorldApplications: [
      'Git + GitHub Pull Requests + `.gitignore` (excluding build outputs) implement modern SCM, while IBM’s Space Shuttle flight software pioneered Cleanroom zero-defect verification.',
    ],
    connectionsToOtherTopics: [
      'Cleanroom Static Verification contrasts directly with Dynamic Software Testing in Subchapter 11-05.',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: ['ch11-q0031', 'ch11-q0032', 'ch11-q0033', 'ch11-q0034', 'ch11-q0035', 'ch11-q0036'],
  },

  // =========================================================================
  // SUBCHAPTER 11-05: TESTING AND SECURITY ASPECTS (19 Original PDF MCQs)
  // =========================================================================
  {
    subChapterId: '11-05',
    title: 'Software Testing Levels, Verification vs Validation, Black-Box & White-Box Techniques',
    summaryIntro:
      'Testing is the highest-frequency topic in Chapter 11 (19 original PDF MCQs across BPSC, UGC NET, ISRO, UPSC, RPSC, and CGPSC). This comprehensive guide masters Verification vs Validation, the exact testing order, Black-Box (Behavioral) vs White-Box (Structural) techniques, Integration strategies (Big-Bang, Top-Down, Bottom-Up, Sandwich), Alpha/Beta Acceptance Testing, Mutation, Regression, Usability, Ad-Hoc, and Gorilla testing.',
    definitions: [
      {
        term: 'Verification vs Validation (Barry Boehm)',
        englishDefinition:
          'Verification checks whether the software is built right (static conformance to specifications: reviews, walkthroughs, inspections); Validation checks whether the right software is built (dynamic execution testing against real user needs).',
        hinglishExplanation:
          'Golden mantra yaad rakho: Verification = "Are we building the product RIGHT?" (specs ke hisaab se sahi bana rahe hain?); Validation = "Are we building the RIGHT product?" (kya user ko sach mein yahi chahiye tha?).',
      },
      {
        term: 'Black-Box Testing (Behavioral / Closed-Box / Specification-Based)',
        englishDefinition:
          'A dynamic testing approach that validates software functional requirements strictly from external inputs and expected outputs without inspecting internal source code or control structures.',
        hinglishExplanation:
          'Black-Box (Behavioral) testing mein tester ko code ke andar kya likha hai isse koi matlab nahi hota — woh sirf input deta hai aur check karta hai ki output functional requirement ke mutabik aaya ya nahi.',
      },
      {
        term: 'White-Box Testing (Clear-Box / Glass-Box / Structural)',
        englishDefinition:
          'A testing approach requiring full visibility into internal source code, control flow, loops, and data paths to achieve code coverage and derive logical complexity measures.',
        hinglishExplanation:
          'White-Box (Glass-Box / Structural) testing mein tester poora source code dekh kar andar ke har branch, loop, aur independent execution path (Basis Path Testing) ko test karta hai.',
      },
      {
        term: 'Mutation Testing',
        englishDefinition:
          'A white-box fault-simulation technique that deliberately injects small syntactic defects (mutants) into source code to evaluate how effectively an existing test suite detects errors.',
        hinglishExplanation:
          'Mutation testing "tests ko test karne" ka tarika hai: code mein jaan-boojh kar chhoti galtiyan (fault simulation / mutants) daali jaati hain — agar test suite unhe pakad le (kill the mutant), to test suite strong hai!',
      },
      {
        term: 'Regression Testing',
        englishDefinition:
          'Selective re-execution of previously passed test cases after code modifications, bug fixes, or enhancements to confirm that existing functionality has not been inadvertently broken.',
        hinglishExplanation:
          'Naya code add karne ya purana bug fix karne ke baad yeh ensure karna ki purana chalta hua feature kharab na ho gaya ho — isi re-testing ko Regression Testing kehte hain.',
      },
    ],
    detailedContent: `### 1. Verification vs Validation & Exact Testing Lifecycle Order
- **Verification** (Static, no code execution): Walkthroughs, Inspections, Desk-checking, Formal proofs — *"Are we building the product right?"*
- **Validation** (Dynamic, executes code): Unit, Integration, System, Acceptance testing — *"Are we building the right product?"*
- **Standard Chronological Order of Testing Processes** (UPSC SSO exam exact sequence):
  **Verification (Reviews) → Unit Testing → Integration Testing → System Testing → Acceptance Testing**
- *(Note: "Proper testing" is NOT a recognized software testing type!)*

### 2. The Four Core Levels of Software Testing
1. **Unit Testing**: Tests individual functions, classes, or modules in isolation (usually White-Box, done by developers).
2. **Integration Testing**: Tests interfaces and data exchange between combined modules using four approaches:
   - **Top-Down Integration**: Starts from top-level main module downward; uses **Stubs** (dummy lower-level modules).
   - **Bottom-Up Integration**: Starts from lowest-level utility modules upward; uses **Drivers** (dummy calling modules).
   - **Sandwich (Hybrid) Integration**: Combines Top-Down and Bottom-Up meeting at a middle target layer.
   - **Big-Bang Integration**: Combines and tests **all modules together at once as a complete system** (simple for small systems, nightmare for defect localization in large ones!).
3. **System Testing**: Validates the fully integrated hardware-software system end-to-end against SRS (functional + non-functional: Performance, Load, Stress, Security, Recovery, Compatibility).
4. **Acceptance Testing (UAT)**: Final validation deciding whether the customer accepts delivery. Its two famous forms are **Alpha** and **Beta** testing:
   - **Alpha Testing**: Performed at the **Developer's end** (in-house, controlled environment) by internal QA/testers (sometimes invited users watched by developers) to catch major bugs before external release.
   - **Beta Testing**: Performed at **one or more Customer / End-User sites** in a real-world production-like environment without developer presence — the **final testing before commercial release**.

### 3. Black-Box (Behavioral) vs White-Box (Structural) Techniques
**Black-Box (Behavioral / Closed-Box / Data-Driven / Functional) Techniques**:
- Focuses strictly on **Functional Requirements** (internal code NOT required; systematic — NEVER "only by trial and error"!).
- Key Methods (UGC NET 2020 exact classification!):
  1. **Equivalence Class Partitioning (ECP)**
  2. **Boundary Value Analysis (BVA)**
  3. **Graph-Based Testing Methods** (modeling objects & relationships)
  4. **Cause-Effect Graphing** & **Decision Table Testing**
  5. **Orthogonal Array Testing**

**White-Box (Clear-Box / Glass-Box / Structural) Techniques**:
- Requires source code access (typically begins once programming/coding is written; *see exam-key note below on ch11-q0049*).
- Key Methods:
  1. **Basis Path Testing (Tom McCabe)**: Derives a **logical complexity measure** called **Cyclomatic Complexity $V(G)$**, giving the exact upper bound on linearly independent execution paths (minimum test cases for 100% branch coverage).
  2. **Control Structure Testing**: Condition testing, **Data Flow Testing** (def-use chains), and **Loop Testing** (simple, nested, concatenated, unstructured loops).
  3. **Mutation Testing**: Uses **fault simulation** to grade test suite quality.

### 4. Specialized Testing Types Tested in Original PDF MCQs
- **Regression Testing**: Re-runs existing tests after code edits to ensure old code still works.
- **Usability Testing**: Also called **User Experience (UX) Testing** — evaluates UI clarity, ease of learning, navigation, and user satisfaction with real users.
- **Ad-Hoc Testing**: Informal, **random testing** conducted without documentation or formal test design techniques (also called Random or Monkey Testing) to catch unexpected loopholes.
- **Gorilla Testing**: Intensive, repeated, exhaustive hammering of **one particular module or feature** to check robustness under heavy focus.
- **Smoke Testing (Build Verification Testing)**: Shallow, wide sanity check verifying a new build doesn't crash on startup before deeper testing begins.`,
    keyPoints: [
      'Verification = "Built right?" (static conformance); Validation = "Right software built?" (dynamic user fitness).',
      'Exact test process sequence: Verification -> Unit -> Integration -> System -> Acceptance.',
      'Alpha & Beta are forms of Acceptance Testing: Alpha = Developer’s end (in-house); Beta = Customer/End-User site (final test before commercial release).',
      'Black-Box (Behavioral) = ECP, BVA, Graph-Based Testing (focuses on Functional Requirements; NOT trial-and-error); White-Box (Structural) = Basis Path, Data Flow, Loop Testing.',
      'Basis Path Testing derives logical complexity (Cyclomatic Complexity V(G)); Mutation Testing uses fault simulation.',
      'Big-Bang = all modules integrated & tested together; Usability = UX testing; Ad-hoc = random undocumented; Gorilla = heavy testing of ONE module; Regression = old code still works after changes.',
    ],
    formulas: [
      {
        name: 'McCabe’s Cyclomatic Complexity V(G) (Basis Path Testing)',
        formula: 'V(G) = E − N + 2   =   P + 1   =   R',
        variables: 'E = Edges, N = Nodes, P = Predicate (decision) nodes, R = Enclosed + Outer Regions in Control Flow Graph',
        derivationOrNote: 'Measures logical complexity and specifies the exact number of linearly independent paths (minimum basis test cases).',
        example: 'A function with 3 if-decisions (P = 3) has V(G) = 3 + 1 = 4 independent paths.',
      },
      {
        name: 'Mutation Score (Mutation Testing)',
        formula: 'Mutation Score (%) = [ Killed Mutants / (Total Mutants − Equivalent Mutants) ] × 100',
        variables: 'Killed Mutants = faulty copies caught by test suite',
        derivationOrNote: 'Evaluates fault-detection power of a test suite; 100% means every non-equivalent mutant was detected.',
        example: '45 killed out of 50 non-equivalent mutants => Mutation Score = 90%.',
      },
    ],
    tables: [
      {
        title: 'Black-Box (Behavioral) vs White-Box (Structural) Testing',
        headers: ['Feature', 'Black-Box Testing', 'White-Box Testing'],
        rows: [
          ['Aliases', 'Behavioral, Closed-Box, Specification/Data-Driven', 'Structural, Clear-Box, Glass-Box, Open-Box'],
          ['Code Knowledge', 'NOT required', 'Full source code visibility required'],
          ['Primary Focus', 'Functional requirements & external behavior', 'Internal paths, control structures, loops, data flow'],
          ['Key Techniques', 'ECP, BVA, Graph-Based, Decision Tables', 'Basis Path (V(G)), Data Flow, Loop, Mutation'],
          ['Typical Executor', 'Independent QA testers & end-users', 'Developers & white-box engineers'],
        ],
      },
      {
        title: 'Alpha Testing vs Beta Testing (Acceptance Testing Forms)',
        headers: ['Aspect', 'Alpha Testing', 'Beta Testing'],
        rows: [
          ['Location / Site', 'Developer’s end (in-house lab)', 'Customer / End-User site (real environment)'],
          ['Testers', 'Internal QA team / developers', 'Real external end-users / early adopters'],
          ['Timing', 'Before Beta release', 'Final test right before commercial release'],
          ['Environment', 'Controlled / simulated', 'Uncontrolled real-world hardware & networks'],
        ],
      },
      {
        title: 'Specialized Testing Types Quick-Reference',
        headers: ['Testing Type', 'Core Objective / Exam Keyword'],
        rows: [
          ['Big-Bang Integration', 'Integrate and test ALL modules together at once as complete system'],
          ['Mutation Testing', 'Uses fault simulation (mutants) to measure test suite effectiveness'],
          ['Regression Testing', 'Ensures old working code is NOT broken after new code changes'],
          ['Usability Testing', 'User Experience (UX) testing — ease of use & interface friendliness'],
          ['Ad-Hoc Testing', 'Random, informal testing with NO documentation or test design technique'],
          ['Gorilla Testing', 'Heavily and repeatedly testing ONE particular module'],
          ['Smoke Testing', 'Quick build verification ("does the build catch fire when turned on?")'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Basis Path & Cyclomatic Complexity Example',
        language: 'c',
        code: `int classifyScore(int score) {
    if (score < 0 || score > 100)   // Predicate 1 (2 atomic conditions -> 2 decisions)
        return -1;                  // Invalid
    if (score >= 40)                // Predicate 2
        return 1;                   // Pass
    else
        return 0;                   // Fail
}`,
        output: 'Simple predicate count (2 if-blocks) => V(G) = 3; Compound atomic condition count (3 decisions) => V(G) = 4 independent paths.',
        explanation:
          'BVA test inputs for valid range [0, 100]: {-1, 0, 1, 50, 99, 100, 101} (4n + 1 = 5 standard BVA values, or 6n + 1 = 7 robust BVA values).',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'Boundary Value Analysis (BVA) & Equivalence Partitioning (ECP)',
        problem:
          'An exam portal accepts integer age inputs between 18 and 35 (inclusive). Design minimal ECP classes and Robust BVA test cases.',
        steps: [
          'ECP divides the input space into 3 classes: Invalid Low (< 18, e.g., 12), Valid (18..35, e.g., 25), Invalid High (> 35, e.g., 42).',
          'Standard BVA (4n + 1 = 5 values for n = 1 variable): min (18), min+1 (19), nominal (26), max−1 (34), max (35).',
          'Robust BVA (6n + 1 = 7 values) adds just-outside boundaries: min−1 (17) and max+1 (36).',
        ],
        finalAnswer: 'ECP: {12, 25, 42} | Robust BVA: {17, 18, 19, 26, 34, 35, 36}',
      },
    ],
    exceptionsAndSpecialCases: [
      'Exam-Key Alert (ch11-q0049, Punjab State Civil Supplies 2011): Textbook-wise, White-Box Testing begins right after Programming/Coding (unit testing of source code), though that specific legacy state-exam answer key printed option B ("After Installation"). Always know the textbook truth ("After Programming/Coding") AND be aware of this historic PYQ quirk.',
      'RPSC 2021 (ch11-q0048) trap: In "Which is NOT right about Black-Box testing?", both "clear box/structural" (white-box) and "can ONLY be done by trial and error" are false about Black-Box; RPSC specifically keyed C ("only by trial and error").',
    ],
    commonMisconceptions: [
      'Putting Graph-Based Testing into White-Box — TRAP! In Pressman & UGC NET 2020 (ch11-q0058), Graph-Based Testing is a BLACK-BOX (Behavioral) technique, whereas Data Flow and Loop Testing are White-Box!',
      'Thinking Alpha/Beta testing are White-Box — FALSE! Both Alpha and Beta are forms of Acceptance Testing (and executed black-box from a user perspective).',
    ],
    examTips: [
      'BPSC 2024 (ch11-q0059): Verification = built right; Validation = right software built.',
      'ISRO 2013 (ch11-q0042): Fault simulation technique → Mutation testing.',
      'TRB 2017 (ch11-q0045): Derives logical complexity measure → Basis path testing.',
      'UGC NET 2020 (ch11-q0058): Behavioral (Black-Box) = Equivalence Partitioning + Graph-Based + Boundary Value Analysis (NOT Data Flow / Loop).',
      'CGPSC/RPSC/UGC NET (ch11-q0041, q0044, q0054, q0057): Alpha = Developer’s end; Beta = Customer site & final test before commercial release; both = Acceptance Testing.',
    ],
    realWorldApplications: [
      'CI/CD pipelines run Automated Unit + Regression Suites on every Pull Request, followed by Staging Usability/Alpha testing and Canary/Beta rings for external users.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Black-Box ECP/BVA in Topic 11-01-02 and Test Suites in Topic 11-03-03.',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: [
      'ch11-q0041', 'ch11-q0042', 'ch11-q0043', 'ch11-q0044', 'ch11-q0045',
      'ch11-q0046', 'ch11-q0047', 'ch11-q0048', 'ch11-q0049', 'ch11-q0050',
      'ch11-q0051', 'ch11-q0052', 'ch11-q0053', 'ch11-q0054', 'ch11-q0055',
      'ch11-q0056', 'ch11-q0057', 'ch11-q0058', 'ch11-q0059',
    ],
  },

  {
    subChapterId: '11-05',
    title: 'Information System Controls, Audit Trails, Access Security & Disaster Recovery (RTO/RPO)',
    summaryIntro:
      'Testing alone cannot safeguard a live information system; security and accuracy must be engineered directly into the system architecture. This topic covers System Controls (Input, Processing, Output, Audit Trails), Non-Functional Stress/Security Testing, Access Control principles in SAD, and Backup & Disaster Recovery planning anchored by RTO and RPO.',
    definitions: [
      {
        term: 'Audit Trail',
        englishDefinition:
          'A chronological, tamper-evident log recording every user login, transaction, modification, and approval so auditors can trace any output back to its source document and responsible actor.',
        hinglishExplanation:
          'Audit Trail ek digital CCTV record jaisa log hota hai — kis user ne, kab, kis record mein kya change kiya, iski poori history save rehti hai taaki fraud ya error ko trace kiya ja sake.',
      },
      {
        term: 'RTO (Recovery Time Objective)',
        englishDefinition:
          'The maximum tolerable duration of system downtime after a disaster before business operations suffer unacceptable harm — answering "HOW FAST must we be back online?"',
        hinglishExplanation:
          'Disaster aane ke baad system kitni der tak band reh sakta hai — is maximum allowed downtime ko RTO kehte hain (e.g., RTO = 2 hours ka matlab 2 ghante mein system wapas chalu hona chahiye).',
      },
      {
        term: 'RPO (Recovery Point Objective)',
        englishDefinition:
          'The maximum tolerable age of recovered data (maximum acceptable data loss measured in time) following a disruption — answering "HOW MUCH DATA can we afford to lose?"',
        hinglishExplanation:
          'Disaster ke waqt pichle kitne time ka data loss bardasht kiya ja sakta hai, usey RPO kehte hain (e.g., RPO = 15 minutes ka matlab har 15 minute mein backup/replication hona chahiye).',
      },
    ],
    detailedContent: `### 1. Application & System Controls (Preventive, Detective, Corrective)
To enforce data integrity ("Garbage In, Garbage Out" prevention), systems analysts embed four layers of controls during System Design:
1. **Input Controls** (Most critical — stop bad data at entry!):
   - *Existence / Mandatory Field Check*: Reject blank primary fields.
   - *Format / Picture Check*: Verify PAN (\`ABCDE1234F\`), email, or date patterns.
   - *Range & Limit Checks*: Reject age \`< 0\` or salary \`> ₹1 Cr\` without supervisor override.
   - *Check Digit* (e.g., Luhn algorithm on credit cards / Verhoeff on Aadhaar): Extra calculated digit catching single-digit typos and transpositions.
   - *Batch Totals & Hash Totals*: Comparing record counts, financial sums, or meaningless ID sums (Hash Totals) before and after batch entry.
2. **Processing Controls**:
   - *Run-to-Run Totals*: Confirming opening balance + transactions = closing balance across batch stages.
   - *Concurrency & Transaction Locks (ACID)*: Preventing lost updates during simultaneous edits.
   - *Reasonableness & Overflow Checks*: Catching arithmetic anomalies mid-computation.
3. **Output Controls**:
   - *Reconciliation*: Matching output totals against input control totals.
   - *Distribution & Confidentiality Controls*: Ensuring sensitive payroll/exam reports reach only authorized recipients, with page numbers ("Page 3 of 5") and "END OF REPORT" markers.
4. **Audit Trails**: Immutable logs capturing \`User_ID\`, \`Timestamp\`, \`IP_Address\`, \`Before_Value\`, and \`After_Value\` for forensic traceability and regulatory compliance.

### 2. Non-Functional System Testing: Load, Stress & Security Testing
- **Load Testing**: Evaluates system response time and throughput under expected peak concurrent users.
- **Stress Testing**: Deliberately pushes the system **beyond normal capacity limits** (spike traffic, low RAM) to identify breaking points and verify graceful degradation/recovery.
- **Security Testing**: Probes authentication, session management, encryption, input sanitization (SQLi/XSS), and authorization boundaries to uncover exploitable vulnerabilities before go-live.

### 3. Access Control & Governance Principles in Information Systems
- **Authentication vs Authorization**: Authentication verifies *who you are* (Password, OTP, Biometrics); Authorization enforces *what you are permitted to do* (Read/Write/Approve).
- **Principle of Least Privilege**: Grant every user and service account only the minimum permissions strictly needed for their job role.
- **Separation of Duties (SoD)**: Split critical workflows across two or more individuals (e.g., the clerk who creates a vendor cannot also approve vendor payouts; developers cannot directly deploy to production without independent QA/Ops sign-off) to prevent internal fraud.

### 4. Backup & Disaster Recovery Planning (DRP)
Every production system requires a tested Business Continuity Plan (BCP) and Disaster Recovery Plan (DRP) quantified by:
- **RTO (Recovery Time Objective)**: Dictates recovery infrastructure (Hot Site for minutes-level RTO; Cold Site for multi-day RTO).
- **RPO (Recovery Point Objective)**: Dictates backup/replication frequency (Synchronous replication for RPO ≈ 0; nightly backups for RPO = 24 hours).
- **3-2-1 Backup Rule**: Keep **3** copies of data, on **2** different storage media, with **1** copy stored **off-site / immutable** (cloud or remote vault) to survive fire, flood, or ransomware.`,
    keyPoints: [
      'Four layers of System Controls: Input Controls (Check Digit, Range, Format, Hash Totals), Processing Controls, Output Controls, and Audit Trails.',
      'RTO = Maximum acceptable downtime (forward-looking from disaster); RPO = Maximum acceptable data loss in time (backward-looking from disaster to last backup).',
      'Separation of Duties splits sensitive tasks across multiple people to prevent fraud; Least Privilege grants minimum necessary access.',
      'Load testing tests expected peak traffic; Stress testing pushes BEYOND limits to observe breaking behavior.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Information System Controls Matrix',
        headers: ['Control Layer', 'Primary Purpose', 'Classic Mechanisms'],
        rows: [
          ['Input Controls', 'Prevent invalid/incomplete data entry', 'Range check, Format check, Check digit, Batch/Hash totals'],
          ['Processing Controls', 'Ensure accurate transformation', 'Run-to-run totals, ACID locks, Limit/Overflow checks'],
          ['Output Controls', 'Verify completeness & secure delivery', 'Control reconciliation, Access-restricted printing, EOF markers'],
          ['Audit Trails', 'Provide forensic accountability', 'Immutable logs (Who, When, What Before/After)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Disaster Recovery Timeline: RPO vs RTO',
        caption: 'RPO looks backward to the last clean backup; RTO looks forward to service restoration',
        ascii: `  Last Clean Backup              DISASTER STRIKES!                 System Back Online
          |                              |                                  |
  ========*==============================X==================================O========> Time
          |<----------- RPO ------------>|<-------------- RTO ------------->|
          |  (Max Acceptable Data Loss)  |    (Max Acceptable Downtime)     |`,
      },
    ],
    workedExamples: [
      {
        title: 'Selecting Backup Frequency & Recovery Site from RPO/RTO SLA',
        problem:
          'An online hospital management system specifies RPO = 1 hour and RTO = 30 minutes. Design a compliant backup and recovery setup.',
        steps: [
          'RPO = 1 hour means we cannot lose more than 1 hour of patient records => Nightly backups (RPO = 24 hrs) FAIL; schedule hourly incremental/transaction-log backups replicated off-site.',
          'RTO = 30 minutes means full system restoration within half an hour => Cold Site (days) and Warm Site (hours) FAIL; provision a Hot Site (active-passive cloud failover cluster) that switches over in < 15 minutes.',
        ],
        finalAnswer: 'Hourly off-site transaction log backups (meets RPO ≤ 1 hr) + Automated Hot Site failover (meets RTO ≤ 30 min).',
      },
    ],
    exceptionsAndSpecialCases: [
      'A Hash Total sums a non-monetary numeric identifier (like adding all Student Roll Numbers in a batch): the resulting sum has zero financial meaning, yet instantly catches a dropped or mistyped record!',
    ],
    commonMisconceptions: [
      'Swapping RTO and RPO: Remember **T = Time** (downtime duration to recover), **P = Point** (the past recovery point / backup age you roll back to).',
    ],
    examTips: [
      'Connect SAD System Controls seamlessly with Chapter 12 (Physical Security, Hot/Warm/Cold Sites, Full/Incremental/Differential Backups, and Access Control Models).',
    ],
    realWorldApplications: [
      'UPI payment switches and railway reservation databases target near-zero RPO via synchronous multi-region replication and strict audit trails.',
    ],
    connectionsToOtherTopics: [
      'Bridges directly into Chapter 12: Physical Security & DRP (Topic 12-05-01) and Access Control Models (Topic 12-06-01).',
    ],
    references: CH11_REFERENCES,
    pdfQuestionIds: [],
  },
];

const learningChecklist = [
  'Distinguish System Analysis (WHAT — problem-solving) from System Design (HOW — modules, architecture, interfaces, data) and explain Stepwise Refinement.',
  'Contrast Open vs Closed Systems, Negative vs Positive Feedback, Entropy, and all 7 SDLC phases.',
  'Evaluate project viability across TELOS Feasibility pillars and compute Payback Period, ROI, NPV, and Break-Even Point.',
  'Differentiate OLTP vs OLAP and identify the exact capabilities and characteristics of Expert Systems.',
  'Compare System/User/Operations Documentation, Evolutionary Development flavors, CASE Tools, PERT (3-point estimate) vs CPM, Linker vs Loader, and Six Sigma DMAIC.',
  'Select and compare Waterfall, Prototyping, Incremental, Spiral, RAD, and Reuse-Oriented models, and explain why CMM is a 5-level maturity framework rather than an SDLC model.',
  'Draw and balance Context (Level-0), Level-1, and Level-2 DFDs (Gane-Sarson & Yourdon), write Data Dictionary BNF rules, and construct Decision Tables, Decision Trees, and Structured English.',
  'Connect ERDs, Normalization, Object-Behavioral State Transition Diagrams, Test Suites, Formal OS Protection Models, and Chi-Square (χ²) correlation analysis.',
  'Classify TPS, MIS, DSS, ESS, and ERP; compare Direct, Parallel, Phased, and Pilot conversions; and distinguish Handoff vs Location Management (Search & Register/Update).',
  'Apply Requirements Management Plans, SCM repository commit rules, Cleanroom 5 strategies, and all 4 Maintenance types (Corrective, Adaptive, Perfective, Preventive).',
  'Master Verification vs Validation, exact testing sequence, Black-Box (ECP, BVA, Graph-Based) vs White-Box (Basis Path V(G), Data Flow, Loop, Mutation), Integration types, Alpha/Beta, Regression, Usability, Ad-Hoc, and Gorilla testing.',
  'Design Input/Processing/Output/Audit Trail controls and align Backup & Disaster Recovery architectures with RTO and RPO targets.',
];

const importantConceptsToRemember = [
  { category: 'Difference', title: 'System Analysis vs System Design', detail: 'System Analysis = problem-solving technique ensuring efficient component functioning (WHAT); System Design = defining architecture, modules, interfaces, and data (HOW).' },
  { category: 'Fact', title: 'Design Refinement & Proposals', detail: 'Refinement = Top-down + Complementary to Abstraction + Process of Elaboration. System Proposal functions = Persuading actions AND Highlighting benefits.' },
  { category: 'Formula', title: 'Economic Feasibility Metrics', detail: 'Payback = Cost / Annual Net Inflow; ROI = [(Benefits − Costs)/Costs]×100; NPV = Σ[CF_t/(1+r)^t] − C_0 (Accept if NPV > 0).' },
  { category: 'Difference', title: 'OLAP vs OLTP & Expert Systems', detail: 'OLAP is market-oriented for knowledge workers (managers/executives/analysts). Expert Systems suggest alternative options and are reliable, understandable, responsive, high-performing.' },
  { category: 'Formula', title: 'PERT Probabilistic Tracking', detail: 'Used when task times are UNCERTAIN: t_e = (O + 4M + P)/6 and σ = (P − O)/6. Linker resolves externally defined symbols across object modules.' },
  { category: 'Fact', title: 'Evolutionary Development Flavors', detail: 'Two flavors: Exploratory Development and Throwaway Prototyping; low documentation makes managing very large projects harder.' },
  { category: 'Rule', title: 'SDLC Process Model Quick-Keys', detail: 'Waterfall = Stage-gate; Spiral = Risk-driven (Prototyping + Linear); Incremental = Linear + Prototyping (operational product per increment); RAD & Prototyping fail without user participation; CMM is NOT an SDLC model!' },
  { category: 'Rule', title: 'Prototyping Phases Trap', detail: 'Prototyping 6 phases: Req Gathering, Quick Design, Build Prototype, User Evaluation, Prototype Refinement, Engineer Product ("Coding" is NOT a separate phase).' },
  { category: 'Rule', title: 'DFD Balancing & Illegal Flows', detail: 'Context (Level-0) DFD has 1 process (0) and NO data stores. Every flow MUST touch a process (no Entity→Entity or Store→Store). Avoid Black Holes & Miracles.' },
  { category: 'Fact', title: 'Modeling & Data Mining Essentials', detail: 'Schematic Model = 2D chart of elements & linkages; Test Suite = set of test cases; Chi-Square (χ²) = Correlation analysis; Formal Protection Model = math framework for resource allocation.' },
  { category: 'Difference', title: 'System Conversion (Cutover) Strategies', detail: 'Direct (cheapest, riskiest), Parallel (safest, costliest), Phased (module-by-module), Pilot (single branch/site first).' },
  { category: 'Fact', title: 'Mobility & Memory Management', detail: 'Handoff maintains cell-to-cell connectivity; Location Management = Search + Register/Update. Paging & Segmentation are OS techniques; Fragmentation is a PROBLEM, not a technique!' },
  { category: 'Rule', title: 'SCM, Cleanroom & Maintenance', detail: 'Commit Code & Docs ONLY to SCM (not build outputs). Cleanroom uses Static Verification (NOT Dynamic Verification). Restructuring = Perfective Maintenance (~50% share).' },
  { category: 'Difference', title: 'Verification vs Validation & Test Order', detail: 'Verification = built right? Validation = right product built? Exact order: Verification → Unit → Integration → System → Acceptance.' },
  { category: 'Difference', title: 'Black-Box vs White-Box Techniques', detail: 'Black-Box (Behavioral): ECP, BVA, Graph-Based (focuses on functional requirements). White-Box (Structural): Basis Path V(G)=E−N+2=P+1, Data Flow, Loop, Mutation (fault simulation).' },
  { category: 'Fact', title: 'Alpha, Beta & Special Testing Types', detail: 'Alpha (Developer’s end) & Beta (Customer site, final pre-release) = Acceptance Testing. Big-Bang = all modules at once; Usability = UX; Ad-hoc = random; Gorilla = heavy testing of ONE module; Regression = old code still works.' },
  { category: 'Difference', title: 'RTO vs RPO in Disaster Recovery', detail: 'RTO (Recovery Time Objective) = max tolerable downtime forward; RPO (Recovery Point Objective) = max tolerable data loss backward to last clean backup.' },
];

writeTheoryChapter({
  chapterId: '11',
  overview:
    'Chapter 11 (System Analysis and Design) equips you with the complete engineering lifecycle for conceptualizing, modeling, building, testing, and safeguarding enterprise Information Systems. Grounded strictly in all 59 original PDF MCQs across all 5 subchapters (11-01 through 11-05) and enriched with standard texts (Elias Awad, Kendall & Kendall, Pressman, Sommerville), these textbook-grade notes pair precise English definitions with intuitive Hinglish explanations, TELOS/PERT/Cyclomatic formulas, DFD & Decision Tree diagrams, worked numericals, and targeted exam-trap alerts.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH11_REFERENCES,
});
