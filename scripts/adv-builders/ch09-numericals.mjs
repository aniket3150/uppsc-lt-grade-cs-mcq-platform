// Chapter 09: Software Engineering — 36 Programmatically Verified Numerical MCQs
// Covers Cyclomatic Complexity, FPA, Halstead, MTTF/MTTR/Availability, COCOMO, PERT/CPM, Brooks' Law, Risk Exposure, DRE, BVA, Mutation Score

const SUB2 = 'Software Quality, Role of Metrics and Measurement';
const SUB4 = 'Software Project Planning, Software Architecture';
const SUB6 = 'Software Testing and Reliability';

const PRESSMAN = "Roger S. Pressman – Software Engineering: A Practitioner's Approach";
const SOMMERVILLE = 'Ian Sommerville – Software Engineering';
const MALL = 'Rajib Mall – Fundamentals of Software Engineering';
const JALOTE = 'Pankaj Jalote – An Integrated Approach to Software Engineering';

function assertEq(actual, expected, label) {
  if (actual !== expected) {
    throw new Error(`Verification failed for ${label}: got ${actual}, expected ${expected}`);
  }
}

export function buildCh09Numericals() {
  const qs = [];

  // -------------------- SUB 2: CYCLOMATIC COMPLEXITY (5 Qs) --------------------
  {
    const E = 16, N = 12;
    const V = E - N + 2; // 6
    assertEq(V, 6, 'CFG-1');
    qs.push({
      subChapter: SUB2,
      questionText: `A single connected Control Flow Graph (CFG) of a module contains N = ${N} nodes and E = ${E} edges. What is its McCabe Cyclomatic Complexity V(G)?`,
      correctText: `${V}`,
      distractors: [
        { text: `${E - N}`, whyWrong: `${E - N} omits the "+ 2" constant in McCabe’s formula V(G) = E − N + 2.` },
        { text: `${E - N + 1}`, whyWrong: `${E - N + 1} uses +1 instead of +2; +1 is used with predicate nodes (P + 1), not E − N.` },
        { text: `${E + N - 2}`, whyWrong: `Adding E + N instead of subtracting N from E produces an invalid count (${E + N - 2}).` },
      ],
      explanation: `Using McCabe’s formula for a single connected Control Flow Graph: V(G) = E − N + 2 = ${E} − ${N} + 2 = ${V}. Thus, at most ${V} linearly independent basis paths exist.`,
      conceptSummary: 'For a single connected CFG (p = 1), V(G) = E − N + 2.',
      example: 'Verify on a simple `if-else` diamond: N = 4, E = 4 → V(G) = 4 − 4 + 2 = 2.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 18: Cyclomatic Complexity)`,
      priority: 'High',
      conceptTag: 'Cyclomatic Complexity (E-N+2)',
    });
  }

  {
    const P = 7;
    const V = P + 1; // 8
    assertEq(V, 8, 'CFG-2');
    qs.push({
      subChapter: SUB2,
      questionText: `A C function’s Control Flow Graph has ${P} binary predicate (decision) nodes and no compound boolean operators inside any single node. What is its Cyclomatic Complexity V(G), and what is the minimum number of test cases required for basis-path coverage?`,
      correctText: `V(G) = ${V}; ${V} independent basis-path test cases`,
      distractors: [
        { text: `V(G) = ${P}; ${P} test cases`, whyWrong: `Using P instead of P + 1 forgets the base straight-line execution path.` },
        { text: `V(G) = ${P + 2}; ${P + 2} test cases`, whyWrong: `P + 2 adds 2 instead of 1; +2 belongs to E − N + 2, whereas predicate count uses P + 1.` },
        { text: `V(G) = ${2 * P}; ${2 * P} test cases`, whyWrong: `Cyclomatic complexity grows linearly as P + 1, not 2P.` },
      ],
      explanation: `When every predicate node has out-degree 2 (binary decision), McCabe’s Cyclomatic Complexity equals V(G) = P + 1 = ${P} + 1 = ${V}. This directly gives the number of linearly independent basis paths (${V}).`,
      conceptSummary: 'V(G) = P + 1 where P is the number of binary decision/predicate nodes.',
      example: 'A function with 2 `if` statements and 1 `while` loop has P = 3 → V(G) = 4.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 10: Cyclomatic Complexity)`,
      priority: 'High',
      conceptTag: 'Cyclomatic Complexity (P+1)',
    });
  }

  {
    // Code snippet: 1 while + 1 if(a && b) [2 preds] + 1 else-if(c) [1 pred] + 1 if(d) [1 pred] => P = 5 => V(G) = 6
    const preds = 1 + 2 + 1 + 1;
    const V = preds + 1;
    assertEq(V, 6, 'CFG-code');
    qs.push({
      subChapter: SUB2,
      questionText: `Calculate the Cyclomatic Complexity V(G) of the following code fragment (treating compound boolean operators as separate binary predicates):\n\nwhile (i < n) {\n  if (a > 0 && b > 0) x++;\n  else if (c == 0) y++;\n  if (d != 0) z++;\n  i++;\n}`,
      correctText: `${V}`,
      distractors: [
        { text: '4', whyWrong: '4 ignores both the `else if` predicate and the compound `&&` inside the first `if`.' },
        { text: '5', whyWrong: '5 counts `if (a > 0 && b > 0)` as only one predicate instead of two separate binary decisions.' },
        { text: '7', whyWrong: 'There are exactly 5 binary decisions (`while`, `a>0`, `b>0`, `c==0`, `d!=0`), giving 5 + 1 = 6, not 7.' },
      ],
      explanation: `Count every binary decision point: (1) \`while (i < n)\`, (2) \`a > 0\`, (3) \`b > 0\` (from \`&&\`), (4) \`else if (c == 0)\`, (5) \`if (d != 0)\`. Total predicates P = ${preds}, so V(G) = P + 1 = ${preds} + 1 = ${V}.`,
      conceptSummary: 'Every `while`, `for`, `if`, `else if`, `case`, `&&`, and `||` adds +1 to predicate count P; V(G) = P + 1.',
      example: 'Replacing `a > 0 && b > 0` with nested `if (a > 0) { if (b > 0) ... }` makes the 2 predicate nodes visually obvious.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 18: Basis Path Testing)`,
      priority: 'High',
      conceptTag: 'Cyclomatic Complexity Code Tracing',
    });
  }

  {
    const E = 22, N = 18, p = 3;
    const V = E - N + 2 * p; // 22 - 18 + 6 = 10
    assertEq(V, 10, 'CFG-multi');
    qs.push({
      subChapter: SUB2,
      questionText: `A software subsystem consists of p = ${p} independent modules whose combined Control Flow Graph has N = ${N} total nodes and E = ${E} total edges. What is the total Cyclomatic Complexity V(G)?`,
      correctText: `${V}`,
      distractors: [
        { text: `${E - N + 2}`, whyWrong: `${E - N + 2} mistakenly applies the single-component formula (p = 1) instead of E − N + 2p.` },
        { text: `${E - N + p}`, whyWrong: `${E - N + p} uses +p instead of +2p.` },
        { text: `${E - N + 2 * p + 2}`, whyWrong: `Adding an extra +2 double-counts the constant term.` },
      ],
      explanation: `For p disconnected components (subroutines), generalized McCabe complexity is V(G) = E − N + 2p = ${E} − ${N} + 2(${p}) = ${E - N} + ${2 * p} = ${V}.`,
      conceptSummary: 'Disconnected CFG with p modules: V(G) = E − N + 2p.',
      example: 'Three straight-line modules (each N=2, E=1) have total E=3, N=6, p=3 → V(G) = 3 − 6 + 6 = 3 (= 1+1+1).',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 10: Generalized Cyclomatic Complexity)`,
      priority: 'High',
      conceptTag: 'Cyclomatic Complexity Multi-Component',
    });
  }

  {
    const enclosedRegions = 5;
    const totalRegions = enclosedRegions + 1; // 6 (including outer unbounded region)
    assertEq(totalRegions, 6, 'CFG-regions');
    qs.push({
      subChapter: SUB2,
      questionText: `A planar Control Flow Graph of a single function divides the 2D plane into ${enclosedRegions} bounded (enclosed) regions plus the 1 unbounded outer region. What is its Cyclomatic Complexity V(G)?`,
      correctText: `${totalRegions}`,
      distractors: [
        { text: `${enclosedRegions}`, whyWrong: `${enclosedRegions} counts only bounded interior regions and forgets the unbounded exterior region.` },
        { text: `${enclosedRegions + 2}`, whyWrong: `V(G) equals the exact total number of planar regions R (bounded + 1 unbounded = ${totalRegions}), not bounded + 2.` },
        { text: `${enclosedRegions - 1}`, whyWrong: `Subtracting 1 undercounts the regions; even a straight-line graph has 1 outer region → V(G) = 1.` },
      ],
      explanation: `By Euler’s planar graph formula (N − E + R = 2 ⇒ R = E − N + 2), McCabe’s Cyclomatic Complexity equals the total number of regions R in a planar CFG—including the 1 unbounded outer region. Hence V(G) = ${enclosedRegions} + 1 = ${totalRegions}.`,
      conceptSummary: 'For any planar CFG: V(G) = R = (number of enclosed loops/branches) + 1 (outer region).',
      example: 'A single `if-else` diamond encloses 1 interior region + 1 exterior region = 2 regions → V(G) = 2.',
      difficulty: 'Moderate',
      category: 'Textbook-Based',
      sourceReference: `${PRESSMAN} (Ch. 18: Planar CFG Regions)`,
      priority: 'Medium',
      conceptTag: 'Cyclomatic Complexity Planar Regions',
    });
  }

  // -------------------- SUB 2: FUNCTION POINT ANALYSIS (4 Qs) --------------------
  {
    // Simple weights: EI=3, EO=4, EQ=3, ILF=7, EIF=5; Average: EI=4, EO=5, EQ=4, ILF=10, EIF=7
    const ei = 10, eo = 8, eq = 6, ilf = 4, eif = 2;
    const ufp = ei * 4 + eo * 5 + eq * 4 + ilf * 10 + eif * 7; // 40+40+24+40+14 = 158
    assertEq(ufp, 158, 'FPA-UFP');
    qs.push({
      subChapter: SUB2,
      questionText: `A software specification lists ${ei} External Inputs (weight 4), ${eo} External Outputs (weight 5), ${eq} External Inquiries (weight 4), ${ilf} Internal Logical Files (weight 10), and ${eif} External Interface Files (weight 7). What is the Unadjusted Function Point (UFP) count?`,
      correctText: `${ufp}`,
      distractors: [
        { text: `${ufp - 14}`, whyWrong: `${ufp - 14} omits the External Interface Files (${eif} × 7 = 14).` },
        { text: `${ei + eo + eq + ilf + eif}`, whyWrong: `${ei + eo + eq + ilf + eif} sums the raw counts without multiplying by their respective complexity weights.` },
        { text: `${ufp + 20}`, whyWrong: `Arithmetic error: exact weighted sum is 40 + 40 + 24 + 40 + 14 = ${ufp}.` },
      ],
      explanation: `UFP = (${ei}×4) + (${eo}×5) + (${eq}×4) + (${ilf}×10) + (${eif}×7) = 40 + 40 + 24 + 40 + 14 = ${ufp}.`,
      conceptSummary: 'UFP = Σ (Count_i × Weight_i) across EI, EO, EQ, ILF, and EIF.',
      example: 'Average FPA weights to memorize: EI=4, EO=5, EQ=4, ILF=10, EIF=7.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 23: Computing Function Points)`,
      priority: 'High',
      conceptTag: 'FPA UFP Calculation',
    });
  }

  {
    const ufp = 300;
    const sumFi = 45;
    const caf = Number((0.65 + 0.01 * sumFi).toFixed(2)); // 1.10
    const fp = Math.round(ufp * caf); // 330
    assertEq(caf, 1.1, 'FPA-CAF');
    assertEq(fp, 330, 'FPA-FP');
    qs.push({
      subChapter: SUB2,
      questionText: `A project has an Unadjusted Function Point count UFP = ${ufp}, and the sum of its 14 General System Characteristic ratings is ΣFi = ${sumFi}. What is the final Adjusted Function Point (FP) count?`,
      correctText: `${fp}`,
      distractors: [
        { text: `${ufp}`, whyWrong: `${ufp} leaves UFP unadjusted (which only occurs when ΣFi = 35, making CAF = 1.00).` },
        { text: `${Math.round(ufp * (0.65 + 0.01 * 35)) + 45}`, whyWrong: `ΣFi is multiplied by 0.01 inside CAF = 0.65 + 0.01 × ΣFi, not added directly to UFP.` },
        { text: `${Math.round(ufp * 0.65)}`, whyWrong: `${Math.round(ufp * 0.65)} forgets the "+ 0.01 × ΣFi" term in CAF.` },
      ],
      explanation: `First compute Complexity Adjustment Factor: CAF = 0.65 + 0.01 × ΣFi = 0.65 + 0.01 × ${sumFi} = ${caf.toFixed(2)}. Then FP = UFP × CAF = ${ufp} × ${caf.toFixed(2)} = ${fp}.`,
      conceptSummary: 'FP = UFP × (0.65 + 0.01 × ΣFi).',
      example: 'When all 14 factors are rated "Average" (3 each → ΣFi = 42), CAF = 1.07.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 23: Function Point Formula)`,
      priority: 'High',
      conceptTag: 'FPA Adjusted FP Calculation',
    });
  }

  {
    const sumFi = 20;
    const caf = Number((0.65 + 0.01 * sumFi).toFixed(2)); // 0.85
    const ufp = 400;
    const fp = Math.round(ufp * caf); // 340
    assertEq(fp, 340, 'FPA-low');
    qs.push({
      subChapter: SUB2,
      questionText: `If a simple internal utility has UFP = ${ufp} and all 14 General System Characteristics sum to ΣFi = ${sumFi}, what are its CAF and final Function Point (FP) values?`,
      correctText: `CAF = ${caf.toFixed(2)}, FP = ${fp}`,
      distractors: [
        { text: `CAF = 1.20, FP = 480`, whyWrong: `1.20 incorrectly uses 1.00 + 0.01 × 20 instead of 0.65 + 0.01 × 20.` },
        { text: `CAF = 0.20, FP = 80`, whyWrong: `0.20 omits the 0.65 base constant in CAF.` },
        { text: `CAF = 0.85, FP = 420`, whyWrong: `400 × 0.85 equals ${fp}, not 420.` },
      ],
      explanation: `CAF = 0.65 + (0.01 × ${sumFi}) = 0.65 + 0.20 = ${caf.toFixed(2)}. Because ΣFi < 35, CAF is below 1.00, reducing the adjusted size: FP = ${ufp} × ${caf.toFixed(2)} = ${fp}.`,
      conceptSummary: 'ΣFi < 35 scales UFP down (CAF < 1); ΣFi = 35 leaves UFP unchanged (CAF = 1); ΣFi > 35 scales UFP up (CAF > 1).',
      example: 'A low-complexity standalone batch tool with ΣFi = 15 gets CAF = 0.80 (20% reduction).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: `${MALL} (Ch. 3: Function Point Metric)`,
      priority: 'Medium',
      conceptTag: 'FPA CAF Scaling',
    });
  }

  {
    const fp = 480, prod = 12, rate = 60000;
    const effort = fp / prod; // 40 PM
    const cost = effort * rate; // 2400000 = Rs 24,00,000
    assertEq(effort, 40, 'FPA-effort');
    qs.push({
      subChapter: SUB2,
      questionText: `A project is sized at ${fp} Function Points. Historical company data shows average developer productivity is ${prod} FP per person-month at a burdened cost of ₹60,000 per person-month. What are the estimated effort and total cost?`,
      correctText: `${effort} person-months and ₹24,00,000`,
      distractors: [
        { text: `5,760 person-months and ₹34,56,00,000`, whyWrong: `Effort = FP / Productivity (${fp} / ${prod}), NOT FP × Productivity.` },
        { text: `40 person-months and ₹2,40,000`, whyWrong: `40 × ₹60,000 = ₹24,00,000 (off by a factor of 10).` },
        { text: `36 person-months and ₹21,60,000`, whyWrong: `480 / 12 = 40 person-months exactly, not 36.` },
      ],
      explanation: `Estimated Effort = Total FP / Productivity = ${fp} / ${prod} = ${effort} person-months. Estimated Cost = ${effort} × ₹60,000 = ₹${cost.toLocaleString('en-IN')}.`,
      conceptSummary: 'Effort (PM) = Size (FP) / Productivity (FP/PM); Total Cost = Effort × Cost per PM.',
      example: 'Function-point productivity baselines let organizations price fixed-bid projects right after SRS sign-off.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 23: FP-Based Estimation)`,
      priority: 'Medium',
      conceptTag: 'FP Effort & Cost Estimation',
    });
  }

  // -------------------- SUB 2: HALSTEAD SOFTWARE SCIENCE (3 Qs) --------------------
  {
    const n1 = 10, n2 = 22, N1 = 45, N2 = 55;
    const vocab = n1 + n2; // 32
    const len = N1 + N2; // 100
    const vol = len * Math.log2(vocab); // 100 * 5 = 500
    assertEq(vocab, 32, 'Halstead-vocab');
    assertEq(len, 100, 'Halstead-len');
    assertEq(vol, 500, 'Halstead-vol');
    qs.push({
      subChapter: SUB2,
      questionText: `In Halstead’s Software Science, a program module has unique operators η1 = ${n1}, unique operands η2 = ${n2}, total operators N1 = ${N1}, and total operands N2 = ${N2}. What are its Program Vocabulary (η), Program Length (N), and Program Volume (V = N · log₂η)?`,
      correctText: `η = ${vocab}, N = ${len}, V = ${vol} bits`,
      distractors: [
        { text: `η = ${len}, N = ${vocab}, V = 160 bits`, whyWrong: `This swaps Vocabulary (η = η1 + η2 = ${vocab}) and Program Length (N = N1 + N2 = ${len}).` },
        { text: `η = ${vocab}, N = ${len}, V = 3200 bits`, whyWrong: `Volume uses log₂(η) = log₂(32) = 5, NOT η = 32 directly (100 × 32 is wrong).` },
        { text: `η = ${vocab}, N = ${len}, V = 100 bits`, whyWrong: `100 ignores multiplying N by log₂(32) = 5.` },
      ],
      explanation: `Program Vocabulary η = η1 + η2 = ${n1} + ${n2} = ${vocab}. Program Length N = N1 + N2 = ${N1} + ${N2} = ${len}. Since log₂(${vocab}) = 5, Program Volume V = N × log₂(η) = ${len} × 5 = ${vol} bits.`,
      conceptSummary: 'Halstead: η = η1 + η2; N = N1 + N2; V = N · log₂(η).',
      example: 'Volume V measures the minimum number of bits required to encode the program’s token stream.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 3: Halstead Software Science)`,
      priority: 'High',
      conceptTag: 'Halstead Vocabulary Length Volume',
    });
  }

  {
    const n1 = 12, n2 = 8, N2 = 24;
    const D = (n1 / 2) * (N2 / n2); // 6 * 3 = 18
    const V = 400;
    const E = D * V; // 7200
    assertEq(D, 18, 'Halstead-D');
    assertEq(E, 7200, 'Halstead-E');
    qs.push({
      subChapter: SUB2,
      questionText: `A module has Halstead metrics η1 = ${n1}, η2 = ${n2}, total operand occurrences N2 = ${N2}, and Program Volume V = ${V}. Using Difficulty D = (η1 / 2) × (N2 / η2) and Effort E = D × V, what are D and E?`,
      correctText: `D = ${D}, E = ${E}`,
      distractors: [
        { text: `D = 36, E = 14400`, whyWrong: `36 forgets dividing η1 by 2 in D = (η1 / 2) × (N2 / η2).` },
        { text: `D = 2, E = 800`, whyWrong: `2 inverted the ratio N2 / η2 into η2 / N2.` },
        { text: `D = 18, E = 418`, whyWrong: `Effort is D × V (${D} × ${V} = ${E}), NOT D + V.` },
      ],
      explanation: `Halstead Difficulty D = (${n1} / 2) × (${N2} / ${n2}) = 6 × 3 = ${D}. Halstead Effort E = D × V = ${D} × ${V} = ${E} elementary mental discriminations.`,
      conceptSummary: 'Halstead Difficulty D = (η1/2)·(N2/η2); Effort E = D·V; Estimated Time T = E / 18 seconds (Stroud number S = 18).',
      example: 'Higher operator variety (η1) and repeated operand reuse (N2/η2) raise code comprehension Difficulty.',
      difficulty: 'Difficult',
      category: 'Textbook-Based',
      sourceReference: `${PRESSMAN} (Ch. 23: Halstead Difficulty & Effort)`,
      priority: 'Medium',
      conceptTag: 'Halstead Difficulty & Effort',
    });
  }

  {
    const E = 36000;
    const S = 18; // Stroud number
    const Tsec = E / S; // 2000 seconds
    assertEq(Tsec, 2000, 'Halstead-Time');
    qs.push({
      subChapter: SUB2,
      questionText: `If a program’s Halstead Effort is E = ${E} elementary mental discriminations and the Stroud number is S = ${S} discriminations/second, what is the estimated programming time T = E / S?`,
      correctText: `${Tsec} seconds (33 minutes 20 seconds)`,
      distractors: [
        { text: `648,000 seconds`, whyWrong: `Time is E / S, not E × S.` },
        { text: `36,000 seconds`, whyWrong: `36,000 forgets dividing Effort by the Stroud number S = 18.` },
        { text: `1,000 seconds`, whyWrong: `36,000 / 18 = 2,000 seconds, not 1,000.` },
      ],
      explanation: `Halstead estimates coding time using psychologist John Stroud’s constant (S = 18 mental discriminations/sec): T = E / 18 = ${E} / ${S} = ${Tsec} seconds (≈ 33.33 minutes).`,
      conceptSummary: 'Halstead estimated coding time T = E / 18 seconds.',
      example: 'Halstead’s model also estimates delivered bugs B ≈ V / 3000.',
      difficulty: 'Difficult',
      category: 'Textbook-Based',
      sourceReference: `${MALL} (Ch. 3: Halstead Time Estimation)`,
      priority: 'Low',
      conceptTag: 'Halstead Coding Time',
    });
  }

  // -------------------- SUB 2: MTTF / MTTR / MTBF / AVAILABILITY (4 Qs) --------------------
  {
    const mttf = 195, mttr = 5;
    const mtbf = mttf + mttr; // 200
    const avail = (mttf / mtbf) * 100; // 97.5%
    assertEq(mtbf, 200, 'Rel-MTBF');
    assertEq(avail, 97.5, 'Rel-Avail');
    qs.push({
      subChapter: SUB2,
      questionText: `An online examination server has a Mean Time To Failure (MTTF) of ${mttf} hours and a Mean Time To Repair (MTTR) of ${mttr} hours. What are its MTBF and Steady-State Availability?`,
      correctText: `MTBF = ${mtbf} hours, Availability = ${avail.toFixed(1)}%`,
      distractors: [
        { text: `MTBF = 190 hours, Availability = 97.5%`, whyWrong: `MTBF = MTTF + MTTR = ${mtbf}, NOT MTTF − MTTR.` },
        { text: `MTBF = 200 hours, Availability = 2.5%`, whyWrong: `2.5% (5/200) is the UNAVAILABILITY (downtime ratio), whereas Availability is MTTF/MTBF = 97.5%.` },
        { text: `MTBF = 975 hours, Availability = 95.0%`, whyWrong: `MTBF is the sum (195 + 5 = 200), not the product (195 × 5).` },
      ],
      explanation: `MTBF = MTTF + MTTR = ${mttf} + ${mttr} = ${mtbf} hours. Availability = [MTTF / (MTTF + MTTR)] × 100% = (${mttf} / ${mtbf}) × 100% = ${avail.toFixed(1)}%.`,
      conceptSummary: 'MTBF = MTTF + MTTR; Availability = MTTF / MTBF.',
      example: 'Reducing MTTR from 5 h to 1 h via automated failover raises Availability from 97.5% to 99.49%.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 14: Software Availability)`,
      priority: 'High',
      conceptTag: 'MTBF & Availability Calculation',
    });
  }

  {
    const mttf = 499, mttr = 1;
    const avail = Number(((mttf / (mttf + mttr)) * 100).toFixed(2)); // 99.80%
    assertEq(avail, 99.8, 'Rel-Avail2');
    qs.push({
      subChapter: SUB2,
      questionText: `A cloud API service exhibits MTTF = ${mttf} hours and MTTR = ${mttr} hour. What is its Availability percentage?`,
      correctText: `${avail.toFixed(2)}%`,
      distractors: [
        { text: `99.90%`, whyWrong: `99.90% would require MTTF = 999 hours for MTTR = 1 hour.` },
        { text: `99.00%`, whyWrong: `499 / 500 = 0.998 = 99.80%, not 99.00%.` },
        { text: `98.80%`, whyWrong: `0.2% downtime leaves 99.80% uptime, not 98.80%.` },
      ],
      explanation: `Availability = MTTF / (MTTF + MTTR) = ${mttf} / (${mttf} + ${mttr}) = ${mttf} / 500 = 0.998 = ${avail.toFixed(2)}%.`,
      conceptSummary: 'Quick mental trick: 1 − (MTTR / MTBF) = 1 − (1/500) = 1 − 0.002 = 99.80%.',
      example: 'High availability can be achieved either by increasing MTTF (fewer crashes) or slashing MTTR (fast recovery).',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${SOMMERVILLE} (Ch. 11: Availability Metrics)`,
      priority: 'High',
      conceptTag: 'Availability Percentage Calculation',
    });
  }

  {
    // Target 99.5% availability with MTTF = 995 hours => MTTR = ?
    // 0.995 = 995 / (995 + MTTR) => 995 + MTTR = 1000 => MTTR = 5
    const mttf = 995, target = 0.995;
    const mttr = Math.round(mttf / target - mttf);
    assertEq(mttr, 5, 'Rel-MTTR');
    qs.push({
      subChapter: SUB2,
      questionText: `A mission-critical banking portal guarantees a minimum Availability SLA of 99.5%. If its measured Mean Time To Failure (MTTF) is ${mttf} hours, what is the MAXIMUM permissible Mean Time To Repair (MTTR)?`,
      correctText: `${mttr} hours`,
      distractors: [
        { text: `0.5 hours`, whyWrong: `0.5 hours would yield Availability = 995 / 995.5 ≈ 99.95%, far stricter than 99.5%.` },
        { text: `50 hours`, whyWrong: `With MTTR = 50 hours, Availability drops to 995 / 1045 ≈ 95.22%, violating the 99.5% SLA.` },
        { text: `10 hours`, whyWrong: `With MTTR = 10 hours, Availability is 995 / 1005 ≈ 99.00%, below 99.5%.` },
      ],
      explanation: `Availability = MTTF / (MTTF + MTTR) ⇒ 0.995 = ${mttf} / (${mttf} + MTTR) ⇒ ${mttf} + MTTR = ${mttf} / 0.995 = 1000 ⇒ MTTR = 1000 − ${mttf} = ${mttr} hours.`,
      conceptSummary: 'Rearranging Availability: MTTR = MTTF × (1 − A) / A.',
      example: 'SLAs directly govern maximum incident recovery budgets (MTTR) for DevOps on-call teams.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 14: Availability & SLA)`,
      priority: 'High',
      conceptTag: 'SLA Maximum MTTR Calculation',
    });
  }

  {
    // 99.9% ("three nines") availability over a 365-day year (8760 hours) -> allowed downtime = 8.76 hours
    const hoursYear = 365 * 24; // 8760
    const downtime = Number((hoursYear * 0.001).toFixed(2)); // 8.76 hours
    assertEq(downtime, 8.76, 'Rel-3nines');
    qs.push({
      subChapter: SUB2,
      questionText: `A SaaS platform promises "three nines" (99.9%) Availability over a standard 365-day year (${hoursYear} hours). Approximately how much total unplanned downtime is permitted across the entire year?`,
      correctText: `${downtime} hours (≈ 8 hours 46 minutes)`,
      distractors: [
        { text: `87.60 hours`, whyWrong: `87.6 hours corresponds to 99% ("two nines") availability (1% downtime), not 99.9%.` },
        { text: `0.88 hours (≈ 53 minutes)`, whyWrong: `~52.6 minutes corresponds to 99.99% ("four nines") availability.` },
        { text: `5.26 minutes`, whyWrong: `5.26 minutes/year corresponds to 99.999% ("five nines") carrier-grade availability.` },
      ],
      explanation: `Unavailability = 1 − 0.999 = 0.001 (0.1%). Allowed annual downtime = 0.001 × ${hoursYear} hours = ${downtime} hours (8 hours and 45.6 minutes).`,
      conceptSummary: 'Annual downtime benchmarks: 99% ≈ 3.65 days; 99.9% ≈ 8.76 hrs; 99.99% ≈ 52.6 min; 99.999% ≈ 5.26 min.',
      example: 'Achieving "five nines" (99.999%) requires multi-region active-active failover because a single 10-minute outage breaches the entire year’s budget.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${SOMMERVILLE} (Ch. 11: Availability & Dependability)`,
      priority: 'Medium',
      conceptTag: 'Three Nines Downtime Calculation',
    });
  }

  // -------------------- SUB 4: COCOMO NUMERICALS (4 Qs) --------------------
  {
    // Basic COCOMO Organic: KLOC = 32; let's use KLOC = 100 so 100^1.05 is clean, or compute exact and state rounded!
    // Even cleaner: Organic with KLOC = 100 -> E = 2.4 * 100^1.05 = 2.4 * 125.8925 = 302.14 PM
    // Or KLOC = 10 -> 10^1.05 = 11.2202 -> E = 26.93 PM; or let's use exact formula with KLOC = 16 or 100!
    // Wait: let's check KLOC = 32: 32^1.2 = (2^5)^1.2 = 2^6 = 64 EXACTLY! Brilliant!!
    // Embedded mode: a=3.6, b=1.20, c=2.5, d=0.32! With KLOC = 32: 32^1.20 = 2^(5*1.2) = 2^6 = 64 EXACT!
    // E = 3.6 * 64 = 230.4 PM EXACT!!
    const kloc = 32;
    const E = Number((3.6 * Math.pow(kloc, 1.2)).toFixed(1)); // 230.4 EXACT
    assertEq(E, 230.4, 'COCOMO-Embedded');
    qs.push({
      subChapter: SUB4,
      questionText: `Using Basic COCOMO in Embedded Mode (a = 3.6, b = 1.20), what is the exact estimated development effort E = a · (KLOC)^b for a real-time system of size ${kloc} KLOC? (Hint: 32 = 2⁵)`,
      correctText: `${E} person-months`,
      distractors: [
        { text: `115.2 person-months`, whyWrong: `115.2 computes 3.6 × 32 (exponent b = 1.0) instead of 3.6 × 32^1.20 = 3.6 × 64.` },
        { text: `153.6 person-months`, whyWrong: `153.6 uses Organic coefficient a = 2.4 instead of Embedded a = 3.6.` },
        { text: `320.0 person-months`, whyWrong: `3.6 × 64 = ${E} person-months exactly, not 320.0.` },
      ],
      explanation: `Since 32 = 2⁵, we get 32^1.20 = (2⁵)^(6/5) = 2⁶ = 64. Therefore Effort E = 3.6 × 64 = ${E} person-months.`,
      conceptSummary: 'Basic COCOMO Effort E = a · (KLOC)^b; Embedded mode uses a = 3.6, b = 1.20.',
      example: 'Notice how powers of 2 make fractional COCOMO exponents (like 1.20 = 6/5) solvable cleanly even without a calculator!',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 3: Basic COCOMO Estimation)`,
      priority: 'High',
      conceptTag: 'Basic COCOMO Embedded Numerical',
    });
  }

  {
    // Basic COCOMO Organic: KLOC = 200 -> E = 2.4 * (200)^1.05? Better: give KLOC = 100 with 100^1.05 ≈ 125.89, OR KLOC = 10 with 10^1.05 ≈ 11.22, OR KLOC = 2^20? No, let's check Organic with KLOC = 1 (trivial) or give standard exam value KLOC = 400 with Organic/Semi-detached, or give intermediate power cleanly.
    // Let's check: E = 64 PM in Semi-Detached (or Organic/Embedded):
    // Wait: D = c * E^d. For Semi-Detached: c = 2.5, d = 0.35. For Organic: c = 2.5, d = 0.38.
    // For Embedded: c = 2.5, d = 0.32.
    // What if we use KLOC = 100 in Organic (a = 2.4, b = 1.05, given 100^1.05 = 125.89)?
    const kloc = 100;
    const pow = Math.pow(kloc, 1.05); // 125.89254
    const E = Math.round(2.4 * pow); // 302 PM
    assertEq(E, 302, 'COCOMO-Organic');
    qs.push({
      subChapter: SUB4,
      questionText: `Using Basic COCOMO in Organic Mode (a = 2.4, b = 1.05), estimate the development effort for a ${kloc} KLOC business application (given 100^1.05 ≈ 125.89).`,
      correctText: `≈ ${E} person-months`,
      distractors: [
        { text: `240 person-months`, whyWrong: `240 assumes a linear exponent b = 1.0 (2.4 × 100) rather than b = 1.05.` },
        { text: `378 person-months`, whyWrong: `378 uses Semi-Detached a = 3.0 instead of Organic a = 2.4.` },
        { text: `453 person-months`, whyWrong: `453 uses Embedded a = 3.6 instead of Organic a = 2.4.` },
      ],
      explanation: `In Basic COCOMO Organic Mode, E = 2.4 × (KLOC)^1.05 = 2.4 × (100)^1.05 ≈ 2.4 × 125.89 ≈ 302.14 ≈ ${E} person-months.`,
      conceptSummary: 'Organic mode (a = 2.4, b = 1.05) has the mildest super-linear effort growth among the three COCOMO modes.',
      example: 'Even in Organic mode, doubling KLOC more than doubles effort because b > 1.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 3: Basic COCOMO Organic Mode)`,
      priority: 'High',
      conceptTag: 'Basic COCOMO Organic Numerical',
    });
  }

  {
    // Intermediate COCOMO + Average Staff Size & Productivity
    // Suppose Basic Effort = 80 PM, cost drivers: RELY = 1.15, PCAP = 0.80, TOOL = 1.00 (all others 1.00)
    // EAF = 1.15 * 0.80 = 0.92; Adjusted E = 80 * 0.92 = 73.6 PM!
    const basicE = 80;
    const eaf = Number((1.15 * 0.80).toFixed(2)); // 0.92
    const adjE = Number((basicE * eaf).toFixed(1)); // 73.6
    assertEq(eaf, 0.92, 'ICOCOMO-EAF');
    assertEq(adjE, 73.6, 'ICOCOMO-E');
    qs.push({
      subChapter: SUB4,
      questionText: `In Intermediate COCOMO, a project’s nominal effort is ${basicE} person-months. Only two cost drivers deviate from nominal (1.00): Required Software Reliability (RELY) = 1.15 and Programmer Capability (PCAP) = 0.80. What are the EAF and adjusted effort?`,
      correctText: `EAF = ${eaf.toFixed(2)}, Effort = ${adjE} person-months`,
      distractors: [
        { text: `EAF = 1.95, Effort = 156.0 person-months`, whyWrong: `Cost drivers are MULTIPLIED together (1.15 × 0.80 = 0.92), never added (1.15 + 0.80).` },
        { text: `EAF = 0.95, Effort = 76.0 person-months`, whyWrong: `1.15 × 0.80 = 0.92 exactly (not 0.95).` },
        { text: `EAF = 1.15, Effort = 92.0 person-months`, whyWrong: `1.15 ignores the highly capable programmers factor (PCAP = 0.80).` },
      ],
      explanation: `Effort Adjustment Factor EAF is the product of all 15 cost drivers: EAF = 1.15 × 0.80 × (1.00)¹³ = ${eaf.toFixed(2)}. Adjusted Effort = ${basicE} × ${eaf.toFixed(2)} = ${adjE} person-months.`,
      conceptSummary: 'Intermediate COCOMO: EAF = Π (15 cost drivers); Effort = Nominal Effort × EAF.',
      example: 'High programmer capability (PCAP < 1) can more than offset higher reliability effort (RELY > 1).',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 24: Intermediate COCOMO)`,
      priority: 'High',
      conceptTag: 'Intermediate COCOMO EAF Numerical',
    });
  }

  {
    // Average Staff Size & Productivity from Effort and Time
    // E = 120 PM, Tdev = 15 months, Size = 60 KLOC -> Avg Staff = 120 / 15 = 8 persons; Productivity = 60 / 120 = 0.5 KLOC/PM (500 LOC/PM)
    const E = 120, D = 15, kloc = 60;
    const staff = E / D; // 8
    const prod = kloc / E; // 0.5 KLOC/PM
    assertEq(staff, 8, 'COCOMO-staff');
    assertEq(prod, 0.5, 'COCOMO-prod');
    qs.push({
      subChapter: SUB4,
      questionText: `A ${kloc} KLOC project has a COCOMO estimated Effort E = ${E} person-months and Development Time D = ${D} months. What are the Average Staff Size (SS) and Productivity (P)?`,
      correctText: `Average Staff Size = ${staff} persons, Productivity = ${prod} KLOC/person-month`,
      distractors: [
        { text: `Average Staff Size = 4 persons, Productivity = 2.0 KLOC/person-month`, whyWrong: `Average staff is E / D (${E}/${D} = ${staff}), and Productivity is KLOC / E (${kloc}/${E} = ${prod}), not E / KLOC.` },
        { text: `Average Staff Size = 8 persons, Productivity = 4.0 KLOC/person-month`, whyWrong: `4.0 computes KLOC / D (calendar months) instead of KLOC / E (person-months).` },
        { text: `Average Staff Size = 1800 persons, Productivity = 0.5 KLOC/person-month`, whyWrong: `Staff size is E / D (division), not E × D (multiplication).` },
      ],
      explanation: `Average Staff Size SS = E / D = ${E} / ${D} = ${staff} developers. Productivity P = Size / Effort = ${kloc} KLOC / ${E} PM = ${prod} KLOC/PM (500 LOC/person-month).`,
      conceptSummary: 'COCOMO derived staffing metrics: Average Staff Size = E / D; Productivity = KLOC / E.',
      example: 'Notice that dividing total person-months by calendar duration yields average headcount across the project.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 3: COCOMO Staffing & Productivity)`,
      priority: 'High',
      conceptTag: 'COCOMO Staff Size & Productivity',
    });
  }

  // -------------------- SUB 4: PERT / CPM NUMERICALS (4 Qs) --------------------
  {
    const O = 4, M = 7, P = 16;
    const Te = (O + 4 * M + P) / 6; // (4+28+16)/6 = 48/6 = 8
    const sd = (P - O) / 6; // 12/6 = 2
    assertEq(Te, 8, 'PERT-Te');
    assertEq(sd, 2, 'PERT-sd');
    qs.push({
      subChapter: SUB4,
      questionText: `In PERT scheduling, a risky API integration task has Optimistic time O = ${O} days, Most Likely time M = ${M} days, and Pessimistic time P = ${P} days. What are its Expected Time (Te) and Standard Deviation (σ)?`,
      correctText: `Te = ${Te} days, σ = ${sd} days`,
      distractors: [
        { text: `Te = 9 days, σ = 2 days`, whyWrong: `9 is the unweighted arithmetic mean (4+7+16)/3; PERT uses weighted beta mean (O + 4M + P) / 6.` },
        { text: `Te = 8 days, σ = 4 days`, whyWrong: `Standard deviation is (P − O) / 6 = (16 − 4) / 6 = ${sd}, NOT (P − O) / 3.` },
        { text: `Te = 7 days, σ = 12 days`, whyWrong: `7 ignores the right-skewed pessimistic tail (16 days), and 12 is the full range (P − O) before dividing by 6.` },
      ],
      explanation: `PERT Expected Time Te = (O + 4M + P) / 6 = (${O} + 4×${M} + ${P}) / 6 = 48 / 6 = ${Te} days. Standard Deviation σ = (P − O) / 6 = (${P} − ${O}) / 6 = ${sd} days.`,
      conceptSummary: 'PERT formulas: Te = (O + 4M + P) / 6; σ = (P − O) / 6; Variance = σ².',
      example: 'The 4× weight on M pulls Te toward the most likely estimate while still accounting for optimistic/pessimistic skew.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 24: PERT Estimation)`,
      priority: 'High',
      conceptTag: 'PERT Expected Time & SD',
    });
  }

  {
    // PERT Variance along a critical path of two tasks
    const o1 = 2, m1 = 5, p1 = 14; // Te1 = 6, sd1 = 2, var1 = 4
    const o2 = 5, m2 = 8, p2 = 23; // Te2 = 10, sd2 = 3, var2 = 9
    const te1 = (o1 + 4 * m1 + p1) / 6;
    const te2 = (o2 + 4 * m2 + p2) / 6;
    const totalTe = te1 + te2; // 16
    const totalVar = Math.pow((p1 - o1) / 6, 2) + Math.pow((p2 - o2) / 6, 2); // 4 + 9 = 13
    assertEq(totalTe, 16, 'PERT-path-Te');
    assertEq(totalVar, 13, 'PERT-path-Var');
    qs.push({
      subChapter: SUB4,
      questionText: `A Critical Path consists of two independent sequential PERT tasks: Task A (O=${o1}, M=${m1}, P=${p1} weeks) and Task B (O=${o2}, M=${m2}, P=${p2} weeks). What are the total Expected Duration and total Variance (σ²) of the Critical Path?`,
      correctText: `Expected Duration = ${totalTe} weeks, Variance = ${totalVar}`,
      distractors: [
        { text: `Expected Duration = 16 weeks, Variance = 25`, whyWrong: `Variances add (2² + 3² = 4 + 9 = 13), NOT standard deviations squared together ((2 + 3)² = 25 is wrong!).` },
        { text: `Expected Duration = 16 weeks, Variance = 5`, whyWrong: `5 is the sum of standard deviations (2 + 3), NOT the sum of variances (σ1² + σ2² = 13).` },
        { text: `Expected Duration = 19 weeks, Variance = 13`, whyWrong: `Te(A) = (2+20+14)/6 = 6 and Te(B) = (5+32+23)/6 = 10, summing to 16 weeks.` },
      ],
      explanation: `For Task A: Te1 = (2+20+14)/6 = 6, σ1 = (14−2)/6 = 2 ⇒ σ1² = 4. For Task B: Te2 = (5+32+23)/6 = 10, σ2 = (23−5)/6 = 3 ⇒ σ2² = 9. For independent sequential tasks, Total Te = 6 + 10 = ${totalTe} weeks and Total Variance = 4 + 9 = ${totalVar} (Project σ = √13 ≈ 3.61 weeks).`,
      conceptSummary: 'Along a PERT critical path: add Expected Times (ΣTe) and add Variances (Σσ²)—never add standard deviations directly.',
      example: 'Using Project σ = √(Σσ²), managers compute Z-scores to estimate probability of meeting a deadline.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${JALOTE} (Ch. 4: PERT Path Variance)`,
      priority: 'High',
      conceptTag: 'PERT Critical Path Variance',
    });
  }

  {
    // CPM Network:
    // Start -> A(3) -> B(5) -> E(4) -> End   => 3+5+4 = 12
    // Start -> A(3) -> C(8) -> E(4) -> End   => 3+8+4 = 15 (Critical!)
    // Start -> D(6) -> F(7) -> End           => 6+7 = 13
    const p1 = 3 + 5 + 4; // 12
    const p2 = 3 + 8 + 4; // 15
    const p3 = 6 + 7;     // 13
    const cp = Math.max(p1, p2, p3);
    assertEq(cp, 15, 'CPM-CP');
    qs.push({
      subChapter: SUB4,
      questionText: `A project activity network has three paths from Start to Finish:\n• Path 1: A(3d) → B(5d) → E(4d)\n• Path 2: A(3d) → C(8d) → E(4d)\n• Path 3: D(6d) → F(7d)\nWhat is the Critical Path and the minimum project completion time?`,
      correctText: `A → C → E with minimum completion time ${cp} days`,
      distractors: [
        { text: `A → B → E with minimum completion time 12 days`, whyWrong: `12 days is the SHORTEST path; the project cannot finish until the longest parallel path (${cp} days) also completes.` },
        { text: `D → F with minimum completion time 13 days`, whyWrong: `D → F takes 13 days, leaving 2 days of slack relative to the 15-day critical path.` },
        { text: `All paths combined: 40 days`, whyWrong: `Parallel branches execute concurrently, so durations of independent paths are NOT summed.` },
      ],
      explanation: `Path durations: A→B→E = ${p1} days, A→C→E = ${p2} days, D→F = ${p3} days. The Critical Path is the LONGEST path (A → C → E), fixing the minimum project completion time at ${cp} days.`,
      conceptSummary: 'Minimum project completion time = duration of the LONGEST path (Critical Path).',
      example: 'Crashing task C by 2 days reduces the project duration from 15 to 13 days (at which point D→F also becomes critical).',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: `${MALL} (Ch. 3: Critical Path Method)`,
      priority: 'High',
      conceptTag: 'CPM Critical Path Calculation',
    });
  }

  {
    // Slack calculation on Activity B in the same style: ES=4, Duration=6 => EF=10; LF=15 => LS=9; Slack = LS - ES = 5
    const es = 4, dur = 6, lf = 15;
    const ef = es + dur; // 10
    const ls = lf - dur; // 9
    const slack = ls - es; // 5
    assertEq(slack, 5, 'CPM-Slack');
    qs.push({
      subChapter: SUB4,
      questionText: `In a CPM schedule, Activity X has Duration = ${dur} days, Earliest Start (ES) = Day ${es}, and Latest Finish (LF) = Day ${lf}. What are its Earliest Finish (EF), Latest Start (LS), and Total Slack (Float)?`,
      correctText: `EF = ${ef}, LS = ${ls}, Slack = ${slack} days`,
      distractors: [
        { text: `EF = 10, LS = 9, Slack = 0 days`, whyWrong: `Slack = LS − ES = 9 − 4 = 5 days (not 0), so Activity X is NOT on the critical path.` },
        { text: `EF = 10, LS = 11, Slack = 7 days`, whyWrong: `LS = LF − Duration = 15 − 6 = 9, not 11.` },
        { text: `EF = 15, LS = 4, Slack = 11 days`, whyWrong: `EF = ES + Duration = 10 (not LF), and LS = LF − Duration = 9 (not ES).` },
      ],
      explanation: `EF = ES + Duration = ${es} + ${dur} = ${ef}. LS = LF − Duration = ${lf} − ${dur} = ${ls}. Total Slack = LS − ES = LF − EF = ${ls} − ${es} = ${slack} days.`,
      conceptSummary: 'EF = ES + d; LS = LF − d; Slack (Float) = LS − ES = LF − EF (zero iff activity is critical).',
      example: 'Activity X can be delayed up to 5 days without delaying the final project delivery date.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 3: CPM Slack / Float Calculation)`,
      priority: 'High',
      conceptTag: 'CPM Slack & ES/LS Calculation',
    });
  }

  // -------------------- SUB 4: BROOKS' LAW CHANNELS (3 Qs) --------------------
  {
    const n = 9;
    const ch = (n * (n - 1)) / 2; // 36
    assertEq(ch, 36, 'Brooks-1');
    qs.push({
      subChapter: SUB4,
      questionText: `A software engineering team has n = ${n} members who all need to communicate directly with each other. According to Brooks’ Law, how many distinct bidirectional communication channels exist?`,
      correctText: `${ch}`,
      distractors: [
        { text: `${n * (n - 1)}`, whyWrong: `${n * (n - 1)} counts directed pairs (A→B and B→A separately) instead of undirected channels n(n−1)/2.` },
        { text: `${n - 1}`, whyWrong: `${n - 1} counts only channels for ONE single member, not the whole team.` },
        { text: `${(n * (n + 1)) / 2}`, whyWrong: `n(n+1)/2 mistakenly includes self-communication channels (each member talking to themselves).` },
      ],
      explanation: `Number of pairwise communication channels in a fully connected team of n people is C(n, 2) = n(n − 1) / 2 = ${n} × ${n - 1} / 2 = ${ch}.`,
      conceptSummary: 'Brooks’ Law communication paths = n(n − 1) / 2 = O(n²).',
      example: 'A 9-person team has 36 pairwise channels—this is why Scrum recommends small teams of 5–9 developers.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 24: Communication Channels – Brooks' Law)`,
      priority: 'High',
      conceptTag: "Brooks' Law Communication Channels",
    });
  }

  {
    const n1 = 5, n2 = 10;
    const c1 = (n1 * (n1 - 1)) / 2; // 10
    const c2 = (n2 * (n2 - 1)) / 2; // 45
    const added = c2 - c1; // 35
    assertEq(added, 35, 'Brooks-add');
    qs.push({
      subChapter: SUB4,
      questionText: `To rescue a delayed project, a manager doubles a software team from ${n1} developers to ${n2} developers. By how many NEW communication channels does the team’s coordination overhead increase?`,
      correctText: `${added} new channels (rising from ${c1} to ${c2})`,
      distractors: [
        { text: `10 new channels (doubling from 10 to 20)`, whyWrong: `Channels scale quadratically as n(n−1)/2, NOT linearly with team size.` },
        { text: `45 new channels (rising from 0 to 45)`, whyWrong: `45 is the NEW TOTAL; the original 5-person team already had 10 channels, so the net increase is 45 − 10 = 35.` },
        { text: `25 new channels (rising from 10 to 35)`, whyWrong: `10 × 9 / 2 = 45 total channels, so 45 − 10 = 35 new channels.` },
      ],
      explanation: `Initially (n=${n1}): ${n1}×4/2 = ${c1} channels. After doubling (n=${n2}): ${n2}×9/2 = ${c2} channels. Net increase = ${c2} − ${c1} = ${added} new communication channels (4.5× the original overhead!).`,
      conceptSummary: 'Doubling team size more than quadruples pairwise communication overhead—illustrating Brooks’ Law mathematically.',
      example: 'Partitioning 10 developers into two independent 5-person squads with 1 inter-squad liaison keeps channels to 10 + 10 + 1 = 21 instead of 45.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 24: People & Effort)`,
      priority: 'High',
      conceptTag: "Brooks' Law Channel Growth",
    });
  }

  {
    // Reverse: 66 channels => n(n-1)/2 = 66 => n(n-1) = 132 => n = 12
    const channels = 66;
    const n = 12;
    assertEq((n * (n - 1)) / 2, channels, 'Brooks-rev');
    qs.push({
      subChapter: SUB4,
      questionText: `In a fully interconnected project team with no hierarchy, there are exactly ${channels} distinct pairwise communication channels. How many members are on the team?`,
      correctText: `${n} members`,
      distractors: [
        { text: `11 members`, whyWrong: `11 members produce 11 × 10 / 2 = 55 channels.` },
        { text: `13 members`, whyWrong: `13 members produce 13 × 12 / 2 = 78 channels.` },
        { text: `33 members`, whyWrong: `Dividing 66 by 2 ignores the quadratic product n(n − 1).` },
      ],
      explanation: `Solve n(n − 1) / 2 = ${channels} ⇒ n(n − 1) = 132. Since 12 × 11 = 132, the team has n = ${n} members.`,
      conceptSummary: 'Given C channels, solve n(n − 1) = 2C for team size n.',
      example: 'Check: 12 × 11 / 2 = 66 channels.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 3: Team Communication Structure)`,
      priority: 'Medium',
      conceptTag: 'Communication Channels Inverse',
    });
  }

  // -------------------- SUB 4: RISK EXPOSURE & ESTIMATION (3 Qs) --------------------
  {
    const p = 0.35, cost = 800000;
    const re = p * cost; // 280000
    assertEq(re, 280000, 'Risk-RE');
    qs.push({
      subChapter: SUB4,
      questionText: `A project risk ("Third-party payment gateway API breaks during migration") has an estimated occurrence probability of 35% and a potential financial loss of ₹8,00,000 if it occurs. What is its Risk Exposure (RE)?`,
      correctText: `₹2,80,000`,
      distractors: [
        { text: `₹8,00,000`, whyWrong: `₹8,00,000 is the raw impact assuming 100% certainty, ignoring the 0.35 probability.` },
        { text: `₹5,20,000`, whyWrong: `₹5,20,000 uses (1 − 0.35) = 0.65 instead of 0.35.` },
        { text: `₹28,000`, whyWrong: `0.35 × 8,00,000 = 2,80,000 (off by a factor of 10).` },
      ],
      explanation: `Risk Exposure RE = Probability × Cost Impact = 0.35 × ₹8,00,000 = ₹${re.toLocaleString('en-IN')}. This sets the rational upper bound on contingency reserve and mitigation spend for this risk.`,
      conceptSummary: 'Risk Exposure RE = P × C; prioritize risks in descending order of RE.',
      example: 'Spending ₹50,000 upfront on an adapter mock-test suite is economically justified to eliminate a ₹2,80,000 risk exposure.',
      difficulty: 'Easy',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 25: Risk Exposure)`,
      priority: 'High',
      conceptTag: 'Risk Exposure (RE = P × C)',
    });
  }

  {
    // Comparing Risk A vs Risk B + Contingency Budget
    const reA = 0.60 * 200000; // 120,000
    const reB = 0.15 * 1200000; // 180,000
    const total = reA + reB; // 300,000
    assertEq(reA, 120000, 'Risk-A');
    assertEq(reB, 180000, 'Risk-B');
    qs.push({
      subChapter: SUB4,
      questionText: `A risk table lists two independent risks:\n• Risk A: Probability = 60%, Impact = ₹2,00,000\n• Risk B: Probability = 15%, Impact = ₹12,00,000\nWhich risk has the HIGHER Risk Exposure, and what is the combined Risk Exposure for budgeting contingency reserve?`,
      correctText: `Risk B is higher (₹1,80,000 vs ₹1,20,000); Combined RE = ₹3,00,000`,
      distractors: [
        { text: `Risk A is higher because 60% > 15%; Combined RE = ₹3,00,000`, whyWrong: `High probability alone does not dictate priority; Risk B’s expected loss (₹1,80,000) exceeds Risk A’s (₹1,20,000).` },
        { text: `Risk B is higher; Combined RE = ₹14,00,000`, whyWrong: `₹14,00,000 sums raw worst-case impacts without weighting by probability.` },
        { text: `Both have equal Risk Exposure of ₹1,50,000; Combined RE = ₹3,00,000`, whyWrong: `0.60 × 2,00,000 = ₹1,20,000 while 0.15 × 12,00,000 = ₹1,80,000.` },
      ],
      explanation: `RE(A) = 0.60 × ₹2,00,000 = ₹1,20,000. RE(B) = 0.15 × ₹12,00,000 = ₹1,80,000. Thus Risk B ranks higher in priority, and total expected contingency reserve = ₹1,20,000 + ₹1,80,000 = ₹${total.toLocaleString('en-IN')}.`,
      conceptSummary: 'Never rank risks by probability alone or impact alone—always rank by Risk Exposure = P × C.',
      example: 'A rare data-breach risk (5% × ₹1 crore = ₹5 lakh RE) outranks a common minor UI glitch (80% × ₹10,000 = ₹8,000 RE).',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 25: Risk Assessment & Contingency Reserve)`,
      priority: 'Medium',
      conceptTag: 'Risk Prioritization & Contingency',
    });
  }

  {
    // LOC three-point estimation (PERT-style size estimate): S = (S_opt + 4*S_m + S_pess)/6
    const sOpt = 2400, sM = 3600, sPess = 6000;
    const sExp = (sOpt + 4 * sM + sPess) / 6; // (2400 + 14400 + 6000)/6 = 22800/6 = 3800
    assertEq(sExp, 3800, 'LOC-3pt');
    qs.push({
      subChapter: SUB4,
      questionText: `Using Pressman’s three-point expected-value estimation formula S = (S_opt + 4·S_m + S_pess) / 6, what is the expected LOC size of a module whose Optimistic, Most Likely, and Pessimistic estimates are ${sOpt}, ${sM}, and ${sPess} LOC respectively?`,
      correctText: `${sExp} LOC`,
      distractors: [
        { text: `4000 LOC`, whyWrong: `4000 is the unweighted average (2400 + 3600 + 6000) / 3, ignoring the 4× weight on S_m.` },
        { text: `3600 LOC`, whyWrong: `3600 takes S_m directly and ignores the asymmetric upper tail (6000 LOC).` },
        { text: `4200 LOC`, whyWrong: `(2400 + 14400 + 6000) / 6 = 22800 / 6 = ${sExp}, not 4200.` },
      ],
      explanation: `Expected LOC S = (${sOpt} + 4 × ${sM} + ${sPess}) / 6 = (2400 + 14400 + 6000) / 6 = 22800 / 6 = ${sExp} LOC.`,
      conceptSummary: 'Three-point Beta expected value applies equally to LOC/FP size estimation and PERT task duration estimation.',
      example: 'Summing expected LOC across all WBS modules produces a more realistic baseline than single-point guesses.',
      difficulty: 'Easy',
      category: 'Textbook-Based',
      sourceReference: `${PRESSMAN} (Ch. 24: LOC-Based Estimation)`,
      priority: 'Medium',
      conceptTag: 'Three-Point LOC Estimation',
    });
  }

  // -------------------- SUB 6: DRE, BVA & MUTATION NUMERICALS (6 Qs) --------------------
  {
    const E = 76, D = 4;
    const dre = (E / (E + D)) * 100; // 95%
    assertEq(dre, 95, 'DRE-1');
    qs.push({
      subChapter: SUB6,
      questionText: `During reviews and pre-release testing, a QA team detects and fixes E = ${E} defects. After release, customers report D = ${D} additional defects. What is the Defect Removal Efficiency (DRE)?`,
      correctText: `${dre}%`,
      distractors: [
        { text: `94.7%`, whyWrong: `94.7% approximates (76 − 4)/76 instead of E / (E + D) = 76 / 80.` },
        { text: `5%`, whyWrong: `5% (4 / 80) is the Defect Leakage / Escape Rate (1 − DRE), not DRE.` },
        { text: `80%`, whyWrong: `80 is the total defect denominator (E + D), not the percentage efficiency.` },
      ],
      explanation: `DRE = [E / (E + D)] × 100% = [${E} / (${E} + ${D})] × 100% = (76 / 80) × 100% = ${dre}%. An ideal DRE is 100% (D = 0 escaped defects).`,
      conceptSummary: 'DRE = E / (E + D) where E = errors found before delivery and D = defects found after delivery.',
      example: 'Top CMMI Level 5 organizations target DRE > 95% by combining Fagan code inspections with automated testing.',
      difficulty: 'Easy',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 23: Defect Removal Efficiency)`,
      priority: 'High',
      conceptTag: 'Defect Removal Efficiency (DRE)',
    });
  }

  {
    // Inverse DRE: DRE = 90%, E = 180 => E + D = 200 => D = 20
    const E = 180, dreFrac = 0.90;
    const total = Math.round(E / dreFrac); // 200
    const D = total - E; // 20
    assertEq(D, 20, 'DRE-inv');
    qs.push({
      subChapter: SUB6,
      questionText: `A release achieved a Defect Removal Efficiency (DRE) of 90% after catching E = ${E} defects prior to deployment. How many defects (D) escaped into production and were reported by end-users?`,
      correctText: `${D} defects`,
      distractors: [
        { text: `18 defects`, whyWrong: `18 is 10% of E (180), forgetting that D is 10% of TOTAL defects (E + D = 200), not 10% of E.` },
        { text: `200 defects`, whyWrong: `200 is the TOTAL number of defects (E + D); subtracting E = 180 leaves D = 20.` },
        { text: `10 defects`, whyWrong: `With D = 10, DRE would be 180 / 190 ≈ 94.7%, not 90%.` },
      ],
      explanation: `0.90 = ${E} / (${E} + D) ⇒ ${E} + D = ${E} / 0.90 = ${total} ⇒ D = ${total} − ${E} = ${D} escaped production defects.`,
      conceptSummary: 'Beware the common exam trap: 10% leakage means E = 90% of Total, so D = E × (1 − DRE) / DRE = 180 × (1/9) = 20.',
      example: 'Verify: 180 / (180 + 20) = 180 / 200 = 0.90 = 90%.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${PRESSMAN} (Ch. 23: DRE Metrics)`,
      priority: 'High',
      conceptTag: 'DRE Escaped Defects Calculation',
    });
  }

  {
    // Phase-wise DRE: Design phase finds 45 defects; 15 design defects escape into Coding/Testing -> Phase DRE = 45 / 60 = 75%
    const ePhase = 45, eNext = 15;
    const drePhase = (ePhase / (ePhase + eNext)) * 100; // 75%
    assertEq(drePhase, 75, 'DRE-phase');
    qs.push({
      subChapter: SUB6,
      questionText: `During a Design Review, engineers detect E_i = ${ePhase} design defects, while E_{i+1} = ${eNext} design defects slip through and are only caught during Coding and Testing. What is the Design phase’s Defect Removal Efficiency (DRE_i)?`,
      correctText: `${drePhase}%`,
      distractors: [
        { text: `66.7%`, whyWrong: `66.7% computes (45 − 15)/45 instead of 45 / (45 + 15).` },
        { text: `25%`, whyWrong: `25% (15 / 60) is the phase escape rate, not the removal efficiency.` },
        { text: `33.3%`, whyWrong: `15 / 45 = 33.3% compares escaped bugs to caught bugs instead of total bugs.` },
      ],
      explanation: `Phase-level DRE_i = E_i / (E_i + E_{i+1}) = ${ePhase} / (${ePhase} + ${eNext}) = 45 / 60 = 0.75 = ${drePhase}%.`,
      conceptSummary: 'DRE works both for full release (pre-release vs production) and between adjacent SDLC phases to audit review effectiveness.',
      example: 'Low Design-phase DRE signals that design inspections need stronger checklists.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${PRESSMAN} (Ch. 23: Phase-Level DRE)`,
      priority: 'Medium',
      conceptTag: 'Phase-Level DRE Calculation',
    });
  }

  {
    // Standard BVA: 4n + 1 and Robust BVA: 6n + 1
    const n = 5;
    const stdBva = 4 * n + 1; // 21
    const robBva = 6 * n + 1; // 31
    assertEq(stdBva, 21, 'BVA-std');
    assertEq(robBva, 31, 'BVA-rob');
    qs.push({
      subChapter: SUB6,
      questionText: `A function accepts n = ${n} independent integer input variables, each with a valid bounded range [min, max]. Under single-fault assumption, how many test cases are generated by Standard Boundary Value Analysis (4n + 1) and Robust Boundary Value Analysis (6n + 1) respectively?`,
      correctText: `${stdBva} (Standard BVA) and ${robBva} (Robust BVA)`,
      distractors: [
        { text: `25 (Standard BVA) and 35 (Robust BVA)`, whyWrong: `5n = 25 and 7n = 35 overcount the shared all-nominal center test case (n − 1) extra times.` },
        { text: `20 (Standard BVA) and 30 (Robust BVA)`, whyWrong: `4n and 6n omit the "+ 1" nominal center test case where all variables are at their nominal values.` },
        { text: `3125 (Standard BVA) and 16807 (Robust BVA)`, whyWrong: `5^n and 7^n are Worst-Case BVA (removing the single-fault assumption), not Standard/Robust BVA.` },
      ],
      explanation: `Under the single-fault assumption, one variable varies across its boundary points while the other (n − 1) variables stay nominal, plus 1 shared nominal point: Standard BVA = 4(${n}) + 1 = ${stdBva}; Robust BVA (adding min− and max+) = 6(${n}) + 1 = ${robBva}.`,
      conceptSummary: 'BVA test counts for n variables: Standard = 4n+1; Robust = 6n+1; Worst-Case = 5^n; Robust Worst-Case = 7^n.',
      example: 'For Triangle Classification (3 sides a, b, c): Standard BVA = 4(3)+1 = 13 tests; Robust BVA = 6(3)+1 = 19 tests.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 10: Boundary Value Analysis)`,
      priority: 'High',
      conceptTag: 'BVA Test Case Count (4n+1 / 6n+1)',
    });
  }

  {
    // Worst-case BVA for 3 inputs: 5^3 = 125
    const n = 3;
    const wc = Math.pow(5, n); // 125
    assertEq(wc, 125, 'BVA-wc');
    qs.push({
      subChapter: SUB6,
      questionText: `In the classic Triangle Classification problem with n = ${n} independent side lengths (a, b, c), if the single-fault assumption is dropped to test simultaneous boundary faults using Worst-Case BVA (5^n), how many test cases are produced?`,
      correctText: `${wc}`,
      distractors: [
        { text: `13`, whyWrong: `13 (= 4×3 + 1) is Standard BVA under the single-fault assumption.` },
        { text: `19`, whyWrong: `19 (= 6×3 + 1) is Robust BVA under the single-fault assumption.` },
        { text: `343`, whyWrong: `343 (= 7³) is Robust Worst-Case BVA (which also includes invalid min− and max+ values).` },
      ],
      explanation: `Worst-Case BVA takes the Cartesian product of the 5 valid values {min, min+, nom, max−, max} across all n variables: 5^n = 5^${n} = ${wc} test cases.`,
      conceptSummary: 'Worst-Case BVA = 5^n (simultaneous valid boundaries); Robust Worst-Case BVA = 7^n.',
      example: 'Worst-Case BVA tests combinations like (a=min, b=max, c=max) that single-fault BVA never checks.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 10: Worst-Case BVA)`,
      priority: 'Medium',
      conceptTag: 'Worst-Case BVA (5^n)',
    });
  }

  {
    // Mutation Score: Total mutants = 50, Equivalent mutants = 10, Killed mutants = 34 => Score = 34 / (50 - 10) = 34/40 = 85%
    const total = 50, eq = 10, killed = 34;
    const score = (killed / (total - eq)) * 100; // 85%
    assertEq(score, 85, 'Mutation-Score');
    qs.push({
      subChapter: SUB6,
      questionText: `During Mutation Testing of a sorting module, ${total} mutants are generated. Manual analysis reveals ${eq} of them are Equivalent Mutants (semantically identical to the original program). If the test suite kills ${killed} mutants, what is the Mutation Score?`,
      correctText: `${score}%`,
      distractors: [
        { text: `68%`, whyWrong: `68% (34 / 50) forgets to exclude Equivalent Mutants from the denominator—equivalent mutants can NEVER be killed by any test.` },
        { text: `88%`, whyWrong: `88% incorrectly adds equivalent mutants to the killed numerator ((34 + 10) / 50).` },
        { text: `15%`, whyWrong: `15% (6 / 40) is the percentage of surviving live non-equivalent mutants, not the Mutation Score.` },
      ],
      explanation: `Mutation Score = [Killed Mutants / (Total Mutants − Equivalent Mutants)] × 100% = [${killed} / (${total} − ${eq})] × 100% = (34 / 40) × 100% = ${score}%.`,
      conceptSummary: 'Mutation Score = Killed / (Total − Equivalent); Equivalent Mutants must be excluded because no input can distinguish them.',
      example: '6 surviving non-equivalent mutants guide QA engineers to write targeted new tests until Mutation Score nears 100%.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MALL} (Ch. 10: Mutation Testing Score)`,
      priority: 'High',
      conceptTag: 'Mutation Score Calculation',
    });
  }

  return qs;
}
