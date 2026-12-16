// Textbook-grade Theory Builder for Chapter 03: Data Structures and Algorithm
// Grounded strictly in all 466 original uploaded PDF MCQs across all 24 subchapters (03-01 to 03-24).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH03_REFERENCES = [
  'Cormen, Leiserson, Rivest & Stein (CLRS), Introduction to Algorithms, 3rd/4th Ed., MIT Press',
  'Seymour Lipschutz, Data Structures (Schaum’s Outline Series), McGraw-Hill',
  'Ellis Horowitz, Sartaj Sahni & Sanguthevar Rajasekaran, Fundamentals of Computer Algorithms, Universities Press',
  'Ellis Horowitz & Sartaj Sahni, Fundamentals of Data Structures in C, Silicon Press',
  'NCERT Class XII Computer Science (Stacks, Queues, Searching, Sorting)',
];

const topicsPart1 = [
  // ==================== 03-01 ====================
  {
    subChapterId: '03-01',
    title: 'Data Structures: Definition, Classification, Storage Structure & Basic Operations',
    summaryIntro:
      'A Data Structure is a systematic mathematical and logical model for organizing, storing, and manipulating data in computer memory so that operations like searching, insertion, deletion, and traversal run efficiently.',
    definitions: [
      {
        term: 'Data Structure (DS)',
        englishDefinition:
          'A specialized format for organizing, processing, retrieving, and storing data along with a well-defined set of operations permitted on that data.',
        hinglishExplanation:
          'Data ko memory mein is tareeke se arrange karna ki usko access, update, aur search karna fast aur easy ho — jaise library mein books ko subject-wise shelves mein rakhna.',
      },
      {
        term: 'Storage Structure',
        englishDefinition:
          'The actual physical representation of a logical data structure in computer primary memory (RAM) or secondary storage.',
        hinglishExplanation:
          'Logical data structure (jaise Stack ya Tree) ko RAM mein actual bytes/pointers/arrays ke form mein store karne ka tareeka Storage Structure kehlata hai.',
      },
      {
        term: 'Abstract Data Type (ADT)',
        englishDefinition:
          'A mathematical specification of a data type defined purely by its behavior (values and operations) from the user point of view, hiding internal implementation details.',
        hinglishExplanation:
          'ADT batata hai ki "kya operations honge" (e.g., Push/Pop), lekin "kaise implement honge" (Array se ya Linked List se) ye hide rakhta hai.',
      },
    ],
    detailedContent: `### Why Data Structures Matter
Every program solves a problem by transforming input data into output data: **Program = Algorithm + Data Structure** (Niklaus Wirth). Choosing the wrong data structure can turn a millisecond task into an hour-long bottleneck. For example, searching a sorted array of 1 million records takes at most 20 comparisons with Binary Search, whereas scanning an unsorted linked list takes up to 1,000,000 comparisons.

### Classification of Data Structures
In standard Computer Science curricula (and repeatedly tested in BPSC TRE / UPPSC exams), data structures are broadly divided into **two primary types**:
1. **Primitive Data Structures:** Basic built-in types directly operated upon by machine instructions — **Integer (\`int\`), Floating-point (\`float\`/\`double\`), Character (\`char\`), Boolean (\`bool\`), and Pointer**.
2. **Non-Primitive Data Structures:** Derived from primitive types to represent collections of homogeneous or heterogeneous elements. These further split into:
   - **Linear Data Structures:** Elements form a sequential, one-to-one adjacency relationship (each element has a unique predecessor and successor, except endpoints). Examples: **Arrays, Linked Lists, Stacks, Queues**.
   - **Non-Linear Data Structures:** Elements form hierarchical (one-to-many) or network (many-to-many) relationships without a single linear sequence. Examples: **Trees, Graphs, Heaps, Tries**.

Another useful axis is **Static vs Dynamic**:
- **Static DS** (e.g., fixed-size C array) have a fixed memory size allocated at compile time.
- **Dynamic DS** (e.g., Linked List, Dynamic Tree) grow and shrink at runtime using heap memory.

### Six Fundamental Operations on Data Structures
Standard textbooks (Lipschutz) identify six core operations performed on any data structure:
1. **Traversing:** Visiting every record/element exactly once to process or display it.
2. **Searching:** Finding the location of a record matching a given key value.
3. **Inserting:** Adding a new record into the structure.
4. **Deleting:** Removing an existing record from the structure.
5. **Sorting:** Arranging elements in a logical order (ascending/descending).
6. **Merging:** Combining two similarly sorted structures into a single sorted structure.`,
    keyPoints: [
      'Data in data structures is fundamentally classified into 2 major categories: Primitive and Non-Primitive.',
      'The physical representation of a data structure in memory is formally called a Storage Structure.',
      'Linear DS = sequential adjacency (Array, Stack, Queue, Linked List); Non-Linear DS = hierarchical/network (Tree, Graph).',
      'Basic DS operations are Traversing, Searching, Inserting, Deleting, Sorting, and Merging — NOT compiling, debugging, or formatting.',
      'ADT separates interface (WHAT) from implementation (HOW).',
    ],
    tables: [
      {
        title: 'Classification of Data Structures at a Glance',
        headers: ['Category', 'Sub-Category', 'Examples', 'Memory Layout'],
        rows: [
          ['Primitive', 'Built-in Atomic', 'int, float, char, bool, pointer', 'Fixed byte size in RAM'],
          ['Non-Primitive', 'Linear (Static)', 'Array, Matrix', 'Contiguous memory block'],
          ['Non-Primitive', 'Linear (Dynamic)', 'Linked List, Stack (LL), Queue (LL)', 'Non-contiguous via pointers'],
          ['Non-Primitive', 'Non-Linear', 'Binary Tree, BST, AVL, B-Tree, Heap, Graph', 'Hierarchical / Networked nodes'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Hierarchy of Data Structures',
        caption: 'Standard textbook taxonomy separating Primitive vs Non-Primitive and Linear vs Non-Linear structures.',
        ascii: `                      DATA STRUCTURES
                     /               \\
            Primitive                 Non-Primitive
       (int, float, char,             /           \\
        bool, pointer)           Linear         Non-Linear
                                /  |  |  \\        /     \\
                           Array Stack Queue LL  Tree   Graph`,
      },
    ],
    commonMisconceptions: [
      'Confusing Data Type with Data Structure: `int` is a primitive data type, whereas an array of `int`s or a Binary Search Tree is a composite data structure.',
      'Assuming Stack and Queue are always dynamic: they are ADTs that can be implemented either statically (arrays) or dynamically (linked lists).',
    ],
    examTips: [
      'Direct PDF FAQ: "Representation of data structure in memory is known as ___" → **Storage Structure**.',
      'Direct PDF FAQ: "In data structure, data may be of ___ types" → **2 types** (Primitive and Non-Primitive).',
      'When asked "Which is NOT a basic operation on DS?", eliminate Traversing, Searching, Inserting, Deleting, Sorting, Merging.',
    ],
    realWorldApplications: [
      'Database indexes use B+ Trees; OS process schedulers use Priority Queues; Web browsers use Stacks for Back/Forward history.',
    ],
    connectionsToOtherTopics: ['Linear Structures (03-02)', 'Non-Linear Data Structures (03-03)', 'Complexity Analysis (03-07)'],
    pdfQuestionIds: ['ch03-q0001', 'ch03-q0002', 'ch03-q0003'],
  },

  // ==================== 03-02 (Topic 1 of 4) ====================
  {
    subChapterId: '03-02',
    title: 'Arrays & Matrices: Memory Addressing (Row/Column-Major) & Sparse Matrices',
    summaryIntro:
      'An Array is a contiguous, homogeneous collection of elements supporting O(1) random access via index arithmetic. Mastering Row-Major, Column-Major, 3D array address formulas, and Sparse Matrix storage is essential for scoring full marks on numerical MCQs.',
    definitions: [
      {
        term: 'Array',
        englishDefinition:
          'A finite, ordered collection of homogeneous elements stored in contiguous memory locations and accessed using an integer index.',
        hinglishExplanation:
          'Ek hi data type ke elements ko memory mein lagataar (ek ke baad ek) store karna, jisse kisi bhi index `A[i]` par direct O(1) time mein pahunch sakein.',
      },
      {
        term: 'Sparse Matrix vs Dense Matrix',
        englishDefinition:
          'A Sparse Matrix is a 2D array in which a high proportion of entries are zero; a Dense Matrix has mostly non-zero entries.',
        hinglishExplanation:
          'Jis matrix mein zyadaatar elements 0 hon use Sparse Matrix kehte hain, aur jisme zyadaatar non-zero hon use Dense Matrix. Sparse ko 3-tuple (Row, Col, Value) mein store karke memory bachate hain.',
      },
    ],
    detailedContent: `### Contiguous Memory & Length Calculation
For an array with arbitrary lower bound $L$ and upper bound $U$, denoted \`A[L : U]\`, the total number of elements along that dimension is **\`N = U - L + 1\`**. For a multi-dimensional array \`A[L1:U1, L2:U2, ..., Lk:Uk]\`, the total number of elements is the product of all dimension lengths: \`(U1 - L1 + 1) × (U2 - L2 + 1) × ... × (Uk - Lk + 1)\`.

### Row-Major Order vs Column-Major Order
RAM is strictly 1-dimensional (a linear sequence of byte addresses). To store a 2D matrix \`A[L1:U1, L2:U2]\` with \`R = U1 - L1 + 1\` rows and \`C = U2 - L2 + 1\` columns:
- **Row-Major Order (C, C++, Java, Python):** Elements are stored row by row — Row 0 completely, then Row 1, etc. The last index changes fastest.
- **Column-Major Order (FORTRAN, MATLAB, R):** Elements are stored column by column — Column 0 completely, then Column 1, etc. The first index changes fastest.

### 3D Array Address Calculation
For a 3D array \`A[L1:U1, L2:U2, L3:U3]\` with dimension lengths \`D1 = U1-L1+1\`, \`D2 = U2-L2+1\`, \`D3 = U3-L3+1\`, and effective offsets \`e1 = i - L1\`, \`e2 = j - L2\`, \`e3 = k - L3\`:
- **Row-Major:** \`LOC(A[i][j][k]) = Base + W × ((e1 × D2 + e2) × D3 + e3)\`
- **Column-Major:** \`LOC(A[i][j][k]) = Base + W × ((e3 × D2 + e2) × D1 + e1)\`

### Sparse & Triangular Matrices
Storing a 1000 × 1000 sparse matrix with only 500 non-zero entries wastes 99.95% RAM. Using a **3-Tuple (Triplet) Representation**, row 0 stores \`(totalRows, totalCols, nonZeroCount)\` and subsequent rows store \`(row, col, value)\` for each non-zero entry. For an $n \times n$ **Lower Triangular Matrix** (non-zero only for $i \ge j$, 1-based), total non-zero elements = \`n(n+1)/2\`, and row-major index of \`A[i][j]\` is \`i(i-1)/2 + j\`.`,
    keyPoints: [
      'Array random access `A[i]` takes **O(1)** time; insertion/deletion in the middle takes **O(n)** due to element shifting.',
      'Total elements in `A[L1:U1, L2:U2]` is `(U1 - L1 + 1) × (U2 - L2 + 1)` — never forget the `+ 1`!',
      'C/C++/Java use **Row-Major** order; FORTRAN/MATLAB use **Column-Major** order.',
      'A matrix with mostly zeros is a **Sparse Matrix**; mostly non-zeros is a **Dense Matrix**.',
    ],
    formulas: [
      {
        name: '1D Array Address Formula',
        formula: 'LOC(A[i]) = Base + W × (i - LB)',
        variables: 'Base = starting address, W = element size in bytes/words, LB = lower bound',
        derivationOrNote: 'Directly skips `(i - LB)` elements before index `i`.',
        example: 'Base = 1000, W = 4, LB = 0 → LOC(A[5]) = 1000 + 4×5 = 1020.',
      },
      {
        name: '2D Array Row-Major & Column-Major',
        formula: 'Row-Major: Base + W × [(i - L1) × C + (j - L2)]  |  Col-Major: Base + W × [(j - L2) × R + (i - L1)]',
        variables: 'R = U1 - L1 + 1 (rows), C = U2 - L2 + 1 (cols)',
        derivationOrNote: 'Row-major multiplies row offset by number of columns C; column-major multiplies column offset by number of rows R.',
      },
      {
        name: '3D Array Row-Major & Column-Major',
        formula: 'RM: Base + W × [(e1·D2 + e2)·D3 + e3]  |  CM: Base + W × [(e3·D2 + e2)·D1 + e1]',
        variables: 'Di = Ui - Li + 1, ei = idx_i - Li',
        derivationOrNote: 'Nested Horner-like evaluation from outermost to innermost index (RM) or innermost to outermost (CM).',
      },
    ],
    workedExamples: [
      {
        title: 'Total Elements & 3D Row-Major Address (Original PDF Pattern)',
        problem: 'Consider array E[-4 : 1, 6 : 10]. Find total elements. Also for A[2:8, -4:1, 6:10] with Base = 400 and W = 2 words, find Row-Major address of A[5, -1, 8].',
        steps: [
          'Part 1: Rows = 1 - (-4) + 1 = 6; Cols = 10 - 6 + 1 = 5. Total elements in E = 6 × 5 = 30.',
          'Part 2: Dimensions of A: D1 = 8 - 2 + 1 = 7, D2 = 1 - (-4) + 1 = 6, D3 = 10 - 6 + 1 = 5.',
          'Offsets for A[5, -1, 8]: e1 = 5 - 2 = 3, e2 = -1 - (-4) = 3, e3 = 8 - 6 = 2.',
          'Linear offset (Row-Major) = ((e1 × D2) + e2) × D3 + e3 = ((3 × 6) + 3) × 5 + 2 = 21 × 5 + 2 = 107.',
          'Address = Base + W × 107 = 400 + 2 × 107 = 614.',
        ],
        finalAnswer: 'Total elements in E = 30; Row-Major address of A[5, -1, 8] = 614.',
      },
    ],
    commonMisconceptions: [
      'Subtracting `U - L` without adding `1` (e.g., `-4 : 1` has `1 - (-4) + 1 = 6` elements, NOT 5!).',
      'Multiplying by R instead of C in Row-Major formula — remember: skipping 1 full row skips C (number of columns) elements!',
    ],
    examTips: [
      'Check whether the question asks for **Row-Major** or **Column-Major** AND check whether lower bound starts at 0, 1, or a negative number.',
      'Original PDF directly asks `E[-4:1, 6:10]` element count (= 30) and 3D address calculation for `A[2:8, -4:1, 6:10]`.',
    ],
    realWorldApplications: ['Image pixel buffers (2D/3D RGB tensors), scientific finite-element sparse matrices, NumPy strided ndarrays.'],
    connectionsToOtherTopics: ['Arrays in C (Ch 04)', 'Sparse Polynomial Representation (03-02)'],
    pdfQuestionIds: ['ch03-q0007', 'ch03-q0011', 'ch03-q0012'],
  },

  // ==================== 03-02 (Topic 2 of 4) ====================
  {
    subChapterId: '03-02',
    title: 'Stacks: LIFO ADT, Expression Conversions (Infix/Postfix/Prefix) & Applications',
    summaryIntro:
      'A Stack is a Last-In, First-Out (LIFO) linear data structure where all insertions (PUSH) and deletions (POP) happen at a single end called the TOP. Stacks power expression conversion/evaluation, recursion call frames, syntax parsing, and DFS traversal.',
    definitions: [
      {
        term: 'Stack (LIFO)',
        englishDefinition:
          'A linear Abstract Data Type permitting insertion (Push) and removal (Pop) strictly at one end called the Top, following the Last-In First-Out principle.',
        hinglishExplanation:
          'Plates ke dher (pile) jaisa structure: jo plate sabse aakhir mein rakhi gayi (Push), wahi sabse pehle uthayi jayegi (Pop).',
      },
      {
        term: 'Polish (Prefix) & Reverse Polish (Postfix) Notation',
        englishDefinition:
          'Parenthesis-free arithmetic notations invented by Jan Łukasiewicz: Prefix places operators before operands (`+ A B`), Postfix places operators after operands (`A B +`).',
        hinglishExplanation:
          'Infix (`A + B`) mein brackets aur precedence rules chahiye hote hain, jabki Prefix (`+AB`) aur Postfix (`AB+`) mein koi brackets nahi lagte aur computer stack se seedha evaluate kar leta hai.',
      },
    ],
    detailedContent: `### Core Stack Operations & Boundary Conditions
Using an array \`S[0..MAX-1]\` with integer \`top = -1\`:
- **PUSH(x):** If \`top == MAX - 1\`, report **Stack Overflow**; else \`S[++top] = x\`. Time: **O(1)**.
- **POP():** If \`top == -1\`, report **Stack Underflow**; else return \`S[top--]\`. Time: **O(1)**.
- **PEEK() / TOP():** Returns \`S[top]\` without removing it. Time: **O(1)**.

### Operator Precedence & Associativity Rules (Crucial for Conversions!)
1. **Highest:** Parentheses \`( )\`
2. **Exponentiation:** \`^\` or \`$\` — **Right-to-Left** associative! (So \`2^3^2 = 2^(3^2) = 512\`, NOT \`(2^3)^2 = 64\`)
3. **Multiplication / Division / Modulo:** \`*\`, \`/\`, \`%\` — **Left-to-Right** associative
4. **Addition / Subtraction:** \`+\`, \`-\` — **Left-to-Right** associative

### Infix to Postfix Algorithm (Shunting-Yard)
Scan infix expression left to right:
1. If symbol is an **operand**, append directly to output.
2. If \`(\`, push onto stack.
3. If \`)\`, pop and output until \`(\` is popped (discard both parentheses).
4. If **operator \`op\`**:
   - While stack top has **higher precedence**, OR (**equal precedence AND \`op\` is Left-Associative**), pop stack top to output.
   - Then push \`op\` onto stack. (Note: for right-associative \`^\`, do NOT pop an equal-precedence \`^\`!).
5. At end of input, pop all remaining operators to output.

### Infix to Prefix Conversion (Safe 3-Step Method)
1. **Reverse** the infix string, swapping \`(\` with \`)\` and \`)\` with \`(\`.
2. Convert to postfix using **flipped associativity** (pop on strictly higher precedence for left-associative ops; pop on greater-or-equal for right-associative \`^\`).
3. **Reverse** the resulting string!
*(Note: Prefix is generally NOT simply the reverse of Postfix! For example, \`A - B\` has postfix \`AB-\` whose reverse is \`-BA\`, whereas true prefix is \`-AB\`!)*

### Postfix Evaluation Using a Stack
Scan postfix left to right:
1. If **operand**, \`PUSH(val)\`.
2. If **binary operator \`op\`**, \`op2 = POP()\` (first popped = right operand!), \`op1 = POP()\` (second popped = left operand!), then \`PUSH(op1 op op2)\`.
3. Final element left on stack is the answer!
*(Notice the PUSH/POP count in a stack machine: for an expression with \`k\` operands and \`k - 1\` binary operators, evaluating via RPN performs \`k\` operand PUSHes + \`(k-1)\` result PUSHes = \`2k-1\` PUSHes, or if counting raw stack operations carefully: each binary operator does 2 POPs and 1 PUSH, plus \`k\` initial operand PUSHes and 1 final POP to read result.)*

### Classic Applications of Stack
- **Recursion & Function Call Management** (Activation Records / Stack Frames)
- **Expression Conversion & Evaluation** (Infix → Postfix/Prefix)
- **Parenthesis / Bracket Balancing** in compilers
- **Depth-First Search (DFS)** in graphs and iterative tree traversals
- **Undo/Redo** operations & Browser Back button
- **Backtracking** algorithms (Maze, N-Queens)`,
    keyPoints: [
      'Stack follows **LIFO** (Last-In First-Out); Queue follows **FIFO** (First-In First-Out).',
      'In postfix evaluation, the **first popped** element is the **right operand (`op2`)** and the **second popped** is the **left operand (`op1`)** — critical for `-`, `/`, and `^`!',
      'Exponentiation `^` is **Right-to-Left** associative; `+`, `-`, `*`, `/` are **Left-to-Right** associative.',
      'Prefix is **NOT** equal to the reverse of Postfix (`A-B`: Postfix `AB-`, Reverse `-BA`, Prefix `-AB`).',
      'DFS uses a **Stack**; BFS uses a **Queue**.',
    ],
    tables: [
      {
        title: 'Infix, Prefix & Postfix Examples',
        headers: ['Infix Expression', 'Prefix (Polish)', 'Postfix (Reverse Polish)'],
        rows: [
          ['A + B * C', '+ A * B C', 'A B C * +'],
          ['A * (B + C) / D', '/ * A + B C D', 'A B C + * D /'],
          ['(A * B + C) / (E - F * G)', '/ + * A B C - E * F G', 'A B * C + E F G * - /'],
          ['A - B - D * E / F + B * C', '+ - - A B / * D E F * B C', 'A B - D E * F / - B C * +'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Stack Push & Pop LIFO Mechanism',
        caption: 'All insertions and deletions occur exclusively at TOP.',
        ascii: `   PUSH(30)           POP() -> returns 30
      |                      ^
      v                      |
   +------+               +------+
   |  30  | <--- TOP      |      |
   +------+               +------+
   |  20  |               |  20  | <--- TOP
   +------+               +------+
   |  10  |               |  10  |
   +------+               +------+`,
      },
    ],
    codeSnippets: [
      {
        title: 'Postfix Evaluation in C',
        language: 'c',
        code: `#include <stdio.h>
#include <ctype.h>
#include <math.h>

int evalPostfix(const char *exp) {
    int st[50], top = -1;
    for (int i = 0; exp[i] != '\\0'; i++) {
        char ch = exp[i];
        if (isdigit(ch)) {
            st[++top] = ch - '0';
        } else {
            int b = st[top--]; // Right operand (popped first!)
            int a = st[top--]; // Left operand (popped second!)
            if (ch == '+') st[++top] = a + b;
            else if (ch == '-') st[++top] = a - b;
            else if (ch == '*') st[++top] = a * b;
            else if (ch == '/') st[++top] = a / b;
            else if (ch == '^') st[++top] = (int)pow(a, b);
        }
    }
    return st[top];
}

int main() {
    printf("Result = %d\\n", evalPostfix("823^/23*+51*-"));
    return 0;
}`,
        output: 'Result = 2',
        explanation:
          'Traces the exact PDF MCQ expression `823^/23*+51*-`: `2^3 = 8`, `8/8 = 1`, `2*3 = 6`, `1+6 = 7`, `5*1 = 5`, `7-5 = 2`.',
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating Postfix `8 2 3 ^ / 2 3 * + 5 1 * -` (Original PDF Question)',
        problem: 'Evaluate the single-digit postfix expression `8 2 3 ^ / 2 3 * + 5 1 * -` using a stack.',
        steps: [
          'Push 8, 2, 3 → Stack: [8, 2, 3]',
          'Read `^`: pop 3 (op2), pop 2 (op1), compute 2^3 = 8, push 8 → Stack: [8, 8]',
          'Read `/`: pop 8, pop 8, compute 8 / 8 = 1, push 1 → Stack: [1]',
          'Push 2, 3 → Stack: [1, 2, 3]',
          'Read `*`: pop 3, pop 2, compute 2 * 3 = 6, push 6 → Stack: [1, 6]',
          'Read `+`: pop 6, pop 1, compute 1 + 6 = 7, push 7 → Stack: [7]',
          'Push 5, 1 → Stack: [7, 5, 1]',
          'Read `*`: pop 1, pop 5, compute 5 * 1 = 5, push 5 → Stack: [7, 5]',
          'Read `-`: pop 5, pop 7, compute 7 - 5 = 2, push 2 → Stack: [2]',
        ],
        finalAnswer: '2 (and maximum stack depth reached = 3).',
      },
    ],
    commonMisconceptions: [
      'Swapping operands on `-` or `/`: if stack has `[8, 2]` (2 on top) and `/` arrives, it computes `8 / 2 = 4`, NEVER `2 / 8`!',
      'Claiming Prefix is the exact reverse of Postfix — FALSE for non-commutative operators (`-`, `/`, `^`).',
    ],
    examTips: [
      'Parenthesize the infix expression strictly by precedence & associativity first, then move each operator to the opening `(` for Prefix or closing `)` for Postfix — zero mistakes!',
      'Count permutations producible by a stack for `1..n`: equals the **Catalan number** `C_n = (2n)! / ((n+1)! n!)`.',
    ],
    realWorldApplications: ['JVM/CPython bytecode evaluation stack, compiler recursive-descent parsers, browser history & IDE undo stacks.'],
    connectionsToOtherTopics: ['Recursion Call Stack (Ch 04)', 'DFS Graph Traversal (03-03)'],
    pdfQuestionIds: ['ch03-q0004', 'ch03-q0005', 'ch03-q0006', 'ch03-q0008', 'ch03-q0009', 'ch03-q0010', 'ch03-q0013', 'ch03-q0014', 'ch03-q0015'],
  },

  // ==================== 03-02 (Topic 3 of 4) ====================
  {
    subChapterId: '03-02',
    title: 'Queues: Linear Queue, Circular Queue, Deque & Priority Queue',
    summaryIntro:
      'A Queue is a First-In, First-Out (FIFO) linear data structure where insertions (Enqueue) occur at the REAR and deletions (Dequeue) occur at the FRONT. Variants like Circular Queue, Deque, and Priority Queue solve memory wastage and scheduling problems.',
    definitions: [
      {
        term: 'Queue (FIFO)',
        englishDefinition:
          'A linear Abstract Data Type in which elements are added at one end (Rear/Tail) and removed from the opposite end (Front/Head), preserving arrival order.',
        hinglishExplanation:
          'Ticket counter ki line jaisa: jo pehle aaya (Enqueue at Rear), wahi pehle bahar niklega (Dequeue from Front).',
      },
      {
        term: 'Circular Queue',
        englishDefinition:
          'A fixed-size array-based queue whose last index wraps around to index 0 using modulo arithmetic, eliminating the false-overflow problem of linear array queues.',
        hinglishExplanation:
          'Array ke aakhiri slot ke baad `rear` ghoom kar wapas index 0 par aa jata hai (`(rear + 1) % N`), jisse aage khali hue slots dobara use ho sakein.',
      },
      {
        term: 'Deque (Double-Ended Queue)',
        englishDefinition:
          'A generalized queue allowing insertion and deletion at both Front and Rear ends. Input-restricted deque restricts insertion to one end; Output-restricted deque restricts deletion to one end.',
        hinglishExplanation:
          'Aisa queue jisme dono ends (Front aur Rear) se insertion aur deletion dono possible hon — yeh Stack aur Queue dono ka kaam kar sakta hai.',
      },
    ],
    detailedContent: `### Linear Queue & False Overflow
In a simple array queue \`Q[0..N-1]\` with \`front = -1, rear = -1\`:
- **Enqueue(x):** If \`rear == N - 1\`, overflow; else \`Q[++rear] = x\`.
- **Dequeue():** If \`front == -1 || front > rear\`, underflow; else return \`Q[front++]\`.
- **Drawback (False Overflow):** Even if elements are dequeued from the front leaving empty slots \`0..front-1\`, \`rear == N - 1\` still signals FULL!

### Circular Queue Arithmetic (Exam Favorite!)
In a Circular Queue of array size \`N\`:
- **Advance pointers:** \`rear = (rear + 1) % N\`, \`front = (front + 1) % N\`.
- **Method A (Empty slot convention, max capacity = \`N - 1\`):**
  - Empty: \`front == rear\`
  - Full: \`(rear + 1) % N == front\`
  - Current element count: \`(rear - front + N) % N\`
- **Method B (\`front = -1, rear = -1\` convention, max capacity = \`N\`):**
  - Empty: \`front == -1\`
  - Full: \`(rear + 1) % N == front\` (same full check!)
  - Single element dequeue: if \`front == rear\`, reset \`front = rear = -1\`.

### Priority Queue
Every element carries a **priority key**; dequeue always removes the highest-priority (or lowest-key) element regardless of arrival order (ties broken by FIFO).
- Unsorted Array: Insert **O(1)**, Delete-Max **O(n)**
- Sorted Array: Insert **O(n)**, Delete-Max **O(1)**
- **Binary Heap (Optimal standard):** Insert **O(log n)**, Delete-Max **O(log n)**, Peek-Max **O(1)**.

### Implementing Queue with Two Stacks & Stack with Two Queues
- **Queue using 2 Stacks (\`S1\`, \`S2\`):** Push to \`S1\` in O(1); on Dequeue, if \`S2\` is empty, transfer all from \`S1\` to \`S2\` and pop \`S2\` → **Amortized O(1)** per operation!
- **Stack using 2 Queues (\`Q1\`, \`Q2\`):** Either make Push O(n) and Pop O(1), or Push O(1) and Pop O(n).`,
    keyPoints: [
      'Circular Queue full condition: `(rear + 1) % N == front` (avoids false overflow of linear array queues).',
      'Deque can simulate **both** a Stack and a Queue.',
      'Priority Queue is most efficiently implemented using a **Binary Heap** (`O(log n)` insert & delete-max).',
      'Minimum **2 stacks** are required to implement a Queue (and **2 queues** for a Stack).',
      'Classic Queue applications: **BFS**, OS Round-Robin CPU Scheduling, Printer Spooling, Keyboard/Network I/O buffers.',
    ],
    formulas: [
      {
        name: 'Circular Queue Full & Count Formulas',
        formula: 'Full: (rear + 1) % N == front  |  Count (when front != -1): (rear - front + N) % N + 1',
        variables: 'N = capacity of circular array',
        derivationOrNote: 'Modulo N wraps index N-1 seamlessly back to 0. Under the empty-sentinel convention (front==rear means empty), count is `(rear - front + N) % N`.',
        example: 'N = 8, front = 5, rear = 2 (Method B) → Count = (2 - 5 + 8) % 8 + 1 = 6 elements.',
      },
    ],
    tables: [
      {
        title: 'Comparison of Queue Variants',
        headers: ['Variant', 'Insertion End', 'Deletion End', 'Key Use Case'],
        rows: [
          ['Linear Queue', 'Rear only', 'Front only', 'Simple FIFO buffers (linked list avoids waste)'],
          ['Circular Queue', 'Rear (wrap-around)', 'Front (wrap-around)', 'Fixed-size ring buffers, OS Round-Robin'],
          ['Input-Restricted Deque', 'Rear only', 'Front & Rear', 'Job stealing with single intake'],
          ['Output-Restricted Deque', 'Front & Rear', 'Front only', 'Priority front-insertion buffers'],
          ['Priority Queue', 'Any (by priority)', 'Highest priority first', 'Dijkstra, Prim, Huffman, OS Scheduling'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking a Circular Queue of size N using the sentinel `front == rear` empty test can hold N elements — it holds **N - 1** elements (1 slot distinguishes Full from Empty unless a `count` variable is kept).',
    ],
    examTips: [
      'Remember `BFS = Queue` and `DFS = Stack` — one of the highest-frequency MCQs in Ch 03!',
      'Round-Robin CPU scheduling uses a **Circular Queue**; Shortest-Job-First (SJF) uses a **Priority Queue (Min-Heap)**.',
    ],
    realWorldApplications: ['Network packet ring buffers, message brokers (Kafka/RabbitMQ), OS ready queues, print spoolers.'],
    connectionsToOtherTopics: ['BFS Graph Traversal (03-03)', 'Binary Heaps (03-03 & 03-11)', 'CPU Scheduling (Ch 06)'],
    pdfQuestionIds: [],
  },

  // ==================== 03-02 (Topic 4 of 4) ====================
  {
    subChapterId: '03-02',
    title: 'Linked Lists: Singly, Doubly, Circular Linked Lists & Pointer Operations',
    summaryIntro:
      'A Linked List is a dynamic linear data structure composed of non-contiguous Nodes connected via pointers. Unlike arrays, linked lists support O(1) insertion/deletion given a node pointer without shifting elements, at the cost of O(n) sequential access and extra pointer overhead.',
    definitions: [
      {
        term: 'Singly Linked List (SLL)',
        englishDefinition:
          'A sequence of nodes where each node contains a data field and a single `next` pointer referencing the subsequent node, with the last node pointing to `NULL`.',
        hinglishExplanation:
          'Ek chain jisme har dabba (Node) apna data rakhta hai aur agle dabbe ka address (`next` pointer); aakhiri node ka `next = NULL` hota hai.',
      },
      {
        term: 'Doubly Linked List (DLL)',
        englishDefinition:
          'A linked list where every node maintains two pointers — `prev` (to the predecessor) and `next` (to the successor) — enabling bidirectional traversal and O(1) deletion of any given node.',
        hinglishExplanation:
          'Har node mein do pointers hote hain (`prev` aur `next`), jisse aage aur peeche dono direction mein chal sakte hain aur kisi bhi node ko delete karna O(1) mein ho jata hai.',
      },
      {
        term: 'Circular Linked List (CLL)',
        englishDefinition:
          'A linked list in which the last node’s `next` pointer links back to the first node (`head`) instead of `NULL`, forming a closed ring.',
        hinglishExplanation:
          'Aakhiri node `NULL` ko point karne ke bajaye wapas `head` node ko point karta hai — jaise Round-Robin scheduling mein processes ghoomte hain.',
      },
    ],
    detailedContent: `### Array vs Linked List Trade-offs
Arrays store elements contiguously, giving **O(1) random access** and superior **CPU cache locality**, whereas Linked Lists allocate nodes dynamically on the Heap, allowing **dynamic resizing** and **O(1) insertion/deletion** once the position pointer is known — without shifting memory blocks.

### Pointer Complexity Nuances (Classic GATE / BPSC Traps!)
1. **Insert at Beginning (SLL):** Update \`newNode->next = head; head = newNode;\` → **O(1)**.
2. **Insert at End (SLL):** **O(n)** if only \`head\` is maintained; **O(1)** if a \`tail\` pointer is also maintained!
3. **Delete Last Node (SLL):** Even with a \`tail\` pointer, deleting the last node in a **Singly** Linked List takes **O(n)** because you must find the *second-last* node to set its \`next = NULL\`. In a **Doubly** Linked List with \`tail\`, it takes **O(1)** via \`tail->prev\`!
4. **Deleting a Node Given ONLY a Pointer \`p\` to It (SLL):** If \`p\` is NOT the last node, copy \`p->next->data\` into \`p->data\` and delete \`p->next\` in **O(1)**! (If \`p\` can be the last node, worst-case is **O(n)** unless a dummy sentinel exists.)
5. **Circular Linked List with Single Pointer \`last\`:** Maintaining a pointer to the **last** node (instead of \`head\`) allows **O(1)** access to BOTH the front (\`last->next\`) and the rear (\`last\`) — ideal for implementing a Queue with a single pointer!

### Classic Applications
- Implementing dynamic Stacks, Queues, Adjacency Lists for Graphs, and Separate Chaining buckets in Hash Tables.
- **Polynomial Representation & Addition:** Each node stores \`(coeff, exp, next)\`, saving space for sparse polynomials like \`5x^100 + 3x^2 + 1\`.
- **LRU Cache:** Doubly Linked List + Hash Map gives **O(1)** \`get\` and \`put\`.`,
    keyPoints: [
      'Arrays allow **O(1)** random access; Linked Lists require **O(n)** sequential search (Binary Search is NOT efficient on standard linked lists!).',
      'Deleting the last node of a Singly Linked List takes **O(n)** even with a `tail` pointer, but **O(1)** in a Doubly Linked List.',
      'A Circular Linked List keeping a pointer to the **last** node supports **O(1)** insertion at both front and rear.',
      'Reversing a Singly Linked List iteratively takes **O(n)** time and **O(1)** extra space using 3 pointers (`prev`, `curr`, `next`).',
      'Detecting a cycle in a linked list uses **Floyd’s Tortoise and Hare** (slow/fast pointers) in **O(n)** time and **O(1)** space.',
    ],
    tables: [
      {
        title: 'Time Complexity: Array vs SLL vs DLL vs CLL (with tail)',
        headers: ['Operation', 'Array', 'SLL (head only)', 'DLL (head & tail)', 'CLL (tail ptr)'],
        rows: [
          ['Access i-th element', 'O(1)', 'O(n)', 'O(n)', 'O(n)'],
          ['Insert at Beginning', 'O(n)', 'O(1)', 'O(1)', 'O(1)'],
          ['Insert at End', 'O(1)*', 'O(n)', 'O(1)', 'O(1)'],
          ['Delete First Node', 'O(n)', 'O(1)', 'O(1)', 'O(1)'],
          ['Delete Last Node', 'O(1)', 'O(n)', 'O(1)', 'O(n)'],
          ['Delete Given Node Ptr', 'O(n)', 'O(1) non-tail / O(n) tail', 'O(1)', 'O(n) worst'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Singly vs Doubly vs Circular Linked List Memory Layout',
        caption: 'Pointer links between heap-allocated nodes.',
        ascii: `Singly LL:   head -> [10|*] -> [20|*] -> [30|NULL]

Doubly LL:   head -> [NULL|10|*] <-> [*|20|*] <-> [*|30|NULL] <- tail

Circular LL:         +-----------------------------+
                     v                             |
                    [10|*] -> [20|*] -> [30|*] ----+  <- last`,
      },
    ],
    codeSnippets: [
      {
        title: 'Reversing a Singly Linked List in O(n) Time & O(1) Space',
        language: 'c',
        code: `struct Node {
    int data;
    struct Node *next;
};

struct Node* reverseList(struct Node *head) {
    struct Node *prev = NULL, *curr = head, *nextNode = NULL;
    while (curr != NULL) {
        nextNode = curr->next; // Save next link
        curr->next = prev;     // Reverse pointer
        prev = curr;           // Advance prev
        curr = nextNode;       // Advance curr
    }
    return prev; // New head
}`,
        output: '10 -> 20 -> 30 -> NULL  becomes  30 -> 20 -> 10 -> NULL',
        explanation: 'Three pointers (`prev`, `curr`, `nextNode`) reverse every `next` link in a single O(n) pass with O(1) auxiliary space.',
      },
    ],
    commonMisconceptions: [
      'Believing Binary Search runs in O(log n) on a sorted Linked List — FALSE! Finding the middle node takes O(n), making Binary Search on a linked list **O(n)** overall.',
    ],
    examTips: [
      'Remember: Deleting a node from an SLL when given a pointer to it takes **O(1)** ONLY if it is not the last node; worst-case (last node) requires **O(n)** to reach its predecessor!',
    ],
    realWorldApplications: ['OS free-memory lists, music playlist next/previous navigation (DLL), hash table separate chaining, LRU caches.'],
    connectionsToOtherTopics: ['Self-Referential Structures in C (Ch 04)', 'Separate Chaining Hashing (03-04)'],
    pdfQuestionIds: [],
  },

  // ==================== 03-03 (Topic 1 of 4) ====================
  {
    subChapterId: '03-03',
    title: 'Trees & Binary Trees: Structural Properties, Traversals & Threaded Binary Trees',
    summaryIntro:
      'A Tree is a connected, acyclic hierarchical data structure with N nodes and N-1 edges. Binary Trees limit every node to at most 2 children and yield crisp mathematical invariants, traversal reconstructions, and Threaded Binary Trees that eliminate stack/recursion overhead.',
    definitions: [
      {
        term: 'Binary Tree',
        englishDefinition:
          'A finite set of nodes that is either empty or consists of a root node and two disjoint binary trees called the left subtree and right subtree.',
        hinglishExplanation:
          'Ek aisa tree jisme har node ke zyada se zyada 2 children ho sakte hain (0, 1, ya 2) — aur left child alag hota hai right child se.',
      },
      {
        term: 'Threaded Binary Tree',
        englishDefinition:
          'A binary tree in which unused `NULL` left/right child pointers are replaced with special pointers ("threads") pointing to the node’s Inorder Predecessor (left thread) and/or Inorder Successor (right thread).',
        hinglishExplanation:
          'Binary tree ke khali (`NULL`) pointers waste hone ke bajaye Inorder predecessor ya successor ko point karte hain, jisse bina recursion aur bina stack ke fast Inorder traversal ho sake.',
      },
    ],
    detailedContent: `### Essential Binary Tree Types (Know Exact Distinctions!)
1. **Strict / Full / Proper Binary Tree:** Every internal node has **either 0 or 2 children** (no node has 1 child). If it has $I$ internal (non-leaf) nodes, it has $L = I + 1$ leaves and total nodes $N = 2I + 1 = 2L - 1$.
2. **Perfect Binary Tree:** All internal nodes have 2 children AND all leaves are at the **exact same level** $h$. Total nodes $= 2^{h+1} - 1$ (taking root at level 0) or $2^h - 1$ (taking root at level 1).
3. **Complete Binary Tree (CBT):** All levels are completely filled except possibly the last level, which is filled strictly from **left to right**. (Used by Binary Heaps!).
4. **Degenerate / Skewed Binary Tree:** Every internal node has exactly 1 child — degrades into a Linked List of height $N - 1$.

### Fundamental Binary Tree Invariants
- **Degree-2 vs Leaf Theorem:** In ANY non-empty binary tree, if $n_0$ = number of leaf nodes (degree 0) and $n_2$ = number of nodes with degree 2, then **$n_0 = n_2 + 1$** (independent of $n_1$!).
- **Empty / NULL Pointers:** A binary tree with $N$ nodes has $2N$ total pointer fields, of which $N - 1$ point to children, leaving **$N + 1$ NULL pointers** (which Threaded Binary Trees repurpose!).
- **Max nodes at level $i$ (root = level 0):** $2^i$. (If root = level 1, max nodes at level $k$ is $2^{k-1}$).
- **Min height for $N$ nodes:** $\lfloor \log_2 N \rfloor$ (root at height 0); **Max height:** $N - 1$ (skewed).

### Binary Tree Traversals (All $O(N)$ Time)
- **Preorder (Root → Left → Right):** Root is ALWAYS the **first** element. Used to clone a tree or produce Prefix expressions.
- **Inorder (Left → Root → Right):** Produces **sorted ascending order** in a BST!
- **Postorder (Left → Right → Root):** Root is ALWAYS the **last** element. Used to safely delete/free a tree or produce Postfix expressions.
- **Level-Order (BFS):** Uses a **Queue** to visit level by level.

### Unique Tree Reconstruction Rule (Major Exam Favorite!)
- **Inorder + Preorder** → **Uniquely** determines the Binary Tree!
- **Inorder + Postorder** → **Uniquely** determines the Binary Tree!
- **Preorder + Postorder alone** → **NOT unique** for general binary trees (it IS unique only for a **Strict/Full** binary tree!).
- **BST Exception:** For a **Binary Search Tree**, **Preorder alone** (or **Postorder alone**) IS sufficient because Inorder is simply the sorted sequence of the keys!`,
    keyPoints: [
      'In any binary tree: `Number of leaf nodes (n0) = Number of degree-2 nodes (n2) + 1` (so `n2 = n0 - 1`).',
      'A Full/Strict Binary Tree with `i` non-leaf (internal) nodes has `2i + 1` total nodes and `i + 1` leaves.',
      'A binary tree with `N` nodes has exactly `N + 1` NULL pointers; Threaded Binary Trees utilize these NULL links for stack-free Inorder traversal.',
      'Unique reconstruction of a general binary tree REQUIRES **Inorder** paired with either Preorder or Postorder.',
      'For a BST, **Preorder alone** uniquely determines the tree (sort Preorder to get Inorder!).',
    ],
    formulas: [
      {
        name: 'Leaf vs Degree-2 Node Relation',
        formula: 'n0 = n2 + 1  ⇒  n2 = n0 - 1',
        variables: 'n0 = leaves (degree 0), n2 = nodes with 2 children',
        derivationOrNote: 'Total nodes N = n0 + n1 + n2, and total edges = N - 1 = n1 + 2·n2. Equating gives n0 = n2 + 1.',
        example: 'If a binary tree has 10 leaf nodes, it MUST have exactly 9 nodes of degree 2.',
      },
      {
        name: 'Full Binary Tree & Level Bounds',
        formula: 'Max nodes at level L (0-based) = 2^L  |  Max total nodes in height h = 2^(h+1) - 1',
        variables: 'L = level index, h = height (edges from root to deepest leaf)',
        derivationOrNote: 'Under 1-based level convention (root at level 1), a complete/perfect binary tree of 5 levels has max 2^5 - 1 = 31 nodes (min 16 nodes).',
      },
    ],
    workedExamples: [
      {
        title: 'Reconstructing Postorder from Inorder & Preorder (Original PDF Pattern)',
        problem: 'Given Inorder = `Q S P T R U` and Preorder = `P Q S R T U`, find the Postorder traversal.',
        steps: [
          'First element of Preorder is `P` → Root = `P`.',
          'Split Inorder `Q S | P | T R U`: Left subtree Inorder = `Q S`, Right subtree Inorder = `T R U`.',
          'Corresponding Preorder splits: Left Preorder = `Q S` (root `Q`, right child `S`), Right Preorder = `R T U` (root `R`, left child `T`, right child `U`).',
          'Postorder of Left (`Q` with right child `S`) = `S Q`.',
          'Postorder of Right (`R` with left `T`, right `U`) = `T U R`.',
          'Combine (Left + Right + Root): `S Q T U R P`.',
        ],
        finalAnswer: 'Postorder traversal = `S Q T U R P`.',
      },
    ],
    commonMisconceptions: [
      'Mixing up 0-based vs 1-based tree height/level conventions: always check whether the root is called level 0 (max nodes = `2^(h+1)-1`) or level 1 (max nodes = `2^L - 1`).',
      'Assuming Preorder + Postorder uniquely defines any binary tree — FALSE unless the tree is strictly full.',
    ],
    examTips: [
      'PDF FAQ: "A binary tree T has n leaf nodes. The number of nodes of degree 2 is ___" → **`n - 1`**.',
      'PDF FAQ: "A full binary tree with `a` non-leaf nodes contains ___ nodes" → **`2a + 1`**.',
      'PDF FAQ: "A threaded binary tree replaces NULL pointers with ___" → **inorder predecessor/successor threads**.',
    ],
    realWorldApplications: ['Abstract Syntax Trees (AST) in compilers, HTML DOM trees, file system directories, expression evaluation trees.'],
    connectionsToOtherTopics: ['BST & AVL Trees (03-03)', 'Red-Black & B-Trees (03-09, 03-10)'],
    pdfQuestionIds: ['ch03-q0110', 'ch03-q0117', 'ch03-q0118', 'ch03-q0119', 'ch03-q0120'],
  },

  // ==================== 03-03 (Topic 2 of 4) ====================
  {
    subChapterId: '03-03',
    title: 'Binary Search Trees (BST) & AVL Self-Balancing Trees',
    summaryIntro:
      'A Binary Search Tree maintains the ordering invariant Left < Root < Right for fast searching, while an AVL Tree enforces a strict Balance Factor in {-1, 0, +1} via LL, RR, LR, and RL rotations to guarantee O(log n) worst-case height.',
    definitions: [
      {
        term: 'Binary Search Tree (BST)',
        englishDefinition:
          'A binary tree in which for every node `x`, all keys in `x.left` are strictly less than `x.key`, and all keys in `x.right` are greater than `x.key` (recursively across all subtrees).',
        hinglishExplanation:
          'Har node ke left subtree mein saari values usse chhoti hoti hain aur right subtree mein saari badi — isliye Inorder traversal hamesha sorted order deta hai.',
      },
      {
        term: 'AVL Tree (Adelson-Velsky and Landis)',
        englishDefinition:
          'A strictly height-balanced BST in which the Balance Factor `BF(x) = height(left) - height(right)` of every node lies in `{-1, 0, +1}`.',
        hinglishExplanation:
          'Self-balancing BST jisme kisi bhi node ke left aur right subtree ki height ka difference kabhi 1 se zyada nahi ho sakta; agar `|BF| >= 2` ho toh rotation karke balance kar dete hain.',
      },
    ],
    detailedContent: `### BST Operations & Deletion Cases
- **Search / Insert:** Compare with root and descend left or right. Average **O(log n)**; Worst-case **O(n)** when keys are inserted in sorted order (skewed tree!).
- **Minimum / Maximum:** Leftmost node / Rightmost node.
- **Deletion has 3 cases:**
  1. **Leaf node:** Simply remove it.
  2. **One child:** Replace node with its single child.
  3. **Two children:** Replace node's key with its **Inorder Successor** (leftmost node in right subtree) OR **Inorder Predecessor** (rightmost node in left subtree), then delete that successor/predecessor (which has at most 1 child!).

### Counting Distinct BSTs (Catalan Number!)
The number of structurally distinct BSTs (and also unlabeled binary trees) that can be constructed from $n$ distinct keys is the **$n$-th Catalan Number**:
\`C(n) = (2n)! / ((n + 1)! × n!)\`
- $n = 1 \Rightarrow 1$, $n = 2 \Rightarrow 2$, $n = 3 \Rightarrow 5$, **$n = 4 \Rightarrow 14$**, **$n = 5 \Rightarrow 42$**.

### AVL Tree Rotations (Single vs Double)
When an insertion or deletion causes an ancestor node to reach \`BF = +2\` or \`-2\`, rebalance at the **lowest unbalanced ancestor**:
1. **LL Imbalance (Inserted in Left subtree of Left child):** Perform **Single Right Rotation (LL Rotation)**.
2. **RR Imbalance (Inserted in Right subtree of Right child):** Perform **Single Left Rotation (RR Rotation)**.
3. **LR Imbalance (Inserted in Right subtree of Left child):** Perform **Double Rotation (Left on left child, then Right on root)**.
4. **RL Imbalance (Inserted in Left subtree of Right child):** Perform **Double Rotation (Right on right child, then Left on root)**.

### Minimum Nodes in an AVL Tree of Height $h$
Using height of single node = 0: \`N(0) = 1\`, \`N(1) = 2\`, and **\`N(h) = N(h-1) + N(h-2) + 1\`** (Fibonacci-like growth: \`1, 2, 4, 7, 12, 20, 33...\`). This proves AVL height is bounded by \`h < 1.44 log2(n + 2)\` — strictly tighter than Red-Black Trees (\`2 log2(n+1)\`), so AVL gives faster lookups while Red-Black requires fewer rotations on insert/delete.`,
    keyPoints: [
      'Inorder traversal of any BST ALWAYS produces keys in **sorted ascending order**.',
      'Number of distinct BSTs with `n` distinct keys = **Catalan number `C_n`** (`n=3 → 5`, `n=4 → 14`, `n=5 → 42`).',
      'AVL Balance Factor `BF = h(L) - h(R)` must stay in `{-1, 0, +1}`; imbalance occurs when `|BF| = 2`.',
      'Single rotations = **LL and RR**; Double rotations = **LR and RL**.',
      'AVL insertion needs at most **1 rotation (single or double)** (`O(1)` rotations); AVL deletion may need up to **O(log n)** rotations up to the root.',
    ],
    formulas: [
      {
        name: 'Catalan Number (Distinct BSTs with n Keys)',
        formula: 'C_n = (2n)! / ((n + 1)! · n!)',
        variables: 'n = number of distinct keys',
        derivationOrNote: 'Also counts valid parenthesizations, stack-sortable permutations, and unlabeled binary trees.',
        example: 'For n = 4 keys: C_4 = 8! / (5! × 4!) = 40320 / (120 × 24) = 14.',
      },
      {
        name: 'AVL Minimum Nodes Recurrence',
        formula: 'N(h) = N(h - 1) + N(h - 2) + 1,  N(0) = 1, N(1) = 2',
        variables: 'h = height (root-only tree has h = 0)',
        derivationOrNote: 'Yields N(h) = F(h+3) - 1, proving height h ≤ 1.44 log2(n+2).',
        example: 'Minimum nodes in AVL tree of height 3 (root=0): N(2)=4, N(3)=7.',
      },
    ],
    diagrams: [
      {
        title: 'AVL Single Right (LL) & Double (LR) Rotations',
        caption: 'Restoring Balance Factor to {-1, 0, +1} while preserving BST Inorder sequence.',
        ascii: `LL Case (Right Rotate at z):        LR Case (Left at y, then Right at z):
       z (+2)            y (0)             z (+2)         z (+2)          x (0)
      /                 /   \\             /              /               /   \\
     y (+1)    ===>    x     z           y (-1)  ===>   x (+1)  ===>    y     z
    /                                     \\            /
   x                                       x          y`,
      },
    ],
    workedExamples: [
      {
        title: 'Postorder of BST from Preorder Only (Original PDF Question)',
        problem: 'The Preorder traversal of a BST is `15, 10, 12, 11, 20, 18, 16, 19`. Find its Postorder traversal.',
        steps: [
          'Root = 15. Elements < 15 form Left Subtree: `10, 12, 11`. Elements > 15 form Right Subtree: `20, 18, 16, 19`.',
          'Left Subtree (root 10): `12, 11` > 10 (right of 10). Root 12 has `11` on left → Postorder(Left) = `11, 12, 10`.',
          'Right Subtree (root 20): `18, 16, 19` < 20 (left of 20). Root 18 has `16` (left) and `19` (right) → Postorder(Right) = `16, 19, 18, 20`.',
          'Combine Left + Right + Root: `11, 12, 10, 16, 19, 18, 20, 15`.',
        ],
        finalAnswer: '`11, 12, 10, 16, 19, 18, 20, 15`.',
      },
    ],
    commonMisconceptions: [
      'Checking only immediate children for BST validity (`left < root < right` locally is NOT enough — EVERY node in the left subtree must be `< root`!).',
      'Assuming AVL trees always outperform Red-Black trees: AVL is faster for lookup-heavy workloads, but Red-Black trees are faster for insert/delete-heavy workloads.',
    ],
    examTips: [
      'Memorize Catalan values `C1=1, C2=2, C3=5, C4=14, C5=42` — `n=4 → 14` appears directly in Ch 03 PDF!',
      'To test if a sequence is a valid BST Preorder traversal of `1..8`, verify that once a value exceeds an ancestor, NO subsequent value drops below that ancestor.',
    ],
    realWorldApplications: ['In-memory ordered symbol tables, database query optimizers, lookup-heavy routing tables.'],
    connectionsToOtherTopics: ['Red-Black Trees (03-09)', 'B-Trees & AVL Qs (03-10)'],
    pdfQuestionIds: ['ch03-q0113', 'ch03-q0114', 'ch03-q0121'],
  },

  // ==================== 03-03 (Topic 3 of 4) ====================
  {
    subChapterId: '03-03',
    title: 'Binary Heaps: Complete Tree Structure, Heapify & Build-Heap Complexity',
    summaryIntro:
      'A Binary Heap is a Complete Binary Tree satisfying the Heap-Order property (Max-Heap or Min-Heap). Stored compactly in an array with zero pointers, it powers Priority Queues, Heap Sort, Dijkstra’s Algorithm, and Huffman Coding.',
    definitions: [
      {
        term: 'Binary Max-Heap & Min-Heap',
        englishDefinition:
          'A Complete Binary Tree where every parent node is greater than or equal to its children (Max-Heap, largest at root) or less than or equal to its children (Min-Heap, smallest at root).',
        hinglishExplanation:
          'Complete Binary Tree jisme Max-Heap mein har parent apne dono bachchon se bada hota hai (sabse bada root par), aur Min-Heap mein har parent chhota hota hai (sabse chhota root par).',
      },
    ],
    detailedContent: `### Array Representation (Pointer-Free!)
Because a Binary Heap is ALWAYS a **Complete Binary Tree**, it maps cleanly into an array without gaps:
- **1-Based Indexing (\`A[1..n]\`):**
  - \`Parent(i) = ⌊i / 2⌋\`
  - \`LeftChild(i) = 2i\`
  - \`RightChild(i) = 2i + 1\`
  - Internal (non-leaf) nodes: indices \`1\` to \`⌊n/2⌋\`; Leaf nodes: indices \`⌊n/2⌋ + 1\` to \`n\`.
- **0-Based Indexing (\`A[0..n-1]\`):**
  - \`Parent(i) = ⌊(i - 1) / 2⌋\`, \`Left(i) = 2i + 1\`, \`Right(i) = 2i + 2\`.

### Core Operations & Tight Complexities
1. **Find-Max (Max-Heap) / Find-Min (Min-Heap):** **O(1)** (always at root \`A[1]\`).
2. **Find-Min in a Max-Heap:** **O(n)**! Because the minimum element can reside at ANY of the \`⌈n/2⌉\` leaf nodes, all leaves must be scanned.
3. **Insert (Sift-Up / Percolate-Up):** Place new key at \`A[n+1]\` and swap upward with parent until heap property holds. Time: **O(log n)**.
4. **Extract-Max (Sift-Down / Max-Heapify):** Replace root \`A[1]\` with last leaf \`A[n]\`, shrink size, and sift down along the larger child. Time: **O(log n)**.
5. **Build-Heap (Floyd’s Bottom-Up Algorithm):** Run \`Heapify\` from \`i = ⌊n/2⌋\` down to \`1\`. Surprisingly takes **O(n)** (NOT \`O(n log n)\`!) because most nodes sit near the bottom with tiny height!
6. **Delete Arbitrary Element (given index):** Replace with \`A[n]\` and sift up or down → **O(log n)** (if value must be searched first, search is **O(n)**).`,
    keyPoints: [
      'A Binary Heap is a **Complete Binary Tree** (NOT a BST — left child can be greater than right child!).',
      'In 1-based array indexing: `Parent = ⌊i/2⌋`, `Left = 2i`, `Right = 2i + 1`.',
      'Building a heap bottom-up (`Build-Heap`) takes **O(n)** time; inserting `n` elements one-by-one top-down takes **O(n log n)** worst-case.',
      'Finding the **minimum** element in a **Max-Heap** takes **Θ(n)** time (must scan all `⌈n/2⌉` leaves).',
    ],
    formulas: [
      {
        name: 'Build-Heap Linear Time Proof',
        formula: 'T(n) ≤ ∑_{h=0}^{⌊log n⌋} ⌈n / 2^(h+1)⌉ · O(h) = O(n · ∑ h / 2^h) = O(n)',
        variables: 'h = height of node above leaves',
        derivationOrNote: 'Since ∑_{h=0}^∞ (h / 2^h) = 2 (a constant), bottom-up Build-Heap runs in strict linear time O(n).',
      },
    ],
    workedExamples: [
      {
        title: 'Inserting 20 into a Max-Heap (Original PDF Pattern)',
        problem: 'Given Max-Heap `[23, 17, 14, 6, 13, 10, 1, 5]` (1-based), insert `20` and show the resulting array.',
        steps: [
          'Append 20 at index 9: `[23, 17, 14, 6, 13, 10, 1, 5, 20]`.',
          'Parent of index 9 is `⌊9/2⌋ = 4` (value `6`). Since `20 > 6`, swap indices 9 and 4 → `[23, 17, 14, 20, 13, 10, 1, 5, 6]`.',
          'Parent of index 4 is `⌊4/2⌋ = 2` (value `17`). Since `20 > 17`, swap indices 4 and 2 → `[23, 20, 14, 17, 13, 10, 1, 5, 6]`.',
          'Parent of index 2 is `⌊2/2⌋ = 1` (value `23`). Since `20 < 23`, stop!',
        ],
        finalAnswer: '`[23, 20, 14, 17, 13, 10, 1, 5, 6]`.',
      },
    ],
    commonMisconceptions: [
      'Thinking a Max-Heap is sorted in descending order — FALSE! Only root-to-leaf paths are non-increasing; siblings have no ordering relation.',
      'Thinking Build-Heap takes O(n log n) — bottom-up Build-Heap is provably **O(n)**.',
    ],
    examTips: [
      'To verify if an array is a valid Max-Heap (1-based), simply check `A[i] >= A[2i]` and `A[i] >= A[2i+1]` for all `i = 1 .. ⌊n/2⌋`.',
    ],
    realWorldApplications: ['Priority queues in Dijkstra/Prim/A*, OS task schedulers, top-K streaming analytics, median maintenance.'],
    connectionsToOtherTopics: ['Heap Sort (03-04)', 'Binomial & Fibonacci Heaps (03-11)', 'Dijkstra & Prim (03-15, 03-16)'],
    pdfQuestionIds: [],
  },

  // ==================== 03-03 (Topic 4 of 4) ====================
  {
    subChapterId: '03-03',
    title: 'Graphs: Representations, BFS, DFS, Topological Sort & Heuristic Search (A*)',
    summaryIntro:
      'A Graph G = (V, E) models arbitrary pairwise relationships between vertices via edges. Understanding Adjacency Matrix vs Adjacency List trade-offs, BFS (Queue), DFS (Stack), Topological Sorting on DAGs, and Best-First/A* Search covers the entire graph theory core.',
    definitions: [
      {
        term: 'Graph G = (V, E)',
        englishDefinition:
          'A non-linear data structure consisting of a finite set of vertices (nodes) `V` and a set of edges `E` connecting pairs of vertices (directed or undirected, weighted or unweighted).',
        hinglishExplanation:
          'Vertices (shehar) aur Edges (sadkein) ka network. Tree bhi ek special graph hi hai jisme koi cycle nahi hota aur saare nodes connected hote hain.',
      },
      {
        term: 'Topological Sort',
        englishDefinition:
          'A linear ordering of all vertices of a Directed Acyclic Graph (DAG) such that for every directed edge `u → v`, vertex `u` appears strictly before `v` in the ordering.',
        hinglishExplanation:
          'Dependency order mein kaam arrange karna (jaise prerequisite courses pehle padhna) — yeh sirf DAG (bina cycle wale directed graph) ke liye hi exist karta hai.',
      },
    ],
    detailedContent: `### Graph Properties & Handshaking Lemma
- **Undirected Graph:** Sum of degrees of all vertices = \`2|E|\` (hence number of odd-degree vertices is always even). Max edges in a simple undirected graph = \`|V|(|V|-1)/2\`.
- **Directed Graph (Digraph):** Sum of in-degrees = Sum of out-degrees = \`|E|\`. Max edges = \`|V|(|V|-1)\`.
- **Connected Component / Strongly Connected Component (SCC):** In digraphs, Kosaraju's or Tarjan's algorithm finds SCCs in **O(V + E)** via DFS.

### Graph Representations
1. **Adjacency Matrix (\`V × V\` 2D array):** Space **O(V²)**; Edge lookup \`isEdge(u, v)\` in **O(1)**; Listing all neighbors takes **O(V)**; Best for **Dense graphs** (\`|E| ≈ V²\`).
2. **Adjacency List (Array of \`V\` Linked Lists):** Space **O(V + E)**; Edge lookup **O(deg(u))**; Listing neighbors **O(deg(u))**; Best for **Sparse graphs** (\`|E| ≪ V²\`).

### Graph Traversals: BFS vs DFS
- **Breadth-First Search (BFS):** Uses a **Queue** (FIFO). Explores level-by-level by distance from source. Finds **shortest path (minimum edges)** in unweighted graphs! Time: **O(V + E)** (Adjacency List) or **O(V²)** (Matrix).
- **Depth-First Search (DFS):** Uses a **Stack** (or Recursion). Plunges deep along a branch before backtracking. Time: **O(V + E)** (List) or **O(V²)** (Matrix).
  - **DFS Edge Classification (Directed):** Tree edge, **Back edge** (proves presence of a cycle!), Forward edge, Cross edge. (Undirected graphs have ONLY Tree and Back edges!).
  - **Applications of DFS:** Cycle detection, Topological Sort (reverse finish times), Articulation Points & Bridges, Strongly Connected Components, Path/Maze solving.

### Topological Sort (DAG Only)
Two **O(V + E)** algorithms:
1. **Kahn's Algorithm (BFS/Queue):** Repeatedly dequeue a vertex with \`in-degree == 0\`, output it, and decrement in-degrees of its neighbors. If fewer than \`V\` vertices are output, the graph has a **cycle**!
2. **DFS-Based:** Push vertex onto stack upon finishing DFS; pop all for topological order.

### Informed / Heuristic Graph Search (A* & Best-First)
- **Best-First Search** uses a Priority Queue ordered by a heuristic evaluation function estimating closeness to the goal.
- **A* Search** evaluates \`f(n) = g(n) + h(n)\`, where \`g(n)\` is exact cost from start to \`n\` and \`h(n)\` is heuristic estimate to goal. A* is **complete and optimal** when \`h(n)\` is **admissible** (never overestimates true remaining cost: \`0 ≤ h(n) ≤ h*(n)\`) — and for graph search, consistent/monotonic.`,
    keyPoints: [
      'BFS uses a **Queue** and finds shortest paths in unweighted graphs; DFS uses a **Stack** and detects cycles via Back Edges.',
      'Adjacency List uses **O(V + E)** space (ideal for sparse graphs); Adjacency Matrix uses **O(V²)** space (ideal for dense graphs & O(1) edge check).',
      'Both BFS and DFS run in **O(V + E)** with Adjacency Lists and **O(V²)** with an Adjacency Matrix.',
      'Topological Sort exists **if and only if** the graph is a **DAG** (Directed Acyclic Graph).',
      'A* algorithm uses `f(n) = g(n) + h(n)` and is guaranteed **optimal** when heuristic `h(n)` is **admissible** (never overestimates).',
    ],
    tables: [
      {
        title: 'BFS vs DFS Comparison',
        headers: ['Feature', 'BFS (Breadth-First Search)', 'DFS (Depth-First Search)'],
        rows: [
          ['Data Structure', 'Queue (FIFO)', 'Stack (LIFO) / Recursion'],
          ['Time Complexity (Adj List / Matrix)', 'O(V + E) / O(V²)', 'O(V + E) / O(V²)'],
          ['Space Complexity', 'O(V) (queue width)', 'O(V) (recursion depth)'],
          ['Unweighted Shortest Path', 'Yes (guaranteed)', 'No'],
          ['Key Applications', 'Shortest path, Bipartite check, Level order', 'Cycle detection, Topological sort, SCC, Bridges'],
        ],
      },
    ],
    commonMisconceptions: [
      'Using BFS for weighted shortest paths — BFS only finds minimum-edge paths (unweighted); use **Dijkstra** or **Bellman-Ford** for weighted graphs.',
      'Forgetting that undirected graphs have NO Forward or Cross edges during DFS (only Tree and Back edges).',
    ],
    examTips: [
      'PDF FAQ: "Ordered pair of data structures for BFS & DFS" → **(Queue, Stack)**.',
      'PDF FAQ: "A* algorithm is optimal when ___" → heuristic `h(n)` is **admissible** (`h(n) ≤ h*(n)`).',
    ],
    realWorldApplications: ['Social network friend recommendations (BFS), build-system dependency resolution like Make/npm (Topological Sort), GPS pathfinding (A*).'],
    connectionsToOtherTopics: ['MST: Prim & Kruskal (03-15)', 'Shortest Paths: Dijkstra & Bellman-Ford (03-16)'],
    pdfQuestionIds: ['ch03-q0115'],
  },

  // ==================== 03-04 (Topic 1 of 3) ====================
  {
    subChapterId: '03-04',
    title: 'Hashing & Collision Resolution Techniques (Chaining & Open Addressing)',
    summaryIntro:
      'Hashing maps arbitrarily large keys into fixed-size array indices via a Hash Function to achieve O(1) average-case Search, Insert, and Delete — trading extra space for dramatic time speedups. Handling Collisions cleanly is the heart of hash table design.',
    definitions: [
      {
        term: 'Hashing & Hash Function',
        englishDefinition:
          'Hashing is the technique of transforming a search key `k` into a table index `h(k) ∈ [0, m-1]` using a deterministic mathematical function `h` for direct-access lookup.',
        hinglishExplanation:
          'Kisi key (jaise Roll No.) par ek formula lagakar seedha uska table index nikalna, taaki bina linear scan kiye O(1) time mein record mil jaye.',
      },
      {
        term: 'Collision',
        englishDefinition:
          'The event occurring when two distinct keys `k1 ≠ k2` hash to the exact same slot index (`h(k1) == h(k2)`).',
        hinglishExplanation:
          'Jab do alag-alag keys ka hash value same slot index aa jaye, toh use Collision kehte hain (Pigeonhole Principle ki wajah se yeh unavoidable hota hai).',
      },
      {
        term: 'Load Factor (α)',
        englishDefinition:
          'The ratio `α = n / m` of stored keys `n` to total hash table slots `m`, measuring table fullness and expected probe length.',
        hinglishExplanation:
          'Hash table kitna bhara hua hai uska measure (`n/m`). Open addressing mein `α ≤ 1` hona zaroori hai, jabki Separate Chaining mein `α > 1` bhi ho sakta hai.',
      },
    ],
    detailedContent: `### Common Hash Function Methods
1. **Division Method:** \`h(k) = k mod m\`. Choose \`m\` to be a **prime number** not close to a power of 2 or 10 to minimize collisions.
2. **Mid-Square Method:** Square \`k\` and extract the middle \`r\` digits/bits.
3. **Folding Method:** Partition key into equal-width parts and sum them (shift folding or boundary folding).
4. **Multiplication Method:** \`h(k) = ⌊m × (kA mod 1)⌋\` where \`0 < A < 1\` (Knuth suggests \`A ≈ (√5 - 1)/2 ≈ 0.618033\`).
*(Exam trap: Truncation or random functions are NOT valid deterministic hash functions!)*

### Collision Resolution Strategies
#### 1. Separate Chaining (Open Hashing / Closed Addressing)
Each table slot stores a pointer to a **Linked List** (or balanced tree) holding all keys that hash to that slot.
- Average search/insert/delete: **O(1 + α)**; Worst-case (all keys collide into 1 bucket): **O(n)**.
- Never fills up (\`α\` can exceed 1), easy deletion, no clustering.

#### 2. Open Addressing (Closed Hashing)
All keys are stored directly **inside the hash table array itself** (\`α ≤ 1\`). On collision, probe alternate slots according to a probe sequence \`h(k, i)\` for \`i = 0, 1, ..., m-1\`:
- **Linear Probing:** \`h(k, i) = (h'(k) + i) mod m\` — places collided element in the **next available empty slot**. Suffers from **Primary Clustering** (long contiguous runs of occupied slots grow faster and slow searches).
- **Quadratic Probing:** \`h(k, i) = (h'(k) + c1·i + c2·i²) mod m\` — eliminates Primary Clustering, but suffers from **Secondary Clustering** (keys with the same initial hash follow the exact same probe sequence).
- **Double Hashing:** \`h(k, i) = (h1(k) + i · h2(k)) mod m\` — uses a **second hash function \`h2(k)\`** (must never return 0 and be coprime to \`m\`). Eliminates BOTH primary and secondary clustering!

### Rehashing & Time-Space Tradeoff
Hash Tables are the classic example of a **Time-Space Tradeoff**: allocating a larger table (low load factor \`α ≈ 0.5–0.7\`) trades extra RAM for near-O(1) lookup speed. When \`α\` exceeds a threshold (e.g., 0.75), **Rehashing** doubles table size and re-inserts all keys.`,
    keyPoints: [
      'Hash table achieves **O(1)** average-case Search/Insert/Delete and **O(n)** worst-case (all keys in one slot).',
      'Separate Chaining stores collided elements in **Linked Lists** (external buckets); Open Addressing stores them inside the table array.',
      'Linear Probing suffers from **Primary Clustering**; Quadratic Probing suffers from **Secondary Clustering**; **Double Hashing** eliminates both.',
      'In Open Addressing, deletion uses a special **TOMBSTONE / DELETED** marker rather than empty `NULL`, otherwise subsequent searches break prematurely!',
      'Hash Tables exemplify the classic **Time-Space Tradeoff**.',
    ],
    formulas: [
      {
        name: 'Load Factor & Open Addressing Probe Sequences',
        formula: 'α = n / m  |  Linear: (h(k) + i) % m  |  Quadratic: (h(k) + i²) % m  |  Double: (h1(k) + i·h2(k)) % m',
        variables: 'n = elements stored, m = table size, i = probe number (0, 1, 2, ...)',
        derivationOrNote: 'For Separate Chaining, expected probes = 1 + α/2 (successful) and 1 + α (unsuccessful).',
        example: 'm = 10, h(k) = k % 10, insert 23 then 33 with Linear Probing: 23 → slot 3; 33 collides at 3 → slot 4.',
      },
    ],
    tables: [
      {
        title: 'Collision Resolution Techniques Compared',
        headers: ['Technique', 'Storage Location', 'Clustering Problem', 'Max Load Factor (α)'],
        rows: [
          ['Separate Chaining', 'Linked Lists outside table', 'None', 'Can be > 1'],
          ['Linear Probing', 'Inside table array', 'Primary Clustering', '≤ 1 (best < 0.7)'],
          ['Quadratic Probing', 'Inside table array', 'Secondary Clustering', '≤ 0.5 (for prime m guarantee)'],
          ['Double Hashing', 'Inside table array', 'Virtually None', '≤ 1 (best < 0.75)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Confusing "Open Hashing" with "Open Addressing": **Open Hashing = Separate Chaining** (keys live outside the table), while **Closed Hashing = Open Addressing** (keys stay inside the table)!',
      'Assuming Hashing supports efficient range queries (e.g., `10 ≤ k ≤ 50`) — FALSE! Hashing destroys key ordering; use B+ Trees or BSTs for range queries.',
    ],
    examTips: [
      'PDF FAQ: "Separate chaining stores collided elements typically in ___" → **Linked Lists**.',
      'PDF FAQ: "Placing collided elements in the next available empty slot is ___" → **Linear Probing**.',
      'PDF FAQ: "Which DS exemplifies a time-space tradeoff using extra memory for speed?" → **Hash Table**.',
    ],
    realWorldApplications: ['Compiler symbol tables, Python `dict`/`set`, Java `HashMap`, database hash joins, password storage (cryptographic hashes).'],
    connectionsToOtherTopics: ['Linked Lists (03-02)', 'B+ Trees for Range Indexing (03-10)'],
    pdfQuestionIds: ['ch03-q0209', 'ch03-q0211', 'ch03-q0214', 'ch03-q0217', 'ch03-q0218', 'ch03-q0219', 'ch03-q0220'],
  },

  // ==================== 03-04 (Topic 2 of 3) ====================
  {
    subChapterId: '03-04',
    title: 'Searching Algorithms: Linear Search, Binary Search & Locality of Reference',
    summaryIntro:
      'Searching locates a target key inside a collection. Linear Search works on any unsorted sequence in O(n), while Binary Search exploits sorted order via Divide & Conquer to locate keys in O(log n) with at most ⌊log2 n⌋ + 1 comparisons.',
    definitions: [
      {
        term: 'Linear (Sequential) Search',
        englishDefinition:
          'A search algorithm that checks each element sequentially from index 0 to n-1 until the target key is found or the list ends.',
        hinglishExplanation:
          'Ek-ek karke saare elements check karna — array unsorted ho tab bhi kaam karta hai, par worst-case mein poora O(n) lagta hai.',
      },
      {
        term: 'Binary Search',
        englishDefinition:
          'A Divide-and-Conquer search algorithm on a **sorted** random-access array that compares the target with the middle element and halves the search interval at each step.',
        hinglishExplanation:
          'Sorted array ke beech wale element (`mid`) se compare karo: chhota ho toh left half mein jao, bada ho toh right half mein — har step par aadha array eliminate ho jata hai!',
      },
    ],
    detailedContent: `### Linear Search Analysis
- **Prerequisite:** None (works on arrays and linked lists, sorted or unsorted).
- **Best Case:** **O(1)** (1 comparison — key at index 0).
- **Average Case (successful, uniform):** \`(n + 1) / 2\` comparisons → **O(n)**.
- **Worst Case (unsuccessful or at end):** \`n\` comparisons → **O(n)**.
- **Self-Organizing Lists (Locality of Reference):** Move-to-Front or Transpose heuristics exploit the **Locality of Reference** (recently accessed keys are likely accessed again soon) to speed up linear lookup in tables/caches.

### Binary Search Analysis
- **Prerequisites:** Array MUST be **sorted** AND support **O(1) random access** (NOT a plain linked list!).
- **Recurrence:** \`T(n) = T(n / 2) + O(1) ⇒ T(n) = O(log2 n)\`.
- **Exact Comparison Count:**
  - Best Case: **1** comparison (key is at initial \`mid\`) → **O(1)**.
  - **Maximum (Worst-Case) Comparisons:** **\`⌊log2 n⌋ + 1\`** (or equivalently \`⌈log2(n + 1)⌉\`).
  - Example: For \`n = 32\`, \`⌊log2 32⌋ + 1 = 5 + 1 = 6\` comparisons (worst case for unsuccessful / leaf search; note some older Indian exam keys write \`log2 32 = 5\` when counting splits — check exact wording!).
- **Space Complexity:** Iterative Binary Search uses **O(1)** extra memory (less memory than recursive Binary Search which uses **O(log n)** stack space!).
- **Safe Mid Formula:** Use \`mid = low + (high - low) / 2\` instead of \`(low + high) / 2\` to prevent signed integer overflow!

### Interpolation & Jump Search (Quick Reference)
- **Interpolation Search:** Probes \`pos = low + ((key - A[low]) * (high - low)) / (A[high] - A[low])\`. Runs in **O(log log n)** for uniformly distributed sorted data, **O(n)** worst-case.
- **Jump Search:** Jumps in blocks of \`√n\` and linear-scans the block → **O(√n)** time, **O(1)** space.`,
    keyPoints: [
      'Binary Search strictly requires a **sorted random-access array** and runs in **O(log n)** worst-case time.',
      'Iterative Binary Search takes **O(1)** auxiliary space; Recursive Binary Search takes **O(log n)** stack space.',
      'Maximum comparisons in Binary Search for `n` elements = **`⌊log2 n⌋ + 1`** (for `n = 32`: 6 comparisons; for `n = 1024`: 11 comparisons).',
      'Linear Search takes **O(1)** extra space (less memory than DFS/BFS/Hash tables) and works on unsorted data.',
      'Self-organizing lists and caches exploit **Locality of Reference**.',
    ],
    formulas: [
      {
        name: 'Binary Search Max Comparisons & Recurrence',
        formula: 'T(n) = T(n/2) + c ⇒ O(log2 n)  |  Max Comparisons = ⌊log2 n⌋ + 1',
        variables: 'n = number of sorted records',
        derivationOrNote: 'Each comparison eliminates at least half of the remaining elements.',
        example: 'For n = 32: 32 → 16 → 8 → 4 → 2 → 1 → 6 probes max (5 halvings + final check).',
      },
    ],
    codeSnippets: [
      {
        title: 'Iterative Binary Search in C (Overflow-Safe)',
        language: 'c',
        code: `int binarySearch(const int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1; // Not found
}`,
        output: 'Returns 0-based index of key if present, else -1 in O(log n) time & O(1) space.',
        explanation: 'Uses `low + (high - low) / 2` to prevent 32-bit integer overflow when `low + high > INT_MAX`.',
      },
    ],
    commonMisconceptions: [
      'Thinking Binary Search works in O(log n) on a sorted Linked List — FALSE, finding `mid` takes O(n)!',
    ],
    examTips: [
      'PDF FAQ: "Order of binary search algorithm is ___" → **O(log n)**.',
      'PDF FAQ: "Maximum comparisons among 32 sorted records via Binary Search" → **`⌊log2 32⌋ + 1 = 6`** (note: verify if options contain 6 vs 5 — 6 is the strict worst-case formula `⌊log2 n⌋ + 1`).',
    ],
    realWorldApplications: ['Dictionary lookup, `std::lower_bound`, git bisect debugging, database sorted page search.'],
    connectionsToOtherTopics: ['Divide and Conquer (03-12)', 'Complexity Analysis (03-07)'],
    pdfQuestionIds: ['ch03-q0111', 'ch03-q0212', 'ch03-q0213', 'ch03-q0222'],
  },

  // ==================== 03-04 (Topic 3 of 3) ====================
  {
    subChapterId: '03-04',
    title: 'Sorting Algorithms: Comparison & Non-Comparison Sorts, Stability & Complexities',
    summaryIntro:
      'Sorting arranges records in non-decreasing or non-increasing order. Any comparison-based sort has an Ω(n log n) worst-case lower bound, while linear-time sorts (Counting, Radix, Bucket) bypass comparisons using key structure. Stability, in-place behavior, recursion, and worst-case triggers are top exam targets.',
    definitions: [
      {
        term: 'Stable Sorting Algorithm',
        englishDefinition:
          'A sorting algorithm that preserves the original relative order of records having equal key values.',
        hinglishExplanation:
          'Agar do records ki key same ho (jaise dono ke 80 marks), toh sorting ke baad jo pehle tha wahi pehle rahe — yeh Stable sort hota hai (e.g., Bubble, Insertion, Merge, Counting, Radix).',
      },
      {
        term: 'In-Place Sorting Algorithm',
        englishDefinition:
          'A sorting algorithm requiring only O(1) (or O(log n) stack) extra auxiliary memory beyond the input array itself.',
        hinglishExplanation:
          'Jo sorting algorithm extra array banaye bina original array ke andar hi elements swap karke sort kar de (e.g., Bubble, Selection, Insertion, Heap, Quick — NOT standard Merge Sort!).',
      },
    ],
    detailedContent: `### 1. Elementary O(n²) Sorts
- **Bubble Sort:** Repeatedly swaps adjacent out-of-order pairs. Number of swaps equals the exact number of **inversions** in the array! With an early-exit flag, Best Case (already sorted) is **O(n)**; Avg/Worst = **O(n²)**. **Stable, In-place**.
- **Selection Sort:** Repeatedly selects the minimum from the unsorted suffix and places it at the front. Always makes \`n(n-1)/2\` comparisons (**O(n²)** in Best, Avg, Worst!), but performs at most **O(n)** swaps (minimum swaps!). **Unstable** (standard version), **In-place**.
- **Insertion Sort:** Builds a sorted prefix one element at a time (like sorting playing cards). **Best Case O(n)** (nearly sorted data!), Avg/Worst **O(n²)**. **Stable, In-place, Online**.
- **Shell Sort:** Generalized Insertion Sort using diminishing gap increments (\`n/2, n/4, ..., 1\`). Worst-case depends on gap sequence (\`O(n^1.5)\` to \`O(n²)\`), **In-place, Unstable**.

### 2. Efficient O(n log n) Comparison Sorts
- **Merge Sort (Divide & Conquer, Recursive):** Splits array in half, recursively sorts both halves, and merges in O(n). Recurrence \`T(n) = 2T(n/2) + O(n) ⇒ Θ(n log n)\` in **ALL cases (Best, Avg, Worst)**. **Stable**, **NOT In-place** (**O(n)** auxiliary space). Ideal for Linked Lists and External Sorting!
- **Quick Sort (Divide & Conquer, Recursive):** Picks a **pivot**, partitions elements into \`≤ pivot\` and \`> pivot\`, and recurses.
  - **Best / Average Case:** Balanced partition → \`T(n) = 2T(n/2) + O(n) ⇒ O(n log n)\`.
  - **Worst Case:** Already sorted / reverse sorted input with first/last element as pivot → \`T(n) = T(n - 1) + O(n) ⇒ O(n²)\`! Fix via **Randomized Pivot** or **Median-of-Three**.
  - **Unstable**, **In-place** (uses \`O(log n)\` avg / \`O(n)\` worst recursion stack).
- **Heap Sort:** Builds a Max-Heap in O(n), then repeatedly extracts max (swap root with last, Heapify) \`n-1\` times → **O(n log n)** in **Best, Avg, Worst**. **In-place O(1)** space, **Unstable**.

### 3. Linear-Time Non-Comparison Sorts
Comparison sorts cannot beat **\`Ω(n log n)\`** (decision-tree lower bound: \`log2(n!) = Θ(n log n)\`). Non-comparison sorts beat it by inspecting digits/ranges:
- **Counting Sort:** Keys in range \`0..k\` → **O(n + k)** time & space. **Stable**.
- **Radix Sort:** Sorts digit-by-digit (LSD to MSD) using a **stable** sort (Counting Sort) → **O(d(n + b))** where \`d\` = digits, \`b\` = base. **Stable**.
- **Bucket Sort:** Distributes uniform floats in \`[0, 1)\` across \`n\` buckets → **O(n)** average, **O(n²)** worst. **Stable**.`,
    keyPoints: [
      'Stable sorting algorithms: **Bubble, Insertion, Merge, Counting, Radix, Bucket** (Mnemonic: *B-I-M-C-R-B*).',
      'Unstable sorting algorithms: **Selection, Shell, Quick, Heap** (Mnemonic: *S-S-Q-H*).',
      'Quick Sort worst-case recurrence: **`T(n) = T(n - 1) + O(n) ⇒ O(n²)`** (occurs on sorted/reverse-sorted array with naive pivot).',
      'Merge Sort and Quick Sort are the classic **recursive** Divide-and-Conquer sorting algorithms.',
      'Bubble Sort swap count = exact number of **inversions** (pairs `i < j` with `A[i] > A[j]`).',
      'Lower bound for ANY comparison-based sorting algorithm is **`Ω(n log n)`**.',
    ],
    tables: [
      {
        title: 'Master Comparison Table of All Sorting Algorithms',
        headers: ['Algorithm', 'Best Case', 'Average Case', 'Worst Case', 'Extra Space', 'Stable?', 'Paradigm'],
        rows: [
          ['Bubble Sort', 'O(n)*', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Exchanging'],
          ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No', 'Selection'],
          ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Insertion'],
          ['Shell Sort', 'O(n log n)', 'O(n^1.3–1.5)', 'O(n²)', 'O(1)', 'No', 'Diminishing Insertion'],
          ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes', 'Divide & Conquer'],
          ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', 'No', 'Divide & Conquer'],
          ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No', 'Heap Selection'],
          ['Counting Sort', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'Yes', 'Non-Comparison'],
          ['Radix Sort', 'O(d(n+b))', 'O(d(n+b))', 'O(d(n+b))', 'O(n + b)', 'Yes', 'Non-Comparison'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Counting Bubble Sort Swaps (Original PDF Question)',
        problem: 'Find the number of swaps needed to sort `8, 22, 7, 9, 31` in ascending order using Bubble Sort.',
        steps: [
          'Method (Inversion Count = Exact Bubble Sort Swaps): count all pairs `(i, j)` with `i < j` and `A[i] > A[j]`.',
          'For 8: `8 > 7` → 1 inversion `(8, 7)`.',
          'For 22: `22 > 7` and `22 > 9` → 2 inversions `(22, 7), (22, 9)`.',
          'For 7, 9, 31: 0 inversions.',
          'Verify Pass 1: `(8,22)` no, `(22,7)` swap #1 → `[8,7,22,9,31]`, `(22,9)` swap #2 → `[8,7,9,22,31]`, `(22,31)` no.',
          'Pass 2: `(8,7)` swap #3 → `[7,8,9,22,31]` — Sorted!',
        ],
        finalAnswer: 'Total swaps = **3**.',
      },
    ],
    commonMisconceptions: [
      'Thinking Quick Sort is always faster than Merge Sort in worst case — Quick Sort degrades to **O(n²)** whereas Merge Sort and Heap Sort stay **O(n log n)**.',
      'Thinking Selection Sort is O(n) on already sorted input — Selection Sort is ALWAYS **O(n²)** because it scans the remaining unsorted portion regardless.',
    ],
    examTips: [
      'PDF FAQ: "Worst case recurrence of Quick Sort" → **`T(n) = T(n-1) + O(n)`**.',
      'PDF FAQ: "Pair of stable sorting algorithms" → pick from **{Bubble, Insertion, Merge, Counting, Radix}**.',
      'PDF FAQ: "Which sorting algorithms use recursion?" → **Merge Sort & Quick Sort**.',
    ],
    realWorldApplications: ['Timsort (Hybrid Merge+Insertion in Python/Java), Introsort (Quick+Heap+Insertion in C++ `std::sort`), External Merge Sort for huge DB tables.'],
    connectionsToOtherTopics: ['Divide and Conquer (03-12)', 'Complexity Analysis (03-07)', 'Binary Heaps (03-03)'],
    pdfQuestionIds: ['ch03-q0210', 'ch03-q0215', 'ch03-q0216', 'ch03-q0221', 'ch03-q0223'],
  },
];

const topicsPart2 = [
  // ==================== 03-05 ====================
  {
    subChapterId: '03-05',
    title: 'Algorithms: Properties, Flowcharts, DFDs, Recursion & Classic Algorithmic Models',
    summaryIntro:
      'An Algorithm is a finite, unambiguous, step-by-step procedure for solving a well-defined computational problem. This unit covers Knuth’s five algorithmic properties, pictorial representations (Flowcharts & DFDs), Recursion (Tower of Hanoi), and classic exam-tested algorithms (Minimax, Booth’s, DES, A*).',
    definitions: [
      {
        term: 'Algorithm',
        englishDefinition:
          'A finite, ordered sequence of unambiguous, effective instructions that takes zero or more inputs, transforms them, and terminates in finite time producing at least one output.',
        hinglishExplanation:
          'Kisi bhi problem ko solve karne ka step-by-step clear tareeka jo finite steps ke baad guaranteed output de — yeh kisi specific programming language par depend nahi karta.',
      },
      {
        term: 'Flowchart',
        englishDefinition:
          'A standardized graphical/pictorial representation of an algorithm or program’s control flow using geometric symbols connected by directional flow lines.',
        hinglishExplanation:
          'Algorithm ya program ke logic ko picture/diagram ke roop mein dikhana (Oval = Start/Stop, Parallelogram = Input/Output, Rectangle = Process, Diamond = Decision).',
      },
      {
        term: 'Data Flow Diagram (DFD)',
        englishDefinition:
          'A graphical modeling tool showing how data flows between external entities, processes, and data stores within an information system (without specifying control loops).',
        hinglishExplanation:
          'System ke andar data kahan se aata hai, kis process se guzarta hai, aur kahan store hota hai — DFD control flow nahi balki DATA flow dikhata hai.',
      },
    ],
    detailedContent: `### Donald Knuth's Five Essential Properties of an Algorithm
1. **Input:** Zero or more externally supplied inputs.
2. **Output:** At least one meaningful output quantity produced.
3. **Definiteness (Unambiguity):** Every step must be precisely and unambiguously defined.
4. **Finiteness:** Must terminate after a finite number of steps for all valid inputs (an infinite loop is NOT an algorithm!).
5. **Effectiveness (Feasibility):** Every instruction must be sufficiently basic to be carried out exactly in finite time.

### Flowchart Symbols & Control-Flow Tracing
- **Oval (Terminal):** Start / Stop
- **Parallelogram:** Input / Output (\`Read\`, \`Print\`)
- **Rectangle:** Processing / Assignment (\`sum = sum + i\`)
- **Diamond:** Decision / Branching (\`if i <= 10?\` with Yes/No arrows)
- **Circle:** On-page Connector; **Arrow:** Flow direction.
When tracing a flowchart loop in MCQs, build a dry-run table tracking every variable after each box until the Diamond condition exits!

### Recursion vs Iteration & Tower of Hanoi
- **Recursion** solves a problem by reducing it to smaller instances of itself until hitting a **base case**. Every recursive algorithm can theoretically be converted to an iterative one using an **explicit Stack** (though for inherently non-primitive-recursive functions like **Ackermann’s function** or tree/graph backtracking, recursion is far more natural).
- **Tower of Hanoi:** Move \`n\` disks from Source rod to Destination rod via Auxiliary rod (never placing a larger disk on a smaller one).
  - Recurrence: \`T(n) = 2T(n - 1) + 1\`, \`T(1) = 1\`
  - **Minimum Moves Required:** **\`2^n - 1\`** (e.g., for \`n = 3\`: 7 moves; for \`n = 4\`: 15 moves; time complexity **O(2^n)**).

### Classic Special Algorithms Tested in Ch 03 Original PDF
- **Minimax Algorithm (Game Trees):** Used in two-player zero-sum games (Chess, Tic-Tac-Toe) to decide Win/Lose moves by maximizing the player's minimum guaranteed payoff (optimized via **Alpha-Beta Pruning**).
- **Booth’s Algorithm:** Performs **signed binary multiplication** in 2’s complement representation efficiently by encoding runs of 1s.
- **DES (Data Encryption Standard):** Symmetric block cipher using a **56-bit effective key** (64-bit with 8 parity bits) operating over **16 distinct Feistel rounds** on 64-bit blocks.
- **Algorithm Paradigm Quick-Match:**
  - *8-Queens / Graph Coloring* → **Backtracking**
  - *Single-Source Shortest Path (Dijkstra)* → **Greedy** (Bellman-Ford → **DP**)
  - *Prim’s / Kruskal’s MST* → **Greedy**
  - *Floyd-Warshall / LCS / Matrix Chain* → **Dynamic Programming**
  - *Merge Sort / Quick Sort / Strassen’s* → **Divide & Conquer**`,
    keyPoints: [
      'A pictorial representation of an algorithm/program is a **Flowchart**; **DFD** stands for **Data Flow Diagram**.',
      'Knuth’s 5 properties: **Input, Output, Definiteness, Finiteness, Effectiveness**.',
      'Tower of Hanoi with `n` disks requires exactly **`2^n - 1`** moves (`O(2^n)` time).',
      'Game Tree Win/Lose decision algorithm is **Minimax**; **Booth’s algorithm** is used for **signed binary multiplication**.',
      'DES uses a 56-bit key across **16 rounds**.',
    ],
    formulas: [
      {
        name: 'Tower of Hanoi Recurrence & Closed Form',
        formula: 'T(n) = 2·T(n - 1) + 1,  T(1) = 1  ⇒  T(n) = 2^n - 1',
        variables: 'n = number of disks',
        derivationOrNote: 'Move n-1 disks to Aux, move largest disk to Dest (1 move), move n-1 disks from Aux to Dest.',
        example: 'For n = 5 disks: 2^5 - 1 = 31 moves.',
      },
    ],
    tables: [
      {
        title: 'Algorithm Design Paradigms Master Mapping',
        headers: ['Paradigm', 'Core Strategy', 'Classic Algorithms'],
        rows: [
          ['Divide & Conquer', 'Split into independent subproblems, solve & combine', 'Binary Search, Merge Sort, Quick Sort, Strassen’s'],
          ['Greedy Method', 'Locally optimal choice at each step (no undo)', 'Fractional Knapsack, Prim’s, Kruskal’s, Dijkstra’s, Huffman'],
          ['Dynamic Programming', 'Overlapping subproblems + Optimal substructure (memo/table)', '0/1 Knapsack, LCS, Floyd-Warshall, Bellman-Ford, Matrix Chain'],
          ['Backtracking', 'DFS state-space search with constraint pruning', 'N-Queens, Sum of Subsets, Graph Coloring, Hamiltonian Cycle'],
          ['Branch & Bound', 'State-space search with cost bounding functions', 'Travelling Salesman Problem (TSP), 0/1 Knapsack (optimization)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking Tower of Hanoi is a Backtracking algorithm — FALSE! It never undoes/backtracks a failed move; it is pure **Divide & Conquer / Recursion**.',
      'Confusing Flowchart (control flow of a program) with DFD (data flow through a system).',
    ],
    examTips: [
      'PDF FAQ: "Pictorial representation of an algorithm / program" → **Flowchart**.',
      'PDF FAQ: "Tower of Hanoi moves for n disks" → **`2^n - 1`**.',
      'PDF FAQ: "Booth’s algorithm is used for ___" → **Signed binary multiplication**; "DES distinct stages/rounds" → **16**.',
    ],
    realWorldApplications: ['Software engineering system design (DFD), game AI engines (Minimax + Alpha-Beta), ALU hardware multipliers (Booth’s).'],
    connectionsToOtherTopics: ['Analyzing Algorithms (03-06)', 'Divide & Conquer / Greedy / DP / Backtracking (03-12 to 03-20)'],
    pdfQuestionIds: ['ch03-q0261', 'ch03-q0262', 'ch03-q0263', 'ch03-q0264', 'ch03-q0265', 'ch03-q0266', 'ch03-q0267', 'ch03-q0268', 'ch03-q0272', 'ch03-q0273', 'ch03-q0274', 'ch03-q0275'],
  },

  // ==================== 03-06 ====================
  {
    subChapterId: '03-06',
    title: 'Analyzing Algorithms: Problem-Solving Steps & Solving Recurrence Relations (Master Theorem)',
    summaryIntro:
      'Algorithm analysis evaluates time and space efficiency independent of hardware (A Priori analysis). For recursive algorithms, running time is modeled as a Recurrence Relation and solved systematically using Substitution, Recursion Trees, or the Master Theorem.',
    definitions: [
      {
        term: 'A Priori vs A Posteriori Analysis',
        englishDefinition:
          'A Priori analysis determines asymptotic efficiency mathematically before implementation (machine-independent), whereas A Posteriori analysis measures actual runtime/memory empirically after execution (machine-dependent).',
        hinglishExplanation:
          'Code likhne se pehle pen-paper par Big-O nikalna = A Priori (hardware-independent); program run karke stopwatch/profiler se time napna = A Posteriori.',
      },
      {
        term: 'Recurrence Relation',
        englishDefinition:
          'An equation that defines a function `T(n)` recursively in terms of its own values on smaller inputs (e.g., `T(n) = 2T(n/2) + n`), capturing the cost of recursive algorithms.',
        hinglishExplanation:
          'Recursive algorithm ka total time `T(n)` uske chhote recursive calls ke time ke terms mein likhne wala formula.',
      },
    ],
    detailedContent: `### Standard Problem-Solving Lifecycle Order
In software engineering & NCERT CS, the systematic order of steps to solve a problem via computer is:
1. **Problem Definition / Analysis** (understand inputs, outputs, constraints)
2. **Algorithm Design** (Flowchart / Pseudocode)
3. **Coding** (implementing in a programming language like C/Python)
4. **Testing** (running with test cases to detect failures)
5. **Debugging** (locating and fixing bugs found during testing)
6. **Documentation & Maintenance**

### Three Methods to Solve Recurrence Relations
1. **Substitution Method:** Guess the asymptotic bound, then prove it rigorously using **Mathematical Induction**.
2. **Recursion-Tree Method:** Expand the recurrence into a tree of subproblem costs, sum the work at each level, and sum across all levels (height of tree).
3. **Master Theorem (Fastest for Divide-and-Conquer!):**
Applies to recurrences of the form **\`T(n) = a·T(n / b) + f(n)\`** where \`a ≥ 1\`, \`b > 1\`, and \`f(n)\` is asymptotically positive. Compute the critical polynomial **\`n^(log_b a)\`** and compare it with \`f(n)\`:
- **Case 1 (Leaf-heavy):** If \`f(n) = O(n^(log_b a - ε))\` for some constant \`ε > 0\`, then **\`T(n) = Θ(n^(log_b a))\`**.
- **Case 2 (Balanced across levels):** If \`f(n) = Θ(n^(log_b a) · log^k n)\` for \`k ≥ 0\`, then **\`T(n) = Θ(n^(log_b a) · log^(k+1) n)\`**.
- **Case 3 (Root-heavy):** If \`f(n) = Ω(n^(log_b a + ε))\` for some \`ε > 0\` AND regularity condition \`a·f(n/b) ≤ c·f(n)\` holds for some \`c < 1\`, then **\`T(n) = Θ(f(n))\`**.

*(Note: Master Theorem does NOT apply if \`a < 1\`, \`b ≤ 1\`, \`f(n)\` is non-polynomial gap like \`n/log n\` vs \`n\`, or decreasing recurrences like \`T(n) = T(n-1) + n\` — solve decreasing recurrences by direct unrolling/summation!)*`,
    keyPoints: [
      'Standard problem-solving order: **Problem Analysis → Algorithm Design → Coding → Testing → Debugging**.',
      'Asymptotic lower bound constraint is denoted by **Big-Omega (`Ω`)**.',
      'Master Theorem compares `f(n)` against `n^(log_b a)` for `T(n) = aT(n/b) + f(n)`.',
      'Decreasing recurrences: `T(n) = T(n-1) + 1 ⇒ Θ(n)`; `T(n) = T(n-1) + n ⇒ Θ(n²)`; `T(n) = 2T(n-1) + 1 ⇒ Θ(2^n)`.',
    ],
    formulas: [
      {
        name: 'Master Theorem Summary',
        formula: 'T(n) = a·T(n/b) + f(n)   [Compare f(n) with c_crit = n^(log_b a)]',
        variables: 'a ≥ 1 (subproblems), b > 1 (size reduction factor), f(n) = divide + combine cost',
        derivationOrNote: 'Case 1: f(n) polynomially smaller ⇒ Θ(n^(log_b a)). Case 2: equal (× log^k n) ⇒ Θ(n^(log_b a) log^(k+1) n). Case 3: polynomially larger + regularity ⇒ Θ(f(n)).',
        example: 'Merge Sort: a=2, b=2, n^(log_2 2) = n, f(n) = n → Case 2 (k=0) ⇒ Θ(n log n).',
      },
    ],
    workedExamples: [
      {
        title: 'Solving `T(n) = 3T(⌊n/4⌋) + n` via Master Theorem (Original PDF Question)',
        problem: 'Find the asymptotic solution of `T(n) = 3T(⌊n/4⌋) + n`.',
        steps: [
          'Identify parameters: `a = 3`, `b = 4`, `f(n) = n`.',
          'Compute critical exponent: `log_b a = log_4 3 ≈ 0.792`. So `n^(log_4 3) ≈ n^0.792`.',
          'Compare `f(n) = n^1` with `n^0.792`: `f(n)` is polynomially LARGER (`ε = 1 - 0.792 = 0.208 > 0`) → **Case 3**.',
          'Check regularity condition: `a·f(n/b) = 3·(n/4) = (3/4)n ≤ c·n` for `c = 3/4 < 1` — holds!',
        ],
        finalAnswer: '`T(n) = Θ(n)` (or `O(n)`).',
      },
    ],
    commonMisconceptions: [
      'Applying Master Theorem to `T(n) = 2T(n/2) + n/log n` — FAILS because `n/log n` is NOT *polynomially* smaller than `n` (ratio is `1/log n`, not `n^-ε`)! Solved via Recursion Tree → `Θ(n log log n)`.',
    ],
    examTips: [
      'PDF FAQ: `T(n) = 3T(⌊n/4⌋) + n` → **`Θ(n)`** (Case 3!). If it were `T(n) = 3T(⌊n/4⌋) + n log n`, still Case 3 → `Θ(n log n)`.',
      'PDF FAQ: "Which asymptotic notation provides lower boundary constraints?" → **Big-Omega (`Ω`)**.',
    ],
    realWorldApplications: ['Predicting scalability of recursive divide-and-conquer engines before deployment.'],
    connectionsToOtherTopics: ['Complexity of Algorithms (03-07)', 'Divide and Conquer (03-12)'],
    pdfQuestionIds: ['ch03-q0291', 'ch03-q0292', 'ch03-q0293'],
  },

  // ==================== 03-07 (Topic 1 of 2) ====================
  {
    subChapterId: '03-07',
    title: 'Asymptotic Notations (O, Ω, Θ, o, ω) & Growth Rate Hierarchy',
    summaryIntro:
      'Asymptotic notations formalize how an algorithm’s running time or space scales as input size n → ∞, ignoring constant multipliers and lower-order terms. Mastering the five notations and the complete growth-rate ordering is a guaranteed score-booster.',
    definitions: [
      {
        term: 'Big-O Notation — O(g(n)) (Upper Bound)',
        englishDefinition:
          '`f(n) = O(g(n))` iff there exist positive constants `c > 0` and `n0 ≥ 0` such that `0 ≤ f(n) ≤ c · g(n)` for all `n ≥ n0`.',
        hinglishExplanation:
          'Algorithm zyada se zyada (at most) kitna slow chalega — yeh **Upper Bound** batata hai (analogous to `≤`).',
      },
      {
        term: 'Big-Omega Notation — Ω(g(n)) (Lower Bound)',
        englishDefinition:
          '`f(n) = Ω(g(n))` iff there exist positive constants `c > 0` and `n0 ≥ 0` such that `0 ≤ c · g(n) ≤ f(n)` for all `n ≥ n0`.',
        hinglishExplanation:
          'Algorithm kam se kam (at least) kitna time lega — yeh **Lower Bound** batata hai (analogous to `≥`).',
      },
      {
        term: 'Big-Theta Notation — Θ(g(n)) (Tight Bound)',
        englishDefinition:
          '`f(n) = Θ(g(n))` iff there exist positive constants `c1, c2 > 0` and `n0 ≥ 0` such that `0 ≤ c1·g(n) ≤ f(n) ≤ c2·g(n)` for all `n ≥ n0` — i.e., `f = O(g)` AND `f = Ω(g)`.',
        hinglishExplanation:
          'Exact / Tight growth rate — jab Upper Bound aur Lower Bound dono same function hon (analogous to `=`).',
      },
      {
        term: 'Little-o `o(g(n))` & Little-omega `ω(g(n))`',
        englishDefinition:
          'Strict (non-tight) asymptotic bounds: `f(n) = o(g(n))` iff `lim_{n→∞} f(n)/g(n) = 0` (analogous to `<`); `f(n) = ω(g(n))` iff `lim_{n→∞} f(n)/g(n) = ∞` (analogous to `>`).',
        hinglishExplanation:
          'Strict inequality: `2n = O(n)` true hai, lekin `2n = o(n)` FALSE hai; jabki `2n = o(n²)` TRUE hai!',
      },
    ],
    detailedContent: `### Complete Increasing Order of Growth Rates (Memorize!)
From slowest-growing (fastest runtime) to fastest-growing (slowest runtime):
**\`O(1) < O(log log n) < O(log n) < O(log² n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(n^(log n)) < O(2^n) < O(3^n) < O(n!) < O(n^n)\`**

### Algebraic & Comparison Rules for Tricky MCQs
1. **Drop Lower-Order Terms & Constants:** \`f(x) = 4x² - 5x + 3 ⇒ Θ(x²)\` (highest-degree term dominates!).
2. **Base of Logarithm Doesn't Matter Asymptotically:** \`log_2 n = Θ(log_10 n) = Θ(ln n)\` because \`log_a n = log_b n / log_b a\` (constant factor!). **EXCEPTION:** Inside an exponent, base DOES matter: \`2^n = o(3^n)\` and \`n^(log_2 3) ≠ Θ(n^(log_2 7))\`!
3. **Take Logs to Compare Huge Functions:** To compare \`f(n)\` vs \`g(n)\`, compare \`log f(n)\` vs \`log g(n)\`:
   - \`n^(log n)\` vs \`2^n\`: \`log(n^(log n)) = (log n)²\` vs \`log(2^n) = n\`. Since \`(log n)² < n\`, **\`n^(log n) < 2^n\`**!
   - \`2^(log n)\` simplifies directly to **\`n\`**!
   - \`n!\` vs \`2^n\`: By Stirling’s approximation \`log(n!) = Θ(n log n) > n = log(2^n)\`, so **\`2^n < n! < n^n\`**!
4. **Sum & Product Rules:**
   - \`O(f(n)) + O(g(n)) = O(max(f(n), g(n)))\`
   - \`O(f(n)) × O(g(n)) = O(f(n) · g(n))\`
5. **Transpose Symmetry:** \`f = O(g) ⇔ g = Ω(f)\`; \`f = o(g) ⇔ g = ω(f)\`.

### Best, Average, Worst & Amortized Analysis
- **Worst-Case:** Maximum cost over all inputs of size \`n\` (default guarantee in CS).
- **Best-Case:** Minimum cost over all inputs of size \`n\` (e.g., Linear Search O(1)).
- **Average-Case:** Expected cost over a probability distribution of inputs.
- **Amortized Analysis:** Average cost per operation over a **worst-case sequence** of operations (e.g., Dynamic Array \`push_back\` doubles capacity → amortized **O(1)** even though occasional resize is O(n)).`,
    keyPoints: [
      'Analogy: `O` is `≤`, `Ω` is `≥`, `Θ` is `=`, `o` is `<`, `ω` is `>`.',
      'Growth hierarchy: `1 < log log n < log n < √n < n < n log n < n² < n³ < n^(log n) < 2^n < n! < n^n`.',
      'Polynomial `4x² - 5x + 3` has complexity **`Θ(x²)`** (dominant term only).',
      'Never confuse Worst-Case with Big-O: you can express Best, Average, OR Worst case using O, Ω, or Θ!',
    ],
    tables: [
      {
        title: 'Summary of the Five Asymptotic Notations',
        headers: ['Notation', 'Analogy', 'Limit Test (L = lim f/g)', 'Reflexive?', 'Symmetric?', 'Transitive?'],
        rows: [
          ['O (Big-O)', '≤', '0 ≤ L < ∞', 'Yes', 'No', 'Yes'],
          ['Ω (Big-Omega)', '≥', '0 < L ≤ ∞', 'Yes', 'No', 'Yes'],
          ['Θ (Big-Theta)', '=', '0 < L < ∞', 'Yes', 'Yes', 'Yes'],
          ['o (Little-o)', '<', 'L = 0', 'No', 'No', 'Yes'],
          ['ω (Little-omega)', '>', 'L = ∞', 'No', 'No', 'Yes'],
        ],
      },
    ],
    commonMisconceptions: [
      'Equating Big-O with Worst-Case and Big-Omega with Best-Case — FALSE! Insertion Sort’s *worst-case* is `Θ(n²)` (both `O(n²)` and `Ω(n²)`), while its *best-case* is `Θ(n)`.',
      'Thinking `n = O(n²)` is false — it IS TRUE! Big-O is an *upper* bound (not necessarily tight), though `Θ(n)` is more informative.',
    ],
    examTips: [
      'When ordering growth rates in MCQs, plug in `n = 1024` (`log2 n = 10`) mentally for instant verification!',
      'Remember `2^(log2 n) = n`, `n^(1/log2 n) = 2 = O(1)`, and `log(n!) = Θ(n log n)`.',
    ],
    realWorldApplications: ['Comparing algorithm scalability before committing to system architecture or database indexing.'],
    connectionsToOtherTopics: ['Analyzing Algorithms (03-06)', 'NP-Completeness Polynomial vs Exponential Boundary (03-24)'],
    pdfQuestionIds: ['ch03-q0296', 'ch03-q0297', 'ch03-q0302'],
  },

  // ==================== 03-07 (Topic 2 of 2) ====================
  {
    subChapterId: '03-07',
    title: 'Loop Complexity Patterns & Master Complexity Lookup for Data Structures & Algorithms',
    summaryIntro:
      'Translating C/pseudocode loops into exact asymptotic complexities and recalling standard complexities for every major data structure and algorithm (Linked Lists, Sorting, Strassen’s, LCS, Shortest Paths) accounts for over 60 MCQs in Chapter 03.',
    definitions: [
      {
        term: 'Time Complexity vs Space Complexity',
        englishDefinition:
          'Time Complexity measures elementary operations executed as a function of input size `n`; Space Complexity measures total memory required (Input Space + Auxiliary/Extra Space including recursion stack).',
        hinglishExplanation:
          'Algorithm ko run karne mein kitne steps lagenge = Time Complexity; run karte waqt kitni extra RAM (variables + recursion stack) lagegi = Auxiliary Space Complexity.',
      },
    ],
    detailedContent: `### Six Loop Complexity Patterns (Zero-Fail Recognition!)
1. **Linear Increment (\`i++\` or \`i += c\`):** \`for (i = 0; i < n; i++)\` → **Θ(n)**.
2. **Multiplicative / Divisive (\`i *= 2\` or \`i /= 2\`):** \`for (i = 1; i < n; i *= 2)\` → **Θ(log n)**.
3. **Square-Root Bound (\`i * i <= n\`):** \`for (i = 1; i*i <= n; i++)\` → **Θ(√n)** (e.g., trial division primality test!).
4. **Nested Independent / Triangular Loops:**
   - \`for (i=0; i<n; i++) for (j=0; j<n; j++)\` → **Θ(n²)**
   - \`for (i=0; i<n; i++) for (j=0; j<i; j++)\` → \`0+1+2+...+(n-1) = n(n-1)/2\` → **Θ(n²)**.
5. **Harmonic Series Nested Loop:**
   - \`for (i=1; i<=n; i++) for (j=1; j<=n; j+=i)\` → \`n(1 + 1/2 + 1/3 + ... + 1/n) = n·H_n\` → **Θ(n log n)**! (Same as Sieve of Eratosthenes = \`O(n log log n)\` for primes only!).
6. **Geometric Doubling Inside Outer Loop:**
   - \`for (i=1; i<=n; i*=2) for (j=0; j<i; j++)\` → \`1 + 2 + 4 + ... + n = 2n - 1\` → **Θ(n)** (NOT \`n log n\`!).

### High-Frequency Exam Complexities Directly Tested in Ch 03 PDF
- **Merge Sort:** \`Θ(n log n)\` (all cases) | **Binary Search:** \`O(log n)\`
- **Quick Sort:** Average \`O(n log n)\`, Worst **\`O(n²)\`**
- **Strassen’s Matrix Multiplication:** \`O(n^(log_2 7)) ≈ O(n^2.81)\` (beats standard \`O(n³)\`)
- **Longest Common Subsequence (LCS) via DP:** \`O(m · n)\` → for two sequences of size \`n\`, **\`O(n²)\`**
- **Deleting a node from a Singly Linked List given pointer to it:** **O(1)** if non-tail (copy next node’s data & unlink next); **O(n)** worst-case if tail node must be deleted without predecessor pointer!
- **Shortest path in unweighted graph (BFS):** **O(V + E)**; **Weighted non-negative (Dijkstra + Min-Heap):** **O((V+E) log V)**; **All-Pairs (Floyd-Warshall):** **O(V³)**.`,
    keyPoints: [
      'A loop multiplying/dividing counter by a constant `k` (`i *= 2`) runs in **`O(log n)`**.',
      'A nested loop where inner increments by `i` (`j += i`) follows the Harmonic Series → **`O(n log n)`**.',
      'Strassen’s matrix multiplication complexity = **`O(n^(log_2 7)) ≈ O(n^2.81)`**.',
      'LCS of two length-`n` strings via DP takes **`O(n²)`** time.',
      'Linear search function scanning `a[0..n-1]` has worst-case complexity **`O(n)`** (element absent or at `a[n-1]`).',
    ],
    codeSnippets: [
      {
        title: 'Linear Search Worst-Case Analysis (Original PDF Snippet)',
        language: 'c',
        code: `int search(int a[], int x, int n) {
    int i;
    for (i = 0; i < n; i++) {
        if (a[i] == x)
            return i;
    }
    return -1;
}`,
        output: 'Best Case: O(1) (at i=0) | Worst Case: O(n) (not found or at i=n-1)',
        explanation: 'When `x` is not present in `a[0..n-1]`, the loop executes all `n` iterations, giving worst-case time complexity `O(n)` and auxiliary space `O(1)`.',
      },
    ],
    commonMisconceptions: [
      'Thinking two nested loops ALWAYS mean `O(n²)` — always inspect how both loop variables step (e.g., geometric inner loop `1+2+4+...+n` sums to `O(n)`!).',
    ],
    examTips: [
      'PDF FAQ: "Time complexity of Merge Sort and Binary Search respectively" → **`O(n log n)` and `O(log n)`**.',
      'PDF FAQ: "Time complexity of Strassen’s matrix multiplication" → **`O(n^2.81)`** (exact: `O(n^(log_2 7))`).',
      'PDF FAQ: "LCS of two sequences of size n using DP" → **`O(n²)`**.',
    ],
    realWorldApplications: ['Performance budgeting in competitive coding, backend API SLA design, and database query cost estimation.'],
    connectionsToOtherTopics: ['Sorting & Searching (03-04)', 'Divide & Conquer (03-12)', 'Dynamic Programming (03-17)'],
    pdfQuestionIds: ['ch03-q0294', 'ch03-q0295', 'ch03-q0298', 'ch03-q0299', 'ch03-q0300', 'ch03-q0301', 'ch03-q0303'],
  },

  // ==================== 03-08 ====================
  {
    subChapterId: '03-08',
    title: 'Advanced Data Structures: Tries, Disjoint Sets (Union-Find), Segment, Fenwick & Splay Trees',
    summaryIntro:
      'Beyond basic linear and tree structures, specialized Advanced Data Structures achieve near-constant or logarithmic performance on string prefix queries, dynamic connectivity, range aggregate queries, and self-adjusting access patterns.',
    definitions: [
      {
        term: 'Trie (Prefix Tree / Digital Search Tree)',
        englishDefinition:
          'An ordered multi-way tree where edges represent characters of keys so that all descendants of a node share a common string prefix; search/insert takes `O(L)` where `L` is key length.',
        hinglishExplanation:
          'Dictionary aur Autocomplete ke liye use hone wala tree jisme har edge ek character hota hai — word dhundhne ka time total words par nahi, sirf word ki length `L` par depend karta hai!',
      },
      {
        term: 'Disjoint Set Union (DSU / Union-Find)',
        englishDefinition:
          'A data structure maintaining a partition of elements into disjoint sets supporting `Find(x)` and `Union(x, y)` in nearly O(1) amortized time (`O(α(n))`) using Union by Rank and Path Compression.',
        hinglishExplanation:
          'Alag-alag groups (sets) ko track karne aur merge karne ka fast structure — Kruskal’s MST algorithm mein cycle detection ke liye yahi use hota hai.',
      },
      {
        term: 'Splay Tree',
        englishDefinition:
          'A self-adjusting Binary Search Tree that moves every accessed node to the root via Zig, Zig-Zig, and Zig-Zag rotations, achieving `O(log n)` amortized time without storing explicit balance factors.',
        hinglishExplanation:
          'Bina height/color store kiye self-adjusting BST jo recently accessed node ko rotations (`Zig`, `Zig-Zig`, `Zig-Zag`) se root par le aata hai — cache locality ke liye best!',
      },
    ],
    detailedContent: `### 1. Trie (Prefix Tree)
- **Operations:** Insert, Search, Prefix-Match (\`startsWith\`) all run in **O(L)** where \`L\` = length of word (independent of total dictionary size \`N\`!).
- **Space Tradeoff:** Each node stores an array of \`|Σ|\` pointers (e.g., 26 for lowercase English) → high memory usage, optimized via **Compressed Trie (Radix Tree / Patricia Trie)**.

### 2. Disjoint Set Union (Union-Find)
- **Optimizations:**
  - **Union by Rank / Size:** Always attach the shorter tree under the root of the taller tree → guarantees height \`≤ log2 n\`.
  - **Path Compression:** During \`Find(x)\`, point every visited node directly to the root.
- **Combined Complexity:** \`m\` operations on \`n\` elements take **\`O(m · α(n))\`**, where \`α(n)\` is the **Inverse Ackermann Function** (\`α(n) ≤ 4\` for all practical \`n < 10^80\` — effectively **O(1)**!).

### 3. Segment Tree & Fenwick Tree (Binary Indexed Tree — BIT)
- **Segment Tree:** Complete binary tree built over an array of size \`n\` (takes \`4n\` space) supporting **Range Queries** (sum, min, max, GCD) and **Point/Range Updates** (with Lazy Propagation) in **O(log n)**; Build time **O(n)**.
- **Fenwick Tree (BIT):** Compact \`O(n)\` array using lowest set bit \`i & (-i)\` to support Prefix Sum queries and Point Updates in **O(log n)** with tiny constant factor (only for invertible associative ops like sum/XOR, NOT general range-min).

### 4. Splay Trees & Self-Balancing Overview
- **Splay Tree Rotations:** **Zig** (single rotation when parent is root), **Zig-Zig** (same-side double rotation: rotate grandparent first, then parent), **Zig-Zag** (opposite-side double rotation: like AVL LR/RL).
- **Red-Black Trees** guarantee **worst-case O(log n)** for Search, Insert, and Delete (unlike Splay Trees which are *amortized* O(log n) and O(n) worst-case for a single operation).`,
    keyPoints: [
      'Trie search/insert runs in **`O(L)`** (word length), independent of the number of words stored.',
      'DSU with Path Compression + Union by Rank achieves **`O(α(n))`** amortized time per op (essential for Kruskal’s MST).',
      'Segment Tree supports general range queries (sum/min/max) & updates in **`O(log n)`**; Fenwick Tree uses **`O(n)`** space for prefix sums in **`O(log n)`**.',
      'Splay Tree uses **Zig, Zig-Zig, Zig-Zag** rotations for amortized `O(log n)` without storing balance factors.',
      'Red-Black Tree guarantees **worst-case `O(log n)`** for search, insert, and delete.',
    ],
    tables: [
      {
        title: 'Advanced Data Structures Quick Reference',
        headers: ['Data Structure', 'Primary Query / Operation', 'Time Complexity', 'Space'],
        rows: [
          ['Trie (Prefix Tree)', 'String / Prefix Search', 'O(L) (L = key length)', 'O(ALPHABET × total chars)'],
          ['Disjoint Set (DSU)', 'Find & Union', 'O(α(n)) ≈ O(1) amortized', 'O(n)'],
          ['Segment Tree', 'Range Min/Max/Sum & Update', 'O(log n) query/update, O(n) build', 'O(4n) = O(n)'],
          ['Fenwick Tree (BIT)', 'Prefix Sum & Point Update', 'O(log n)', 'O(n)'],
          ['Splay Tree', 'Search / Insert / Delete', 'O(log n) amortized (O(n) worst)', 'O(n)'],
          ['Red-Black Tree', 'Search / Insert / Delete', 'O(log n) worst-case guaranteed', 'O(n)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Confusing Fenwick Tree (BIT) with Segment Tree: Fenwick cannot directly answer arbitrary Range-Minimum Queries `[L, R]` because `min` lacks an inverse operation!',
    ],
    examTips: [
      'PDF FAQ: "Red-Black Tree guarantees worst-case `O(log n)` for search, insert & delete" → **TRUE**.',
      'PDF FAQ: "Zig-Zig rotations" belong to **Splay Trees**!',
    ],
    realWorldApplications: ['Search-engine autocomplete & IP routing tables (Tries), Kruskal’s MST & network connectivity (DSU), real-time analytics dashboards (Segment/Fenwick trees).'],
    connectionsToOtherTopics: ['Red-Black Trees (03-09)', 'B-Trees (03-10)', 'Kruskal’s MST (03-15)'],
    pdfQuestionIds: ['ch03-q0359'],
  },

  // ==================== 03-09 ====================
  {
    subChapterId: '03-09',
    title: 'Red-Black Trees: Five Invariants, Black-Height, Rotations & AVL Comparison',
    summaryIntro:
      'A Red-Black Tree is a self-balancing Binary Search Tree that adds 1 color bit (RED or BLACK) per node so that no root-to-leaf path is ever more than twice as long as any other, guaranteeing worst-case O(log n) search, insertion, and deletion with at most O(1) rotations.',
    definitions: [
      {
        term: 'Red-Black Tree',
        englishDefinition:
          'A self-balancing BST where every node is colored Red or Black satisfying five structural invariants that keep the longest root-to-leaf path at most twice the length of the shortest root-to-leaf path.',
        hinglishExplanation:
          'Ek balanced BST jisme har node Red ya Black hota hai aur 5 rules ki wajah se sabse lamba path kabhi bhi sabse chhote path ke dugne (2×) se zyada lamba nahi hota — isliye saare operations worst-case O(log n) mein pakke chalte hain.',
      },
      {
        term: 'Black-Height — bh(x)',
        englishDefinition:
          'The number of BLACK nodes on any simple path from node `x` (excluding `x` itself) down to a NIL leaf. By Invariant 5, `bh(x)` is identical across all downward paths from `x`.',
        hinglishExplanation:
          'Node `x` ko chhodkar uske neeche kisi bhi NIL leaf tak jaane mein jitne Black nodes aate hain, unki ginti `bh(x)` — har path par yeh barabar hoti hai.',
      },
    ],
    detailedContent: `### The Five Red-Black Tree Properties (CLRS — Memorize Every Single One!)
1. **Node Color:** Every node is either **RED** or **BLACK**.
2. **Root Property:** The **root** is always **BLACK**.
3. **Leaf (NIL) Property:** Every leaf (\`NIL\` sentinel) is **BLACK**.
4. **Red Property (No Red-Red Violation):** If a node is **RED**, then BOTH of its children must be **BLACK** (i.e., no two consecutive RED nodes on any root-to-leaf path).
5. **Black-Height Property:** For every node, **all simple paths** from that node to descendant \`NIL\` leaves contain the **exact same number of BLACK nodes**.

### Height Bound Proof & Consequences
- A subtree rooted at \`x\` contains at least \`2^(bh(x)) - 1\` internal nodes.
- Since at least half the nodes on any root-to-leaf path are BLACK (by Property 4), \`bh(root) ≥ h / 2\`.
- Therefore \`n ≥ 2^(h/2) - 1\`, which yields **\`h ≤ 2 · log2(n + 1)\`** → **O(log n)** guaranteed!
- Also, **Shortest path** (all black) has length \`bh\`, while **Longest path** (alternating black-red) has length at most \`2 · bh\`, proving **longest path ≤ 2 × shortest path**!

### Insertion & Deletion Fixing (Recoloring vs Rotations)
- A newly inserted node is always colored **RED** (so Black-Height is preserved; only a Red-Red violation with a red parent may occur):
  - **Uncle is RED:** Simply **Recolor** (Parent = Black, Uncle = Black, Grandparent = Red) and move up — zero rotations!
  - **Uncle is BLACK (or NIL):** Perform **at most 2 rotations** (LL/RR single or LR/RL double) + recolor → done!
- **Insertion:** at most **2 rotations**; **Deletion:** at most **3 rotations** (vs AVL deletion needing up to \`O(log n)\` rotations!).
- **Structural Isomorphism:** Every Red-Black Tree is structurally **isomorphic to a 2-3-4 Tree** (B-Tree of order 4), where a Black node with 0, 1, or 2 Red children corresponds to a 2-node, 3-node, or 4-node!`,
    keyPoints: [
      'Root is **BLACK**, every NIL leaf is **BLACK**, no two adjacent **RED** nodes, and equal **Black-Height** on all root-to-leaf paths.',
      'Longest root-to-leaf path is **never more than 2×** the shortest root-to-leaf path (`h ≤ 2 log2(n + 1)`).',
      'Guarantees **worst-case `O(log n)`** for Search, Insert, and Delete.',
      'Insertion requires at most **2 rotations** and Deletion at most **3 rotations** (O(1) rotations!).',
      'Red-Black Trees are **isomorphic to 2-3-4 Trees** (B-Trees of order 4).',
    ],
    formulas: [
      {
        name: 'Red-Black Tree Height Upper Bound',
        formula: 'h ≤ 2 · log2(n + 1)',
        variables: 'n = number of internal nodes, h = height',
        derivationOrNote: 'Follows from n ≥ 2^(bh) - 1 and bh ≥ h/2.',
      },
    ],
    tables: [
      {
        title: 'AVL Tree vs Red-Black Tree Comparison',
        headers: ['Feature', 'AVL Tree', 'Red-Black Tree'],
        rows: [
          ['Balance Strictness', 'Strictly balanced (`|BF| ≤ 1`)', 'Loosely balanced (longest ≤ 2× shortest)'],
          ['Max Height', '1.44 log2(n + 2)', '2.00 log2(n + 1)'],
          ['Search Performance', 'Slightly faster (shorter height)', 'O(log n), slightly taller'],
          ['Insert / Delete Rotations', 'Insert ≤ 2; Delete up to O(log n)', 'Insert ≤ 2; Delete ≤ 3 (always O(1)!)'],
          ['Best Workload', 'Lookup-heavy (static/read-mostly)', 'Insert/Delete-heavy (C++ `std::map`, Java `TreeMap`, Linux CFS)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking a Red-Black Tree cannot have two consecutive BLACK nodes — FALSE! Consecutive **BLACK** nodes are completely valid; only consecutive **RED** nodes are forbidden.',
      'Thinking a newly inserted node is colored BLACK — NO, it is colored **RED** (unless it is the root) to avoid breaking the Black-Height property.',
    ],
    examTips: [
      'PDF FAQ: "Self-balancing BST where path from root to farthest leaf is ≤ 2× path to nearest leaf" → **Red-Black Tree**.',
      'PDF FAQ: "2-3-4 trees are B-trees of order 4; they are isometric to ___" → **Red-Black Trees**.',
      'PDF FAQ: "AVL trees are more strictly balanced than Red-Black trees, so AVL gives faster lookups while RB gives faster insert/delete" → **Both A and R true**.',
    ],
    realWorldApplications: ['C++ STL `std::map`/`std::set`, Java `TreeMap`/`TreeSet` & `HashMap` collision bins, Linux Completely Fair Scheduler (CFS).'],
    connectionsToOtherTopics: ['AVL Trees (03-03)', 'B-Trees & 2-3-4 Trees (03-10)'],
    pdfQuestionIds: ['ch03-q0360', 'ch03-q0361', 'ch03-q0362', 'ch03-q0363', 'ch03-q0374', 'ch03-q0377'],
  },

  // ==================== 03-10 ====================
  {
    subChapterId: '03-10',
    title: 'B-Trees & B+ Trees: External Memory Indexing, Order Calculation & Height Bounds',
    summaryIntro:
      'B-Trees and B+ Trees are multi-way self-balancing search trees engineered specifically for disk/SSD external storage. By packing hundreds of keys into a single disk block, they shrink tree height to 3–4 levels for billions of records, minimizing expensive disk I/O operations.',
    definitions: [
      {
        term: 'B-Tree of Order M (Knuth Definition)',
        englishDefinition:
          'A balanced M-way search tree where every node has at most `M` children, every internal non-root node has at least `⌈M/2⌉` children, the root has at least 2 children (if non-leaf), and ALL leaves reside at the exact same level.',
        hinglishExplanation:
          'Disk/Database ke liye bana flat aur wide multi-way search tree jisme ek node = ek Disk Block hota hai, aur saare leaves bilkul ek hi level par hote hain — taaki kam se kam disk reads mein record mil jaye.',
      },
      {
        term: 'B+ Tree',
        englishDefinition:
          'A B-Tree variant where ALL data record pointers are stored strictly in the leaf nodes (which are linked sequentially into a doubly/singly linked list), while internal nodes store ONLY routing keys and child block pointers.',
        hinglishExplanation:
          'B-Tree ka upgraded version (DBMS ka favourite!): internal nodes mein sirf index keys hoti hain (isliye zyada keys fit hoti hain → kam height), aur saare data pointers aapas mein linked leaves mein hote hain → range queries super fast!',
      },
    ],
    detailedContent: `### B-Tree Structural Rules (Two Standard Conventions — Know Both!)
#### Convention A: Order \`M\` (Knuth / Indian University & GATE Standard)
- **Max children per node:** \`M\` | **Max keys per node:** \`M - 1\`
- **Min children (non-root internal):** \`⌈M / 2⌉\` | **Min keys (non-root):** \`⌈M / 2⌉ - 1\`
- **Root:** Min \`2\` children (if internal), Min \`1\` key.
- **All leaves appear at the exact same depth** (grows/shrinks strictly at the **root** via node splitting/merging!).

#### Convention B: Minimum Degree \`t ≥ 2\` (CLRS Standard, where \`M = 2t\`)
- Every non-root node has between **\`t - 1\` and \`2t - 1\` keys** (and \`t\` to \`2t\` children).
- **Maximum Height Bound (CLRS Theorem 18.1 — Directly Tested in PDF!):**
  \`h ≤ log_t ((n + 1) / 2)\` for \`n ≥ 1\` keys!
  *(Equivalently, minimum keys in a B-Tree of height \`h\` is \`n ≥ 2·t^h - 1\`.)*

### Calculating B-Tree / B+ Tree Order from Disk Block Size (Guaranteed Exam Numerical!)
Suppose Disk Block size = \`B\` bytes, Key size = \`K\` bytes, Block (child) pointer = \`P\` bytes, Record (data) pointer = \`R\` bytes:
- **B-Tree Internal Node of order \`M\`:** Has \`M\` block pointers + \`M - 1\` keys + \`M - 1\` record pointers:
  **\`M · P + (M - 1)(K + R) ≤ B\`** (if record pointer is embedded inside key or omitted: \`M · P + (M - 1) · K ≤ B\`).
- **B+ Tree Internal Node of order \`p\`:** No record pointers! Only \`p\` block pointers + \`p - 1\` keys:
  **\`p · P + (p - 1) · K ≤ B\`**.
- **B+ Tree Leaf Node of order \`p_leaf\`:** Holds \`p_leaf\` (key, record-pointer) pairs + 1 next-leaf block pointer \`P\`:
  **\`p_leaf · (K + R) + P ≤ B\`** (or if question defines leaf order as max children/entries with \`P\`: check exact formula!).

### Maximum Nodes Created on Insertion & Unclustered Scan Cost
- **Max new nodes on inserting 1 key into a 4-level B-Tree (including root):** If all 4 nodes on the search path split, each split creates 1 new sibling (4 new nodes) PLUS root split creates 1 new root → **5 new nodes** total (generally \`L + 1\` for an \`L\`-level tree)!
- **Unclustered B+ Tree Sorted Retrieval Cost:** With \`N\` data pages and \`P\` average records per page, reading all \`P · N\` records via an unclustered B+ tree can trigger up to 1 random data-page I/O per record → worst-case **\`O(P · N)\`** (plus leaf scan), far worse than clustered B+ tree (\`O(N)\`).

### B-Tree vs B+ Tree Key Differences
- In a **B-Tree**, a key appears **once** (can be found early in an internal node); in a **B+ Tree**, internal keys are duplicated in leaves, so every search reaches a leaf (uniform search time) AND **higher fan-out** shrinks height AND **linked leaves** make range queries (\`WHERE id BETWEEN 100 AND 500\`) blazing fast!`,
    keyPoints: [
      'B-Tree / B+ Tree is the most widely used **external memory (disk-based)** data structure in DBMS and filesystems.',
      'CLRS height bound for B-Tree with minimum degree `t ≥ 2` and `n ≥ 1` keys: **`h ≤ log_t((n + 1) / 2)`**.',
      'Order `M` B-Tree: max `M` children, `M-1` keys; non-root min `⌈M/2⌉` children, `⌈M/2⌉ - 1` keys; ALL leaves at the same level.',
      '2-3-4 Tree = B-Tree of order **4** (isomorphic to Red-Black Tree).',
      'Inserting 1 key into an `L`-level B-Tree can create at most **`L + 1`** new nodes (for 4 levels → max **5** new nodes).',
    ],
    formulas: [
      {
        name: 'B-Tree Height Bound (CLRS)',
        formula: 'h ≤ log_t ((n + 1) / 2)   [equivalently with order p: h ≤ ⌊log_{⌈p/2⌉}((n + 1) / 2)⌋]',
        variables: 't = minimum degree (t ≥ 2), n = total keys (n ≥ 1), h = height',
        derivationOrNote: 'Worst-case height happens when root has 1 key (2 children) and every other node has minimum t-1 keys (t children).',
      },
      {
        name: 'Disk Block Order Formula',
        formula: 'B-Tree: M·P + (M - 1)·(K + R) ≤ B   |   B+ Internal: p·P + (p - 1)·K ≤ B',
        variables: 'B = block size, P = child block pointer, K = key size, R = data record pointer',
        derivationOrNote: 'Take floor of M/p since a node cannot exceed one disk block.',
        example: 'B = 8192 bytes, K = 32 bytes, P = 8 bytes (no separate R): 8M + 32(M-1) ≤ 8192 ⇒ 40M ≤ 8224 ⇒ M = 205.',
      },
    ],
    tables: [
      {
        title: 'B-Tree vs B+ Tree Comparison',
        headers: ['Property', 'B-Tree', 'B+ Tree'],
        rows: [
          ['Data/Record Pointers', 'In both internal and leaf nodes', 'Strictly in leaf nodes only'],
          ['Key Duplication', 'No key is duplicated', 'Internal routing keys are duplicated in leaves'],
          ['Fan-out (Order)', 'Lower (record pointers take space)', 'Higher (internal nodes hold only keys + block ptrs)'],
          ['Leaf Linking', 'Leaves are NOT linked', 'Leaves linked sequentially (fast range scans)'],
          ['Search Time', 'May terminate at internal node', 'Always terminates at leaf (predictable O(log_p n))'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'B-Tree Order from 8192-Byte Disk Block (Original PDF Pattern)',
        problem: 'In a B-Tree, one disk block holds 8192 bytes. Each key is 32 bytes, each child block pointer is 8 bytes, and there are no separate record pointers. Find maximum order M.',
        steps: [
          'A node of order M stores at most `M` child pointers and `M - 1` keys.',
          'Set up inequality: `M × 8 + (M - 1) × 32 ≤ 8192`.',
          'Simplify: `8M + 32M - 32 ≤ 8192 ⇒ 40M ≤ 8224`.',
          'Divide: `M ≤ 8224 / 40 = 205.6 ⇒ M = 205`.',
        ],
        finalAnswer: 'Maximum order `M = 205` (with up to 204 keys per disk block).',
      },
    ],
    commonMisconceptions: [
      'Thinking B-Tree stands for "Binary Tree" — FALSE! B-Tree is a **multi-way** balanced tree (often attributed to Bayer/McCreight or Balanced).',
      'Forgetting that B-Trees grow **upward at the root** when full nodes split, keeping all leaves at identical depth.',
    ],
    examTips: [
      'PDF FAQ: "Most widely used external memory data structure" → **B-Tree / B+ Tree**.',
      'PDF FAQ: "4-level B-Tree insertion max new nodes created" → **5** (4 splits + 1 new root).',
      'PDF FAQ: Also note that Subchapter `03-10` in the PDF includes AVL single (`LL, RR`) & double (`LR, RL`) rotation questions and Splay `Zig-Zig` questions — review them alongside B-Trees!',
    ],
    realWorldApplications: ['MySQL InnoDB, PostgreSQL, Oracle, SQLite indexes (B+ Trees); NTFS, ext4, Btrfs filesystems.'],
    connectionsToOtherTopics: ['AVL & Red-Black Trees (03-03, 03-09)', 'DBMS Indexing & File Organization (Ch 09)'],
    pdfQuestionIds: ['ch03-q0364', 'ch03-q0365', 'ch03-q0366', 'ch03-q0367', 'ch03-q0368', 'ch03-q0369', 'ch03-q0370', 'ch03-q0371', 'ch03-q0372', 'ch03-q0373', 'ch03-q0375', 'ch03-q0376', 'ch03-q0378', 'ch03-q0379', 'ch03-q0380', 'ch03-q0381', 'ch03-q0382', 'ch03-q0383'],
  },

  // ==================== 03-11 ====================
  {
    subChapterId: '03-11',
    title: 'Binomial Heaps, Fibonacci Heaps & Mergeable Heap Complexity Analysis',
    summaryIntro:
      'While standard Binary Heaps take O(n) to merge two heaps, Binomial Heaps achieve O(log n) worst-case Union via a forest of Binomial Trees matching the binary representation of n, and Fibonacci Heaps push Insert, Union, and Decrease-Key down to O(1) amortized time.',
    definitions: [
      {
        term: 'Binomial Tree B_k',
        englishDefinition:
          'An ordered tree defined recursively: `B_0` is a single node, and `B_k` is formed by linking two `B_(k-1)` trees such that the root of one becomes the leftmost child of the root of the other.',
        hinglishExplanation:
          'Do `B_(k-1)` trees ko jodkar `B_k` banta hai — isme hamesha exact `2^k` nodes, height `k`, aur root ki degree `k` hoti hai.',
      },
      {
        term: 'Binomial Heap',
        englishDefinition:
          'A collection (forest) of min-heap-ordered Binomial Trees with at most one `B_k` tree for each order `k`, whose structure mirrors the binary representation of total node count `n`.',
        hinglishExplanation:
          'Alag-alag order ke min-heap Binomial Trees ka group: jaise `n = 13 = (1101)_2` hai toh heap mein `B_3` (8 nodes), `B_2` (4 nodes), aur `B_0` (1 node) honge — merge binary addition jaisa O(log n) mein hota hai!',
      },
      {
        term: 'Fibonacci Heap',
        englishDefinition:
          'A lazily consolidated collection of min-heap-ordered trees supporting O(1) amortized Insert, Find-Min, Union, and Decrease-Key, and O(log n) amortized Extract-Min and Delete.',
        hinglishExplanation:
          'Lazy mergeable heap jo Insert, Union aur Decrease-Key ko **O(1) amortized** kar deta hai — isliye Dijkstra’s aur Prim’s algorithm ka theoretical fastest runtime Fibonacci Heap se milta hai!',
      },
    ],
    detailedContent: `### Four Mathematical Properties of Binomial Tree \`B_k\`
1. **Total Nodes:** Exactly **\`2^k\`** nodes.
2. **Height:** Exactly **\`k\`**.
3. **Nodes at Depth \`i\`:** Exactly **\`C(k, i) = k! / (i! (k-i)!)\`** (binomial coefficients — hence the name *Binomial* Tree!).
4. **Root Degree:** Root has degree \`k\` (larger than any other node), and its children from left to right are roots of \`B_(k-1), B_(k-2), ..., B_0\`.

### Binomial Heap Operations
- An \`n\`-node Binomial Heap contains at most **\`⌊log2 n⌋ + 1\`** binomial trees (specifically one \`B_k\` for every \`1\`-bit in the binary representation of \`n\`).
- **Union (Merge):** Analogous to **binary addition**! Merge root lists by increasing degree and link trees of equal degree (making the larger root a child of the smaller root) → **O(log n)** worst-case!
- **Insert:** Union with a 1-node heap → **O(log n)** worst-case, **O(1) amortized**.
- **Extract-Min / Decrease-Key / Delete:** **O(log n)** worst-case.

### Fibonacci Heap Highlights
- Uses a circular doubly linked root list and **cascading cuts** on \`Decrease-Key\`.
- Improves Dijkstra’s from \`O((V+E) log V)\` to **\`O(E + V log V)\`**, and Prim’s from \`O(E log V)\` to **\`O(E + V log V)\`**.

### Binary Heap Array & Runtime Heap Allocation (Original PDF Coverage for 03-11!)
Note that the original PDF subchapter \`03-11\` also heavily tests **Binary Heap** properties and **Heap Memory Allocation**:
- **Minimum element in a Binary Max-Heap:** Always lies in one of the leaves (\`⌊n/2⌋ + 1 .. n\`), taking **O(n)** time to find.
- **1-based Binary Heap indices:** For node at index \`i\`, Parent = \`⌊i/2⌋\`, Left = \`2i\`, Right = \`2i+1\`.
- **Heap Memory Allocation (Language Runtime):** Required by languages supporting **dynamic data structures / pointers / variable-size runtime allocation** (like C \`malloc\`, Java \`new\`), whereas pure recursion only needs a Stack!`,
    keyPoints: [
      'Binomial tree `B_k` has **`2^k` nodes**, **height `k`**, root degree `k`, and **`C(k, i)`** nodes at depth `i`.',
      'An `n`-node Binomial Heap has trees matching the **1-bits of `n` in binary** (at most `⌊log2 n⌋ + 1` trees).',
      'Binomial Heap **Union** runs in **`O(log n)`** (vs Binary Heap’s `O(n)`).',
      'Fibonacci Heap achieves **`O(1)` amortized** Insert, Union, and Decrease-Key, optimizing Dijkstra & Prim to `O(E + V log V)`.',
      'In a Binary Max-Heap, finding the **smallest element** takes **`O(n)`** time (must scan leaves).',
    ],
    tables: [
      {
        title: 'Complexity Comparison: Binary Heap vs Binomial Heap vs Fibonacci Heap',
        headers: ['Operation', 'Binary Heap (Worst)', 'Binomial Heap (Worst)', 'Fibonacci Heap (Amortized)'],
        rows: [
          ['Find-Min', 'O(1)', 'O(log n) [O(1) w/ ptr]', 'O(1)'],
          ['Insert', 'O(log n)', 'O(log n) [O(1) amort.]', 'O(1)'],
          ['Union (Merge)', 'O(n)', 'O(log n)', 'O(1)'],
          ['Extract-Min', 'O(log n)', 'O(log n)', 'O(log n)'],
          ['Decrease-Key', 'O(log n)', 'O(log n)', 'O(1)'],
          ['Delete', 'O(log n)', 'O(log n)', 'O(log n)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking Heap Memory Allocation is needed for recursion — FALSE! Recursion only needs **Stack** allocation; **Heap** allocation is required for dynamic data structures whose lifetime outlives a function call.',
    ],
    examTips: [
      'PDF FAQ: "Smallest element in a Binary Max-Heap is found in ___ time" → **`O(n)`**.',
      'PDF FAQ: "Heap allocation is required for languages that ___" → **support dynamic data structures**.',
      'For `n = 13` (`1101` in binary), a Binomial Heap has 3 trees: `B_3, B_2, B_0`.',
    ],
    realWorldApplications: ['Mergeable priority queues in discrete-event simulators and theoretical optimal Dijkstra/Prim graph solvers.'],
    connectionsToOtherTopics: ['Binary Heaps (03-03)', 'Dijkstra’s & Prim’s Algorithms (03-15, 03-16)'],
    pdfQuestionIds: ['ch03-q0384', 'ch03-q0385', 'ch03-q0386', 'ch03-q0387', 'ch03-q0388', 'ch03-q0389', 'ch03-q0390', 'ch03-q0391'],
  },

  // ==================== 03-12 ====================
  {
    subChapterId: '03-12',
    title: 'Divide and Conquer Paradigm: Strassen’s Matrix Multiplication, Closest Pair & Classics',
    summaryIntro:
      'Divide and Conquer breaks a problem into smaller independent subproblems of the same type, solves them recursively, and combines their answers. It underpins Binary Search, Merge Sort, Quick Sort, Strassen’s Matrix Multiplication, Karatsuba Integer Multiplication, and Closest Pair of Points.',
    definitions: [
      {
        term: 'Divide and Conquer (D&C)',
        englishDefinition:
          'An algorithmic paradigm comprising three phases: (1) **Divide** the problem into smaller independent subproblems, (2) **Conquer** subproblems recursively until base cases, and (3) **Combine** subproblem solutions into the final solution.',
        hinglishExplanation:
          'Badi problem ko chhote independent tukdon mein baanto (Divide), har tukde ko recursively solve karo (Conquer), aur results ko jod do (Combine) — jaise Merge Sort aur Quick Sort.',
      },
    ],
    detailedContent: `### The 3-Step Structure & Recurrence Pattern
Every Divide & Conquer algorithm naturally produces a recurrence \`T(n) = a·T(n/b) + D(n) + C(n)\`, solved cleanly via the **Master Theorem**. Notice the key distinction from Dynamic Programming: in D&C, subproblems are **disjoint/independent** (no overlap), whereas in DP, subproblems **overlap**!

### Flagship Divide & Conquer Algorithms
1. **Binary Search:** \`T(n) = T(n/2) + O(1) ⇒ O(log n)\` (1 subproblem, no combine).
2. **Merge Sort:** \`T(n) = 2T(n/2) + O(n) ⇒ O(n log n)\` (trivial divide, O(n) merge combine).
3. **Quick Sort:** Partition (O(n) divide) + two recursive calls (trivial combine). Avg \`O(n log n)\`, Worst \`O(n²)\`.
4. **Finding Min & Max Simultaneously:** Pairwise D&C reduces comparisons from \`2n - 2\` to **\`⌈3n / 2⌉ - 2\`**!
5. **Strassen’s Matrix Multiplication (1969):**
   - Standard \`n × n\` matrix multiplication uses 8 recursive \`(n/2) × (n/2)\` multiplications: \`T(n) = 8T(n/2) + O(n²) ⇒ Θ(n³)\`.
   - Strassen cleverly computes **only 7 recursive multiplications** (P1..P7) and 18 additions/subtractions:
     **\`T(n) = 7T(n/2) + O(n²) ⇒ Θ(n^(log_2 7)) ≈ Θ(n^2.807)\`**!
6. **Karatsuba Fast Integer Multiplication:** Reduces 4 half-size multiplications to **3**: \`T(n) = 3T(n/2) + O(n) ⇒ O(n^(log_2 3)) ≈ O(n^1.585)\`.
7. **Closest Pair of Points in 2D Plane:** Sorts by x-coordinate, splits at median vertical line, solves left/right halves, and checks only a narrow strip of width \`2δ\` (at most 7 points per check) → \`T(n) = 2T(n/2) + O(n) ⇒ O(n log n)\` (vs naive \`O(n²)\`).`,
    keyPoints: [
      'Divide & Conquer works on **independent (non-overlapping)** subproblems in 3 steps: **Divide → Conquer → Combine**.',
      'Quick Sort, Merge Sort, Binary Search, Strassen’s, Karatsuba, and Closest Pair are classic D&C algorithms.',
      'Strassen’s Matrix Multiplication performs **7 multiplications** (not 8), achieving **`O(n^(log_2 7)) ≈ O(n^2.81)`**.',
      'Simultaneous Min-Max via D&C takes **`⌈3n/2⌉ - 2`** comparisons.',
      'Algorithms like Prim’s, Kruskal’s, Dijkstra’s, and 0/1 Knapsack are **NOT** Divide & Conquer (they are Greedy or DP!).',
    ],
    formulas: [
      {
        name: 'Strassen’s Recurrence',
        formula: 'T(n) = 7·T(n / 2) + Θ(n²)  ⇒  T(n) = Θ(n^(log_2 7)) ≈ Θ(n^2.807)',
        variables: 'n = matrix dimension (power of 2)',
        derivationOrNote: 'Master Theorem Case 1: n^(log_2 7) > n² dominates the O(n²) matrix additions.',
      },
    ],
    commonMisconceptions: [
      'Confusing Dynamic Programming with Divide & Conquer: both break problems into subproblems, but **D&C solves independent subproblems top-down**, while **DP memoizes/tabulates overlapping subproblems**.',
    ],
    examTips: [
      'PDF FAQ: "Which design technique is used in Quick Sort?" → **Divide and Conquer**.',
      'PDF FAQ: "Which of the following is NOT a Divide & Conquer method?" → spot Greedy (Prim/Kruskal/Huffman) or DP (Floyd-Warshall/0-1 Knapsack) among options!',
    ],
    realWorldApplications: ['Fast GPU/HPC linear algebra (Strassen/Winograd), big-integer cryptography (Karatsuba), computational geometry & GIS (Closest Pair).'],
    connectionsToOtherTopics: ['Master Theorem (03-06)', 'Sorting & Binary Search (03-04)', 'FFT Polynomial Multiplication (03-22)'],
    pdfQuestionIds: ['ch03-q0392', 'ch03-q0393', 'ch03-q0394'],
  },

  // ==================== 03-13 ====================
  {
    subChapterId: '03-13',
    title: 'Greedy Algorithms: Greedy-Choice Property, Activity Selection, Huffman Coding & Job Sequencing',
    summaryIntro:
      'A Greedy algorithm builds a solution step-by-step by considering one input at a time and always making the locally optimal (best immediate) choice that stays feasible, without ever reconsidering past choices. It yields global optima whenever Greedy-Choice Property and Optimal Substructure hold.',
    definitions: [
      {
        term: 'Greedy Algorithm',
        englishDefinition:
          'An optimization paradigm that considers one input element at a time and commits to the locally optimal feasible choice at each stage, aiming to reach a globally optimal solution.',
        hinglishExplanation:
          'Har step par bina aage-peeche soche jo option abhi sabse best (maximum profit ya minimum cost) lage usko choose kar lena, aur ek baar choose karne ke baad decision kabhi change na karna.',
      },
      {
        term: 'Optimal Prefix Code (Huffman Coding)',
        englishDefinition:
          'A variable-length binary encoding where no codeword is a prefix of another codeword, constructed greedily via a Min-Heap to minimize expected total encoded bits `∑ f_i · d_i`.',
        hinglishExplanation:
          'Zyada frequency wale characters ko chhota binary code aur kam frequency wale ko lamba code dena (bina prefix confusion ke) — lossless data compression ka classic Greedy algorithm!',
      },
    ],
    detailedContent: `### Two Essential Conditions for Greedy Optimality
1. **Greedy-Choice Property:** A globally optimal solution can be arrived at by making a **locally optimal choice** (unlike DP, you don't need solutions to all subproblems first).
2. **Optimal Substructure:** An optimal solution to the whole problem contains optimal solutions to its remaining subproblem.

### How Greedy Works (Control Abstraction — Horowitz & Sahni)
In the Greedy Method, **one input is considered at a time** (ordered by a selection criterion like earliest finish time, minimum weight, or highest profit/weight ratio). If adding it preserves **feasibility**, include it in the solution set; otherwise reject it! *(Note: Greedy does NOT split the input stream into two halves — that is Divide & Conquer!)*

### Three Flagship Greedy Problems
1. **Activity Selection (Interval Scheduling):** Given \`n\` activities with \`(start, finish)\`, select the maximum number of mutually compatible activities.
   - **Optimal Greedy Rule:** Always pick the compatible activity with the **earliest finish time**! (Picking earliest start or shortest duration FAILS!).
   - **Time Complexity:** **O(n log n)** for sorting (or **O(n)** if already sorted by finish time).
2. **Huffman Coding (Lossless Compression):**
   - Repeatedly extract the **2 lowest-frequency nodes** from a **Min-Heap**, merge them into an internal node of weight \`f1 + f2\`, and re-insert until 1 tree remains.
   - **Time Complexity:** **O(n log n)** using Binary Min-Heap (or **O(n)** if frequencies are already sorted using 2 Queues!).
   - Yields a **Full Binary Tree** with \`n\` leaves and \`n - 1\` internal nodes (total \`2n - 1\` nodes).
3. **Job Sequencing with Deadlines:** Each job takes 1 unit time with profit \`p_i\` and deadline \`d_i\`. Sort by **decreasing profit**, and schedule each job in the **latest available free slot \`≤ d_i\`** → **O(n²)** naive or **O(n log n)** with Disjoint Set Union.

### When Greedy Fails!
- **0/1 Knapsack:** Highest \`p/w\` ratio can leave wasted capacity (needs DP).
- **General Coin Change:** For coins \`{1, 3, 4}\` and target \`6\`, Greedy picks \`4 + 1 + 1\` (3 coins) whereas optimal DP picks \`3 + 3\` (2 coins)!
- **Shortest Path with Negative Edge Weights:** Dijkstra’s Greedy fails (needs Bellman-Ford DP).`,
    keyPoints: [
      'Greedy considers **one input at a time** for feasibility — it does NOT divide input into two streams (that is D&C).',
      'Activity Selection optimal rule = **Earliest Finish Time** (`O(n log n)`).',
      'Huffman Coding uses a **Min-Heap** (`O(n log n)`) to produce an **optimal prefix-free binary code**.',
      'Classic Greedy successes: Fractional Knapsack, Activity Selection, Huffman, Prim’s, Kruskal’s, Dijkstra’s (non-negative), Job Sequencing.',
      'Classic Greedy failures: **0/1 Knapsack**, General Coin Change, Longest Path, TSP, Negative-weight Shortest Path.',
    ],
    workedExamples: [
      {
        title: 'Huffman Code Construction & Weighted Path Length',
        problem: 'Build a Huffman tree for symbols with frequencies: `A: 5, B: 9, C: 12, D: 13, E: 16, F: 45`. Find total encoded bits.',
        steps: [
          'Merge two smallest `A(5) + B(9) = 14`. Remaining: `{12, 13, 14, 16, 45}`.',
          'Merge `C(12) + D(13) = 25`. Remaining: `{14, 16, 25, 45}`.',
          'Merge `14 + E(16) = 30`. Remaining: `{25, 30, 45}`.',
          'Merge `25 + 30 = 55`. Remaining: `{45, 55}`.',
          'Merge `F(45) + 55 = 100` (Root).',
          'Code lengths: F=1, C=3, D=3, E=3, A=4, B=4. Total bits = `45(1) + 12(3) + 13(3) + 16(3) + 5(4) + 9(4) = 45 + 36 + 39 + 48 + 20 + 36 = 224` bits (equals sum of internal nodes `14+25+30+55+100 = 224`!).',
        ],
        finalAnswer: 'Total encoded bits = **224** (average 2.24 bits/symbol vs 3 bits fixed-length).',
      },
    ],
    commonMisconceptions: [
      'Thinking Activity Selection should pick the *shortest duration* or *earliest start* activity — BOTH fail on simple counterexamples! Only **earliest finish time** is always optimal.',
    ],
    examTips: [
      'PDF FAQ: "Statement I: In greedy method the input stream is divided into two parts (FALSE — that’s D&C!). Statement II: In greedy method, one input is considered at a time for feasibility (TRUE!)."',
      'Shortcut for Huffman total bits: Simply **sum all internal node weights** created during merging!',
    ],
    realWorldApplications: ['ZIP/GZIP/JPEG/MP3 compression (Huffman coding), CPU interval scheduling, network routing (Dijkstra/OSPF).'],
    connectionsToOtherTopics: ['Fractional Knapsack (03-14)', 'MST: Prim & Kruskal (03-15)', 'Dijkstra’s (03-16)'],
    pdfQuestionIds: ['ch03-q0395', 'ch03-q0396'],
  },

  // ==================== 03-14 ====================
  {
    subChapterId: '03-14',
    title: 'Knapsack Problem: Fractional Knapsack (Greedy) vs 0/1 Knapsack (Dynamic Programming)',
    summaryIntro:
      'The Knapsack Problem maximizes total profit of items packed into a knapsack of weight capacity M. Allowing fractional items makes it solvable greedily in O(n log n), whereas forcing whole items (0/1 Knapsack) breaks Greedy and requires O(nM) Dynamic Programming.',
    definitions: [
      {
        term: 'Fractional Knapsack Problem',
        englishDefinition:
          'An optimization problem where items `(p_i, w_i)` may be broken into fractions `0 ≤ x_i ≤ 1` to maximize `∑ p_i·x_i` subject to `∑ w_i·x_i ≤ M`; solved optimally by Greedy sorting on `p_i / w_i`.',
        hinglishExplanation:
          'Jisme item ko tod kar aadha/fraction bhi bag mein bhar sakte hain (jaise chawal ya sona) — sabse zyada profit-per-kg (`p_i / w_i`) wale item ko pehle bharo, Greedy hamesha optimal answer deta hai!',
      },
      {
        term: '0/1 Knapsack Problem',
        englishDefinition:
          'An optimization problem where each item must either be taken completely (`x_i = 1`) or left behind (`x_i = 0`); solved via Dynamic Programming in `O(n · M)` pseudo-polynomial time (NP-Complete in decision form).',
        hinglishExplanation:
          'Jisme item ko tod nahi sakte (ya toh poora lo = 1, ya mat lo = 0, jaise laptop ya TV) — yahan Greedy fail ho jata hai aur Dynamic Programming lagti hai.',
      },
    ],
    detailedContent: `### 1. Fractional Knapsack (Greedy — O(n log n))
**Algorithm:**
1. Compute profit-to-weight density **\`r_i = p_i / w_i\`** for every item \`i = 1..n\`.
2. Sort all items in **descending order of \`p_i / w_i\`** (**O(n log n)**).
3. Greedily pack entire items while \`w_i ≤ remaining_capacity\`.
4. For the first item exceeding remaining capacity \`rem\`, take fraction \`x_i = rem / w_i\` and add \`p_i × (rem / w_i)\`, then stop!
- **Why Sorting by Max Profit Alone or Min Weight Alone Fails:** Max profit might consume huge weight; min weight might yield tiny profit. Only **\`p_i / w_i\`** guarantees optimality!

### 2. 0/1 Knapsack (Dynamic Programming — O(nM))
**Counterexample showing Greedy fails:** \`M = 50\`, items \`(p, w) = {(60, 10), (100, 20), (120, 30)}\` with ratios \`6, 5, 4\`. Greedy takes item 1 + item 2 = weight 30, profit **160** (cannot fit item 3!). Optimal 0/1 takes item 2 + item 3 = weight 50, profit **220**!
**DP Recurrence:** Let \`K[i][w]\` = maximum profit using first \`i\` items with capacity \`w\`:
- Base case: \`K[0][w] = 0\` and \`K[i][0] = 0\`.
- If \`w_i > w\`: \`K[i][w] = K[i-1][w]\` (item too heavy, skip).
- Else: **\`K[i][w] = max(K[i-1][w], p_i + K[i-1][w - w_i])\`** (max of exclude vs include).
- **Time Complexity:** **O(n · M)** — this is **pseudo-polynomial** (exponential in the bit-length \`log2 M\` of \`M\`!). Space can be optimized from \`O(nM)\` to **O(M)** using a 1D array updated right-to-left.`,
    keyPoints: [
      'Fractional Knapsack is solved most efficiently by **Greedy Method** (sort by descending `p_i / w_i`) in **`O(n log n)`**.',
      '0/1 Knapsack CANNOT be solved optimally by Greedy; it is solved by **Dynamic Programming** in **`O(nM)`** pseudo-polynomial time (or Branch & Bound / Backtracking).',
      'Decision version of 0/1 Knapsack is **NP-Complete**.',
      'In Fractional Knapsack, at most **one** item is ever taken as a proper fraction (`0 < x_i < 1`).',
    ],
    formulas: [
      {
        name: '0/1 Knapsack Dynamic Programming Recurrence',
        formula: 'K[i][w] = max( K[i-1][w],  p_i + K[i-1][w - w_i] )   for w ≥ w_i',
        variables: 'i = item index (1..n), w = current capacity (0..M)',
        derivationOrNote: 'Time = O(nM), Space = O(nM) (reducible to O(M) with 1D reverse loop).',
      },
    ],
    tables: [
      {
        title: 'Fractional Knapsack vs 0/1 Knapsack',
        headers: ['Feature', 'Fractional Knapsack', '0/1 Knapsack'],
        rows: [
          ['Item Divisibility', 'Divisible (`0 ≤ x_i ≤ 1`)', 'Indivisible (`x_i ∈ {0, 1}`)'],
          ['Optimal Paradigm', 'Greedy Algorithm', 'Dynamic Programming (or Branch & Bound)'],
          ['Time Complexity', 'O(n log n)', 'O(n · M) pseudo-polynomial'],
          ['Complexity Class', 'P (Polynomial)', 'NP-Complete (decision version)'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Fractional Knapsack Exact Calculation (Original PDF Question `ch03-q0398`)',
        problem: 'Consider the fractional knapsack instance: `n = 4`, profits `(p1, p2, p3, p4) = (10, 10, 12, 18)`, weights `(w1, w2, w3, w4) = (2, 4, 6, 9)`, and capacity `M = 15`. Find the maximum profit.',
        steps: [
          'Compute profit/weight ratios `p_i / w_i`: Item 1 = `10/2 = 5.0`, Item 2 = `10/4 = 2.5`, Item 3 = `12/6 = 2.0`, Item 4 = `18/9 = 2.0`.',
          'Sort by descending ratio: Item 1 (5.0) → Item 2 (2.5) → Item 3 (2.0) / Item 4 (2.0).',
          'Pack Item 1 completely: `w = 2`, profit = `10`, remaining capacity = `15 - 2 = 13`.',
          'Pack Item 2 completely: `w = 4`, profit = `10 + 10 = 20`, remaining capacity = `13 - 4 = 9`.',
          'Pack Item 4 completely (`w = 9`, ratio 2.0) — OR Item 3 (`w = 6`, profit 12) + `3/9` of Item 4 (profit 6) = `18` either way! Remaining capacity = `9 - 9 = 0`.',
          'Total Maximum Profit = `10 + 10 + 18 = 38`.',
        ],
        finalAnswer: 'Maximum Profit = **38** (at full capacity 15).',
      },
    ],
    commonMisconceptions: [
      'Thinking `O(nM)` means 0/1 Knapsack is in class **P** — FALSE! Because `M` is an integer encoded in `b = log2 M` bits, `M = 2^b`, so `O(nM)` is exponential in input bit-size (pseudo-polynomial)!',
    ],
    examTips: [
      'PDF FAQ: "Fractional knapsack is solved most efficiently by ___" → **Greedy Algorithm** (`O(n log n)`).',
      'Always compute the `p_i / w_i` table first — never sort directly by `p_i` or `w_i`!',
    ],
    realWorldApplications: ['Cargo/container loading, cloud VM resource allocation, capital budgeting & portfolio selection.'],
    connectionsToOtherTopics: ['Greedy Algorithms (03-13)', 'Dynamic Programming (03-17)', 'NP-Completeness (03-24)'],
    pdfQuestionIds: ['ch03-q0397', 'ch03-q0398'],
  },
];

const topicsPart3 = [
  // ==================== 03-15 ====================
  {
    subChapterId: '03-15',
    title: 'Minimum Spanning Trees (MST): Properties, Cayley Counting, Prim’s & Kruskal’s Algorithms',
    summaryIntro:
      'A Spanning Tree connects all V vertices of a connected undirected graph using exactly V - 1 edges without cycles. Prim’s and Kruskal’s Greedy algorithms find a Minimum Cost Spanning Tree (MST), governed by the Cut Property and Cycle Property.',
    definitions: [
      {
        term: 'Spanning Tree & Minimum Spanning Tree (MST)',
        englishDefinition:
          'A Spanning Tree of a connected undirected graph `G = (V, E)` is a connected acyclic subgraph containing all `|V|` vertices and exactly `|V| - 1` edges. An MST is a spanning tree with minimum total edge weight.',
        hinglishExplanation:
          'Graph ke saare `V` vertices ko jodne wala bina cycle ka network jisme exact `V - 1` edges hon; aur agar un edges ka total weight sabse kam ho toh use Minimum Spanning Tree (MST) kehte hain.',
      },
      {
        term: 'Cut Property & Cycle Property',
        englishDefinition:
          '**Cut Property:** The minimum-weight edge crossing any cut of `G` belongs to some MST (always in MST if weights are distinct). **Cycle Property:** The strictly heaviest edge in any cycle of `G` NEVER belongs to any MST.',
        hinglishExplanation:
          'Graph ko do hisson mein baanto toh unhe jodne wala sabse sasta edge MST mein aayega (Cut Property), aur kisi bhi cycle ka sabse mehenga edge (`E_max`) MST mein KABHI nahi aayega (Cycle Property)!',
      },
    ],
    detailedContent: `### Essential Properties & Counting Spanning Trees
1. Every spanning tree of a connected graph with \`n\` vertices has **exactly \`n - 1\` edges** (removing any edge disconnects it; adding any edge creates a unique cycle!).
2. **Uniqueness:** If all edge weights are **distinct**, the MST is **unique**. (If duplicate weights exist, multiple MSTs with the same minimum cost may exist.)
3. **Global Min/Max Edge Rules (Distinct Weights — PDF Question \`ch03-q0409\`!):**
   - \`E_min\` (globally lightest edge) is **ALWAYS** present in the MST.
   - \`E_max\` (globally heaviest edge) is **NEVER** in the MST if it lies on any cycle (it can only be in the MST if it is a **bridge / cut-edge**!).
4. **Counting Total Spanning Trees (High-Frequency PDF Formulas!):**
   - **Complete Graph \`K_n\` (Cayley’s Formula):** **\`n^(n - 2)\`** spanning trees! (e.g., \`K_3 → 3\`, **\`K_4 → 4² = 16\`**, \`K_5 → 5³ = 125\`).
   - **Complete Bipartite Graph \`K_(m, n)\`:** **\`m^(n - 1) × n^(m - 1)\`**! (e.g., **\`K_(2,2) → 2¹ × 2¹ = 4\`**, \`K_(3,3) → 3² × 3² = 81\`).
   - **Cycle Graph \`C_n\`:** **\`n\`** spanning trees (remove any 1 of \`n\` edges).
   - **General Graph:** **Kirchhoff’s Matrix-Tree Theorem** (cofactor of the Laplacian Matrix \`L = D - A\`).

### Prim’s Algorithm vs Kruskal’s Algorithm (Both Greedy!)
#### 1. Prim’s Algorithm (Vertex-Growing)
- Starts from an arbitrary root vertex \`r\` and maintains a **single growing connected tree**.
- At each step, adds the **minimum-weight edge** connecting a vertex *inside* the tree to a vertex *outside* the tree (uses a **Min-Heap / Priority Queue**).
- **Time Complexity:** **O(V²)** with Adjacency Matrix (best for dense graphs); **O((V + E) log V) = O(E log V)** with Binary Heap + Adj List; **O(E + V log V)** with Fibonacci Heap.

#### 2. Kruskal’s Algorithm (Edge-Sorting + Union-Find)
- Sorts ALL edges in **non-decreasing order of weight** (\`O(E log E)\`).
- Iterates through sorted edges: adds edge \`(u, v)\` to the MST forest **if and only if \`Find(u) ≠ Find(v)\`** (does NOT form a cycle!), then calls \`Union(u, v)\`. Stops after adding \`V - 1\` edges.
- **Time Complexity:** **O(E log E)** = **O(E log V)** (dominated by sorting edges; Disjoint Set Union ops take \`O(E α(V))\`). Best for **sparse graphs** (and works on disconnected graphs to find a Minimum Spanning Forest!).
- *(Note: Both Prim’s and Kruskal’s work properly even with **negative edge weights**!)*`,
    keyPoints: [
      'A spanning tree of a connected graph with `n` vertices ALWAYS has exactly **`n - 1`** edges and zero cycles.',
      'Spanning tree counts: **`K_n = n^(n-2)`** (`K_4 = 16`); **`K_(m,n) = m^(n-1)·n^(m-1)`** (`K_(2,2) = 4`).',
      'Both **Prim’s** and **Kruskal’s** are **Greedy** algorithms and work even with **negative edge weights**.',
      'Prim’s grows a **single connected tree** using a **Priority Queue** (`O(E log V)` / `O(V²)`); Kruskal’s grows a **forest** by sorting edges and checking cycles with **Union-Find (DSU)** (`O(E log E)`).',
      'With distinct edge weights, the MST is **unique**, `E_min` is ALWAYS in the MST, and any cycle’s heaviest edge is NEVER in the MST.',
    ],
    formulas: [
      {
        name: 'Spanning Tree Counting Formulas (Cayley & Bipartite)',
        formula: 'T(K_n) = n^(n - 2)   |   T(K_{m,n}) = m^(n - 1) · n^(m - 1)',
        variables: 'n = vertices in complete graph; m, n = partition sizes in complete bipartite graph',
        derivationOrNote: 'For any general graph, T(G) = any cofactor of the Laplacian matrix (Degree Matrix - Adjacency Matrix).',
        example: 'K_4 has 4^(4-2) = 16 spanning trees; K_{2,2} (which is also cycle C_4) has 2^1 × 2^1 = 4 spanning trees.',
      },
    ],
    tables: [
      {
        title: 'Prim’s Algorithm vs Kruskal’s Algorithm',
        headers: ['Feature', 'Prim’s Algorithm', 'Kruskal’s Algorithm'],
        rows: [
          ['Paradigm', 'Greedy (Cut Property)', 'Greedy (Cut/Cycle Property)'],
          ['Growth Strategy', 'Single connected tree from root', 'Forest of trees merged via lightest edges'],
          ['Key Data Structure', 'Min-Heap / Priority Queue', 'Sorting + Disjoint Set Union (Union-Find)'],
          ['Time Complexity', 'O(V²) matrix; O(E log V) binary heap', 'O(E log E) = O(E log V)'],
          ['Best Suited For', 'Dense Graphs', 'Sparse Graphs'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking MST algorithms fail on negative edge weights — FALSE! Unlike Dijkstra’s shortest path, BOTH Prim’s and Kruskal’s handle negative weights flawlessly.',
      'Assuming a Shortest-Path Tree (from Dijkstra) is the same as an MST — FALSE! MST minimizes *sum of all tree edges*, whereas SPT minimizes *root-to-each-vertex distance*.',
    ],
    examTips: [
      'PDF FAQ: "Spanning trees in `K_4` and `K_(2,2)` respectively" → **`16` and `4`**.',
      'PDF FAQ: "Number of edges in spanning tree of `N` vertices" → **`N - 1`**.',
      'In Kruskal’s edge-order MCQs, reject any edge sequence that either picks a heavier edge before an available lighter non-cycle edge, OR introduces a cycle!',
    ],
    realWorldApplications: ['Laying minimum-cost fiber-optic/power/water networks, Ethernet Spanning Tree Protocol (STP), single-linkage hierarchical clustering.'],
    connectionsToOtherTopics: ['Greedy Algorithms (03-13)', 'Disjoint Set Union (03-08)', 'Dijkstra’s Algorithm (03-16)'],
    pdfQuestionIds: ['ch03-q0399', 'ch03-q0400', 'ch03-q0401', 'ch03-q0402', 'ch03-q0403', 'ch03-q0404', 'ch03-q0405', 'ch03-q0406', 'ch03-q0407', 'ch03-q0408', 'ch03-q0409', 'ch03-q0410', 'ch03-q0411', 'ch03-q0412'],
  },

  // ==================== 03-16 ====================
  {
    subChapterId: '03-16',
    title: 'Single-Source Shortest Paths: Dijkstra’s, Bellman-Ford, Uniform-Cost & Multistage Graphs',
    summaryIntro:
      'Single-Source Shortest Path (SSSP) finds the minimum-weight path from a source vertex s to every other vertex. Dijkstra’s Greedy algorithm solves non-negative graphs rapidly via a Priority Queue, while Bellman-Ford uses Dynamic Programming to handle negative weights and detect negative cycles.',
    definitions: [
      {
        term: 'Edge Relaxation',
        englishDefinition:
          'The fundamental shortest-path step on edge `(u, v)` of weight `w`: if `dist[u] + w < dist[v]`, update `dist[v] = dist[u] + w` and set `parent[v] = u`.',
        hinglishExplanation:
          'Check karna ki kya `u` se hokar `v` tak jaane ka rasta current distance se sasta pad raha hai — agar haan, toh `dist[v]` update kar do!',
      },
      {
        term: 'Dijkstra’s Algorithm',
        englishDefinition:
          'A **Greedy** SSSP algorithm for graphs with **non-negative edge weights (`w ≥ 0`)** that repeatedly extracts the unvisited vertex with smallest tentative distance from a Min-Priority Queue and relaxes its outgoing edges.',
        hinglishExplanation:
          'Har step par abhi tak ka sabse nazdeeki unvisited vertex (Min-Heap se) finalize karo aur uske neighbors ka distance relax karo — yeh **sirf non-negative weights** par hi guaranteed sahi chalta hai!',
      },
      {
        term: 'Bellman-Ford Algorithm',
        englishDefinition:
          'A **Dynamic Programming** SSSP algorithm that relaxes ALL `|E|` edges exactly `|V| - 1` times in `O(V · E)` time, handling negative edge weights and detecting negative-weight cycles on a `|V|`-th check.',
        hinglishExplanation:
          'Saare edges ko `V - 1` baar relax karta hai (kyunki bina cycle ke kisi bhi shortest path mein max `V - 1` edges ho sakte hain); negative edges handle karta hai aur `V`-th round mein bhi distance ghate toh **negative cycle** pakad leta hai!',
      },
    ],
    detailedContent: `### 1. Dijkstra’s Algorithm (Greedy — Non-Negative Weights Only!)
- **Data Structure:** Most commonly implemented using a **Priority Queue (Min-Heap)** (or Fibonacci Heap for theoretical best).
- **Time Complexity:**
  - Unsorted Array / Matrix: **O(V²)**
  - Binary Min-Heap + Adj List: **O((V + E) log V)**
  - Fibonacci Heap + Adj List: **O(E + V log V)**
- **Why Dijkstra Fails on Negative Edges:** Once a vertex \`u\` is popped from the Min-Heap, Dijkstra permanently locks \`dist[u]\`, assuming no future path through an unvisited vertex can shorten it. A negative edge downstream can invalidate that locked distance!
- **Uniform-Cost Search (AI Graph Search):** Essentially Dijkstra’s algorithm expanding the frontier node \`n\` with the **lowest path cost \`g(n)\`** from the start state!

### 2. Bellman-Ford Algorithm (Dynamic Programming — Negative Edges Allowed!)
- **Core Idea:** After \`k\` iterations of relaxing all edges, \`dist[v]\` holds the shortest path using at most \`k\` edges. Since any simple path has at most \`V - 1\` edges, **\`V - 1\` passes** find all shortest paths!
- **Negative Cycle Detection:** Run one extra (\`V\`-th) pass over all edges. If ANY edge \`(u, v)\` still satisfies \`dist[u] + w < dist[v]\`, then a **negative-weight cycle reachable from source \`s\`** exists (so shortest path is undefined / \`-∞\`)!
- **Time Complexity:** **O(V · E)** (for dense graphs \`E = O(V²)\`, becomes **O(V³)**).

### 3. Special Fast Cases (DAG & Multistage Graphs)
- **DAG Shortest Path:** Topologically sort vertices in \`O(V+E)\`, then relax outgoing edges in topological order → **O(V + E)** linear time (even with negative weights!).
- **Multistage Graphs:** Directed acyclic graphs partitioned into \`k\` disjoint stages where every edge goes strictly from stage \`i\` to stage \`i + 1\`. Solved via **Dynamic Programming** (Forward or Backward approach) in **O(V + E)** time!`,
    keyPoints: [
      'Dijkstra’s algorithm is **Greedy**, uses a **Priority Queue / Min-Heap**, runs in **`O((V+E) log V)`**, and **FAILS on negative edge weights**.',
      'Bellman-Ford is **Dynamic Programming**, runs in **`O(V·E)`** (`V - 1` passes over all `E` edges), handles **negative weights**, and detects **negative cycles**.',
      'Uniform-Cost Search expands the node `n` with the **lowest path cost `g(n)`**.',
      'Multistage Graph shortest path is solved via **Dynamic Programming** in `O(V + E)` (edges only connect stage `i` to stage `i+1`).',
      'Dijkstra solves SSSP (**Greedy**), while Floyd-Warshall solves APSP (**Dynamic Programming**).',
    ],
    tables: [
      {
        title: 'Comparison of Shortest Path Algorithms',
        headers: ['Algorithm', 'Problem Type', 'Paradigm', 'Negative Edges?', 'Time Complexity'],
        rows: [
          ['BFS', 'SSSP (Unweighted)', 'Queue / Level-Order', 'N/A (unit weights)', 'O(V + E)'],
          ['Dijkstra’s', 'SSSP (Weighted)', 'Greedy (Min-Heap)', 'No (fails!)', 'O((V+E) log V) / O(V²)'],
          ['Bellman-Ford', 'SSSP (Weighted)', 'Dynamic Programming', 'Yes (+ detects neg cycles)', 'O(V · E)'],
          ['DAG-Shortest-Path', 'SSSP (DAG)', 'Topological + DP', 'Yes', 'O(V + E)'],
          ['Floyd-Warshall', 'All-Pairs (APSP)', 'Dynamic Programming', 'Yes (no neg cycles)', 'O(V³)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking Dijkstra’s works as long as there are no negative *cycles* — FALSE! Even a **single negative edge** (without any negative cycle) can make Dijkstra return the wrong shortest path!',
      'Thinking Bellman-Ford can compute shortest paths *through* a negative cycle — NO, it only **detects and reports** that a negative cycle exists.',
    ],
    examTips: [
      'PDF FAQ: "Most commonly used data structure for implementing Dijkstra’s algorithm" → **Priority Queue (Min-Heap)**.',
      'PDF FAQ: "Bellman-Ford is an example of ___" → **Dynamic Programming**; "Dijkstra’s is based on ___" → **Greedy Method**.',
      'PDF FAQ: "Uniform-cost search expands node n with ___" → **lowest path cost `g(n)`**.',
    ],
    realWorldApplications: ['OSPF Internet routing (Dijkstra), RIP distance-vector routing (Bellman-Ford), GPS navigation, currency arbitrage detection (negative cycle via Bellman-Ford).'],
    connectionsToOtherTopics: ['Greedy vs Dynamic Programming (03-13, 03-17)', 'All-Pairs Shortest Paths: Floyd-Warshall (03-18)'],
    pdfQuestionIds: ['ch03-q0413', 'ch03-q0414', 'ch03-q0415', 'ch03-q0416', 'ch03-q0417', 'ch03-q0418', 'ch03-q0419', 'ch03-q0420', 'ch03-q0421'],
  },

  // ==================== 03-17 ====================
  {
    subChapterId: '03-17',
    title: 'Dynamic Programming: Principles, Memoization vs Tabulation, LCS, Matrix Chain & Optimal BST',
    summaryIntro:
      'Dynamic Programming (DP) solves complex optimization problems exhibiting both Optimal Substructure and Overlapping Subproblems by storing solutions to each subproblem once instead of recomputing them exponentially many times.',
    definitions: [
      {
        term: 'Dynamic Programming (DP)',
        englishDefinition:
          'An algorithmic paradigm introduced by Richard Bellman that solves problems possessing **Optimal Substructure** and **Overlapping Subproblems** by caching subproblem results via Top-Down Memoization or Bottom-Up Tabulation.',
        hinglishExplanation:
          'Badi problem ke chhote subproblems baar-baar repeat (overlap) hote hain — DP unka answer ek table mein save kar leta hai taaki har subproblem sirf EK baar solve ho, jisse exponential time polynomial ban jata hai!',
      },
      {
        term: 'Optimal Substructure & Overlapping Subproblems',
        englishDefinition:
          '**Optimal Substructure:** An optimal solution to a problem incorporates optimal solutions to its subproblems (Bellman’s Principle of Optimality). **Overlapping Subproblems:** The recursive decomposition revisits the exact same subproblems repeatedly.',
        hinglishExplanation:
          'Optimal Substructure = badi problem ka best answer chhote subproblems ke best answers se banta hai (jaise OBST aur LCS); Overlapping Subproblems = wahi chhote subproblems baar-baar call hote hain (jaise `fib(3)`).',
      },
    ],
    detailedContent: `### The Four Standard Steps to Develop a DP Algorithm (CLRS — Directly Tested in PDF!)
1. **S1:** **Characterize the structure** of an optimal solution.
2. **S2:** **Recursively define the value** of an optimal solution.
3. **S3:** **Compute the value** of an optimal solution (typically **bottom-up** in a table).
4. **S4:** **Construct an optimal solution** from the computed information (backtracking through parent/choice pointers).

### Memoization (Top-Down) vs Tabulation (Bottom-Up)
- **Memoization (Top-Down):** Start from the main problem \`solve(n)\`, recurse down, and store computed results in a lookup table/hash map. Only computes *needed* subproblems, but incurs recursion call-stack overhead.
- **Tabulation (Bottom-Up):** Fill a DP table iteratively starting from smallest base cases up to \`dp[n]\`. Zero recursion overhead, cache-friendly, and easily allows space optimization (e.g., rolling 1D rows).

### Four Pillar DP Problems & Their Exact Complexities
1. **Longest Common Subsequence (LCS):** Given strings \`X[1..m]\` and \`Y[1..n]\`:
   - If \`X[i] == Y[j]\`: \`L[i][j] = 1 + L[i-1][j-1]\`
   - Else: \`L[i][j] = max(L[i-1][j], L[i][j-1])\`
   - **Time:** **O(m · n)** (for equal size \`n\`: **O(n²)**); **Space:** \`O(m · n)\` (or \`O(min(m, n))\` for length only).
2. **Matrix Chain Multiplication (MCM):** Find parenthesization of \`n\` matrices \`A_1 × A_2 × ... × A_n\` (dimensions \`p_(i-1) × p_i\`) minimizing scalar multiplications:
   - \`m[i][j] = min_{i ≤ k < j} ( m[i][k] + m[k+1][j] + p_(i-1)·p_k·p_j )\`
   - **Time:** **O(n³)**; **Space:** **O(n²)**. (Total ways to parenthesize = Catalan number \`C_(n-1)\`!).
3. **Optimal Binary Search Tree (OBST):** Given sorted keys \`k_1 < ... < k_n\` with search probabilities \`p_i\`, build a BST minimizing expected search cost. Relies crucially on **Optimal Substructure** (both left and right subtrees of an OBST must themselves be OBSTs!).
   - **Time:** **O(n³)** standard DP (Knuth optimization reduces to \`O(n²)\`); **Space:** **O(n²)**.
4. **Coin Change (Minimum Coins / Number of Ways):** Given coin denominations \`C[1..k]\` and target \`V\`: \`dp[v] = 1 + min_{c ≤ v} dp[v - c]\` → **O(k · V)** time, **O(V)** space.`,
    keyPoints: [
      'Two hallmarks of Dynamic Programming: **Optimal Substructure** + **Overlapping Subproblems**.',
      'Optimal Binary Search Tree (OBST) crucially relies on the **Optimal Substructure** property (Principle of Optimality).',
      'CLRS 4 DP steps in exact order: (1) Characterize structure → (2) Recursively define value → (3) Compute value bottom-up → (4) Construct optimal solution.',
      'Complexities: **LCS = `O(mn)`**, **Matrix Chain Multiplication = `O(n³)`**, **Optimal BST = `O(n³)`**, **0/1 Knapsack = `O(nW)`**, **Fibonacci DP = `O(n)`**.',
    ],
    formulas: [
      {
        name: 'LCS & Matrix Chain Multiplication Recurrences',
        formula: 'LCS: L[i][j] = (X[i]==Y[j]) ? 1 + L[i-1][j-1] : max(L[i-1][j], L[i][j-1])',
        variables: 'i ∈ [1..m], j ∈ [1..n]',
        derivationOrNote: 'Time = O(mn). For MCM: m[i][j] = min_{i≤k<j} { m[i][k] + m[k+1][j] + p_{i-1}·p_k·p_j } in O(n³).',
        example: 'LCS("AGGTAB", "GXTXAYB") = "GTAB" of length 4.',
      },
    ],
    tables: [
      {
        title: 'Divide & Conquer vs Greedy vs Dynamic Programming',
        headers: ['Aspect', 'Divide & Conquer', 'Greedy', 'Dynamic Programming'],
        rows: [
          ['Subproblem Overlap', 'Disjoint / Independent', 'Single subproblem left', 'Overlapping subproblems'],
          ['Optimal Substructure', 'Not required (not always opt.)', 'Required + Greedy Choice', 'Required (Principle of Optimality)'],
          ['Decision Making', 'Solve all & combine', 'Local best choice once', 'Evaluates all choices & caches best'],
          ['Examples', 'Merge Sort, Quick Sort', 'Fractional Knapsack, Prim, Huffman', '0/1 Knapsack, LCS, MCM, OBST, Floyd'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking Longest *Simple* Path in a general graph satisfies Optimal Substructure — FALSE! Unlike Shortest Path, Longest Simple Path violates optimal substructure because subpaths cannot share vertices.',
    ],
    examTips: [
      'PDF FAQ: "Dynamic programming solves problems with ___" → **Optimal Substructure and Overlapping Subproblems**.',
      'PDF FAQ: "Which DP property is particularly useful for Optimal BST?" → **Optimal Substructure**.',
      'PDF FAQ: Memorize the exact CLRS 4-step order: **Characterize → Recursively define → Compute value → Construct solution**.',
    ],
    realWorldApplications: ['Git diff / DNA bioinformatics alignment (LCS/Edit Distance), SQL join-order optimization (MCM-style DP), speech recognition (Viterbi DP).'],
    connectionsToOtherTopics: ['0/1 Knapsack (03-14)', 'Bellman-Ford (03-16)', 'Floyd-Warshall (03-18)'],
    pdfQuestionIds: ['ch03-q0422', 'ch03-q0423', 'ch03-q0424'],
  },

  // ==================== 03-18 ====================
  {
    subChapterId: '03-18',
    title: 'All-Pairs Shortest Paths: Floyd-Warshall Algorithm & Warshall’s Transitive Closure',
    summaryIntro:
      'All-Pairs Shortest Paths (APSP) computes the shortest distance between every pair of vertices (i, j) in a weighted directed graph. Floyd-Warshall solves APSP via Dynamic Programming in O(V³) time, while Warshall’s Boolean variant computes Transitive Closure.',
    definitions: [
      {
        term: 'Floyd-Warshall Algorithm',
        englishDefinition:
          'A **Dynamic Programming** algorithm that computes shortest paths between all pairs of vertices in a weighted directed graph (allowing negative edges, provided no negative cycles exist) in `O(V³)` time and `O(V²)` space.',
        hinglishExplanation:
          'Har intermediate vertex `k` (`1` se `V` tak) ko ek-ek karke allow karte hue check karna ki kya `i → k → j` ka rasta direct `i → j` se chhota hai — 3 nested loops mein `O(V³)` time lagta hai.',
      },
      {
        term: 'Warshall’s Algorithm (Transitive Closure)',
        englishDefinition:
          'A Boolean Dynamic Programming algorithm running in `O(V³)` that determines reachability (`T[i][j] = 1` iff a directed path exists from `i` to `j`) using logical OR and AND.',
        hinglishExplanation:
          'Sirf yeh pata lagana ki kya vertex `i` se vertex `j` tak koi bhi path exist karta hai (True/False) — `min` ki jagah `OR (∨)` aur `+` ki jagah `AND (∧)` use hota hai!',
      },
    ],
    detailedContent: `### Floyd-Warshall DP Formulation
Let \`D^(k)[i][j]\` be the shortest path weight from vertex \`i\` to \`j\` using **only intermediate vertices from \`{1, 2, ..., k}\`**.
- **Base Case (\`k = 0\`):** \`D^(0)[i][j] = w(i, j)\` (0 if \`i == j\`, edge weight if edge exists, \`+∞\` otherwise).
- **DP Transition (for \`k = 1..V\`):**
  **\`D^(k)[i][j] = min( D^(k-1)[i][j],  D^(k-1)[i][k] + D^(k-1)[k][j] )\`**
- **Warshall’s Transitive Closure Transition:**
  **\`T^(k)[i][j] = T^(k-1)[i][j]  OR  ( T^(k-1)[i][k] AND T^(k-1)[k][j] )\`**

### Loop Order Trap & Negative Cycle Detection
- **CRITICAL:** The intermediate vertex loop **\`k\` MUST be the OUTERMOST loop**, followed by \`i\` and \`j\`! Putting \`k\` innermost breaks the DP invariant.
- **Negative Cycle Check:** After all \`V\` iterations complete, inspect the main diagonal \`D[i][i]\`. If **\`D[i][i] < 0\`** for ANY vertex \`i\`, the graph contains a **negative-weight cycle**!

### Comparing APSP Approaches (Dense vs Sparse)
- **Floyd-Warshall:** **O(V³)** time, **O(V²)** space — simple, handles negative edges, best for **Dense graphs**.
- **Repeated Dijkstra (V times):** **O(V · (V + E) log V)** (non-negative edges only) — faster for sparse graphs!
- **Johnson’s Algorithm (Reweighting + Bellman-Ford + V × Dijkstra):** **O(V² log V + V · E)** — handles negative edges AND beats Floyd-Warshall on **Sparse graphs**!`,
    keyPoints: [
      'Floyd-Warshall uses **Dynamic Programming** to solve **All-Pairs Shortest Paths** in **`O(V³)`** time and **`O(V²)`** space.',
      'Warshall’s algorithm computes the **Transitive Closure (Path Matrix)** in **`O(V³)`** using Boolean `OR` / `AND`.',
      'Floyd-Warshall handles **negative edge weights** (as long as there is no negative cycle) and detects negative cycles via **`D[i][i] < 0`**.',
      'The `k` (intermediate vertex) loop MUST be the **outermost** loop.',
      'For sparse graphs with negative weights, **Johnson’s Algorithm** achieves `O(V² log V + VE)`.',
    ],
    formulas: [
      {
        name: 'Floyd-Warshall & Warshall Recurrences',
        formula: 'D^(k)[i][j] = min(D^(k-1)[i][j], D^(k-1)[i][k] + D^(k-1)[k][j])   |   T^(k)[i][j] = T^(k-1)[i][j] ∨ (T^(k-1)[i][k] ∧ T^(k-1)[k][j])',
        variables: 'k, i, j ∈ {1..V}',
        derivationOrNote: 'Three nested loops over V vertices yield exact Θ(V³) time complexity.',
      },
    ],
    codeSnippets: [
      {
        title: 'Floyd-Warshall All-Pairs Shortest Path in C',
        language: 'c',
        code: `#define INF 1000000
void floydWarshall(int V, int dist[][10]) {
    for (int k = 0; k < V; k++)          // Intermediate vertex MUST be outer!
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (dist[i][k] + dist[k][j] < dist[i][j])
                    dist[i][j] = dist[i][k] + dist[k][j];
}`,
        output: 'Updates dist[i][j] in-place to shortest path weights for all pairs in O(V³) time.',
        explanation: 'Runs 3 nested loops (`k`, `i`, `j`) over `V` vertices; handles negative edge weights cleanly.',
      },
    ],
    commonMisconceptions: [
      'Confusing Warshall’s Algorithm (Boolean reachability / Transitive Closure) with Floyd-Warshall (weighted shortest-path distances) — both are `O(V³)` DP, differing only in `(OR, AND)` vs `(min, +)`.',
    ],
    examTips: [
      'PDF FAQ: "Floyd-Warshall utilizes ___ to solve all-pairs shortest paths in ___ time" → **Dynamic Programming** in **`O(V³)`**.',
      'PDF FAQ: "Which algorithm solves the all-pairs shortest path problem?" → **Floyd-Warshall** (NOT Dijkstra/Prim/Kruskal!).',
    ],
    realWorldApplications: ['All-pairs distance matrices in logistics/routing, transitive closure of relations in databases & compilers, network latency tables.'],
    connectionsToOtherTopics: ['Dynamic Programming (03-17)', 'Dijkstra & Bellman-Ford (03-16)'],
    pdfQuestionIds: ['ch03-q0425', 'ch03-q0426', 'ch03-q0427', 'ch03-q0428', 'ch03-q0429'],
  },

  // ==================== 03-19 ====================
  {
    subChapterId: '03-19',
    title: 'Backtracking: State-Space Trees, Constraint Pruning, Graph Coloring & Sum of Subsets',
    summaryIntro:
      'Backtracking systematically explores a State-Space Tree via Depth-First Search (DFS), building partial solutions step-by-step and immediately pruning (abandoning) any branch the moment it violates an explicit or implicit constraint.',
    definitions: [
      {
        term: 'Backtracking',
        englishDefinition:
          'A systematic DFS-based algorithmic technique for finding all (or some) solutions to constraint-satisfaction problems by incrementally extending partial candidates and undoing ("backtracking") choices as soon as a bounding function proves no valid completion exists.',
        hinglishExplanation:
          'Ek-ek step aage badhkar solution banana aur jaise hi pata chale ki ye rasta constraint tod raha hai (dead end), wapas pichhle step par laut kar doosra option try karna — bina poora subtree check kiye prune kar dena!',
      },
      {
        term: 'Explicit vs Implicit Constraints',
        englishDefinition:
          '**Explicit constraints** restrict each solution variable `x_i` to a discrete domain (e.g., `x_i ∈ {0, 1}` or `{1..N}`), while **Implicit constraints** define valid relationships among variables (e.g., no two queens on the same diagonal).',
        hinglishExplanation:
          'Explicit constraint = har variable ki allowed values ka set; Implicit constraint = aapas ki shartein (jaise do adjacent vertices ka same color na hona).',
      },
    ],
    detailedContent: `### State-Space Tree Terminology (Horowitz & Sahni)
- **Live Node:** A generated node whose children have not all been explored yet.
- **E-Node (Expansion Node):** The live node currently being expanded.
- **Dead Node:** A node that is either fully explored OR killed early by a **Bounding Function** (pruned!).
- Backtracking traverses the State-Space Tree in **Depth-First Search (DFS)** order (using recursion / implicit Stack), keeping only the current root-to-node path in memory (**O(height)** space!).

### Classic Backtracking Problems
1. **N-Queens Problem:** Place \`N\` queens on an \`N × N\` board with no mutual attacks (\`O(N!)\` worst-case).
2. **Sum of Subsets:** Given positive weights \`w_1..w_n\` and target \`M\`, find all subsets summing to \`M\`. Bounding/pruning checks: prune if \`currentSum + w_k > M\` OR \`currentSum + remainingSum < M\`! Worst-case \`O(2^n)\`.
3. **M-Coloring of Graphs:** Color \`V\` vertices using at most \`m\` colors so no two adjacent vertices share a color. Worst-case \`O(m^V)\`.
4. **Hamiltonian Cycle:** Visit every vertex exactly once and return to start. Worst-case \`O(N!)\`.
5. **Sudoku Solver & Rat in a Maze.**

### What is NOT Backtracking? (Exact Original PDF Trap!)
**Tower of Hanoi** is **NOT** a backtracking algorithm! In Tower of Hanoi, every move is deterministic and optimal — there is never any trial-and-error, constraint violation, or undoing of a partial branch; it is pure **Recursion / Divide & Conquer**.`,
    keyPoints: [
      'Backtracking uses **Depth-First Search (DFS)** on a State-Space Tree with **Bounding Functions** to prune invalid subtrees early.',
      'Space complexity of Backtracking is **linear in tree depth `O(d)`** (much smaller than BFS Branch & Bound).',
      'Classic Backtracking problems: **N-Queens, Sum of Subsets, Graph M-Coloring, Hamiltonian Cycle, Sudoku, Maze**.',
      '**Tower of Hanoi** is **NOT** a backtracking algorithm (it is pure recursion without undo/pruning!).',
    ],
    diagrams: [
      {
        title: 'State-Space Tree Pruning in Sum of Subsets (Target M = 5, Set = {2, 3, 4})',
        caption: 'Branches exceeding M = 5 are pruned immediately (marked X).',
        ascii: `                  (sum = 0)
                 /         \\
           +2 (2)           skip (0)
           /    \\           /      \\
       +3 (5)*  skip (2)  +3 (3)   skip (0)
       [FOUND]   /    \\    /   \\
              +4(6)X  .. +4(7)X ..`,
      },
    ],
    commonMisconceptions: [
      'Thinking Backtracking improves worst-case asymptotic complexity from exponential to polynomial — FALSE! Worst-case stays exponential (e.g., `O(2^n)` or `O(N!)`), but pruning dramatically cuts average runtime.',
    ],
    examTips: [
      'PDF FAQ: "Which of the following is NOT a backtracking algorithm?" → **Tower of Hanoi**!',
    ],
    realWorldApplications: ['Constraint satisfaction solvers (SAT/CSP), Sudoku/crossword generators, regex engines with backtracking, compiler register coloring.'],
    connectionsToOtherTopics: ['Branch and Bound (03-20)', 'N-Queen Problem (03-21)', 'DFS (03-03)'],
    pdfQuestionIds: ['ch03-q0430'],
  },

  // ==================== 03-20 ====================
  {
    subChapterId: '03-20',
    title: 'Branch and Bound: FIFO, LIFO, Least-Cost Search & Travelling Salesman Problem (TSP)',
    summaryIntro:
      'Branch and Bound (B&B) solves combinatorial optimization problems (like TSP and 0/1 Knapsack) by maintaining all promising live partial paths, computing a lower/upper bound cost for each branch, and pruning any branch worse than the best complete solution found so far.',
    definitions: [
      {
        term: 'Branch and Bound (B&B)',
        englishDefinition:
          'A state-space search paradigm for optimization problems that **keeps track of all live partial candidate paths**, calculates an optimistic cost bound for each node, and prunes subtrees whose bound cannot beat the current best incumbent solution.',
        hinglishExplanation:
          'Optimization problems (jaise minimum-cost TSP tour) ke liye saare promising partial paths ko track rakhna, har path ka lower-bound cost nikalna, aur jo branch abhi tak ke best answer se mehengi ho usko wahi prune (band) kar dena!',
      },
      {
        term: 'Travelling Salesman Problem (TSP)',
        englishDefinition:
          'Given `n` cities and pairwise travel costs, find a minimum-cost Hamiltonian cycle visiting every city exactly once and returning to the origin city.',
        hinglishExplanation:
          'Har shehar ko sirf ek baar ghoom kar wapas shuru ke shehar tak aane ka sabse sasta (minimum total distance) tour nikalna — yeh classic NP-Hard optimization problem hai.',
      },
    ],
    detailedContent: `### Three Search Strategies in Branch and Bound
Unlike Backtracking (strictly DFS), Branch and Bound selects the next E-node from the live-node list using one of three strategies:
1. **FIFO Branch and Bound:** Live nodes stored in a **Queue** (Breadth-First exploration).
2. **LIFO Branch and Bound:** Live nodes stored in a **Stack** (Depth-First exploration).
3. **Least-Cost (LC) Branch and Bound:** Live nodes stored in a **Min-Heap / Priority Queue** ordered by estimated lower bound \`ĉ(x)\` — always expands the most promising node first (closely related to Best-First / A* search!).

### Solving TSP: Complexity & Reduced Cost Matrix
- **Brute Force:** Checks all \`(n - 1)!\` tours → **O(n!)** time.
- **Dynamic Programming (Held-Karp Algorithm):** \`dp[mask][last]\` computes optimal TSP in **\`O(n² · 2^n)\`** time and \`O(n · 2^n)\` space (exponential, yet drastically faster than \`n!\`!).
- **LC Branch & Bound with Reduced Cost Matrix:**
  1. **Row Reduction:** Subtract the minimum entry of each row from that row.
  2. **Column Reduction:** Subtract the minimum entry of each column from that column.
  3. **Lower Bound at Root:** \`LB = (sum of row minimums) + (sum of column minimums)\`.
  4. When branching from city \`i\` to \`j\`, set row \`i\` and column \`j\` and entry \`(j, start)\` to \`∞\`, re-reduce, and compute \`LB(child) = LB(parent) + Cost(i, j) + reductionCost\`. Prune whenever \`LB(child) ≥ bestTourCost\`!

### Backtracking vs Branch and Bound
- **Backtracking** is primarily for **Decision / Feasibility** problems (find any/all valid solutions), traverses via **DFS**, and stops only when constraint fails.
- **Branch and Bound** is strictly for **Optimization** problems (min/max objective), keeps track of **all partial candidate paths** (BFS / Priority Queue), and prunes using **cost bounds**.`,
    keyPoints: [
      'Branch and Bound **keeps track of all partial paths** that are candidates for further exploration using cost bounding functions.',
      'Three B&B variants: **FIFO (Queue)**, **LIFO (Stack)**, and **Least-Cost / LC-BB (Priority Queue / Min-Heap)**.',
      'TSP exact solutions: **Brute Force `O(n!)`**, **Held-Karp Dynamic Programming `O(n² · 2^n)`**, **Branch & Bound (exponential worst-case, fast in practice)**.',
      'TSP decision version is **NP-Complete**; TSP optimization version is **NP-Hard** (no known polynomial-time exact algorithm).',
    ],
    tables: [
      {
        title: 'Backtracking vs Branch and Bound',
        headers: ['Feature', 'Backtracking', 'Branch and Bound'],
        rows: [
          ['Primary Goal', 'Feasibility / Decision (all valid solutions)', 'Optimization (global minimum or maximum)'],
          ['Traversal Order', 'Strictly Depth-First Search (DFS)', 'BFS (FIFO), DFS (LIFO), or Best-First (LC Min-Heap)'],
          ['Pruning Criterion', 'Constraint violation (feasibility)', 'Bound worse than current best solution'],
          ['Memory Usage', 'O(depth) — low', 'Can be exponential (stores all live partial paths)'],
          ['Classic Examples', 'N-Queens, Sudoku, Graph Coloring', 'TSP, Job Assignment, 0/1 Knapsack Optimization'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking TSP can be solved in polynomial time using Dynamic Programming — FALSE! Held-Karp DP takes `O(n² 2^n)`, which is still **exponential time** (NOT polynomial!).',
    ],
    examTips: [
      'PDF FAQ: "Branch and Bound ___" → **Keeps track of all partial paths which can be candidates for further exploration**.',
      'PDF FAQ: "The Travelling Salesman Problem can be solved in ___" → **Exponential time** (`O(n² 2^n)` DP or `O(n!)` brute force — NOT polynomial time!).',
    ],
    realWorldApplications: ['Delivery route optimization (FedEx/UPS/Swiggy), PCB drill-hole routing, Integer Linear Programming (ILP) solvers (Gurobi/CPLEX).'],
    connectionsToOtherTopics: ['Backtracking (03-19)', 'NP-Completeness & TSP (03-24)'],
    pdfQuestionIds: ['ch03-q0431', 'ch03-q0432', 'ch03-q0433'],
  },

  // ==================== 03-21 ====================
  {
    subChapterId: '03-21',
    title: 'The N-Queen Problem: Constraint Modeling, Backtracking Algorithm & Solution Counts',
    summaryIntro:
      'The N-Queen Problem asks to place N chess queens on an N × N chessboard such that no two queens attack each other horizontally, vertically, or diagonally. It is the canonical textbook benchmark for Backtracking.',
    definitions: [
      {
        term: 'N-Queen Problem',
        englishDefinition:
          'A classic constraint-satisfaction problem requiring placement of `N` queens on an `N × N` chessboard (1 per row) such that no two queens share the same row, column, or diagonal.',
        hinglishExplanation:
          '`N × N` chess board par `N` queens ko aise rakhna ki koi bhi do queens ek hi row, column, ya diagonal mein na aayein (ek doosre ko maar na sakein) — 8-Queen puzzle iska sabse famous example hai!',
      },
    ],
    detailedContent: `### Mathematical Constraint Formulation
Represent a candidate placement as an \`N\`-tuple **\`x = (x_1, x_2, ..., x_N)\`**, where \`x_i ∈ {1..N}\` is the column of the queen placed in row \`i\`:
- **Explicit Constraint:** \`x_i ∈ {1, 2, ..., N}\` (automatically guarantees no two queens share a row!).
- **Implicit Constraints (for all \`i ≠ j\`):**
  1. **No same column:** **\`x_i ≠ x_j\`**
  2. **No same diagonal:** **\`|i - j| ≠ |x_i - x_j|\`** (equivalently: main diagonal \`row - col\` values are all distinct, and anti-diagonal \`row + col\` values are all distinct!).

### Solution Counts by Board Size \`N\` (Exam Must-Know!)
- \`N = 1\`: **1** solution (trivial)
- \`N = 2\` and \`N = 3\`: **0 solutions** (impossible!)
- **\`N = 4\`:** **2 distinct solutions** — \`(2, 4, 1, 3)\` and \`(3, 1, 4, 2)\` (mirror images → 1 fundamental solution).
- \`N = 5\`: **10** solutions
- \`N = 6\`: **4** solutions
- **\`N = 8\` (Eight Queens Puzzle):** **92 total distinct solutions**, reducing to **12 fundamental solutions** under rotation & reflection symmetry!

### Complexity & Fast O(1) Conflict Checking
- Naive search checks \`N^N\` placements; using permutation constraint checks \`N!\`; Backtracking prunes early with worst-case upper bound **O(N!)** and space **O(N)**.
- Maintaining 3 boolean arrays — \`col[c]\`, \`diag1[r - c + N]\`, and \`diag2[r + c]\` — checks queen safety in **O(1)** time per step!`,
    keyPoints: [
      'Two queens at `(r1, c1)` and `(r2, c2)` attack each other iff **`r1 == r2`** OR **`c1 == c2`** OR **`|r1 - r2| == |c1 - c2|`**.',
      'No solution exists for **`N = 2`** and **`N = 3`**.',
      '**4-Queens** has **2** solutions: `(2, 4, 1, 3)` and `(3, 1, 4, 2)`.',
      '**8-Queens** has **92 total solutions** (**12 fundamental** unique up to symmetry).',
      'Solved canonically via **Backtracking** in `O(N!)` worst-case time and `O(N)` space.',
    ],
    diagrams: [
      {
        title: 'Valid 4-Queens Solution (2, 4, 1, 3) on 4×4 Chessboard',
        caption: 'No two Queens (Q) share any row, column, or diagonal.',
        ascii: `    Col 1   Col 2   Col 3   Col 4
  +-------+-------+-------+-------+
R1|   .   |   Q   |   .   |   .   |  (1, 2)
  +-------+-------+-------+-------+
R2|   .   |   .   |   .   |   Q   |  (2, 4)
  +-------+-------+-------+-------+
R3|   Q   |   .   |   .   |   .   |  (3, 1)
  +-------+-------+-------+-------+
R4|   .   |   .   |   Q   |   .   |  (4, 3)
  +-------+-------+-------+-------+`,
      },
    ],
    codeSnippets: [
      {
        title: 'Safety Check & Recursive N-Queen Backtracking in C',
        language: 'c',
        code: `#include <stdio.h>
#include <stdlib.h>

int board[20], solutions = 0;

int isSafe(int row, int col) {
    for (int i = 0; i < row; i++) {
        if (board[i] == col || abs(board[i] - col) == abs(i - row))
            return 0; // Same column or same diagonal
    }
    return 1;
}

void solveNQueens(int row, int N) {
    if (row == N) { solutions++; return; }
    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row] = col;          // Choose
            solveNQueens(row + 1, N);  // Explore
        }                              // Implicitly unchosen on next iteration
    }
}

int main() {
    solveNQueens(0, 8);
    printf("8-Queens total solutions = %d\\n", solutions);
    return 0;
}`,
        output: '8-Queens total solutions = 92',
        explanation: 'Places one queen per row, verifying column & diagonal constraints via `abs(board[i] - col) == abs(i - row)`, counting all 92 valid 8-Queen configurations.',
      },
    ],
    commonMisconceptions: [
      'Confusing **12 fundamental solutions** with **92 total solutions** for 8-Queens: 92 counts rotations/reflections separately, 12 counts symmetry-distinct boards.',
    ],
    examTips: [
      'PDF FAQ: A chessboard diagram with 8 non-attacking queens directly represents a solution to the **Eight Queens Problem** (Backtracking)!',
      'Memorize: `N=2,3 → 0`; `N=4 → 2`; `N=8 → 92 (12 fundamental)`.',
    ],
    realWorldApplications: ['Benchmarking CSP solvers, parallel memory storage conflict-free layouts, VLSI routing, deadlock-free traffic scheduling.'],
    connectionsToOtherTopics: ['Backtracking (03-19)', 'Algorithm Paradigms (03-05)'],
    pdfQuestionIds: ['ch03-q0434'],
  },

  // ==================== 03-22 (Topic 1 of 2) ====================
  {
    subChapterId: '03-22',
    title: 'Algebraic Computation: Polynomials, Horner’s Rule, FFT, Matrices & Euclid’s GCD',
    summaryIntro:
      'Algebraic computation accelerates core mathematical operations — evaluating polynomials in linear time via Horner’s Rule, multiplying degree-n polynomials in O(n log n) via the Fast Fourier Transform (FFT), and computing GCDs and modular powers in logarithmic time.',
    definitions: [
      {
        term: 'Horner’s Rule',
        englishDefinition:
          'A nested factoring method evaluating a degree-`n` polynomial `P(x) = a_n x^n + ... + a_1 x + a_0` as `(...((a_n x + a_(n-1))x + a_(n-2))... )x + a_0` using exactly `n` multiplications and `n` additions (`O(n)`).',
        hinglishExplanation:
          'Polynomial `P(x)` ko `x` common lekar nested bracket form mein evaluate karna — naive method mein `O(n²)` multiplications lagte hain, jabki Horner’s Rule sirf exact **`n` multiplications** aur **`n` additions** mein answer nikal deta hai!',
      },
      {
        term: 'Fast Fourier Transform (FFT)',
        englishDefinition:
          'A Divide-and-Conquer algorithm (Cooley-Tukey) evaluating a degree-`n` polynomial at `n` complex `n`-th roots of unity in `O(n log n)` time, enabling `O(n log n)` polynomial and big-integer multiplication.',
        hinglishExplanation:
          'Coefficient form ko Point-Value form mein `O(n log n)` mein badalna (complex roots of unity ki symmetry use karke), point-wise multiply (`O(n)`) karna, aur Inverse FFT se wapas answer nikalna — total **`O(n log n)`** (vs naive `O(n²)`)!',
      },
      {
        term: 'Euclidean GCD Algorithm',
        englishDefinition:
          'An ancient algorithm computing `gcd(a, b)` via repeated remainder reduction `gcd(a, b) = gcd(b, a mod b)` until `b = 0`, terminating in `O(log min(a, b))` steps (Lamé’s Theorem).',
        hinglishExplanation:
          'Do numbers ka Greatest Common Divisor (HCF) `a % b` karte hue `O(log(min(a,b)))` steps mein nikalna — worst-case consecutive Fibonacci numbers par aata hai!',
      },
    ],
    detailedContent: `### 1. Polynomial Evaluation & Multiplication
- **Naive Evaluation:** Computing \`a_k x^k\` separately takes \`n(n+1)/2 = O(n²)\` multiplications.
- **Horner’s Rule:** \`res = a_n; for i = n-1 down to 0: res = res * x + a_i\` → **exact \`n\` multiplications and \`n\` additions = O(n)** (provably optimal!).
- **Polynomial Multiplication:**
  - Naive Coefficient Convolution: **O(n²)**.
  - **FFT Pipeline:** Coefficient → (FFT \`O(n log n)\`) → Point-Value → (Pointwise Multiply \`O(n)\`) → (Inverse FFT \`O(n log n)\`) → Coefficient Result = **O(n log n)** total!

### 2. Matrix & Number-Theoretic Algorithms
- **Matrix Multiplication:** Standard \`O(n³)\`; Strassen’s \`O(n^2.81)\`; Gaussian Elimination for solving \`n × n\` linear system \`Ax = b\` takes **O(n³)** (LU Decomposition also \`O(n³)\`).
- **Euclid’s GCD & Extended Euclid:** Runs in **O(log(min(a, b)))**. Extended Euclid finds integers \`x, y\` satisfying Bézout’s identity \`ax + by = gcd(a, b)\`, essential for computing **modular multiplicative inverses** in RSA cryptography!
- **Binary Exponentiation (Repeated Squaring):** Computes \`a^b mod m\` in **O(log b)** multiplications (instead of \`O(b)\`).`,
    keyPoints: [
      'Horner’s Rule evaluates a degree-`n` polynomial in **`O(n)`** using exactly **`n` multiplications** and **`n` additions**.',
      'FFT multiplies two degree-`n` polynomials in **`O(n log n)`** time (vs `O(n²)` naive) using complex `n`-th roots of unity.',
      'Euclid’s GCD algorithm runs in **`O(log min(a, b))`** (worst case: consecutive Fibonacci numbers).',
      'Gaussian Elimination / LU Decomposition for `n × n` linear systems takes **`O(n³)`**.',
    ],
    codeSnippets: [
      {
        title: 'Horner’s Rule & Euclid’s GCD in C',
        language: 'c',
        code: `#include <stdio.h>

int horner(const int coeff[], int n, int x) {
    int res = coeff[0]; // Highest degree coefficient a_n
    for (int i = 1; i <= n; i++)
        res = res * x + coeff[i];
    return res;
}

int gcd(int a, int b) {
    while (b != 0) { int t = a % b; a = b; b = t; }
    return a;
}

int main() {
    int p[] = {2, -6, 2, -1}; // 2x^3 - 6x^2 + 2x - 1 at x = 3
    printf("P(3) = %d, GCD(48, 18) = %d\\n", horner(p, 3, 3), gcd(48, 18));
    return 0;
}`,
        output: 'P(3) = 5, GCD(48, 18) = 6',
        explanation: 'Evaluates `2(27) - 6(9) + 2(3) - 1 = 54 - 54 + 6 - 1 = 5` in 3 multiplications, and `gcd(48,18) → gcd(18,12) → gcd(12,6) → gcd(6,0) = 6`.',
      },
    ],
    commonMisconceptions: [
      'Thinking FFT runs in `O(n)` — NO, the pointwise multiplication step is `O(n)`, while the forward and inverse FFT transforms take **`O(n log n)`**!',
    ],
    examTips: [
      'Remember exact count for Horner’s Rule on degree `n` polynomial: **`n` multiplications and `n` additions**.',
    ],
    realWorldApplications: ['Signal/audio processing & JPEG/MP3 (FFT/DCT), RSA public-key cryptography (Extended Euclid & Binary Exponentiation), numerical scientific solvers.'],
    connectionsToOtherTopics: ['Divide and Conquer (03-12)', 'Linear Programming & Numerical Methods (03-22 Topic 2)'],
    pdfQuestionIds: [],
  },

  // ==================== 03-22 (Topic 2 of 2) ====================
  {
    subChapterId: '03-22',
    title: 'Linear Programming (LPP), Simplex Duality, Numerical Interpolation & Discrete Probability',
    summaryIntro:
      'All 21 original PDF MCQs in Subchapter 03-22 focus heavily on Linear Programming Problems (LPP), Simplex & Primal-Dual Duality, Basic Feasible Solutions, Newton’s Backward Difference Interpolation, Combinatorics, and Discrete Probability Distributions. Master every formula and theorem here!',
    definitions: [
      {
        term: 'Linear Programming Problem (LPP)',
        englishDefinition:
          'An optimization problem that maximizes or minimizes a linear objective function `Z = c_1 x_1 + ... + c_n x_n` subject to linear equality/inequality constraints and non-negativity restrictions `x_i ≥ 0`.',
        hinglishExplanation:
          'Linear objective function `Z` ko maximize ya minimize karna jabki variables linear constraints (inequalities) aur `x_i ≥ 0` ko satisfy karein — optimal solution hamesha feasible region ke corner point (vertex) par milta hai!',
      },
      {
        term: 'Basic Solution, Basic Feasible Solution (BFS) & Degeneracy',
        englishDefinition:
          'For `m` linear equations in `n` variables (`n > m`), setting `n - m` non-basic variables to 0 and solving for the remaining `m` basic variables yields a **Basic Solution**; if all basic variables `≥ 0`, it is a **BFS**; if **at least one basic variable equals 0**, the BFS is **Degenerate**.',
        hinglishExplanation:
          '`n` variables aur `m` equations mein `n - m` variables ko 0 rakhne par jo solution mile woh Basic Solution; agar saare basic variables `≥ 0` hon toh BFS; aur agar koi ek bhi basic variable `= 0` ho jaye toh use **Degenerate BFS** kehte hain!',
      },
    ],
    detailedContent: `### 1. Graphical Method & Corner-Point Theorem (2-Variable LPP)
Every feasible region of an LPP is a **convex polygon**. By the **Fundamental Theorem of Linear Programming**, if a finite optimal solution exists, it occurs at one of the **extreme (corner) points** of the feasible region:
- Plot each constraint line, find intersection vertices, check non-negativity (\`x_1, x_2 ≥ 0\`), and evaluate \`Z\` at every corner point.
- **Slack Variable (\`+s_i\`)** converts \`≤\` to \`=\`; **Surplus Variable (\`-s_i\`)** converts \`≥\` to \`=\` (paired with an **Artificial Variable** in Big-M / Two-Phase Simplex).

### 2. Primal–Dual Duality Rules (High-Frequency PDF Topic!)
Every LPP (**Primal**) has a symmetric partner LPP (**Dual**):
- **Maximization Primal** \`Max Z = c^T x\` s.t. \`Ax ≤ b, x ≥ 0\` ↔ **Minimization Dual** \`Min W = b^T y\` s.t. \`A^T y ≥ c, y ≥ 0\`.
- **Constraint–Variable Correspondence:**
  - If Primal has an **equality (\`=\`)** constraint, the corresponding Dual variable \`y_i\` is **unrestricted in sign**!
  - If Primal variable \`x_j ≥ 0\`, corresponding Dual constraint is \`≥\` (for Min dual).
- **Strong Duality Theorem:** If Primal has a finite optimal solution \`Z*\`, then Dual also has a finite optimal solution \`W*\` with **\`Z* = W*\`**. Moreover, the **final optimal Simplex table of the Primal directly contains the optimal Dual solution** (in the net evaluation / \`z_j - c_j\` row under the slack variables!).

### 3. Numerical Interpolation: Newton’s Backward Difference Formula
Used to estimate \`f(x)\` near the **end** of an equally-spaced data table with step size \`h = x_(i+1) - x_i\` and \`u = (x - x_n) / h\`:
**\`f(x) = y_n + u·∇y_n + [u(u+1)/2!]·∇²y_n + [u(u+1)(u+2)/3!]·∇³y_n + ...\`**
where \`∇y_i = y_i - y_(i-1)\` is the backward difference!

### 4. Combinatorics & Discrete Probability (Directly from Ch 03-22 PDF!)
- **Triangles from \`M\` points on line AB and \`n\` points on line AC (none being A):** Pick 2 from AB & 1 from AC, OR 1 from AB & 2 from AC → **\`C(M, 2)·n + M·C(n, 2) = [Mn(M + n - 2)] / 2\`**!
- **Probability a random \`L\`-bit string is a Palindrome:** First \`⌈L/2⌉\` bits are free; remaining \`⌊L/2⌋\` bits are forced → Probability = **\`1 / 2^(⌊L/2⌋)\`** (for \`L = 10\`: **\`1 / 2^5 = 1/32\`**!).
- **Discrete Probability Distribution Axiom:** Sum of all probabilities MUST equal 1: **\`∑ P(X = x_i) = 1\`** with \`P(X = x_i) ≥ 0\`.`,
    keyPoints: [
      'A Basic Feasible Solution (BFS) is **Degenerate** if **at least one basic variable equals zero**.',
      'Primal equality (`=`) constraint ↔ Dual variable is **unrestricted in sign**.',
      'The final Simplex table of an optimal Primal **directly contains the optimal solution of its Dual** (`Z* = W*`).',
      'To test if a tuple is a **Basic Solution** of `m` equations in `n` variables, it must satisfy all equations AND have at least `n - m` variables equal to `0` (and linearly independent columns).',
      'Probability that a random 10-bit binary string is a palindrome = **`1 / 2^5 = 1/32`**.',
    ],
    formulas: [
      {
        name: 'Newton’s Backward Difference Interpolation',
        formula: 'f(x) = y_n + u·∇y_n + [u(u+1)/2!]·∇²y_n + [u(u+1)(u+2)/3!]·∇³y_n + ...   where u = (x - x_n)/h',
        variables: 'h = uniform step size, y_n = last table value, ∇y_n = y_n - y_(n-1)',
        derivationOrNote: 'Ideal for interpolating near the bottom/end of an equally spaced table.',
        example: 'For x = [2,4,6,8], f(x) = [5,8,12,16], h=2, x=5: u=(5-8)/2 = -1.5, ∇y=[3,4,4], ∇²y=[1,0], ∇³y=[-1] → f(5) = 16 + (-1.5)(4) + ((-1.5)(-0.5)/2)(0) + ((-1.5)(-0.5)(0.5)/6)(-1) = 10 - 0.0625 = 9.9375.',
      },
      {
        name: 'Palindrome Bit-String Probability & Line-Points Triangles',
        formula: 'P(palindrome of length L) = 1 / 2^(⌊L/2⌋)   |   Triangles(M, n) = M·n·(M + n - 2) / 2',
        variables: 'L = string length; M, n = points on two intersecting lines (excluding intersection A)',
        derivationOrNote: 'A triangle requires 3 non-collinear vertices: either (2 from line 1, 1 from line 2) or (1 from line 1, 2 from line 2).',
      },
    ],
    workedExamples: [
      {
        title: 'Solving Linear Program `Max Z = 2x1 + 3x2` (Original PDF Question `ch03-q0437`)',
        problem: 'Maximize `Z = 2x1 + 3x2` subject to `2x1 + x2 ≤ 4`, `x1 + 2x2 ≤ 5`, and `x1, x2 ≥ 0`.',
        steps: [
          'Find corner points of the feasible region in the first quadrant (`x1, x2 ≥ 0`):',
          'Origin: `(0, 0)` → `Z = 0`.',
          'x1-intercept of `2x1 + x2 = 4`: `(2, 0)` → `Z = 2(2) + 0 = 4`.',
          'x2-intercept of `x1 + 2x2 = 5`: `(0, 2.5)` → `Z = 0 + 3(2.5) = 7.5`.',
          'Intersection of `2x1 + x2 = 4` and `x1 + 2x2 = 5`: multiply first by 2 → `4x1 + 2x2 = 8`; subtract second → `3x1 = 3 ⇒ x1 = 1`, `x2 = 2`.',
          'Evaluate `Z` at `(1, 2)`: `Z = 2(1) + 3(2) = 2 + 6 = 8`.',
        ],
        finalAnswer: 'Optimal value of LP is **`Z* = 8`** at `(x1, x2) = (1, 2)`.',
      },
      {
        title: 'Finding Constant K in Discrete Probability Distribution (Original PDF Question `ch03-q0445`)',
        problem: 'For `X = 1, 2, 3, 4, 5, 6, 7` with `P(X) = K, 2K, 2K, 3K, K², 2K², 7K² + K`, find `K`.',
        steps: [
          'Sum all probabilities and set equal to 1: `(K + 2K + 2K + 3K + K) + (K² + 2K² + 7K²) = 1`.',
          'Combine terms: `10K² + 9K - 1 = 0`.',
          'Factor: `(10K - 1)(K + 1) = 0 ⇒ K = 1/10 = 0.1` or `K = -1`.',
          'Since probabilities cannot be negative, reject `K = -1`.',
        ],
        finalAnswer: '**`K = 1/10 = 0.1`**.',
      },
    ],
    commonMisconceptions: [
      'Forgetting that a Primal **equality (`=`)** constraint produces an **unrestricted** Dual variable (NOT `y_i ≥ 0`!).',
    ],
    examTips: [
      'PDF FAQ: "A BFS is said to be ___ if at least one basic variable is zero" → **Degenerate** (`ch03-q0464`).',
      'PDF FAQ: To find which vector is NOT a basic solution of 2 equations in 3 unknowns (`ch03-q0443`), check if it satisfies BOTH equations AND has at least `3 - 2 = 1` zero component!',
    ],
    realWorldApplications: ['Supply chain & manufacturing optimization (Simplex LPP), actuarial/risk modeling (discrete distributions), engineering curve fitting (Newton interpolation).'],
    connectionsToOtherTopics: ['Algebraic Computation (03-22 Topic 1)', 'NP-Completeness & Simplex Note (03-24)'],
    pdfQuestionIds: ['ch03-q0435', 'ch03-q0436', 'ch03-q0437', 'ch03-q0438', 'ch03-q0439', 'ch03-q0440', 'ch03-q0441', 'ch03-q0442', 'ch03-q0443', 'ch03-q0444', 'ch03-q0445', 'ch03-q0446'],
  },

  // ==================== 03-23 ====================
  {
    subChapterId: '03-23',
    title: 'String Matching Algorithms (Naive, Rabin-Karp, KMP, Boyer-Moore) & Regular Expressions',
    summaryIntro:
      'String Matching locates all occurrences of a pattern P (length m) inside a text T (length n). Beyond Naive O(nm) search, Rabin-Karp uses rolling hashing, KMP eliminates text backtracking via the LPS prefix table in strict O(n + m), Boyer-Moore achieves sublinear average skips, and Regular Expressions match flexible pattern classes.',
    definitions: [
      {
        term: 'Knuth-Morris-Pratt (KMP) Algorithm & LPS Table',
        englishDefinition:
          'A linear-time `O(n + m)` string-matching algorithm that precomputes the Longest Proper Prefix-Suffix (`LPS` / `π`) array of pattern `P` so that upon mismatch, the text index `i` NEVER moves backward.',
        hinglishExplanation:
          'Pattern ka `LPS` (Longest Prefix which is also Suffix) table pehle bana lo; mismatch hone par text pointer peeche nahi jata balki pattern smartly aage shift ho jata hai — guaranteed **`O(n + m)`** worst-case!',
      },
      {
        term: 'Rabin-Karp Algorithm',
        englishDefinition:
          'A hash-based string matcher computing a rolling hash of each length-`m` window in `O(1)` time, verifying characters only when window hash equals pattern hash (avoiding "spurious hits").',
        hinglishExplanation:
          'Rolling hash se har window ka numeric fingerprint compare karna — hash match hone par hi actual string compare karte hain (hash match ho par string alag ho toh use **Spurious Hit** kehte hain).',
      },
      {
        term: 'Regular Expression (Regex)',
        englishDefinition:
          'A formal algebraic notation describing regular languages using concatenation, union (`|`), Kleene star (`*` = 0 or more), positive closure (`+` = 1 or more), and character classes (`[a-z]`, `[3-5]`).',
        hinglishExplanation:
          'Text pattern rules likhne ki shorthand language: `+` matlab kam se kam 1 baar, `*` matlab 0 ya zyada baar, aur `[xyz]` matlab `x`, `y`, ya `z` mein se koi EK character.',
      },
    ],
    detailedContent: `### 1. Comparing the Four Classic String-Matching Algorithms
Let Text \`T\` have length \`n\` and Pattern \`P\` have length \`m\`:
1. **Naive (Brute-Force):** Shifts pattern by 1 position at a time. Preprocessing: **0**; Matching: **O((n - m + 1) · m)** = **O(nm)** worst case (e.g., \`T = "aaaa...a"\`, \`P = "aaab"\`).
2. **Rabin-Karp (Rolling Hash):** Uses base-\`d\` polynomial hash mod prime \`q\`.
   - Preprocessing: **O(m)**; Average Matching: **O(n + m)**; Worst-Case (all windows are spurious hits): **O(nm)**.
   - Shines at **multi-pattern matching** and **plagiarism detection**!
3. **KMP (Knuth-Morris-Pratt):** Precomputes **\`LPS[0..m-1]\`** (also called failure function \`π\`) where \`LPS[k]\` = length of longest proper prefix of \`P[0..k]\` that is also a suffix of \`P[0..k]\`.
   - Preprocessing: **O(m)**; Matching: **O(n)** → **Guaranteed Worst-Case O(n + m)**!
4. **Boyer-Moore:** Compares pattern from **Right-to-Left** using two heuristics: **Bad-Character Rule** and **Good-Suffix Rule**.
   - Preprocessing: **O(m + |Σ|)**; Best/Average: **Sublinear O(n / m)** (skips chunks of text!); Worst-Case: **O(nm)** (or \`O(n + m)\` with Galil’s rule). Fastest in practice for long patterns & large alphabets (used in \`grep\`)!
5. **Finite Automaton Matcher:** Builds DFA transition table in \`O(m · |Σ|)\`, matches in **O(n)**.

### 2. Regular Expression Pattern Matching (Directly Grounded in PDF \`ch03-q0456\`!)
Key Regex operators to check carefully:
- \`a+\` → **1 or more** occurrences of \`a\` (\`a, aa, aaa, ...\`; does NOT match empty!)
- \`a*\` → **0 or more** occurrences of \`a\` (\`ε, a, aa, ...\`)
- \`a?\` → **0 or 1** occurrence of \`a\`
- \`[3-5]\` → **any single digit** from \`{3, 4, 5}\` (does NOT match \`6\` or \`2\`!)
- \`[xyz]\` → **any single character** from \`{x, y, z}\``,
    keyPoints: [
      'KMP guarantees **`O(n + m)` worst-case** time by precomputing the **`LPS` (`π`) prefix function** in `O(m)` without backtracking the text pointer.',
      'Rabin-Karp runs in **`O(n + m)` average** and **`O(nm)` worst-case** (due to spurious hash collisions).',
      'Boyer-Moore scans pattern **right-to-left** using Bad-Character & Good-Suffix heuristics, achieving **sublinear `O(n/m)`** best-case!',
      'In Regex: `+` = 1 or more, `*` = 0 or more, `[3-5]` = one digit in `{3,4,5}`, `[xyz]` = one char in `{x,y,z}`.',
    ],
    tables: [
      {
        title: 'String Matching Algorithms Comparison',
        headers: ['Algorithm', 'Preprocessing', 'Average Time', 'Worst-Case Time', 'Key Mechanism'],
        rows: [
          ['Naive', 'O(1)', 'O(n + m)', 'O((n - m + 1)m)', 'Slide by 1, compare left-to-right'],
          ['Rabin-Karp', 'O(m)', 'O(n + m)', 'O(nm)', 'Rolling polynomial hash mod prime q'],
          ['KMP', 'O(m)', 'O(n + m)', 'O(n + m)', 'LPS / π prefix-suffix failure table'],
          ['Boyer-Moore', 'O(m + |Σ|)', 'O(n / m) sublinear', 'O(nm)', 'Right-to-left + Bad-Char & Good-Suffix'],
          ['Finite Automaton', 'O(m · |Σ|)', 'O(n)', 'O(n)', 'Deterministic state transition table'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Building KMP LPS Table for `P = "ABABACA"` & Regex Matching (Original PDF `ch03-q0456`)',
        problem: '(a) Compute the KMP `LPS` table for `P = "ABABACA"`. (b) Which strings match regex `p+[3-5]*[xyz]`: I. `p443y`, II. `p6y`, III. `3xyz`, IV. `p35z`, V. `p353535x`, VI. `pppz`?',
        steps: [
          'Part (a) LPS for `A B A B A C A` (indices 0..6):',
          'i=0 (`A`): 0; i=1 (`AB`): 0; i=2 (`ABA`): `"A"` → 1; i=3 (`ABAB`): `"AB"` → 2; i=4 (`ABABA`): `"ABA"` → 3; i=5 (`ABABAC`): 0; i=6 (`ABABACA`): `"A"` → 1.',
          'So `LPS = [0, 0, 1, 2, 3, 0, 1]`.',
          'Part (b) Check regex `p+[3-5]*[xyz]` (1+ `p`s, then 0+ digits from `{3,4,5}`, then 1 char from `{x,y,z}`):',
          'I. `p443y` → `p` + `443` (all in 3-5) + `y` → **MATCHES**.',
          'II. `p6y` → `6` is NOT in `[3-5]` → FAILS.',
          'III. `3xyz` → does NOT start with `p+` → FAILS.',
          'IV. `p35z` → `p` + `35` + `z` → **MATCHES**.',
          'V. `p353535x` → `p` + `353535` + `x` → **MATCHES**.',
          'VI. `pppz` → `ppp` + (zero digits) + `z` → **MATCHES**.',
        ],
        finalAnswer: '(a) `LPS = [0, 0, 1, 2, 3, 0, 1]`; (b) Strings **I, IV, V, and VI** match.',
      },
    ],
    commonMisconceptions: [
      'Forgetting that `LPS` uses **proper** prefix/suffix (the entire substring itself does NOT count — so `LPS[0]` is ALWAYS `0`!).',
    ],
    examTips: [
      'Remember KMP is the ONLY classic comparison-based matcher with **guaranteed `O(n + m)` worst-case** and zero text backtracking.',
      'For Regex MCQs like `p+[3-5]*[xyz]`, test each segment left-to-right and remember `*` allows **0 occurrences** (so `pppz` matches!).',
    ],
    realWorldApplications: ['`grep` / VS Code text search (Boyer-Moore), DNA sequence motif search (KMP), plagiarism detection (Rabin-Karp), lexical analyzers & form validation (Regex).'],
    connectionsToOtherTopics: ['Finite Automata & Regular Languages (Ch 05)', 'Hashing (03-04)'],
    pdfQuestionIds: ['ch03-q0456'],
  },

  // ==================== 03-24 ====================
  {
    subChapterId: '03-24',
    title: 'Theory of NP-Completeness: P, NP, NP-Hard, NP-Complete, Cook-Levin & Reductions',
    summaryIntro:
      'Computational Complexity Theory classifies decision problems by their intrinsic solvability. Understanding the hierarchy P ⊆ NP, the exact two criteria for NP-Completeness, polynomial-time reductions (L1 ≤_p L2), the Cook-Levin Theorem (SAT / Circuit-SAT), and classic NPC vs P problems is vital for every PGT CS exam.',
    definitions: [
      {
        term: 'Class P (Polynomial Time)',
        englishDefinition:
          'The class of decision problems solvable by a **Deterministic Turing Machine** in polynomial time `O(n^k)` for some constant `k ≥ 0` (considered "tractable / efficiently solvable").',
        hinglishExplanation:
          'Woh decision problems jinhe normal computer (Deterministic TM) polynomial time (`O(n^k)`) mein solve kar sake — jaise Sorting, Binary Search, MST, Shortest Path, 2-SAT.',
      },
      {
        term: 'Class NP (Non-Deterministic Polynomial Time)',
        englishDefinition:
          'The class of decision problems solvable by a **Non-Deterministic Turing Machine** in polynomial time — equivalently, problems whose "YES" certificate/solution can be **verified** deterministically in polynomial time.',
        hinglishExplanation:
          'Jin problems ka answer dhundhna bhale hi mushkil ho, lekin koi candidate solution de de toh usko **verify** polynomial time mein kiya ja sake! (Dhyaan rahe: NP ka matlab "Non-Polynomial" NAHI hota!)',
      },
      {
        term: 'NP-Hard & NP-Complete (NPC)',
        englishDefinition:
          'A problem `L` is **NP-Hard** if every problem `L’ ∈ NP` is polynomial-time reducible to `L` (`L’ ≤_p L`). A problem `L` is **NP-Complete** iff: **(1) `L ∈ NP`** AND **(2) `L` is NP-Hard**.',
        hinglishExplanation:
          'NP-Hard = NP ke saare problems se kam-se-kam utna hi hard (chahe khud NP mein ho ya na ho, jaise Halting Problem!). **NP-Complete = NP ∩ NP-Hard** (NP ke andar ke sabse mushkil problems!).',
      },
    ],
    detailedContent: `### Polynomial-Time Reductions & Proving NP-Completeness (CRITICAL DIRECTION!)
We write **\`L1 ≤_p L2\`** ("\`L1\` reduces to \`L2\` in polynomial time") if there is a polynomial-time computable function \`f\` such that \`x ∈ L1 ⇔ f(x) ∈ L2\`. This means **\`L2\` is at least as hard as \`L1\`**!
- **How to Prove a New Problem \`L2\` is NP-Complete (2-Step Proof — Tested in \`ch03-q0461\` & \`ch03-q0465\`!):**
  1. Show **\`L2 ∈ NP\`** (give a polynomial-time verifier).
  2. Pick a **known NP-Complete problem \`L1\`** and prove **\`L1 ≤_p L2\`** (reduce the KNOWN NPC problem **TO** the new problem \`L2\` — NEVER the reverse direction!).
  - Example: To prove **Clique** is NP-Hard, reduce **3-SAT ≤_p Clique** (or Independent Set ≤_p Clique)!

### Cook-Levin Theorem (1971) & The P vs NP Question
- **Cook-Levin Theorem:** **Boolean Satisfiability (SAT)** (and **Circuit-SAT**) was the **first problem proven NP-Complete** directly from Turing Machine computation transcripts!
- **The Million-Dollar Consequence:** Because every problem in NP reduces to any NP-Complete problem, **if EVEN ONE NP-Complete problem is ever solved in polynomial time (i.e., belongs to P), then \`P = NP\`** (every problem in NP becomes solvable in polynomial time!). Conversely, \`P ⊆ NP\` is always true, and whether \`P = NP\` or \`P ≠ NP\` remains unsolved.

### Must-Memorize Problem Classification (Frequent Exam "Which is NOT NP-Complete?" Trap!)
- **In P (NOT NP-Complete unless P=NP):** Minimum Spanning Tree (MST), Shortest Path (Dijkstra/Bellman-Ford/Floyd-Warshall), **Euler Circuit/Path**, **2-SAT**, **2-Coloring (Bipartite check)**, Linear Programming (Ellipsoid/Interior-Point), Primality Testing (AKS), Matching in Bipartite Graphs.
- **NP-Complete (Decision Versions):** **Circuit-SAT**, **SAT**, **3-SAT**, **Clique**, **Independent Set**, **Vertex Cover**, **Hamiltonian Cycle / Path**, **Travelling Salesman Problem (Decision TSP)**, **0/1 Knapsack (Decision)**, **Subset Sum**, **Partition**, **3-Coloring / Graph K-Coloring (K ≥ 3)**, **Longest Simple Path**.
- **NP-Hard but NOT in NP (so NOT NP-Complete!):** **Halting Problem** (Undecidable!), Optimization TSP (not a decision problem), Generalized Chess / Go.

### Turing Machine Language Note (Original PDF \`ch03-q0459\`)
- **Recursive (Decidable) Language:** TM halts and accepts every \`w ∈ L\` AND halts and rejects every \`w ∉ L\`.
- **Recursively Enumerable (RE / Turing-Recognizable) Language:** TM accepts every \`w ∈ L\`, and for \`w ∉ L\` it **either rejects OR loops forever**!`,
    keyPoints: [
      '**NP stands for Non-Deterministic Polynomial Time** (NEVER "Non-Polynomial"!), and **`P ⊆ NP`** always holds.',
      '`L` is **NP-Complete** iff **`L ∈ NP`** AND **`L` is NP-Hard** (every problem in NP reduces to `L` in polynomial time).',
      'To prove `L2` is NP-Complete given known NPC `L1`: show `L2 ∈ NP` and **`L1 ≤_p L2`** (known reduces TO new!).',
      'If **any single NP-Complete problem** is in P, then **`P = NP`**.',
      'First NP-Complete problem (**Cook-Levin Theorem**): **SAT / Circuit-SAT**.',
      'Common "NOT NP-Complete" answers: **Euler Circuit (in P)**, **2-SAT (in P)**, **MST (in P)**, **Shortest Path (in P)**, and **Halting Problem (Undecidable / NP-Hard only, not in NP)**!',
    ],
    diagrams: [
      {
        title: 'Complexity Classes Hierarchy (Assuming P ≠ NP)',
        caption: 'NP-Complete is the exact intersection of NP and NP-Hard.',
        ascii: `                 +--------------------------------+
                 |            NP-HARD             |
                 |   (Halting Problem, Opt-TSP)   |
                 |  +--------------------------+  |
                 |  |       NP-COMPLETE        |  |
                 |  | (SAT, 3-SAT, Clique,     |  |
                 |  |  Ham-Cycle, TSP-Dec)     |  |
                 +--+--------------------------+--+
                    |            NP            |
                    |  +--------------------+  |
                    |  |         P          |  |
                    |  | (Sorting, MST,     |  |
                    |  |  2-SAT, Euler, SP) |  |
                    |  +--------------------+  |
                    +--------------------------+`,
      },
    ],
    tables: [
      {
        title: 'Classic Problems: P vs NP-Complete vs NP-Hard (Non-NP)',
        headers: ['Class P (Polynomial)', 'NP-Complete (NPC)', 'NP-Hard (Not in NP)'],
        rows: [
          ['Eulerian Circuit / Path', 'Hamiltonian Circuit / Path', 'Halting Problem (Undecidable)'],
          ['2-SAT & 2-Coloring', '3-SAT & 3-Coloring', 'TSP Optimization Version'],
          ['Shortest Simple Path', 'Longest Simple Path', '0/1 Knapsack Optimization'],
          ['Fractional Knapsack & MST', '0/1 Knapsack Decision & Subset Sum', 'TQBF (PSPACE-Complete)'],
          ['Linear Programming (LP)', 'Integer Linear Programming (ILP)', 'Post Correspondence Problem'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking **NP = Non-Polynomial** — WRONG! Every problem in `P` (like Linear Search!) is ALSO in `NP` (`P ⊆ NP`).',
      'Reversing reduction direction: to prove Clique is NP-Hard, you reduce **3-SAT → Clique** (NOT Clique → 3-SAT)!',
      'Confusing **Euler Circuit (in P)** with **Hamiltonian Circuit (NP-Complete)**!',
    ],
    examTips: [
      'PDF FAQ: "Let `L1` be NP-Complete; `L2` is also NP-Complete if ___" → **`L2 ∈ NP` and `L1 ≤_p L2`**.',
      'PDF FAQ: "We show Clique is NP-Hard by proving ___" → **a known NPC problem (e.g., 3-SAT) reduces to Clique in polynomial time**.',
      'PDF FAQ: "TM accepts every `w ∈ L` and rejects or loops for `w ∉ L`" → **Recursively Enumerable (RE)** language.',
    ],
    realWorldApplications: ['Cryptographic security foundations, approximation algorithms (2-approx Vertex Cover), heuristic SAT/ILP solvers in hardware verification & scheduling.'],
    connectionsToOtherTopics: ['Branch & Bound / TSP (03-20)', '0/1 Knapsack (03-14)', 'Theory of Computation & Turing Machines (Ch 05)'],
    pdfQuestionIds: ['ch03-q0457', 'ch03-q0458', 'ch03-q0459', 'ch03-q0460', 'ch03-q0461', 'ch03-q0462', 'ch03-q0463', 'ch03-q0464', 'ch03-q0465', 'ch03-q0466'],
  },
];

const allCh03Topics = [...topicsPart1, ...topicsPart2, ...topicsPart3];

writeTheoryChapter({
  chapterId: '03',
  overview:
    'Chapter 03 (Data Structures and Algorithm) is the highest-weightage core chapter of Computer Science (466 original PDF MCQs across 24 subchapters). These textbook-grade notes systematically cover Linear & Non-Linear Data Structures (Arrays, Stacks, Queues, Linked Lists, Trees, BST, AVL, Heaps, Graphs), Hashing, Searching & Sorting, Algorithm Analysis & Master Theorem, Asymptotic Complexities, Advanced Trees & Heaps (Red-Black, B/B+, Binomial, Fibonacci, Tries, DSU), all major Algorithm Design Paradigms (Divide & Conquer, Greedy, Dynamic Programming, Backtracking, Branch & Bound), Algebraic/LPP Computation, String Matching, and NP-Completeness.',
  topics: allCh03Topics,
  learningChecklist: [
    'Compute 1D, 2D, and 3D array addresses in both Row-Major and Column-Major order with arbitrary bounds.',
    'Convert Infix expressions to Prefix/Postfix and evaluate Postfix expressions accurately (including right-associative `^`).',
    'Recall Circular Queue full/empty formulas and Singly vs Doubly vs Circular Linked List pointer complexities.',
    'Apply Binary Tree degree-leaf theorems (`n0 = n2 + 1`), Catalan numbers (`C4 = 14`), BST reconstruction, and AVL LL/RR/LR/RL rotations.',
    'Compare Hashing collision resolution techniques (Chaining, Linear/Quadratic Probing, Double Hashing) and Clustering types.',
    'Memorize Best/Average/Worst time, space, and Stability for all 9 major Sorting algorithms plus Binary Search comparison bounds.',
    'Solve recurrences via the Master Theorem and order asymptotic growth functions from `O(1)` to `O(n^n)`.',
    'Explain Red-Black Tree 5 invariants, B-Tree / B+ Tree disk-block order calculations, and Binomial/Fibonacci Heap complexities.',
    'Contrast Divide & Conquer, Greedy (Fractional Knapsack, Prim, Kruskal, Dijkstra, Huffman), and Dynamic Programming (0/1 Knapsack, Bellman-Ford, LCS, MCM, OBST, Floyd-Warshall).',
    'Differentiate Backtracking (N-Queens = 92 solutions for 8×8, Sum of Subsets) from Branch & Bound (TSP), solve LPP/Simplex Duality & KMP LPS tables, and prove NP-Completeness via `L1 ≤_p L2`.',
  ],
  importantConceptsToRemember: [
    {
      category: 'Formula',
      title: '2D Array Row-Major vs Column-Major & Total Elements',
      detail: 'Total elements in `A[L1:U1, L2:U2]` = `(U1-L1+1)×(U2-L2+1)`. Row-Major = `Base + W[(i-L1)·C + (j-L2)]`; Column-Major = `Base + W[(j-L2)·R + (i-L1)]`.',
    },
    {
      category: 'Rule',
      title: 'BFS vs DFS Data Structures & Tree Traversals',
      detail: 'BFS uses a **Queue** (shortest path in unweighted graphs); DFS uses a **Stack** (cycle detection, topological sort). Unique Binary Tree reconstruction requires **Inorder + Preorder** or **Inorder + Postorder** (for BST, Preorder alone suffices!).',
    },
    {
      category: 'Formula',
      title: 'Binary Tree, BST Catalan & Spanning Tree Counts',
      detail: 'Leaves `n0 = n2 + 1`; NULL pointers = `N + 1`; Distinct BSTs = `C_n = (2n)!/((n+1)!n!)` (`C4 = 14`); Spanning trees of `K_n = n^(n-2)` (`K4 = 16`), `K_(m,n) = m^(n-1)n^(m-1)` (`K2,2 = 4`).',
    },
    {
      category: 'Difference',
      title: 'Stable vs Unstable Sorting Algorithms',
      detail: '**Stable:** Bubble, Insertion, Merge, Counting, Radix, Bucket. **Unstable:** Selection, Shell, Quick, Heap. Quick Sort worst-case = `T(n) = T(n-1) + O(n) = O(n²)`; Merge Sort & Heap Sort = `O(n log n)` always.',
    },
    {
      category: 'Rule',
      title: 'Master Theorem & Asymptotic Growth Order',
      detail: '`T(n) = aT(n/b) + f(n)`: compare `f(n)` against `n^(log_b a)`. Growth order: `1 < log log n < log n < √n < n < n log n < n² < n³ < n^(log n) < 2^n < n! < n^n`.',
    },
    {
      category: 'Difference',
      title: 'AVL vs Red-Black vs B+ Trees',
      detail: 'AVL: `|BF| ≤ 1`, height `≤ 1.44 log n` (faster lookups). Red-Black: longest path `≤ 2×` shortest, `h ≤ 2 log(n+1)`, `O(1)` rotations (faster insert/delete, isometric to 2-3-4 trees). B+ Tree: disk-block external memory index with linked leaves.',
    },
    {
      category: 'Difference',
      title: 'Greedy vs Dynamic Programming Classics',
      detail: '**Greedy:** Fractional Knapsack (`O(n log n)`), Prim’s, Kruskal’s, Dijkstra’s (non-negative edges!), Huffman, Activity Selection. **DP:** 0/1 Knapsack (`O(nM)`), Bellman-Ford (`O(VE)`, handles negative edges), Floyd-Warshall (`O(V³)`), LCS (`O(mn)`), MCM (`O(n³)`), OBST (`O(n³)`).',
    },
    {
      category: 'Fact',
      title: 'NP-Completeness & Reduction Direction',
      detail: '`P ⊆ NP`; `NP-Complete = NP ∩ NP-Hard`. To prove `L2` is NPC from known NPC `L1`: show `L2 ∈ NP` AND **`L1 ≤_p L2`**. Cook-Levin: SAT / Circuit-SAT is first NPC. **Euler Circuit, 2-SAT, MST, Shortest Path ∈ P** (NOT NPC!); **Halting Problem** is Undecidable (NP-Hard, NOT in NP).',
    },
  ],
  references: CH03_REFERENCES,
});
