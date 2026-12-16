// Builder for Chapter 09: Software Engineering (Pages 462–500, 235 Original PDF MCQs)
// Grounded strictly in public/data/chapters/ch-09.json + standard CS textbooks.

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH09_REFERENCES = [
  'Roger S. Pressman & Bruce R. Maxim — Software Engineering: A Practitioner\'s Approach (8th/9th Edition, McGraw-Hill)',
  'Ian Sommerville — Software Engineering (10th Edition, Pearson)',
  'Rajib Mall — Fundamentals of Software Engineering (5th Edition, PHI Learning)',
  'Pankaj Jalote — An Integrated Approach to Software Engineering (3rd Edition, Springer / Narosa)',
  'K. K. Aggarwal & Yogesh Singh — Software Engineering (3rd Edition, New Age International)',
  'IEEE Std 830-1998 (SRS) & IEEE Std 610.12 (Software Engineering Terminology)',
];

const topics = [
  // =========================================================================
  // 09-01: Definition, Software Development, and Life-Cycle Models, CMM (64 PDF Qs)
  // Topic 1 of 2: Foundations, SDLC, Classic & Evolutionary Process Models
  // =========================================================================
  {
    subChapterId: '09-01',
    topicId: 'th-09-01-01',
    title: 'Software Engineering Foundations, SDLC Phases & Classic/Evolutionary Process Models (Waterfall, Prototyping, Incremental, Spiral, RAD, V-Model, 4GT)',
    summaryIntro:
      'Software Engineering applies systematic, disciplined, quantifiable engineering principles to design, develop, test, and maintain reliable software on time and within budget. Selecting the right Software Development Life Cycle (SDLC) model — from Classic Waterfall to Risk-Driven Spiral, Prototyping, Incremental, RAD, and V-Model — determines how well a team handles requirement clarity, schedule pressure, and project risk.',
    definitions: [
      {
        term: 'Software Engineering',
        englishDefinition:
          'According to IEEE Std 610.12, the application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software — an engineering discipline concerned with all aspects of software production.',
        hinglishExplanation:
          'Software Engineering sirf code likhne ka naam nahi hai; yeh poora engineering discipline hai jisme planning, requirement analysis, design, coding, testing aur maintenance sab aate hain, taaki software user ki zaroorat ke mutabik budget aur time ke andar ban sake.',
      },
      {
        term: 'SDLC (Software / System Development Life Cycle)',
        englishDefinition:
          'A structured sequence of phases (Communication/Analysis → Design → Coding/Implementation → Testing → Deployment & Maintenance) that guides software production from initial conception to retirement.',
        hinglishExplanation:
          'SDLC software banane ka step-by-step roadmap hai: pehle samajho kya banana hai (Analysis), phir naksha banao (Design), phir code likho (Coding), phir check karo (Testing), aur aakhir mein chalao aur sudharo (Operation & Maintenance).',
      },
      {
        term: 'Umbrella Activities',
        englishDefinition:
          'Cross-cutting project support activities — such as Software Project Tracking & Control, Risk Management, SQA, Formal Technical Reviews, Software Configuration Management (SCM), Measurement, and Reusability Management — applied continuously throughout the entire software process.',
        hinglishExplanation:
          'Jaise chhata (umbrella) baarish mein poore safar ke dauran aapke upar rehta hai, waise hi Umbrella Activities (SQA, Risk Management, SCM, Reviews) SDLC ke kisi ek phase mein nahi balki shuru se ant tak lagatar chalti hain.',
      },
      {
        term: 'Waterfall Model (Linear Sequential / Classic Life Cycle)',
        englishDefinition:
          'A sequential, plan-driven process model where each phase must be completed and frozen before the next begins, assuming requirements are fully understood and stable upfront.',
        hinglishExplanation:
          'Waterfall model mein kaam jharne (waterfall) ki tarah upar se neeche ek seedhi line mein chalta hai. Ismein requirements shuru mein hi freeze maan li jaati hain, risk analysis nahi hota, aur beech mein requirement badalna bahut mushkil hota hai.',
      },
      {
        term: 'Spiral Model (Meta-Model)',
        englishDefinition:
          'Proposed by Barry Boehm (1986), an evolutionary, risk-driven iterative process model combining prototyping with controlled Waterfall aspects across four repeating quadrants: Objectives, Risk Analysis, Engineering, and Planning.',
        hinglishExplanation:
          'Barry Boehm ka Spiral Model "Meta-Model" kehlata hai kyunki yeh Waterfall aur Prototyping dono ko jodta hai. Iska sabse bada aur khas feature hai har cycle mein explicit **Risk Management / Risk Analysis** karna.',
      },
      {
        term: 'Prototyping Model',
        englishDefinition:
          'An evolutionary approach that builds a quick, visible "mini-model" (working mockup) of the proposed system for end-user feedback when requirements are unclear or rapidly changing.',
        hinglishExplanation:
          'Jab client khud sure na ho ki usey kya chahiye, tab developer jaldi se ek chhota dikhne wala model (Prototype / mini-model) banakar dikhata hai. Client ke feedback se requirements crystal clear ho jaati hain.',
      },
      {
        term: 'RAD (Rapid Application Development)',
        englishDefinition:
          'A "high-speed" adaptation of the linear sequential model that achieves rapid delivery (typically 60–90 days) through component-based construction, parallel teams, and heavy user involvement.',
        hinglishExplanation:
          'RAD model Waterfall ki weakness ko door karne ke liye bana ek high-speed model hai jo reusable components aur parallel teams se tez delivery deta hai — lekin agar **technical risks high** hon ya system modular na ho, toh RAD suitable nahi hota.',
      },
      {
        term: 'Verification vs Validation (Barry Boehm)',
        englishDefinition:
          'Verification asks "Are we building the product right?" (checking conformance to specifications/design via reviews and static checks). Validation asks "Are we building the right product?" (checking whether the final system meets real customer needs).',
        hinglishExplanation:
          'Barry Boehm ki classic line yaad rakho: **Verification** = "Kya hum product sahi tareeke se bana rahe hain?" (specs follow ho rahe hain?), aur **Validation** = "Kya hum sahi product bana rahe hain?" (kya user ko asli mein yahi chahiye tha?).',
      },
    ],
    detailedContent: `### 1. Nature of Software, Software Crisis & Software Deterioration
Unlike physical hardware, software is **engineered (developed)** rather than manufactured in a factory. A classic exam question asks why software fails over time:
- **Hardware wears out**: Physical components follow the classic **Bathtub Curve** (high early failure "infant mortality", flat useful life, and rising "wear-out" due to dust, vibration, heat, and mechanical fatigue).
- **Software does NOT physically wear out — it deteriorates!** In theory, an ideal software curve flattens after early bugs are fixed. In reality, **multiple change requests** over the software's lifetime introduce subtle defects in component interactions, causing failure rates to spike repeatedly and the baseline quality to degrade (software deterioration / rot).

**Software Evolution** involves two major technical dimensions:
1. **Software Architecture Aspect**: Evolving structural decomposition, interfaces, and module boundaries as scale grows.
2. **Programming Language Aspect**: Migrating or adapting across language paradigms, compilers, and runtime ecosystems.

**Software Crisis (late 1960s)** referred to the chronic symptoms of ad-hoc "Code-and-Fix" programming: runaway budgets, missed schedules, buggy/unmaintainable products, and dissatisfied customers. Software Engineering emerged as the disciplined cure, grounded in **Modern Modular Programming** principles:
- Each module should perform **only one cohesive task**.
- Communication between modules should occur **only through a calling module** (controlled hierarchical interfaces, NOT chaotic direct jumps between unrelated modules).
- Modules should have a **single entry and single exit** point.

### 2. Generic Software Process Framework & Umbrella Activities
Roger Pressman defines a generic 5-activity software process framework:
1. **Communication**: Customer meetings, requirement gathering, defining project scope.
2. **Planning**: Effort/cost estimation, scheduling, resource allocation, risk plan.
3. **Modeling**: Requirements analysis modeling & architectural/component design.
4. **Construction**: Code generation (implementation) and systematic testing.
5. **Deployment**: Delivery, customer feedback, operation, and maintenance.

Notice that **new changes to the system** after rollout belong to the **Maintenance** phase — NOT the Implementation phase! Also, **Code Refactoring** is an internal engineering improvement practice rather than a primary macro SDLC milestone phase like Requirement Analysis, System Design, or Deployment.

Throughout all five framework activities run **Umbrella Activities**: Project Tracking, Risk Management, SQA, Technical Reviews, Measurement, SCM, Reusability Management, and Work-Product Preparation.

### 3. Brooks' Law & Team Communication Overhead
In *The Mythical Man-Month*, Fred Brooks famously observed: *"Adding manpower to a late software project makes it later."* Why? Because onboarding takes time and interpersonal communication overhead explodes quadratically! For a team of $n$ programmers, the number of unique pairwise communication channels forms a complete graph $K_n$:
$$C = \\frac{n(n - 1)}{2}$$
Doubling a team from 5 to 10 programmers increases communication channels from 10 to **45**!

### 4. Classic, Rapid & Evolutionary SDLC Models
- **Code-and-Fix**: Write code immediately and patch bugs later — works only for tiny throwaway scripts; disastrous for production systems.
- **Waterfall Model (Linear Sequential / Classic Life Cycle)**:
  - Phases flow linearly: Feasibility → Requirements Analysis → Design → Coding → Testing → Maintenance.
  - Assumes requirements can be **frozen** upfront.
  - **Major Shortcoming**: Extreme difficulty accommodating requirement changes after analysis; working software is not visible until very late; **NO explicit Risk Analysis**.
- **V-Model (Verification & Validation Model)**:
  - An extension of Waterfall bent into a "V" shape where every left-hand development phase pairs directly with a right-hand testing phase: Requirements ↔ Acceptance Testing, System Design ↔ System Testing, Architectural Design ↔ Integration Testing, Module Design ↔ Unit Testing, with Coding at the vertex.
- **Prototyping Model**:
  - Builds a **quick design / mini-model** visible to end users. Ideal when the customer cannot state requirements clearly or when requirements change frequently.
  - Two variants: *Throwaway Prototyping* (discard prototype after clarifying requirements) and *Evolutionary Prototyping* (refine prototype into final system).
- **Incremental Model**:
  - Delivers the software in a series of **incremental working releases** (Core Product in Increment 1, added features in Increments 2, 3, ...). Best when a working core product is needed quickly and initial staffing is limited.
- **Evolutionary Models**:
  - Preferred whenever requirements are unclear or expected to evolve over time (encompasses Prototyping and Spiral models).
- **Spiral Model (Barry Boehm)**:
  - Known as a **Meta-Model** because it subsumes Waterfall, Prototyping, and Incremental approaches.
  - Each loop (spiral) traverses **4 Quadrants**: (1) Determine objectives, alternatives & constraints; (2) **Identify & resolve risks (Risk Analysis)** — its most defining feature!; (3) Develop & verify next-level product (Engineering); (4) Plan next iteration with customer evaluation.
  - Delivers software in incremental releases while controlling high-risk large projects, though it requires specialized risk-assessment expertise and is costly for small projects.
- **RAD (Rapid Application Development)**:
  - High-speed adaptation of the linear sequential model using 4GL/CASE tools, reusable components, and multiple parallel teams (Business Modeling → Data Modeling → Process Modeling → Application Generation → Testing & Turnover).
  - **Not suitable when**: Technical risks are high, high performance requires fine-tuned custom code, or the system cannot be cleanly modularized.
- **4GT (Fourth-Generation Techniques) Model**:
  - Comprises a **set of software tools** (form generators, report generators, non-procedural query languages, screen painters) that enable developers to specify software characteristics at a high level and auto-generate source code.

### 5. Related Systems & E-Business / Cloud Concepts Tested in 09-01
- **Behavior Model** (in System Modeling): Shows *how software responds to external events* (e.g., State Transition Diagrams).
- **Software Re-engineering**: Reorganizing and modifying existing legacy software systems (high failure rates, poor documentation, obsolete tech) to make them more maintainable and adaptable without changing core business purpose.
- **E-Business Models**: B2B (Business-to-Business), B2C, C2C, **C2B (Consumer-to-Business — allows consumers to name their own price, e.g., Priceline)**, and **Demand-Sensitive Pricing** (bringing unit prices down as more customers buy together in bulk).
- **Cloud Computing Service Models**: The three standard NIST models are **IaaS** (Infrastructure as a Service), **PaaS** (Platform as a Service), and **SaaS** (Software as a Service). Watch out for fake distractors like **"SaaP"** — it is NOT a cloud service model!
- **ER-to-Relational Normalization Note**: Every properly constructed relation mapped from an Entity-Relationship (ER) model with atomic attributes is guaranteed to be in at least **1NF (First Normal Form)**.`,
    keyPoints: [
      'Software does NOT wear out physically; it deteriorates over time because repeated change requests introduce component interaction errors.',
      'Waterfall = Linear Sequential = Classic Life Cycle: freezes requirements early, has NO risk analysis, and struggles with late changes.',
      'Spiral Model (Barry Boehm) = Meta-Model: iterative, incremental releases, and explicitly driven by Risk Management / Risk Analysis.',
      'Prototyping creates a quick visible mini-model — best when requirements are unclear or frequently changing.',
      'Incremental Model is best when a working core product is required quickly in successive releases.',
      'RAD is a high-speed adaptation of the linear sequential model, but is NOT suitable when technical risks are high.',
      'Umbrella activities (SQA, SCM, Risk Management, Reviews) run throughout the entire SDLC.',
      'Verification ("building the product right") vs Validation ("building the right product") — Barry Boehm.',
      '4GT model is a set of software tools for high-level specification and code generation.',
      'Brooks\' Law: n programmers create n(n-1)/2 pairwise communication paths.',
    ],
    formulas: [
      {
        name: 'Brooks\' Team Communication Paths Formula',
        formula: 'C = n(n - 1) / 2',
        variables: 'n = number of programmers/members in a project team; C = total bidirectional communication channels',
        derivationOrNote:
          'Derived from the number of edges in a complete undirected graph K_n. Adding more developers to a late project increases communication overhead quadratically O(n^2) — the core mechanism behind Brooks\' Law.',
        example: 'For n = 6 programmers: C = 6 * 5 / 2 = 15 paths. For n = 10: C = 10 * 9 / 2 = 45 paths.',
      },
    ],
    tables: [
      {
        title: 'Comprehensive Comparison of Software Development Life Cycle (SDLC) Models',
        headers: ['SDLC Model', 'Core Philosophy', 'Requirement Clarity', 'Risk Handling', 'Best Use Case', 'Key Limitation'],
        rows: [
          ['Waterfall (Linear Sequential)', 'Strict phase-by-phase linear flow', 'Must be frozen & crystal clear upfront', 'None (no risk analysis)', 'Well-understood, stable regulatory/embedded projects', 'Cannot easily accommodate changes; late working product'],
          ['V-Model', 'Verification (left) paired with Validation testing (right)', 'Clear & well-defined upfront', 'Low (defect prevention via early test planning)', 'Medical, avionics, safety-critical systems', 'Rigid against late requirement changes'],
          ['Prototyping', 'Quick visible mini-model + user feedback loops', 'Unclear or frequently changing', 'Moderate (reduces requirement risk)', 'UI-heavy apps, novel user-facing products', 'Users may mistake throwaway prototype for final system'],
          ['Incremental', 'Deliver core product first, add features in releases', 'Core clear; extensions evolve', 'Moderate (early feedback on core)', 'Projects needing fast core delivery with limited staff', 'Requires clean modular architecture upfront'],
          ['Spiral (Boehm Meta-Model)', 'Iterative 4-quadrant loops driven by risk analysis', 'Can evolve across spirals', 'Explicit & Highest (core feature!)', 'Large, expensive, mission-critical high-risk systems', 'Expensive; requires skilled risk-analysis experts'],
          ['RAD', 'High-speed component reuse + parallel teams (60–90 days)', 'Well-understood business scope', 'Poor when technical risks are high', 'Modular business apps with tight deadlines', 'Unsuitable for high technical risk or non-modular apps'],
          ['Agile (Scrum / XP)', 'Short time-boxed sprints, continuous delivery, customer collaboration', 'Highly volatile / evolving', 'Continuous via short feedback loops', 'Modern web/mobile/SaaS products with changing markets', 'Less suited for fixed-price rigid contracts or unavailable clients'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'The V-Model (Verification vs Validation Mapping)',
        caption: 'Left side verifies engineering work products; right side validates executable tests against each matching left-hand specification.',
        ascii: `Requirements Analysis ---------------------------> Acceptance Testing
     \\                                                     /
      System Design -------------------------------> System Testing
           \\                                           /
            Architectural Design --------------> Integration Testing
                 \\                                 /
                  Module / Detailed Design ---> Unit Testing
                        \\                     /
                         +--->  CODING   <---+`,
      },
      {
        title: 'Barry Boehm\'s 4-Quadrant Spiral Model (Meta-Model)',
        caption: 'Radius = cumulative project cost; angular progress = phase traversal inside each iterative cycle.',
        ascii: `             1. Determine Objectives,       |  2. Evaluate Alternatives &
                Alternatives & Constraints  |     IDENTIFY / RESOLVE RISKS
                                            |         (Prototyping)
                          . - ~ ~ ~ - .     |    . - ~ ~ - .
                      , '       .-~-.  ',   |  ,'           ',
                    ,          /  *  \\   ,  |                 ,
      --------------+---------/-------+-----+-----------------+-------------->
                    ,        |  Start |     |                 ,
                      ,       \\______/     /|               ,'
                        ' - . _ _ _ _ . - ' |  ' - . _ . - '
                                            |
             4. Plan Next Iteration &       |  3. Develop & Verify Next-Level
                Customer Evaluation         |     Product (Design, Code, Test)`,
      },
    ],
    workedExamples: [
      {
        title: 'Team Communication Overhead (Brooks\' Law) & SDLC Model Selection',
        problem:
          '(a) A software team expands from 4 programmers to 8 programmers. How many additional communication paths are introduced? (b) Which SDLC model should be selected if: (i) requirements are frozen and stable, (ii) project has high technical/schedule risk, (iii) customer cannot articulate requirements clearly?',
        steps: [
          'Step 1 (n = 4): C1 = 4 * (4 - 1) / 2 = 4 * 3 / 2 = 6 communication paths.',
          'Step 2 (n = 8): C2 = 8 * (8 - 1) / 2 = 8 * 7 / 2 = 28 communication paths.',
          'Step 3 (Increase): Additional paths = 28 - 6 = 22 (doubling the team nearly quintupled communication channels!).',
          'Step 4 (SDLC Selection): (i) Frozen/stable requirements -> Waterfall Model; (ii) High risk -> Spiral Model; (iii) Unclear customer requirements -> Prototyping / Evolutionary Model.',
        ],
        finalAnswer:
          '(a) 22 additional paths (from 6 to 28); (b) (i) Waterfall, (ii) Spiral, (iii) Prototyping/Evolutionary.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A classic exam nuance: Spiral Model IS an evolutionary, risk-driven model that develops software in incremental releases (hence MCQs often pair "risk-driven" and "incremental releases" with Spiral).',
      'Watch the question "Which is NOT covered by the vital philosophies of Software Engineering?" in older Indian competitive exam keys (ch09-q0003): classic SE philosophies emphasize Engineering discipline, Process, Quality, and Management — while "Software Security" is treated as a specialized quality attribute/subfield rather than a foundational SE philosophy in that specific textbook question.',
    ],
    commonMisconceptions: [
      'Myth: "Software wears out over time just like hardware." FALSE! Software never suffers physical wear-and-tear; it deteriorates because maintenance changes inject new bugs into component interactions.',
      'Myth: "RAD works great for high-risk, cutting-edge R&D systems." FALSE! RAD relies on proven reusable components and fails when technical risks are high.',
      'Myth: "Verification and Validation mean the same thing." FALSE! Verification = building the product right (process/specs); Validation = building the right product (customer needs).',
    ],
    examTips: [
      'Instant keyword triggers: "Frozen requirements" -> Waterfall; "Risk analysis / Meta-model / Barry Boehm" -> Spiral; "Quick visible mini-model / unclear requirements" -> Prototype; "High-speed adaptation of linear sequential" -> RAD; "Working core product quickly" -> Incremental.',
      'Memorize the exact Waterfall order: Analysis -> Design -> Coding -> Testing -> Operation & Maintenance (ch09-q0060).',
      'Memorize Brooks\' formula n(n-1)/2 — do NOT confuse with n(n+1)/2 or log2(n) (ch09-q0051).',
      'Watch out for fake distractors: "Glassbosing" is NOT a software process model (ch09-q0028); "SaaP" is NOT a cloud computing model (ch09-q0061).',
    ],
    realWorldApplications: [
      'Aerospace and defense firmware (NASA, ISRO) rely heavily on V-Model and Spiral risk reviews where failure is catastrophic.',
      'UI/UX-centric startups use throwaway Figma/HTML prototypes before committing backend engineering effort.',
    ],
    connectionsToOtherTopics: [
      'Leads into Agile/Scrum/XP and SEI CMM maturity improvement (th-09-01-02) and Requirements Engineering (09-03).',
    ],
    pdfQuestionIds: [
      'ch09-q0001', 'ch09-q0002', 'ch09-q0003', 'ch09-q0004', 'ch09-q0006', 'ch09-q0007',
      'ch09-q0008', 'ch09-q0009', 'ch09-q0011', 'ch09-q0012', 'ch09-q0013', 'ch09-q0014',
      'ch09-q0015', 'ch09-q0016', 'ch09-q0017', 'ch09-q0019', 'ch09-q0020', 'ch09-q0021',
      'ch09-q0022', 'ch09-q0023', 'ch09-q0024', 'ch09-q0025', 'ch09-q0028', 'ch09-q0030',
      'ch09-q0032', 'ch09-q0033', 'ch09-q0034', 'ch09-q0035', 'ch09-q0038', 'ch09-q0039',
      'ch09-q0040', 'ch09-q0041', 'ch09-q0042', 'ch09-q0043', 'ch09-q0045', 'ch09-q0047',
      'ch09-q0048', 'ch09-q0049', 'ch09-q0050', 'ch09-q0051', 'ch09-q0052', 'ch09-q0053',
      'ch09-q0054', 'ch09-q0055', 'ch09-q0056', 'ch09-q0057', 'ch09-q0058', 'ch09-q0059',
      'ch09-q0060', 'ch09-q0061', 'ch09-q0062', 'ch09-q0064',
    ],
  },

  // =========================================================================
  // 09-01 Topic 2 of 2: Agile (Scrum, XP), SEI CMM/CMMI & ISO 9000/9001
  // =========================================================================
  {
    subChapterId: '09-01',
    topicId: 'th-09-01-02',
    title: 'Agile Process Models (Scrum & XP), SEI Capability Maturity Model (CMM / CMMI) & ISO 9000/9001',
    summaryIntro:
      'Modern software organizations balance rapid adaptability with process maturity. Agile frameworks (Scrum, Extreme Programming) prioritize early continuous delivery of working software over rigid upfront plans, while the SEI Capability Maturity Model (CMM) and ISO 9000/9001 provide structured maturity roadmaps and quality assurance standards for predictable, repeatable excellence.',
    definitions: [
      {
        term: 'Agile Software Development',
        englishDefinition:
          'An iterative, people-centric development philosophy whose highest priority is to satisfy the customer through early and continuous delivery of valuable working software while welcoming changing requirements.',
        hinglishExplanation:
          'Agile ek flexible mindset hai jo lambe-chaude documents aur rigid plans ke bajaye chhote cycles (sprints) mein lagatar working software dene aur customer ke badalte requirements ko khushi se adopt karne par focus karta hai.',
      },
      {
        term: 'Scrum',
        englishDefinition:
          'An Agile framework organized around fixed-length iterations called Sprints (typically 1–4 weeks), featuring three core roles (Product Owner, Scrum Master, Development Team) and artifacts (Product Backlog, Sprint Backlog, Increment).',
        hinglishExplanation:
          'Scrum sabse popular Agile framework hai jisme team 2-4 hafton ke chhote "Sprints" mein kaam karti hai, roz 15-minute Daily Standup leti hai, aur har sprint ke ant mein ek working product increment dikhati hai.',
      },
      {
        term: 'Extreme Programming (XP)',
        englishDefinition:
          'An Agile software engineering methodology emphasizing technical excellence through 12 core practices including Pair Programming, Test-Driven Development (TDD), Continuous Integration, Refactoring, Simple Design, and Small Releases.',
        hinglishExplanation:
          'XP (Extreme Programming) Agile ka engineering-heavy model hai jo code quality par focus karta hai — jaise do developers ka ek saath code likhna (Pair Programming), code se pehle test likhna (TDD), aur baar-baar code integrate karna.',
      },
      {
        term: 'SEI CMM (Capability Maturity Model)',
        englishDefinition:
          'Developed by the Software Engineering Institute (SEI) at Carnegie Mellon University, a 5-level framework (Initial, Repeatable, Defined, Managed, Optimizing) that evaluates and guides an organization\'s software process maturity.',
        hinglishExplanation:
          'CMM (SEI, Carnegie Mellon) kisi software company ke kaam karne ke tareeke (process) ki maturity ko 5 levels mein naapta hai — Level 1 (chaotic/ad-hoc) se lekar Level 5 (lagatar khud ko optimize karne wala).',
      },
      {
        term: 'KPA (Key Process Area)',
        englishDefinition:
          'A cluster of related activities within a specific CMM maturity level (Levels 2–5) that, when performed collectively, achieve a set of goals considered vital for establishing process capability at that level.',
        hinglishExplanation:
          'KPA ka full form hai **Key Process Area**. Level 1 mein koi KPA nahi hota; Level 2 se Level 5 tak har level ke apne fixed KPAs hote hain jinhe poora karne par company us maturity level par pahunchti hai.',
      },
      {
        term: 'Statistical Software Quality Assurance (SSQA)',
        englishDefinition:
          'A quantitative QA methodology that collects and categorizes defect data, traces each defect to its underlying cause, isolates the "vital few" root causes (Pareto 80/20 rule), and corrects the process to prevent recurrence.',
        hinglishExplanation:
          'Statistical SQA mein sirf bugs fix nahi kiye jaate, balki data analysis (Pareto Principle) se un "vital few" root causes ko pakda jata hai jo 80% defects paida kar rahe hain, taaki unhe jad se khatam kiya ja sake.',
      },
    ],
    detailedContent: `### 1. The Agile Manifesto: 4 Core Values & Key Principles
Drafted in 2001, the **Agile Manifesto** defines four famous trade-offs:
1. **Individuals and interactions** over processes and tools
2. **Working software** over comprehensive documentation
3. **Customer collaboration** over contract negotiation
4. **Responding to change** over **following a plan**

Look closely at that fourth value — it generates two recurring exam traps!
- **"Following the Plan"** is **NOT** an Agile principle; Agile explicitly favors *responding to change* over rigidly following a plan.
- **"Having a separate testing phase after a build phase"** is **NOT** stressed by Agile; Agile integrates continuous testing inside every sprint/iteration (e.g., TDD, CI).
- Among classic process models, **Extreme Programming (XP)** and **Scrum** are Agile models, whereas Waterfall, Spiral, and pure Incremental are traditional/evolutionary models.

### 2. SEI Capability Maturity Model (CMM) — The 5 Levels in Exact Order
This is one of the highest-frequency topics in UGC NET, GATE, and BPSC TRE Computer Science! Memorize the **exact ascending order (1 → 5)** using the mnemonic **"I Really Do Make Optimizations"**:

1. **Level 1 — Initial (Ad-hoc / Chaotic)**:
   - Process is unpredictable, poorly controlled, and reactive. Success depends entirely on individual heroism.
   - **KPAs**: **None** (zero KPAs at Level 1).
2. **Level 2 — Repeatable (Basic Project Management)**:
   - Basic project management processes track cost, schedule, and functionality; earlier successes on similar projects can be repeated.
   - **KPAs (6)**: Requirements Management, Software Project Planning, Software Project Tracking & Oversight, Software Subcontract Management, Software Quality Assurance (SQA), Software Configuration Management (SCM).
3. **Level 3 — Defined (Process Standardization)**:
   - Software engineering and management processes are documented, standardized, and integrated into an organization-wide standard software process.
   - **KPAs (7)**: Organization Process Focus, Organization Process Definition, Training Program, Integrated Software Management, **Software Product Engineering**, Intergroup Coordination, Peer Reviews.
4. **Level 4 — Managed (Process Measurement / Quantitative Control)**:
   - Detailed quantitative measurements of both software process and product quality are collected and statistically controlled.
   - **KPAs (2)**: Quantitative Process Management, Software Quality Management.
5. **Level 5 — Optimizing (Continuous Process Improvement)**:
   - Continuous process improvement enabled by quantitative feedback and piloting innovative ideas and technologies.
   - **KPAs (3)**: **Defect Prevention**, **Technology Change Management**, **Process Change Management**.

> **High-Yield Exam Trap (\`ch09-q0027\`)**: *"Which one is NOT a KPA in CMM Level 5?"* Answer: **Software Product Engineering** — it belongs to **CMM Level 3 (Defined)**! Only three KPAs exist at Level 5: Defect Prevention, Technology Change Management, and Process Change Management.

**CMMI (CMM Integration)** evolved CMM by combining Software, Systems, and Integrated Product Development into two representations: *Staged* (Maturity Levels 1–5, where Level 2 was renamed *Managed* and Level 4 became *Quantitatively Managed*) and *Continuous* (Capability Levels 0–5).

### 3. ISO 9000 / ISO 9001:2000 Quality Assurance Standard
- **ISO 9000** is a family of international quality management frameworks providing guidelines for achieving consistent, high-quality products and services.
- **ISO 9001** (and **ISO 9001:2000**, with **ISO 9000-3** specifically interpreting ISO 9001 for software) is the certifiable quality assurance standard that directly applies to **Software Engineering** organizations (design, development, production, installation, and servicing).
- Unlike CMM (which gives a 5-step maturity ladder specific to software), ISO 9001 is a **pass/fail certification** applicable across all industries (roughly comparable to CMM Level 2.5–3).`,
    keyPoints: [
      'Agile prioritizes early and continuous delivery of working software and welcoming change over "following a plan".',
      'Agile does NOT have a rigid separate testing phase after build — testing is continuous inside every iteration.',
      'XP (Extreme Programming) and Scrum are Agile process models; Waterfall and Spiral are not.',
      'SEI CMM 5 levels in exact order: 1. Initial -> 2. Repeatable -> 3. Defined -> 4. Managed -> 5. Optimizing.',
      'KPA stands for Key Process Area; Level 1 has NO KPAs.',
      'CMM Level 5 has exactly 3 KPAs: Defect Prevention, Technology Change Management, Process Change Management (Software Product Engineering is Level 3!).',
      'ISO 9000 provides the quality framework; ISO 9001:2000 is the QA standard applying directly to Software Engineering.',
      'Statistical SQA isolates the "vital few" root causes of defects (Pareto 80/20 rule) to fix the underlying process.',
    ],
    tables: [
      {
        title: 'SEI CMM 5 Maturity Levels, Focus Areas & Key Process Areas (KPAs)',
        headers: ['Level', 'Name', 'Process Characteristic', 'Key Focus', 'Key Process Areas (KPAs)'],
        rows: [
          ['Level 1', 'Initial', 'Ad-hoc, chaotic, heroic effort', 'Individual competence', 'None'],
          ['Level 2', 'Repeatable', 'Basic project management disciplined', 'Project-level control', 'Requirements Mgmt, Project Planning, Project Tracking, Subcontract Mgmt, SQA, SCM'],
          ['Level 3', 'Defined', 'Organization-wide documented standard process', 'Process standardization', 'Org Process Focus, Org Process Def, Training, Integrated SW Mgmt, Software Product Engineering, Intergroup Coord, Peer Reviews'],
          ['Level 4', 'Managed', 'Quantitatively measured & controlled', 'Process measurement', 'Quantitative Process Mgmt, Software Quality Mgmt'],
          ['Level 5', 'Optimizing', 'Continuous quantitative improvement', 'Continuous improvement', 'Defect Prevention, Technology Change Mgmt, Process Change Mgmt'],
        ],
      },
      {
        title: 'SEI CMM vs ISO 9001 Quality Standards',
        headers: ['Feature', 'SEI CMM / CMMI', 'ISO 9001 (ISO 9000 Family)'],
        rows: [
          ['Origin', 'Software Engineering Institute (Carnegie Mellon, USA)', 'International Organization for Standardization (Geneva)'],
          ['Domain', 'Specifically tailored for Software / Systems Engineering', 'Generic across manufacturing & service industries (ISO 9000-3 for SW)'],
          ['Assessment Outcome', '5 progressive Maturity Levels (1 to 5)', 'Binary Pass / Fail Certification (audited periodically)'],
          ['Primary Emphasis', 'Continuous process improvement & engineering maturity', 'Customer-supplier quality management documentation & compliance'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'SEI CMM 5-Level Maturity Ladder',
        caption: 'Organizations climb sequentially from chaotic (Level 1) to continuously optimizing (Level 5).',
        ascii: `                                          +-------------------------+
                                          | 5. OPTIMIZING           |
                                          | Continuous Improvement  |
                                 +--------+-------------------------+
                                 | 4. MANAGED                       |
                                 | Quantitative Process Measurement |
                        +--------+----------------------------------+
                        | 3. DEFINED                                |
                        | Standardized Organization-Wide Process    |
               +--------+-------------------------------------------+
               | 2. REPEATABLE                                      |
               | Basic Project Management (Cost, Schedule, SQA/SCM) |
      +--------+----------------------------------------------------+
      | 1. INITIAL                                                  |
      | Ad-hoc / Chaotic (Success depends on individual heroes)     |
      +-------------------------------------------------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Matching CMM Levels to Process Descriptions (Classic UGC NET Match-List)',
        problem:
          'Match CMM Levels (A) Initial, (B) Repeatable, (C) Defined, (D) Managed with: (I) Process measurement, (II) Process definition, (III) Project management, (IV) Ad-hoc.',
        steps: [
          'Step 1: Level 1 Initial = chaotic/unpredictable -> matches (IV) Ad-hoc.',
          'Step 2: Level 2 Repeatable = disciplined cost/schedule tracking -> matches (III) Project management.',
          'Step 3: Level 3 Defined = organization-wide documented standard -> matches (II) Process definition.',
          'Step 4: Level 4 Managed = quantitative quality/process metrics -> matches (I) Process measurement.',
        ],
        finalAnswer: 'A-IV, B-III, C-II, D-I.',
      },
    ],
    commonMisconceptions: [
      'Trap: Confusing the order of "Defined" and "Managed" in CMM. Remember alphabetical hint D comes before M -> Level 3 is Defined, Level 4 is Managed!',
      'Trap: Assuming "Software Product Engineering" is a Level 5 KPA. It is a Level 3 (Defined) KPA!',
      'Trap: Thinking Agile means "no documentation and no planning". Agile values lightweight adaptive planning and just-enough documentation over heavyweight rigid bureaucracy.',
    ],
    examTips: [
      'CMM order is asked repeatedly (ch09-q0010, ch09-q0018, ch09-q0046): Initial (1) -> Repeatable (2) -> Defined (3) -> Managed (4) -> Optimizing (5).',
      'KPA = Key Process Area (ch09-q0026). Level 5 KPAs = Defect Prevention, Process Change Mgmt, Technology Change Mgmt (ch09-q0027).',
      'ISO standard for Software Engineering QA = ISO 9001:2000 / ISO 9000 family (ch09-q0031, ch09-q0063).',
      'Agile models = XP and Scrum (ch09-q0037); "Following the Plan" is NOT an Agile principle (ch09-q0044).',
    ],
    realWorldApplications: [
      'Major IT services firms (TCS, Infosys, Wipro, Accenture) pursue CMMI Level 5 appraisals to prove predictable global software delivery.',
      'Product companies (Spotify, Atlassian, Amazon) run two-week Scrum sprints paired with XP practices like CI/CD and automated unit testing.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Software Quality Assurance (SQA) & Metrics (09-02) and Project Planning (09-04).',
    ],
    pdfQuestionIds: [
      'ch09-q0005', 'ch09-q0010', 'ch09-q0018', 'ch09-q0026', 'ch09-q0027', 'ch09-q0029',
      'ch09-q0031', 'ch09-q0036', 'ch09-q0037', 'ch09-q0044', 'ch09-q0046', 'ch09-q0063',
    ],
  },

  // =========================================================================
  // 09-02: Software Quality, Role of Metrics and Measurement (19 PDF Qs)
  // Topic 1 of 2: Quality Models (McCall, FURPS, ISO 9126/25010), SQA & Dependability
  // =========================================================================
  {
    subChapterId: '09-02',
    topicId: 'th-09-02-01',
    title: 'Software Quality Assurance (SQA), Quality Models (McCall\'s, HP FURPS, ISO 9126/25010) & Dependability',
    summaryIntro:
      'Software Quality means conformance to explicitly stated functional and performance requirements, explicitly documented development standards, and implicit characteristics expected of all professionally developed software. Frameworks like McCall\'s Quality Factors, HP\'s FURPS, and ISO 9126 / ISO 25010 break abstract "quality" into measurable product attributes.',
    definitions: [
      {
        term: 'SQA (Software Quality Assurance)',
        englishDefinition:
          'A planned, systematic pattern of umbrella activities designed to establish and enforce standards, processes, audits, and technical reviews throughout the SDLC to ensure high software quality.',
        hinglishExplanation:
          'SQA ek **process-oriented** proactive approach hai jiska main goal hai standards aur processes banana aur unhe lagu karwana taaki software mein defects paida hi na hon.',
      },
      {
        term: 'Quality Assurance (QA) vs Quality Control (QC)',
        englishDefinition:
          'QA is process-focused and defect-prevention oriented (audits, standards, training). QC is product-focused and defect-detection oriented (testing, inspections, checking finished artifacts).',
        hinglishExplanation:
          'QA "process" par dhyan deta hai (defects hone se rokna — prevention), jabki QC bane hue "product" ko test aur inspect karta hai (defects dhoondhna — detection).',
      },
      {
        term: 'Dependability (Availability vs Reliability)',
        englishDefinition:
          'In Ian Sommerville\'s Dependability framework: Availability is the ability of a system to deliver services when requested; Reliability is the ability of a system to deliver services as specified (without failure) over time.',
        hinglishExplanation:
          'Dependability ke 4 pillars hain: **Availability** (jab maango tab system ready mile), **Reliability** (bina fail hue sahi kaam kare), **Safety** (catastrophic nuksan na kare), aur **Security** (unauthorized attack se bache).',
      },
      {
        term: 'McCall\'s Software Quality Model (1977)',
        englishDefinition:
          'A foundational quality taxonomy organizing 11 quality factors into exactly THREE product perspectives: Product Operation, Product Revision, and Product Transition.',
        hinglishExplanation:
          'McCall ke model mein software quality ko sirf 3 angles se dekha jata hai: **Product Operation** (chalne mein kaisa hai), **Product Revision** (badlav karne mein kitna aasan hai), aur **Product Transition** (naye platform par le jaana kitna aasan hai). Note: Production costs aur scheduling iska hissa NAHI hain!',
      },
      {
        term: 'FURPS Quality Model (Hewlett-Packard)',
        englishDefinition:
          'A quality attribute classification developed by Hewlett-Packard (Grady & Caswell) standing for Functionality, Usability, Reliability, Performance, and Supportability.',
        hinglishExplanation:
          'HP ka FURPS acronym bilkul rat lo: **F**unctionality, **U**sability, **R**eliability, **P**erformance, **S**upportability. Dhyan do: "P" ka matlab **Performance** hai, **Portability NAHI**!',
      },
    ],
    detailedContent: `### 1. External vs Internal Software Qualities & Process Quality
Quality attributes are classified by who perceives them:
- **External Qualities** (visible directly to end users and stakeholders): **Correctness, Reliability, Robustness, Efficiency, Usability**.
- **Internal Qualities** (visible to developers/maintainers inspecting code & architecture): Modularity, Readability, Maintainability, Verifiability, Reusability.
- **Software Process Quality vs Product Quality**: Attributes like predictability, repeatability, and efficiency describe the *process*, whereas **Portability** (ease of moving software to a new hardware/OS environment) is a **Product** quality, NOT a process quality!

### 2. Three Classic Software Quality Models (Exam Hotspots)
#### (A) McCall's Software Quality Factors (3 Aspects, 11 Factors)
1. **Product Operation** (operational characteristics): *Correctness, Reliability, Efficiency, Integrity, Usability*.
2. **Product Revision** (ability to undergo change): *Maintainability, Flexibility, Testability*.
3. **Product Transition** (adaptability to new environments): *Portability, Reusability, Interoperability*.
- **Exam Trap**: **Production costs and scheduling** are project management concerns — NOT one of McCall's three product aspects!

#### (B) Hewlett-Packard's FURPS (and FURPS+)
- **F — Functionality**: Feature set, capabilities, security.
- **U — Usability**: Human factors, aesthetics, consistency, documentation.
- **R — Reliability**: Frequency/severity of failure, recoverability, predictability, accuracy, MTBF.
- **P — Performance**: Processing speed, response time, resource consumption, throughput.
- **S — Supportability**: Extensibility, adaptability, maintainability, compatibility, configurability, serviceability, testability.
- **Exam Trap**: **Portability is NOT part of FURPS** (\`P\` = Performance, NOT Portability!).

#### (C) ISO/IEC 9126 (and its successor ISO/IEC 25010)
- **ISO 9126** defines **6** core quality characteristics: *Functionality, Reliability, Usability, Efficiency, Maintainability, Portability*.
- **ISO/IEC 25010 (SQuaRE)** expanded this to **8** characteristics by promoting *Security* and *Compatibility* to top-level attributes alongside *Functional Suitability, Performance Efficiency, Usability, Reliability, Maintainability, Portability*.

### 3. Computer Diligence Note
A classic fundamental question occasionally grouped here (\`ch09-q0069\`) asks: *Which property allows a computer to work continuously for hours without creating errors or fatigue/grumbling?* The answer is **Diligence** (as distinct from Accuracy, Versatility, and Speed).`,
    keyPoints: [
      'SQA = Software Quality Assurance: establishes and enforces standards and processes to improve software quality.',
      'Dependability: Availability = deliver services when requested; Reliability = deliver services as specified without failure.',
      'External software product qualities: Correctness, Reliability, Robustness, Efficiency, Usability.',
      'McCall\'s 3 aspects: Product Operation, Product Revision, Product Transition (NOT Production costs & scheduling!).',
      'HP FURPS = Functionality, Usability, Reliability, Performance, Supportability (Portability is NOT in FURPS!).',
      'ISO 9126 has 6 characteristics; ISO 25010 has 8 characteristics.',
      'Portability is a software PRODUCT quality, NOT a process quality.',
    ],
    tables: [
      {
        title: 'Comparison of Major Software Quality Models',
        headers: ['Quality Model', 'Organization / Author', 'Top-Level Categories / Factors', 'Classic Exam Trap'],
        rows: [
          ['McCall\'s Model (1977)', 'Jim McCall (US Air Force)', '3 Aspects: Operation, Revision, Transition (11 factors)', 'Does NOT include Production Costs & Scheduling'],
          ['FURPS (1987)', 'Hewlett-Packard (Grady)', 'Functionality, Usability, Reliability, Performance, Supportability', 'P = Performance; Portability is NOT in FURPS!'],
          ['ISO/IEC 9126', 'ISO / IEC', '6 Factors: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability', 'Portability IS included here (unlike FURPS)'],
          ['ISO/IEC 25010', 'ISO / IEC (SQuaRE)', '8 Factors (adds Security & Compatibility to ISO 9126)', 'Supersedes ISO 9126'],
        ],
      },
      {
        title: 'Quality Assurance (QA) vs Quality Control (QC)',
        headers: ['Dimension', 'Quality Assurance (QA / SQA)', 'Quality Control (QC)'],
        rows: [
          ['Primary Focus', 'Process-oriented (how software is built)', 'Product-oriented (what was built)'],
          ['Core Goal', 'Defect Prevention', 'Defect Detection & Correction'],
          ['Activities', 'Standards, process audits, checklists, training', 'Unit/System testing, code reviews, walkthroughs'],
          ['Responsibility', 'Everyone + independent SQA group', 'Testers, reviewers, QA/QC verification engineers'],
        ],
      },
    ],
    commonMisconceptions: [
      'Trap: Thinking "P" in FURPS stands for Portability. FALSE! P stands for Performance; Portability is NOT a FURPS attribute.',
      'Trap: Confusing Availability with Reliability. A system that crashes briefly every hour but restarts in 1 millisecond has very high Availability (~99.9999%) yet poor Reliability!',
    ],
    examTips: [
      'Direct PDF hits: Availability ("deliver services when requested") & Reliability ("deliver services as specified") (ch09-q0065).',
      'SQA = Software Quality Assurance (ch09-q0068, ch09-q0082).',
      'McCall\'s excluded distractor = "Production costs and scheduling" (ch09-q0076); FURPS excluded distractor = "Portability" (ch09-q0079); Non-process quality = "Portability" (ch09-q0081).',
    ],
    realWorldApplications: [
      'Cloud SLAs (e.g., AWS 99.99% uptime) contractually quantify Availability, while banking ledgers prioritize Correctness, Integrity, and Reliability.',
    ],
    connectionsToOtherTopics: [
      'Metrics that quantify these quality factors are covered next in th-09-02-02, and quantitative reliability/availability formulas appear in th-09-06-02.',
    ],
    pdfQuestionIds: [
      'ch09-q0065', 'ch09-q0068', 'ch09-q0069', 'ch09-q0075', 'ch09-q0076',
      'ch09-q0079', 'ch09-q0081', 'ch09-q0082',
    ],
  },

  // =========================================================================
  // 09-02 Topic 2 of 2: Software Metrics (LOC, FP, Halstead, Cyclomatic Complexity, Fog Index)
  // =========================================================================
  {
    subChapterId: '09-02',
    topicId: 'th-09-02-02',
    title: 'Software Metrics & Measurement: Direct/Indirect, LOC, Function Points (FP), Halstead, Fan-In/Out, Cyclomatic Complexity & Fog Index',
    summaryIntro:
      'Lord Kelvin\'s engineering maxim — "If you cannot measure it, you cannot improve it" — drives Software Metrics. From direct size metrics (LOC) and language-independent Function Points (FP) to McCabe\'s Cyclomatic Complexity V(G), Halstead\'s Software Science, Fan-in/Fan-out, and Gunning\'s Fog Index, metrics allow engineers to estimate cost, quantify complexity, and guide testing scientifically.',
    definitions: [
      {
        term: 'Product, Process & Project Metrics',
        englishDefinition:
          'Product metrics measure characteristics of the software itself (size, complexity, design features, performance, quality). Process metrics measure effectiveness of the development process (defect removal efficiency, cycle time). Project metrics track execution (effort, schedule, cost variance).',
        hinglishExplanation:
          '**Product metrics** software ke gun naapte hain (jaise size aur complexity); **Process metrics** banane ke tareeke ki efficiency naapte hain; aur **Project metrics** budget, schedule aur team progress track karte hain.',
      },
      {
        term: 'Direct vs Indirect Measures',
        englishDefinition:
          'Direct measures are obtained immediately from an attribute without intermediate derivation (e.g., LOC, execution speed, memory size, defects reported, cost, effort). Indirect measures are derived/inferred qualities (e.g., functionality, quality, complexity, efficiency, reliability, maintainability).',
        hinglishExplanation:
          'Jo cheez seedha ginkar ya naapkar mil jaye (LOC, cost, defects, execution time) woh **Direct Measure** hai. Jo cheez kai factors ko milakar anuman se nikalni pade (Quality, Complexity, Reliability, Maintainability) woh **Indirect Measure** hai.',
      },
      {
        term: 'Function Point (FP) Metric',
        englishDefinition:
          'Introduced by Allan Albrecht (IBM, 1979), a programming-language-independent size metric estimating software functionality from five information-domain counts (EI, EO, EQ, ILF, EIF) adjusted by 14 General System Characteristics.',
        hinglishExplanation:
          'LOC language par depend karta hai (Java mein zyada lines, Python mein kam), lekin **Function Points (FP)** programming language se bilkul independent hai! Yeh software ke user-visible functions (inputs, outputs, inquiries, files, external interfaces) ko ginkar project size batata hai.',
      },
      {
        term: 'McCabe\'s Cyclomatic Complexity V(G)',
        englishDefinition:
          'A structural software metric derived from a program\'s Control Flow Graph (CFG) that quantifies logical complexity and gives the exact upper bound on the number of linearly independent paths required for Basis Path Testing.',
        hinglishExplanation:
          'Cyclomatic Complexity $V(G)$ program ke andar kitne independent execution paths (decisions/branches) hain yeh batata hai. Yaad rakho: yeh **size metric NAHI** hai — yeh ek **complexity / control-flow metric** hai!',
      },
      {
        term: 'Gunning\'s Fog Index',
        englishDefinition:
          'A readability metric for technical documentation and specifications that estimates the years of formal education needed to understand a document based on average sentence length and percentage of complex (3+ syllable) words.',
        hinglishExplanation:
          'Software documents (jaise SRS ya user manual) kitne aasan ya mushkil hain padhne mein, yeh **Fog Index** se naapa jata hai — jo average sentence length aur lambe words ke ratio par aadharit hota hai.',
      },
    ],
    detailedContent: `### 1. Effective Software Metric Attributes & Classification
Pressman lists essential attributes of effective software metrics: simple & computable, empirically & intuitively persuasive, consistent & objective, consistent in units, **programming-language independent**, and an effective mechanism for high-quality feedback.
- **Exam Trap (\`ch09-q0071\`)**: *"Which attribute should NOT be encompassed by effective software metrics?"* Answer: **Programming language dependent**!

**Size-Oriented vs Function-Oriented vs Extended FP vs Object-Oriented Metrics**:
- **Size-Oriented Metrics**: Direct counts normalized by KLOC (Errors/KLOC, Defects/KLOC, \$/KLOC, Pages of doc/KLOC). Simple to compute, but **language-dependent** and penalize well-designed concise code.
- **Function-Oriented Metrics (Function Points)**: Originally designed for **business information systems**; counts 5 parameters — External Inputs (EI), External Outputs (EO), External Inquiries (EQ), Internal Logical Files (ILF), and **External Interface Files (EIF)** — weighted by Simple/Average/Complex weights to get **UFP (Unadjusted Function Points)**, then multiplied by **VAF (Value Adjustment Factor)** built from **14 Complexity Adjustment Factors** ($F_1 \\dots F_{14}$, each scored $0$ to $5$).
- **Extended Function Point Metrics (Feature Points)**: Extends FP by adding a 6th parameter — **Algorithms** — making it suitable for real-time, embedded, and engineering systems!

### 2. Halstead's Software Science Metrics
Maurice Halstead modeled program complexity from four basic token counts:
- $n_1$ = number of **distinct operators**, $n_2$ = number of **distinct operands**
- $N_1$ = total occurrences of operators, $N_2$ = total occurrences of operands
- **Program Vocabulary**: $n = n_1 + n_2$
- **Program Length**: $N = N_1 + N_2$ (Estimated length $\\hat{N} = n_1 \\log_2 n_1 + n_2 \\log_2 n_2$)
- **Program Volume**: $V = N \\log_2 n$ (bits required to encode the program)
- **Difficulty**: $D = \\frac{n_1}{2} \\times \\frac{N_2}{n_2}$
- **Effort**: $E = D \\times V$ (elementary mental discriminations)

### 3. Structural Design Metrics: Fan-In, Fan-Out & Cyclomatic Complexity
- **Fan-In** of module $M$: Number of other modules that **call/control** module $M$ (high fan-in indicates strong reuse, e.g., a shared utility logger).
- **Fan-Out** of module $M$: Number of other modules **called/controlled by** module $M$ (excessive fan-out indicates high complexity and poor decomposition).
- **Henry-Kafura Information Flow Complexity**: $IFC(M) = \\text{Length}(M) \\times (\\text{Fan-in} \\times \\text{Fan-out})^2$.
- **McCabe's Cyclomatic Complexity $V(G)$** can be computed in **three equivalent ways** for a single-component Control Flow Graph $G$:
  1. $V(G) = E - N + 2$ (where $E$ = edges, $N$ = nodes; for $P_c$ connected components, $E - N + 2P_c$)
  2. $V(G) = P + 1$ (where $P$ = number of **predicate / decision nodes** — nodes with out-degree 2; compound conditions like \`if (a && b)\` count as 2 binary predicates!)
  3. $V(G) = R$ (number of enclosed + outer **regions** in a planar flow graph)
- **Interpretation**: $V(G) \\le 10$ = simple, low risk; $11\\text{–}20$ = moderate risk; $> 20$ = high risk, refactor recommended!
- **Note**: Cyclomatic complexity is a **complexity metric**, NOT a size metric (\`ch09-q0080\`). Also, in design metrics, **Consistency** (along with compactness in LOC) and **Coupling** (strength of module interconnections, where lower coupling = better modularity) are key indicators evaluated in exam MCQs.`,
    keyPoints: [
      'Size and complexity are Product Metrics; effective metrics MUST be programming-language independent.',
      'Direct measures: LOC, execution speed, cost, defects. Indirect measures: quality, functionality, complexity, efficiency, reliability, maintainability.',
      'Function Point (FP) uses 5 parameters (EI, EO, EQ, ILF, EIF) + 14 Complexity Adjustment Factors (each 0–5); VAF = 0.65 + 0.01 * Sum(Fi).',
      'Cyclomatic Complexity V(G) = E - N + 2 = P + 1 = R; it is a Complexity Metric, NOT a Size Metric.',
      'Gunning\'s Fog Index measures document readability using average sentence length and complex word percentage.',
      'Fan-In = callers of a module (reuse); Fan-Out = modules called by a module (control complexity).',
      'Halstead Volume V = N * log2(n) and Effort E = D * V.',
    ],
    formulas: [
      {
        name: 'Function Point (FP) & Value Adjustment Factor (VAF)',
        formula: 'FP = UFP × [0.65 + 0.01 × Σ(F_i)]  (i = 1 to 14)',
        variables: 'UFP = Unadjusted Function Points (weighted sum of EI, EO, EQ, ILF, EIF); F_i ∈ {0..5} for 14 General System Characteristics',
        derivationOrNote: 'Since Σ(F_i) ranges from 0 to 70, VAF ranges strictly between 0.65 and 1.35 (±35% adjustment).',
        example: 'If UFP = 200 and all 14 factors are average (F_i = 3, ΣF_i = 42): VAF = 0.65 + 0.42 = 1.07 -> FP = 200 × 1.07 = 214 FP.',
      },
      {
        name: 'McCabe\'s Cyclomatic Complexity V(G)',
        formula: 'V(G) = E - N + 2 = P + 1 = R',
        variables: 'E = edges in CFG, N = nodes in CFG, P = binary predicate/decision nodes, R = planar regions (including outer region)',
        derivationOrNote: 'Gives the exact number of linearly independent paths in the basis set — the minimum number of test cases required for 100% branch/basis-path coverage.',
        example: 'A function with 3 binary if/while decisions has P = 3 -> V(G) = 3 + 1 = 4 independent paths.',
      },
      {
        name: 'Gunning\'s Fog Index (Readability Metric)',
        formula: 'Fog Index = 0.4 × [ (Words / Sentences) + 100 × (Complex Words / Words) ]',
        variables: 'Complex Words = words having 3 or more syllables',
        derivationOrNote: 'Estimates the years of formal education needed to comprehend technical documentation on a first reading.',
        example: 'Avg sentence length = 15 words, 10% complex words -> Fog Index = 0.4 × (15 + 10) = 10.0.',
      },
      {
        name: 'Halstead Software Science Metrics',
        formula: 'n = n1 + n2;  N = N1 + N2;  V = N × log2(n);  D = (n1 / 2) × (N2 / n2);  E = D × V',
        variables: 'n1, n2 = unique operators/operands; N1, N2 = total operators/operands; V = Volume; D = Difficulty; E = Effort',
        derivationOrNote: 'Language-level lexical complexity metric estimating cognitive effort and bug density (Estimated Bugs B = V / 3000).',
      },
    ],
    codeSnippets: [
      {
        title: 'Control Flow Example for Cyclomatic Complexity V(G)',
        language: 'javascript',
        code: `function classifyScore(score) {
  let grade = "F";          // Node 1 (Start)
  if (score >= 90) {        // Node 2 (Predicate 1)
    grade = "A";            // Node 3
  } else if (score >= 60) { // Node 4 (Predicate 2)
    grade = "P";            // Node 5
  }
  return grade;             // Node 6 (Exit)
}

console.log(classifyScore(95), classifyScore(70), classifyScore(40));`,
        output: `A P F`,
        explanation:
          'This function has N = 6 nodes, E = 7 edges, and P = 2 predicate nodes (Nodes 2 and 4). By all three formulas: V(G) = E - N + 2 = 7 - 6 + 2 = 3; V(G) = P + 1 = 2 + 1 = 3; and Regions R = 3 (two inner loops + one outer region). Exactly 3 basis test cases (95, 70, 40) cover every independent path!',
      },
    ],
    diagrams: [
      {
        title: 'Control Flow Graph (CFG) of classifyScore()',
        caption: 'N = 6 nodes, E = 7 edges, P = 2 predicate nodes (2, 4), R = 3 regions => V(G) = 3.',
        ascii: `       (1: Start)
           |
           v
       (2: >=90?) ----True----> (3: "A")
           |                       |
         False                     |
           v                       |
       (4: >=60?) ----True----> (5: "P")
           |                       |
         False                     |
           \\                       |
            +--------> (6: Exit) <-+`,
      },
    ],
    workedExamples: [
      {
        title: 'Complete Function Point (FP) Calculation',
        problem:
          'A library application has 10 External Inputs (weight 4), 6 External Outputs (weight 5), 4 External Inquiries (weight 4), 3 Internal Logical Files (weight 10), and 2 External Interfaces (weight 7). All 14 complexity adjustment factors are rated "Average" (value = 3). Compute UFP, VAF, and final FP.',
        steps: [
          'Step 1 (Compute UFP): UFP = (10×4) + (6×5) + (4×4) + (3×10) + (2×7) = 40 + 30 + 16 + 30 + 14 = 130.',
          'Step 2 (Sum of 14 Factors): Σ(F_i) = 14 × 3 = 42.',
          'Step 3 (Compute VAF): VAF = 0.65 + (0.01 × 42) = 0.65 + 0.42 = 1.07.',
          'Step 4 (Compute FP): FP = UFP × VAF = 130 × 1.07 = 139.1 Function Points.',
        ],
        finalAnswer: 'UFP = 130, VAF = 1.07, Final FP = 139.1.',
      },
      {
        title: 'Cyclomatic Complexity with Compound Predicate',
        problem:
          'Compute Cyclomatic Complexity V(G) for a code block containing: one `if (x > 0 && y > 0)`, one `while (i < n)`, and one simple `if (flag)`.',
        steps: [
          'Step 1: Count binary predicates carefully! Compound condition `x > 0 && y > 0` splits into 2 binary decisions (2 predicates).',
          'Step 2: `while (i < n)` contributes 1 predicate; `if (flag)` contributes 1 predicate.',
          'Step 3: Total binary predicates P = 2 + 1 + 1 = 4.',
          'Step 4: Apply McCabe\'s formula: V(G) = P + 1 = 4 + 1 = 5.',
        ],
        finalAnswer: 'V(G) = 5 independent paths.',
      },
    ],
    commonMisconceptions: [
      'Trap: Treating Cyclomatic Complexity as a Size Metric. FALSE! LOC and Function Points are size metrics; Cyclomatic Complexity is a structural control-flow complexity metric (ch09-q0080).',
      'Trap: Treating Quality, Reliability, or Maintainability as Direct Measures. FALSE! They are Indirect Measures (ch09-q0067, ch09-q0077).',
      'Trap: Forgetting to split compound boolean conditions (`&&`, `||`) when using V(G) = P + 1.',
    ],
    examTips: [
      'Memorize V(G) = P + 1 (predicate nodes + 1) AND E - N + 2 AND R (regions) (ch09-q0072).',
      'Fog Index = average length of words and sentences in documents (ch09-q0073).',
      'Effective metrics MUST NOT be programming-language dependent (ch09-q0071).',
      'Function Points = 14 complexity adjustment factors (ch09-q0106) and primary language-independent project size metric (ch09-q0083).',
    ],
    realWorldApplications: [
      'Static analyzers like SonarQube automatically flag functions with Cyclomatic Complexity > 15 to enforce maintainability gates in CI pipelines.',
      'Government IT tenders frequently price software bids using IFPUG Function Point counts before selecting a programming language.',
    ],
    connectionsToOtherTopics: [
      'Function Points directly feed into effort estimation (09-04), and Cyclomatic Complexity drives White-Box Basis Path Testing (09-06).',
    ],
    pdfQuestionIds: [
      'ch09-q0066', 'ch09-q0067', 'ch09-q0070', 'ch09-q0071', 'ch09-q0072', 'ch09-q0073',
      'ch09-q0074', 'ch09-q0077', 'ch09-q0078', 'ch09-q0080', 'ch09-q0083',
    ],
  },

  // =========================================================================
  // 09-03: Requirements Analysis and Specification (40 PDF Qs)
  // Topic 1 of 2: RE Process, Feasibility, Elicitation, FR/NFR, IEEE 830 SRS, Validation
  // =========================================================================
  {
    subChapterId: '09-03',
    topicId: 'th-09-03-01',
    title: 'Requirements Engineering Process, Feasibility Study, Elicitation, FR vs NFR & IEEE 830 SRS',
    summaryIntro:
      'Requirements Engineering (RE) bridges the gap between vague customer wishes and a precise, verifiable Software Requirements Specification (SRS). Because fixing a requirement error after deployment can cost 50–100× more than catching it during analysis, mastering Feasibility, Elicitation, Functional vs Non-Functional Requirements, IEEE 830 SRS characteristics, and Requirements Validation is vital.',
    definitions: [
      {
        term: 'Requirements Engineering (RE)',
        englishDefinition:
          'The systematic process of gathering software requirements from stakeholders, analyzing, documenting, validating, and managing them throughout the software lifecycle.',
        hinglishExplanation:
          'Client se requirements samajhna (Elicitation), unka analysis karna, unhe cleanly likhna (Specification/SRS), check karna (Validation), aur badlav ko track karna (Management) — is poore process ko Requirements Engineering kehte hain.',
      },
      {
        term: 'SRS (Software / System Requirements Specification)',
        englishDefinition:
          'A formal, comprehensive "Black-Box Specification" document (standardized by IEEE 830) that completely describes WHAT the software system must do and its external constraints, WITHOUT prescribing HOW it will be internally implemented.',
        hinglishExplanation:
          'SRS client aur developer ke beech ka legal contract hota hai. Yeh ek **Black-Box Specification** hai — yani sirf yeh batata hai ki software **KYA** karega (inputs, outputs, constraints), **KAISE** karega (algorithms ya code implementation) SRS mein KABHI nahi likhte!',
      },
      {
        term: 'Functional vs Non-Functional Requirements (FR vs NFR)',
        englishDefinition:
          'Functional Requirements specify the services, behaviors, and input-to-output transformations the system must provide. Non-Functional Requirements (NFRs) specify quality constraints on how the system performs (performance, security, reliability, usability, portability, regulatory compliance).',
        hinglishExplanation:
          '**Functional Requirement** = "System kya kaam karega?" (jaise login verify karna, bill print karna, user interaction). **Non-Functional Requirement** = "System kitni acchi tarah kaam karega?" (jaise 2 second response time, 99.9% uptime, encryption).',
      },
      {
        term: 'Feasibility Study',
        englishDefinition:
          'An early evaluation determining whether a proposed project is viable across Technical (including project size & technology), Economic (financial ROI), Operational, Schedule (time), and Resource/Legal constraints.',
        hinglishExplanation:
          'Project start karne se pehle check kiya jata hai ki kya yeh technical, financial, time aur resource ke hisab se banana possible aur faydemand hai — yahi Feasibility Study hai. Project size **Technical Feasibility** se juda hota hai.',
      },
      {
        term: 'W^5HH Principle (Barry Boehm)',
        englishDefinition:
          'A project & requirements scoping framework asking seven essential questions: Why (objective), What (scope), When (schedule), Who (responsibilities), Where (organizational location), How (technical/management strategy), and How much (resources/budget).',
        hinglishExplanation:
          'Barry Boehm ka **W5HH Principle** 5 W aur 2 H sawalon se poore project ka objective, responsibilities, schedule aur budget clear kar deta hai.',
      },
    ],
    detailedContent: `### 1. Phases of Requirements Engineering
The classic RE lifecycle consists of five core activities:
1. **Feasibility Study**: Evaluates technology, finance, time, and resource constraints (TELOS: Technical, Economic, Legal, Operational, Schedule). Note: **Project Size** relates directly to **Technical Feasibility**!
2. **Requirements Elicitation & Analysis**: Meeting customers (Requirement Gathering) to answer *"Who will use the system, What it will do, Where and When it will be used"*. Techniques include Interviews, **Brainstorming** (group technique to generate ideas rapidly), JAD (Joint Application Development), Questionnaires, Prototyping, Ethnography, and **Requirements Prioritization & Negotiation**.
3. **Requirements Specification (SRS)**: Documenting requirements formally in IEEE 830 format.
4. **Requirements Validation**: Checking that the SRS reflects the customer's real needs using **Collaborative Document Inspection**, reviews, prototyping, and test-case generation.
5. **Requirements Management**: Tracking evolving requirements and dependencies using a **Requirements Traceability Matrix / Table** (Source, Requirement, Design, Interface traceability — note **"Page Traceability Table"** is NOT a real RM artifact!).

> **Exam Trap (\`ch09-q0087\`)**: **Component Specification** belongs to Software Design — it is **NOT** a phase of Requirements Engineering!

### 2. Functional vs Non-Functional Requirements Taxonomy (Sommerville)
Sommerville classifies **Non-Functional Requirements (NFRs)** into three exact categories:
1. **Product Requirements**: Efficiency (performance, space), Reliability, Portability, Usability.
2. **Organizational Requirements**: Delivery, Implementation standards, Process standards.
3. **External Requirements**: Interoperability, Legislative/Regulatory, Ethical.
- **Exam Traps**: **"Umbrella Requirements"** (\`ch09-q0088\`) and **"Physical Requirements"** (\`ch09-q0123\`) are NOT valid software/NFR categories! **"User interaction"** (\`ch09-q0110\`) is a functional behavior, NOT a non-functional requirement!

### 3. IEEE 830 SRS Characteristics (8 Mandatory Properties)
Memorize every single IEEE 830 characteristic and its exact one-line definition — these appear verbatim in MCQs:
1. **Correct**: Every stated requirement reflects an actual customer need.
2. **Unambiguous**: Every requirement has **one and only one interpretation** (\`ch09-q0116\`).
3. **Complete**: Includes all significant requirements, edge cases, responses to valid/invalid inputs, and zero "TBD" placeholders.
4. **Consistent**: **No subset of individual requirements conflicts** with each other (\`ch09-q0114\`).
5. **Ranked for Importance and/or Stability**: Essential vs conditional vs optional.
6. **Verifiable**: Every requirement can be checked by a **finite, cost-effective process** (\`ch09-q0112\`).
7. **Modifiable**: Structured cleanly (table of contents, cross-references, no redundancy) so edits don't ripple destructively.
8. **Traceable**: Backward-traceable to origin (stakeholder/business rule) and forward-traceable to design & test cases.

- **Critical Exam Traps**:
  - **Algorithms for software implementation** are **NEVER** included in an SRS (\`ch09-q0086\`) — SRS is a **Black-Box Specification** (\`ch09-q0099\`).
  - **Reliability** is a *software product* quality attribute, **NOT** an SRS document characteristic (\`ch09-q0111\`).

### 4. Specificity of Requirements, Jackson's Principle & Formal Methods
- **Specificity of Requirements ($Q_1$)**: Measures lack of ambiguity across reviewers:
  $$Q_1 = \\frac{n_{ui}}{n_r}$$
  where $n_{ui}$ ($n_1$) = number of requirements for which all reviewers had an identical interpretation, and $n_r$ ($n_2$) = total number of requirements. Ideal value: $Q_1 \\to 1$ (\`ch09-q0089\`).
- **Jackson's Principle** (Michael Jackson's Problem Frames / Requirements Engineering): Grounded in three precise pillars — **Designation** (binding terms to real-world phenomena), **Definitions** (defining new terms from designations), and **Refutable Assertions** (statements about the world that can be empirically verified or falsified) (\`ch09-q0097\`).
- **Formal Methods**: Specify and verify critical requirements using rigorous **Mathematical notation** (e.g., Z notation, VDM, B-Method, Petri Nets) to eliminate natural-language ambiguity (\`ch09-q0115\`).
- **Agile Unpredictability**: Agile manages unpredictable changing requirements not by freezing exhaustive upfront specs, but through **incremental delivery and short customer feedback loops** (\`ch09-q0109\`).`,
    keyPoints: [
      'Analysis phase answers: Who will use the system, What it will do, Where and When it will be used.',
      'Feasibility evaluates Technology (including project size), Finance, Time, and Resources.',
      'SRS (Software Requirements Specification) is a Black-Box specification; it NEVER includes implementation algorithms.',
      'IEEE 830 SRS 8 characteristics: Correct, Unambiguous (1 interpretation), Complete, Consistent (no conflict), Ranked, Verifiable (cost-effective check), Modifiable, Traceable — Reliability is NOT an SRS characteristic.',
      'Specificity of requirements Q1 = n1 / n2 (identical-interpretation requirements / total requirements).',
      'Jackson\'s Principle rests on Designation, Definitions, and Refutable Assertions.',
      'Formal methods predominantly use Mathematical notation.',
      'Collaborative Document Inspection is used in Requirements Validation; Brainstorming is a group Elicitation technique.',
      'W^5HH Principle (Barry Boehm) covers Project Objective, Scope, Schedule, Responsibilities, Location, Strategy, and Budget.',
    ],
    formulas: [
      {
        name: 'Specificity (Lack of Ambiguity) of Requirements',
        formula: 'Q1 = n1 / n2',
        variables: 'n1 = number of requirements having a single identical interpretation across all reviewers; n2 = total number of requirements',
        derivationOrNote: 'Closer Q1 is to 1.0, the less ambiguous the SRS document is. A low Q1 signals vague phrasing requiring rewriting.',
        example: 'If 45 out of 50 SRS requirements have identical interpretations by all reviewers, Q1 = 45/50 = 0.90 (90% specific).',
      },
    ],
    tables: [
      {
        title: 'Functional Requirements vs Non-Functional Requirements',
        headers: ['Aspect', 'Functional Requirements (FR)', 'Non-Functional Requirements (NFR)'],
        rows: [
          ['Core Question', 'WHAT should the system do?', 'HOW WELL should the system perform?'],
          ['Scope', 'Specific features, business rules, calculations, user interactions', 'System-wide quality constraints & operational limits'],
          ['Examples', 'Authenticate user via OTP, compute GST invoice, generate PDF', 'Response time < 200ms, 99.99% availability, AES-256 encryption'],
          ['Validation Method', 'Functional / Black-Box testing (Use Cases)', 'Load, stress, security, usability, and compliance testing'],
          ['Failure Impact', 'Missing or broken feature', 'Unusable, slow, insecure, or unscalable system'],
        ],
      },
      {
        title: 'IEEE 830 SRS Characteristics — One-Line Exam Key',
        headers: ['SRS Property', 'Exact Meaning (Exam Trigger Phrase)'],
        rows: [
          ['Unambiguous', 'Every requirement has ONLY ONE interpretation'],
          ['Consistent', 'No subset of individual requirements conflicts with another'],
          ['Verifiable', 'Every requirement can be checked by a finite, cost-effective process'],
          ['Complete', 'All needed functions, responses, and constraints included; no TBDs'],
          ['Modifiable', 'Easy to update without breaking structure or creating duplicates'],
          ['Traceable', 'Origin (backward) and downstream design/tests (forward) are linked'],
        ],
      },
    ],
    commonMisconceptions: [
      'Trap: "SRS includes algorithms and source code pseudocode." FALSE! SRS is strictly a Black-Box Specification stating WHAT, never implementation algorithms (ch09-q0086, ch09-q0099).',
      'Trap: "Reliability is a characteristic of a good SRS document." FALSE! Reliability is a software product attribute, NOT an IEEE 830 SRS characteristic (ch09-q0111).',
      'Trap: "Component specification is part of Requirements Engineering." FALSE! It belongs to Software Design (ch09-q0087).',
    ],
    examTips: [
      'Direct word-match goldmine: "only one interpretation" -> Unambiguous (ch09-q0116); "no conflict" -> Consistent (ch09-q0114); "checked by cost-effective process" -> Verifiable (ch09-q0112).',
      'Remember non-examples tested directly: NOT an NFR = "Umbrella Requirements" (ch09-q0088) / "User interaction" (ch09-q0110); NOT in RM = "Page Traceability Table" (ch09-q0096); NOT a software requirement = "Physical requirements" (ch09-q0123).',
      'Remember Validation checks both conformance to specs AND customer expectations (ch09-q0108); Validity checks real need of system.',
    ],
    realWorldApplications: [
      'Banking, railway ticketing (IRCTC), and telecom contracts legally bind vendors to IEEE 830 SRS documents before architecture sign-off.',
    ],
    connectionsToOtherTopics: [
      'Structured requirements modeling tools (DFD, ERD, State Diagrams) are detailed next in th-09-03-02.',
    ],
    pdfQuestionIds: [
      'ch09-q0084', 'ch09-q0085', 'ch09-q0086', 'ch09-q0087', 'ch09-q0088', 'ch09-q0089',
      'ch09-q0090', 'ch09-q0091', 'ch09-q0092', 'ch09-q0093', 'ch09-q0095', 'ch09-q0096',
      'ch09-q0097', 'ch09-q0098', 'ch09-q0099', 'ch09-q0105', 'ch09-q0106', 'ch09-q0107',
      'ch09-q0108', 'ch09-q0109', 'ch09-q0110', 'ch09-q0111', 'ch09-q0112', 'ch09-q0113',
      'ch09-q0114', 'ch09-q0115', 'ch09-q0116', 'ch09-q0117', 'ch09-q0119', 'ch09-q0121',
      'ch09-q0122', 'ch09-q0123',
    ],
  },

  // =========================================================================
  // 09-03 Topic 2 of 2: Requirements Modeling (DFD, ERD, Decision Tables, State Diagrams)
  // =========================================================================
  {
    subChapterId: '09-03',
    topicId: 'th-09-03-02',
    title: 'Requirements Modeling: Data Flow Diagrams (DFD / Bubble Chart), Data Dictionary, ERD, Decision Tables & Walkthroughs',
    summaryIntro:
      'Visual requirements models translate pages of prose into unambiguous graphical blueprints. Data Flow Diagrams (DFDs — also called Bubble Charts), Entity-Relationship Diagrams (ERDs), State Transition Diagrams, and Decision Tables capture data flow, data structure, control behavior, and complex business rules clearly for both customers and designers.',
    definitions: [
      {
        term: 'Data Flow Diagram (DFD / Bubble Chart)',
        englishDefinition:
          'A graphical flow-oriented modeling technique that represents how data enters a system, is transformed by processes (bubbles), stored in repositories (data stores), and leaves to external entities.',
        hinglishExplanation:
          'DFD ka doosra naam **Bubble Chart** hai! Yeh dikhata hai ki system mein data kahan se aata hai (External Entity), kaun usey process karta hai (Circle/Bubble), kahan save hota hai (Data Store), aur kahan jaata hai (Arrows).',
      },
      {
        term: 'Context Diagram (Level-0 DFD)',
        englishDefinition:
          'The highest-level DFD (Level 0) representing the entire software system as a single central process bubble interacting with all external entities via incoming and outgoing data flows.',
        hinglishExplanation:
          'Level-0 DFD ko hi **Context Diagram** kehte hain — ismein poora software sirf **ek single bubble** ke roop mein dikhta hai jo bahar ke users/entities se data leta aur deta hai (ismein koi data store nahi hota).',
      },
      {
        term: 'Data Store (in DFD)',
        englishDefinition:
          'A passive repository of data at rest (such as a database table, file, or ledger), represented by two parallel horizontal lines (Yourdon-DeMarco) or an open-ended rectangle (Gane-Sarson).',
        hinglishExplanation:
          'DFD mein Data Store ka matlab hai **Repository of Data** — jahan data temporarily ya permanently save rehta hai (jaise Student_DB). Yaad rakho: data seedha ek Data Store se doosre Data Store mein nahi ja sakta, beech mein Process hona zaroori hai!',
      },
      {
        term: 'Code Walkthrough',
        englishDefinition:
          'An informal peer-review technique in which the author guides team members step-by-step through a code or specification document to detect logic defects and improve shared understanding.',
        hinglishExplanation:
          'Code Walkthrough ek **informal** analysis technique hai jisme code likhne wala developer khud teammates ko line-by-line code samjhata hai taaki bugs aur design flaws jaldi pakde ja sakein (yeh formal Inspection se alag hota hai).',
      },
    ],
    detailedContent: `### 1. The Four Elements of Pressman's Requirements Model
Pressman organizes the requirements analysis model into exactly **four** distinct modeling dimensions:
1. **Scenario-Based Elements**: Use Cases, Use Case Diagrams, User Stories, Activity Diagrams.
2. **Class-Based Elements**: Class Diagrams, CRC (Class-Responsibility-Collaborator) cards.
3. **Flow-Oriented Elements**: Data Flow Diagrams (DFDs), Control Flow Diagrams.
4. **Behavioral Elements**: State Transition Diagrams, Sequence Diagrams.
- **Exam Trap (\`ch09-q0118\`)**: **"Usage-based element"** is **NOT** one of the four elements of the requirements model!

### 2. Data Flow Diagrams (DFD) — Rules & Hierarchy
DFDs use exactly **four standard symbols**:
1. **External Entity (Source / Sink)**: Rectangle — actors or external systems outside the system boundary.
2. **Process (Transform / Bubble)**: Circle or rounded rectangle — transforms incoming data flows into outgoing data flows (named with Verb + Noun, e.g., *Validate Payment*).
3. **Data Store**: Two parallel lines or open-ended rectangle — passive **repository of data**.
4. **Data Flow**: Directed arrow — pipeline carrying named packets of data.

**Strict DFD Modeling Rules (Avoid Black Holes & Miracles!)**:
- **Balancing Rule**: Every data flow entering or leaving a parent process in Level-$k$ MUST appear identically at the boundary of its decomposed Level-$(k+1)$ diagram.
- **No direct Entity-to-Entity, Entity-to-Store, or Store-to-Store flow**: Every flow MUST pass through at least one Process!
- **No Black Holes** (process with inputs only, no outputs) and **No Miracles** (process with outputs only, no inputs).
- **DFDs do NOT show control flow, loops, or timing** — unlike Flowcharts! (Use Control Flow Diagrams or State Diagrams for timing/events.)

### 3. Complementary Modeling Tools
- **Data Dictionary**: Centralized metadata repository formally defining every data flow and data store in the DFD (using notation \`=\` is composed of, \`+\` AND, \`[]\` OR, \`{}\` iteration, \`()\` optional).
- **Entity-Relationship Diagram (ERD)**: Models static data structure — entities, attributes, and cardinality relationships (1:1, 1:N, M:N).
- **Decision Tables & Decision Trees**: Represent complex multi-condition business rules cleanly in 4 quadrants (Condition Stub, Condition Entry, Action Stub, Action Entry).
- **State Transition Diagram (STD)**: Models real-time system states, events, guard conditions, and transitions.

### 4. Cross-Referenced Concepts in 09-03 PDF
- **Software Reverse Engineering (\`ch09-q0100\`)**: The process of analyzing existing source code to recover its design and requirement specifications (detailed deeply in 09-05).
- **4 Maintenance Categories (\`ch09-q0094\`)**: Corrective (fix faults), Adaptive (new OS/hardware environment), Perfective (new features/performance), Preventive (proactive future-proofing).`,
    keyPoints: [
      'DFD is also called a Bubble Chart; Level-0 DFD is called a Context Diagram.',
      '4 DFD symbols: External Entity (rectangle), Process (circle/bubble), Data Store (parallel lines = repository of data), Data Flow (arrow).',
      'Pressman\'s 4 Requirements Model elements: Scenario-based, Class-based, Flow-oriented, Behavioral ("Usage-based" is NOT an element!).',
      'DFDs show DATA flow, never control loops or execution order (unlike Flowcharts).',
      'Code Walkthrough is an INFORMAL analysis technique (unlike Fagan Inspection, which is formal).',
      'Recovering design and SRS by analyzing existing code is called Software Reverse Engineering.',
    ],
    tables: [
      {
        title: 'DFD Symbols & Modeling Tools Quick Reference',
        headers: ['DFD Component', 'Yourdon-DeMarco Symbol', 'Gane-Sarson Symbol', 'Meaning & Rule'],
        rows: [
          ['External Entity', 'Rectangle', 'Shaded Square/Rectangle', 'Data source or destination outside system scope'],
          ['Process', 'Circle (Bubble)', 'Rounded Rectangle', 'Transforms input data flow into output data flow'],
          ['Data Store', 'Two Parallel Lines', 'Open-Ended Rectangle', 'Repository of data at rest (DB table, file)'],
          ['Data Flow', 'Labeled Directed Arrow', 'Labeled Directed Arrow', 'Data in motion; must touch at least one Process'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Level-0 (Context Diagram) vs Level-1 DFD — Online Exam Portal',
        caption: 'Level-0 collapses the entire system into a single bubble; Level-1 expands internal processes and data stores while preserving balanced boundary flows.',
        ascii: `=== LEVEL-0 DFD (CONTEXT DIAGRAM) ===
+---------+  Login, Answers   +--------------------+  Grade Report  +---------+
| Student | ----------------> |  0. Online Exam    | -------------> | Student |
+---------+                   |     System         |                +---------+
                              +--------------------+

=== LEVEL-1 DFD (DECOMPOSED) ===
+---------+ Credentials +--------------+ Valid User +---------------+
| Student | ----------> | 1.0 Auth     | ---------> | 2.0 Conduct   |
+---------+             +------+-------+            |     Exam      |
                               |                    +---+-------+---+
                               v                        |       |
                        ================                |       v Answers
                        D1 | Users_DB                   |  +---------------+
                        ================                |  | 3.0 Evaluate  |
                                                        |  |    & Grade    |
                        ================                |  +-------+-------+
                        D2 | Question_DB  <-------------+          |
                        ================                           v Grade Report
                                                              +---------+
                                                              | Student |
                                                              +---------+`,
      },
    ],
    commonMisconceptions: [
      'Trap: Drawing a DFD arrow directly from an External Entity to a Data Store. ILLEGAL in DFD! Every read or write must be mediated by a Process bubble.',
      'Trap: Thinking a Code Walkthrough is a formal inspection with strict metrics and moderator roles. FALSE! Walkthrough is informal; Inspection is formal (ch09-q0104).',
    ],
    examTips: [
      'Instant hits: DFD other name = Bubble Chart (ch09-q0101); Level-0 DFD = Context Diagram (ch09-q0103); Data Store = Repository of data (ch09-q0120).',
      '"Usage-based element" is NOT an element of the requirements model (ch09-q0118).',
      'Recovering design & SRS from code = Software Reverse Engineering (ch09-q0100).',
    ],
    realWorldApplications: [
      'Threat Modeling (STRIDE) in cybersecurity starts by drawing a Level-1 DFD with trust boundaries around processes and data stores.',
    ],
    connectionsToOtherTopics: [
      'Level-1/2 DFDs map directly to Structure Charts in Structured Design (09-05) via Transform and Transaction Analysis.',
    ],
    pdfQuestionIds: [
      'ch09-q0094', 'ch09-q0100', 'ch09-q0101', 'ch09-q0102', 'ch09-q0103',
      'ch09-q0104', 'ch09-q0118', 'ch09-q0120',
    ],
  },

  // =========================================================================
  // 09-04: Software Project Planning, Software Architecture (26 PDF Qs)
  // Topic 1 of 2: Project Planning, COCOMO, Putnam, Gantt/PERT/CPM, Risk Mgmt, CASE
  // =========================================================================
  {
    subChapterId: '09-04',
    topicId: 'th-09-04-01',
    title: 'Software Project Planning, Cost Estimation (COCOMO & Putnam), Scheduling (Gantt, PERT/CPM), Risk Management & CASE Tools',
    summaryIntro:
      'Effective Software Project Management prevents budget overruns and missed deadlines before coding even begins. This topic masters Barry Boehm\'s COCOMO models (Organic, Semi-Detached, Embedded), Putnam\'s Rayleigh law, FP-to-LOC effort estimation, Gantt vs PERT/CPM Critical Path scheduling, Risk Analysis (RMMM), and CASE tools.',
    definitions: [
      {
        term: 'COCOMO (Constructive Cost Model)',
        englishDefinition:
          'An empirical, algorithmic software cost estimation model proposed by Barry Boehm (1981) that estimates Effort (in Person-Months) and Development Time (in Months) as non-linear functions of estimated size in KLOC (Thousands of Lines of Code).',
        hinglishExplanation:
          'Barry Boehm ka **COCOMO (Constructive Cost Model)** project ke size (KLOC) se usmein lagne wala Effort (**Person-Months**) aur Time (Months) calculate karta hai. Yaad rakho: COCOMO ek empirical/algorithmic model hai, decomposition technique NAHI!',
      },
      {
        term: 'Person-Month (PM)',
        englishDefinition:
          'The standard unit of software engineering effort, representing the amount of work one average software developer completes in one calendar month.',
        hinglishExplanation:
          'Software project mein Effort ko **Person-Months (PM)** mein naapa jata hai — jaise 60 PM ka matlab 1 aadmi 60 mahine ya 10 log 6 mahine (ideally) kaam karein.',
      },
      {
        term: 'PERT & CPM (Network Scheduling Charts)',
        englishDefinition:
          'PERT (Program Evaluation and Review Technique) uses probabilistic three-point time estimates (Optimistic, Most Likely, Pessimistic) in a directed task network; CPM (Critical Path Method) uses deterministic durations to find the Critical Path — the longest path determining minimum project duration.',
        hinglishExplanation:
          'PERT chart boxes aur arrows ka network hota hai jo tasks ki dependencies aur **Critical Path** dikhata hai. Critical Path par kisi bhi task mein 1 din ki deri poore project ko 1 din late kar deti hai (Slack = 0).',
      },
      {
        term: 'Gantt Chart',
        englishDefinition:
          'A horizontal timeline bar chart used during the Project Planning phase to display project tasks against calendar time, showing start/end dates, duration, and completion progress.',
        hinglishExplanation:
          'Gantt chart Planning phase mein use hone wala simple bar chart hai jo har task ki start date, end date aur progress dikhata hai — lekin isse automatically PERT chart derive NAHI kiya ja sakta kyunki Gantt chart explicit task dependencies dikhane mein kamzor hai.',
      },
      {
        term: 'Risk Analysis & RMMM',
        englishDefinition:
          'Within Risk Management (Risk Identification → Risk Analysis → Risk Mitigation, Monitoring & Management — RMMM), Risk Analysis evaluates both the likelihood (probability) and consequences (impact) of each identified risk.',
        hinglishExplanation:
          'Risk Management mein har khatre (risk) ke hone ki sambhavna (likelihood) aur usse hone wale nuksan (consequences) ka hisaab lagana **Risk Analysis** kehlata hai. Risk Exposure = Probability × Impact.',
      },
      {
        term: 'CASE Tools (Computer-Aided Software Engineering)',
        englishDefinition:
          'Automated software tools that assist engineers across SDLC phases — Upper CASE (planning, analysis, design diagrams), Lower CASE (code generation, debugging, testing), and Integrated CASE (I-CASE) — reducing manual drudgery and improving quality.',
        hinglishExplanation:
          'CASE tools software banane wale developers ke liye automated madadgar tools hain jo repetitive kaam (drudgery) kam karte hain aur quality badhate hain.',
      },
    ],
    detailedContent: `### 1. Software Project Manager Responsibilities & Planning Core
A Software Project Manager is responsible for **all four pillars**: (1) Project Planning (identifying activities, milestones, and deliverables), (2) Project Status Tracking, (3) Resource & Staffing Level Estimation (allocating appropriate resources to the project), and (4) Risk Management.

**Estimation Methods**:
- **Decomposition Techniques**: Problem-based (LOC-based, FP-based) and Process-based decomposition.
- **Empirical / Algorithmic Models**: **COCOMO**, Putnam Model — note: **COCOMO is NOT a decomposition method** (\`ch09-q0146\`), and **Prototyping is NOT a project estimation technique** (\`ch09-q0129\`)!

### 2. Barry Boehm's COCOMO (Basic, Intermediate & Detailed)
COCOMO classifies projects into **three development modes**:
1. **Organic**: Small, simple projects (2–50 KLOC) with experienced teams and flexible requirements (e.g., payroll, inventory).
2. **Semi-Detached**: Medium-size mixed-experience teams (50–300 KLOC) with moderate constraints (e.g., compilers, database systems).
3. **Embedded**: Complex, tightly constrained real-time hardware/software systems (>300 KLOC) with rigid requirements (e.g., air-traffic control, missile guidance).

**Basic COCOMO Equations**:
$$E = a_b (\\text{KLOC})^{b_b} \\text{ Person-Months}, \\quad D = c_b (E)^{d_b} \\text{ Months}, \\quad P = \\frac{E}{D} \\text{ Persons}$$
- **Boehm's Simple LOC Model** (\`ch09-q0124\`): $E = 3.2 \\times (\\text{KLOC})^{1.05}$ (the Intermediate Organic baseline equation!).
- **Intermediate COCOMO** refines Basic COCOMO by multiplying by an **Effort Adjustment Factor (EAF)** = product of **15 Cost Drivers** grouped across Product, Hardware, Personnel, and Project attributes:
  $$E = a_i (\\text{KLOC})^{b_i} \\times \\text{EAF}$$
- **Detailed COCOMO** further allocates effort and cost drivers phase-by-phase across the entire SDLC.

### 3. Putnam Resource Allocation Model (Rayleigh-Norden Curve)
Lawrence Putnam modeled large software projects using the Rayleigh staffing curve:
$$L = C_k \\cdot K^{1/3} \\cdot t_d^{4/3} \\implies K = \\frac{L^3}{C_k^3 \\cdot t_d^4}$$
Notice the astonishing **inverse fourth-power trade-off** between Effort ($K$ or $E$) and Development Time ($t_d$ or $T$):
$$E \\propto \\frac{1}{T^4}$$
- **Massive Exam Favorite (\`ch09-q0148\`)**: Compressing a schedule slightly explodes effort dramatically — conversely, **doubling the development time ($2T$) reduces effort by a factor of $2^4 = 16$**! Thus a $100\\text{ PM}$ project drops to $100 / 16 = \\mathbf{6.25\\text{ PM}}$!

### 4. Scheduling: Gantt Charts vs PERT vs CPM
- **Gantt Chart**: Bar chart showing timeline and task overlap; used in the Planning phase (\`ch09-q0126\`).
- **PERT Chart**: Network of boxes/nodes showing task dependencies and milestones (\`ch09-q0130\`).
- **Exam Trap (\`ch09-q0131-p484-2\`)**: PERT charts **CANNOT** be derived automatically from Gantt charts (Gantt lacks dependency topology), whereas a Gantt chart *can* be drawn from a PERT/CPM schedule!
- **PERT Three-Point Expected Time**: $t_e = \\frac{t_o + 4t_m + t_p}{6}$ and Standard Deviation $\\sigma = \\frac{t_p - t_o}{6}$.
- **Critical Path**: The **longest-duration path** from Start to Finish in the activity network. Every activity on the Critical Path has **Zero Slack / Float** ($\\text{Float} = LS - ES = LF - EF = 0$).

### 5. Risk Management, Version Control & CASE Tools
- **Risk Exposure (RE)**: $RE = P(\\text{risk}) \\times \\text{Cost/Impact}$.
- **SCM Version Control**: Primary purpose is **to control and track changes made to software artifacts** over time (\`ch09-q0140\`).
- **CASE Tools**: Standard full form is **Computer-Aided Software Engineering** (note: one older exam question \`ch09-q0133\` contains a printing quirk listing "Code Aided Software Engineering" as option C when "Computer" was omitted — always prefer *Computer-Aided Software Engineering* if present!). CASE tools improve quality and reduce manual drudgery — they do NOT degrade quality!`,
    keyPoints: [
      'Effort is measured in Person-Months (PM); COCOMO = Constructive Cost Model (Barry Boehm).',
      'Boehm\'s Simple Model: E = 3.2 * (KLOC)^1.05; Basic Organic: E = 2.4 * (KLOC)^1.05.',
      'COCOMO is an empirical/algorithmic model — NOT a decomposition method; Prototyping is NOT an estimation technique.',
      'Putnam\'s Law: Effort E is inversely proportional to T^4; doubling schedule divides effort by 16 (100 PM -> 6.25 PM).',
      'Gantt charts are used in Planning; PERT charts consist of a network of boxes showing task dependencies.',
      'PERT charts CANNOT be auto-derived from Gantt charts; Critical Path = longest path with zero slack/float.',
      'Risk Analysis assesses likelihood (probability) and consequences (impact) of identified risks.',
      'Primary purpose of Version Control in SCM is to control changes made to software.',
    ],
    formulas: [
      {
        name: 'Basic COCOMO Equations',
        formula: 'E = a_b × (KLOC)^(b_b) PM;   D = c_b × (E)^(d_b) Months;   Staff = E / D',
        variables: 'KLOC = thousands of lines of code; a_b, b_b, c_b, d_b depend on Organic / Semi-Detached / Embedded mode',
        derivationOrNote: 'Intermediate COCOMO multiplies E by EAF (product of 15 cost drivers) using Intermediate coefficients a_i (3.2, 3.0, 2.8).',
        example: 'Organic 10 KLOC (Basic): E = 2.4 × 10^1.05 ≈ 26.9 PM; D = 2.5 × 26.9^0.38 ≈ 8.7 Months.',
      },
      {
        name: 'Putnam Effort-Schedule Trade-off Law',
        formula: 'E2 / E1 = (T1 / T2)^4',
        variables: 'E = project effort (PM), T = development schedule time',
        derivationOrNote: 'Effort scales inversely with the 4th power of delivery time. Compressing time is extraordinarily expensive!',
        example: 'E1 = 100 PM, T2 = 2*T1 => E2 = 100 × (1/2)^4 = 100 / 16 = 6.25 PM.',
      },
      {
        name: 'PERT Expected Time, Variance & Slack (Float)',
        formula: 't_e = (t_o + 4 t_m + t_p) / 6;   σ = (t_p - t_o) / 6;   Slack = LS - ES = LF - EF',
        variables: 't_o = optimistic, t_m = most likely, t_p = pessimistic; ES/EF = Early Start/Finish; LS/LF = Late Start/Finish',
        derivationOrNote: 'Critical activities have Slack = 0 and lie on the longest path through the PERT/CPM network.',
        example: 'If t_o = 2, t_m = 5, t_p = 14 days: t_e = (2 + 20 + 14)/6 = 6 days; σ = (14 - 2)/6 = 2 days.',
      },
    ],
    tables: [
      {
        title: 'COCOMO Basic & Intermediate Model Constants (Barry Boehm)',
        headers: ['Project Mode', 'Typical Size & Team', 'Basic a_b', 'Basic b_b', 'Intermediate a_i', 'c_b', 'd_b'],
        rows: [
          ['Organic', 'Small (2–50 KLOC), experienced, familiar', '2.4', '1.05', '3.2', '2.5', '0.38'],
          ['Semi-Detached', 'Medium (50–300 KLOC), mixed experience', '3.0', '1.12', '3.0', '2.5', '0.35'],
          ['Embedded', 'Large (>300 KLOC), rigid real-time/HW constraints', '3.6', '1.20', '2.8', '2.5', '0.32'],
        ],
      },
      {
        title: 'Gantt Chart vs PERT vs CPM',
        headers: ['Feature', 'Gantt Chart', 'PERT', 'CPM'],
        rows: [
          ['Representation', 'Horizontal bar chart over calendar', 'Network diagram (probabilistic)', 'Network diagram (deterministic)'],
          ['Time Estimates', 'Single deterministic duration', 'Three-point (t_o, t_m, t_p)', 'Single fixed duration per activity'],
          ['Dependencies & Critical Path', 'Poorly shown; cannot auto-derive PERT', 'Explicit dependencies & Critical Path', 'Explicit Critical Path & Cost-Time Crashing'],
          ['Best Use', 'Tracking daily schedule & milestones', 'R&D / uncertain software tasks', 'Well-known predictable construction/rollout tasks'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'PERT / CPM Activity Network & Critical Path',
        caption: 'Two paths exist: Start->A->C->End (3+5=8 wks) and Start->B->D->End (4+6=10 wks, CRITICAL PATH with Slack = 0).',
        ascii: `                 +---[A: 3w]--->[C: 5w]---+
                 |   (Slack=2w)  (Slack=2w) |
     (START) ----+                          +----> (END)
                 |                          |
                 +===[B: 4w]===>[D: 6w]===+
                     CRITICAL PATH = 10 weeks (Slack = 0)`,
      },
    ],
    workedExamples: [
      {
        title: 'Function Points to KLOC & Effort Estimation (Exact Exam Pattern)',
        problem:
          'A proposed Java system has 500 Function Points (FP). The LOC/FP ratio for Java is 50. Using a productivity/COCOMO effort model E = 2.5 × (KLOC)^1.0, compute the estimated effort in Person-Months.',
        steps: [
          'Step 1 (Convert FP to LOC): Total LOC = 500 FP × 50 LOC/FP = 25,000 LOC.',
          'Step 2 (Convert LOC to KLOC): KLOC = 25,000 / 1,000 = 25 KLOC.',
          'Step 3 (Compute Effort): E = 2.5 × (25)^1.0 = 62.5 Person-Months.',
        ],
        finalAnswer: '62.5 Person-Months (matches ch09-q0128).',
      },
      {
        title: 'Putnam Model Effort Reduction on Doubling Schedule',
        problem:
          'According to Putnam\'s model, effort is inversely proportional to the fourth power of development time. If a project requires 100 Person-Months (PM) in schedule T, what will be the effort if the schedule is doubled to 2T?',
        steps: [
          'Step 1: Putnam relation: E ∝ 1 / T^4, so E2 / E1 = (T1 / T2)^4.',
          'Step 2: Substitute E1 = 100 PM and T2 = 2 × T1: E2 = 100 × (1 / 2)^4 = 100 / 16.',
          'Step 3: 100 / 16 = 6.25 PM.',
        ],
        finalAnswer: '6.25 Person-Months (matches ch09-q0148).',
      },
      {
        title: 'PERT Expected Time & Critical Path Calculation',
        problem:
          'Task A has (t_o=2, t_m=4, t_p=6), Task B (parallel to A) has (t_o=3, t_m=6, t_p=15), and Task C (depends on both A and B) has (t_o=4, t_m=5, t_p=6). Find the expected duration of each task, the Critical Path, and Slack for Task A.',
        steps: [
          'Step 1: t_e(A) = (2 + 4×4 + 6)/6 = 24/6 = 4 weeks.',
          'Step 2: t_e(B) = (3 + 4×6 + 15)/6 = 42/6 = 7 weeks.',
          'Step 3: t_e(C) = (4 + 4×5 + 6)/6 = 30/6 = 5 weeks.',
          'Step 4: Path A->C = 4 + 5 = 9 weeks; Path B->C = 7 + 5 = 12 weeks (Longest => Critical Path = B -> C, duration 12 weeks).',
          'Step 5: Slack for A = 12 - 9 = 3 weeks (A can slip by 3 weeks without delaying Task C).',
        ],
        finalAnswer: 't_e: A=4w, B=7w, C=5w; Critical Path = B -> C (12 weeks); Slack(A) = 3 weeks.',
      },
    ],
    commonMisconceptions: [
      'Trap: Thinking the Critical Path is the SHORTEST path in a PERT/CPM graph. FALSE! It is the LONGEST path, because every parallel branch must finish before the project completes!',
      'Trap: Assuming PERT charts can be auto-generated from Gantt charts. FALSE! Gantt charts lack explicit dependency edges needed for PERT (ch09-q0131-p484-2).',
      'Trap: Assuming doubling development time halves effort in Putnam\'s model. FALSE! Effort drops by 2^4 = 16x (100 PM -> 6.25 PM)!',
    ],
    examTips: [
      'Memorize E = 3.2 * (KLOC)^1.05 = Boehm Simple Model (ch09-q0124).',
      'Memorize COCOMO = Constructive Cost Model (ch09-q0142, ch09-q0145); Effort unit = Person-Months (ch09-q0147).',
      'Putnam 100 PM doubled schedule = 6.25 PM (ch09-q0148); 500 FP × 50 LOC/FP => 62.5 PM (ch09-q0128).',
      'Requirements prioritization & negotiation belongs to Requirements Elicitation (ch09-q0137); Cloud holding OS + Applications stack = SaaS in `ch09-q0143` (note: in strict NIST, OS/VM alone is IaaS and full ready application stack is SaaS!).',
    ],
    realWorldApplications: [
      'Jira, Microsoft Project, and Primavera P6 compute Critical Path and Slack live to alert engineering managers of schedule slippage.',
    ],
    connectionsToOtherTopics: [
      'Uses Function Points from 09-02 and transitions directly into Software Architecture (th-09-04-02) and Modular Design (09-05).',
    ],
    pdfQuestionIds: [
      'ch09-q0124', 'ch09-q0126', 'ch09-q0128', 'ch09-q0129', 'ch09-q0130', 'ch09-q0131',
      'ch09-q0131-p484-2', 'ch09-q0133', 'ch09-q0134', 'ch09-q0137', 'ch09-q0140',
      'ch09-q0141', 'ch09-q0142', 'ch09-q0143', 'ch09-q0144', 'ch09-q0145', 'ch09-q0146',
      'ch09-q0147', 'ch09-q0148', 'ch09-q0149',
    ],
  },

  // =========================================================================
  // 09-04 Topic 2 of 2: Software Architecture Styles
  // =========================================================================
  {
    subChapterId: '09-04',
    topicId: 'th-09-04-02',
    title: 'Software Architecture & Architectural Styles (Layered, Client-Server, Pipe-and-Filter, MVC, Repository, Microservices)',
    summaryIntro:
      'Software Architecture is the high-level structural skeleton of a computing system — defining its major components, their externally visible properties, and the connectors linking them. Choosing the right architectural style (Pipe-and-Filter, MVC, Layered, Client-Server, Event-Driven, Microservices) fundamentally shapes scalability, performance, security, and maintainability.',
    definitions: [
      {
        term: 'Software Architecture (Bass, Clements & Kazman)',
        englishDefinition:
          'The structure or structures of a computing system, which comprise software elements (components), the externally visible properties of those elements, and the relationships (connectors) among them.',
        hinglishExplanation:
          'Software Architecture poore system ka high-level structural blueprint hai — yani bade-bade components kaun se honge, unke bahar dikhne wale interfaces kya honge, aur woh aapas mein kaise judenge.',
      },
      {
        term: 'Pipe-and-Filter Architecture',
        englishDefinition:
          'A data-flow architectural style where data processing is organized into independent sequential transformation components (Filters) connected by unidirectional data streams (Pipes), such that each filter transforms input data and passes output to the next filter.',
        hinglishExplanation:
          'Pipe-and-Filter mein data ek pipeline se guzarta hai: har **Filter** (component) input leta hai, uspar apna kaam karta hai, aur **Pipe** ke zariye agle Filter ko bhej deta hai — bilkul Unix shell commands (`cat file | grep err | sort`) aur Compilers ki tarah!',
      },
      {
        term: 'MVC (Model-View-Controller)',
        englishDefinition:
          'An architectural pattern separating an interactive application into three decoupled roles: Model (application data & business logic), View (user interface presentation), and Controller (processes user input and coordinates updates between Model and View).',
        hinglishExplanation:
          'MVC UI aur logic ko alag rakhta hai: **Model** data aur business rules sambhalta hai, **View** screen par UI dikhata hai, aur **Controller** user ke clicks/requests lekar Model aur View ko update karta hai.',
      },
    ],
    detailedContent: `### 1. Architecture & Non-Functional Quality Attributes
Architecture directly governs **system-level quality attributes** such as:
- **Performance** (latency, throughput — e.g., caching tiers, load balancers)
- **Availability & Reliability** (redundancy, failover clusters)
- **Security** (API gateways, DMZ, layered auth boundaries)
- **Modifiability & Scalability** (microservices, loose coupling)
- **Exam Trap (\`ch09-q0138\`)**: Which non-functional attribute is **NOT** highly affected by backend software architecture? **Usability**! Usability depends primarily on UI layout, visual ergonomics, accessibility, and user interaction design rather than internal server topology.

### 2. Core Architectural Styles
1. **Layered (N-Tier) Architecture**: Organizes software into hierarchical horizontal layers (e.g., Presentation → Business Logic → Persistence → Database, or the 7-layer OSI model). Each layer provides services to the layer above and consumes only the layer below.
2. **Client-Server Architecture**: Separates service consumers (Clients) from service providers (Servers) over a network (2-tier or 3-tier with an Application Server tier).
3. **Pipe-and-Filter Architecture**: Independent filters process streams of data passed along pipes (\`ch09-q0125\`). Ideal for compilers (Lexer → Parser → Optimizer → CodeGen), signal processing, and ETL pipelines; poorly suited for highly interactive GUI apps.
4. **Model-View-Controller (MVC)**: Decouples data (**Model**), rendering (**View**), and input handling (**Controller**) (\`ch09-q0127\`). Multiple Views (e.g., table + chart) can observe the same Model simultaneously.
5. **Repository (Data-Centered / Blackboard) Architecture**: All components interact through a single shared central data store (e.g., IDEs, DBMS-backed enterprise apps, AI expert blackboards).
6. **Event-Driven / Publish-Subscribe Architecture**: Components emit events to an event bus/broker (e.g., Kafka, RabbitMQ) without knowing who consumes them — maximizing loose coupling.
7. **Microservices vs Monolith**: Decomposes an enterprise app into small, independently deployable services owning their own databases and communicating over HTTP/REST or gRPC, trading simplicity for independent scalability and fault isolation.

### 3. Architectural Modularity Check (\`ch09-q0139\`)
Remember the fundamental rule across architecture and design:
- **Cohesion** measures how closely elements *within* a single module belong together (maximize!).
- **Coupling** measures interdependence *between* separate modules (minimize!).
- **Information Hiding / Modularity** reduces ripple effects when requirements change!`,
    keyPoints: [
      'Software Architecture = software elements + externally visible properties + relationships among them (ch09-q0135, ch09-q0136).',
      'Pipe-and-Filter: each component (filter) transforms input data stream and passes output via pipes (ch09-q0125).',
      'MVC stands for Model-View-Controller (ch09-q0127).',
      'Usability is the NFR least directly dictated by backend Software Architecture (ch09-q0138).',
      'Good architecture strives for High Cohesion within subsystems and Low Coupling across subsystems.',
    ],
    tables: [
      {
        title: 'Comparison of Software Architecture Styles',
        headers: ['Architectural Style', 'Components & Connectors', 'Strengths', 'Limitations', 'Real-World Examples'],
        rows: [
          ['Pipe-and-Filter', 'Filters (transforms) + Pipes (data streams)', 'High reuse, parallel streaming, easy composition', 'Poor for interactive UI; parsing overhead', 'Unix shell pipes, Compilers, FFmpeg'],
          ['MVC', 'Model + View + Controller', 'Clean UI/logic separation, multiple views per model', 'Extra indirection for tiny apps', 'Spring MVC, Django, Rails, Angular'],
          ['Layered (N-Tier)', 'Hierarchical horizontal layers', 'Clear separation of concerns, easy portability', 'Performance penalty traversing all layers', 'OSI Stack, Enterprise 3-Tier Web Apps'],
          ['Client-Server', 'Requesting Clients + Responding Servers', 'Centralized data & security control', 'Server can become bottleneck / SPOF', 'Web browsers & HTTP servers, Email, Banking'],
          ['Repository', 'Shared Central Data Store + Clients', 'Consistent shared data, easy backup', 'Central store is tight bottleneck & coupling point', 'DBMS-centric ERP, Compilers symbol table, Git'],
          ['Microservices', 'Independent small services + REST/gRPC/Queue', 'Independent deploy/scale, polyglot tech stack', 'Distributed complexity, network latency, DevOps cost', 'Netflix, Uber, Amazon'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Pipe-and-Filter vs MVC Architectural Patterns',
        caption: 'Pipe-and-Filter chains linear data transformations; MVC coordinates interactive UI updates cleanly.',
        ascii: `=== PIPE-AND-FILTER ===
[Input] ==pipe==> [Filter 1: Lexer] ==pipe==> [Filter 2: Parser] ==pipe==> [Output]

=== MODEL-VIEW-CONTROLLER (MVC) ===
                 User Input
      (User) ------------------> +------------+
        ^                        | CONTROLLER |
        | Display                +-----+------+
        |                              | Updates State
   +----+-----+      Notifies     +----v----+
   |   VIEW   | <---------------- |  MODEL  |
   +----------+   Reads Data      +---------+`,
      },
    ],
    commonMisconceptions: [
      'Trap: Thinking Software Architecture determines every UI detail like button color or Usability. Architecture dictates Performance, Availability, Security, and Modifiability — Usability is primarily a UI/HCI design concern (ch09-q0138).',
      'Trap: Confusing Cohesion and Coupling definitions when swapped in S1/S2/S3 statement questions (ch09-q0139).',
    ],
    examTips: [
      'Exact textbook definition match: "structure or structures of the system which comprise software elements, externally visible properties, and relationships" -> Software Architecture (ch09-q0135, ch09-q0136).',
      'Data processed sequentially where each component transforms input to output -> Pipe and Filter (ch09-q0125).',
      'MVC = Model View Controller (ch09-q0127).',
    ],
    realWorldApplications: [
      'Modern web platforms combine Layered/MVC patterns inside individual Microservices fronted by Client-Server API gateways.',
    ],
    connectionsToOtherTopics: [
      'Connects architectural decomposition directly to Module Cohesion, Coupling, UML, and Design Patterns in 09-05.',
    ],
    pdfQuestionIds: [
      'ch09-q0125', 'ch09-q0127', 'ch09-q0135', 'ch09-q0136', 'ch09-q0138', 'ch09-q0139',
    ],
  },

  // =========================================================================
  // 09-05: Software Design and Implementation (35 PDF Qs)
  // Topic 1 of 2: Modularity, Cohesion (7 Levels), Coupling (6 Levels), Partitioning, UML & Patterns
  // =========================================================================
  {
    subChapterId: '09-05',
    topicId: 'th-09-05-01',
    title: 'Software Design: Modularity, Cohesion (7 Levels), Coupling (6 Levels), Partitioning, UML Diagrams & Design Patterns',
    summaryIntro:
      'Software Design translates WHAT the system must do (SRS) into HOW the system will operate across hardware, software, and network infrastructure. The undisputed heart of software design is Modularity — governed by maximizing Cohesion (7 levels from Coincidental to Functional) and minimizing Coupling (6 levels from Content to Data), supported by UML modeling and GoF Design Patterns.',
    definitions: [
      {
        term: 'Cohesion',
        englishDefinition:
          'A qualitative indication of the functional strength of a single module — measuring how closely related and focused the responsibilities inside that module are. Cohesion is a natural extension of David Parnas\'s Information Hiding concept.',
        hinglishExplanation:
          '**Cohesion** ek hi module ke andar ki ekta (functional strength) ko batata hai. Jitni zyada Cohesion (best = **Functional Cohesion**), utna hi module focused, clean aur maintainable hota hai.',
      },
      {
        term: 'Coupling',
        englishDefinition:
          'A qualitative measure of the degree of functional interdependence and interconnection between two separate software modules.',
        hinglishExplanation:
          '**Coupling** do alag-alag modules ke beech ki nirbharta (interdependence) batata hai. Jitni kam Coupling (best = **Data Coupling**), utna aasan hota hai ek module ko bina doosre ko tode badalna.',
      },
      {
        term: 'UML (Unified Modeling Language)',
        englishDefinition:
          'A standardized general-purpose visual modeling language (OMG) used to specify, visualize, construct, and document software artifacts via Structural diagrams (Class, Component, Deployment) and Behavioral diagrams (Use Case, Sequence, Activity, State).',
        hinglishExplanation:
          'UML (Unified Modeling Language) OOP software design ka standard visual blueprint language hai — ismein Sequence Diagram (dashed vertical lifeline) aur Activity Diagram (Fork/Join concurrency bars) bahut popular exam topics hain.',
      },
      {
        term: 'Decorator vs Proxy Design Patterns (GoF Structural)',
        englishDefinition:
          'Decorator dynamically attaches additional responsibilities/functionality to an object at run-time without altering its class. Proxy provides a surrogate or placeholder to control or restrict access to another object.',
        hinglishExplanation:
          '**Decorator** pattern run-time par kisi object mein naye features jodta hai (jaise plain coffee mein milk + caramel add karna). **Proxy** pattern ek security guard ki tarah kisi asli object tak access ko control ya restrict karta hai.',
      },
    ],
    detailedContent: `### 1. The Design Phase & Modularity Golden Rule
While Analysis asks *WHAT*, the **Design phase** decides **HOW** the system will operate in terms of hardware, software, and network infrastructure (\`ch09-q0151\`).
- **Golden Rule of Modularity (\`ch09-q0171\`)**: A software design is **highly modular** if it exhibits **High Cohesion (Functional Cohesion)** and **Low Coupling (Data Coupling)**!
- **Cohesion is an extension of Information Hiding (\`ch09-q0167\`)** — keeping related state and logic encapsulated inside a single module.
- **Note on Assertion-Reason (\`ch09-q0175\`)**: Cohesion is indeed a qualitative indication of the degree to which a module focuses on one thing, while Coupling is interdependence *between* modules (never confuse the two in Reason statements!).

### 2. The 7 Levels of Cohesion (Memorize Exact Order: WORST → BEST!)
Mnemonic from Worst (1) to Best (7): **"Can Lazy Tigers Play Chess So Fast?"**
1. **Coincidental Cohesion (WORST)**: Elements grouped completely arbitrarily with no meaningful relationship ("misc_utils.c").
2. **Logical Cohesion**: Elements perform logically similar operations (e.g., all error handling or all data input/output routines bundled together, selected via a control flag) (\`ch09-q0161\`).
3. **Temporal Cohesion**: Elements grouped solely because they execute at the same *time* (e.g., system boot/initialization module).
4. **Procedural Cohesion**: Elements grouped because they follow a fixed sequence of execution steps, even though they act on different data.
5. **Communicational Cohesion**: Elements operate on the **same input or output data structure** (e.g., update and print the same Customer record).
6. **Sequential Cohesion**: The **output** of one element serves directly as the **input** to the next element (assembly-line pipeline inside a module).
7. **Functional Cohesion (BEST)**: Every single element contributes directly to performing **one single, well-defined task** (e.g., \`computeSine(x)\`, \`calculateNetSalary()\`).

### 3. The 6 Levels of Coupling (Memorize Exact Order: WORST → BEST!)
Mnemonic from Worst (1) to Best (6): **"Cats Can Eat Cold Spicy Donuts"** (Worst/Tightest → Best/Loosest):
1. **Content Coupling (WORST / Pathological)**: One module directly modifies or branches into the internal code/local data of another module.
2. **Common Coupling (Global)**: Two modules share the **same global data area** (\`ch09-q0162\`) — changing one global variable silently breaks many modules!
3. **External Coupling**: Two modules share an externally imposed data format, communication protocol, or device interface.
4. **Control Coupling**: One module passes a **control flag/switch** telling another module *how* to execute internally.
5. **Stamp (Data-Structured) Coupling**: Modules share a composite data structure (struct/object) when the callee only needs a small subset of its fields.
6. **Data Coupling (BEST)**: Modules communicate **solely by passing simple, necessary data parameters** (no globals, no control flags, no unused fields). *(Some authors add Message Coupling / No Direct Coupling at the loosest extreme.)*

### 4. Structured Partitioning, UML Details & Design Ecosystem
- **Structured Partitioning (\`ch09-q0164\`)**: A program structure should be partitioned **both Horizontally** (splitting separate functional branches like Input, Process, Output) **and Vertically** (factoring control/decision modules at the top and worker modules at the bottom).
- **UML Key Exam Details**:
  - **Activity Diagram — Fork Node (\`ch09-q0153\`)**: A thick black horizontal/vertical synchronization bar that splits a **single incoming flow into multiple concurrent flows** (and a **Join Node** merges concurrent flows back into one).
  - **Sequence Diagram — Lifeline (\`ch09-q0155\`)**: An object's existence over time is drawn as a **vertical dashed line** descending from the object box.
- **Distributed & AI Design Terms Tested in 09-05**:
  - **ORB (Object Request Broker in CORBA, \`ch09-q0168\`)**: Middleware software running on **both the client and the application server** to route transparent remote object invocations.
  - **Software Agent (\`ch09-q0169\`)**: An autonomous computer program capable of acting on behalf of a user to accomplish goals.
  - **Inference Engine (\`ch09-q0157\`)**: The reasoning component of an Expert System that infers and manipulates existing knowledge rules to derive new knowledge.
  - **Open Source Software Criteria (\`ch09-q0178\`)**: Must allow free redistribution, include source code, permit derived works, and NEVER discriminate against persons/groups or specific fields of endeavor (e.g., restricting commercial use violates the OSI Open Source Definition!).
  - **Cross-topic quick terms in 09-05 PDF**: **SQL Views** are *Virtual tables* (\`ch09-q0160\`); **UNICODE** assigns a unique code point to every character of every written language (\`ch09-q0166\`); **Critical Section Protocol** consists of *Entry section → Critical section → Exit section → Remainder section* (\`ch09-q0177\`).`,
    keyPoints: [
      'Design phase decides HOW the system operates across hardware, software, and network infrastructure.',
      'Highly modular design = Functional Cohesion (highest) + Data Coupling (lowest).',
      'Cohesion Worst -> Best: Coincidental < Logical < Temporal < Procedural < Communicational < Sequential < Functional.',
      'Coupling Worst -> Best: Content > Common (global data) > External > Control > Stamp > Data.',
      'Structured Partitioning divides a program BOTH horizontally and vertically.',
      'UML Activity Diagram Fork node splits 1 flow into concurrent flows; Sequence Diagram lifeline is a vertical dashed line.',
      'Decorator pattern adds functionality at run-time; Proxy pattern restricts/controls access to an object.',
      'ORB runs on both client and application server; Inference Engine derives new knowledge from existing knowledge.',
    ],
    tables: [
      {
        title: 'All 7 Levels of Cohesion (Worst to Best)',
        headers: ['Rank', 'Cohesion Type', 'Desirability', 'Definition & Example'],
        rows: [
          ['1 (Worst)', 'Coincidental', 'Very Poor', 'Unrelated functions lumped randomly in one file (`misc.c`)'],
          ['2', 'Logical', 'Poor', 'Similar category tasks controlled by flag (all error handlers / all I/O)'],
          ['3', 'Temporal', 'Weak', 'Tasks executed at same time (e.g., startup/boot initialization)'],
          ['4', 'Procedural', 'Moderate', 'Tasks follow fixed execution order on unrelated data'],
          ['5', 'Communicational', 'Good', 'Tasks operate on the same input/output data record'],
          ['6', 'Sequential', 'Very Good', 'Output of one task directly feeds as input to the next'],
          ['7 (Best)', 'Functional', 'Ideal (Best!)', 'All elements cooperate on ONE single well-defined function'],
        ],
      },
      {
        title: 'All 6 Levels of Coupling (Worst to Best)',
        headers: ['Rank', 'Coupling Type', 'Desirability', 'Mechanism'],
        rows: [
          ['1 (Worst)', 'Content', 'Very Poor', 'Module directly accesses/modifies internal code or local data of another'],
          ['2', 'Common', 'Poor', 'Modules share the same global data areas'],
          ['3', 'External', 'Weak', 'Modules depend on shared external format/protocol/hardware interface'],
          ['4', 'Control', 'Moderate', 'One module passes a control flag dictating execution path of another'],
          ['5', 'Stamp', 'Good', 'Modules pass a composite data structure where only part is used'],
          ['6 (Best)', 'Data', 'Ideal (Best!)', 'Modules pass only simple, strictly required primitive data parameters'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Modularity Spectrum (Cohesion vs Coupling) & Structured Partitioning',
        caption: 'Aim for Top-Right: Functional Cohesion + Data Coupling, with both Horizontal and Vertical Partitioning.',
        ascii: `COHESION (Within Module):
  [WORST] Coincidental -> Logical -> Temporal -> Procedural -> Communicational -> Sequential -> Functional [BEST]

COUPLING (Between Modules):
  [WORST] Content -> Common -> External -> Control -> Stamp -> Data [BEST]

STRUCTURED PARTITIONING:
                  +-------------------+
                  |   Main Control    |  <-- Vertical Partitioning (Decision at top)
                  +----+----+----+----+
                       |    |    |
          +------------+    |    +------------+
          v                 v                 v
    [Input Branch]  [Transform Branch]  [Output Branch]  <-- Horizontal Partitioning`,
      },
    ],
    workedExamples: [
      {
        title: 'Ordering Cohesion Types from Best to Worst (Exact Exam Pattern)',
        problem:
          'Arrange (A) Logical, (B) Sequential, (C) Communicational, (D) Temporal, (E) Procedural Cohesion from BEST to WORST.',
        steps: [
          'Step 1: Recall Best-to-Worst order: Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental.',
          'Step 2: Map the 5 given options in Best-to-Worst sequence:',
          '  1st (Best among given): (B) Sequential',
          '  2nd: (C) Communicational',
          '  3rd: (E) Procedural',
          '  4th: (D) Temporal',
          '  5th (Worst among given): (A) Logical.',
        ],
        finalAnswer: 'B -> C -> E -> D -> A (exact match to ch09-q0150!).',
      },
    ],
    commonMisconceptions: [
      'Trap: Mixing up Best-to-Worst vs Worst-to-Best direction when reading Cohesion/Coupling MCQs! Always underline whether the question asks ascending or descending.',
      'Trap: Confusing Temporal and Procedural cohesion. Temporal = executed at the same TIME (order doesn\'t matter); Procedural = executed in a specific ORDER.',
      'Trap: Confusing Decorator (adds runtime behavior) with Proxy (restricts/controls access).',
    ],
    examTips: [
      'Memorize BOTH mnemonics: Cohesion ("Can Lazy Tigers Play Chess So Fast") & Coupling ("Cats Can Eat Cold Spicy Donuts").',
      'Common Coupling = sharing global data areas (ch09-q0162); Logical Cohesion = similar operations like error handling/I/O (ch09-q0161).',
      'UML Fork node = splits single flow into concurrent flows (ch09-q0153); Lifeline = vertical dashed line (ch09-q0155).',
      'Decorator = enhance at runtime (ch09-q0173); Proxy = restrict access (ch09-q0179).',
    ],
    realWorldApplications: [
      'Java I/O Streams (`new BufferedReader(new FileReader(...))`) implement Decorator; Spring AOP / Nginx API gateways implement Proxy.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Implementation, TDD, Refactoring, Maintenance & Reverse Engineering in th-09-05-02.',
    ],
    pdfQuestionIds: [
      'ch09-q0150', 'ch09-q0151', 'ch09-q0153', 'ch09-q0155', 'ch09-q0157', 'ch09-q0158',
      'ch09-q0159', 'ch09-q0160', 'ch09-q0161', 'ch09-q0162', 'ch09-q0164', 'ch09-q0165',
      'ch09-q0166', 'ch09-q0167', 'ch09-q0168', 'ch09-q0169', 'ch09-q0171', 'ch09-q0173',
      'ch09-q0175', 'ch09-q0176', 'ch09-q0177', 'ch09-q0178', 'ch09-q0179', 'ch09-q0181',
      'ch09-q0182',
    ],
  },

  // =========================================================================
  // 09-05 Topic 2 of 2: Implementation, TDD, Refactoring, SCM, Maintenance, Reverse & Re-engineering
  // =========================================================================
  {
    subChapterId: '09-05',
    topicId: 'th-09-05-02',
    title: 'Implementation, Coding Standards, TDD, Refactoring, SCM, Maintenance (4 Types), Reverse Engineering & Re-engineering',
    summaryIntro:
      'Writing clean, maintainable code and evolving it safely over decades consumes 60–80% of total software lifecycle cost. This topic covers coding standards, Test-Driven Development (TDD), Refactoring, Software Reuse, Software Configuration Management (SCM), all four types of Software Maintenance, and Legacy Modernization via Reverse Engineering and Re-engineering.',
    definitions: [
      {
        term: 'Test-Driven Development (TDD)',
        englishDefinition:
          'An iterative coding approach where a programmer first writes an automated failing test script specifying desired behavior, then writes minimal production code to pass the test, and finally refactors (Red → Green → Refactor).',
        hinglishExplanation:
          'TDD mein ulta chalta hai: developer pehle code nahi likhta, balki **pehle test script likhta hai** (Red), phir us test ko pass karne layak code likhta hai (Green), aur phir code ko clean karta hai (Refactor).',
      },
      {
        term: 'Refactoring',
        englishDefinition:
          'The disciplined process of restructuring existing internal code or design to improve readability, reduce complexity, and enhance maintainability WITHOUT altering its external observable behavior.',
        hinglishExplanation:
          'Refactoring matlab software ke bahar se dikhne wale behavior (output) ko bilkul badle bina, andar ke gande code ko saaf-suthra aur behtar banana!',
      },
      {
        term: 'Software Reuse',
        englishDefinition:
          'The process of creating new software systems by utilizing existing software artifacts — such as libraries, components, frameworks, design patterns, and domain knowledge — rather than building from scratch.',
        hinglishExplanation:
          'Pehle se bane aur test kiye hue code modules, libraries aur design knowledge ko naye software mein dobara istemal karna hi Software Reuse hai.',
      },
      {
        term: 'Reverse Engineering vs Re-engineering',
        englishDefinition:
          'Reverse Engineering analyzes an existing system\'s source/binary code to understand, document, and recover its higher-level design and requirements. Re-engineering reconstitutes an existing system in a new, more maintainable form (Reverse Engineering + Restructuring + Forward Engineering).',
        hinglishExplanation:
          '**Reverse Engineering** = purane code ko padhkar uska design aur documentation wapas nikalna (samajhna aur document karna). **Re-engineering** = purane system ko naye, behtar aur maintainable roop mein dobara banana (alteration & reconstitution)!',
      },
      {
        term: 'Software Configuration Management (SCM)',
        englishDefinition:
          'An umbrella activity that systematically identifies configuration items, controls changes (Version Control & Change Control), manages baselines, conducts configuration audits, and reports status across the software lifecycle.',
        hinglishExplanation:
          'SCM software ke har file aur version ka hisaab rakhta hai (Git, SVN jaise tools). Yaad rakho: **Syntax highlighting** IDE ka feature hai (SCM ka nahi), aur **Quality Management** SQA ka kaam hai (SCM ka nahi)!',
      },
    ],
    detailedContent: `### 1. Good Coding Principles, Flowcharts & Control Structures
- **Good Coding Practices**: Meaningful naming conventions, consistent indentation, modular single-responsibility functions, defensive error handling, avoiding deep nesting, and writing **both self-documenting code AND thorough program documentation**.
  - **Exam Trap (\`ch09-q0174\`)**: *"Write self-documenting code, NOT program documentation"* is **FALSE** — good coding ALWAYS pairs readable code with proper external/inline documentation!
- **Standard Flowchart Symbols**:
  - **Oval / Rounded Capsule**: Start / Stop (Terminal)
  - **Parallelogram**: Input / Output
  - **Rectangle**: **Processing** (arithmetic/assignment steps, \`ch09-q0163\`)
  - **Diamond**: Decision / Branching
- **Jump & Loop Execution Order**:
  - \`return\`: exits function and passes a value back to caller; \`goto\`: unconditional jump to label; \`break\`: exits enclosing loop/switch; \`continue\`: skips remainder of current loop body and jumps to conditional test/increment (\`ch09-q0170\`).
  - \`do-while\` loop (exit-controlled): executes strictly in order **Initialization → Execution of body → Testing condition** (\`ch09-q0218\`) — guaranteeing the body runs at least once!

### 2. The Four Categories of Software Maintenance (Exam Cornerstone!)
Software maintenance accounts for **60%–80%** of total software lifecycle expenditure and is classified by Swanson / IEEE into **four exact categories**:
1. **Corrective Maintenance (~20%)**: Reactive modification to **repair discovered faults / bugs** after delivery (\`ch09-q0231\`).
2. **Adaptive Maintenance (~25%)**: Modifying software to keep it working in a **changed or new environment** — e.g., porting to a new OS, new hardware platform, updated database, or new government tax law (\`ch09-q0212\`, \`ch09-q0219\`, \`ch09-q0224\`).
3. **Perfective Maintenance (~50% — largest share!)**: Modifying software to **add new user-requested features/capabilities**, improve performance, or enhance user experience/maintainability (\`ch09-q0231\`).
4. **Preventive Maintenance (~5%)**: Proactive restructuring/refactoring (often via Re-engineering) to detect and remove latent weaknesses and make future maintenance easier before failures occur.

- **Exam Trap (\`ch09-q0226\`)**: **"Effective maintenance"** is **NOT** a valid category of software maintenance!
- **Software Patch (\`ch09-q0206\`, \`ch09-q0232\`)**: An **emergency fix** (or quick software update) released to repair a critical bug or security vulnerability immediately.

### 3. Legacy Modernization: Reverse Engineering, Restructuring & Re-engineering
- **Reverse Engineering**: Moves *backward* from Source Code → Design → Requirements Specification. Primary purpose: **understanding and documenting existing undocumented software** (\`ch09-q0183\`, \`ch09-q0184\`). Does NOT alter functionality.
- **Restructuring**: Transforms code/design at the *same* abstraction level (e.g., spaghetti \`goto\` code → structured loops, or Refactoring) without changing external behavior.
- **Software Re-engineering**: Moves full circle — **Reverse Engineering + Restructuring + Forward Engineering** — to reconstitute an aging legacy system (high failure rate, poor docs, outdated tech) into a clean, modern, maintainable system (\`ch09-q0035\`, \`ch09-q0042\`, \`ch09-q0043\`, \`ch09-q0156\`).`,
    keyPoints: [
      'TDD (Test-Driven Development): write failing test scripts FIRST, then write code to pass them, then refactor.',
      'Refactoring improves internal code structure WITHOUT altering external behavior.',
      'Never skip program documentation even when writing self-documenting code (ch09-q0174).',
      'Flowchart Processing symbol = Rectangle; Decision = Diamond; I/O = Parallelogram.',
      '4 Maintenance types: Corrective (fix faults), Adaptive (new platform/environment), Perfective (new features/performance), Preventive (future-proofing) — "Effective" is NOT a type!',
      'Software Patch = emergency fix / software update.',
      'Reverse Engineering = understanding & documenting existing code; Re-engineering = reconstituting existing system in a new maintainable form.',
      'SCM does NOT provide syntax highlighting (IDE feature) and does NOT encompass Quality Management (SQA).',
    ],
    tables: [
      {
        title: 'The 4 Categories of Software Maintenance',
        headers: ['Type', 'Approx. Effort', 'Trigger / Purpose', 'Concrete Example'],
        rows: [
          ['Corrective', '~20%', 'Fix bugs / faults discovered after release', 'Patching a null-pointer crash in checkout'],
          ['Adaptive', '~25%', 'Adapt/port to a new OS, hardware, DB, or regulation', 'Migrating app from Windows 10 to Linux or GST rate change'],
          ['Perfective', '~50% (Largest)', 'Add new features, improve speed/UI/maintainability', 'Adding dark mode, UPI payment option, faster search'],
          ['Preventive', '~5%', 'Proactively restructure code to prevent future defects', 'Upgrading deprecated crypto libraries, removing tech debt'],
        ],
      },
      {
        title: 'Refactoring vs Reverse Engineering vs Re-engineering',
        headers: ['Process', 'Changes External Behavior?', 'Direction / Scope', 'Primary Objective'],
        rows: [
          ['Refactoring', 'NO (strictly preserved)', 'Same level (code-to-code)', 'Clean internal design & reduce technical debt'],
          ['Reverse Engineering', 'NO (read-only analysis)', 'Backward (Code -> Design -> SRS)', 'Understand & document legacy software'],
          ['Re-engineering', 'Optional (usually preserved + modernized)', 'Reverse + Restructure + Forward', 'Reconstitute legacy system in modern maintainable form'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'TDD + Refactoring Example (Preserving External Behavior)',
        language: 'javascript',
        code: `// Step 1 (TDD): Write test FIRST
function assertEqual(actual, expected, msg) {
  if (actual !== expected) throw new Error(msg + ": got " + actual);
}

// Step 2 (Refactored clean function: same external behavior, cleaner logic)
function calculateDiscount(price, isMember) {
  const rate = isMember ? 0.15 : 0.05;
  return Number((price * (1 - rate)).toFixed(2));
}

assertEqual(calculateDiscount(1000, true), 850, "Member discount");
assertEqual(calculateDiscount(1000, false), 950, "Guest discount");
console.log("All TDD tests passed: 850, 950");`,
        output: `All TDD tests passed: 850, 950`,
        explanation:
          'Demonstrates writing assertions before/alongside code (TDD) and keeping logic concise without altering the observable contract (Refactoring).',
      },
    ],
    commonMisconceptions: [
      'Trap: Thinking Corrective Maintenance takes the largest share of maintenance cost. FALSE! Perfective Maintenance (~50%+) takes the largest share because users continuously request enhancements.',
      'Trap: Confusing Reverse Engineering with Re-engineering. Reverse Engineering only analyzes and documents; Re-engineering actually rebuilds/reconstitutes the system!',
    ],
    examTips: [
      'TDD = write test scripts first, then code (ch09-q0152); Refactoring = improve internal structure without altering external behavior (ch09-q0154).',
      'Adaptive Maintenance = porting to new platform/environment (ch09-q0212, ch09-q0219, ch09-q0224); NOT a maintenance category = "Effective" (ch09-q0226).',
      'Reverse Engineering = understanding & documenting existing software (ch09-q0183, ch09-q0184); Re-engineering = reconstituting in a new form (ch09-q0156).',
      'SCM exclusions: Syntax highlighting (ch09-q0221) and Quality Management (ch09-q0230).',
    ],
    realWorldApplications: [
      'Banks use Reverse Engineering + Re-engineering to migrate 40-year-old COBOL mainframes to cloud-native Java/Go microservices.',
    ],
    connectionsToOtherTopics: [
      'Every maintenance modification triggers Regression Testing, covered next in th-09-06-01.',
    ],
    pdfQuestionIds: [
      'ch09-q0152', 'ch09-q0154', 'ch09-q0156', 'ch09-q0163', 'ch09-q0170',
      'ch09-q0174', 'ch09-q0180', 'ch09-q0183', 'ch09-q0184',
    ],
  },

  // =========================================================================
  // 09-06: Software Testing and Reliability (51 PDF Qs)
  // Topic 1 of 2: Black-Box vs White-Box, BVA, Mutation, Levels (Unit/Int/Sys/Acc), Regression
  // =========================================================================
  {
    subChapterId: '09-06',
    topicId: 'th-09-06-01',
    title: 'Software Testing: Black-Box (EP, BVA) vs White-Box (Coverage, Basis Path, Mutation), Testing Levels, Integration (Stubs/Drivers) & Regression',
    summaryIntro:
      'Software Testing is the process of executing a program with the explicit intent of finding errors — maximizing defects uncovered while minimizing test-case count. This topic covers Black-Box vs White-Box (Glass-Box) techniques, Boundary Value Analysis (4n+1), Fault-based Mutation Testing, the traditional testing order (Unit → Integration → System → Acceptance), Top-Down Stubs vs Bottom-Up Drivers, Alpha/Beta Testing, and Regression Testing.',
    definitions: [
      {
        term: 'Software Testing (Glenford Myers)',
        englishDefinition:
          'The process of executing a program with the explicit intent of finding errors. Its two fundamental optimization goals are: maximize the number of errors detected (A) and minimize the number of test cases used (B).',
        hinglishExplanation:
          'Testing ka matlab yeh sabit karna nahi ki program 100% sahi hai (kyunki Dijkstra ne kaha tha testing sirf bugs ki maujoodgi dikha sakti hai, unki absence nahi) — balki kam se kam test cases (B) mein zyada se zyada errors (A) pakadna hai!',
      },
      {
        term: 'Error vs Fault (Defect/Bug) vs Failure',
        englishDefinition:
          'An Error (mistake) is a human misconception made by a developer. A Fault (bug/defect) is the resulting flaw embedded in the code/artifact — a condition that may cause a system to fail. A Failure is the observable deviation of actual execution output from specified behavior.',
        hinglishExplanation:
          'Insaan ki galti = **Error**; us galti se code mein aayi kharabi = **Fault (Bug/Defect)**; aur code chalne par aaya galat output/crash = **Failure**. (Note `ch09-q0209`: "a condition that causes a system to fail" describes a Fault, NOT an Error!)',
      },
      {
        term: 'Black-Box (Functional / Behavioral) Testing',
        englishDefinition:
          'A specification-based testing strategy where test cases are derived solely from external requirements and input-output behavior, without inspecting internal source code structure.',
        hinglishExplanation:
          'Black-Box testing mein code ke andar jhaank kar nahi dekhte — sirf SRS/specification ke hisab se inputs daalkar outputs verify kiye jaate hain. Iske main methods hain **Equivalence Partitioning** aur **Boundary Value Analysis (BVA)**.',
      },
      {
        term: 'White-Box (Glass-Box / Structural) Testing',
        englishDefinition:
          'A code-based testing strategy that inspects internal source code, control flow, loops, and branches to design test cases achieving high structural coverage (Statement, Branch, Path, Basis Path).',
        hinglishExplanation:
          'White-Box testing ko **Glass-Box** ya **Clear-Box / Structural Testing** bhi kehte hain kyunki tester ko poora source code kaanch ke box ki tarah saaf dikhta hai!',
      },
      {
        term: 'Mutation Testing',
        englishDefinition:
          'A fault-based testing technique that systematically injects small syntactic faults (creating slightly modified copies called "mutants") into the program to evaluate how effectively the existing test suite detects ("kills") those faults.',
        hinglishExplanation:
          '**Mutation Testing** ek **Fault-based testing** technique hai — ismein code mein jaan-bujhkar chhote bugs (mutants, jaise `+` ko `-` kar dena) daale jaate hain yeh check karne ke liye ki aapke test cases un nakli bugs ko pakad paate hain ya nahi!',
      },
      {
        term: 'Regression Testing',
        englishDefinition:
          'The selective re-execution of previously passed test cases after software modifications (bug fixes, enhancements, or maintenance) to verify that new changes have NOT broken existing working functionality.',
        hinglishExplanation:
          'Maintenance ya update ke baad purana sahi chal raha code kahin toot toh nahi gaya — yeh ensure karne ke liye jo dobara testing hoti hai usey **Regression Testing** kehte hain.',
      },
    ],
    detailedContent: `### 1. Black-Box Testing Techniques (Specification-Based)
Black-Box tests are better at detecting **missing functionality** (omitted requirements), whereas White-Box tests are better at finding **logical/coding errors** and dead code inside implemented paths (\`ch09-q0213\`).
1. **Equivalence Class Partitioning (EP)**: Divides the input domain into disjoint valid and invalid equivalence classes so one representative value per class tests the entire class.
2. **Boundary Value Analysis (BVA)**: Because bugs cluster disproportionately at range edges (off-by-one \`<\` vs \`<=\`), BVA tests at and immediately adjacent to boundaries:
   - Standard BVA picks 5 values per variable: \`min\`, \`min+1\`, \`nominal\`, \`max-1\`, \`max\` (holding all other variables at nominal). For $n$ variables, this produces exactly **$4n + 1$ test cases** (\`ch09-q0199\`, \`ch09-q0220\`)!
   - **Robust BVA** also adds \`min-1\` and \`max+1\` (just outside valid bounds) -> **$6n + 1$ test cases**. For valid range $[1, 4000]$, critical edge values tested include **$[0, 1, 4000, 4001]$** (\`ch09-q0205\`)!
   - **Worst-Case BVA** tests all combinations -> **$5^n$ test cases** (Robust Worst-Case = $7^n$).
3. **Cause-Effect Graphing & Decision Table Testing**: Maps input conditions (causes) to output actions (effects) systematically.

### 2. White-Box (Glass-Box) Testing Techniques (Code-Based)
Hierarchy of structural coverage (from weakest to strongest):
$$\\text{Statement Coverage} \\subset \\text{Branch / Decision Coverage} \\subset \\text{Condition Coverage} \\subset \\text{Path Coverage}$$
- **Basis Path Testing (McCabe)**: Uses Cyclomatic Complexity $V(G)$ to execute every linearly independent path at least once (guarantees 100% statement and branch coverage!).
- **Data-Flow Testing**: Tracks definition-use (*def-use*) chains of variables to catch uninitialized reads or unused writes.
- **Loop Testing**: Tests simple, nested, concatenated, and unstructured loops at $0, 1, 2, m, n-1, n, n+1$ iterations.

### 3. Traditional Software Testing Order & Integration Strategies
The canonical testing progression (\`ch09-q0216\`) is strictly:
$$\\textbf{1. Unit Testing} \\longrightarrow \\textbf{2. Integration Testing} \\longrightarrow \\textbf{3. System Testing} \\longrightarrow \\textbf{4. Acceptance / Validation Testing}$$
1. **Unit Testing**: Tests the **internal logic of individual code modules/functions** (\`ch09-q0191\`, \`ch09-q0234\`) — typically White-Box by developers.
2. **Integration Testing**: Combines units and verifies module interfaces:
   - **Big Bang (Non-Incremental)**: Combines all modules at once — hard to isolate faults; **NOT an incremental approach** (\`ch09-q0186\`)!
   - **Top-Down Incremental**: Starts at main control module and steps downward; replaces unfinished lower modules with dummy **Stubs** (\`ch09-q0215\` — does NOT need drivers!).
   - **Bottom-Up Incremental**: Starts at leaf worker modules and steps upward; replaces unfinished upper callers with test **Drivers** (does NOT need stubs!).
   - **Sandwich / Hybrid**: Combines Top-Down and Bottom-Up simultaneously.
3. **System Testing**: Validates the complete integrated system **functionally and non-functionally from the user's perspective** (\`ch09-q0235\`) — including Recovery, Security, Stress, and Performance testing.
4. **Validation / Acceptance Testing (\`ch09-q0207\`, \`ch09-q0223\`)**: Checks the built software against customer requirements established during requirements analysis:
   - **Alpha Testing ($\\alpha$-testing)**: Conducted by the internal development team / selected users **at the developer's site** in a controlled environment (\`ch09-q0197\`).
   - **Beta Testing ($\\beta$-testing)**: Conducted by **potential real customers at their own locations** in an uncontrolled real-world environment (\`ch09-q0197\`, \`ch09-q0222\`).
   - **Development Testing vs Release Testing vs User Testing (Sommerville)**:
     - *Development Testing* = Unit, Component, System testing (performed by developers). **Release Testing is NOT development testing** (\`ch09-q0189\`) — it is performed by a separate team on a complete release *before* customer acceptance (so saying "Release testing is performed after acceptance testing" is **INVALID**, \`ch09-q0190\`!).
     - *User Testing* = Alpha, Beta, and Acceptance testing (**Performance Testing is NOT a user testing type**, \`ch09-q0225\`!).

### 4. Software Testability, Smoke/Sanity & Defect Removal Efficiency (DRE)
- **Software Testability (Bach / Pressman)**: 7 attributes — *Operability, Observability, Controllability, Decomposability, Simplicity, Stability, Understandability*. **Repairability** is NOT a testability characteristic (\`ch09-q0201\`)!
- **Smoke Testing**: Wide, shallow "build verification test" run daily on every build to ensure core features don't catch fire.
- **Sanity Testing**: Narrow, deep verification of a specific bug fix/change after a minor build.
- **Defect Removal Efficiency (DRE)**: Measures how effective pre-release QA/testing was at catching defects before customers saw them (\`ch09-q0229\`):
  $$DRE = \\frac{E}{E + D}$$
  where $E$ = errors found **before** release, and $D$ = defects found **after** release by end users. Ideal $DRE = 1.0$ (100% when $D = 0$).`,
    keyPoints: [
      'Testing = executing a program to find errors (Maximize errors A, Minimize test cases B).',
      'White-Box = Glass-Box = Structural testing; Black-Box = Functional = Specification-based testing.',
      'Black-Box methods: Equivalence Partitioning, Boundary Value Analysis (4n+1 standard; 6n+1 robust; range [1,4000] tests [0,1,4000,4001]).',
      'Mutation Testing is a Fault-Based testing technique.',
      'Canonical order: Unit -> Integration -> System -> Acceptance/Validation.',
      'Top-Down Integration uses Stubs; Bottom-Up Integration uses Drivers; Big Bang is NOT incremental.',
      'Alpha Testing = developer site/team; Beta Testing = potential customers at their own locations.',
      'Regression Testing verifies maintenance changes did not break old functionality.',
      'Defect Removal Efficiency DRE = E / (E + D); Repairability is NOT a Testability attribute.',
    ],
    formulas: [
      {
        name: 'Boundary Value Analysis (BVA) Test Case Counts',
        formula: 'Standard BVA = 4n + 1;   Robust BVA = 6n + 1;   Worst-Case = 5^n',
        variables: 'n (or k) = number of independent input variables',
        derivationOrNote: 'Each variable varies across 4 boundary values (min, min+1, max-1, max) while other variables stay at nominal, plus 1 all-nominal test case.',
        example: 'For n = 2 variables: Standard BVA = 4(2) + 1 = 9 test cases; Robust BVA = 6(2) + 1 = 13 test cases.',
      },
      {
        name: 'Defect Removal Efficiency (DRE)',
        formula: 'DRE = E / (E + D)',
        variables: 'E = defects found before delivery; D = defects found after delivery (in production)',
        derivationOrNote: 'A DRE close to 1 (100%) proves strong pre-release testing and review processes.',
        example: 'If E = 90 bugs caught in QA and D = 10 escaped to production: DRE = 90 / (90 + 10) = 0.90 (90%).',
      },
    ],
    tables: [
      {
        title: 'Black-Box Testing vs White-Box (Glass-Box) Testing',
        headers: ['Dimension', 'Black-Box Testing', 'White-Box (Glass-Box) Testing'],
        rows: [
          ['Basis', 'SRS / Functional Specifications', 'Internal source code & Control Flow Graph'],
          ['Code Visibility', 'Not required (opaque box)', 'Full visibility required (transparent glass box)'],
          ['Primary Techniques', 'Equivalence Partitioning, BVA, Cause-Effect, Decision Tables', 'Statement, Branch, Path, Basis Path, Data-Flow, Loop Testing'],
          ['Best At Finding', 'Missing functionality, specification mismatches', 'Logic bugs, unexecuted branches, off-by-one loops, dead code'],
          ['Typical Level', 'System & Acceptance Testing', 'Unit & Integration Testing'],
        ],
      },
      {
        title: 'Integration Testing Strategies (Stubs vs Drivers)',
        headers: ['Strategy', 'Incremental?', 'Auxiliary Code Needed', 'Pros & Cons'],
        rows: [
          ['Big Bang', 'NO (Non-incremental)', 'None', 'Simple setup, but nightmare to localize faults'],
          ['Top-Down', 'Yes', 'Stubs (simulate lower called modules)', 'Early UI/control skeleton; hard to test low-level I/O early'],
          ['Bottom-Up', 'Yes', 'Drivers (simulate upper calling modules)', 'No stubs needed; main UI/flow verified late'],
          ['Sandwich (Hybrid)', 'Yes', 'Both Stubs & Drivers', 'Parallel top/bottom testing; higher coordination'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Top-Down (Stubs) vs Bottom-Up (Drivers) Integration',
        caption: 'Top-Down builds Stubs below; Bottom-Up builds Drivers above.',
        ascii: `=== TOP-DOWN (Uses STUBS) ===       === BOTTOM-UP (Uses DRIVERS) ===
          [Main Module]                       (Driver D1)  (Driver D2)
           /         \\                             |            |
          v           v                            v            v
     (Stub S1)   (Stub S2)                    [Leaf M1]    [Leaf M2]
     (dummy child modules)                    (tested directly first)`,
      },
    ],
    workedExamples: [
      {
        title: 'Boundary Value Analysis for Square Root Range [1, 4000] & DRE',
        problem:
          '(a) A program computes the square root of integer inputs in [1, 4000]. What boundary values MUST be included to test lower/upper edges and invalid just-outside bounds? (b) A team finds 180 defects before release and customers report 20 defects after release. Compute DRE.',
        steps: [
          'Step 1 (Lower Boundary): Just below min = 0 (invalid), min = 1 (valid), just above min = 2 (valid).',
          'Step 2 (Upper Boundary): Just below max = 3999 (valid), max = 4000 (valid), just above max = 4001 (invalid).',
          'Step 3 (Key Edge Set): Including exact valid limits and immediate invalid neighbors yields [0, 1, 4000, 4001] (matches ch09-q0205!).',
          'Step 4 (DRE): DRE = E / (E + D) = 180 / (180 + 20) = 180 / 200 = 0.90 = 90%.',
        ],
        finalAnswer: '(a) [0, 1, 4000, 4001] (and 2, 3999, nominal 2000 for full robust BVA); (b) DRE = 90%.',
      },
    ],
    commonMisconceptions: [
      'Trap: Swapping Stubs and Drivers! Remember: **S**tubs = **S**ubordinates (Top-Down); **D**rivers = **D**irectors/Callers (Bottom-Up).',
      'Trap: Saying "White-box tests are based on specifications" — FALSE! Black-box tests are based on specifications; White-box tests are based on code structure (ch09-q0213).',
      'Trap: Saying "Release testing happens AFTER acceptance testing" — FALSE! Release testing validates the release BEFORE customer acceptance/deployment (ch09-q0190).',
    ],
    examTips: [
      'White-Box alias = Glass-Box Testing (ch09-q0188, ch09-q0202).',
      'BVA for k or n variables = 4k + 1 / 4n + 1 (ch09-q0199, ch09-q0220); Range 1..4000 -> [0, 1, 4000, 4001] (ch09-q0205).',
      'Fault-based testing = Mutation Testing (ch09-q0192, ch09-q0228); Equivalence Partitioning & BVA = Black-Box (ch09-q0203, ch09-q0227).',
      'Traditional order = Unit -> Integration -> System -> Validation/Acceptance (ch09-q0216); DRE = E / (E + D) (ch09-q0229).',
    ],
    realWorldApplications: [
      'CI/CD pipelines (GitHub Actions, Jenkins) automatically run Unit, Integration, and Regression suites on every pull request before release.',
    ],
    connectionsToOtherTopics: [
      'Uses Cyclomatic Complexity from 09-02 for Basis Path Testing and leads into quantitative Software Reliability & Availability in th-09-06-02.',
    ],
    pdfQuestionIds: [
      'ch09-q0186', 'ch09-q0187', 'ch09-q0188', 'ch09-q0189', 'ch09-q0190', 'ch09-q0191',
      'ch09-q0192', 'ch09-q0193', 'ch09-q0194', 'ch09-q0195', 'ch09-q0197', 'ch09-q0199',
      'ch09-q0201', 'ch09-q0202', 'ch09-q0203', 'ch09-q0205', 'ch09-q0206', 'ch09-q0207',
      'ch09-q0208', 'ch09-q0209', 'ch09-q0210', 'ch09-q0212', 'ch09-q0213', 'ch09-q0214',
      'ch09-q0215', 'ch09-q0216', 'ch09-q0217', 'ch09-q0218', 'ch09-q0219', 'ch09-q0220',
      'ch09-q0221', 'ch09-q0222', 'ch09-q0223', 'ch09-q0224', 'ch09-q0225', 'ch09-q0226',
      'ch09-q0227', 'ch09-q0228', 'ch09-q0229', 'ch09-q0230', 'ch09-q0231', 'ch09-q0232',
      'ch09-q0234', 'ch09-q0235',
    ],
  },

  // =========================================================================
  // 09-06 Topic 2 of 2: Software Reliability, Availability, Bathtub Curve, Safety
  // =========================================================================
  {
    subChapterId: '09-06',
    topicId: 'th-09-06-02',
    title: 'Software Reliability, Availability (MTTF/MTTR/MTBF), Bathtub Curve, ROCOF, Software Safety & Fault Tolerance',
    summaryIntro:
      'Reliability engineering quantifies how dependably software operates in production over time. Understanding the Hardware Bathtub Curve vs Software Failure Curve, computing Availability from MTTF/MTBF and MTTR, interpreting ROCOF and POFOD, and applying Software Safety and Fault Tolerance complete your mastery of Chapter 09.',
    definitions: [
      {
        term: 'Software Reliability',
        englishDefinition:
          'The probability of failure-free operation of a computer program in a specified environment for a specified period of time — the extent to which software performs its intended functions without failures.',
        hinglishExplanation:
          'Reliability ka seedha matlab hai: ek nishchit samay tak aur diye gaye environment mein software bina fail hue kitni bharosemandi se apna kaam karta rahega.',
      },
      {
        term: 'MTTF, MTTR & MTBF',
        englishDefinition:
          'MTTF = Mean Time To Failure (average operational uptime before a failure). MTTR = Mean Time To Repair (average downtime to diagnose and fix a failure). MTBF = Mean Time Between Failures = MTTF + MTTR.',
        hinglishExplanation:
          '**MTTF** = chalne ka average samay fail hone se pehle; **MTTR** = kharab hone ke baad theek hone mein laga average samay; aur **MTBF** = do failures ke beech ka kul samay ($\\text{MTTF} + \\text{MTTR}$).',
      },
      {
        term: 'ROCOF (Rate of Occurrence of Failure)',
        englishDefinition:
          'A software reliability metric expressing the expected frequency of system failures per unit of operational time (e.g., 2 failures per 1,000 operational hours).',
        hinglishExplanation:
          'ROCOF ka full form hai **Rate of Occurrence of Failure** — yani har unit time mein kitni baar failure hone ki sambhavna hai (continuous systems jaise OS ya telecom servers ke liye use hota hai).',
      },
      {
        term: 'Software Safety',
        englishDefinition:
          'A software quality assurance activity focusing on identifying and assessing potential hazards that may cause an entire system to fail catastrophically (endangering human life, environment, or critical assets).',
        hinglishExplanation:
          'Software Safety un hazards (khatron) par focus karta hai jinki wajah se poora system catastrophically fail ho sakta hai — jaise airplane autopilot, medical ventilator, ya nuclear plant controller.',
      },
      {
        term: 'Bathtub Curve',
        englishDefinition:
          'The classic U-shaped failure-rate curve for physical HARDWARE consisting of three phases: Infant Mortality (high early defects), Useful Life (low constant failure rate), and Wear-Out (rising failure rate due to aging).',
        hinglishExplanation:
          '**Bathtub Curve** physical **hardware failure rate** se juda hua hai! Software mein physical wear-out nahi hota, balki har update/change ke baad failure spikes aate hain (deterioration).',
      },
    ],
    detailedContent: `### 1. Hardware Bathtub Curve vs Software Failure Curve
- **Hardware** exhibits the classic **Bathtub Curve** (\`ch09-q0185\`): early manufacturing defects cause high initial failures (Infant Mortality), followed by a flat random-failure period (Useful Life), and finally a sharp rise as physical parts wear out (Wear-Out).
- **Software** has NO physical wear-out phase! In an idealized unchanging program, once early bugs are removed, the failure rate stays flat forever. In practice, every maintenance update introduces interaction bugs, creating a sawtooth curve of **spikes** that gradually push the baseline failure rate upward (**deterioration**).

### 2. Core Reliability & Availability Formulas
- **MTBF**: $\\text{MTBF} = \\text{MTTF} + \\text{MTTR}$
- **Steady-State Availability**:
  $$A = \\frac{\\text{MTTF}}{\\text{MTTF} + \\text{MTTR}} \\times 100\\% = \\frac{\\text{MTTF}}{\\text{MTBF}} \\times 100\\%$$
  *(Note: Always convert MTTF and MTTR into the **exact same time unit** — e.g., both in minutes — before dividing! Notice that in \`ch09-q0172\`, the uptime after repair is $91.25\\text{ days} = 91.25 \\times 24 \\times 60 = 131{,}400\\text{ min}$ and MTTR $= 5\\text{ min}$, giving $A = \\frac{131400}{131405} \\times 100\\% = \\mathbf{99.9962\\%}$!)*
- **Exponential Reliability Model**: If failure rate $\\lambda = \\frac{1}{\\text{MTTF}}$ is constant, reliability over mission duration $t$ is:
  $$R(t) = e^{-\\lambda t}$$
- **Other Reliability Metrics**:
  - **POFOD** (*Probability of Failure on Demand*): Best for safety-critical on-demand systems (e.g., emergency shutdown button).
  - **ROCOF** (*Rate of Occurrence of Failure*): Best for continuously running transaction/OS systems (\`ch09-q0204\`).
  - **AVAIL** (*Availability*): Best for 24×7 utility/cloud systems (e.g., "Five Nines" = 99.999% = only 5.26 minutes downtime/year!).

### 3. Fault Tolerance & Cross-Tested Systems Notes in 09-06 PDF
- **Fault Tolerance in Distributed Systems (\`ch09-q0196\`)**: Achieved by combining **Redundancy / Replication** (hardware/software/data replicas) and **Recovery** (checkpointing, rollback, failover).
- **Concurrency Primitives Cross-Checked in 09-06 PDF**:
  - **Semaphores (\`ch09-q0233\`)**: Integer synchronization primitives (\`wait()/P\` and \`signal()/V\`) used to solve **Process Synchronization** and mutual exclusion.
  - **Database Concurrency Protocols (\`ch09-q0211\`)**: **Two-Phase Locking (2PL)** is a **pessimistic** protocol (locks before access), whereas **Timestamp Ordering** is an **optimistic / conflict-ordering** protocol without locks.`,
    keyPoints: [
      'Bathtub Curve relates to Hardware Failure Rate — NOT software physical wear-out (ch09-q0185).',
      'MTTF = Mean Time To Failure; MTTR = Mean Time To Repair; MTBF = MTTF + MTTR.',
      'Availability = MTTF / (MTTF + MTTR) * 100% (always convert to identical time units first!).',
      'ROCOF = Rate of Occurrence of Failure (ch09-q0204); POFOD = Probability of Failure on Demand.',
      'Software Safety focuses on hazards that may cause an entire system to fail (ch09-q0198).',
      'Fault tolerance in distributed systems uses both Redundancy/Replication and Recovery.',
    ],
    formulas: [
      {
        name: 'MTBF & System Availability',
        formula: 'MTBF = MTTF + MTTR;   Availability = [ MTTF / (MTTF + MTTR) ] × 100%',
        variables: 'MTTF = Mean Time To Failure (uptime); MTTR = Mean Time To Repair (downtime)',
        derivationOrNote: 'Convert days/hours/minutes into one common unit (usually minutes) before computing the fraction!',
        example: 'MTTF = 91.25 days = 131,400 min, MTTR = 5 min => A = 131,400 / 131,405 = 99.9962%.',
      },
      {
        name: 'Exponential Reliability Function',
        formula: 'R(t) = e^(-λt),   where λ = 1 / MTTF',
        variables: 'λ = constant failure rate; t = operational mission time',
        derivationOrNote: 'Probability that the software runs for duration t without encountering a single failure.',
        example: 'If λ = 0.001 failures/hr and t = 100 hrs: R(100) = e^(-0.1) ≈ 0.9048 (90.48%).',
      },
    ],
    diagrams: [
      {
        title: 'Hardware Bathtub Curve vs Software Deterioration Curve',
        caption: 'Hardware wears out physically; software spikes on every change/maintenance release.',
        ascii: `HARDWARE (Bathtub Curve):            SOFTWARE (Actual vs Ideal):
Fail                                 Fail
Rate                                 Rate
 |\\                      /|           |\\        /\\      /\\      /\\  <- Change spikes
 | \\    Useful Life     / |           | \\      /  \\    /  \\    /  \\ (Deterioration)
 |  \\__________________/  |           |  \\____/    \\__/    \\__/
 | Infant          Wear-  |           |   \\_______________________ (Idealized curve)
 +------------------------+-> Time    +---------------------------+-> Time`,
      },
    ],
    workedExamples: [
      {
        title: 'Software Availability Calculation (Exact Exam Numerical)',
        problem:
          'A signal processor software operates for 91.25 days after repair (MTTF), and the mean software repair time (MTTR) is 5 minutes. Calculate its Availability percentage.',
        steps: [
          'Step 1 (Convert MTTF to minutes): 91.25 days × 24 hours/day × 60 min/hour = 131,400 minutes.',
          'Step 2 (Compute MTBF = MTTF + MTTR): 131,400 + 5 = 131,405 minutes.',
          'Step 3 (Compute Availability): A = (131,400 / 131,405) × 100% = 0.99996195 × 100% ≈ 99.9962%.',
        ],
        finalAnswer: '99.9962% (exact match to ch09-q0172!).',
      },
    ],
    commonMisconceptions: [
      'Trap: Plugging days into the numerator and minutes into the denominator without unit conversion — always convert both MTTF and MTTR to minutes or hours!',
      'Trap: Associating the Bathtub Curve with Software instead of Hardware (ch09-q0185).',
    ],
    examTips: [
      'Memorize exact acronyms: MTTF = Mean Time To Failure (ch09-q0095); ROCOF = Rate of Occurrence of Failure (ch09-q0204).',
      'Bathtub curve = Hardware failure rate (ch09-q0185); Software safety = hazards that may cause entire system to fail (ch09-q0198).',
      '91.25 days & 5 min MTTR -> 99.9962% (ch09-q0172). Notice 91.25 days is exactly 1/4 of a 365-day year!',
    ],
    realWorldApplications: [
      'Telecom switches and cloud payment gateways engineer for "Five Nines" (99.999%) availability using active-active failover clusters.',
    ],
    connectionsToOtherTopics: [
      'Completes the Software Engineering lifecycle from Requirements (09-03) and Design (09-05) through Verification, Testing (th-09-06-01), and Production Reliability.',
    ],
    pdfQuestionIds: [
      'ch09-q0172', 'ch09-q0185', 'ch09-q0196', 'ch09-q0198', 'ch09-q0200',
      'ch09-q0204', 'ch09-q0211', 'ch09-q0233',
    ],
  },
];

const learningChecklist = [
  'Contrast Waterfall, V-Model, Prototyping, Incremental, Spiral (Boehm Meta-Model), RAD, 4GT, and Agile (Scrum/XP) and pick the right SDLC for any scenario.',
  'Recite all 5 SEI CMM Maturity Levels in exact order (Initial → Repeatable → Defined → Managed → Optimizing), their KPAs, and how CMM differs from ISO 9001.',
  'Explain Boehm\'s Verification vs Validation distinction, Brooks\' Law communication paths n(n-1)/2, and why software deteriorates rather than physically wears out.',
  'Compare McCall\'s 3 aspects, HP FURPS (remembering Portability is NOT in FURPS), ISO 9126/25010, QA vs QC, and Dependability (Availability vs Reliability).',
  'Distinguish Direct vs Indirect metrics and compute Function Points (UFP, 14 factors, VAF), McCabe\'s Cyclomatic Complexity (E-N+2, P+1, R), Halstead Volume/Effort, and Fog Index.',
  'List all 8 IEEE 830 SRS characteristics (Unambiguous, Consistent, Verifiable, etc.), distinguish Functional vs Non-Functional requirements, and explain why SRS is a Black-Box spec.',
  'Draw balanced Level-0 (Context Diagram) and Level-1 Data Flow Diagrams (Bubble Charts) obeying all four DFD symbol rules.',
  'Compute software effort and duration using Basic/Intermediate COCOMO (Organic, Semi-Detached, Embedded), FP-to-KLOC conversion, and Putnam\'s inverse 4th-power law (E ∝ T^-4).',
  'Construct PERT/CPM networks to find Expected Time, Critical Path, and Slack, and explain why PERT cannot be auto-derived from Gantt charts.',
  'Differentiate Software Architecture styles (Pipe-and-Filter, MVC, Layered, Client-Server, Repository, Microservices) and architectural quality attributes.',
  'Rank all 7 Cohesion levels (Coincidental → Functional) and all 6 Coupling levels (Content → Data), and apply UML Fork/Lifeline and Decorator/Proxy patterns.',
  'Explain TDD, Refactoring, SCM, all 4 Software Maintenance categories (Corrective, Adaptive, Perfective, Preventive), Reverse Engineering, and Re-engineering.',
  'Design Black-Box (Equivalence Partitioning, BVA 4n+1) and White-Box (Coverage, Basis Path, Mutation) tests, and compare Top-Down Stubs vs Bottom-Up Drivers and Alpha vs Beta testing.',
  'Compute Defect Removal Efficiency DRE = E/(E+D), MTBF, Exponential Reliability R(t), and Availability % with consistent time units.',
];

const importantConceptsToRemember = [
  {
    category: 'Rule',
    title: 'Software Deteriorates, Never Physically Wears Out',
    detail: 'Hardware follows the Bathtub Curve (wear-out); software deteriorates because repeated maintenance changes inject component interaction errors.',
  },
  {
    category: 'Model',
    title: 'Spiral Model = Barry Boehm\'s Risk-Driven Meta-Model',
    detail: 'Combines Waterfall + Prototyping in iterative incremental releases with explicit Risk Analysis in every loop; Waterfall has NO risk analysis.',
  },
  {
    category: 'Order',
    title: 'SEI CMM 5 Levels & Level 5 KPAs',
    detail: '1. Initial -> 2. Repeatable -> 3. Defined -> 4. Managed -> 5. Optimizing. Level 5 has ONLY 3 KPAs: Defect Prevention, Technology Change Mgmt, Process Change Mgmt (Software Product Engineering is Level 3!).',
  },
  {
    category: 'Difference',
    title: 'Verification vs Validation (Barry Boehm)',
    detail: 'Verification = "Are we building the product right?" (conformance to specs); Validation = "Are we building the right product?" (meets customer needs).',
  },
  {
    category: 'Formula',
    title: 'Brooks\' Communication Paths',
    detail: 'For n programmers, pairwise channels C = n(n - 1) / 2 — adding developers to a late project increases overhead quadratically.',
  },
  {
    category: 'Trap',
    title: 'HP FURPS & McCall\'s Exclusions',
    detail: 'FURPS = Functionality, Usability, Reliability, Performance, Supportability (Portability is NOT in FURPS!). McCall\'s 3 aspects are Operation, Revision, Transition (NOT Production costs/scheduling).',
  },
  {
    category: 'Formula',
    title: 'Function Points (FP) & 14 Adjustment Factors',
    detail: 'Language-independent size metric: FP = UFP × [0.65 + 0.01 × ΣF_i] across 5 domain counts (EI, EO, EQ, ILF, EIF) and 14 complexity factors (0–5 each).',
  },
  {
    category: 'Formula',
    title: 'McCabe\'s Cyclomatic Complexity V(G)',
    detail: 'V(G) = E - N + 2 = P + 1 = R. Measures logical control-flow complexity (NOT a size metric!) and gives the basis-path test count.',
  },
  {
    category: 'Rule',
    title: 'IEEE 830 SRS = Black-Box Specification',
    detail: 'Describes WHAT, never implementation algorithms. Unambiguous = 1 interpretation; Consistent = no conflicts; Verifiable = cost-effective check; Reliability is NOT an SRS characteristic.',
  },
  {
    category: 'Fact',
    title: 'DFD = Bubble Chart & Level-0 = Context Diagram',
    detail: 'Data Store = repository of data; every DFD arrow must touch at least one Process bubble; DFDs show data flow, not control loops.',
  },
  {
    category: 'Formula',
    title: 'COCOMO & Putnam\'s Fourth-Power Law',
    detail: 'Boehm Simple Model: E = 3.2(KLOC)^1.05 PM. Putnam: E ∝ 1/T^4 — doubling development schedule divides effort by 16 (100 PM -> 6.25 PM!).',
  },
  {
    category: 'Rule',
    title: 'PERT/CPM Critical Path & Gantt Charts',
    detail: 'Critical Path = longest path in PERT/CPM network (Zero Slack); PERT charts CANNOT be auto-derived from Gantt charts.',
  },
  {
    category: 'Order',
    title: 'Cohesion (7) & Coupling (6) — Golden Rule',
    detail: 'Highly modular = Functional Cohesion (Best) + Data Coupling (Best). Worst Cohesion = Coincidental; Worst Coupling = Content (Common = shared globals).',
  },
  {
    category: 'Difference',
    title: '4 Maintenance Types & Reverse vs Re-engineering',
    detail: 'Corrective (bugs), Adaptive (new platform/OS), Perfective (new features — largest ~50%), Preventive (future-proofing). Reverse Engineering documents code; Re-engineering rebuilds it.',
  },
  {
    category: 'Formula',
    title: 'Boundary Value Analysis (BVA) & Mutation Testing',
    detail: 'Standard BVA = 4n + 1 test cases (Robust = 6n + 1; range [1,4000] tests [0,1,4000,4001]). Mutation Testing is a Fault-Based technique.',
  },
  {
    category: 'Rule',
    title: 'Testing Order, Stubs vs Drivers & Alpha vs Beta',
    detail: 'Order: Unit -> Integration -> System -> Acceptance. Top-Down uses Stubs; Bottom-Up uses Drivers; Big Bang is NOT incremental. Alpha = developer site; Beta = customer site.',
  },
  {
    category: 'Formula',
    title: 'DRE, ROCOF, MTBF & Availability',
    detail: 'DRE = E/(E+D); ROCOF = Rate of Occurrence of Failure; MTBF = MTTF + MTTR; Availability = MTTF/(MTTF+MTTR) × 100% (match units first!).',
  },
];

writeTheoryChapter({
  chapterId: '09',
  overview:
    'Chapter 09 (Software Engineering, Book Pages 462–500, 235 Original PDF MCQs) delivers complete, textbook-grade mastery across all 6 original subchapters: SDLC & Process Models (Waterfall, Spiral, RAD, Agile, SEI CMM), Software Quality & Metrics (McCall\'s, FURPS, Function Points, Cyclomatic Complexity, Fog Index), Requirements Analysis & SRS (IEEE 830, DFD, ERD), Project Planning & Architecture (COCOMO, Putnam, PERT/CPM, MVC, Pipe-and-Filter), Modular Design & Implementation (7 Cohesion levels, 6 Coupling levels, UML, TDD, Refactoring, 4 Maintenance types, Re-engineering), and Software Testing & Reliability (Black-Box BVA, White-Box/Mutation, Stubs/Drivers, DRE, Bathtub Curve, Availability). Every concept pairs crisp academic English with intuitive Hinglish explanations and verified worked numericals.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH09_REFERENCES,
});
