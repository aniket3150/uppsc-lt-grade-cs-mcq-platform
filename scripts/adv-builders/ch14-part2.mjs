import assert from 'node:assert/strict';
import { makeQ } from '../advanced-bank-helper.mjs';

const CH_ID = '14';
const CH_NAME = 'Miscellaneous';
const SUB_AI = 'Artificial Intelligence';
const SUB_IOT = 'Internet of Things';
const SUB_TOC = 'Theory of Computation';

const SRC_RN = 'Russell & Norvig – Artificial Intelligence: A Modern Approach';
const SRC_N11 = 'NCERT Class 11 Computer Science';
const SRC_HMU = 'Hopcroft Motwani Ullman – Automata Theory';
const SRC_AU = 'Aho Ullman – Compilers';

// Programmatic verifiers for Chapter 14 Part 2 numericals
// 1. Confusion Matrix: TP=40, FP=10, FN=5, TN=45
const TP = 40, FP = 10, FN = 5, TN = 45;
assert.equal((TP + TN) / (TP + FP + FN + TN), 0.85);
assert.equal(TP / (TP + FP), 0.8);
assert.equal(Math.round((TP / (TP + FN)) * 1000) / 1000, 0.889);

// 2. Minimax tree: MAX root -> MIN left (3, 5, 2) = 2; MIN right (9, 1, 7) = 1 -> MAX(2, 1) = 2?
// Better classic tree: MIN1(3, 12, 8)=3, MIN2(2, 4, 6)=2, MIN3(14, 5, 2)=2 -> MAX(3, 2, 2)=3 (Russell & Norvig Fig 5.2!)
const rnMinimax = Math.max(Math.min(3, 12, 8), Math.min(2, 4, 6), Math.min(14, 5, 2));
assert.equal(rnMinimax, 3);

// 3. Fuzzy operations for mu_A=0.7, mu_B=0.4
assert.equal(Math.min(0.7, 0.4), 0.4);
assert.equal(Math.max(0.7, 0.4), 0.7);
assert.equal(Math.round((1 - 0.7) * 10) / 10, 0.3);

// 4. Alphabet strings of length <= 3 over |Sigma|=2: 2^0 + 2^1 + 2^2 + 2^3 = 15
assert.equal(1 + 2 + 4 + 8, 15);

// 5. CNF derivation steps for string length n = 6: 2*6 - 1 = 11
assert.equal(2 * 6 - 1, 11);

export function buildCh14Part2() {
  const qs = [];
  let qn = 101;
  const add = (subChapter, cfg) => {
    qs.push(
      makeQ({
        chapterId: CH_ID,
        chapterName: CH_NAME,
        subChapter,
        questionNumber: qn++,
        ...cfg,
      })
    );
  };

  // =========================================================================
  // SUBCHAPTER 2: Artificial Intelligence & ML (35 Qs: Q101 - Q135)
  // =========================================================================

  add(SUB_AI, {
    questionText: 'In Alan Turing’s 1950 Turing Test ("Imitation Game"), when does a computer pass the test?',
    correctText: 'When a human interrogator, communicating solely via typed text, cannot reliably distinguish whether the responses come from the machine or from a human.',
    distractors: [
      { text: 'When the machine solves NP-Complete problems in polynomial time.', whyWrong: 'The Turing Test evaluates human-indistinguishable conversational intelligence, not complexity theory.' },
      { text: 'When the machine defeats a human grandmaster in chess.', whyWrong: 'Playing chess is narrow game-playing intelligence; Turing’s test evaluates broad natural-language reasoning and conversation.' },
      { text: 'When the machine possesses physical robotic arms that pass a dexterity exam.', whyWrong: 'The standard Turing Test is purely text-based (a physical body + vision belongs to the "Total Turing Test").' },
    ],
    explanation: 'Alan Turing proposed the operational Imitation Game: a human evaluator asks unrestricted text questions to a hidden human and a machine. Passing requires Natural Language Processing, Knowledge Representation, Automated Reasoning, and Machine Learning.',
    conceptSummary: 'Turing Test (1950) tests whether a machine’s text-based behavior is indistinguishable from a human’s.',
    example: 'Adding Computer Vision and Robotics to handle physical objects defines the extended "Total Turing Test".',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Turing Test',
  });

  add(SUB_AI, {
    questionText: 'In Russell & Norvig’s PEAS specification for designing a Rational AI Agent, what does the acronym PEAS stand for?',
    correctText: 'Performance measure, Environment, Actuators, Sensors',
    distractors: [
      { text: 'Planning, Execution, Algorithms, States', whyWrong: 'PEAS specifies the task environment of an agent, not internal search stages.' },
      { text: 'Percepts, Evaluation, Actions, Symbols', whyWrong: 'The P is Performance measure and the E is Environment, with Actuators and Sensors connecting agent to environment.' },
      { text: 'Processing, Encoding, Adaptation, Synthesis', whyWrong: 'These are not the standard PEAS dimensions from Russell & Norvig.' },
    ],
    explanation: 'Before building a rational agent, one specifies its PEAS task environment: Performance measure (criteria of success), Environment (world it operates in), Actuators (how it acts), and Sensors (how it perceives).',
    conceptSummary: 'PEAS = Performance measure, Environment, Actuators, Sensors.',
    example: 'Autonomous taxi PEAS: P = safe/fast/legal trip; E = roads/traffic/pedestrians; A = steering/brake/throttle; S = cameras/LiDAR/GPS.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'PEAS Agent Specification',
  });

  add(SUB_AI, {
    questionText: 'Which type of AI agent chooses actions solely based on the CURRENT percept (ignoring all percept history) using condition-action rules, and requires a fully observable environment to work reliably?',
    correctText: 'Simple Reflex Agent',
    distractors: [
      { text: 'Model-Based Reflex Agent', whyWrong: 'A Model-Based Reflex Agent maintains internal state to track unobserved aspects of the world across percept history.' },
      { text: 'Goal-Based Agent', whyWrong: 'A Goal-Based Agent plans ahead using search/planning to achieve explicit future goals.' },
      { text: 'Utility-Based Agent', whyWrong: 'A Utility-Based Agent maximizes expected utility (degree of happiness/preference) when multiple goals or uncertainties exist.' },
    ],
    explanation: 'A Simple Reflex Agent applies direct `if-then` condition-action rules purely to the immediate current percept. It has no memory/internal state, so it works properly only in fully observable environments (or risks infinite loops in partially observable ones).',
    conceptSummary: 'Agent hierarchy: Simple Reflex (current percept only) -> Model-Based (internal state) -> Goal-Based (goals) -> Utility-Based (utility function) -> Learning Agent.',
    example: 'A basic thermostat (`if temp < 20°C: turn_heater_on`) is a Simple Reflex Agent.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'AI Agent Types',
  });

  add(SUB_AI, {
    questionText: 'How is the task environment of a standard two-player Chess game (without a clock) classified in AI?',
    correctText: 'Fully Observable, Deterministic, Sequential, Static, Discrete, Multi-agent (Adversarial)',
    distractors: [
      { text: 'Partially Observable, Stochastic, Episodic, Dynamic, Continuous', whyWrong: 'In chess both players see the entire board (fully observable), moves have exact outcomes (deterministic), and the board never changes while a player thinks (static, discrete).' },
      { text: 'Fully Observable, Stochastic, Sequential, Dynamic, Discrete', whyWrong: 'Chess has no dice or randomness (unlike Backgammon), so it is Deterministic, and without a clock it is Static.' },
      { text: 'Partially Observable, Deterministic, Episodic, Static, Discrete', whyWrong: 'Every move affects all future moves, so chess is Sequential (not Episodic) and Fully Observable (unlike Poker).' },
    ],
    explanation: 'In standard chess without a timer: both players see all pieces (Fully Observable), no randomness exists (Deterministic), current moves shape future states (Sequential), the board waits while you deliberate (Static), finite legal moves exist (Discrete), and an opponent opposes you (Competitive Multi-agent).',
    conceptSummary: 'Chess = Fully Observable, Deterministic, Sequential, Static, Discrete, Multi-agent; Poker = Partially Observable, Stochastic; Taxi driving = Partially Observable, Stochastic, Dynamic, Continuous.',
    example: 'Adding a chess clock turns Chess from Static into Semi-dynamic (board doesn’t change, but performance score decreases with time).',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'AI Task Environments',
  });

  add(SUB_AI, {
    questionText: 'In Uninformed Search with branching factor $b$ and shallowest goal depth $d$, what are the Time Complexity and Space Complexity of Breadth-First Search (BFS)?',
    correctText: 'Time: $O(b^d)$, Space: $O(b^d)$ (exponential memory is BFS’s main limitation)',
    distractors: [
      { text: 'Time: $O(b^d)$, Space: $O(bd)$', whyWrong: 'Linear space $O(bd)$ is the signature advantage of Iterative Deepening DFS (IDDFS), NOT standard BFS (which stores the entire frontier queue of size $O(b^d)$)!' },
      { text: 'Time: $O(bd)$, Space: $O(b^d)$', whyWrong: 'BFS expands all nodes up to depth $d$, requiring exponential $O(b^d)$ time as well as space.' },
      { text: 'Time: $O(b^m)$, Space: $O(bm)$', whyWrong: '$O(b^m)$ time and $O(bm)$ space characterize Depth-First Search (DFS), where $m$ is maximum depth.' },
    ],
    explanation: 'BFS explores level by level using a FIFO Queue. It is Complete (for finite $b$) and Optimal when all step costs are equal, but because it keeps every generated frontier node in RAM, both time and space complexity are $O(b^d)$ — memory usually runs out long before time!',
    conceptSummary: 'BFS: FIFO Queue, Complete, Optimal (unit costs), Time = $O(b^d)$, Space = $O(b^d)$.',
    example: 'At $b = 10, d = 12$, BFS needs ~1 petabyte of RAM!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'BFS Complexity and Properties',
  });

  add(SUB_AI, {
    questionText: 'Why is Iterative Deepening Depth-First Search (IDDFS) widely considered the preferred uninformed search strategy for large search spaces with unknown solution depth?',
    correctText: 'It combines BFS’s completeness and optimality (for unit step costs) with DFS’s modest linear $O(bd)$ space complexity, while only adding a small constant factor overhead to $O(b^d)$ time.',
    distractors: [
      { text: 'Because it never visits any node more than once.', whyWrong: 'IDDFS DOES re-generate upper-level nodes on each depth limit increment ($0, 1, 2, \\dots, d$), yet because most nodes live at the bottom level $b^d$, total time stays $O(b^d)$!' },
      { text: 'Because it uses an admissible heuristic $h(n)$ to prune branches.', whyWrong: 'IDDFS is an UNINFORMED (blind) search algorithm — it uses no heuristic (the heuristic version is IDA*).' },
      { text: 'Because it runs in polynomial $O(d^2)$ time.', whyWrong: 'Its time complexity is still exponential $O(b^d)$, matching BFS.' },
    ],
    explanation: 'IDDFS runs Depth-Limited Search repeatedly with depth limits $l = 0, 1, 2, \\dots$ until a goal is found. Like BFS, it finds the shallowest goal (Complete & Optimal for equal step costs), while like DFS it stores only the current branch ($O(bd)$ memory)!',
    conceptSummary: 'IDDFS = Complete + Optimal (unit cost) + Time $O(b^d)$ + Space $O(bd)$ — best general uninformed search.',
    example: 'For $b = 10, d = 5$, IDDFS expands only ~11% more nodes than BFS while using megabytes less memory.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Iterative Deepening DFS (IDDFS)',
  });

  add(SUB_AI, {
    questionText: 'Which uninformed search algorithm expands the frontier node with the LOWEST cumulative path cost $g(n)$ from the start state (using a Min-Priority Queue) and guarantees an optimal solution for arbitrary positive step costs?',
    correctText: 'Uniform Cost Search (UCS)',
    distractors: [
      { text: 'Breadth-First Search (BFS)', whyWrong: 'BFS minimizes the number of STEPS (edges), NOT total weighted path cost, so BFS is NOT optimal when edge costs vary!' },
      { text: 'Greedy Best-First Search', whyWrong: 'Greedy Best-First Search is an INFORMED search minimizing heuristic $h(n)$ alone and is NOT optimal.' },
      { text: 'Depth-First Search (DFS)', whyWrong: 'DFS uses a LIFO stack, ignores edge weights, and is neither complete in infinite spaces nor optimal.' },
    ],
    explanation: 'Uniform Cost Search (equivalent to Dijkstra’s algorithm on a graph) orders its priority queue strictly by path cost $g(n)$. Provided every step cost is $\\ge \\epsilon > 0$, UCS is both Complete and Optimal (note: goal test must happen when a node is POPPED for expansion, not when first generated!).',
    conceptSummary: 'UCS expands lowest $g(n)$ via min-priority queue -> Complete & Optimal for positive varying step costs.',
    example: 'If path S->G costs 10 (1 step) and S->A->G costs 2+3=5 (2 steps), BFS picks S->G (wrong cost 10), while UCS finds S->A->G (optimal cost 5).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Uniform Cost Search (UCS)',
  });

  add(SUB_AI, {
    questionText: 'In A* Search, what is the evaluation function $f(n)$, and what exact condition defines an "Admissible Heuristic" $h(n)$?',
    correctText: '$f(n) = g(n) + h(n)$, where $h(n)$ is admissible iff $0 \\le h(n) \\le h^*(n)$ for every node $n$ (it NEVER overestimates the true minimum remaining cost $h^*(n)$ to the goal).',
    distractors: [
      { text: '$f(n) = g(n) - h(n)$, where $h(n) \\ge h^*(n)$ (always overestimates remaining cost).', whyWrong: 'A* adds $g(n) + h(n)$, and an overestimating heuristic can cause A* to miss the optimal path!' },
      { text: '$f(n) = h(n)$ only, ignoring past path cost $g(n)$.', whyWrong: '$f(n) = h(n)$ is Greedy Best-First Search, NOT A* Search.' },
      { text: '$f(n) = g(n) \\times h(n)$, where $h(n)$ must always equal zero.', whyWrong: 'A* is additive $g(n) + h(n)$; when $h(n) = 0$ everywhere, A* simply reduces to Uniform Cost Search.' },
    ],
    explanation: 'A* combines exact cost-so-far $g(n)$ with estimated remaining cost $h(n)$: $f(n) = g(n) + h(n)$. An admissible heuristic is optimistic ($h(n) \\le h^*(n)$) and guarantees A* finds an optimal solution in tree search (and with Consistency/Monotonicity $h(n) \\le c(n,n\') + h(n\')$, in graph search too!).',
    conceptSummary: 'A*: $f(n) = g(n) + h(n)$; Admissible means $h(n) \\le h^*(n)$ (never overestimates) -> optimal tree search.',
    example: 'Straight-line Euclidean distance on a road map is always admissible because no road can be shorter than a straight line.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'A* Search and Admissibility',
  });

  add(SUB_AI, {
    questionText: 'Trace A* Search on a graph from start `S` to goal `G`: edges `S->A` (cost 2), `S->B` (cost 3), `A->G` (cost 6), `B->G` (cost 2). Heuristic values: `h(S)=4, h(A)=4, h(B)=1, h(G)=0`. After expanding `S`, which node is expanded NEXT, and what is the optimal path cost found?',
    correctText: 'Node `B` is expanded next (since $f(B) = 3 + 1 = 4 < f(A) = 2 + 4 = 6$); optimal path `S -> B -> G` with total cost `5`.',
    distractors: [
      { text: 'Node `A` is expanded next ($f(A) = 2$); optimal path `S -> A -> G` with cost `8`.', whyWrong: 'A* compares $f(n) = g(n) + h(n)$, NOT $g(n)$ alone: $f(A) = 2 + 4 = 6$, whereas $f(B) = 3 + 1 = 4 < 6$.' },
      { text: 'Node `B` is expanded next; optimal path `S -> B -> G` with cost `6`.', whyWrong: 'Actual path cost of `S -> B -> G` is $g(G) = 3 + 2 = 5$, not `6`.' },
      { text: 'Node `A` is expanded next ($f(A) = 6$), and `B` is never expanded.', whyWrong: 'A* always pops the node with the MINIMUM $f(n)$ from the open priority queue (`B` has $f=4 < 6$).' },
    ],
    explanation: 'Expand `S`: generates `A` with $f(A) = g(A) + h(A) = 2 + 4 = 6$, and `B` with $f(B) = g(B) + h(B) = 3 + 1 = 4$. Minimum $f$ is `B` ($4$). Expand `B`: generates `G` with $f(G) = g(G) + h(G) = (3 + 2) + 0 = 5$. Now `G` ($f=5$) is popped before `A` ($f=6$), returning optimal path `S -> B -> G` of cost `5`!',
    conceptSummary: 'A* always expands the open node with smallest $f(n) = g(n) + h(n)$ and stops when Goal is POPPED.',
    example: 'Notice `A` ($f=6$) never even needed to be expanded because `G` ($f=5$) had a lower $f$-value!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'A* Search Numerical Trace',
  });

  add(SUB_AI, {
    questionText: 'What exact mathematical inequality defines a "Consistent (Monotonic)" heuristic $h(n)$ in A* Graph Search?',
    correctText: '$h(n) \\le c(n, a, n\') + h(n\')$ for every node $n$ and every successor $n\'$ reached via action $a$ (triangle inequality), with $h(\\text{goal}) = 0$.',
    distractors: [
      { text: '$h(n) \\ge c(n, a, n\') + h(n\')$ for every successor $n\'$.', whyWrong: 'That reverses the triangle inequality — consistency guarantees $f(n)$ is non-decreasing along any path, requiring $h(n) \\le c(n, n\') + h(n\')$.' },
      { text: '$h(n) = g(n)$ for every node $n$.', whyWrong: 'Heuristic $h(n)$ estimates remaining cost to goal, completely independent of past cost $g(n)$.' },
      { text: 'Every admissible heuristic is automatically consistent.', whyWrong: 'Consistency IMPLIES admissibility, but the converse is FALSE (a heuristic can be admissible yet inconsistent)!' },
    ],
    explanation: 'A heuristic is consistent (monotonic) if $h(n) \\le c(n, a, n\') + h(n\')$ and $h(G) = 0$. Adding $g(n)$ to both sides shows $f(n) \\le f(n\')$ along every path, guaranteeing that the FIRST time A* pops any node from the priority queue, it has found the optimal path to that node.',
    conceptSummary: 'Consistency ($h(n) \\le c(n,n\') + h(n\')$) $\\implies$ Admissibility (not vice versa) and ensures optimal A* Graph Search.',
    example: 'Manhattan distance on a 4-way grid is both admissible and consistent.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Heuristic Consistency',
  });

  add(SUB_AI, {
    questionText: 'Which three classic failure landscapes frequently trap simple Steepest-Ascent Hill Climbing search before reaching the global maximum?',
    correctText: 'Local Maxima, Plateaus (Flat Local Maxima / Shoulders), and Ridges',
    distractors: [
      { text: 'Infinite queues, Stack overflow, and Deadlocks', whyWrong: 'Hill climbing uses $O(1)$ constant space (only the current state and its neighbors) and does not suffer from memory/queue explosion.' },
      { text: 'Cycles in FIFO queues, Negative edge weights, and Alpha cutoffs', whyWrong: 'Those relate to graph search and game trees, not local search state-space landscapes.' },
      { text: 'Underfitting, Vanishing gradients, and Class imbalance', whyWrong: 'Those are machine learning training problems, not classical Hill Climbing landscape traps.' },
    ],
    explanation: 'Because Hill Climbing greedily moves ONLY to a strictly better neighbor with no backtracking or memory, it gets stuck on: (1) Local Maxima (peaks lower than the global optimum), (2) Plateaus (flat regions where neighbors have equal value), and (3) Ridges (sloping crests where single-axis moves all go downhill).',
    conceptSummary: 'Hill Climbing traps: Local Maxima, Plateaus, Ridges — mitigated by Random-Restart Hill Climbing or Simulated Annealing.',
    example: 'Simulated Annealing escapes local maxima by occasionally accepting worse moves with probability $e^{\\Delta E / T}$ as temperature $T$ cools.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Hill Climbing Limitations',
  });

  add(SUB_AI, {
    questionText: 'How does Simulated Annealing escape Local Maxima in optimization problems?',
    correctText: 'It occasionally accepts a WORSE (downhill) move with probability $P = e^{\\Delta E / T}$ (where $\\Delta E < 0$), which starts high at high temperature $T$ and gradually approaches $0$ as $T$ cools.',
    distractors: [
      { text: 'It always rejects every move that decreases the objective value.', whyWrong: 'Rejecting every worse move is plain Hill Climbing, which gets trapped in local maxima.' },
      { text: 'It exhaustively checks every state in the universe using BFS.', whyWrong: 'Simulated Annealing is a memoryless $O(1)$-space probabilistic local search.' },
      { text: 'It merges two parent chromosomes via crossover and mutation.', whyWrong: 'Crossover and mutation belong to Genetic Algorithms, not Simulated Annealing.' },
    ],
    explanation: 'Inspired by metallurgical annealing, Simulated Annealing always accepts improving moves ($\\Delta E > 0$) and accepts worsening moves ($\\Delta E < 0$) with Boltzmann probability $e^{\\Delta E / T}$. Early on ($T$ large), it explores broadly; as $T \\to 0$, it settles into a global optimum.',
    conceptSummary: 'Simulated Annealing accepts worse moves with probability $e^{\\Delta E / T}$ ($\Delta E < 0$), cooling $T$ over time.',
    example: 'Widely used for VLSI chip placement and Travelling Salesman Problem (TSP) approximations.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'Simulated Annealing',
  });

  add(SUB_AI, {
    questionText: 'In a two-player Minimax game tree (Russell & Norvig classic example), the root is a MAX node with 3 MIN children whose leaf utilities are: MIN₁ = `[3, 12, 8]`, MIN₂ = `[2, 4, 6]`, and MIN₃ = `[14, 5, 2]`. What is the exact Minimax value backed up to the MAX root?',
    correctText: '`3`',
    distractors: [
      { text: '`14`', whyWrong: '`14` assumes MIN₃ cooperates with MAX; a rational MIN opponent chooses the MINIMUM (`2`), never `14`!' },
      { text: '`2`', whyWrong: 'MIN₁ returns `min(3,12,8) = 3`, MIN₂ returns `2`, MIN₃ returns `2`; then MAX picks `max(3, 2, 2) = 3`, not `2`!' },
      { text: '`12`', whyWrong: 'MIN₁ minimizes `[3, 12, 8]` to `3`, not `12`.' },
    ],
    explanation: 'Evaluate bottom-up:\n• MIN₁ = `min(3, 12, 8) = 3`\n• MIN₂ = `min(2, 4, 6) = 2`\n• MIN₃ = `min(14, 5, 2) = 2`\n• MAX root = `max(3, 2, 2) = 3` (MAX chooses the left branch!).',
    conceptSummary: 'Minimax assumes optimal play: MAX chooses `max(children)`, MIN chooses `min(children)`.',
    example: 'With Alpha-Beta pruning on this exact tree, after MIN₁ returns 3 ($\\alpha=3$) and MIN₂ sees leaf `2` ($\\beta=2 \\le \\alpha=3$), leaves `4` and `6` of MIN₂ are PRUNED immediately!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Minimax Value Numerical',
  });

  add(SUB_AI, {
    questionText: 'In Alpha-Beta Pruning applied to Minimax search, what do $\\alpha$ and $\\beta$ represent, when does pruning occur, and how does best-case move ordering affect the effective branching factor?',
    correctText: '$\\alpha$ is the highest (best) value guaranteed for MAX so far; $\\beta$ is the lowest (best) value guaranteed for MIN so far; pruning occurs whenever $\\alpha \\ge \\beta$; best-case complexity improves from $O(b^m)$ to $O(b^{m/2})$ (doubles search depth).',
    distractors: [
      { text: 'Alpha-Beta Pruning approximates Minimax and may return a different, suboptimal move.', whyWrong: 'Alpha-Beta Pruning is 100% EXACT — it ALWAYS computes the exact same Minimax decision as unpruned Minimax!' },
      { text: 'Pruning occurs whenever $\\alpha < \\beta$, improving complexity to $O(b \\log m)$.', whyWrong: 'When $\\alpha < \\beta$, the window is still open and must be searched; pruning triggers at $\\alpha \\ge \\beta$, giving best-case $O(b^{m/2})$.' },
      { text: '$\\alpha$ belongs to MIN and $\\beta$ belongs to MAX.', whyWrong: '$\\alpha$ is MAX’s lower bound (starts at $-\\infty$) and $\\beta$ is MIN’s upper bound (starts at $+\\infty$).' },
    ],
    explanation: 'Alpha-Beta Pruning tracks `[α, β]` along the path: $\\alpha$ = best MAX choice ($-\\infty$ initially), $\\beta$ = best MIN choice ($+\\infty$ initially). Whenever $\\alpha \\ge \\beta$, the current subtree cannot influence the root decision and is pruned cleanly. With perfect move ordering, effective branching drops from $b$ to $\\sqrt{b}$, turning $O(b^m)$ into $O(b^{m/2})$!',
    conceptSummary: 'Alpha-Beta: $\\alpha$ = MAX best, $\\beta$ = MIN best, prune when $\\alpha \\ge \\beta$; exact result; best-case $O(b^{m/2})$.',
    example: 'In chess ($b \\approx 35$), Alpha-Beta lets an engine search roughly TWICE as many plies deep in the same time!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Alpha-Beta Pruning',
  });

  add(SUB_AI, {
    questionText: 'In First-Order Logic (FOL), how do you correctly translate the English sentence "Every computer science student likes Python" using predicates `CS(x)` and `Likes(x, Python)`?',
    correctText: '$\\forall x \\; (CS(x) \\implies Likes(x, \\text{Python}))$',
    distractors: [
      { text: '$\\forall x \\; (CS(x) \\land Likes(x, \\text{Python}))$', whyWrong: 'Using $\\land$ with $\\forall$ asserts that EVERY object in the entire universe is a CS student AND likes Python — a classic FOL error!' },
      { text: '$\\exists x \\; (CS(x) \\implies Likes(x, \\text{Python}))$', whyWrong: 'Using $\\implies$ with $\\exists$ is trivially true as soon as ONE non-CS object exists in the universe!' },
      { text: '$\\exists x \\; (CS(x) \\land Likes(x, \\text{Python}))$', whyWrong: 'That means "SOME CS student likes Python", not "EVERY CS student likes Python".' },
    ],
    explanation: 'Golden rule of FOL translation (Russell & Norvig): Universal quantifier $\\forall$ almost always pairs with IMPLICATION ($\\implies$), while Existential quantifier $\\exists$ almost always pairs with CONJUNCTION ($\\land$).',
    conceptSummary: 'FOL pairing rule: $\\forall x \\; (P(x) \\implies Q(x))$ ("All P are Q"); $\\exists x \\; (P(x) \\land Q(x))$ ("Some P is Q").',
    example: '"Some student likes AI" translates to $\\exists x \\; (Student(x) \\land Likes(x, AI))$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'First-Order Logic Translation',
  });

  add(SUB_AI, {
    questionText: 'In Automated Theorem Proving using Resolution Refutation, how do we prove that a Knowledge Base $KB$ entails a query sentence $\\alpha$ ($KB \\models \\alpha$)?',
    correctText: 'Convert $KB \\land \\neg\\alpha$ into Conjunctive Normal Form (CNF) clauses and repeatedly apply the Resolution rule until the EMPTY CLAUSE ($\\square$ / contradiction) is derived.',
    distractors: [
      { text: 'Convert $KB \\lor \\alpha$ into Disjunctive Normal Form (DNF) and derive a tautology.', whyWrong: 'Resolution operates on CNF clauses of $KB \\land \\neg\\alpha$ (proof by contradiction), aiming for the empty clause $\\square$.' },
      { text: 'Apply Modus Ponens only without ever negating $\\alpha$.', whyWrong: 'Modus Ponens alone is complete only for Horn clauses; general FOL/Propositional theorem proving uses Resolution Refutation on $KB \\land \\neg\\alpha$.' },
      { text: 'Drop all clauses containing negated literals before searching.', whyWrong: 'Complementary literals ($P$ and $\\neg P$) are precisely what the Resolution rule cancels!' },
    ],
    explanation: 'Resolution is a single sound and refutation-complete inference rule: from $(A \\lor P)$ and $(\\neg P \\lor B)$, infer $(A \\lor B)$. To prove $KB \\models \\alpha$, we show $KB \\land \\neg\\alpha$ is unsatisfiable by converting it to CNF and deriving the empty clause $\\square$ (False).',
    conceptSummary: 'Resolution Refutation: convert $KB \\land \\neg\\alpha$ to CNF -> resolve complementary literals -> derive empty clause $\\square$.',
    example: 'From clauses $\{P, \\neg P \\lor Q, \\neg Q\}$: resolving $P$ and $\\neg P \\lor Q$ gives $Q$; resolving $Q$ and $\\neg Q$ gives $\\square$ (proved!).',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Resolution Refutation',
  });

  add(SUB_AI, {
    questionText: 'What distinguishes Forward Chaining from Backward Chaining in rule-based Inference Engines (over Horn Clauses)?',
    correctText: 'Forward Chaining is DATA-DRIVEN (starts from known facts and fires rules to derive new conclusions until the goal is reached); Backward Chaining is GOAL-DRIVEN (starts from the query/goal and works backward through matching rule conclusions to verify supporting facts).',
    distractors: [
      { text: 'Forward Chaining is goal-driven and used by Prolog; Backward Chaining is data-driven.', whyWrong: 'This reverses them! Prolog famously uses BACKWARD CHAINING (goal-driven depth-first unification).' },
      { text: 'Forward Chaining uses neural networks, whereas Backward Chaining uses genetic algorithms.', whyWrong: 'Both are symbolic logical inference strategies over `IF-THEN` Horn-clause rules.' },
      { text: 'Backward Chaining always derives every possible irrelevant fact in the database.', whyWrong: 'Forward Chaining can generate irrelevant facts; Backward Chaining touches ONLY rules relevant to the target goal!' },
    ],
    explanation: '• Forward Chaining (bottom-up / data-driven): starts from known facts in Working Memory and derives all entailments (great for monitoring, planning, and control).\n• Backward Chaining (top-down / goal-driven): starts from the hypothesis/query and recursively sub-goals on rule premises (great for diagnostics like MYCIN and logic programming like Prolog).',
    conceptSummary: 'Forward Chaining = Data-driven (Facts -> Goal); Backward Chaining = Goal-driven (Goal -> Sub-goals -> Facts, e.g. Prolog, MYCIN).',
    example: 'MYCIN started with a candidate infection diagnosis (goal) and asked the doctor targeted questions about symptoms (backward chaining).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Forward vs Backward Chaining',
  });

  add(SUB_AI, {
    questionText: 'In Knowledge Representation, how do Semantic Networks and Frames represent structured domain knowledge?',
    correctText: 'Semantic Networks represent objects/concepts as graph NODES connected by labeled semantic EDGES (e.g., `IS-A`, `HAS-A`) supporting inheritance; Frames group attributes of an entity into record-like SLOTS and FILLERS (including default values and procedural attachments).',
    distractors: [
      { text: 'Semantic Networks are 3D video frames, whereas Frames are TCP network packets.', whyWrong: 'In AI KR, Semantic Networks are conceptual graphs and Frames (introduced by Marvin Minsky) are structured slot-value knowledge templates.' },
      { text: 'Neither Semantic Networks nor Frames support default inheritance.', whyWrong: 'Hierarchical inheritance (`IS-A` / `A-Kind-Of`) with overriding defaults is a central strength of both representations.' },
      { text: 'Frames represent only numeric matrices for deep learning.', whyWrong: 'Frames are symbolic object-like knowledge structures (precursor to OOP classes).' },
    ],
    explanation: 'Semantic Networks (Quillian) visualize conceptual relations via directed labeled graphs (`Bird --IS-A--> Animal`, `Bird --HAS--> Wings`). Frames (Minsky, 1975) package stereotypical situations/objects into named slots with default values, constraints, and attached procedures (demons like `if-needed`).',
    conceptSummary: 'Semantic Nets = directed concept graphs (`IS-A`/`HAS-A`); Frames = slot-and-filler templates with defaults & inheritance.',
    example: 'A `Penguin` frame inherits `Has-Wings = True` from `Bird` while overriding `Can-Fly = False`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'Semantic Networks and Frames',
  });

  add(SUB_AI, {
    questionText: 'What are the two core architectural components of a classical rule-based Expert System (such as MYCIN or DENDRAL)?',
    correctText: 'The Knowledge Base (domain facts and `IF-THEN` rules) and the Inference Engine (reasoning mechanism applying rules to derive conclusions)',
    distractors: [
      { text: 'The Compiler and the Linker', whyWrong: 'Compilers and linkers build executable programs; expert systems separate domain knowledge from inference logic.' },
      { text: 'The Frame Buffer and the Z-Buffer', whyWrong: 'Those are computer graphics rendering buffers, not AI expert system components.' },
      { text: 'The Router and the DNS Server', whyWrong: 'Those are computer networking components.' },
    ],
    explanation: 'A classic Expert System cleanly separates domain knowledge from general reasoning: (1) Knowledge Base (facts + heuristic rules elicited from human experts), (2) Inference Engine (forward/backward chaining), supported by a Working Memory, Knowledge Acquisition module, Explanation Facility ("Why?"/"How?"), and User Interface.',
    conceptSummary: 'Expert System core = Knowledge Base (facts & rules) + Inference Engine (reasoning) + Explanation Facility.',
    example: 'MYCIN (Stanford, 1970s) diagnosed bacterial blood infections using ~600 `IF-THEN` rules with certainty factors.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Expert Systems Architecture',
  });

  add(SUB_AI, {
    questionText: 'Which of the following correctly matches the three major Machine Learning paradigms with their training feedback and classic algorithms?',
    correctText: 'Supervised (labeled input-output pairs: Linear/Logistic Regression, Decision Trees, SVM); Unsupervised (unlabeled data: k-Means Clustering, PCA, Apriori); Reinforcement Learning (trial-and-error rewards/penalties: Q-Learning, Policy Gradient).',
    distractors: [
      { text: 'Supervised uses unlabeled data (k-Means); Unsupervised uses labeled data (SVM); Reinforcement uses only static CSV tables.', whyWrong: 'Supervised ALWAYS uses labeled ground-truth targets, while Unsupervised discovers structure in unlabeled data.' },
      { text: 'Regression is Unsupervised, while Clustering is Supervised.', whyWrong: 'Both Classification and Regression are SUPERVISED; Clustering and Association Rule Mining are UNSUPERVISED!' },
      { text: 'Reinforcement Learning requires every training state to be manually labeled with exact correct actions by humans.', whyWrong: 'Reinforcement Learning learns policies from delayed scalar REWARDS/PENALTIES via environment interaction, not labeled datasets.' },
    ],
    explanation: '• Supervised Learning: learns mapping $X \\to Y$ from labeled examples — discrete $Y$ = Classification (spam filter), continuous $Y$ = Regression (house price).\n• Unsupervised Learning: finds hidden patterns in unlabeled $X$ — Clustering (k-Means), Dimensionality Reduction (PCA), Association (Apriori).\n• Reinforcement Learning: agent interacts with environment maximizing cumulative discounted reward (AlphaGo, robotics).',
    conceptSummary: 'Supervised = labeled (Classification/Regression); Unsupervised = unlabeled (Clustering/PCA); RL = Agent + Rewards.',
    example: 'Grouping customers into segments without predefined labels is Unsupervised Clustering (k-Means).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Machine Learning Paradigms',
  });

  add(SUB_AI, {
    questionText: 'In Supervised Machine Learning, what is the difference between Classification and Regression?',
    correctText: 'Classification predicts a DISCRETE categorical class label (e.g., Spam vs Not Spam), whereas Regression predicts a CONTINUOUS numerical value (e.g., temperature or house price).',
    distractors: [
      { text: 'Classification is unsupervised, whereas Regression is supervised.', whyWrong: 'BOTH Classification and Regression are Supervised Learning tasks using labeled training data.' },
      { text: 'Logistic Regression is a Regression algorithm for predicting continuous prices.', whyWrong: 'Despite its name, Logistic Regression outputs class probabilities via a sigmoid function and is a CLASSIFICATION algorithm!' },
      { text: 'Regression cannot use neural networks, whereas Classification can.', whyWrong: 'Neural networks, decision trees, and SVMs can solve both classification and regression.' },
    ],
    explanation: 'The target variable type distinguishes them: discrete categories/classes -> Classification (Logistic Regression, Naive Bayes, Decision Tree Classifier, SVM); continuous real numbers -> Regression (Linear Regression, Ridge/Lasso, SVR).',
    conceptSummary: 'Classification = discrete class labels (including Logistic Regression!); Regression = continuous numerical output.',
    example: 'Predicting whether a student passes/fails is Classification; predicting exact exam percentage (0–100) is Regression.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Classification vs Regression',
  });

  add(SUB_AI, {
    questionText: 'A machine learning model achieves 99.5% accuracy on the training dataset but only 61% accuracy on the unseen test dataset. What phenomenon is occurring, and which technique helps fix it?',
    correctText: 'Overfitting (High Variance, Low Bias) — mitigated by Regularization (L1/L2), Dropout, more training data, pruning, or reducing model complexity.',
    distractors: [
      { text: 'Underfitting (High Bias, Low Variance) — fixed by adding even more parameters and removing regularization.', whyWrong: 'Underfitting causes POOR accuracy on BOTH training and test sets! High train accuracy + poor test accuracy is classic OVERFITTING.' },
      { text: 'Gradient Explosion — fixed by removing the test dataset.', whyWrong: 'Never drop the test set; memorizing training noise is Overfitting.' },
      { text: 'Perfect Generalization — no action needed.', whyWrong: 'A 38.5% train-vs-test gap signals severe failure to generalize.' },
    ],
    explanation: 'Overfitting occurs when an overly complex model memorizes noise and idiosyncrasies in the training data (very low training error) instead of learning the underlying pattern (high test error -> High Variance). Regularization, cross-validation, early stopping, dropout, and larger datasets combat overfitting.',
    conceptSummary: 'Overfitting = High Train + Low Test accuracy (High Variance); Underfitting = Low Train + Low Test accuracy (High Bias).',
    example: 'Fitting a degree-15 polynomial to 16 noisy linear points hits every training point exactly yet oscillates wildly on new points.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Overfitting vs Underfitting',
  });

  add(SUB_AI, {
    questionText: 'A binary classifier evaluated on 100 test cases produces: True Positives (TP) = 40, False Positives (FP) = 10, False Negatives (FN) = 5, and True Negatives (TN) = 45. What are its exact Accuracy and Precision?',
    correctText: 'Accuracy = 85%, Precision = 80%',
    distractors: [
      { text: 'Accuracy = 85%, Precision = 88.9%', whyWrong: '40 / (40 + 5) = 88.9% is RECALL (Sensitivity), NOT Precision (`TP / (TP + FP) = 40 / 50 = 80%`)!' },
      { text: 'Accuracy = 80%, Precision = 85%', whyWrong: 'This swaps Accuracy `(TP+TN)/Total = 85/100 = 85%` and Precision `TP/(TP+FP) = 40/50 = 80%`.' },
      { text: 'Accuracy = 90%, Precision = 75%', whyWrong: 'Correct predictions are `40 + 45 = 85` out of `100` (85%), and predicted positives are `40 + 10 = 50` (40/50 = 80%).' },
    ],
    explanation: '• Accuracy = $(TP + TN) / (TP + FP + FN + TN) = (40 + 45) / 100 = 85\\%$.\n• Precision = $TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 80\\%$.\n(For reference, Recall = $TP / (TP + FN) = 40 / 45 \\approx 88.9\\%$.)',
    conceptSummary: 'Accuracy = $(TP+TN)/N$; Precision = $TP/(TP+FP)$; Recall = $TP/(TP+FN)$; $F_1 = \\frac{2PR}{P+R}$.',
    example: 'In cancer screening, minimizing False Negatives prioritizes HIGH RECALL; in spam filters, minimizing False Positives prioritizes HIGH PRECISION.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Confusion Matrix Metrics Numerical',
  });

  add(SUB_AI, {
    questionText: 'Why can a single-layer Perceptron (artificial neuron with linear decision boundary $w \\cdot x + b = 0$) learn logical AND and OR gates, yet CANNOT learn the logical XOR gate?',
    correctText: 'AND and OR are linearly separable in 2D space (a single straight line separates 0s from 1s), whereas XOR is NOT linearly separable — requiring at least one hidden layer (Multi-Layer Perceptron).',
    distractors: [
      { text: 'Because XOR has 3 inputs instead of 2 inputs.', whyWrong: 'Standard XOR has 2 binary inputs just like AND and OR.' },
      { text: 'Because a Perceptron cannot use negative weights.', whyWrong: 'Perceptrons freely use positive and negative real weights; the geometric impossibility is linear inseparability.' },
      { text: 'Because XOR output is continuous rather than binary.', whyWrong: 'XOR outputs discrete `{0, 1}`.' },
    ],
    explanation: 'As famously proven by Minsky & Papert (1969), a single-layer perceptron computes one linear hyperplane $w_1 x_1 + w_2 x_2 + b \\ge 0$. Plotting XOR’s `(0,0)->0, (1,1)->0` vs `(0,1)->1, (1,0)->1` shows no single straight line can separate them. Adding a hidden layer with non-linear activation (MLP) solves XOR cleanly!',
    conceptSummary: 'Single-layer Perceptron solves only linearly separable functions (AND, OR, NOT); XOR requires a Multi-Layer Perceptron (MLP).',
    example: 'A 2-2-1 MLP computes `XOR(x1, x2) = AND(OR(x1, x2), NAND(x1, x2))`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Perceptron and XOR Linear Separability',
  });

  add(SUB_AI, {
    questionText: 'What is the purpose of the "Backpropagation" algorithm in training a Multi-Layer Artificial Neural Network (MLP)?',
    correctText: 'It applies the calculus Chain Rule backward from the output layer to hidden layers to compute exact loss gradients $\\frac{\\partial L}{\\partial w}$ for every weight so Gradient Descent can update them to minimize error.',
    distractors: [
      { text: 'It sends input images backward from the monitor into the camera.', whyWrong: 'Backpropagation propagates error GRADIENTS backward through network weights, not physical images.' },
      { text: 'It randomly deletes half the layers after every epoch.', whyWrong: 'Randomly zeroing neuron outputs during training is Dropout, not Backpropagation.' },
      { text: 'It converts a neural network into a Prolog expert system.', whyWrong: 'Backpropagation optimizes continuous numerical weights via gradient descent.' },
    ],
    explanation: 'During training: (1) Forward Pass computes predictions and Loss $L$; (2) Backpropagation recursively computes $\\partial L / \\partial w_{ij}$ from output back to input via the Chain Rule; (3) Optimizer (SGD/Adam) updates weights $w \\leftarrow w - \\eta \\frac{\\partial L}{\\partial w}$.',
    conceptSummary: 'Backpropagation = Chain Rule computing $\\partial L / \\partial w$ backward + Gradient Descent weight update $w \\leftarrow w - \\eta \\nabla L$.',
    example: 'Non-linear activation functions like ReLU ($\\max(0, z)$) or Sigmoid ($1/(1+e^{-z})$) are essential so stacked layers do not collapse into a single linear transform!',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Backpropagation and Neural Networks',
  });

  add(SUB_AI, {
    questionText: 'In Deep Learning architectures, why are Convolutional Neural Networks (CNNs) preferred over standard dense MLPs for image recognition, and what role do Transformers / RNNs serve?',
    correctText: 'CNNs use shared spatial convolution kernels and pooling to extract translation-invariant image features efficiently; RNNs/LSTMs and Transformers (using Self-Attention) process sequential data like text, speech, and time series.',
    distractors: [
      { text: 'CNNs are exclusively for SQL queries, whereas RNNs are exclusively for 2D vector clipping.', whyWrong: 'CNNs excel at spatial grid/image tasks, while RNNs and Transformers excel at sequential language/audio tasks.' },
      { text: 'Transformers cannot process text in parallel and are slower than basic RNNs.', whyWrong: 'Self-Attention allows Transformers to process all tokens in PARALLEL (unlike sequential RNNs), powering modern LLMs!' },
      { text: 'CNNs contain zero trainable weights.', whyWrong: 'CNNs learn filter/kernel weights via backpropagation, using far fewer parameters than dense layers through weight sharing.' },
    ],
    explanation: 'CNNs apply sliding local filters (`Conv2D`) + downsampling (`MaxPool`) to learn hierarchical visual features (edges -> shapes -> objects) with parameter sharing. Sequence models moved from RNNs/LSTMs (recurrent hidden state) to Transformers (multi-head self-attention capturing long-range dependencies in parallel).',
    conceptSummary: 'CNN = spatial/image feature hierarchy via convolution & pooling; RNN/LSTM & Transformer (self-attention) = sequential/NLP modeling.',
    example: 'ResNet and YOLO are CNN-based vision models; BERT and GPT are Transformer-based language models.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'CNN vs RNN vs Transformer',
  });

  add(SUB_AI, {
    questionText: 'In Natural Language Processing (NLP), what is the difference between "Stemming" and "Lemmatization"?',
    correctText: 'Stemming crudely chops word suffixes using heuristic rules (often producing non-dictionary stems like `"studi"`), whereas Lemmatization uses vocabulary and morphological analysis to return the valid dictionary root word (lemma, e.g., `"study"`, `"better" -> "good"`).',
    distractors: [
      { text: 'Stemming converts speech to text, whereas Lemmatization translates Hindi to English.', whyWrong: 'Both Stemming and Lemmatization normalize inflected words to base forms during text preprocessing.' },
      { text: 'Lemmatization is always faster and less accurate than Stemming.', whyWrong: 'Stemming (e.g., Porter Stemmer) is faster but cruder; Lemmatization is slower (needs POS/dictionary lookup) but linguistically accurate.' },
      { text: 'Stemming removes stop words like `"the"`, whereas Lemmatization removes punctuation.', whyWrong: 'Stop-word removal and tokenization are separate preprocessing steps.' },
    ],
    explanation: 'Both reduce inflected forms (`"running"`, `"runs"`, `"ran"`) to a common base. Stemming strips endings blindly (`"caring" -> "car"` error possible), whereas Lemmatization uses Part-of-Speech context and a lexicon to yield valid lemmas (`"caring" -> "care"`, `"better" -> "good"`).',
    conceptSummary: 'Stemming = fast rule-based suffix chopping (may be non-word); Lemmatization = dictionary + POS root word (valid lemma).',
    example: 'Porter Stemmer turns `"studies"` into `"studi"`, while a Lemmatizer returns `"study"`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'NLP Stemming vs Lemmatization',
  });

  add(SUB_AI, {
    questionText: 'In Fuzzy Logic (introduced by Lotfi Zadeh), given two fuzzy membership values $\\mu_A(x) = 0.7$ and $\\mu_B(x) = 0.4$, what are the standard Zadeh fuzzy values for $(A \\text{ AND } B)$, $(A \\text{ OR } B)$, and $(\\text{NOT } A)$?',
    correctText: 'AND = `0.4`, OR = `0.7`, NOT A = `0.3`',
    distractors: [
      { text: 'AND = `0.7`, OR = `0.4`, NOT A = `0.3`', whyWrong: 'Standard Fuzzy AND (Intersection) is `min(0.7, 0.4) = 0.4` and Fuzzy OR (Union) is `max(0.7, 0.4) = 0.7`, not vice versa!' },
      { text: 'AND = `0.28`, OR = `1.1`, NOT A = `-0.7`', whyWrong: 'Membership values MUST stay in `[0, 1]`! Zadeh’s standard operators are `min`, `max`, and `1 - μ`.' },
      { text: 'AND = `0`, OR = `1`, NOT A = `0`', whyWrong: 'Restricting truth strictly to `{0, 1}` is classical Crisp (Boolean) logic, NOT Fuzzy Logic.' },
    ],
    explanation: 'Fuzzy Logic generalizes Boolean `{0, 1}` truth to continuous membership degrees $\\mu \\in [0, 1]$. Zadeh’s standard operators:\n• Intersection (AND): $\\min(\\mu_A, \\mu_B) = \\min(0.7, 0.4) = 0.4$\n• Union (OR): $\\max(\\mu_A, \\mu_B) = \\max(0.7, 0.4) = 0.7$\n• Complement (NOT A): $1 - \\mu_A = 1 - 0.7 = 0.3$.',
    conceptSummary: 'Zadeh Fuzzy Logic ($\mu \\in [0, 1]$): AND = $\\min$, OR = $\\max$, NOT = $1 - \\mu$; pipeline = Fuzzification -> Rule Inference -> Defuzzification.',
    example: 'Washing machines and AC controllers use fuzzy rules like `IF Temp is Warm AND Humidity is High THEN Fan is Fast`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'Fuzzy Logic Operations Numerical',
  });

  add(SUB_AI, {
    questionText: 'In a Fuzzy Inference System (e.g., an automatic air conditioner controller), what is the purpose of the final "Defuzzification" stage?',
    correctText: 'To convert the aggregated fuzzy output set (such as "medium-fast fan") back into a single crisp numerical control signal (e.g., 1,450 RPM) to drive physical actuators.',
    distractors: [
      { text: 'To convert crisp sensor temperatures (e.g., 28.5°C) into fuzzy linguistic sets.', whyWrong: 'Converting crisp sensor inputs into fuzzy degrees of membership is the FIRST stage — FUZZIFICATION, not Defuzzification!' },
      { text: 'To delete all `IF-THEN` rules from the fuzzy rule base.', whyWrong: 'Defuzzification computes a crisp number (e.g., via Centroid / Center of Gravity method) from the fuzzy output set.' },
      { text: 'To train a convolutional neural network on blurry images.', whyWrong: 'Defuzzification has nothing to do with image deblurring.' },
    ],
    explanation: 'A Fuzzy Controller runs 3 stages: (1) Fuzzification (crisp sensor input -> fuzzy membership degrees), (2) Fuzzy Inference (evaluate `IF-THEN` rules), and (3) Defuzzification (e.g., Centroid/Center-of-Gravity method converts fuzzy conclusion into a single crisp actuator value).',
    conceptSummary: 'Fuzzification = crisp -> fuzzy; Defuzzification = fuzzy -> single crisp output (commonly Centroid method).',
    example: 'Defuzzifying 60% "Medium" + 40% "High" braking yields a crisp brake pressure of 68%.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'Fuzzification vs Defuzzification',
  });

  add(SUB_AI, {
    questionText: 'In the k-Means Unsupervised Clustering algorithm, what happens iteratively during each pass after initializing $k$ cluster centroids?',
    correctText: 'Step 1 (Assignment): assign every data point to its nearest centroid (typically Euclidean distance); Step 2 (Update): recompute each centroid as the mean of all points assigned to that cluster — repeating until centroids stop changing.',
    distractors: [
      { text: 'Sort all points by their ground-truth class labels and pick the $k$ nearest training neighbors.', whyWrong: 'That describes SUPERVISED k-Nearest Neighbors (k-NN), NOT Unsupervised k-Means Clustering!' },
      { text: 'Compute a decision tree maximizing Information Gain at every node.', whyWrong: 'Information Gain / Entropy splitting belongs to supervised Decision Trees (ID3/C4.5).' },
      { text: 'Merge all points into a single centroid in one step.', whyWrong: 'k-Means partitions points into $k$ separate clusters iteratively.' },
    ],
    explanation: 'k-Means minimizes within-cluster sum of squared distances by alternating Assignment (nearest centroid) and Update (recompute cluster mean) until convergence. Do NOT confuse k-Means (unsupervised clustering) with k-NN (supervised classification/regression)!',
    conceptSummary: 'k-Means = Unsupervised Clustering (alternate Assign to nearest centroid & Update centroid mean); k-NN = Supervised lazy learner.',
    example: 'Choosing $k = 3$ clusters customer purchase vectors into Low, Medium, and High-value segments automatically.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_RN,
    priority: 'High',
    conceptTag: 'k-Means Clustering vs k-NN',
  });

  add(SUB_AI, {
    questionText: 'In Decision Tree learning (ID3 algorithm), which splitting metric chooses the attribute at each node that reduces class impurity the most?',
    correctText: 'Maximum Information Gain (reduction in Shannon Entropy $H(S) = -\\sum p_i \\log_2 p_i$)',
    distractors: [
      { text: 'Maximum Euclidean Distance between centroids', whyWrong: 'Euclidean centroid distance is used in k-Means and k-NN, not ID3.' },
      { text: 'Minimum Alpha-Beta cutoff value', whyWrong: 'Alpha-Beta belongs to adversarial game trees, not ML decision trees.' },
      { text: 'Maximum Learning Rate $\\eta$', whyWrong: 'Learning rate belongs to gradient descent optimization, not ID3 tree splits.' },
    ],
    explanation: 'ID3 measures node impurity using Entropy $H(S) = -\\sum p_i \\log_2 p_i$ (0 when pure, 1 for 50/50 binary split) and picks the attribute with highest Information Gain = $H(S) - \\sum \\frac{|S_v|}{|S|} H(S_v)$. (CART instead uses Gini Impurity; C4.5 uses Gain Ratio.)',
    conceptSummary: 'Decision Tree split criteria: ID3 -> Information Gain (Entropy); C4.5 -> Gain Ratio; CART -> Gini Impurity.',
    example: 'A node with 10 Yes and 0 No samples is completely pure with Entropy = 0 and Gini = 0.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'Decision Trees and Entropy',
  });

  add(SUB_AI, {
    questionText: 'Why is the "Naive Bayes" probabilistic classifier called "Naive"?',
    correctText: 'Because it makes the strong simplifying assumption that all input features are CONDITIONALLY INDEPENDENT of one another given the class label.',
    distractors: [
      { text: 'Because it ignores Bayes’ Theorem completely.', whyWrong: 'Naive Bayes is built directly on Bayes’ Theorem: $P(C \\mid X) \\propto P(C) \\prod_i P(x_i \\mid C)$.' },
      { text: 'Because it can only classify 2-word sentences.', whyWrong: 'Naive Bayes scales effortlessly to tens of thousands of vocabulary words in text/spam classification.' },
      { text: 'Because it never uses prior probabilities $P(C)$.', whyWrong: 'Class priors $P(C)$ are an essential factor in Bayes’ rule.' },
    ],
    explanation: 'Naive Bayes computes posterior probability $P(C \\mid x_1, \\dots, x_n) \\propto P(C) \\prod_{i=1}^{n} P(x_i \\mid C)$ assuming features $x_i$ are mutually independent given class $C$. Even though words in text are correlated in reality, this "naive" assumption keeps training blazingly fast and highly effective for spam filtering and sentiment analysis.',
    conceptSummary: 'Naive Bayes assumes conditional independence of features given class $C$: $P(C \\mid X) \\propto P(C)\\prod P(x_i \\mid C)$.',
    example: 'Laplace (+1) smoothing prevents a single unseen word ($P(w \\mid C) = 0$) from zeroing out the entire product!',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'Naive Bayes Classifier',
  });

  add(SUB_AI, {
    questionText: 'In Reinforcement Learning (e.g., Q-Learning), what is the "Exploration vs. Exploitation" trade-off?',
    correctText: 'Balancing between choosing actions currently estimated to give the highest reward (Exploitation) vs. trying untried or sub-optimal actions to discover potentially better long-term rewards (Exploration).',
    distractors: [
      { text: 'Choosing between supervised and unsupervised training files.', whyWrong: 'RL operates via environment interaction, not static supervised/unsupervised file selection.' },
      { text: 'Deciding whether to use Python or C++ for inference.', whyWrong: 'Exploration vs Exploitation is a fundamental algorithmic trade-off in RL policies (e.g., $\\epsilon$-greedy).' },
      { text: 'Choosing between BFS and DFS on a static tree.', whyWrong: 'It specifically governs action selection under uncertainty in Markov Decision Processes (MDPs).' },
    ],
    explanation: 'An RL agent that only exploits may get stuck in a mediocre local strategy; one that only explores wastes rewards forever. An $\\epsilon$-greedy policy picks a random exploratory action with probability $\\epsilon$ and the highest-Q exploitative action with probability $1 - \\epsilon$.',
    conceptSummary: 'RL Exploration (try new actions) vs Exploitation (pick current best Q-action), commonly balanced via $\\epsilon$-greedy.',
    example: 'Trying a brand-new restaurant (exploration) vs returning to your known favorite restaurant (exploitation).',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'Reinforcement Learning Exploration vs Exploitation',
  });

  add(SUB_AI, {
    questionText: 'In Constraint Satisfaction Problems (CSPs) like Sudoku or Map Coloring, what do the heuristics "MRV (Minimum Remaining Values)" and "Forward Checking" accomplish?',
    correctText: 'MRV picks the unassigned variable with the FEWEST legal values left ("fail-first"), and Forward Checking immediately eliminates inconsistent values from neighboring unassigned variables’ domains to detect dead ends early.',
    distractors: [
      { text: 'MRV picks the variable with the MOST legal values left to maximize branching.', whyWrong: 'Picking the most constrained (fewest legal values) variable minimizes branching factor and fails fast.' },
      { text: 'Forward Checking converts a CSP into a neural network.', whyWrong: 'Forward Checking is a backtracking constraint-propagation technique.' },
      { text: 'Neither technique works on Map Coloring or N-Queens.', whyWrong: 'Map Coloring, Sudoku, and N-Queens are the classic textbook CSPs sped up dramatically by MRV + Forward Checking (and AC-3 arc consistency).' },
    ],
    explanation: 'Backtracking search for CSPs is accelerated orders of magnitude by MRV (choose the variable with smallest remaining domain so forced moves happen immediately) and Forward Checking (whenever $X = v$ is assigned, prune $v$ from adjacent variables’ domains; if any domain becomes empty, backtrack right away).',
    conceptSummary: 'CSP speedups: MRV (fewest legal values = fail-first), LCV (least constraining value), Forward Checking, and AC-3.',
    example: 'In Sudoku, filling a cell that has only 1 legal digit left is literally applying the MRV heuristic!',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_RN,
    priority: 'Medium',
    conceptTag: 'CSP MRV and Forward Checking',
  });

  add(SUB_AI, {
    questionText: 'What is the main conceptual difference between Weak AI (Narrow AI) and Strong AI (Artificial General Intelligence — AGI)?',
    correctText: 'Weak/Narrow AI is designed and trained to excel at a specific bounded task (e.g., voice recognition, chess, medical imaging), whereas Strong AI (AGI) would possess human-level general intelligence capable of reasoning, learning, and transferring skills across any intellectual task.',
    distractors: [
      { text: 'Weak AI runs on laptops, whereas Strong AI is any program running on a cloud GPU.', whyWrong: 'The distinction is breadth and generality of intelligence, NOT hardware size.' },
      { text: 'Weak AI has accuracy below 50%, whereas Strong AI has accuracy above 90%.', whyWrong: 'Narrow/Weak AI systems (like AlphaFold or Stockfish) vastly outperform humans in their narrow domains!' },
      { text: 'Strong AI already powers every smartphone calculator.', whyWrong: 'Calculators and current specialized AI systems are Narrow/Weak AI; true AGI remains an active research frontier.' },
    ],
    explanation: 'Narrow (Weak) AI focuses on solving well-defined specific tasks (often at superhuman performance). General (Strong) AI refers to hypothetical machines exhibiting flexible, cross-domain cognitive abilities comparable to or exceeding human intelligence.',
    conceptSummary: 'Weak/Narrow AI = specialized single-domain intelligence (today’s AI); Strong AI / AGI = human-level general cross-domain intelligence.',
    example: 'Spam filters, chess engines, and facial recognition are Narrow AI.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Narrow AI vs Strong AI (AGI)',
  });

  // =========================================================================
  // SUBCHAPTER 3: Internet of Things (IoT) & Emerging Trends (25 Qs: Q136 - Q160)
  // =========================================================================

  add(SUB_IOT, {
    questionText: 'In the standard 3-Layer IoT Architecture, what are the three layers from bottom (physical world) to top (end-user services)?',
    correctText: 'Perception (Sensing) Layer -> Network (Transport) Layer -> Application Layer',
    distractors: [
      { text: 'Application Layer -> Physical Layer -> Presentation Layer', whyWrong: 'That mixes OSI layer names in reverse order; the standard 3-layer IoT stack is Perception -> Network -> Application.' },
      { text: 'Sensor Layer -> SQL Layer -> Compiler Layer', whyWrong: 'SQL and Compiler are not IoT architectural layers.' },
      { text: 'Hardware Layer -> Kernel Layer -> GUI Layer', whyWrong: 'Those describe single-computer OS architecture rather than distributed IoT architecture.' },
    ],
    explanation: 'The foundational 3-layer IoT architecture consists of:\n1. Perception Layer: physical sensors, RFID tags, and actuators collecting environmental data.\n2. Network Layer: connectivity & transmission (Wi-Fi, Bluetooth, ZigBee, LoRaWAN, 4G/5G, MQTT/IPv6).\n3. Application Layer: domain-specific analytics & services (Smart Home, Smart Healthcare, Smart Agriculture).',
    conceptSummary: '3-Layer IoT stack: Perception (Sensors/Actuators) -> Network (Connectivity) -> Application (Smart Services).',
    example: 'Smart irrigation: soil-moisture sensor (Perception) -> LoRaWAN gateway (Network) -> farmer dashboard & auto-valve control (Application).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'IoT 3-Layer Architecture',
  });

  add(SUB_IOT, {
    questionText: 'In IoT systems (NCERT Class 11), what is the exact functional difference between a "Sensor" and an "Actuator"?',
    correctText: 'A Sensor converts a physical environmental quantity (temperature, light, motion, humidity) into an electrical/digital signal (input); an Actuator converts an electrical/control signal into physical mechanical action (output, e.g., motor, relay, valve).',
    distractors: [
      { text: 'A Sensor performs physical movement, whereas an Actuator measures temperature.', whyWrong: 'This completely reverses Sensor (sense/input) and Actuator (act/output)!' },
      { text: 'Sensors work only on Wi-Fi, whereas Actuators work only on Bluetooth.', whyWrong: 'Sensors and actuators are hardware transducers independent of the wireless network protocol.' },
      { text: 'Both Sensors and Actuators only store data in cloud databases.', whyWrong: 'They interface directly with the physical world at the Perception Layer.' },
    ],
    explanation: 'Sensors act as the "eyes and ears" of an IoT system (e.g., DHT11 temperature/humidity sensor, PIR motion sensor, HC-SR04 ultrasonic distance sensor, LDR light sensor). Actuators act as the "muscles" (e.g., servo motor, DC motor, relay switch, solenoid water valve, buzzer).',
    conceptSummary: 'Sensor = Physical -> Electrical signal (Input); Actuator = Electrical signal -> Physical action (Output).',
    example: 'A PIR motion sensor detects a person entering a room and triggers a relay actuator to switch on the LED lights.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Sensors vs Actuators',
  });

  add(SUB_IOT, {
    questionText: 'Which lightweight IoT messaging protocol uses a Broker-based Publish/Subscribe architecture over TCP (default port 1883) with three Quality of Service levels (QoS 0, 1, 2)?',
    correctText: 'MQTT (Message Queuing Telemetry Transport)',
    distractors: [
      { text: 'CoAP (Constrained Application Protocol)', whyWrong: 'CoAP uses a RESTful Request/Response model over UDP (port 5683), NOT Broker Publish/Subscribe over TCP.' },
      { text: 'FTP (File Transfer Protocol)', whyWrong: 'FTP is a heavyweight file-transfer protocol unsuitable for low-power IoT telemetry.' },
      { text: 'SMTP (Simple Mail Transfer Protocol)', whyWrong: 'SMTP transfers email messages, not lightweight IoT Pub/Sub telemetry.' },
    ],
    explanation: 'MQTT is the flagship IoT telemetry protocol: devices publish messages to hierarchical topics (e.g., `farm/zone1/temp`) on a central Broker (like Mosquitto), and interested clients subscribe to topics. Built on TCP (port 1883, or 8883 for TLS), it offers minimal 2-byte headers and QoS 0 (at most once), QoS 1 (at least once), and QoS 2 (exactly once).',
    conceptSummary: 'MQTT = Lightweight Publish/Subscribe via Broker over TCP (port 1883), QoS 0/1/2.',
    example: 'Hundreds of temperature sensors publish to `home/+/temp`, and a single mobile app subscribes to receive live updates.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'MQTT IoT Protocol',
  });

  add(SUB_IOT, {
    questionText: 'How does CoAP (Constrained Application Protocol) fundamentally differ from MQTT in IoT communications?',
    correctText: 'CoAP uses a RESTful Client-Server Request/Response model (GET, POST, PUT, DELETE) running over UDP (port 5683) instead of MQTT’s Broker Publish/Subscribe over TCP.',
    distractors: [
      { text: 'CoAP requires a full desktop web browser and runs strictly over FTP.', whyWrong: 'CoAP is explicitly engineered for tiny 8-bit/32-bit constrained microcontrollers with tiny packet overhead over UDP.' },
      { text: 'CoAP runs over TCP port 80 and is identical to HTTP/1.1.', whyWrong: 'CoAP mirrors HTTP’s REST verbs in compact binary format over UDP (port 5683, DTLS on 5684) for low power consumption.' },
      { text: 'CoAP is a physical-layer radio frequency standard like ZigBee.', whyWrong: 'CoAP is an APPLICATION-layer messaging protocol, not a physical radio standard.' },
    ],
    explanation: 'CoAP (RFC 7252) brings lightweight binary RESTful semantics (`GET`, `POST`, `PUT`, `DELETE`) to constrained IoT devices over connectionless UDP (avoiding TCP handshake overhead) with optional Confirmable (CON) message reliability and DTLS security.',
    conceptSummary: 'CoAP = RESTful binary Request/Response over UDP (port 5683, DTLS); MQTT = Broker Pub/Sub over TCP (port 1883, TLS).',
    example: 'A gateway sends a compact CoAP `GET coap://sensor1/temp` UDP packet to query a battery-powered sensor.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'CoAP vs MQTT',
  });

  add(SUB_IOT, {
    questionText: 'Which wireless IoT protocol is based on the IEEE 802.15.4 standard, operates at low power with low data rates (up to 250 kbps), and natively supports self-healing MESH networking for smart home automation?',
    correctText: 'ZigBee',
    distractors: [
      { text: 'Wi-Fi (IEEE 802.11)', whyWrong: 'Wi-Fi provides high bandwidth at high power consumption and uses IEEE 802.11, NOT IEEE 802.15.4.' },
      { text: 'LoRaWAN', whyWrong: 'LoRaWAN uses sub-GHz star-of-stars long-range (km) chirp spread spectrum, NOT IEEE 802.15.4 short-range mesh.' },
      { text: 'NFC (Near Field Communication)', whyWrong: 'NFC works only at ultra-short range (< 4–10 cm) for point-to-point taps, not multi-hop mesh networks.' },
    ],
    explanation: 'ZigBee builds a low-power, low-cost mesh network stack on top of IEEE 802.15.4 (mostly 2.4 GHz, 10–100 m per hop, up to 250 kbps). Because mains-powered devices (smart bulbs/plugs) act as mesh routers, battery-powered ZigBee sensors can run for years on a coin cell.',
    conceptSummary: 'ZigBee = IEEE 802.15.4, low-power, 250 kbps, self-healing mesh topology (smart home bulbs/locks/sensors).',
    example: 'Philips Hue smart lighting ecosystems widely use ZigBee mesh networking.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'ZigBee (IEEE 802.15.4)',
  });

  add(SUB_IOT, {
    questionText: 'A smart agriculture deployment needs battery-powered soil sensors spread across 10 kilometers of farmland transmitting only a few bytes of data per hour on a 5-year battery life. Which wireless technology is BEST suited?',
    correctText: 'LoRaWAN (Long Range Wide Area Network — LPWAN)',
    distractors: [
      { text: 'Bluetooth Low Energy (BLE)', whyWrong: 'BLE has a short range (~10–100 m), far short of 10 kilometers.' },
      { text: 'Wi-Fi (IEEE 802.11ac)', whyWrong: 'Wi-Fi covers ~50–100 m and drains small batteries within days.' },
      { text: 'NFC', whyWrong: 'NFC has a range of less than 10 centimeters.' },
    ],
    explanation: 'LPWAN (Low-Power Wide-Area Network) technologies like LoRaWAN and NB-IoT trade high throughput for ultra-long range (5–15 km in rural areas) and multi-year battery life using unlicensed sub-GHz bands (e.g., 865–867 MHz in India).',
    conceptSummary: 'LoRaWAN (LPWAN) = multi-kilometer range + very low data rate + multi-year battery life (smart farms, metering, smart cities).',
    example: 'A single LoRaWAN gateway on a village tower can collect hourly moisture readings from thousands of fields kilometers away.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'LoRaWAN and LPWAN',
  });

  add(SUB_IOT, {
    questionText: 'What is the primary distinction between Passive RFID tags and Active RFID tags, and how does RFID differ from traditional optical barcodes?',
    correctText: 'Passive RFID tags have NO internal battery (harvesting RF energy from the reader, shorter range), whereas Active RFID tags have an internal battery (longer range); unlike barcodes, RFID does NOT require direct line-of-sight.',
    distractors: [
      { text: 'Passive RFID tags require direct optical laser line-of-sight just like barcodes.', whyWrong: 'RFID uses radio waves that penetrate cardboard, plastic, and fabric without line-of-sight, and can scan dozens of items simultaneously!' },
      { text: 'Active RFID tags have no battery, whereas Passive RFID tags have rechargeable lithium batteries.', whyWrong: 'This swaps Active (has battery) and Passive (no battery, powered by reader’s RF field).' },
      { text: 'RFID works only over 5G cellular towers.', whyWrong: 'RFID uses short/medium-range inductive or UHF radio readers (e.g., FASTag toll plazas).' },
    ],
    explanation: 'Passive RFID tags (like India’s NHAI FASTag stickers and library anti-theft tags) have no battery — the reader’s RF wave powers their microchip to reflect back an ID. Active RFID tags carry a battery to broadcast across tens of meters. Both read without line-of-sight.',
    conceptSummary: 'RFID = non-line-of-sight radio ID; Passive = no battery (cheaper, shorter range, e.g., FASTag); Active = battery-powered (longer range).',
    example: 'FASTag uses Passive UHF RFID stickers on vehicle windshields for automated toll collection.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'RFID Passive vs Active',
  });

  add(SUB_IOT, {
    questionText: 'What is the fundamental architectural difference between an Arduino Uno and a Raspberry Pi in IoT prototyping?',
    correctText: 'Arduino Uno is a MICROCONTROLLER board (no OS, runs one bare-metal C/C++ loop directly on hardware with built-in Analog ADC pins), whereas Raspberry Pi is a Single-Board Computer / MICROPROCESSOR (runs a full OS like Linux, supports Python, HDMI, Wi-Fi, multitasking).',
    distractors: [
      { text: 'Arduino Uno runs Windows 11 and Linux, whereas Raspberry Pi has no operating system.', whyWrong: 'This reverses them! Raspberry Pi runs full Linux (Raspberry Pi OS), while Arduino Uno runs bare-metal microcontroller firmware with no OS.' },
      { text: 'Raspberry Pi has built-in analog input pins (ADC), whereas Arduino Uno has only digital pins.', whyWrong: 'Arduino Uno has 6 built-in 10-bit Analog-to-Digital Converter (ADC) pins (`A0`–`A5`), whereas standard Raspberry Pi GPIO pins are DIGITAL-only (requiring an external ADC like MCP3008 for analog sensors)!' },
      { text: 'Neither Arduino nor Raspberry Pi has GPIO pins.', whyWrong: 'Both expose General-Purpose Input/Output (GPIO) pins for connecting sensors and actuators.' },
    ],
    explanation: 'Arduino Uno (ATmega328P microcontroller, 16 MHz, 2 KB SRAM) excels at deterministic real-time sensor reading and PWM motor control with ultra-low power. Raspberry Pi (quad-core ARM microprocessor, gigabytes of RAM, Linux OS) excels at IoT gateways, cameras, web servers, databases, and Python/ML processing.',
    conceptSummary: 'Arduino = Microcontroller (no OS, real-time, built-in ADC, C/C++); Raspberry Pi = Single-Board Computer (Linux OS, Python, networking, digital GPIO).',
    example: 'Use Arduino for a battery-powered ultrasonic distance controller; use Raspberry Pi for an AI security camera gateway.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Arduino vs Raspberry Pi',
  });

  add(SUB_IOT, {
    questionText: 'What is the difference between the Internet of Things (IoT) and the Web of Things (WoT) as defined in NCERT Class 11?',
    correctText: 'IoT connects physical smart devices across diverse proprietary/network protocols, whereas WoT integrates those IoT devices directly into the World Wide Web using standard web protocols (HTTP, REST APIs, URLs, JSON) so they can be accessed uniformly through web browsers.',
    distractors: [
      { text: 'WoT works completely offline without IP networks, whereas IoT requires HTML5.', whyWrong: 'WoT builds directly ON TOP of web/IP standards (HTTP/WebSockets/REST) to unify heterogeneous IoT ecosystems.' },
      { text: 'IoT connects only desktop web browsers, whereas WoT connects only Ethernet switches.', whyWrong: 'IoT connects physical smart objects ("things"); WoT exposes them as standard web resources.' },
      { text: 'IoT and WoT are unrelated fields with zero overlap.', whyWrong: 'WoT is an application-layer evolution of IoT that eliminates separate vendor-specific mobile apps.' },
    ],
    explanation: 'According to NCERT Class 11 Emerging Trends, IoT allows interacting with smart objects, often requiring a separate app for each vendor’s device. Web of Things (WoT) uses existing open web standards (URLs, HTTP/REST, JSON) to create one unified web interface to control and connect all smart devices seamlessly.',
    conceptSummary: 'IoT = connected physical devices; WoT = exposing IoT devices via unified open Web standards (HTTP/REST/URLs).',
    example: 'Controlling smart lights, AC, and door locks from a single standard web URL/API instead of three proprietary vendor apps.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'IoT vs Web of Things (WoT)',
  });

  add(SUB_IOT, {
    questionText: 'What is the purpose of 6LoWPAN in IoT networking?',
    correctText: 'It enables IPv6 packets to be compressed and transmitted directly over low-power, low-bandwidth IEEE 802.15.4 wireless personal area networks.',
    distractors: [
      { text: 'It replaces IPv6 with 16-bit IPv4 addresses across all smart devices.', whyWrong: '6LoWPAN specifically stands for "IPv6 over Low-Power Wireless Personal Area Networks" — using IPv6’s massive address space!' },
      { text: 'It is a 6-gigahertz fiber-optic cabling standard for data centers.', whyWrong: '6LoWPAN targets tiny wireless IEEE 802.15.4 sensor nodes, not fiber data centers.' },
      { text: 'It is a 6-layer encryption cipher replacing AES.', whyWrong: '6LoWPAN is an adaptation/header-compression layer between IPv6 and IEEE 802.15.4.' },
    ],
    explanation: 'Standard IPv6 headers (40 bytes) and MTU (1280 bytes) are too large for IEEE 802.15.4’s tiny 127-byte frames. 6LoWPAN acts as an adaptation layer performing header compression and fragmentation so billions of tiny IoT sensors can each have a native end-to-end IPv6 address.',
    conceptSummary: '6LoWPAN = IPv6 header compression + fragmentation over IEEE 802.15.4 low-power sensor networks.',
    example: 'The Thread smart-home protocol runs on 6LoWPAN + IEEE 802.15.4.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: '6LoWPAN Protocol',
  });

  add(SUB_IOT, {
    questionText: 'Why are Edge Computing and Fog Computing increasingly deployed alongside Cloud Computing in IoT architectures?',
    correctText: 'They process time-critical sensor data locally on the device (Edge) or nearby local gateway/LAN nodes (Fog), drastically reducing latency, backhaul bandwidth consumption, and cloud dependence.',
    distractors: [
      { text: 'Because Edge Computing always stores more petabytes of historical data than Cloud data centers.', whyWrong: 'Cloud data centers hold massive long-term historical storage; Edge/Fog handle immediate local low-latency filtering and actuation.' },
      { text: 'Because Cloud servers cannot receive data from TCP/IP networks.', whyWrong: 'Cloud servers routinely receive IoT data, but round-trip internet latency is too slow for real-time safety decisions (e.g., autonomous braking).' },
      { text: 'Fog Computing refers to deploying IoT weather sensors specifically during winter fog.', whyWrong: 'Coined by Cisco, "Fog" Computing refers to compute nodes sitting between the "ground" (Edge devices) and the "Cloud" (data centers).' },
    ],
    explanation: '• Edge Computing: processing right on/beside the IoT device (e.g., on-board camera detecting a pedestrian in milliseconds).\n• Fog Computing: intermediate compute/storage at local gateways/routers (LAN level).\n• Cloud Computing: centralized massive storage and deep batch analytics.\nTogether they minimize latency and send only summarized/relevant events to the cloud.',
    conceptSummary: 'Edge (on device) -> Fog (local gateway/LAN) -> Cloud (remote data center): lower latency and bandwidth at the edge.',
    example: 'An autonomous car’s emergency braking runs at the Edge (< 10 ms), never waiting for a round trip to a remote Cloud server!',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Edge, Fog, and Cloud Computing',
  });

  add(SUB_IOT, {
    questionText: 'Match the three Cloud Computing service models (NCERT Class 11) — IaaS, PaaS, and SaaS — with their correct real-world examples:',
    correctText: 'IaaS: Amazon EC2 / virtual machines & storage; PaaS: Google App Engine / Heroku (managed runtime for developers); SaaS: Gmail / Google Docs / Microsoft 365 (ready-to-use end-user apps).',
    distractors: [
      { text: 'IaaS: Gmail; PaaS: Amazon EC2; SaaS: Google App Engine', whyWrong: 'Gmail is ready-to-use software for end users (SaaS), EC2 provides raw virtual infrastructure (IaaS), and App Engine provides a developer platform (PaaS).' },
      { text: 'IaaS: Google Docs; PaaS: Dropbox; SaaS: AWS S3', whyWrong: 'Google Docs and Dropbox are SaaS; AWS S3 raw object storage is IaaS.' },
      { text: 'IaaS, PaaS, and SaaS all give the end user root access to physical server hardware.', whyWrong: 'Users rent virtualized resources; SaaS hides infrastructure and OS completely, PaaS hides OS/servers, and IaaS gives VM/OS control.' },
    ],
    explanation: 'NCERT Class 11 Cloud Services:\n• IaaS (Infrastructure as a Service): rents virtual servers, storage, networks (user manages OS & apps — AWS EC2, Azure VMs).\n• PaaS (Platform as a Service): provides managed OS, runtime, DB so developers deploy code directly (Google App Engine, Render, Heroku).\n• SaaS (Software as a Service): complete cloud-hosted software accessed via browser (Gmail, Google Docs, Salesforce).',
    conceptSummary: 'IaaS = virtual hardware/VMs; PaaS = managed app deployment platform; SaaS = ready-to-use cloud software.',
    example: 'Increasing abstraction from IaaS -> PaaS -> SaaS means less infrastructure management for the user.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Cloud Computing Models (IaaS/PaaS/SaaS)',
  });

  add(SUB_IOT, {
    questionText: 'In NCERT Class 11 Emerging Trends, what are the 5 Vs that characterize Big Data?',
    correctText: 'Volume, Velocity, Variety, Veracity, and Value',
    distractors: [
      { text: 'Volume, Voltage, Version, Vector, and Visibility', whyWrong: 'Voltage, Version, and Vector are not Big Data characteristics.' },
      { text: 'Velocity, Virtualization, Verification, Video, and Voice', whyWrong: 'The canonical NCERT 5 Vs are Volume, Velocity, Variety, Veracity, and Value.' },
      { text: 'Volume, Variety, Validation, VPN, and Bandwidth', whyWrong: 'Bandwidth and VPN are networking terms, not the 5 Vs of Big Data.' },
    ],
    explanation: 'NCERT Class 11 Chapter 3 defines Big Data by 5 Vs:\n1. Volume: enormous scale (terabytes to zettabytes).\n2. Velocity: high speed of generation and streaming.\n3. Variety: structured, semi-structured (JSON/XML), and unstructured (video/text/sensor logs).\n4. Veracity: trustworthiness, noise, and accuracy of data.\n5. Value: actionable business/scientific insight extracted from the data.',
    conceptSummary: 'Big Data 5 Vs: Volume (size), Velocity (speed), Variety (formats), Veracity (trustworthiness), Value (useful insight).',
    example: 'Social media streams generate massive Volume at real-time Velocity in text/image/video Variety with mixed Veracity.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Big Data 5 Vs',
  });

  add(SUB_IOT, {
    questionText: 'In Big Data’s 5 Vs, which "V" specifically refers to the trustworthiness, consistency, and absence of noise or anomalies in collected data?',
    correctText: 'Veracity',
    distractors: [
      { text: 'Velocity', whyWrong: 'Velocity refers to the rate/speed at which data is generated and processed.' },
      { text: 'Variety', whyWrong: 'Variety refers to diverse data formats (structured tables, JSON, audio, video, images).' },
      { text: 'Volume', whyWrong: 'Volume refers strictly to the massive physical quantity/size of data.' },
    ],
    explanation: 'Veracity measures data quality, reliability, and accuracy — noisy IoT sensors, fake social-media posts, and missing fields lower veracity and require data cleaning before analytics.',
    conceptSummary: 'Veracity = trustworthiness and quality of Big Data (filtering noise, bias, and inaccuracies).',
    example: 'A faulty weather sensor reporting 200°C introduces a Veracity issue into a climate dataset.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Big Data Veracity',
  });

  add(SUB_IOT, {
    questionText: 'How does Blockchain technology (NCERT Class 11 Emerging Trends) guarantee tamper-evidence and immutability without relying on a single central authority?',
    correctText: 'Every block stores the cryptographic hash of the PREVIOUS block in a distributed ledger replicated across all peer nodes, and new blocks require network consensus — so altering any past block invalidates every subsequent hash across the network.',
    distractors: [
      { text: 'It stores all transactions in one single password-protected Excel file on a bank’s server.', whyWrong: 'Blockchain is specifically DECENTRALIZED and replicated across peer nodes rather than stored on one central server.' },
      { text: 'It permanently deletes all historical transaction blocks after 24 hours.', whyWrong: 'Blockchain is an append-only ledger preserving the complete immutable history from the genesis block onward.' },
      { text: 'It encrypts every block using Caesar shift cipher so only one admin can edit past rows.', whyWrong: 'Blockchain uses strong cryptographic hashes (e.g., SHA-256) and forbids silent editing of confirmed blocks by anyone.' },
    ],
    explanation: 'In a Blockchain, transactions are grouped into blocks linked chronologically via cryptographic hashes (`Block_N` contains `Hash(Block_{N-1})`). Replicated across all participating nodes, any attempt to tamper with an old block breaks the hash chain and is immediately rejected by the network’s consensus mechanism (e.g., Proof of Work or Proof of Stake).',
    conceptSummary: 'Blockchain = decentralized distributed ledger + cryptographic hash chain (`prev_hash`) + consensus -> tamper-evident immutability.',
    example: 'Beyond cryptocurrencies, India explores Blockchain for tamper-proof land registry records, academic certificates, and supply-chain tracking.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Blockchain Fundamentals',
  });

  add(SUB_IOT, {
    questionText: 'In NCERT Class 11 Emerging Trends, what distinguishes Grid Computing from Cloud Computing, and what are the two types of Grids?',
    correctText: 'Grid Computing pools geographically dispersed heterogeneous computers into a virtual supercomputer to collaboratively solve one large scientific/data task (Data Grid & Processor/CPU Grid); Cloud Computing provides on-demand elastic virtualized services from centralized data centers.',
    distractors: [
      { text: 'Grid Computing is used only for billing electricity meters, whereas Cloud Computing is used only for weather forecasts.', whyWrong: 'Computational/Data Grids pool networked computers (like CERN’s LHC Grid); electrical power distribution is a Smart Grid.' },
      { text: 'Grid Computing requires all computers to be physically inside one single room.', whyWrong: 'A defining feature of Grid Computing is geographically distributed, loosely coupled heterogeneous machines cooperating via middleware (e.g., Globus Toolkit).' },
      { text: 'Cloud Computing cannot be accessed over the internet, whereas Grid Computing can.', whyWrong: 'Cloud Computing is specifically delivered on demand over the internet.' },
    ],
    explanation: 'NCERT Class 11 defines Grid Computing as a computer network of geographically dispersed and heterogeneous computational resources forming a virtual supercomputer with two types: (1) Data Grid (managing large distributed data) and (2) CPU/Processor Grid (dividing heavy compute tasks across many nodes simultaneously).',
    conceptSummary: 'Grid Computing = distributed heterogeneous nodes forming a virtual supercomputer (Data Grid & Processor Grid).',
    example: 'CERN’s Worldwide LHC Computing Grid distributes petabytes of particle-physics data across 170+ computing centers worldwide.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Grid Computing vs Cloud Computing',
  });

  add(SUB_IOT, {
    questionText: 'In Bluetooth Low Energy (BLE, introduced in Bluetooth 4.0) vs Classic Bluetooth, why is BLE heavily preferred for IoT fitness trackers, smartwatches, and beacons?',
    correctText: 'BLE keeps its radio in deep sleep most of the time and wakes briefly to transmit small packets, achieving dramatically lower power consumption (months/years on a coin-cell battery) compared to Classic Bluetooth’s continuous audio streaming.',
    distractors: [
      { text: 'BLE transmits over 20 kilometers, whereas Classic Bluetooth covers only 1 meter.', whyWrong: 'Both BLE and Classic Bluetooth are short-range (~10–100 m); BLE optimizes power, not multi-kilometer range.' },
      { text: 'BLE provides 100× higher audio streaming bandwidth than Classic Bluetooth.', whyWrong: 'BLE trades lower data throughput for ultra-low energy consumption.' },
      { text: 'BLE operates only over wired Ethernet cables.', whyWrong: 'BLE is a 2.4 GHz wireless personal-area radio standard.' },
    ],
    explanation: 'Classic Bluetooth was designed for continuous high-throughput streaming (wireless headphones/audio), draining small batteries quickly. BLE optimizes periodic short bursts of sensor telemetry (heart rate, step count, proximity beacons), allowing tiny devices to last months on a button battery.',
    conceptSummary: 'BLE (2.4 GHz) = short-range, ultra-low power, intermittent small telemetry packets (wearables, smart locks, beacons).',
    example: 'A BLE smart heart-rate band wakes for milliseconds each second to send a 4-byte reading and sleeps 99% of the time.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Bluetooth Low Energy (BLE)',
  });

  add(SUB_IOT, {
    questionText: 'What is the maximum typical operating range of NFC (Near Field Communication), and why is that very short range actually a SECURITY advantage for contactless payments?',
    correctText: 'Approximately 4–10 cm; requiring intentional physical proximity makes remote eavesdropping or accidental distant transactions extremely difficult.',
    distractors: [
      { text: 'Approximately 100 meters; allowing payment from the parking lot.', whyWrong: '100 m is Wi-Fi/ZigBee range; NFC operates at 13.56 MHz strictly within a few centimeters.' },
      { text: 'Approximately 10 kilometers; matching LoRaWAN.', whyWrong: 'NFC requires tapping or holding devices within ~4 cm.' },
      { text: 'Approximately 10 meters; matching Classic Bluetooth.', whyWrong: 'NFC is deliberately limited to < 4–10 cm via inductive magnetic coupling.' },
    ],
    explanation: 'NFC (13.56 MHz, subset of HF RFID) uses close-range magnetic induction (~4 cm typical). Because users must deliberately tap their card or smartphone against the terminal, it minimizes unintended reads and long-range interception.',
    conceptSummary: 'NFC = 13.56 MHz, < 4–10 cm tap range — ideal for contactless metro cards, UPI/card tap-to-pay, and access badges.',
    example: 'Tapping a contactless Metro Smart Card or Google Pay phone against a turnstile reader uses NFC.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'NFC Range and Security',
  });

  add(SUB_IOT, {
    questionText: 'What is the role of an "IoT Gateway" positioned between local sensor nodes (e.g., ZigBee/BLE devices) and the Internet / Cloud?',
    correctText: 'It performs protocol translation (e.g., ZigBee/BLE to Wi-Fi/Ethernet/MQTT), local data aggregation/filtering (Fog computing), and security/TLS encryption before forwarding data to the cloud.',
    distractors: [
      { text: 'It physically manufactures semiconductor sensor chips.', whyWrong: 'An IoT Gateway is a network/compute bridge device, not a manufacturing tool.' },
      { text: 'It replaces the need for sensors inside an IoT system.', whyWrong: 'Sensors still capture physical data; the gateway bridges them safely to IP networks and the cloud.' },
      { text: 'It slows down sensor communication intentionally to save cloud bills.', whyWrong: 'Gateways reduce backhaul traffic by filtering/aggregating locally, improving responsiveness rather than slowing it down.' },
    ],
    explanation: 'Many ultra-low-power sensors (ZigBee, BLE, LoRa) cannot speak native TCP/IP or TLS directly. An IoT Gateway bridges non-IP sensor networks to the Internet, translates protocols, caches/filters noisy data locally, and enforces authentication and TLS encryption.',
    conceptSummary: 'IoT Gateway = protocol translation + local aggregation/preprocessing + security bridge between sensors and Cloud.',
    example: 'A smart home hub bridges battery-powered ZigBee door sensors to your home Wi-Fi router and cloud app.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'IoT Gateway Functions',
  });

  add(SUB_IOT, {
    questionText: 'In Robotics (NCERT Class 11 Emerging Trends), what are the three essential subsystems of an autonomous robot, and what does "Degrees of Freedom (DoF)" measure?',
    correctText: 'Sensors (perception), Controller/Processor (decision making), and Actuators/End Effectors (action); Degrees of Freedom measures the number of independent axes of movement/joints the robot can control.',
    distractors: [
      { text: 'Monitor, Printer, and Scanner; Degrees of Freedom measures room temperature in Celsius.', whyWrong: 'Degrees of Freedom is a mechanical kinematics count of independent joints/axes, not temperature!' },
      { text: 'Only mechanical gears with no sensors; Degrees of Freedom measures battery voltage.', whyWrong: 'Autonomous robots rely on sensors, controllers, and actuators; DoF counts independent motion axes.' },
      { text: 'Compiler, Linker, and Loader; Degrees of Freedom measures network speed.', whyWrong: 'Those are system software tools, not robotic hardware subsystems.' },
    ],
    explanation: 'A robot integrates Sensors (LiDAR, cameras, encoders), a Controller (microcontroller/AI planner), and Actuators + End Effectors (grippers, welding torches, wheels). Degrees of Freedom (DoF) equals the number of independent translational/rotational joints (a 6-DoF robotic arm can reach any 3D position and orientation!).',
    conceptSummary: 'Robot = Sensors + Controller + Actuators/End Effectors; DoF = number of independent motion axes.',
    example: 'Industrial welding arms typically have 6 DoF (3 for 3D position X/Y/Z + 3 for orientation Roll/Pitch/Yaw).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Robotics Subsystems and DoF',
  });

  add(SUB_IOT, {
    questionText: 'In Cloud Deployment Models, what distinguishes a "Hybrid Cloud" from a "Public Cloud" and a "Private Cloud"?',
    correctText: 'A Hybrid Cloud combines both Private Cloud (dedicated to one organization for sensitive workloads) and Public Cloud (shared third-party infrastructure like AWS/Azure) with seamless orchestration and data portability between them.',
    distractors: [
      { text: 'A Hybrid Cloud runs exclusively without electricity using solar panels.', whyWrong: 'Cloud deployment models classify ownership and access boundaries (Public, Private, Hybrid, Community), not power sources.' },
      { text: 'A Private Cloud is always free and open to the general public.', whyWrong: 'A Private Cloud is exclusively dedicated to a single organization for maximum control and compliance.' },
      { text: 'A Public Cloud cannot host web applications.', whyWrong: 'Public Clouds (AWS, GCP, Azure) host the vast majority of modern web applications.' },
    ],
    explanation: 'Cloud deployment models:\n• Public Cloud: shared multi-tenant infrastructure owned by a provider (AWS, GCP, Azure).\n• Private Cloud: dedicated exclusively to one organization (on-premise or hosted).\n• Hybrid Cloud: integrates Private + Public (e.g., keeping sensitive banking records on Private while bursting seasonal peak web traffic to Public).\n• Community Cloud: shared by organizations with common compliance needs (e.g., government/healthcare).',
    conceptSummary: 'Public (shared) vs Private (single org) vs Hybrid (Private + Public integrated) vs Community (shared-mission group).',
    example: 'A hospital stores confidential patient EHRs on its Private Cloud while running public appointment portals on a Public Cloud.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Cloud Deployment Models',
  });

  add(SUB_IOT, {
    questionText: 'Which famous 2016 IoT botnet infected hundreds of thousands of poorly secured IP cameras and home routers using factory-default Telnet/SSH credentials to launch massive DDoS attacks?',
    correctText: 'Mirai botnet',
    distractors: [
      { text: 'WannaCry ransomware', whyWrong: 'WannaCry (2017) exploited Windows SMBv1 (`EternalBlue`), NOT default-password IoT cameras.' },
      { text: 'Morris Worm', whyWrong: 'The Morris Worm (1988) targeted early UNIX servers long before consumer IoT existed.' },
      { text: 'ILOVEYOU virus', whyWrong: 'ILOVEYOU (2000) spread via Windows email VBScript attachments, not IoT devices.' },
    ],
    explanation: 'The Mirai malware scanned the internet for Linux-based IoT devices (CCTV cameras, DVRs, routers) with open Telnet ports and hardcoded default username/password pairs (like `admin/admin`), turning them into a record-breaking DDoS botnet (taking down Dyn DNS). It highlights why changing default credentials and disabling unused ports are critical in IoT security.',
    conceptSummary: 'Mirai botnet hijacked IoT cameras/routers via factory-default credentials to launch massive DDoS attacks.',
    example: 'IoT security best practices: unique strong credentials, signed OTA firmware updates, TLS encryption, and network segmentation (VLANs).',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'IoT Security and Mirai Botnet',
  });

  add(SUB_IOT, {
    questionText: 'In IoT sensor applications, which sensor is used to measure distance to an obstacle by emitting 40 kHz sound pulses and timing the returning echo (commonly paired with Arduino)?',
    correctText: 'Ultrasonic Sensor (e.g., HC-SR04)',
    distractors: [
      { text: 'DHT11 / DHT22 Sensor', whyWrong: 'DHT11/DHT22 measure ambient Temperature and Relative Humidity, not distance.' },
      { text: 'LDR (Light Dependent Resistor)', whyWrong: 'An LDR changes electrical resistance based on ambient light intensity (lux), not ultrasonic echo distance.' },
      { text: 'MQ-2 Gas Sensor', whyWrong: 'MQ-2 detects combustible gases and smoke (LPG, methane, CO), not obstacle distance.' },
    ],
    explanation: 'An Ultrasonic sensor (like HC-SR04) transmits a high-frequency acoustic pulse (`Trig` pin) and measures round-trip echo travel time (`Echo` pin). Distance = `(time × speed_of_sound) / 2` (dividing by 2 for one-way distance).',
    conceptSummary: 'Ultrasonic (HC-SR04) = distance via sound echo; DHT11 = temp/humidity; PIR = passive infrared human motion; LDR = light; MQ-2 = gas/smoke.',
    example: 'Used in smart parking slot detectors, water-tank level monitors, and obstacle-avoiding robots.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Common IoT Sensors',
  });

  add(SUB_IOT, {
    questionText: 'In a Smart Grid (IoT-enabled electrical power grid), what makes it fundamentally "smarter" than a conventional power grid?',
    correctText: 'Two-way digital communication and power flow between utilities and smart meters, enabling real-time outage detection, dynamic demand-response pricing, and integration of distributed renewables (rooftop solar).',
    distractors: [
      { text: 'It eliminates copper power cables completely and transmits electricity over Wi-Fi.', whyWrong: 'Smart Grids still distribute power over physical transmission lines; the "smart" layer is bidirectional IoT telemetry and control.' },
      { text: 'It allows only one-way power delivery from coal plants with manual monthly meter reading.', whyWrong: 'One-way flow + manual meter reading describes a TRADITIONAL grid, not a Smart Grid.' },
      { text: 'It removes all circuit breakers from substations.', whyWrong: 'Smart Grids use automated smart reclosers and sensors for self-healing fault isolation.' },
    ],
    explanation: 'Smart Grids deploy IoT smart meters, phasor measurement units, and automated substation switches to support bidirectional energy flow (consumers with rooftop solar become "prosumers") and bidirectional real-time data flow for load balancing and rapid fault restoration.',
    conceptSummary: 'Smart Grid = two-way electricity + two-way real-time IoT communication (smart meters, renewables, automated fault recovery).',
    example: 'Automated smart meters report outages instantly to the control center without waiting for customers to phone in.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_N11,
    priority: 'Low',
    conceptTag: 'Smart Grid IoT',
  });

  add(SUB_IOT, {
    questionText: 'In MQTT Publish/Subscribe messaging, what is the exact difference between QoS 0, QoS 1, and QoS 2?',
    correctText: 'QoS 0 = At most once (fire-and-forget, no ACK); QoS 1 = At least once (acknowledged, duplicates possible); QoS 2 = Exactly once (4-step handshake, guaranteed no loss and no duplicates).',
    distractors: [
      { text: 'QoS 0 guarantees exact delivery with zero duplicates, whereas QoS 2 drops packets freely.', whyWrong: 'This reverses the reliability order: QoS 0 is lowest reliability/overhead, QoS 2 is highest reliability/overhead.' },
      { text: 'QoS 0, 1, and 2 refer to Wi-Fi antenna voltage levels.', whyWrong: 'MQTT QoS levels define application-layer message delivery guarantees between client and broker.' },
      { text: 'QoS 1 uses UDP while QoS 2 uses Bluetooth.', whyWrong: 'All three MQTT QoS levels run over the same TCP connection.' },
    ],
    explanation: 'MQTT lets each message pick the right reliability-vs-overhead trade-off: QoS 0 for frequent non-critical telemetry (e.g., 1-second room temperature), QoS 1 for important logs where idempotent duplicates are tolerable, and QoS 2 for billing/critical commands where duplicates must never occur.',
    conceptSummary: 'MQTT QoS: 0 = at most once; 1 = at least once (PUBACK); 2 = exactly once (PUBREC/PUBREL/PUBCOMP).',
    example: 'Sending a smart-meter billing total uses QoS 2 so the customer is never double-charged.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'MQTT QoS Levels',
  });

  // =========================================================================
  // SUBCHAPTER 4: Theory of Computation & Compiler Basics (40 Qs: Q161 - Q200)
  // =========================================================================

  add(SUB_TOC, {
    questionText: 'For a binary alphabet $\\Sigma = \\{0, 1\\}$, how many distinct strings of length AT MOST 3 (including the empty string $\\varepsilon$) exist in $\\Sigma^*$, and how does $\\Sigma^+$ differ from $\\Sigma^*$?',
    correctText: '15 strings of length $\\le 3$ ($2^0 + 2^1 + 2^2 + 2^3 = 1 + 2 + 4 + 8 = 15$); Kleene Plus $\\Sigma^+ = \\Sigma^* - \\{\\varepsilon\\}$ excludes the empty string $\\varepsilon$.',
    distractors: [
      { text: '8 strings of length $\\le 3$; $\\Sigma^+$ includes $\\varepsilon$ while $\\Sigma^*$ excludes $\\varepsilon$.', whyWrong: '8 is ONLY strings of EXACT length 3 ($2^3$), and it is $\\Sigma^*$ (Kleene Star) that includes $\\varepsilon$, while $\\Sigma^+$ excludes $\\varepsilon$!' },
      { text: '14 strings of length $\\le 3$; $\\Sigma^+$ and $\\Sigma^*$ are identical.', whyWrong: '14 excludes $\\varepsilon$ (which is length 0, included in $\\Sigma^*$), and $\\Sigma^* = \\Sigma^+ \\cup \\{\\varepsilon\\}$.' },
      { text: '16 strings of length $\\le 3$; $\\Sigma^+$ contains only strings of length $\\ge 2$.', whyWrong: '$1 + 2 + 4 + 8 = 15$ (not 16), and $\\Sigma^+$ contains all strings of length $\\ge 1$.' },
    ],
    explanation: 'For $|\\Sigma| = k$, the number of strings of exact length $n$ is $k^n$. With $k = 2$: length 0 has $2^0 = 1$ ($\\varepsilon$), length 1 has $2$, length 2 has $4$, length 3 has $8$; sum = $1 + 2 + 4 + 8 = 15$. Kleene Star $\\Sigma^* = \\bigcup_{i=0}^{\\infty} \\Sigma^i$ includes $\\varepsilon$; Kleene Plus $\\Sigma^+ = \\bigcup_{i=1}^{\\infty} \\Sigma^i = \\Sigma^* \\setminus \\{\\varepsilon\\}$.',
    conceptSummary: '$|\\Sigma^n| = |\\Sigma|^n$; $\\Sigma^*$ includes $\\varepsilon$ (length $\\ge 0$); $\\Sigma^+$ excludes $\\varepsilon$ (length $\\ge 1$).',
    example: 'For $\\Sigma = \\{a\\}$: $\\Sigma^* = \\{\\varepsilon, a, aa, aaa, \\dots\\}$ and $\\Sigma^+ = \\{a, aa, aaa, \\dots\\}$.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Kleene Star vs Kleene Plus',
  });

  add(SUB_TOC, {
    questionText: 'Which option gives the EXACT complete mapping of the Chomsky Hierarchy (Types 3, 2, 1, and 0) to their Language Classes and Recognizing Automata?',
    correctText: 'Type 3: Regular -> Finite Automaton (FA); Type 2: Context-Free -> Pushdown Automaton (PDA); Type 1: Context-Sensitive -> Linear Bounded Automaton (LBA); Type 0: Recursively Enumerable -> Turing Machine (TM).',
    distractors: [
      { text: 'Type 0: Regular -> FA; Type 1: Context-Free -> PDA; Type 2: Context-Sensitive -> LBA; Type 3: Unrestricted -> TM.', whyWrong: 'This completely REVERSES the numbering! Type 3 is the most restrictive (Regular), and Type 0 is the most general (Unrestricted / RE)!' },
      { text: 'Type 3: Regular -> PDA; Type 2: Context-Free -> FA; Type 1: Context-Sensitive -> TM; Type 0: RE -> LBA.', whyWrong: 'This swaps FA with PDA and LBA with TM.' },
      { text: 'Type 3: Context-Free -> LBA; Type 2: Regular -> FA; Type 1: Unrestricted -> TM; Type 0: Context-Sensitive -> PDA.', whyWrong: 'All four pairings are scrambled.' },
    ],
    explanation: 'Noam Chomsky’s hierarchy (with strict inclusion $\\text{Type 3} \\subset \\text{Type 2} \\subset \\text{Type 1} \\subset \\text{Type 0}$):\n• Type 3 (Regular): $A \\to aB \\mid a$ -> Finite Automaton (DFA/NFA).\n• Type 2 (Context-Free): $A \\to \\gamma$ -> Pushdown Automaton (PDA).\n• Type 1 (Context-Sensitive): $\\alpha A \\beta \\to \\alpha \\gamma \\beta$ ($|\\text{LHS}| \\le |\\text{RHS}|$) -> Linear Bounded Automaton (LBA).\n• Type 0 (Unrestricted / RE): $\\alpha \\to \\beta$ -> Turing Machine (TM).',
    conceptSummary: 'Chomsky Hierarchy: Type 3 (Regular/FA) $\\subset$ Type 2 (CFL/PDA) $\\subset$ Type 1 (CSL/LBA) $\\subset$ Type 0 (RE/TM).',
    example: '`a*b*` is Type 3; `{a^n b^n}` is Type 2; `{a^n b^n c^n}` is Type 1; Halting language is Type 0.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Chomsky Hierarchy',
  });

  add(SUB_TOC, {
    questionText: 'In the formal 5-tuple $(Q, \\Sigma, \\delta, q_0, F)$ of a Deterministic Finite Automaton (DFA) versus a Nondeterministic Finite Automaton (NFA), how does the transition function $\\delta$ differ?',
    correctText: 'For a DFA, $\\delta: Q \\times \\Sigma \\to Q$ (exactly ONE next state per state-symbol pair); for an NFA (without $\\varepsilon$), $\\delta: Q \\times \\Sigma \\to 2^Q$ (a SUBSET of zero, one, or many next states).',
    distractors: [
      { text: 'For a DFA, $\\delta: Q \\times \\Sigma \\to 2^Q$; for an NFA, $\\delta: Q \\times \\Sigma \\to Q$.', whyWrong: 'This reverses DFA and NFA! The powerset $2^Q$ allows nondeterministic branching in an NFA.' },
      { text: 'An NFA can accept strictly more languages than a DFA (including `{a^n b^n}`).', whyWrong: 'Crucial theorem: DFA, NFA, and $\\varepsilon$-NFA are ALL EQUIVALENT in expressive power — they recognize the exact same class of Regular Languages!' },
      { text: 'A DFA is allowed to make $\\varepsilon$-transitions without consuming an input symbol.', whyWrong: 'DFAs NEVER allow $\\varepsilon$-transitions; only $\\varepsilon$-NFAs allow them.' },
    ],
    explanation: 'A DFA has a single deterministic transition for every $(q, a) \\in Q \\times \\Sigma$. An NFA maps $(q, a)$ to any subset in $2^Q$ (possibly $\\emptyset$ or multiple states), and an $\\varepsilon$-NFA maps $Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\to 2^Q$. Despite being more compact, every NFA can be converted into an equivalent DFA via Subset Construction!',
    conceptSummary: 'DFA: $\\delta: Q \\times \\Sigma \\to Q$; NFA: $\\delta: Q \\times \\Sigma \\to 2^Q$; both recognize the EXACT same Regular Languages.',
    example: 'For every $n$-state NFA, Subset Construction produces an equivalent DFA with AT MOST $2^n$ states.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'DFA vs NFA Formal Definition',
  });

  add(SUB_TOC, {
    questionText: 'When converting an $n$-state NFA into an equivalent DFA using the Subset Construction algorithm, what is the MAXIMUM possible number of states in the resulting DFA?',
    correctText: '$2^n$ states',
    distractors: [
      { text: '$n^2$ states', whyWrong: 'Each DFA state corresponds to a SUBSET of the NFA’s $n$ states, and there are $2^n$ possible subsets (the powerset $2^Q$), NOT $n^2$!' },
      { text: '$2n$ states', whyWrong: 'Worst-case blowup is EXPONENTIAL ($2^n$), not linear ($2n$).' },
      { text: '$n!$ states', whyWrong: 'Subsets are unordered combinations ($2^n$), not ordered permutations ($n!$).' },
    ],
    explanation: 'In Subset Construction, each state of the DFA is a subset of $Q$ (the set of $n$ NFA states). Since $|2^Q| = 2^n$, the equivalent DFA has at most $2^n$ states (and this bound is tight — e.g., strings whose $k$-th symbol from the right is `1` need $k+1$ NFA states and $2^k$ DFA states!).',
    conceptSummary: 'NFA ($n$ states) -> Equivalent DFA has at most $2^n$ states via Subset Construction.',
    example: 'For the language of binary strings whose 3rd symbol from the right is `1`: NFA needs 4 states, minimal DFA needs $2^3 = 8$ states!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Subset Construction State Bound',
  });

  add(SUB_TOC, {
    questionText: 'What is the MINIMUM number of states required in a DFA over $\\Sigma = \\{a, b\\}$ that accepts all strings ENDING with `"ab"`?',
    correctText: '3 states',
    distractors: [
      { text: '2 states', whyWrong: '2 states can only track the last 1 symbol; tracking a 2-symbol suffix `"ab"` requires tracking: (0) start/other, (1) just saw `"a"`, (2) just saw `"ab"` (accept) -> 3 states!' },
      { text: '4 states', whyWrong: '4 states is unnecessary — there is no dead state needed because any prefix can still later end in `"ab"`!' },
      { text: '5 states', whyWrong: 'A substring/suffix of length $k = 2$ without a dead state needs $k + 1 = 3$ states.' },
    ],
    explanation: 'Minimal DFA states for ending with `"ab"`:\n• $q_0$ (start): hasn’t matched prefix (`b -> q_0`, `a -> q_1`).\n• $q_1$: last symbol was `a` (`a -> q_1`, `b -> q_2`).\n• $q_2$ (accept): last two symbols were `ab` (`a -> q_1`, `b -> q_0`).\nTotal minimal states = 3.',
    conceptSummary: 'Minimal DFA accepting strings ending in a length-$k$ pattern (like `"ab"`) requires $k + 1$ states (= 3 for `"ab"`).',
    example: 'By contrast, strings STARTING with `"ab"` require $k + 2 = 4$ states (because a dead/trap state is needed for strings starting with `b` or `aa`).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Minimal DFA Numerical',
  });

  add(SUB_TOC, {
    questionText: 'What is the MINIMUM number of states in a DFA over $\\Sigma = \\{0, 1\\}$ that accepts all binary numbers divisible by 5 (leading zeros permitted, empty string optional/0)?',
    correctText: '5 states',
    distractors: [
      { text: '6 states', whyWrong: 'The remainders modulo 5 are `{0, 1, 2, 3, 4}` — exactly 5 equivalence classes (with $q_0$ as both start and accept state)!' },
      { text: '4 states', whyWrong: 'By Myhill-Nerode, each of the 5 remainders `{0, 1, 2, 3, 4}` mod 5 is pairwise distinguishable, so fewer than 5 states is impossible.' },
      { text: '10 states', whyWrong: 'Divisibility by $k$ requires exactly $k$ remainder states (`q_0` through `q_{k-1}`), regardless of base 2 or base 10!' },
    ],
    explanation: 'Reading binary digits left-to-right updates the remainder $r$ as: on `0`, $r\' = (2r) \\bmod 5$; on `1`, $r\' = (2r + 1) \\bmod 5$. The 5 distinct remainders `{0, 1, 2, 3, 4}` yield exactly 5 pairwise-distinguishable Myhill-Nerode states, with $q_0$ accepting.',
    conceptSummary: 'Minimal DFA for binary numbers divisible by $k$ has $k$ states ($q_0, \\dots, q_{k-1}$) with $\\delta(q_r, b) = q_{(2r+b) \\bmod k}$.',
    example: 'For binary `"101"` (5): $q_0 \\xrightarrow{1} q_1 \\xrightarrow{0} q_2 \\xrightarrow{1} q_0$ (Accepted!).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'DFA Divisibility Numerical',
  });

  add(SUB_TOC, {
    questionText: 'What is the MINIMUM number of states in a DFA over $\\Sigma = \\{0, 1\\}$ accepting all strings whose 3rd symbol from the RIGHT is `1`?',
    correctText: '8 states ($2^3$)',
    distractors: [
      { text: '4 states', whyWrong: '4 states is the size of the MINIMAL NFA (which guesses when it is 3 symbols from the end), NOT the DFA! A deterministic DFA MUST remember all $2^3 = 8$ possible last-3-bit windows!' },
      { text: '3 states', whyWrong: '3 states cannot remember 3 bits of history.' },
      { text: '6 states', whyWrong: 'Every distinct 3-bit suffix in `{000, 001, 010, 011, 100, 101, 110, 111}` is pairwise Myhill-Nerode distinguishable -> strictly $2^3 = 8$ states.' },
    ],
    explanation: 'Because a DFA cannot look ahead to know when the input ends, it must remember the exact last 3 bits seen (`000` through `111`). All $2^3 = 8$ 3-bit strings are pairwise distinguishable by Myhill-Nerode, so the minimal DFA has exactly $2^3 = 8$ states (while an NFA needs only $3 + 1 = 4$ states)!',
    conceptSummary: '"$k$-th symbol from the right is `1`" -> NFA needs $k + 1$ states; Minimal DFA needs $2^k$ states!',
    example: 'For $k = 4$ (4th symbol from right is `1`), NFA has 5 states and minimal DFA has $2^4 = 16$ states.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'NFA vs DFA Exponential Separation',
  });

  add(SUB_TOC, {
    questionText: 'What is the MINIMUM number of states in a DFA over $\\Sigma = \\{a, b\\}$ accepting all strings whose LENGTH is divisible by 3?',
    correctText: '3 states',
    distractors: [
      { text: '4 states', whyWrong: 'Length modulo 3 has only 3 remainders (`0, 1, 2`), looping $q_0 \\to q_1 \\to q_2 \\to q_0$ on either `a` or `b`.' },
      { text: '2 states', whyWrong: '2 states can only check even/odd length (divisible by 2).' },
      { text: '6 states', whyWrong: 'Since `a` and `b` both increment length by 1 identically, we do NOT track which symbol appeared — only length mod 3 (3 states).' },
    ],
    explanation: 'Each input symbol (`a` or `b`) advances the length modulo 3 cyclically: $q_0 \\xrightarrow{a,b} q_1 \\xrightarrow{a,b} q_2 \\xrightarrow{a,b} q_0$, with $q_0$ as both start and final state (accepting lengths $0, 3, 6, \\dots$). Minimal states = 3.',
    conceptSummary: 'Minimal DFA for $|w| \\equiv 0 \\pmod{k}$ has exactly $k$ states arranged in a simple cycle.',
    example: 'For `"aba"` (length 3): $q_0 \\to q_1 \\to q_2 \\to q_0$ (Accepted).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'DFA Length Modulo Numerical',
  });

  add(SUB_TOC, {
    questionText: 'What is the key difference between a Moore Machine and a Mealy Machine (Finite State Transducers with Output)?',
    correctText: 'In a Moore Machine, output depends ONLY on the current state (output length for input of length $n$ is $n + 1$); in a Mealy Machine, output depends on BOTH the current state AND current input symbol (output length is $n$).',
    distractors: [
      { text: 'In a Mealy Machine, output depends only on the current state; in a Moore Machine, output depends on state and input.', whyWrong: 'This completely swaps Moore (state-only output) and Mealy (transition/state+input output)!' },
      { text: 'Moore Machines can recognize Context-Free Languages, whereas Mealy Machines recognize only Regular Languages.', whyWrong: 'Both are finite-state transducers with identical computational power (every Moore machine can be converted to an equivalent Mealy machine and vice versa).' },
      { text: 'A Moore Machine always requires fewer states than an equivalent Mealy Machine.', whyWrong: 'A Mealy Machine typically requires FEWER OR EQUAL states than an equivalent Moore Machine because outputs can vary on transitions out of the same state!' },
    ],
    explanation: '• Moore Machine: $\\lambda: Q \\to \\Delta$ (output attached to states; outputs initial state’s symbol even for $\\varepsilon$, so input of length $n$ produces output of length $n + 1$).\n• Mealy Machine: $\\lambda: Q \\times \\Sigma \\to \\Delta$ (output attached to transitions; input of length $n$ produces output of length $n$, and responds one clock cycle faster!).',
    conceptSummary: 'Moore = output on STATE (length $n+1$); Mealy = output on TRANSITION state+input (length $n$, fewer/equal states).',
    example: 'For a 2’s-complement binary transducer, a Mealy machine needs only 2 states whereas Moore needs 3.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Moore vs Mealy Machines',
  });

  add(SUB_TOC, {
    questionText: 'According to the Myhill-Nerode Theorem, what does the number of equivalence classes of the indistinguishability relation $\\equiv_L$ over $\\Sigma^*$ tell us about a language $L$?',
    correctText: '$L$ is Regular IF AND ONLY IF $\\equiv_L$ has a FINITE number of equivalence classes, and that exact number equals the number of states in the UNIQUE minimal DFA for $L$.',
    distractors: [
      { text: 'It gives the number of productions in the Chomsky Normal Form grammar of $L$.', whyWrong: 'Myhill-Nerode characterizes Regular Languages and exact minimal DFA state counts, not CNF grammar size.' },
      { text: 'A language is Regular if $\\equiv_L$ has infinitely many equivalence classes.', whyWrong: 'Infinitely many equivalence classes proves $L$ is NOT Regular (e.g., `{a^n b^n}` has infinitely many classes `{a^0, a^1, a^2, ...}`)!' },
      { text: 'Every regular language has multiple non-isomorphic minimal DFAs with different state counts.', whyWrong: 'The minimal DFA of any regular language is UNIQUE up to state renaming (isomorphism)!' },
    ],
    explanation: 'Two strings $x, y$ are indistinguishable ($x \\equiv_L y$) if for every suffix $z \\in \\Sigma^*$, $xz \\in L \\iff yz \\in L$. Myhill-Nerode proves: $L$ is regular $\\iff$ index of $\\equiv_L$ is finite, AND that index is the exact state count of the unique minimal DFA.',
    conceptSummary: 'Myhill-Nerode: $L$ is Regular $\\iff$ finite equivalence classes = exact unique minimal DFA state count.',
    example: 'For $L = \\{a^n b^n\\}$, every $a^i$ and $a^j$ ($i \\neq j$) are distinguished by $z = b^i$, giving infinitely many classes -> NOT regular!',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Myhill-Nerode Theorem',
  });

  add(SUB_TOC, {
    questionText: 'Which of the following Regular Expressions denotes the set of ALL strings over $\\Sigma = \\{a, b\\}$ containing an EVEN number of `a`s (including zero `a`s)?',
    correctText: '$b^*(a b^* a b^*)^*$ (equivalently $(b + a b^* a)^*$)',
    distractors: [
      { text: '$(aa + b)^*$', whyWrong: 'This misses valid strings like `"aba"` where a `b` sits BETWEEN the two `a`s!' },
      { text: '$(a + b)^* aa (a + b)^*$', whyWrong: 'That accepts strings with `"aa"` as a substring — including `"aaa"` (3 `a`s, odd!) and misses `"aba"`.' },
      { text: '$b^* a b^* a b^*$', whyWrong: 'That accepts strings with EXACTLY two `a`s, missing zero `a`s (`"bbb"`) and four `a`s (`"aaaa"`).' },
    ],
    explanation: 'Any string with an even number of `a`s starts with zero or more `b`s (`b*`), followed by zero or more pairs of `a`s with arbitrary `b`s interspersed (`(a b* a b*)*`). Checking `"aba"`: `b^0 (a b^1 a b^0)^1` matches! Checking `""` and `"bbb"`: both match!',
    conceptSummary: 'Even number of `a`s over `{a, b}`: `b*(a b* a b*)*` or `(b + a b* a)*`.',
    example: 'Odd number of `a`s over `{a, b}` is simply `b* a b* (a b* a b*)*`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Regular Expression Construction',
  });

  add(SUB_TOC, {
    questionText: 'Which of the following Regular Expression identities is ALWAYS TRUE for arbitrary regular expressions $R$ and $S$?',
    correctText: '$(R^* S^*)^* = (R + S)^*$',
    distractors: [
      { text: '$(R + S)^* = R^* + S^*$', whyWrong: 'False! For $R=a, S=b$: `ab` is in $(a+b)^*$ but NOT in $a^* + b^*$ (which only allows all `a`s OR all `b`s).' },
      { text: '$(RS)^* = R^* S^*$', whyWrong: 'False! `ab` is in both, `aba` is in $a^*b^*$? No, `aba` is in neither? Wait: `aab` is in $a^*b^*$ but NOT in $(ab)^*$, and `abab` is in $(ab)^*$ but NOT in $a^*b^*$!' },
      { text: '$R^* \\cdot \\emptyset = R^*$', whyWrong: 'Concatenating ANY language with the empty language $\\emptyset$ yields $\\emptyset$ ($R^* \\cdot \\emptyset = \\emptyset$, whereas $R^* \\cdot \\varepsilon = R^*$)!' },
    ],
    explanation: 'Both $(R^* S^*)^*$ and $(R + S)^*$ generate all arbitrary finite sequences of $R$s and $S$s in any order (including $\\varepsilon$). Also remember key identities: $(R^*)^* = R^*$, $\\emptyset^* = \\{\\varepsilon\\}$, and $R \\cdot \\emptyset = \\emptyset$.',
    conceptSummary: 'Key RE identities: $(R^*S^*)^* = (R+S)^*$, $(R^*)^* = R^*$, $\\emptyset^* = \\varepsilon$, $R \\cdot \\emptyset = \\emptyset$, $R \\cdot \\varepsilon = R$.',
    example: 'For $R = a, S = b$: $(a^* b^*)^*$ equals $(a + b)^* = \\{a, b\\}^*$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Regular Expression Identities',
  });

  add(SUB_TOC, {
    questionText: 'In Arden’s Theorem for converting a Finite Automaton to a Regular Expression, the equation $R = Q + RP$ has the UNIQUE solution $R = Q P^*$ under what essential condition?',
    correctText: 'The regular expression $P$ MUST NOT contain the empty string $\\varepsilon$ ($\\varepsilon \\notin P$).',
    distractors: [
      { text: '$P$ must contain $\\varepsilon$.', whyWrong: 'If $\\varepsilon \\in P$, then $R = Q + RP$ has INFINITELY MANY solutions (any superset of $QP^*$ works), NOT a unique solution!' },
      { text: '$Q$ must equal $\\emptyset$.', whyWrong: 'If $Q = \\emptyset$ and $\\varepsilon \\notin P$, then $R = \\emptyset$; $Q$ can be any regular expression.' },
      { text: 'The automaton must be a Pushdown Automaton.', whyWrong: 'Arden’s Theorem solves linear regular-expression equations for Finite Automata.' },
    ],
    explanation: 'Arden’s Theorem states: if $P$ and $Q$ are regular expressions over $\\Sigma$ and $\\varepsilon \\notin P$, then the equation $R = Q + RP$ has the unique solution $R = Q P^*$. (Similarly, $R = Q + PR$ has unique solution $R = P^* Q$.)',
    conceptSummary: 'Arden’s Theorem: $R = Q + RP \\implies R = QP^*$ uniquely iff $\\varepsilon \\notin P$.',
    example: 'Solving $q_1 = \\varepsilon + q_1 a$ (since $\\varepsilon \\notin \\{a\\}$) gives $q_1 = \\varepsilon a^* = a^*$.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Arden’s Theorem',
  });

  add(SUB_TOC, {
    questionText: 'What is the ONLY valid logical use of the Pumping Lemma for Regular Languages?',
    correctText: 'To PROVE that a given language is NOT Regular (via proof by contradiction) — it can NEVER be used to prove that a language IS Regular.',
    distractors: [
      { text: 'To prove that a language IS Regular whenever it satisfies the pumping condition.', whyWrong: 'The Pumping Lemma is a NECESSARY condition for regularity, NOT a sufficient condition! Some non-regular languages still satisfy the pumping property!' },
      { text: 'To minimize the number of states in a DFA.', whyWrong: 'DFA minimization uses Myhill-Nerode equivalence partitioning, not the Pumping Lemma.' },
      { text: 'To prove that the Halting Problem is decidable.', whyWrong: 'The Halting Problem is undecidable (proven via diagonalization/reduction).' },
    ],
    explanation: 'Pumping Lemma states: IF $L$ is regular, THEN $\\exists p \\ge 1$ such that every $w \\in L$ with $|w| \\ge p$ splits as $w = xyz$ with $|xy| \\le p$, $|y| \\ge 1$, and $xy^i z \\in L$ for all $i \\ge 0$. By contrapositive, failing this proves $L$ is NOT regular. Satisfying it does NOT prove $L$ is regular.',
    conceptSummary: 'Pumping Lemma = necessary (not sufficient) condition; used strictly to DISPROVE regularity.',
    example: 'Classic non-regular languages disproved by Pumping Lemma: $\\{a^n b^n\\}$, $\\{a^{n^2}\\}$, $\\{a^p \\mid p \\text{ prime}\\}$, and palindromes $\\{w w^R\\}$.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Pumping Lemma for Regular Languages',
  });

  add(SUB_TOC, {
    questionText: 'Which of the following languages is REGULAR (Type 3)?',
    correctText: '$L = \\{ a^n b^m \\mid n \\ge 0, \\; m \\ge 0 \\}$ (arbitrary independent counts of `a`s followed by `b`s)',
    distractors: [
      { text: '$L = \\{ a^n b^n \\mid n \\ge 0 \\}$', whyWrong: 'Matching unbounded equal counts of `a` and `b` requires an unbounded stack -> Context-Free (Type 2), NOT Regular!' },
      { text: '$L = \\{ w w^R \\mid w \\in \\{a, b\\}^* \\}$ (even palindromes)', whyWrong: 'Palindromes require a stack to match reversed halves -> Context-Free (Type 2), NOT Regular!' },
      { text: '$L = \\{ a^p \\mid p \\text{ is a prime number} \\}$', whyWrong: 'Prime lengths cannot be pumped linearly -> NOT Regular (and not even Context-Free; it is Context-Sensitive Type 1)!' },
    ],
    explanation: 'In $\\{a^n b^m \\mid n, m \\ge 0\\}$, $n$ and $m$ are completely independent — it is simply the regular expression `a*b*`, accepted by a 2-state DFA! Note: even a BOUNDED equal-count language like $\\{a^n b^n \\mid 0 \\le n \\le 100\\}$ is FINITE and hence ALWAYS Regular!',
    conceptSummary: 'Every FINITE language is Regular! Unbounded counting (`a^n b^n`) is CFL; independent `a*b*` is Regular.',
    example: 'Watch out for the exam trap: $\\{a^n b^n \\mid n \\le 1000\\}$ IS Regular because every finite language is Regular!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Identifying Regular Languages',
  });

  add(SUB_TOC, {
    questionText: 'Regular Languages are closed under which of the following sets of operations?',
    correctText: 'ALL of: Union, Intersection, Complementation, Set Difference, Concatenation, Kleene Star, and Reversal',
    distractors: [
      { text: 'Union and Concatenation ONLY (NOT Intersection or Complementation)', whyWrong: 'NOT being closed under Intersection and Complementation is the famous property of CONTEXT-FREE Languages — Regular Languages ARE closed under ALL of them!' },
      { text: 'Intersection and Complementation ONLY (NOT Union or Kleene Star)', whyWrong: 'Regular languages are closed under Union, Concatenation, Kleene Star, Intersection, Complementation, Difference, Reversal, and Homomorphism.' },
      { text: 'Union and Intersection ONLY (NOT Reversal)', whyWrong: 'Reversing all DFA arrows and swapping start/accept states gives an NFA for $L^R$, proving closure under Reversal!' },
    ],
    explanation: 'Regular languages enjoy remarkably strong closure: swapping final and non-final states of a complete DFA proves closure under Complementation; De Morgan’s law ($L_1 \\cap L_2 = \\overline{\\overline{L_1} \\cup \\overline{L_2}}$) or product DFA proves closure under Intersection and Difference; reversing transitions proves Reversal.',
    conceptSummary: 'Regular Languages are closed under Union, Intersection, Complement, Difference, Concatenation, Star, and Reversal.',
    example: 'Because $L$ is regular $\\implies \\bar{L}$ is regular, proving $\\bar{L}$ is non-regular immediately proves $L$ is non-regular.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Regular Language Closure Properties',
  });

  add(SUB_TOC, {
    questionText: 'Context-Free Languages (CFLs) are CLOSED under Union, Concatenation, and Kleene Star, but are NOT CLOSED under which two fundamental Boolean operations?',
    correctText: 'Intersection ($L_1 \\cap L_2$) and Complementation ($\\overline{L}$)',
    distractors: [
      { text: 'Union ($L_1 \\cup L_2$) and Reversal ($L^R$)', whyWrong: 'CFLs ARE closed under both Union (add $S \\to S_1 \\mid S_2$) and Reversal (reverse RHS of every production).' },
      { text: 'Concatenation ($L_1 L_2$) and Intersection with a Regular Language ($L \\cap R$)', whyWrong: 'CFLs ARE closed under Concatenation AND crucially ARE closed under intersection with a REGULAR language ($\\text{CFL} \\cap \\text{REG} = \\text{CFL}$)!' },
      { text: 'Kleene Star ($L^*$) and Homomorphism', whyWrong: 'CFLs ARE closed under both Kleene Star and Homomorphism.' },
    ],
    explanation: 'Classic counterexample proving non-closure under Intersection: $L_1 = \\{a^n b^n c^m\\}$ is CFL and $L_2 = \\{a^m b^n c^n\\}$ is CFL, yet $L_1 \\cap L_2 = \\{a^n b^n c^n\\}$ is NOT context-free! Because CFLs are closed under Union, if they were closed under Complementation, De Morgan’s law would force closure under Intersection — contradiction! Hence CFLs are NOT closed under Complementation either.',
    conceptSummary: 'CFLs: closed under $\\cup$, concat, $*$, reversal, and $\\cap \\text{Regular}$; NOT closed under $\\cap$ (two CFLs), complement, or difference.',
    example: 'Note: Deterministic CFLs (DCFLs) ARE closed under Complementation, though NOT under Union or Intersection!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'CFL Closure Properties',
  });

  add(SUB_TOC, {
    questionText: 'When is a Context-Free Grammar (CFG) called "Ambiguous", and is $E \\to E + E \\mid E * E \\mid id$ ambiguous?',
    correctText: 'A CFG is ambiguous if there exists at least ONE string in $L(G)$ that has TWO OR MORE distinct Parse Trees (equivalently, two distinct leftmost derivations); YES, $E \\to E + E \\mid E * E \\mid id$ is ambiguous.',
    distractors: [
      { text: 'A CFG is ambiguous only if EVERY string in $L(G)$ has two parse trees; NO, $E \\to E + E \\mid E * E \\mid id$ is unambiguous.', whyWrong: 'Even ONE string (like `id + id * id`) having two distinct parse trees makes the entire grammar ambiguous!' },
      { text: 'A CFG is ambiguous whenever a string has both a leftmost derivation and a rightmost derivation.', whyWrong: 'EVERY string in ANY grammar (even unambiguous ones!) has both a leftmost and a rightmost derivation — ambiguity means $\\ge 2$ distinct LEFTMOST derivations (or $\\ge 2$ parse trees)!' },
      { text: 'Ambiguity applies only to Regular Grammars, never to CFGs.', whyWrong: 'Ambiguity is a central issue in CFGs and compiler parsing (e.g., operator precedence and dangling `else`).' },
    ],
    explanation: 'For `id + id * id`, grammar $E \\to E + E \\mid E * E \\mid id$ produces TWO distinct parse trees: `(id + id) * id` and `id + (id * id)` — changing the computed arithmetic answer! Rewriting into layered precedence rules ($E \\to E + T \\mid T$, $T \\to T * F \\mid F$, $F \\to id$) removes ambiguity.',
    conceptSummary: 'Ambiguous CFG = $\\exists w \\in L(G)$ with $\\ge 2$ distinct parse trees (or $\\ge 2$ leftmost derivations).',
    example: 'Checking whether an arbitrary CFG is ambiguous is UNDECIDABLE!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'CFG Ambiguity',
  });

  add(SUB_TOC, {
    questionText: 'In Chomsky Normal Form (CNF), what are the ONLY allowed production forms (for $\\varepsilon$-free CFGs), and how many derivation steps are ALWAYS required to derive a terminal string of length $n = 6$?',
    correctText: 'Allowed forms: $A \\to BC$ (two non-terminals) or $A \\to a$ (single terminal); a string of length $n = 6$ ALWAYS takes exactly $2n - 1 = 11$ derivation steps!',
    distractors: [
      { text: 'Allowed forms: $A \\to a\\alpha$; length $6$ takes $6$ steps.', whyWrong: '$A \\to a\\alpha$ (terminal followed by zero or more non-terminals) is GREIBACH Normal Form (GNF), NOT Chomsky Normal Form (CNF)!' },
      { text: 'Allowed forms: $A \\to BC$ or $A \\to a$; length $6$ takes $2^6 = 64$ steps.', whyWrong: 'A CNF parse tree is a full binary tree with $n$ leaves: $n - 1$ internal binary splits ($A \\to BC$) plus $n$ leaf terminal rules ($A \\to a$) = $2n - 1 = 11$ steps!' },
      { text: 'Allowed forms: $A \\to aB$ or $A \\to a$; length $6$ takes $12$ steps.', whyWrong: '$A \\to aB \\mid a$ is a Right-Linear Regular Grammar, not CNF.' },
    ],
    explanation: 'Every CFG without $\\varepsilon$ can be converted to CNF where every rule is $A \\to BC$ or $A \\to a$. Every parse tree is strictly binary: generating $n$ leaves needs $(n - 1)$ rules of form $A \\to BC$ and $n$ rules of form $A \\to a$, totaling ALWAYS $2n - 1$ steps! For $n = 6$: $2(6) - 1 = 11$ steps (used by the $O(n^3)$ CYK parsing algorithm!).',
    conceptSummary: 'CNF: $A \\to BC$ or $A \\to a$; string of length $n$ ALWAYS takes exactly $2n - 1$ steps. GNF: $A \\to a\\alpha$ ($n$ steps).',
    example: 'CYK (Cocke-Younger-Kasami) dynamic programming membership test requires the CFG to be in CNF.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Chomsky Normal Form (CNF) Numerical',
  });

  add(SUB_TOC, {
    questionText: 'Compare Deterministic Pushdown Automata (DPDA) and Nondeterministic Pushdown Automata (NPDA): are they equivalent in expressive power like DFA and NFA?',
    correctText: 'NO — NPDA is STRICTLY MORE POWERFUL than DPDA! (For example, even-length palindromes $\\{w w^R\\}$ are accepted by an NPDA but CANNOT be accepted by any DPDA.)',
    distractors: [
      { text: 'YES — just like DFA and NFA, every NPDA can be converted into an equivalent DPDA.', whyWrong: 'This is a famous trap! While DFA = NFA and DTM = NTM, for Pushdown Automata DPDA $\\subsetneq$ NPDA!' },
      { text: 'DPDA is strictly more powerful than NPDA.', whyWrong: 'Every DPDA is already a special case of NPDA, so DPDA $\\subseteq$ NPDA.' },
      { text: 'Neither DPDA nor NPDA can accept $\\{a^n b^n \\mid n \\ge 0\\}$.', whyWrong: '$\\{a^n b^n\\}$ is deterministic context-free and easily accepted by BOTH DPDA and NPDA (push `a`, pop on `b`)!' },
    ],
    explanation: 'Unlike Finite Automata (DFA = NFA) and Turing Machines (DTM = NTM), nondeterminism STRICTLY increases the power of Pushdown Automata! To recognize $\\{w w^R\\}$ (without a center marker `#`), the PDA must nondeterministically GUESS the exact midpoint of the string to switch from pushing to popping. (With a center marker $\\{w \\# w^R\\}$, a DPDA works!)',
    conceptSummary: 'DFA = NFA; DTM = NTM; BUT DPDA $\\subsetneq$ NPDA! (`w#w^R` is DCFL; `ww^R` is non-deterministic CFL).',
    example: 'Because programming language parsers must be fast and deterministic, compiler grammars target DCFLs (like LR(1)/LL(1)).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'DPDA vs NPDA Equivalence',
  });

  add(SUB_TOC, {
    questionText: 'What is the language classification of $L_1 = \\{a^n b^n c^n \\mid n \\ge 1\\}$ and $L_2 = \\{w w \\mid w \\in \\{a, b\\}^*\\}$ in the Chomsky Hierarchy?',
    correctText: 'Both are Context-Sensitive Languages (Type 1) — they are NOT Context-Free (Type 2).',
    distractors: [
      { text: 'Both are Context-Free Languages (Type 2) accepted by a single-stack PDA.', whyWrong: 'A single stack can match TWO counts (`a^n b^n`), destroying the stack as it pops `b`s, so it CANNOT verify a third count `c^n` or copy-match `ww` (FIFO order)!' },
      { text: 'Both are Regular Languages (Type 3).', whyWrong: 'Neither can be recognized with finite memory.' },
      { text: 'Both are Undecidable (not even Turing-decidable).', whyWrong: 'A Linear Bounded Automaton (and Turing Machine) easily decides both $L_1$ and $L_2$ in polynomial time!' },
    ],
    explanation: 'By the Pumping Lemma for CFLs, neither $\\{a^n b^n c^n\\}$ nor $\\{ww\\}$ is Context-Free (a single LIFO stack cannot match three equal counts or a forward duplicate `ww`). Both are easily accepted by a Linear Bounded Automaton (or a 2-stack PDA, which equals a Turing Machine!) -> Type 1 Context-Sensitive.',
    conceptSummary: '`{a^n b^n}` and `{ww^R}` = Type 2 (CFL); `{a^n b^n c^n}` and `{ww}` = Type 1 (CSL, NOT CFL).',
    example: 'Note: A Pushdown Automaton with TWO stacks (or one FIFO Queue instead of a stack) has the full power of a Turing Machine!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Non-CFL Classic Languages',
  });

  add(SUB_TOC, {
    questionText: 'If you replace the single LIFO Stack of a Pushdown Automaton with either (a) TWO independent Stacks or (b) ONE FIFO Queue, what computational model does it become equivalent to?',
    correctText: 'A Turing Machine (full Turing-complete computational power)',
    distractors: [
      { text: 'Still only a standard Pushdown Automaton (Context-Free Languages).', whyWrong: 'Two stacks can simulate an infinite two-way Turing tape (left stack = tape left of head, right stack = tape right of head)!' },
      { text: 'A Finite Automaton (Regular Languages).', whyWrong: 'Adding memory increases power, never reduces it to finite states.' },
      { text: 'A Linear Bounded Automaton strictly weaker than a Turing Machine.', whyWrong: 'Two unbounded stacks simulate an unbounded Turing Machine tape completely.' },
    ],
    explanation: 'A Turing Machine’s infinite tape splits cleanly at the read/write head into two stacks: symbols to the left sit on Stack 1 (top = adjacent left) and symbols to the right sit on Stack 2 (top = current/adjacent right). Moving head left/right simply pops one stack and pushes onto the other! A single FIFO Queue (Tag/Post machine) is likewise Turing-equivalent.',
    conceptSummary: '1-Stack PDA = CFL; 2-Stack PDA = 1-Queue Automaton = Turing Machine (Type 0)!',
    example: 'Even a 2-Counter Machine (two integer counters) is Turing-complete!',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: '2-Stack PDA Turing Equivalence',
  });

  add(SUB_TOC, {
    questionText: 'How does the computational power of a Multi-Tape Turing Machine or a Nondeterministic Turing Machine (NTM) compare to a standard Single-Tape Deterministic Turing Machine (DTM)?',
    correctText: 'They are ALL EQUIVALENT in computability (they recognize the EXACT same class of languages — Recursively Enumerable / Type 0), differing only in time/space efficiency.',
    distractors: [
      { text: 'A Nondeterministic Turing Machine can solve the Halting Problem, whereas a Deterministic TM cannot.', whyWrong: 'A DTM can simulate any NTM (via breadth-first simulation of computation trees), so an NTM CANNOT solve any undecidable problem either!' },
      { text: 'A 3-Tape Turing Machine accepts strictly more languages than a 1-Tape Turing Machine.', whyWrong: 'A 1-tape DTM can simulate any $k$-tape TM with only a quadratic $O(T(n)^2)$ time slowdown, accepting the exact same languages!' },
      { text: 'Multi-Tape TMs accept only Context-Sensitive Languages.', whyWrong: 'They accept all Recursively Enumerable (Type 0) languages.' },
    ],
    explanation: 'By the Church-Turing Thesis and standard simulation theorems, adding multiple tapes, 2D tapes, multiple heads, or nondeterminism NEVER expands the class of computable/recognizable languages beyond a single-tape DTM (though nondeterminism may affect polynomial vs exponential TIME complexity — the P vs NP question!).',
    conceptSummary: '1-Tape DTM = Multi-Tape TM = Nondeterministic TM in computability (exact same language class: Type 0 / RE).',
    example: 'Nondeterminism changes complexity (P vs NP), NOT decidability/computability.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Turing Machine Variants Equivalence',
  });

  add(SUB_TOC, {
    questionText: 'What is the fundamental difference between a "Recursive (Decidable)" language and a "Recursively Enumerable (RE / Semi-decidable)" language?',
    correctText: 'For a Recursive language, a Turing Machine HALTS on EVERY input (accepting if $w \\in L$, rejecting if $w \\notin L$); for a Recursively Enumerable language, a TM halts and accepts if $w \\in L$, but may LOOP FOREVER if $w \\notin L$.',
    distractors: [
      { text: 'Every Recursively Enumerable language is Recursive (Decidable).', whyWrong: 'False! The Halting Problem $HALT_{TM}$ is Recursively Enumerable (semi-decidable) but NOT Recursive (Undecidable)!' },
      { text: 'A Recursive language is accepted only by a DFA, whereas an RE language is accepted by a PDA.', whyWrong: 'Both Recursive and RE languages strictly contain ALL Regular, Context-Free, and Context-Sensitive languages.' },
      { text: 'For an RE language, the TM halts only on rejected inputs and loops on accepted inputs.', whyWrong: 'That describes co-RE (complement of RE), NOT RE!' },
    ],
    explanation: 'A Decider (Total TM) always halts with Yes/No -> defines Recursive (Decidable) languages. A Recognizer (Partial TM) halts with Yes for $w \\in L$, and either halts with No OR runs forever for $w \\notin L$ -> defines Recursively Enumerable (RE) languages. Theorem: **$L$ is Recursive $\\iff$ BOTH $L$ and $\\overline{L}$ are RE!**',
    conceptSummary: 'Recursive (Decidable) = TM always halts; RE = TM halts on $w \\in L$, may loop on $w \\notin L$. $L$ Recursive $\\iff L, \\overline{L} \\in \\text{RE}$.',
    example: 'If $L$ is RE but NOT Recursive (like Halting Problem), then its complement $\\overline{L}$ is NOT EVEN RE!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Recursive vs Recursively Enumerable',
  });

  add(SUB_TOC, {
    questionText: 'Which statement accurately describes the Halting Problem for Turing Machines ($HALT_{TM} = \\{\\langle M, w \\rangle \\mid M \\text{ halts on input } w\\}$)?',
    correctText: 'It is Recursively Enumerable (Semi-Decidable) but UNDECIDABLE (NOT Recursive), proven by Alan Turing using Diagonalization.',
    distractors: [
      { text: 'It is Decidable in exponential time $O(2^n)$.', whyWrong: 'NO algorithm exists in ANY finite time — exponential or otherwise — to decide halting for all arbitrary programs and inputs!' },
      { text: 'It is NOT even Recursively Enumerable.', whyWrong: 'A Universal Turing Machine CAN simulate $M$ on $w$ and accept if/when $M$ halts — so $HALT_{TM}$ IS Recursively Enumerable (while its complement $\\overline{HALT_{TM}}$ is NOT RE)!' },
      { text: 'It is NP-Complete.', whyWrong: 'Every NP-Complete problem is DECIDABLE (solvable in exponential time), whereas the Halting Problem is strictly UNDECIDABLE!' },
    ],
    explanation: 'To semi-decide $HALT_{TM}$, simulate $M$ on $w$ using a Universal TM: if $M$ halts, accept! Thus $HALT_{TM} \\in \\text{RE}$. However, Turing’s diagonalization proof shows no decider TM can always halt with Yes/No for all $\\langle M, w \\rangle$, making $HALT_{TM}$ Undecidable (NOT Recursive).',
    conceptSummary: 'Halting Problem ($HALT_{TM}$) is RE (semi-decidable) and UNDECIDABLE; its complement is NOT RE.',
    example: 'Consequently, no perfect static analyzer can detect all infinite loops in arbitrary programs.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Halting Problem Undecidability',
  });

  add(SUB_TOC, {
    questionText: 'What does Rice’s Theorem state about properties of Recursively Enumerable languages recognized by Turing Machines?',
    correctText: 'EVERY non-trivial semantic property of the language $L(M)$ recognized by a Turing Machine (e.g., whether $L(M) = \\emptyset$, finite, regular, or context-free) is UNDECIDABLE.',
    distractors: [
      { text: 'Every property of a Turing Machine — including how many states it has — is undecidable.', whyWrong: 'Syntactic properties of the TM’s DESCRIPTION (like "Does $M$ have exactly 10 states?") ARE trivially decidable! Rice’s Theorem applies strictly to SEMANTIC properties of the LANGUAGE $L(M)$!' },
      { text: 'Checking whether $L(M)$ is Regular is decidable for Turing Machines.', whyWrong: 'Being Regular is a non-trivial semantic property (some RE languages are regular, some are not), so by Rice’s Theorem it is UNDECIDABLE!' },
      { text: 'Rice’s Theorem applies to DFAs and proves DFA emptiness is undecidable.', whyWrong: 'DFA emptiness, finiteness, and equivalence are ALL DECIDABLE! Rice’s Theorem applies to Turing Machines / RE languages.' },
    ],
    explanation: 'A property $P$ of RE languages is "non-trivial" if at least one RE language has $P$ and at least one RE language does not. Rice’s Theorem instantaneously proves undecidability of: "Is $L(M) = \\emptyset$?", "Is $L(M)$ finite?", "Is $L(M)$ Regular?", "Does $L(M_1) = L(M_2)$?"!',
    conceptSummary: 'Rice’s Theorem: ALL non-trivial semantic properties of $L(M)$ (for TMs) are UNDECIDABLE (whereas syntactic state counts are decidable).',
    example: 'Checking "Does TM $M$ have 5 states?" is Decidable (syntactic); checking "Does $M$ accept at least 5 strings?" is Undecidable (semantic via Rice).',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Rice’s Theorem',
  });

  add(SUB_TOC, {
    questionText: 'Which of the following decision problems is DECIDABLE for Deterministic Finite Automata (DFAs) and Context-Free Grammars (CFGs) respectively?',
    correctText: 'For DFAs: Membership, Emptiness, Finiteness, and Equivalence are ALL DECIDABLE. For CFGs: Membership and Emptiness are DECIDABLE, whereas Equivalence ($L(G_1) = L(G_2)$) and Ambiguity are UNDECIDABLE.',
    distractors: [
      { text: 'Equivalence ($L(G_1) = L(G_2)$) and Ambiguity are DECIDABLE for CFGs.', whyWrong: 'Testing whether two arbitrary CFGs generate the same language or whether a CFG is ambiguous are famously UNDECIDABLE!' },
      { text: 'Emptiness ($L(M) = \\emptyset$) is UNDECIDABLE for DFAs.', whyWrong: 'DFA emptiness is trivially decidable via BFS/DFS reachability from $q_0$ to any final state $F$!' },
      { text: 'Membership ($w \\in L(G)$) is UNDECIDABLE for CFGs.', whyWrong: 'CFG membership is decidable in $O(n^3)$ time via the CYK algorithm!' },
    ],
    explanation: 'Key decidability table (exam gold!):\n• DFA: Membership, Emptiness, Finiteness, Universality ($L = \\Sigma^*$), Equivalence -> ALL DECIDABLE.\n• CFG: Membership (CYK), Emptiness, Finiteness -> DECIDABLE; Universality, Equivalence, Ambiguity, Disjointness ($L_1 \\cap L_2 = \\emptyset$) -> UNDECIDABLE.\n• TM: ALL of them -> UNDECIDABLE!',
    conceptSummary: 'DFA: all standard problems decidable. CFG: Membership/Emptiness/Finiteness decidable; Equivalence/Ambiguity/Universality UNDECIDABLE.',
    example: 'Testing whether two regular expressions are equal is decidable (minimize both DFAs and check isomorphism), unlike two CFGs!',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HMU,
    priority: 'High',
    conceptTag: 'Decidability Table (DFA vs CFG vs TM)',
  });

  add(SUB_TOC, {
    questionText: 'What is the "Post Correspondence Problem (PCP)" in Theory of Computation, and what is its decidability status?',
    correctText: 'Given pairs of strings $(u_1, v_1), \\dots, (k)$, finding a non-empty index sequence $i_1, \\dots, i_m$ such that $u_{i_1}\\dots u_{i_m} = v_{i_1}\\dots v_{i_m}$; it is UNDECIDABLE (over alphabets of size $\\ge 2$) and widely used to prove CFG problems undecidable.',
    distractors: [
      { text: 'Finding the shortest path in a postal road network; decidable in $O(V^2)$ time.', whyWrong: 'PCP is an abstract string-matching domino problem introduced by Emil Post (1946), NOT a graph shortest-path problem.' },
      { text: 'It is decidable in polynomial time for any alphabet size.', whyWrong: 'PCP is decidable ONLY for unary alphabets ($|\\Sigma| = 1$); for $|\\Sigma| \\ge 2$ it is UNDECIDABLE!' },
      { text: 'It is strictly a Regular Language minimization problem.', whyWrong: 'PCP is a classic undecidable problem reduced from $HALT_{TM}$ and reduced TO CFG ambiguity and intersection emptiness.' },
    ],
    explanation: 'Emil Post’s domino-matching problem (PCP) is Semi-decidable (RE) yet Undecidable for $|\\Sigma| \\ge 2$. It serves as the primary bridge for proving CFG Ambiguity, CFG Equivalence, and CFG Intersection Emptiness are all undecidable.',
    conceptSummary: 'Post Correspondence Problem (PCP) is RE & UNDECIDABLE for $|\\Sigma| \\ge 2$; used to prove CFG ambiguity/equivalence undecidable.',
    example: 'Reducing PCP to a CFG shows that if you could decide CFG ambiguity, you could solve PCP — contradiction!',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HMU,
    priority: 'Medium',
    conceptTag: 'Post Correspondence Problem (PCP)',
  });

  add(SUB_TOC, {
    questionText: 'What is the correct sequential order of the SIX classic phases of a Compiler (Aho & Ullman — Dragon Book)?',
    correctText: 'Lexical Analysis -> Syntax Analysis -> Semantic Analysis -> Intermediate Code Generation -> Code Optimization -> Target Code Generation',
    distractors: [
      { text: 'Syntax Analysis -> Lexical Analysis -> Code Optimization -> Semantic Analysis -> Code Generation -> ICG', whyWrong: 'Lexical Analysis (tokenizing characters) MUST happen FIRST before Syntax Analysis (parsing tokens), and Semantic Analysis precedes ICG and Optimization!' },
      { text: 'Lexical Analysis -> Semantic Analysis -> Syntax Analysis -> Target Code Generation -> Code Optimization -> ICG', whyWrong: 'Syntax Analysis builds the parse tree BEFORE Semantic Analysis checks types on that tree, and ICG precedes Target Code Generation.' },
      { text: 'Pre-processing -> Linking -> Lexical Analysis -> Syntax Analysis -> Loading', whyWrong: 'Linking and Loading occur AFTER the compiler and assembler have already generated object code!' },
    ],
    explanation: 'Standard 6-phase Compiler architecture (with Symbol Table Management & Error Handling interacting with all 6 phases):\n• Analysis (Front End, machine-independent): (1) Lexical Analysis, (2) Syntax Analysis, (3) Semantic Analysis, (4) Intermediate Code Generation.\n• Synthesis (Back End, machine-dependent): (5) Code Optimization (middle/back), (6) Target Code Generation.',
    conceptSummary: '6 Compiler Phases: Lexical -> Syntax -> Semantic -> Intermediate Code Gen -> Optimization -> Target Code Gen.',
    example: 'Separating Front End (language-dependent) from Back End (CPU-dependent) lets LLVM compile $M$ languages for $N$ CPUs in $M + N$ modules instead of $M \\times N$!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Compiler Phases Order',
  });

  add(SUB_TOC, {
    questionText: 'Which formal automata / grammar formalisms power (a) the Lexical Analyzer (Scanner) and (b) the Syntax Analyzer (Parser) of a compiler?',
    correctText: '(a) Lexical Analyzer uses Regular Expressions & Finite Automata (DFA); (b) Syntax Analyzer uses Context-Free Grammars (CFG) & Pushdown Automata (PDA).',
    distractors: [
      { text: '(a) Lexical Analyzer uses CFGs & PDAs; (b) Syntax Analyzer uses Regular Expressions & DFAs.', whyWrong: 'This reverses them! Regular expressions define flat tokens (identifiers, numbers, keywords), while CFGs define nested hierarchical structures (matched parentheses, nested `if-else`).' },
      { text: 'Both Lexical and Syntax Analyzers use only Turing Machines.', whyWrong: 'Using DFA for scanning and deterministic PDA for parsing guarantees blazing-fast linear $O(n)$ compilation!' },
      { text: 'Lexical Analyzer uses Context-Sensitive Grammars; Syntax Analyzer uses Regular Expressions.', whyWrong: 'Regular expressions cannot match arbitrarily nested parentheses `((...))`, so Syntax Analysis requires CFGs.' },
    ],
    explanation: '• Lexical Analyzer (e.g., `Lex`/`Flex`): reads raw source characters, strips whitespace/comments, matches Regular Expressions via a DFA, and outputs a stream of Tokens `(token_name, attribute_value)`.\n• Syntax Analyzer (e.g., `Yacc`/`Bison`): reads the token stream, verifies grammatical structure via a CFG / deterministic PDA, and builds a Parse Tree / Abstract Syntax Tree (AST).',
    conceptSummary: 'Lexical Analyzer = Regular Expressions / DFA (tokens); Syntax Analyzer = CFG / PDA (parse tree / AST).',
    example: 'An identifier `[a-zA-Z_][a-zA-Z0-9_]*` is matched by the Lexical Analyzer; nested `while (...) { if (...) {} }` is verified by the Syntax Analyzer.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Lexical vs Syntax Formalisms',
  });

  add(SUB_TOC, {
    questionText: 'In a C/Java/Python compiler, which phase detects (1) an invalid token like `123abc` or illegal character `@`, (2) a missing semicolon or unmatched parenthesis, and (3) type mismatch like adding a string to an integer or using an undeclared variable?',
    correctText: '(1) Lexical Analysis, (2) Syntax Analysis, (3) Semantic Analysis',
    distractors: [
      { text: '(1) Syntax Analysis, (2) Semantic Analysis, (3) Lexical Analysis', whyWrong: 'Invalid token spelling is Lexical, missing structural punctuation is Syntax, and type/scope checking is Semantic!' },
      { text: '(1) Lexical Analysis, (2) Semantic Analysis, (3) Code Optimization', whyWrong: 'Unmatched parentheses violate CFG grammar (Syntax), and type/declaration checks occur in Semantic Analysis.' },
      { text: '(1) Code Generation, (2) Lexical Analysis, (3) Syntax Analysis', whyWrong: 'All three errors are caught in the Front End long before Code Generation.' },
    ],
    explanation: '• Lexical Error: malformed token (`123abc`, unclosed string literal, illegal character).\n• Syntax Error: grammatical structure violation (missing `;`, unmatched `)`, `if x == 5` without `:` in Python).\n• Semantic Error: grammatically valid statement that violates language meaning (undeclared identifier, incompatible types, wrong argument count in function call).',
    conceptSummary: 'Bad token -> Lexical; Bad grammar/structure -> Syntax; Bad type/scope/declaration -> Semantic.',
    example: '`int x = "hello";` passes both Lexical and Syntax analysis cleanly and is caught by Semantic Analysis!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Compiler Error Classification',
  });

  add(SUB_TOC, {
    questionText: 'In the Lexical Analysis phase, how many TOKENS are produced from the C statement `printf("x=%d", x+10);`?',
    correctText: '9 tokens: `printf`, `(`, `"x=%d"`, `,`, `x`, `+`, `10`, `)`, `;`',
    distractors: [
      { text: '12 tokens (splitting `"x=%d"` into individual characters)', whyWrong: 'An entire quoted string literal `"x=%d"` is ALWAYS recognized as ONE single string-literal token!' },
      { text: '5 tokens (ignoring punctuation like `(`, `,`, `)`, `;`)', whyWrong: 'Every delimiter/punctuator `(`, `,`, `)`, `;` is its own distinct token!' },
      { text: '8 tokens (merging `x+10` into one token)', whyWrong: '`x` (identifier), `+` (operator), and `10` (integer constant) are THREE separate tokens.' },
    ],
    explanation: 'Scanning left to right:\n1. `printf` (id)\n2. `(` (punctuator)\n3. `"x=%d"` (string literal — 1 token!)\n4. `,` (punctuator)\n5. `x` (id)\n6. `+` (operator)\n7. `10` (number)\n8. `)` (punctuator)\n9. `;` (punctuator)\nTotal = 9 tokens.',
    conceptSummary: 'Every keyword, identifier, constant, string literal (as 1 token), operator, and punctuator counts as a separate token; whitespace and comments are discarded.',
    example: 'Note: multi-character operators like `==`, `<=`, `++`, `!=` are each 1 single token (maximal munch rule).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Token Counting Numerical',
  });

  add(SUB_TOC, {
    questionText: 'Why must Left Recursion ($A \\to A\\alpha \\mid \\beta$) be eliminated and Left Factoring applied before constructing a Top-Down Predictive LL(1) Parser?',
    correctText: 'Left recursion causes a Top-Down parser to enter an INFINITE LOOP without consuming any input, and common prefixes prevent deterministic 1-token lookahead choice.',
    distractors: [
      { text: 'Left recursion causes a Bottom-Up LR parser to enter an infinite loop.', whyWrong: 'Bottom-Up LR parsers handle Left Recursion EFFORTLESSLY (in fact, LR parsers prefer left recursion for constant stack depth)! Only Top-Down LL parsers loop infinitely on left recursion.' },
      { text: 'Left recursion makes the language non-regular.', whyWrong: 'Left-linear regular grammars are left-recursive and still define Regular Languages; the issue is Top-Down parsing termination.' },
      { text: 'LL(1) parsers cannot parse Right-Recursive grammars.', whyWrong: 'Eliminating left recursion ($A \\to A\\alpha \\mid \\beta$) explicitly CONVERTS it into Right Recursion ($A \\to \\beta A\'$, $A\' \\to \\alpha A\' \\mid \\varepsilon$), which LL(1) parses cleanly!' },
    ],
    explanation: 'A Top-Down LL(1) parser expands the leftmost non-terminal using 1 lookahead token. If $A \\to A\\alpha$, expanding $A$ immediately calls $A$ again forever! Replacing $A \\to A\\alpha \\mid \\beta$ with right-recursive $A \\to \\beta A\'$, $A\' \\to \\alpha A\' \\mid \\varepsilon$ fixes it, and Left Factoring resolves shared prefixes ($A \\to \\gamma\\beta_1 \\mid \\gamma\\beta_2$).',
    conceptSummary: 'Top-Down LL(1) requires: (1) No Ambiguity, (2) No Left Recursion, (3) Left-Factored grammar. Bottom-Up LR handles left recursion directly!',
    example: 'Converting $E \\to E + T \\mid T$ removes left recursion via $E \\to T E\'$, $E\' \\to + T E\' \\mid \\varepsilon$.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'LL(1) Left Recursion Elimination',
  });

  add(SUB_TOC, {
    questionText: 'In Compiler Syntax Analysis, what do the acronyms `LL(1)` and `LR(1)` stand for, and which derivation order does each construct?',
    correctText: '`LL(1)` = Left-to-right scan, Leftmost derivation, 1 lookahead token (Top-Down); `LR(1)` = Left-to-right scan, Rightmost derivation IN REVERSE, 1 lookahead token (Bottom-Up).',
    distractors: [
      { text: '`LR(1)` scans input Right-to-left and constructs a Leftmost derivation.', whyWrong: 'BOTH `LL` and `LR` scan input LEFT-TO-RIGHT (the first `L` in both stands for Left-to-right scan!). The second letter tells the derivation (`L`=Leftmost, `R`=Rightmost in reverse)!' },
      { text: '`LL(1)` is a Bottom-Up shift-reduce parser, whereas `LR(1)` is a Top-Down recursive-descent parser.', whyWrong: 'This swaps them: LL is Top-Down, LR is Bottom-Up (Shift-Reduce)!' },
      { text: 'The `(1)` means the grammar can have at most 1 production rule.', whyWrong: 'The `(k)` specifies the number of lookahead input tokens used to make parsing decisions (`k = 1`).' },
    ],
    explanation: 'First letter = input scan direction (`L` = left-to-right for both!). Second letter = derivation traced: `LL(k)` builds a Top-Down Leftmost derivation; `LR(k)` uses Shift-Reduce actions to reduce handles bottom-up, tracing a Rightmost derivation in REVERSE.',
    conceptSummary: 'LL(1) = Left-to-right, Leftmost derivation (Top-Down); LR(1) = Left-to-right, Reverse Rightmost derivation (Bottom-Up).',
    example: 'Yacc and Bison generate Bottom-Up LALR(1) parsers.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'LL(1) vs LR(1) Parsers',
  });

  add(SUB_TOC, {
    questionText: 'Which option shows the STRICTLY CORRECT increasing order of expressive power (accepted grammar classes) among Bottom-Up LR parsers and Top-Down LL(1)?',
    correctText: '$\\text{LR}(0) \\subset \\text{SLR}(1) \\subset \\text{LALR}(1) \\subset \\text{CLR}(1)\\text{ [Canonical LR(1)]}$ (and $\\text{LL}(1) \\subset \\text{CLR}(1)$)',
    distractors: [
      { text: '$\\text{CLR}(1) \\subset \\text{LALR}(1) \\subset \\text{SLR}(1) \\subset \\text{LR}(0)$', whyWrong: 'This reverses the hierarchy! CLR(1) is the MOST powerful LR(1) parser and LR(0) is the weakest!' },
      { text: '$\\text{LR}(0) \\subset \\text{LALR}(1) \\subset \\text{SLR}(1) \\subset \\text{CLR}(1)$', whyWrong: 'LALR(1) is STRICTLY MORE powerful than SLR(1) (same small state count as SLR(1)/LR(0), but tighter lookaheads merged from CLR(1))!' },
      { text: '$\\text{CLR}(1) \\subset \\text{LL}(1)$', whyWrong: 'Every LL(1) grammar is CLR(1), but many CLR(1)/LALR(1) grammars (like left-recursive ones) are NOT LL(1)!' },
    ],
    explanation: 'Bottom-Up LR parser hierarchy:\n• LR(0): no lookahead -> smallest tables, weakest.\n• SLR(1): uses FOLLOW sets -> same states as LR(0), stronger.\n• LALR(1): merges CLR(1) states sharing the same core -> same compact state count as SLR(1) yet nearly as powerful as CLR(1) (used by Yacc/Bison!).\n• CLR(1) / Canonical LR(1): full lookahead per item -> most powerful, largest parse tables.',
    conceptSummary: 'Power hierarchy: $\\text{LR}(0) \\subset \\text{SLR}(1) \\subset \\text{LALR}(1) \\subset \\text{CLR}(1)$; LALR(1) has SLR(1)’s compact size with near-CLR(1) power.',
    example: 'Merging CLR(1) states into LALR(1) can NEVER introduce a new Shift-Reduce conflict, though it CAN introduce a Reduce-Reduce conflict!',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'LR Parser Power Hierarchy',
  });

  add(SUB_TOC, {
    questionText: 'In a Shift-Reduce Bottom-Up Parser, what is a "Handle" of a right-sentential form, and what are the four possible parser actions?',
    correctText: 'A Handle is the exact substring matching the RHS of a production whose reduction represents one step along the reverse rightmost derivation; actions are Shift, Reduce, Accept, and Error.',
    distractors: [
      { text: 'A Handle is any random substring matching any production RHS; actions are Push, Pop, Sort, and Merge.', whyWrong: 'Reducing the wrong matching RHS (not the true handle) gets the parser stuck; the 4 actions are Shift, Reduce, Accept, Error.' },
      { text: 'A Handle is the start symbol $S$ at the top of the tree; actions are Scan, Tokenize, Optimize, Link.', whyWrong: 'Handles are found bottom-up to reduce toward $S$.' },
      { text: 'A Handle is an error recovery token; actions are Break, Continue, Pass, Return.', whyWrong: 'Those are Python loop keywords, not Shift-Reduce parser actions.' },
    ],
    explanation: 'Bottom-up Shift-Reduce parsing shifts input tokens onto a stack until a Handle (the unique leftmost reducible substring in the reverse rightmost derivation) sits on top of the stack, then Reduces it to its LHS non-terminal, repeating until only start symbol $S$ remains on the stack and input is `$` (Accept).',
    conceptSummary: 'Shift-Reduce actions: Shift, Reduce (handle -> LHS), Accept, Error ("handle pruning").',
    example: 'Shift-Reduce conflicts occur when the parser cannot decide whether to shift another token or reduce the current stack top.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_AU,
    priority: 'Medium',
    conceptTag: 'Shift-Reduce Parsing and Handles',
  });

  add(SUB_TOC, {
    questionText: 'In Intermediate Code Generation, what is "Three-Address Code (TAC)", and how many addresses/operands can appear at most in a single TAC instruction?',
    correctText: 'A linearized machine-independent intermediate representation where each instruction has AT MOST 3 addresses (typically `x = y op z`: at most one operator on the RHS and up to two source operands plus one destination).',
    distractors: [
      { text: 'Assembly code restricted exclusively to 3-bit CPUs.', whyWrong: 'TAC is a high-level machine-independent IR, completely independent of CPU word size.' },
      { text: 'Code where every line must contain exactly 3 arithmetic operators like `x = a + b * c - d`.', whyWrong: 'Complex expressions like `a + b * c` are broken into elementary 1-operator TAC steps (`t1 = b * c; t2 = a + t1`)!' },
      { text: 'IPv4 network routing addresses embedded inside object files.', whyWrong: 'Three-Address Code refers to operand addresses (variables/temporaries/constants) in compiler IR.' },
    ],
    explanation: 'Three-Address Code decomposes nested expressions and control flow into simple atomic instructions (`x = y op z`, `x = op y`, `if x relop y goto L`), implemented via Quadruples (`op, arg1, arg2, result`), Triples, or Indirect Triples — simplifying optimization and target code generation.',
    conceptSummary: 'TAC = at most 3 addresses & 1 RHS operator per instruction (e.g., `t1 = b * c`); stored as Quadruples, Triples, or Indirect Triples.',
    example: '`a = b + c * d` compiles to TAC: `t1 = c * d`, `t2 = b + t1`, `a = t2`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Three-Address Code (TAC)',
  });

  add(SUB_TOC, {
    questionText: 'Match these three classic Compiler Code Optimization techniques: (1) replacing `x = 3 * 4 + 2` with `x = 14` at compile time, (2) moving `t = a + b` out of a loop where `a` and `b` never change inside the loop, and (3) deleting `y = 5` when `y` is never read again:',
    correctText: '(1) Constant Folding, (2) Loop-Invariant Code Motion, (3) Dead Code Elimination',
    distractors: [
      { text: '(1) Strength Reduction, (2) Dead Code Elimination, (3) Constant Folding', whyWrong: 'Strength Reduction replaces expensive ops with cheaper ones (e.g., `x * 2` -> `x << 1`), whereas `3 * 4 + 2 -> 14` is Constant Folding!' },
      { text: '(1) Common Subexpression Elimination, (2) Loop Unrolling, (3) Peephole Optimization', whyWrong: 'CSE reuses an already-computed expression like `a * b`; moving unchanged computation outside a loop is Loop-Invariant Code Motion.' },
      { text: '(1) Register Allocation, (2) Lexical Scanning, (3) Constant Propagation', whyWrong: 'Register allocation belongs to target code generation, and lexical scanning is phase 1.' },
    ],
    explanation: 'Key machine-independent optimizations (Dragon Book):\n• Constant Folding: evaluate constant expressions at compile time (`3 * 4 + 2 -> 14`).\n• Loop-Invariant Code Motion (Frequency Reduction): hoist loop-constant calculations before the loop.\n• Dead Code Elimination: remove unreachable code or assignments whose results are never used.\n• Strength Reduction: replace costly operations with cheaper equivalents (`x * 8 -> x << 3`).',
    conceptSummary: 'Optimizations: Constant Folding (eval constants), Loop-Invariant Motion (hoist outside loop), Dead Code Elimination, CSE, Strength Reduction.',
    example: 'Replacing `i * 4` inside a loop with `t += 4` is classic Strength Reduction (multiplication -> addition).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Compiler Code Optimizations',
  });

  add(SUB_TOC, {
    questionText: 'What is the role of the "Symbol Table" in a compiler, and which compiler phases interact with it?',
    correctText: 'It is a central data structure (commonly a Hash Table) storing metadata about every identifier (name, type, scope, memory offset, parameters) and is accessed/updated across ALL six compiler phases.',
    distractors: [
      { text: 'It is used ONLY by the Lexical Analyzer and discarded before Syntax Analysis.', whyWrong: 'Lexical inserts identifier entries, Semantic populates/checks types & scopes, ICG/Code Gen reads memory offsets — ALL phases use the Symbol Table!' },
      { text: 'It stores only arithmetic operators like `+`, `-`, `*`, `/`.', whyWrong: 'The Symbol Table tracks user-defined identifiers (variables, functions, classes, labels), not language operators.' },
      { text: 'It is a lookup table inside the CRT video controller.', whyWrong: 'That is a Color Lookup Table (CLUT), completely unrelated to compilers.' },
    ],
    explanation: 'The Symbol Table acts as the shared database of a compiler across all 6 phases (typically implemented with scoped Hash Tables for $O(1)$ average lookup), recording each identifier’s name, data type, scope level, storage size/offset, and function signature.',
    conceptSummary: 'Symbol Table (typically scoped Hash Table) stores identifier metadata (type, scope, offset) and spans ALL 6 compiler phases.',
    example: 'When Semantic Analysis sees `x + y`, it queries the Symbol Table for the declared types of `x` and `y` to verify compatibility.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Compiler Symbol Table',
  });

  add(SUB_TOC, {
    questionText: 'What is the exact distinction between a Compiler, an Interpreter, a Linker, and a Loader?',
    correctText: 'A Compiler translates an entire high-level program into target/object code before execution; an Interpreter translates and executes code statement-by-statement at runtime; a Linker combines object files and libraries resolving external symbols into an executable; a Loader loads the executable from disk into RAM to begin execution.',
    distractors: [
      { text: 'A Linker translates assembly language into machine code, whereas an Assembler combines `.o` object files.', whyWrong: 'An ASSEMBLER translates assembly into object code; a LINKER combines multiple `.o` object files and libraries into one executable!' },
      { text: 'An Interpreter always produces a standalone `.exe` binary faster than a Compiler.', whyWrong: 'Compilers produce standalone executables that typically execute faster; interpreters execute source/bytecode directly at runtime without producing a native standalone binary.' },
      { text: 'A Loader removes syntax errors from source code before compilation.', whyWrong: 'The Loader is an OS utility that maps the final compiled & linked executable into main memory (RAM) and transfers control to `main`.' },
    ],
    explanation: 'Complete C/C++ build-to-run toolchain: Preprocessor -> Compiler (HLL to assembly) -> Assembler (assembly to relocatable object `.o`) -> Linker (resolves external references & merges libraries into executable `.exe`/ELF) -> Loader (OS loads executable into RAM & starts process).',
    conceptSummary: 'Toolchain: Preprocessor -> Compiler -> Assembler -> Linker (`.o` + libs -> executable) -> Loader (disk -> RAM).',
    example: 'Calling `printf()` in C compiles to an unresolved external symbol that the Linker resolves against the C standard library (`libc`).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_AU,
    priority: 'High',
    conceptTag: 'Compiler, Interpreter, Linker, Loader',
  });

  assert.equal(qs.length, 100, `Expected 100 questions in ch14-part2, got ${qs.length}`);
  return qs;
}
