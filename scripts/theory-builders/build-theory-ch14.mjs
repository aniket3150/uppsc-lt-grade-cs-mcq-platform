// Textbook-grade Theory Builder for Chapter 14: Miscellaneous
// (Programming Languages & Python/C++, Artificial Intelligence, Internet of Things, Theory of Computation & Compilers)
// Grounded strictly in all 353 original uploaded PDF MCQs across all 4 subchapters (14-01 to 14-04).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH14_REFERENCES = [
  'NCERT Computer Science & Informatics Practices (Class 11 & Class 12) — Python, File Handling, SQL & Data Science',
  'Bjarne Stroustrup, The C++ Programming Language, 4th Ed., Addison-Wesley & E. Balagurusamy, OOP with C++',
  'Stuart Russell & Peter Norvig, Artificial Intelligence: A Modern Approach (AIMA), 4th Ed., Pearson',
  'Arshdeep Bahga & Vijay Madisetti, Internet of Things: A Hands-On Approach, Universities Press',
  'Michael Sipser, Introduction to the Theory of Computation, 3rd Ed., Cengage & Peter Linz, Formal Languages and Automata',
  'Alfred V. Aho, Monica S. Lam, Ravi Sethi & Jeffrey D. Ullman, Compilers: Principles, Techniques, and Tools (Dragon Book), 2nd Ed., Pearson',
];

const ch14Part1 = [
  // ==================== 14-01 Topic 1 ====================
  {
    subChapterId: '14-01',
    title: 'Programming Language Generations (1GL–5GL), Paradigms (Imperative, OOP, Functional, Logic) & Translators',
    summaryIntro:
      'Programming languages evolved from hardware-bound binary opcodes (1GL) to human-centric procedural, object-oriented, functional, and logic paradigms (3GL–5GL). Understanding language generations, imperative vs declarative paradigms (FORTRAN, COBOL, Pascal, C, C++, Visual Basic, Python, SQL, LISP, Prolog), and how Assemblers, Compilers, and Interpreters translate code into machine execution establishes the foundation for all language MCQs.',
    definitions: [
      {
        term: 'Programming Language Generations (1GL to 5GL)',
        englishDefinition:
          '**1GL** = Machine Language (binary `0/1`, directly executed by CPU); **2GL** = Assembly Language (mnemonics like `ADD`, `MOV`, translated by an Assembler); **3GL** = High-Level Procedural/OOP Languages (`FORTRAN`, `COBOL`, `Pascal`, `C`, `C++`, `Java`, `Python`); **4GL** = Non-procedural / Declarative query & report languages (`SQL`, `MATLAB`, `R`); **5GL** = Constraint/Logic & AI problem-solving languages (`Prolog`, `OPS5`, `Mercury`).',
        hinglishExplanation:
          '1GL = direct binary; 2GL = Assembly mnemonics (Assembler chahiye); 3GL = English-jaisi high-level languages (C, C++, Java, Python); 4GL = "kaise karna hai" nahi balki "kya chahiye" batane wali languages (jaise SQL); 5GL = AI aur logic rules par aadharit (jaise Prolog).',
      },
      {
        term: 'Imperative vs Declarative (Functional & Logic) Paradigms',
        englishDefinition:
          '**Imperative** languages specify *how* to change program state step-by-step (Procedural: C, Pascal, FORTRAN; Object-Oriented: C++, Java, Python). **Declarative** languages specify *what* result is desired without explicit control flow: **Functional** (**LISP** = List Processing, Haskell, ML, based on Alonzo Church’s Lambda Calculus) and **Logic** (**Prolog** = Programming in Logic, facts + rules + Horn clauses).',
        hinglishExplanation:
          'Imperative mein hum step-by-step instructions dete hain (jaise C/C++/Python). Declarative mein sirf rules/functions ya desired output batate hain — **LISP** Functional (AI) language hai aur **Prolog** Logic (facts & rules) language hai.',
      },
      {
        term: 'Compiler vs Interpreter vs Assembler',
        englishDefinition:
          'An **Assembler** translates assembly language (2GL) into machine object code. A **Compiler** translates an entire high-level program into machine/target code ahead of execution (faster runtime, reports all syntax errors together). An **Interpreter** translates and executes source code line-by-line at runtime (easier debugging, slower execution, no standalone native executable).',
        hinglishExplanation:
          'Compiler poore program ko ek saath translate karke executable banata hai (fast execution: C, C++). Interpreter ek-ek line padhkar turant run karta hai (easy debugging: Python, basic shell). Assembler assembly mnemonics ko binary machine code mein badalta hai.',
      },
    ],
    detailedContent: `### 1. Landmark Programming Languages & Their Classic Exam Facts
- **FORTRAN (1957, John Backus, IBM):** *Formula Translation* — the **first widely used High-Level Language (3GL)**, built for scientific & numerical computing.
- **LISP (1958, John McCarthy):** **List Processing** — pioneering **Functional Programming** language rooted in **Lambda Calculus**, historically dominant in **Artificial Intelligence**.
- **COBOL (1959, Grace Hopper et al.):** *Common Business-Oriented Language* — English-like verbose 3GL for banking, payroll, and mainframe business data processing.
- **BASIC & Visual Basic (VB):** Beginner’s All-purpose Symbolic Instruction Code; **Visual Basic** popularized **Event-Driven GUI Programming** (events, event listeners, event handlers, event queue) on Windows.
- **Pascal (1970, Niklaus Wirth):** Structured teaching language emphasizing strong typing and top-down design.
- **C (1972, Dennis Ritchie):** Middle-level / system programming language (top-down procedural design) used to build UNIX.
- **Prolog (1972, Alain Colmerauer):** *Programming in Logic* — declarative 5GL for AI/expert systems; facts and rules end with a **full stop (\`.\`)**; **NOT strongly typed** (dynamically/untyped terms).
- **C++ (1979–1983, Bjarne Stroustrup):** "C with Classes" — multi-paradigm **Bottom-Up Object-Oriented** language (compiled, no automatic garbage collection, no built-in reflection).
- **Python (1991, Guido van Rossum):** High-level, **interpreted**, dynamically typed, **case-sensitive**, indentation-scoped multi-paradigm language (NCERT Class 11–12 & modern AI/Data Science standard).
- **SQL (4GL):** Structured Query Language for declarative relational database manipulation.

### 2. Abstract Data Types (ADTs) & Language Design Support (\`ch14-q0090\`)
To properly implement an **Abstract Data Type (ADT)**, a programming language requires:
1. A **syntactic unit** to encapsulate the type definition and its operations together (e.g., \`class\` in C++/Python/Java).
2. **Information hiding / Access control** (\`private\`/\`protected\`/\`public\`) to hide internal representation details from clients.
3. Support for instantiating variables/objects of the defined type with controlled initialization and destruction.

### 3. Compiler vs Interpreter & Intermediate Bytecode VMs
- **Pure Compilation (C, C++):** Source → Compiler → Machine Code → Fast direct CPU execution; platform-specific binary.
- **Pure Interpretation (Classic Shell/BASIC):** Source read and executed statement-by-statement at runtime; stops at the first runtime/syntax error encountered.
- **Hybrid Compilation + VM (Python, Java, .NET):**
  - **Python (CPython):** Compiles \`.py\` into bytecode (\`.pyc\`) and executes it on the **Python Virtual Machine (PVM)**.
  - **Java:** Compiles \`.java\` to \`.class\` bytecode executed on the **JVM**.
  - **.NET (C#, VB.NET):** Compiles to CIL/MSIL executed by Microsoft’s **Common Language Runtime (CLR)**!`,
    keyPoints: [
      '**1GL** = Machine (binary), **2GL** = Assembly (Assembler), **3GL** = High-Level (`FORTRAN`, `COBOL`, `C`, `C++`, `Python`), **4GL** = Query/Declarative (`SQL`), **5GL** = Logic/AI (`Prolog`).',
      '**LISP** stands for **List Processing** (functional AI language); **Prolog** is a logic programming language (facts/rules end with `.`, **NOT strongly typed**).',
      '**C** follows **Top-Down** procedural design; **C++** follows **Bottom-Up** Object-Oriented design (created by **Bjarne Stroustrup**).',
      'Implementing an **Abstract Data Type (ADT)** requires a syntactic encapsulation unit, information hiding, and controlled instantiation.',
      '**Compiler** translates the whole program ahead of time (fast execution); **Interpreter** executes line-by-line (interactive debugging); **Python** uses interactive prompt `>>>` and bytecode on PVM.',
    ],
    tables: [
      {
        title: 'Compiler vs Interpreter vs Assembler Comparison',
        headers: ['Feature', 'Compiler', 'Interpreter', 'Assembler'],
        rows: [
          ['Input Language', 'High-Level (3GL)', 'High-Level / Scripting', 'Assembly Language (2GL)'],
          ['Translation Unit', 'Entire program at once', 'Line-by-line / statement-by-statement', 'Mnemonic-to-opcode'],
          ['Execution Speed', '**Fast** (native machine code)', 'Slower (translation overhead)', '**Fastest** (direct machine code)'],
          ['Error Reporting', 'Lists all compile-time errors together', 'Stops immediately at first error line', 'Assembly syntax/symbol errors'],
          ['Examples', '`gcc`, `g++`, `clang`', 'CPython REPL, Ruby, Bash', 'MASM, NASM, GAS'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking Python is 100% purely interpreted with zero compilation — CPython actually compiles `.py` to bytecode (`.pyc`) first and then interprets that bytecode on the Python Virtual Machine (PVM).',
      'Thinking Prolog is strongly typed — FALSE! Prolog is dynamically/weakly typed (untyped logical terms); facts and rules terminate with a full stop `.`.',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0060`, `q0084`, `q0052`): C++ uses **Bottom-up** approach and was created by **Bjarne Stroustrup**.',
      'PDF FAQ (`ch14-q0202`, `q0284`, `q0285`): **LISP** = List Processing; **Prolog** facts & rules end with **full stop `.`** and Prolog is **NOT strongly typed**.',
      'PDF FAQ (`ch14-q0090`): Implementing an **ADT** requires syntactic encapsulation, representation hiding, and instantiation support — all three statements are true!',
    ],
    realWorldApplications: ['Enterprise banking (COBOL/Java), systems & game engines (C/C++), AI/ML & web automation (Python), database queries (SQL), compiler toolchains.'],
    connectionsToOtherTopics: ['Python Fundamentals (14-01 Topic 2)', 'C++ OOP (14-01 Topic 6)', 'Compiler 6-Phase Pipeline (14-04 Topic 13)'],
    pdfQuestionIds: ['ch14-q0024', 'ch14-q0052', 'ch14-q0060', 'ch14-q0084', 'ch14-q0090'],
  },

  // ==================== 14-01 Topic 2 ====================
  {
    subChapterId: '14-01',
    title: 'Python Fundamentals (NCERT Class 11–12): Tokens, Mutability, Operators, Control Flow, Random & Functions',
    summaryIntro:
      'Python (NCERT Class 11 & 12 Computer Science core syllabus) is a case-sensitive, dynamically typed, interpreted language prized for clean indentation-based syntax. Mastering interactive mode (`>>>`), identifier rules, mutable vs immutable object semantics, arithmetic/floor-division (`//`), logical (`and/or/not`) and membership (`in`) operators, `range()` loop tracing, `random.randrange()`, default parameter ordering, LEGB scope, recursion, and lambda functions covers every foundational Python MCQ.',
    definitions: [
      {
        term: 'Python Interactive Prompt (`>>>`) & Case Sensitivity',
        englishDefinition:
          'In Python’s Interactive Mode (REPL — Read-Eval-Print Loop), the primary prompt **`>>>`** indicates that the **Python interpreter is ready to take the next instruction** (while `...` is the continuation prompt for multi-line blocks). Python is strictly **case-sensitive** (`Name`, `name`, and `NAME` are distinct identifiers; keywords like `True`, `False`, `None`, `and`, `if` must match exact case!).',
        hinglishExplanation:
          'Python shell mein `>>>` ka matlab hai interpreter aapka agla command lene ke liye ready hai. Python **case-sensitive** hoti hai (isliye `Case insensitive` Python ka feature NAHI hai!).',
      },
      {
        term: 'Mutable vs Immutable Data Types in Python',
        englishDefinition:
          '**Immutable** objects cannot have their value modified in-place after creation (`int`, `float`, `bool`, `complex`, `str`, `tuple`, `frozenset`, `bytes`) — rebinding a variable points it to a new object in memory! **Mutable** objects allow in-place modification without changing object identity `id()` (`list`, `dict`, `set`, `bytearray`).',
        hinglishExplanation:
          'Python mein **Immutable** (`int`, `float`, `str`, `tuple`) objects ko banne ke baad in-place change nahi kar sakte (`s[0] = "A"` → TypeError!), jabki **Mutable** (`list`, `dict`, `set`) mein elements directly badal sakte hain.',
      },
      {
        term: 'Python Operators: Floor Division (`//`), Membership (`in`) & Logical (`and/or/not`)',
        englishDefinition:
          '**`//`** performs floor division (returns quotient rounded down toward `-∞`, e.g., `125 // 13 == 9`, `-7 // 2 == -4`). **`in` / `not in`** are membership operators checking whether an element is present in a sequence/collection. **`and`, `or`, `not`** are Python’s short-circuit logical operators (NOT `&&`, `||`, `!`!).',
        hinglishExplanation:
          '`//=` integer floor division assignment hai (`125 //= 13` → `9`). List/string mein element hai ya nahi check karne ke liye **`in`** operator lagta hai. Logical operators English words **`and`, `or`, `not`** hote hain!',
      },
      {
        term: 'Default Arguments, LEGB Scope & Lambda Functions',
        englishDefinition:
          'In a Python function header, **all non-default (required) parameters MUST appear BEFORE default parameters** (`def f(a, b=10):` is valid; `def f(x=100, y=10, z):` raises **`SyntaxError`**!). Name lookup follows **LEGB** (Local → Enclosing → Global → Built-in); modifying a global variable inside a function requires the `global` keyword. A **`lambda`** creates a compact single-expression anonymous function.',
        hinglishExplanation:
          'Function header mein default value wale parameters hamesha **right side (aakhir)** mein hone chahiye — `def Compu(X=100, Y=10, Z):` mein `Z` bina default ke peeche aa gaya, isliye turant **SyntaxError** aayega!',
      },
    ],
    detailedContent: `### 1. Python Tokens, Keywords & Identifier Rules
- **5 Token Categories:** Keywords (35 reserved words in Python 3.10+: only \`True\`, \`False\`, \`None\` are capitalized; all others like \`and\`, \`def\`, \`while\`, \`try\` are lowercase!), Identifiers, Literals, Operators, Delimiters/Punctuators.
- **Valid Identifier Rules:**
  1. Only letters (\`A-Z, a-z\`), digits (\`0-9\`), and underscore (\`_\`).
  2. **MUST NOT start with a digit** and **MUST NOT contain spaces** or special symbols (\`@\`, \`$\`, \`-\`). E.g., **\`1st Name\`** is INVALID (starts with digit AND has a space!).
  3. **Cannot be a Python keyword** (\`class\`, \`for\`, \`lambda\`, \`global\`).
  4. **Case-sensitive** (\`marks ≠ Marks\`).

### 2. Core Operators & Precedence (High to Low — PEMDAS + Bitwise + Logical)
1. \`()\` Parentheses
2. \`**\` Exponentiation (**Right-to-Left associative!** \`2 ** 3 ** 2 == 2 ** 9 == 512\`, NOT \`64\`!)
3. \`+x, -x, ~x\` Unary
4. \`*, /, //, %\` Multiplication, True Division (always returns \`float\`!), Floor Division, Modulo
5. \`+, -\` Addition, Subtraction
6. \`<<, >>\` Bitwise shifts → \`&\` → \`^\` → \`|\`
7. \`==, !=, <, <=, >, >=, is, is not, in, not in\` Comparisons, Identity, Membership
8. \`not\` → \`and\` → \`or\` Logical operators (lowest!)
- **Compound Floor-Division Trace (\`ch14-q0010\`):** \`x = 125; y = 13; x //= y\` → \`125 = 13 × 9 + 8\`, so \`x = 9\`.

### 3. Control Flow, Truthiness & \`range()\` Traps (Direct PDF Questions!)
- **Falsy Values in Python:** \`False\`, \`None\`, \`0\`, \`0.0\`, \`""\`, \`[]\`, \`()\`, \`{}\`, \`set()\`. Every other value (e.g. \`1\`, \`-5\`, \`"hi"\`) is **Truthy**!
- **Infinite vs Zero-Iteration Loop Trap (\`ch14-q0016\`):**
  - \`while 1 % 1: print("ALWAYS")\` → \`1 % 1 == 0\` (Falsy!), so loop body runs **0 times** (NOT infinite!).
  - Compare with \`while True:\` or \`while 1:\` or \`while 5:\`, which loop **infinitely**!
- **\`range(start, stop, step)\`:** Generates values from \`start\` up to (but **excluding**) \`stop\`, changing by \`step\`:
  - \`range(6, 1, -2)\` yields **\`6, 4, 2\`** (3 iterations — stops before reaching \`1\`!).
  - **PDF Output Trace (\`ch14-q0020\`):**
    \`for I in range(6, 1, -2): print(end='*$$')\`
    Each of the 3 iterations prints empty text terminated by \`'*$$'\` (no newline!) → **\`*$$*$$*$$\`**!
- **Loop \`else\` Clause:** In Python, a \`for...else\` or \`while...else\` block runs **ONLY if the loop terminates normally WITHOUT hitting a \`break\` statement**!

### 4. The \`random\` Module Bounds (\`ch14-q0011\` Classic NCERT Question!)
- **\`random.random()\`:** Float in \`[0.0, 1.0)\` (0.0 inclusive, 1.0 exclusive).
- **\`random.randrange(stop)\`:** Integer in **\`0\` to \`stop - 1\`** (upper bound **EXCLUSIVE**!).
  - Example: \`random.randrange(100)\` gives \`0\` to \`99\`; therefore **\`random.randrange(100) + 1\`** yields minimum **\`1\`** and maximum **\`100\`**!
- **\`random.randint(a, b)\`:** Integer in **\`a\` to \`b\`** (**BOTH endpoints INCLUSIVE**!).

### 5. Functions, Parameter Types, Recursion & Lambda
- **Argument Types:** Positional, Keyword (\`f(y=2, x=1)\`), Default (\`def f(x, y=5):\`), Variable-length \`*args\` (tuple of positional args) and \`**kwargs\` (dict of keyword args).
- **Header Error Rule (\`ch14-q0013\`):** \`def Compu(X=100, Y=10, Z):\` → **SyntaxError: non-default argument follows default argument**.
- **Recursion:** A function calling itself with a mandatory **base case** (otherwise hits Python’s default recursion limit of ~1000 → \`RecursionError\`).
- **Lambda:** \`sq = lambda x: x * x\` (often paired with \`map()\`, \`filter()\`, and \`sorted(..., key=...)\`).`,
    keyPoints: [
      'Python is **case-sensitive** (NOT case-insensitive!), dynamically typed, and uses **`>>>`** to show the interpreter is ready for input.',
      'Immutable types: `int, float, bool, str, tuple`; Mutable types: `list, dict, set` (so "values of *every* variable can be changed in-place" is FALSE!).',
      '`125 //= 13` evaluates to **`9`**; `1 % 1` evaluates to **`0`** (False), so `while 1 % 1:` does **NOT** run infinitely!',
      '`random.randrange(100) + 1` generates integers from **1 to 100** (`randrange` excludes upper bound; `randint(a, b)` includes both!).',
      'Invalid identifier: **`1st Name`** (starts with digit & contains space); Invalid function header: **`def Compu(X=100, Y=10, Z):`** (non-default `Z` after default!).',
      '`for I in range(6, 1, -2): print(end="*$$")` runs 3 times (`I = 6, 4, 2`) and prints **`*$$*$$*$$`**.',
    ],
    tables: [
      {
        title: 'Python Mutable vs Immutable Data Types',
        headers: ['Category', 'Built-In Types', 'In-Place Edit Allowed?', 'Usable as Dict Key / Set Element?'],
        rows: [
          ['**Immutable**', '`int`, `float`, `bool`, `complex`, `str`, `tuple`, `frozenset`', '**No** (creates new object on reassignment)', '**Yes** (hashable, if tuple has immutable items)'],
          ['**Mutable**', '`list`, `dict`, `set`, `bytearray`', '**Yes** (mutates same `id()` in RAM)', '**No** (`TypeError: unhashable type`)'],
        ],
      },
      {
        title: '`random.randrange()` vs `random.randint()` Bounds',
        headers: ['Function Call', 'Minimum Returned', 'Maximum Returned', 'Upper Bound Inclusive?'],
        rows: [
          ['`random.randrange(100)`', '`0`', '`99`', '**No** (exclusive)'],
          ['`random.randrange(100) + 1`', '**`1`**', '**`100`**', 'Shifted by `+1`'],
          ['`random.randint(1, 100)`', '`1`', '`100`', '**Yes** (inclusive)'],
          ['`random.randrange(2, 10, 2)`', '`2`', '`8` (`2,4,6,8`)', '**No** (exclusive)'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Verified Python Fundamentals Trace (Original PDF `ch14-q0010`, `q0011`, `q0016`, `q0020`)',
        language: 'python',
        code: `# 1. Floor-division assignment (ch14-q0010)
x, y = 125, 13
x //= y
print("x =", x)

# 2. range(6, 1, -2) with print(end='*$$') (ch14-q0020)
for i in range(6, 1, -2):
    print(end='*$$')
print()

# 3. while 1 % 1 executes 0 times because 1 % 1 == 0 (ch14-q0016)
count = 0
while 1 % 1:
    count += 1
print("Loop executions:", count)`,
        output: `x = 9
*$$*$$*$$
Loop executions: 0`,
        explanation: 'Confirms exact outputs for floor division `125 // 13 = 9`, negative-step `range(6, 1, -2)` giving 3 iterations (`6, 4, 2`), and `1 % 1 == 0` terminating the `while` loop immediately.',
      },
    ],
    workedExamples: [
      {
        title: 'Tracing `range(6, 1, -2)` & Default Parameter Validity (Original PDF `ch14-q0013`, `q0020`)',
        problem: '(a) Trace `for I in range(6, 1, -2): print(end="*$$")`. (b) Why does `def Compu(X=100, Y=10, Z):` raise a SyntaxError?',
        steps: [
          '(a) `range(6, 1, -2)` starts at `6`, steps by `-2`, stops while value `> 1`.',
          'Values generated: `I = 6` (prints `*$$`), `I = 4` (prints `*$$`), `I = 2` (prints `*$$`). Next value `0` is `≤ 1`, so loop stops.',
          'Since `print()` has no positional args and `end="*$$"`, output is concatenated on one line: **`*$$*$$*$$`**.',
          '(b) Python forbids any non-default parameter (`Z`) after a parameter with a default value (`X=100, Y=10`). Fixing it requires moving `Z` first: `def Compu(Z, X=100, Y=10):`.',
        ],
        finalAnswer: '(a) `*$$*$$*$$`  |  (b) SyntaxError: non-default parameter `Z` cannot follow default parameters.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A classic NCERT Python trap: `int` division with `/` ALWAYS returns a `float` in Python 3 (`10 / 2 == 5.0`), whereas `//` returns `int` if both operands are `int` (`10 // 2 == 5`).',
      'Python exponentiation `**` is Right-to-Left associative: `2 ** 3 ** 2 = 2 ** (3 ** 2) = 512`, NOT `(2 ** 3) ** 2 = 64`!',
    ],
    commonMisconceptions: [
      'Thinking `randrange(100)` can return `100` — FALSE! `randrange(100)` returns `0..99`; only `randint(0, 100)` can return `100`!',
      'Thinking `&&` or `||` are valid Python logical operators — FALSE! Python strictly uses `and`, `or`, `not`.',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0001`, `q0006`, `q0007`, `q0015`): Presence in list = **`in`**; NOT a feature of Python = **Case insensitive**; `>>>` = **Interpreter ready to take instruction**; Logical operator = **`and`**.',
      'PDF FAQ (`ch14-q0010`–`q0013`, `q0016`, `q0020`): `125 //= 13` → **`9`**; `randrange(100)+1` → **1 and 100**; invalid ID → **`1st Name`**; invalid header → **`def Compu(X=100, Y=10, Z):`**; non-infinite loop → **`while 1 % 1:`**; output → **`*$$*$$*$$`**.',
    ],
    realWorldApplications: ['Scripting & task automation, web backends (Django/FastAPI), AI/ML model prototyping, CBSE/NCERT Class 11–12 academic computing.'],
    connectionsToOtherTopics: ['Python Data Structures (14-01 Topic 3)', 'Python File & Exception Handling (14-01 Topic 4)'],
    pdfQuestionIds: ['ch14-q0001', 'ch14-q0006', 'ch14-q0007', 'ch14-q0009', 'ch14-q0010', 'ch14-q0011', 'ch14-q0012', 'ch14-q0013', 'ch14-q0015', 'ch14-q0016', 'ch14-q0020'],
  },

  // ==================== 14-01 Topic 3 ====================
  {
    subChapterId: '14-01',
    title: 'Python Data Structures: Strings & Slicing, Lists, Tuples, Sets, Dictionaries & Stacks Using Lists',
    summaryIntro:
      'Python’s built-in container types — Strings, Lists, Tuples, Sets, and Dictionaries — power almost every NCERT Class 11–12 program and competitive MCQ. Mastering positive/negative indexing (`str1[-3]`), slicing `[start:stop:step]`, list conversions (`list("PEACE")`), the single-element Tuple trailing-comma trap (`("Good Day")` is `str`!), dictionary key-value association and duplicate key overwriting, valid dictionary methods, and Stack LIFO operations using Lists guarantees full marks.',
    definitions: [
      {
        term: 'String & Negative Indexing / Slicing',
        englishDefinition:
          'A **String (`str`)** is an ordered, **immutable** sequence of Unicode characters. Python supports **0-based forward indexing** (`0` to `n-1`) and **negative backward indexing** (`-1` = last character, `-2` = second-last, `-n` = first). `len(s)` returns the character count.',
        hinglishExplanation:
          'String immutable hoti hai aur piche se index `-1` se shuru hota hai: `"All the Best"` mein `-1` = `\'t\'`, `-2` = `\'s\'`, `-3` = `**\'e\'**`! Character count ke liye **`len()`** function use hota hai.',
      },
      {
        term: 'List vs Tuple (The Single-Element Comma Trap!)',
        englishDefinition:
          'A **List (`[...]`)** is an ordered, **mutable**, heterogeneous sequence supporting indexing, slicing, and in-place mutation (`append`, `extend`, `insert`, `pop`, `remove`, `sort`). A **Tuple (`(...)`)** resembles a list in every way except it is **immutable**. Crucially, parentheses alone around a single value do NOT create a tuple: `Msg = ("Good Day")` has type **`str`**, whereas `Msg = ("Good Day",)` (with a trailing comma!) is a **`tuple`**!',
        hinglishExplanation:
          'List mutable (`[]`) aur Tuple immutable (`()`) hai. Ek element wala tuple banane ke liye **trailing comma `,`** zaroori hai — `Msg = ("Good Day")` sirf grouping parentheses hain, isliye uska data type **String** hoga, Tuple nahi!',
      },
      {
        term: 'Dictionary (`dict`) — Organization by Association',
        englishDefinition:
          'A **Dictionary (`{key: value}`)** is an unordered/insertion-ordered **mutable** mapping that organizes information by **key-value association** (hashing), NOT by numeric index position. Keys must be **unique and immutable**; duplicate keys in a literal silently overwrite earlier values with the latest value!',
        hinglishExplanation:
          'Dictionary data ko index/position se nahi balki **Association (key → value)** se store karti hai. Agar ek hi key do baar aaye (`{10: "Ten", 100: "Hundred", 10: "Decimal"}`), toh aakhiri value purani ko overwrite kar deti hai (`{10: "Decimal", 100: "Hundred"}`)!',
      },
      {
        term: 'Set (`set`) & Stack Implementation Using Python Lists',
        englishDefinition:
          'A **Set (`{a, b}`)** is a mutable, unordered collection of **unique** immutable elements supporting mathematical union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`). A **Stack (LIFO)** in NCERT Python is implemented cleanly using a `list` with **`append(x)`** for Push (`O(1)` amortized) and **`pop()`** for Pop (`O(1)`).',
        hinglishExplanation:
          'Set mein duplicate elements nahi rehte (empty set `set()` se banta hai, `{}` empty dict hota hai!). NCERT mein Stack ko Python list se banate hain: Push = `stack.append(x)` aur Pop = `stack.pop()`.',
      },
    ],
    detailedContent: `### 1. Strings & Slicing Rules (\`ch14-q0004\`, \`q0005\`)
- **\`len(s)\`:** Returns total number of characters (including spaces!). E.g., \`len("All the Best") == 12\`.
- **Indexing Trace (\`ch14-q0005\`):** \`str1 = 'All the Best'\`
  - Backward indices: \`-1='t', -2='s', -3='e', -4='B', -5=' '\`. Therefore **\`str1[-3] == 'e'\`**!
- **Slicing \`s[start:stop:step]\`:**
  - \`s[::-1]\` reverses the entire string!
  - Out-of-range slice indices do **NOT** raise \`IndexError\` (they clamp safely), unlike single indexing \`s[100]\`!
- **Key String Methods:** \`upper()\`, \`lower()\`, \`title()\`, \`strip()\`, \`split(sep)\`, \`join(iterable)\`, \`find(sub)\` (returns \`-1\` if absent) vs \`index(sub)\` (raises \`ValueError\` if absent), \`replace(old, new)\`, \`isdigit()\`, \`isalpha()\`, \`isalnum()\`.

### 2. Lists, List Comprehensions & \`list()\` Conversion (\`ch14-q0019\`)
- **\`list(iterable)\`:** Breaks any iterable (like a string!) into individual elements:
  - **\`Txt = list('PEACE')\`** → **\`['P', 'E', 'A', 'C', 'E']\`**!
- **\`append(x)\` vs \`extend(iterable)\`:**
  - \`L = [1, 2]; L.append([3, 4])\` → \`[1, 2, [3, 4]]\` (adds 1 nested element).
  - \`L = [1, 2]; L.extend([3, 4])\` → \`[1, 2, 3, 4]\` (appends each element individually).
- **Deletion Methods:** \`L.pop(idx)\` (removes & returns by index, default last), \`L.remove(val)\` (removes first occurrence by value), \`del L[i:j]\`, \`L.clear()\`.
- **\`L.sort()\` vs \`sorted(L)\`:** \`L.sort()\` sorts in-place and returns \`None\`; \`sorted(L)\` returns a new sorted list leaving \`L\` unchanged.
- **List Comprehension:** \`[x*x for x in range(1, 6) if x % 2 == 1]\` → \`[1, 9, 25]\`.

### 3. Tuples & Sets
- **Single-Element Tuple Trap (\`ch14-q0018\`):**
  - \`Msg = ('Good Day')\` → **\`type(Msg)\` is \`<class 'str'>\`**!
  - \`Msg = ('Good Day',)\` → **\`type(Msg)\` is \`<class 'tuple'>\`**!
- **Tuple Packing & Unpacking:** \`t = 10, 20, 30\` packs a tuple; \`a, b, c = t\` unpacks it; \`a, b = b, a\` swaps two variables in one line!
- **Empty Set Trap:** \`{}\` creates an empty **Dictionary**, NOT a Set! Always use \`set()\` for an empty set.

### 4. Dictionaries: Valid vs Invalid Methods (\`ch14-q0003\`, \`q0008\`, \`q0014\`, \`q0017\`)
- **Declaration (\`ch14-q0008\`):** \`Student = {'SUBJECT': 'Compiler', 'Marks': '50', 'Grade': 'C'}\` → **Dictionary**.
- **Duplicate Key Overwrite (\`ch14-q0014\`):** \`Num = {10: 'Ten', 100: 'Hundred', 10: 'Decimal'}\` → **\`{10: 'Decimal', 100: 'Hundred'}\`**!
- **Valid Dictionary Methods:** \`keys()\`, \`values()\`, \`items()\`, \`get(k, default)\`, \`pop(k)\`, \`popitem()\`, \`update(d2)\`, \`clear()\`, \`copy()\`, \`setdefault()\`, \`fromkeys()\`.
- **INVALID Dictionary Method (\`ch14-q0017\`):** **\`remove()\` does NOT exist on Python \`dict\`** (it is a \`list\`/\`set\` method — dicts use \`pop(key)\` or \`del d[key]\`!).

### 5. Implementing a LIFO Stack Using a Python List (NCERT Class 12)
- \`stack = []\`
- **Push:** \`stack.append(item)\`
- **Pop:** Check underflow (\`if not stack: print("Underflow")\`) else \`stack.pop()\`
- **Peek/Top:** \`stack[-1]\``,
    keyPoints: [
      'A **Tuple** resembles a list except it is **immutable**; `Msg = ("Good Day")` has type **`str`** (needs trailing comma `("Good Day",)` to be a tuple!).',
      'Dictionaries organize data by **Association** (key-value), not position; duplicate keys overwrite earlier values (`{10: "Ten", 100: "Hundred", 10: "Decimal"}` → `{10: "Decimal", 100: "Hundred"}`).',
      '**`remove()`** is an **INVALID** method on a Python dictionary (use `pop(key)` or `del d[key]`).',
      '`len(s)` returns character count; for `str1 = "All the Best"`, **`str1[-3]` is `\'e\'`**; **`list("PEACE")`** produces **`[\'P\', \'E\', \'A\', \'C\', \'E\']`**.',
      'NCERT Stack using Python `list`: Push = `append(x)`, Pop = `pop()`, Peek = `stack[-1]`.',
    ],
    tables: [
      {
        title: 'Python Built-In Containers Comparison (String, List, Tuple, Set, Dict)',
        headers: ['Type', 'Syntax', 'Ordered?', 'Mutable?', 'Duplicates Allowed?', 'Access Method'],
        rows: [
          ['`str`', `"'abc'"`, 'Yes', '**No**', 'Yes', 'Index / Slice'],
          ['`list`', '`[1, 2, 3]`', 'Yes', '**Yes**', 'Yes', 'Index / Slice'],
          ['`tuple`', '`(1, 2,)`', 'Yes', '**No**', 'Yes', 'Index / Slice'],
          ['`set`', '`{1, 2, 3}`', 'No', '**Yes**', '**No** (unique)', 'Membership `in` / Iteration'],
          ['`dict`', '`{"a": 1}`', 'Insertion (3.7+)', '**Yes**', 'Keys: **No**; Values: Yes', '**Key Association** (`d[k]`)'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Verified Python Container Traps & Stack Operations (Original PDF `ch14-q0005`, `q0014`, `q0018`, `q0019`)',
        language: 'python',
        code: `str1 = 'All the Best'
print("str1[-3]:", repr(str1[-3]))          # 'e'

Msg = ('Good Day')
SingleTuple = ('Good Day',)
print("Types:", type(Msg).__name__, type(SingleTuple).__name__)

Txt = list('PEACE')
print("list('PEACE'):", Txt)

Num = {10: 'Ten', 100: 'Hundred', 10: 'Decimal'}
print("Num:", Num)

# Stack (LIFO) using Python list
stack = []
stack.append(10); stack.append(20); stack.append(30)
print("Popped:", stack.pop(), "| Top now:", stack[-1])`,
        output: `str1[-3]: 'e'
Types: str tuple
list('PEACE'): ['P', 'E', 'A', 'C', 'E']
Num: {10: 'Decimal', 100: 'Hundred'}
Popped: 30 | Top now: 20`,
        explanation: 'Demonstrates exact PDF exam outputs for negative string indexing, the single-element tuple comma trap, `list("PEACE")`, dictionary duplicate-key overwrite, and LIFO stack ops.',
      },
    ],
    workedExamples: [
      {
        title: 'Dictionary Key Overwrite & Negative Index Verification (Original PDF `ch14-q0005`, `q0014`)',
        problem: 'Predict the output of (a) `str1 = "All the Best"; print(str1[-3])` and (b) `Num = {10: "Ten", 100: "Hundred", 10: "Decimal"}; print(Num)`.',
        steps: [
          '(a) Count backwards from the end of `"All the Best"`: `-1` → `\'t\'`, `-2` → `\'s\'`, `-3` → `\'e\'`.',
          '(b) Python evaluates dict literal pairs left-to-right: inserts `10: "Ten"`, inserts `100: "Hundred"`, then sees key `10` again and overwrites its value in-place with `"Decimal"`.',
          'Resulting dict has 2 keys: `{10: "Decimal", 100: "Hundred"}`.',
        ],
        finalAnswer: '(a) `\'e\'`  |  (b) `{10: \'Decimal\', 100: \'Hundred\'}`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A `tuple` is immutable, yet if it contains a mutable element like a `list` (`t = (1, [2, 3])`), you CAN mutate the inner list (`t[1].append(4)` succeeds!), because the tuple’s reference itself didn’t change!',
    ],
    commonMisconceptions: [
      'Thinking `("Good Day")` is a Tuple just because of parentheses — FALSE! Without a trailing comma, parentheses only group an expression, so `type(("Good Day"))` is **`str`**!',
      'Calling `d.remove(key)` on a Python dictionary — raises `AttributeError`! Always use `d.pop(key)` or `del d[key]`.',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0002`, `q0003`, `q0004`, `q0008`): Immutable list-like sequence = **Tuple**; Dict organizes by = **Association**; String length = **`len()`**; `{key: val}` = **Dictionary**.',
      'PDF FAQ (`ch14-q0005`, `q0014`, `q0017`, `q0018`, `q0019`): `str1[-3]` = **`\'e\'`**; Duplicate key `10` = **`{10: \'Decimal\', 100: \'Hundred\'}`**; Invalid dict method = **`remove()`**; `Msg = (\'Good Day\')` = **String**; `list(\'PEACE\')` = **`[\'P\',\'E\',\'A\',\'C\',\'E\']`**.',
    ],
    realWorldApplications: ['JSON API payload parsing (`dict`/`list`), NLP text tokenization (`str` slicing), undo/redo stacks (`list.append/pop`), fast O(1) deduplication (`set`).'],
    connectionsToOtherTopics: ['Python Fundamentals (14-01 Topic 2)', 'Python File Handling & Pandas (14-01 Topic 4)'],
    pdfQuestionIds: ['ch14-q0002', 'ch14-q0003', 'ch14-q0004', 'ch14-q0005', 'ch14-q0008', 'ch14-q0014', 'ch14-q0017', 'ch14-q0018', 'ch14-q0019'],
  },

  // ==================== 14-01 Topic 4 ====================
  {
    subChapterId: '14-01',
    title: 'Python File Handling (Text, Binary `pickle`, CSV), Exception Handling, MySQL Connectivity & NumPy/Pandas/Matplotlib',
    summaryIntro:
      'NCERT Class 12 Computer Science & Informatics Practices places heavy weight on persistent storage (Text, Binary `pickle`, and `csv` files), runtime error management (`try/except/else/finally/raise`), Python-MySQL database connectivity, and the Python Data Science stack (NumPy arrays, Pandas Series & DataFrame, Matplotlib plotting). Mastering every file mode, `readlines()` vs `readline()`, `pickle.dump/load`, and exception flow unlocks high-scoring practical questions.',
    definitions: [
      {
        term: 'Text vs Binary (`pickle`) vs CSV Files in Python',
        englishDefinition:
          '**Text files** store human-readable ASCII/Unicode characters with EOL translations (`open(f, "r"/"w"/"a")`). **Binary files** store raw bytes/serialized Python objects via the **`pickle`** module (`"rb"/"wb"/"ab"` using `pickle.dump(obj, f)` for serialization/pickling and `pickle.load(f)` for deserialization/unpickling). **CSV files** (Comma-Separated Values) store tabular spreadsheet records in plain text using the **`csv`** module (`csv.reader`, `csv.writer`).',
        hinglishExplanation:
          'Text files mein plain characters hote hain (`read()`, `readline()`, `readlines()`). Binary files mein Python objects (list/dict) ko direct byte stream mein save karne ke liye **`pickle`** module (`dump`/`load`) lagta hai. CSV spreadsheet data ke liye **`csv`** module use hota hai.',
      },
      {
        term: 'Exception Handling (`try / except / else / finally / raise`)',
        englishDefinition:
          'In Python, **runtime (execution) errors** (like `ZeroDivisionError`, `FileNotFoundError`, `ValueError`, `EOFError`) can be caught and gracefully handled using **`try...except`** blocks. Optional **`else`** executes only if no exception occurred; **`finally`** ALWAYS executes (ideal for closing files/connections); **`raise`** manually triggers an exception.',
        hinglishExplanation:
          'Chalte program mein aane wale **Runtime/Execution errors** ko crash hone se bachane ke liye **`try...except`** use hota hai (`SyntaxError` compile/parse time par aata hai, use runtime `try` nahi pakad sakta!). `finally` hamesha chalta hai chahe error aaye ya na aaye.',
      },
      {
        term: 'NumPy, Pandas (Series & DataFrame) & Matplotlib',
        englishDefinition:
          '**NumPy** provides fast homogeneous N-dimensional arrays (`ndarray`) and vectorized math. **Pandas** provides labeled tabular data structures — 1D **Series** and 2D **DataFrame** (rows = index, columns = named Series) with `loc` (label-based) and `iloc` (integer-position-based) indexing. **Matplotlib (`matplotlib.pyplot`)** generates 2D charts (line `plot`, `bar`, `hist`, `scatter`).',
        hinglishExplanation:
          'NCERT Informatics Practices ka Data Science trio: fast arrays/math ke liye **NumPy**, Excel-jaisi 1D Series aur 2D DataFrame tables ke liye **Pandas**, aur graphs/charts banane ke liye **Matplotlib**!',
      },
    ],
    detailedContent: `### 1. Text File Handling & Context Manager (\`with open\`) (\`ch14-q0023\`)
- **Why \`with open("NOTES.TXT", "r") as F:\`?** Automatically closes the file upon exiting the block, even if an exception occurs (no manual \`F.close()\` needed!).
- **Reading Methods Comparison:**
  - \`F.read(n)\`: Reads \`n\` characters (or entire file as a single \`str\` if \`n\` omitted).
  - \`F.readline()\`: Reads **one single line** (including trailing \`\\n\`) as a \`str\`.
  - \`F.readlines()\`: Reads **all lines** and returns a **\`list\` of strings** (one element per line)!
    - **PDF Question (\`ch14-q0023\`):** To display the total number of lines in \`NOTES.TXT\`:
      \`with open("NOTES.TXT", "r") as F: Line = F.readlines(); print(len(Line))\`!
- **File Pointer Methods:** \`F.tell()\` returns current byte offset; \`F.seek(offset, whence)\` repositions cursor (\`0\`=start, \`1\`=current, \`2\`=end).
- **File Modes:** \`"r"\` (read, error if missing), \`"w"\` (write, **truncates** existing file!), \`"a"\` (append, keeps existing data), \`"r+"\` (read+write, no truncate), \`"w+"\` (read+write, truncates), \`"rb"/"wb"/"ab"\` (binary equivalents).

### 2. Binary File Handling (\`pickle\` Module — \`ch14-q0022\`) & CSV Files
- **\`pickle\` Module:** Required in NCERT Python to create and read **binary files** storing structured Python objects (lists, dictionaries, tuples):
  - **Write (Pickling / Serialization):** \`import pickle; pickle.dump(data_obj, bin_file)\`
  - **Read (Unpickling / Deserialization):** Loop \`pickle.load(bin_file)\` inside \`try ... except EOFError: break\` to read until end-of-file!
- **\`csv\` Module:**
  - Open with \`newline=''\` on Windows to avoid blank extra lines: \`open("data.csv", "w", newline="")\`.
  - \`writer = csv.writer(f); writer.writerow([...]); writer.writerows([[...], [...]])\`.
  - \`reader = csv.reader(f)\` iterates row-by-row yielding each row as a list of strings.

### 3. Python Exception Handling (\`ch14-q0021\`)
- **Syntax Errors vs Exceptions:** Syntax errors violate grammar rules before execution starts; **Execution / Runtime Errors (Exceptions)** occur while code runs and are handled via **\`try...except\`**.
- **Built-in Exceptions to Know:** \`ZeroDivisionError\`, \`NameError\`, \`TypeError\`, \`ValueError\`, \`IndexError\`, \`KeyError\`, \`FileNotFoundError\`, \`IOError\`, \`EOFError\`, \`ImportError\`, \`OverflowError\`.

### 4. Modules, Packages & Python-MySQL Connectivity (NCERT Class 12)
- **Importing Modules:** \`import math\`, \`from math import sqrt, pi\`, \`import pandas as pd\`.
- **Standard 6-Step Python-MySQL Flow (\`mysql.connector\`):**
  1. \`import mysql.connector\`
  2. \`con = mysql.connector.connect(host="localhost", user="root", passwd="...", database="school")\`
  3. \`cur = con.cursor()\`
  4. \`cur.execute("SELECT * FROM student")\` (for \`INSERT/UPDATE/DELETE\`, MUST call **\`con.commit()\`**!)
  5. Fetch results: \`cur.fetchone()\` (1 tuple), \`cur.fetchmany(n)\` (list of \`n\` tuples), \`cur.fetchall()\` (all rows as list of tuples); \`cur.rowcount\` gives row count.
  6. \`con.close()\`.

### 5. Python Data Science Trio (NumPy, Pandas, Matplotlib)
- **NumPy:** \`np.array([1,2,3])\`, \`arr.shape\`, \`arr.ndim\`, \`arr.dtype\`, \`np.zeros()\`, \`np.arange()\`, element-wise vector operations (\`a + b\`, \`a * 2\`).
- **Pandas:**
  - \`pd.Series(data, index=...)\` (1D labeled array); \`pd.DataFrame(dict_or_list)\` (2D labeled table).
  - **\`df.loc[row_label, col_label]\`:** Label-based slicing (**stop label is INCLUSIVE!**).
  - **\`df.iloc[row_pos, col_pos]\`:** Integer-position slicing (**stop index is EXCLUSIVE!**).
  - Missing data: \`df.isna()\`, \`df.dropna()\`, \`df.fillna(0)\`; CSV I/O: \`pd.read_csv()\`, \`df.to_csv()\`.
- **Matplotlib:** \`import matplotlib.pyplot as plt; plt.plot(x, y); plt.bar(x, y); plt.hist(data); plt.xlabel(...); plt.title(...); plt.savefig("fig.png"); plt.show()\`.`,
    keyPoints: [
      'Execution / Runtime errors in Python are handled using **`try...except`** (with optional `else` and always-running `finally`).',
      'The **`pickle`** module (`pickle.dump()` / `pickle.load()`) is used to create and read **binary files** in Python.',
      '`F.readlines()` returns a **list of all lines**, so **`print(len(Line))`** displays the total number of lines in the file.',
      'Python-MySQL requires **`con.commit()`** after DML (`INSERT`/`UPDATE`/`DELETE`) and uses `fetchone()`, `fetchmany(n)`, or `fetchall()` on a cursor.',
      'In Pandas, **`loc`** uses **labels (inclusive stop)** while **`iloc`** uses **integer positions (exclusive stop)**.',
    ],
    codeSnippets: [
      {
        title: 'Python Text Line Count, Binary `pickle` & `try...except` Handling (Original PDF `ch14-q0021`–`q0023`)',
        language: 'python',
        code: `import pickle, io

# 1. Counting lines via readlines() (ch14-q0023)
sample_text = io.StringIO("Line 1\\nLine 2\\nLine 3\\n")
lines = sample_text.readlines()
print("Total lines:", len(lines))

# 2. Binary serialization using pickle (ch14-q0022)
buf = io.BytesIO()
pickle.dump({"roll": 101, "name": "Asha"}, buf)
buf.seek(0)
print("Unpickled record:", pickle.load(buf))

# 3. Runtime exception handling via try...except (ch14-q0021)
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Caught runtime error safely!")
finally:
    print("Cleanup complete.")`,
        output: `Total lines: 3
Unpickled record: {'roll': 101, 'name': 'Asha'}
Caught runtime error safely!
Cleanup complete.`,
        explanation: 'Demonstrates `len(F.readlines())`, binary object persistence via `pickle.dump/load`, and runtime exception handling with `try...except...finally`.',
      },
    ],
    commonMisconceptions: [
      'Confusing `readline()` (reads ONE line as a `str`) with `readlines()` (reads ALL lines as a `list` of strings) — `len(F.readline())` gives characters in line 1, while `len(F.readlines())` gives the number of lines!',
      'Forgetting `con.commit()` after `INSERT`/`UPDATE`/`DELETE` in `mysql.connector` — changes roll back when the connection closes!',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0021`): Execution/Runtime errors in Python can be handled using **`try...except`**.',
      'PDF FAQ (`ch14-q0022`): Module required to create a binary file in Python → **`pickle`**.',
      'PDF FAQ (`ch14-q0023`): After `Line = F.readlines()`, print line count using **`print(len(Line))`**.',
      'PDF FAQ (`ch14-q0281`): Spreadsheet text files with values separated by comma/semicolon → **Comma-Separated Values (CSV)**.',
    ],
    realWorldApplications: ['ETL log parsers, ML model checkpointing (`pickle`/`joblib`), MySQL-backed school/ERP apps, Pandas/Matplotlib analytics dashboards.'],
    connectionsToOtherTopics: ['Python Data Structures (14-01 Topic 3)', 'C++ File Streams & Exceptions (14-01 Topic 7)'],
    pdfQuestionIds: ['ch14-q0021', 'ch14-q0022', 'ch14-q0023'],
  },

  // ==================== 14-01 Topic 5 ====================
  {
    subChapterId: '14-01',
    title: 'C++ Fundamentals, I/O Streams, Arrays, Pointers, References, Dynamic Memory & Functions',
    summaryIntro:
      'Over 120 questions in Subchapter 14-01 test C++ programming mastery! This module thoroughly covers C++ basics: `<iostream>`, `cin` (`>>` extraction) & `cout` (`<<` insertion), manipulators, namespaces, `bool`/`void`/wide-char `L`, escape sequences, loops (`while` vs `do-while`, dangling `else`), operator associativity, arrays (`rank()`, `is_array()`, sparse matrices), pointers & function-pointer declarations, reference aliases (`&`), `new`/`delete[]`, and functions (`inline`, overloading, pass-by-value/pointer/reference).',
    definitions: [
      {
        term: 'Insertion (`<<`), Extraction (`>>`), Manipulators & `namespace`',
        englishDefinition:
          'In `<iostream>`, **`<<`** is the **insertion (put-to)** operator used with `cout` to display formatted values (overloaded from bitwise left-shift), and **`>>`** is the **extraction (get-from)** operator used with `cin` to read input; both resolve type conversions at **execution time**. **Manipulators** (`endl`, `setw`, `setprecision`, `fixed`, `setfill`) format streams (`unset()` is NOT a C++ manipulator!). A **`namespace`** defines a **scope** for identifiers to avoid name collisions.',
        hinglishExplanation:
          '`cout <<` = **Insertion operator** (screen par data bhejna); `cin >>` = **Extraction operator** (keyboard se input lena). `namespace` identifiers ka **scope** define karta hai taaki naam clash na hon.',
      },
      {
        term: 'Pointers (`*`), Indirection & Reference Variables (`&`)',
        englishDefinition:
          'The unary **`*`** (Indirection / Dereference) operator accesses the value at the memory address stored in a pointer. A **Reference (`int& y = x;`)** creates an **alias** to an existing variable — any change to `y` directly modifies `x`, and `&` is used to pass objects by reference in C++. Note: pointer arithmetic is **NOT allowed on `void *`**!',
        hinglishExplanation:
          'Pointer address rakhta hai aur `*` (Indirection operator) us address ki value nikalta hai. **Reference (`int &y = x`)** usi variable ka doosra naam (alias) hai — `y` badloge toh `x` bhi turant badal jayega!',
      },
      {
        term: 'Inline Functions & Function Overloading',
        englishDefinition:
          '**Inline functions** request the compiler to expand the function body directly at the call site, reducing **function-call overhead** (best for small, simple functions — NOT large/complicated functions!). **Function Overloading** allows multiple functions with the same name but **different parameter lists** (number, type, or order of arguments); the compiler sets up a separate function for each definition. **Return type alone CANNOT distinguish overloaded functions!**',
        hinglishExplanation:
          'Chhote functions ki call overhead kam karne ke liye **`inline`** lagate hain (bade complex functions inline nahi hone chahiye). **Function Overloading** mein naam same par **argument list alag** honi chahiye — sirf return type alag karne se overloading nahi hoti!',
      },
      {
        term: 'Sparse Matrix & Array Type Traits (`rank()`, `is_array()`)',
        englishDefinition:
          'An **Array** is a contiguous container storing elements of similar data types; its `n`-th element (1-based) is **`array[n - 1]`** (3rd element = `A[2]`). In C++ `<type_traits>`, **`std::rank<T>::value`** returns the **dimension** of an array, and **`std::is_array<T>::value`** checks whether a type is an array. An `m × n` matrix is a **Sparse Matrix** if **total zero elements > `(m * n) / 2`**.',
        hinglishExplanation:
          'Array mein index `0` se chalta hai (isliye `n`-th element `a[n-1]` aur 3rd element `A[2]`). C++ `<type_traits>` mein `rank()` array ki dimension aur `is_array()` array check karta hai. Aadhe se zyada elements zero hon (`zeros > m*n/2`) toh matrix **Sparse Matrix** kehlati hai.',
      },
    ],
    detailedContent: `### 1. C++ Lexical Basics, Types & Control Flow Traps (Direct PDF Questions!)
- **Keywords = Reserved words** (e.g., \`int\`, \`virtual\`, \`mutable\`, \`extern\`; note **\`implicit\`** is **NOT** a C++ keyword!). Every C++ statement terminates with a **semicolon (\`;\`)**. Valid multi-line comments MUST close with \`*/\` (\`/*Comment*\` is INVALID!).
- **Data Types:**
  - **\`bool\`** holds exactly **2** values (\`true\` / \`false\`).
  - **\`void\`** specifies a function returns nothing AND/OR takes no parameters (both I and II true in \`ch14-q0139\`!).
  - **Wide-character constant** begins with the prefix letter **\`L\`** (e.g., \`L'A'\`, \`L"Hello"\`).
  - **Escape sequence** (\`\\n\`, \`\\t\`, \`\\f\`, \`\\0\`) consumes exactly **1 character** in memory!
  - **Control string** in C/C++ \`printf/scanf\` contains 3 classifications: **Format specifiers**, **White-space characters**, and **Non-white-space characters**.
- **Operators & Associativity:**
  - **Assignment \`=\`**: **Right-to-Left** associativity.
  - **Array element access \`[]\`**: **Left-to-Right** associativity.
  - **Compound Modulo Trap (\`ch14-q0092\`):** \`x %= 2;\` means \`x = x % 2;\` (**NOT** \`x = x / 2;\`!).
  - **\`*ptrdata++\` (\`ch14-q0109\`):** Postfix \`++\` has HIGHER precedence than unary \`*\`, so \`*ptrdata++\` is strictly evaluated as **\`*(ptrdata++)\`**!
- **Control Flow Traps:**
  - **\`while\` vs \`do-while\`:** \`while\` is entry-controlled (may run **0 times**); \`do-while\` is exit-controlled (runs **at least once**). Saying "both execute at least once" is FALSE!
  - **Dangling \`else\` (\`ch14-q0091\`):** Regardless of indentation, an \`else\` ALWAYS pairs with the **nearest unmatched \`if\`** (\`if #2\`)!
  - **Infinite Loops (\`ch14-q0093\`, \`q0128\`):** \`while(5) { cout << "Hello"; }\` prints **infinite** times; \`for (; f ;)\` starting with \`f = 1\` and \`f++\` is treated as repeating **forever** in classic textbook questions (until signed overflow UB).

### 2. Pointers, Complex Declarations, References & Dynamic Memory
- **Valid Pointer Constructs:**
  - If \`float *ptr;\`, then **\`++ptr\`** is valid (advances by \`sizeof(float)\` bytes); \`int C, *PTR; PTR = &C;\` is TRUE!
  - \`int p, double *fp = &p;\` is **INVALID** (cannot mix two different base types in one comma declaration + type mismatch!).
  - Pointer reassignment (\`ch14-q0113\`): \`int a=10, b=20; int *p=&a, *q=&b; p=q;\` → now **both \`p\` and \`q\` point to \`b\`**!
  - Double pointer trace (\`ch14-q0147\`): \`a=3; p=&a; q=&p; b = 2 * (**q + *p) = 2 * (3 + 3) =\` **\`12\`**!
  - Void pointer (\`ch14-q0111\`): Pointer arithmetic CANNOT be done on \`void*\` (size unknown), and in older/exam conventions \`void*\` cannot directly dereference/invoke class members.
- **Decoding Complex C++ Declarations (Clockwise/Spiral Rule — Direct PDF Qs!):**
  - **\`int (*FPTR)(char*)\` (\`ch14-q0082\`):** \`FPTR\` is a **pointer to a function** taking \`char*\` and returning \`int\`.
  - **\`int (*p[5])()\` (\`ch14-q0110\`):** \`p\` is an **array of 5 pointers to functions** returning \`int\`.
- **Reference Alias Trace (\`ch14-q0117\`):** \`int x; int& y = x; y = 25; x = 2*x + 30;\` → \`y=25\` sets \`x=25\`, then \`x = 50 + 30 = 80\` → **\`x = 80, y = 80\`**!
- **Dynamic Memory (\`delete\` vs \`delete[]\` & \`delete NULL\`):**
  - **\`delete p;\`** frees a single object allocated with \`new T\`; **\`delete[] arr;\`** frees an entire array allocated with \`new T[n]\` (calling destructors for every element!).
  - **\`int *ptr = NULL; delete ptr;\` (\`ch14-q0058\`):** Completely **safe no-op** in Standard C++ (deleting a null pointer does nothing and causes no crash!).

### 3. Functions, Scope, Storage Classes & Code Output Traces
- **\`main()\` in C++ (\`ch14-q0063\`):** \`main()\` is a **user-defined function** (the programmer writes its body; only its signature/entry-point name is recognized by the startup runtime).
- **Function Prototype (\`ch14-q0141\`):** Specifies **function name**, **return type**, and **number & types of arguments**. Cannot pass a **Header file** as a function argument (\`ch14-q0071\`)!
- **Storage Class with Global Visibility:** **\`extern\`** (\`ch14-q0069\`).
- **Bit-Counting Loop (\`ch14-q0105\`):** \`while(n) { b += n & 1; n >>= 1; }\` counts the **number of \`1\`s** in the binary representation of \`n\`!
- **Pre/Post Increment Trace (\`ch14-q0148\`):** \`x = 33; z = x++ + 17;\` → \`z = 33 + 17 = 50\`, \`x = 34\`. Next \`y = ++z - ++x;\` → \`z = 51\`, \`x = 35\`, \`y = 51 - 35 = 16\` → **\`x = 35, y = 16, z = 51\`**!
- **Double-Reverse String Loop (\`ch14-q0106\`):** Swapping \`w[i]\` with \`w[x-i-1]\` for \`i = 0\` to \`x-1\` (the FULL length instead of \`x/2\`!) reverses the string TWICE, outputting the **original order**!
- **Scope Resolution Operator:** In C++, the scope resolution operator is **\`::\`** (used to access global variables or define class members outside the class like \`X::~X()\`).`,
    keyPoints: [
      '`cout <<` = **Insertion** operator; `cin >>` = **Extraction** operator (both resolve conversions at **execution time**); `unset()` is **NOT** a C++ manipulator; `namespace` defines a **scope**.',
      '`bool` holds **2** values; wide-char literal starts with **`L`**; escape sequence = **1** char; `implicit` is **NOT** a C++ keyword; `main()` is **user-defined**.',
      '`*ptrdata++` evaluates as **`*(ptrdata++)`**; `int (*FPTR)(char*)` = pointer to function taking `char*` returning `int`; `int (*p[5])()` = array of 5 pointers to functions.',
      '`delete` frees a single object; `delete[]` frees an array; `delete NULL` is a safe no-op; `&` creates a reference alias (`y=25; x=2*x+30` → both `80`).',
      '**Inline functions** reduce call overhead (must be small/simple, NOT large/complicated); **overloaded functions** must differ in parameter lists (NOT return type alone!).',
      'In `<type_traits>`, `rank()` returns array dimension and `is_array()` checks array type; Sparse Matrix has `zeros > (m * n) / 2`; `extern` has global visibility.',
    ],
    codeSnippets: [
      {
        title: 'Verified C++ Pointers, References & Increment Output Traces (Original PDF `ch14-q0117`, `q0147`, `q0148`)',
        language: 'cpp',
        code: `#include <iostream>
using namespace std;

int main() {
    // 1. Reference alias (ch14-q0117)
    int x; int& y = x;
    y = 25; x = 2 * x + 30;
    cout << "x=" << x << " y=" << y << "\\n";

    // 2. Double pointer (ch14-q0147)
    int a = 3, *p = &a, **q = &p;
    int b = 2 * (**q + *p);
    cout << "b=" << b << "\\n";

    // 3. Increment expression (ch14-q0148)
    int u = 33, v, w;
    w = u++ + 17;      // w = 50, u = 34
    v = ++w - ++u;     // w = 51, u = 35, v = 16
    cout << "u=" << u << " v=" << v << " w=" << w << "\\n";
    return 0;
}`,
        output: `x=80 y=80
b=12
u=35 v=16 w=51`,
        explanation: 'Confirms exact runtime outputs for three high-frequency C++ PDF output questions.',
      },
    ],
    workedExamples: [
      {
        title: 'Step-by-Step Trace of `z = x++ + 17; y = ++z - ++x;` (Original PDF `ch14-q0148`)',
        problem: 'Given `int x = 33, y, z; z = x++ + 17; y = ++z - ++x;`, find final values of `x, y, z`.',
        steps: [
          'Initially `x = 33`.',
          '`z = x++ + 17`: post-increment uses old `x` (`33`), so `z = 33 + 17 = 50`, and then `x` increments to `34`.',
          '`y = ++z - ++x`: pre-increment updates `z` to `51` and `x` to `35` BEFORE subtracting.',
          '`y = 51 - 35 = 16`.',
        ],
        finalAnswer: '`x = 35, y = 16, z = 51`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A `for (int i = 0; i < len; i++)` swap of `w[i]` and `w[len - i - 1]` swaps every pair TWICE (once before midpoint, once after), restoring the original string! To reverse a string, loop only up to `len / 2`.',
    ],
    commonMisconceptions: [
      'Thinking `int *p = NULL; delete p;` crashes — FALSE! Standard C++ guarantees `delete nullptr/NULL` is completely safe and does nothing.',
      'Thinking `else` matches whichever `if` it is visually aligned with — C++ ignores indentation; `else` ALWAYS binds to the nearest inner unmatched `if`!',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0025`, `q0026`, `q0049`–`q0051`, `q0080`): Array = container of similar types; `n`-th element = `array[n-1]`; 3rd element = `cout << A[2]`; `rank()` = dimension; `is_array()` = checks array; 2 types of arrays (1D & multi-D).',
      'PDF FAQ (`ch14-q0034`, `q0042`, `q0056`, `q0072`): Inline reduces call overhead (not large/complicated); overloaded functions must differ in args (compiler creates separate functions).',
      'PDF FAQ (`ch14-q0085`–`q0088`, `q0135`–`q0142`): Statement terminator = `;`; `<<` = insertion; `>>` = extraction; `*` = indirection; `cin/cout` conversions = execution time; `=` = Right-to-Left.',
    ],
    realWorldApplications: ['High-frequency trading systems, Unreal Engine game codebases, browser engines (Chromium/V8), embedded robotics & OS drivers.'],
    connectionsToOtherTopics: ['C++ Classes, Constructors & Destructors (14-01 Topic 6)', 'C++ Inheritance, Polymorphism & STL (14-01 Topic 7)'],
    pdfQuestionIds: ['ch14-q0025', 'ch14-q0026', 'ch14-q0030', 'ch14-q0031', 'ch14-q0034', 'ch14-q0038', 'ch14-q0039', 'ch14-q0041', 'ch14-q0042', 'ch14-q0045', 'ch14-q0048', 'ch14-q0049', 'ch14-q0050', 'ch14-q0051', 'ch14-q0056', 'ch14-q0057', 'ch14-q0058', 'ch14-q0062', 'ch14-q0063', 'ch14-q0067', 'ch14-q0069', 'ch14-q0071', 'ch14-q0072', 'ch14-q0080', 'ch14-q0081', 'ch14-q0082', 'ch14-q0083', 'ch14-q0085', 'ch14-q0086', 'ch14-q0088', 'ch14-q0091', 'ch14-q0092', 'ch14-q0093', 'ch14-q0094', 'ch14-q0095', 'ch14-q0100', 'ch14-q0101', 'ch14-q0103', 'ch14-q0105', 'ch14-q0106', 'ch14-q0107', 'ch14-q0109', 'ch14-q0110', 'ch14-q0111', 'ch14-q0112', 'ch14-q0113', 'ch14-q0114', 'ch14-q0117', 'ch14-q0118', 'ch14-q0119', 'ch14-q0124', 'ch14-q0128', 'ch14-q0131', 'ch14-q0133', 'ch14-q0135', 'ch14-q0137', 'ch14-q0138', 'ch14-q0139', 'ch14-q0140', 'ch14-q0141', 'ch14-q0142', 'ch14-q0147', 'ch14-q0148', 'ch14-q0150', 'ch14-q0151'],
  },

  // ==================== 14-01 Topic 6 ====================
  {
    subChapterId: '14-01',
    title: 'C++ Object-Oriented Programming: Classes vs Structs, Constructors, Destructors, `static` & `friend` Functions',
    summaryIntro:
      'Classes, encapsulation, object lifecycle (Constructors & Destructors), `static` class members, and `friend` functions represent the single highest-density OOP cluster in Subchapter 14-01. Mastering default visibility (`class` = `private`, `struct` = `public`), copy constructors vs shallow/deep copy, destructor invocation order (`virtual ~Base()`), `static` member rules, and `friend` non-member access guarantees precision on every C++ OOP question.',
    definitions: [
      {
        term: 'Class vs Structure (`struct`) & Data Hiding in C++',
        englishDefinition:
          'In C++, a `class` and a `struct` are nearly identical (both support member functions, constructors, and inheritance), differing ONLY in default access: members (and default inheritance) of a **`class`** are **`private` by default**, whereas members of a **`struct`** are **`public` by default**. Blocking outside access to `private` members enforces **Data Hiding**.',
        hinglishExplanation:
          'C++ mein `class` aur `struct` ka mukhya antar default access hai: **`class` mein by default `private`**, aur **`struct` mein by default `public`**! Bahar se private data access karne par error aana **Data Hiding** kehlata hai.',
      },
      {
        term: 'Constructors (Default, Parameterized, Copy) & Shallow vs Deep Copy',
        englishDefinition:
          'A **Constructor** is a special member function sharing the exact class name, having **NO return type** (not even `void`), and **can be overloaded** (cannot be `virtual`). If no constructor is declared, the compiler generates a **Default Constructor**. A **Copy Constructor** (`ClassName(const ClassName &obj)`) initializes a new object from an existing object (`Student S2 = S1;`). Member-by-member copying is a **Shallow Copy** (shares raw pointers), whereas allocating separate memory for pointed resources is a **Deep Copy**.',
        hinglishExplanation:
          'Constructor ka naam class jaisa hota hai, koi return type nahi hota, aur overload ho sakta hai. `Student S1;` → Default constructor; `Student S2 = S1;` → **Copy Constructor**! Har member ko seedha copy karna **Shallow Copy** kehlata hai.',
      },
      {
        term: 'Destructor (`~ClassName()`) & Virtual Destructors',
        englishDefinition:
          'A **Destructor** (`~ClassName()`, defined outside class as `X::~X()`) takes **no arguments**, has **no return type**, cannot be overloaded, and automatically cleans up when an object goes out of scope or is `delete`d. An **unnamed class cannot have a destructor** (no class name to prefix with `~`!). Declaring a base-class destructor **`virtual`** ensures the **Derived destructor runs BEFORE the Base destructor** when deleting through a `Base*` pointer!',
        hinglishExplanation:
          'Destructor ka syntax `~ClassName()` (`X::~X()`) hota hai. Construction order: **Base → Derived**; Destruction order (ultha!): **Derived → Base**! Polymorphic deletion ke liye Base destructor `virtual` hona zaroori hai.',
      },
      {
        term: '`friend` Function & `static` Member Function',
        englishDefinition:
          'A **`friend` function** is a **NON-member function** granted direct access to a class’s **`private`, `protected`, and `public`** members (`ch14-q0035`, `q0077`, `q0089`). A **`static` data member** is shared across all objects of the class; a **`static` member function** has no `this` pointer and can access **ONLY other `static` members** of the same class.',
        hinglishExplanation:
          '**`friend` function** class ka member NAHI hota, phir bhi class ke private/protected/public data ko seedha access kar sakta hai. **`static` member function** bina object ke call hota hai aur sirf `static` members ko hi access kar sakta hai.',
      },
    ],
    detailedContent: `### 1. Access Specifiers & Member Functions
- The three valid C++ access specifiers are **\`public\`**, **\`private\`**, and **\`protected\`** (**\`mutable\`** is a storage/const-override specifier, **NOT** an access specifier — \`ch14-q0130\`!).
- Access specifier labels (\`private:\`, \`protected:\`, \`public:\`) may appear **in any order and any number of times** inside a class declaration (\`ch14-q0129\`, \`q0132\`).
- A function declared inside a class is a **Member Function** and can always access all data members of the class to which it belongs.

### 2. Constructor & Destructor Rules (Heavy PDF Frequency!)
- **Constructor Properties (\`ch14-q0064\`):**
  - (A) **Can be overloaded** — TRUE (e.g., \`STOCK()\`, \`STOCK(float P)\`, \`STOCK(STOCK &S)\` — \`ch14-q0097\`–\`q0099\`!).
  - (B) **Does NOT have a return type** — TRUE!
  - Cannot be \`virtual\` or \`static\`.
- **Which Constructor Is Called? (\`ch14-q0043\`, \`q0097\`–\`q0099\`):**
  - \`Student S1;\` → **Default constructor**.
  - \`STOCK S1(20);\` → **Parameterized constructor**.
  - \`Student S2 = S1;\` or \`Student S2(S1);\` → **Copy constructor**!
- **Virtual Destructor Order (\`ch14-q0108\`):**
  \`\`\`cpp
  Base *b = new Derived();
  delete b;
  \`\`\`
  When \`Base\` has \`virtual ~Base()\`:
  1. \`Base\` constructor executes → \`"Base Const"\`
  2. \`Derived\` constructor executes → \`"Derived Const"\`
  3. On \`delete b\`, \`Derived\` destructor executes → \`"Derived dest"\`
  4. \`Base\` destructor executes → \`"Base dest"\`
  - **Exact Output:** **\`Base Const Derived Const Derived dest Base dest\`**!
- **Unnamed Class (\`ch14-q0047\`):** \`class { ... } obj;\` — legal in C++, but it **cannot have a constructor or destructor** because it has no class name!

### 3. \`friend\` Functions vs \`static\` Members
- **\`friend\` Function Traps (\`ch14-q0089\`, \`q0120\`):**
  - Saying "Friend functions are members of a class" is **WRONG**! They are external (non-member) functions declared inside the class with \`friend\`.
  - Can access \`private\`, \`protected\`, AND \`public\` members directly through an object parameter.
  - Friendship is **not symmetric** (if A is friend of B, B is not automatically friend of A) and **not inherited**.
- **\`static\` Members (\`ch14-q0125\`, \`q0143\`):**
  - A \`static\` data member has a single shared copy across all objects of the class (must be defined outside the class).
  - A \`static\` member function can access **ONLY static data members / static functions** of that class, and is called as \`ClassName::func()\`.

### 4. Features NOT Supported Natively in C++ (\`ch14-q0123\`, \`q0126\`)
- Unlike Java/C#, C++ does **NOT** provide **Automatic Garbage Collection** (developers use RAII / smart pointers / \`delete\`) and does **NOT** provide native runtime **Reflection**!`,
    keyPoints: [
      'In C++, default access is **`private`** for `class` and **`public`** for `struct`; attempting to access private data externally triggers a **Data Hiding** error.',
      'Valid access specifiers: `private`, `protected`, `public` (in any order, any number of times; `mutable` is NOT an access specifier!).',
      'Constructors have **no return type**, **can be overloaded**, and `Student S1; Student S2 = S1;` calls **Default constructor, then Copy constructor**.',
      'Destructor syntax = `~classname()` (`X::~X()`); an unnamed class **cannot have a destructor**; `virtual ~Base()` gives **`Base Const → Derived Const → Derived dest → Base dest`**.',
      '**`friend`** functions are **NOT members** of a class, yet can access **`public`, `private`, and `protected`** members; **`static`** member functions can access **ONLY `static` members**.',
      'C++ does **NOT** support **Automatic Garbage Collection** or native **Reflection**.',
    ],
    tables: [
      {
        title: 'Constructors vs Destructors vs `friend` vs `static` Functions in C++',
        headers: ['Feature', 'Member of Class?', 'Overloadable?', 'Can Be `virtual`?', 'Accesses `private` Data?'],
        rows: [
          ['Constructor `X()`', 'Yes', '**Yes**', '**No**', 'Yes'],
          ['Destructor `~X()`', 'Yes', '**No**', '**Yes** (essential in base class!)', 'Yes'],
          ['`friend` Function', '**No** (non-member!)', 'Yes', 'No', '**Yes** (via object)'],
          ['`static` Member Fn', 'Yes', 'Yes', '**No**', '**Only `static` members**'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Virtual Destructor Construction & Destruction Order (Original PDF `ch14-q0108`)',
        language: 'cpp',
        code: `#include <iostream>
using namespace std;

class Base {
public:
    Base() { cout << "Base Const "; }
    virtual ~Base() { cout << "Base dest"; }
};
class Derived : public Base {
public:
    Derived() { cout << "Derived Const "; }
    ~Derived() { cout << "Derived dest "; }
};

int main() {
    Base* ptr = new Derived();
    delete ptr;
    return 0;
}`,
        output: `Base Const Derived Const Derived dest Base dest`,
        explanation: 'Constructors execute Base → Derived; because `~Base()` is `virtual`, `delete ptr` cleanly invokes `~Derived()` BEFORE `~Base()`.',
      },
    ],
    commonMisconceptions: [
      'Thinking `friend` functions are member functions of the class — FALSE! They are non-member functions and do NOT receive a `this` pointer.',
      'Thinking `Student S2 = S1;` calls the assignment operator `operator=` — FALSE! Because `S2` is being *initialized* for the first time, it calls the **Copy Constructor** (`S2 = S1;` on an already-existing `S2` calls `operator=`).',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0036`, `q0055`, `q0144`, `q0149`): `struct` members default to **public**; `class` members default to **private**.',
      'PDF FAQ (`ch14-q0033`, `q0037`, `q0047`, `q0108`): Destructor = `~classname()`, `X::~X()`; unnamed class has no destructor; virtual destructor output = **Base Const Derived Const Derived dest Base dest**.',
      'PDF FAQ (`ch14-q0035`, `q0077`, `q0089`, `q0120`, `q0125`, `q0143`): `friend` is NOT a member yet accesses public/private/protected; `static` member function accesses ONLY static members.',
      'PDF FAQ (`ch14-q0122`, `q0123`, `q0126`, `q0127`, `q0136`): Member-by-member copy = **Shallow** copy; C++ lacks **Automatic Garbage Collection** and **Reflection**.',
    ],
    realWorldApplications: ['RAII resource guards (`std::unique_ptr`, `std::lock_guard`), deep-copy string/matrix classes, operator `<<` overloaded as `friend` functions.'],
    connectionsToOtherTopics: ['C++ Fundamentals (14-01 Topic 5)', 'C++ Inheritance, Polymorphism & STL (14-01 Topic 7)'],
    pdfQuestionIds: ['ch14-q0028', 'ch14-q0033', 'ch14-q0035', 'ch14-q0036', 'ch14-q0037', 'ch14-q0043', 'ch14-q0047', 'ch14-q0054', 'ch14-q0055', 'ch14-q0064', 'ch14-q0068', 'ch14-q0077', 'ch14-q0087', 'ch14-q0089', 'ch14-q0097', 'ch14-q0098', 'ch14-q0099', 'ch14-q0102', 'ch14-q0108', 'ch14-q0120', 'ch14-q0122', 'ch14-q0123', 'ch14-q0125', 'ch14-q0126', 'ch14-q0127', 'ch14-q0129', 'ch14-q0130', 'ch14-q0132', 'ch14-q0136', 'ch14-q0143', 'ch14-q0144', 'ch14-q0149'],
  },

  // ==================== 14-01 Topic 7 ====================
  {
    subChapterId: '14-01',
    title: 'C++ Inheritance, Virtual Functions, Operator Overloading, Templates, STL Iterators, File Streams & Exceptions',
    summaryIntro:
      'Advanced C++ OOP features — Inheritance Visibility Modes (`public`/`protected`/`private`), Virtual Inheritance (solving the Diamond Problem), Runtime Polymorphism (`virtual` functions & Abstract Classes), Operator Overloading restrictions, Generic Templates, STL Reverse Iterators, `<fstream>` hierarchy, and `try/throw/catch` exception handling — are tested repeatedly in Subchapter 14-01.',
    definitions: [
      {
        term: 'Inheritance Visibility Modes & Virtual Inheritance',
        englishDefinition:
          'Inheritance lets a derived class reuse base **data members** and member functions (Single, Multi-level `Activity → Teacher → SUPW`, Multiple, Hierarchical, Hybrid). Regardless of mode, base **`private` members are ALWAYS inaccessible** directly in the derived class! **Virtual Inheritance** (`class B : virtual public A`) prevents duplicate copies of a common grandparent base class in diamond multiple inheritance.',
        hinglishExplanation:
          'Base class ke `private` members kabhi bhi derived class mein directly accessible nahi hote (chahe public, protected ya private inheritance ho!). Diamond problem mein grandparent class ki 2 duplicate copies banne se rokne ke liye **`virtual` inheritance** use hota hai.',
      },
      {
        term: 'Runtime Polymorphism, Virtual Functions & Abstract Class',
        englishDefinition:
          '**Runtime Polymorphism** (dynamic binding via vtable/vptr) in C++ is implemented using **`virtual` functions** (note: a `virtual` function **CANNOT be `static`**!). An **Abstract Class** is a base class containing **at least one pure virtual function** (`virtual void draw() = 0;`) and cannot be instantiated directly.',
        hinglishExplanation:
          'C++ mein runtime polymorphism **`virtual` functions** se milta hai (`virtual` function kabhi `static` nahi ho sakta!). Jis base class mein kam se kam ek pure virtual function (`= 0`) ho, use **Abstract Class** kehte hain — iska object nahi ban sakta.',
      },
      {
        term: 'Operator Overloading & Non-Overloadable Operators',
        englishDefinition:
          '**Operator Overloading** lets normal C++ operators (`+`, `<<`, `==`, `[]`) act in custom ways on user-defined class types. Exactly **5 C++ operators CANNOT be overloaded**: **`.` (dot / member access)**, **`.*` (pointer-to-member)**, **`::` (scope resolution)**, **`?:` (ternary conditional)**, and **`sizeof`**!',
        hinglishExplanation:
          'Yaad rakhne ka golden rule — sirf 5 operators C++ mein overload **NAHI** ho sakte: **`.` (dot)**, **`.*`**, **`::` (scope resolution)**, **`?:`**, aur **`sizeof`**! Baaki lagbhag sab (`+`, `-`, `<<`, `[]`, `new`) overload ho sakte hain.',
      },
      {
        term: 'Templates, STL Reverse Iterators, File Streams & Exceptions',
        englishDefinition:
          '**Function Templates** (providing **2 levels of generalization** — algorithm + data type; implicitly deduced from call arguments) and **Class Templates** (must be explicitly instantiated with `<T>`) enable generic programming. An STL **reverse iterator** is **incremented (`++rit`)** to move **backward** through a container! File I/O uses **`ifstream`** (read), **`ofstream`** (write), **`fstream`** (both), and **`fstreambase`**. Risky code goes inside **`try`**; **Synchronous** exceptions arise from program code (e.g., out-of-range index), while **Asynchronous** exceptions arise externally (e.g., keyboard interrupt).',
        hinglishExplanation:
          'STL mein **reverse iterator** ko piche chalane ke liye **`++` (increment)** karte hain! Text file read karne ke liye `ifstream F("NOTES.TXT");` lagta hai. Risky code **`try`** block mein rakhte hain — array out-of-range **Synchronous** aur keyboard interrupt **Asynchronous** exception hai.',
      },
    ],
    detailedContent: `### 1. C++ Inheritance Access Visibility Matrix (Exam Goldmine — \`ch14-q0032\`, \`q0061\`, \`q0074\`, \`q0078\`, \`q0079\`, \`q0096\`)
| Base Member Access | \`public\` Inheritance | \`protected\` Inheritance | \`private\` Inheritance |
|---|---|---|---|
| \`public\` in Base | **\`public\`** in Derived | **\`protected\`** in Derived | **\`private\`** in Derived |
| \`protected\` in Base | **\`protected\`** in Derived | **\`protected\`** in Derived | **\`private\`** in Derived |
| \`private\` in Base | **Inaccessible** | **Inaccessible** | **Inaccessible** |

- **Key Exam Deductions:**
  - Under **\`public\` inheritance** (\`class circle : public point\`): \`circle\` inherits from \`point\` (NOT \`point\` from \`circle\`! — \`ch14-q0032\`!). Derived class accesses base \`public\` and \`protected\` members, NOT \`private\`.
  - Under **\`protected\` inheritance** (\`class B : protected A\`): Base’s \`public\` members become \`protected\` in \`B\`, so an **object of \`B\` CANNOT access base’s \`public\` data from outside** (\`ch14-q0061\`), YET a **second derived class \`C : protected B\` CAN still access \`protected\` & \`public\` base variables** (still NO access to \`private\` — \`ch14-q0079\`)!
  - Under **\`private\` inheritance**: \`private\` methods of Base are **Inaccessible** in Derived (\`ch14-q0074\`), and Base’s \`public\`/\`protected\` become \`private\` in Derived (blocked from grandchildren!).

### 2. Virtual Functions, Operator Overloading & Templates
- **Virtual Function Rules (\`ch14-q0040\`, \`q0053\`, \`q0065\`):**
  - Enables runtime polymorphism via Base pointer/reference.
  - **Cannot be \`static\`** (needs \`this\` pointer / vptr!).
  - Pure virtual function \`virtual void f() = 0;\` makes the class an **Abstract Class**.
- **Operators That CANNOT Be Overloaded (\`ch14-q0070\`, \`q0116\`, \`q0121\`):**
  - **\`.\` (dot / structure member reference)**, **\`.*\`**, **\`::\` (scope resolution)**, **\`?:\`**, and **\`sizeof\`**.
- **Templates (\`ch14-q0066\`, \`q0076\`, \`q0115\`):**
  - Function templates and class templates are **NOT instantiated in the exact same way** (function templates deduce type parameters automatically from arguments, whereas class templates require explicit \`Box<int>\` syntax!).
  - Function templates provide **2 levels of generalization** (parameterized by values AND by types).
  - Templates are type-safe and maintainable, though claiming "templates are always more efficient than macros" is the classic false trap in \`ch14-q0076\` (macros do raw zero-overhead text substitution, whereas templates can increase binary code bloat if instantiated for many types).

### 3. C++ File Stream Hierarchy (\`<fstream>\` — \`ch14-q0044\`, \`q0145\`) & Exceptions (\`ch14-q0104\`, \`q0146\`)
- **\`fstreambase\`:** Base class providing common file-stream operations (\`open()\`, \`close()\`, \`filebuf\`) for \`ifstream\`, \`ofstream\`, and \`fstream\`.
- **\`ifstream\`:** Input file stream — reads from files: **\`ifstream F("NOTES.TXT");\`** (\`ch14-q0044\`).
- **\`ofstream\`:** Output file stream — creates/writes to files.
- **\`fstream\`:** Bidirectional stream supporting **simultaneous input and output** on files!
- **Exception Handling:** \`try { /* code that may throw */ } catch (Type e) { /* handle */ }\`.
  - **Synchronous Exceptions:** Caused by program execution logic (e.g., **Out-of-range index**, division by zero, bad \`new\` allocation).
  - **Asynchronous Exceptions:** Caused by external events outside program flow (e.g., **Keyboard interrupts**, hardware signals).`,
    keyPoints: [
      'Base `private` members are **ALWAYS inaccessible** in derived classes; under `protected` inheritance, derived objects cannot access base `public` data externally, though a second derived class can.',
      '**Virtual inheritance** avoids multiple copies of a shared base class in diamond inheritance; `Activity → Teacher → SUPW` is **Multi-level inheritance**.',
      'Polymorphism uses **`virtual` functions** (cannot be `static`!); an **Abstract class** has at least one **pure virtual function (`= 0`)**.',
      'Cannot be overloaded in C++: **`.` (dot / structure reference)**, **`.*`**, **`::` (scope resolution)**, **`?:`**, **`sizeof`**.',
      'To use an STL **reverse iterator**, **increment (`++`)** it to move backward! `ifstream F("NOTES.TXT");` opens a text file for reading.',
      'Risky code goes in **`try`** block; Out-of-range index = **Synchronous** exception; Keyboard interrupt = **Asynchronous** exception.',
    ],
    tables: [
      {
        title: 'C++ `<fstream>` File Stream Classes & Roles (Original PDF `ch14-q0145`)',
        headers: ['Stream Class', 'Header', 'Primary Role'],
        rows: [
          ['`fstreambase`', '`<fstream>`', 'Common base class for file streams (`open`, `close`)'],
          ['`ifstream`', '`<fstream>`', 'Input operations (reading from files, e.g., `ifstream F("NOTES.TXT");`)'],
          ['`ofstream`', '`<fstream>`', 'Output operations (writing to files)'],
          ['`fstream`', '`<fstream>`', 'Simultaneous input and output operations on files'],
        ],
      },
    ],
    commonMisconceptions: [
      'Decrementing (`--`) an STL `reverse_iterator` to move backward — WRONG! You **increment (`++`)** a `reverse_iterator` to step backward from `rbegin()` toward `rend()`!',
      'Thinking `::` or `.` can be overloaded in C++ — FALSE! Scope resolution (`::`), member access (`.`), `.*`, `?:`, and `sizeof` can NEVER be overloaded.',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0027`, `q0044`, `q0046`, `q0059`): Reverse iterator → **Increment to move backward**; Read file → **`ifstream F("NOTES.TXT");`**; `Activity→Teacher→SUPW` → **Multi-level inheritance**; Avoid duplicate base copies → **Virtual inheritance**.',
      'PDF FAQ (`ch14-q0029`, `q0040`, `q0053`, `q0065`, `q0070`, `q0116`, `q0121`): Custom operator on new type = **Overloaded**; Polymorphism = **Virtual functions** (NOT `static`); Abstract class = ≥1 pure virtual fn; Non-overloadable = **`.` (dot / structure reference), `::` (scope resolution)**.',
      'PDF FAQ (`ch14-q0104`, `q0145`, `q0146`): Abnormal-termination code block = **`try`**; Out-of-range = **Synchronous**, Keyboard interrupt = **Asynchronous**.',
    ],
    realWorldApplications: ['STL containers & generic algorithms (`std::vector`, `std::sort`), plugin architectures via abstract C++ interfaces, binary/text file serialization (`<fstream>`).'],
    connectionsToOtherTopics: ['C++ Classes & Destructors (14-01 Topic 6)', 'Shift-Reduce Parsing & Compilers (14-04 Topic 13)'],
    pdfQuestionIds: ['ch14-q0027', 'ch14-q0029', 'ch14-q0032', 'ch14-q0040', 'ch14-q0044', 'ch14-q0046', 'ch14-q0053', 'ch14-q0059', 'ch14-q0061', 'ch14-q0065', 'ch14-q0066', 'ch14-q0070', 'ch14-q0073', 'ch14-q0074', 'ch14-q0075', 'ch14-q0076', 'ch14-q0078', 'ch14-q0079', 'ch14-q0096', 'ch14-q0104', 'ch14-q0115', 'ch14-q0116', 'ch14-q0121', 'ch14-q0134', 'ch14-q0145', 'ch14-q0146'],
  },
];

const ch14Part2 = [
  // ==================== 14-02 Topic 8 ====================
  {
    subChapterId: '14-02',
    title: 'AI Foundations, Intelligent Agents (PEAS), Search Strategies (BFS/DFS/A*/Minimax), CSPs & Classical Planning (STRIPS)',
    summaryIntro:
      'Artificial Intelligence builds rational agents capable of perceiving environments, searching huge state spaces, playing adversarial games, satisfying constraints, and planning multi-step action sequences. Mastering Russell & Norvig’s 4 AI categories, PEAS & Agent types, Uninformed vs Informed Search (BFS, DFS, DLS, IDDFS, UCS, Greedy Best-First, A* `f(n) = g(n) + h(n)` admissibility/consistency/dominance), Online Search, Minimax & Alpha-Beta Pruning, CSPs, and STRIPS/Planning Graphs covers the entire AI search & planning syllabus.',
    definitions: [
      {
        term: 'Artificial Intelligence (4 Categories) & The Turing Test',
        englishDefinition:
          'Russell & Norvig organize definitions of **Artificial Intelligence** into 4 quadrants: **(1) Thinking Humanly** (cognitive modeling), **(2) Thinking Rationally** (laws of thought/logic), **(3) Acting Humanly** (Alan Turing’s **Turing Test** — 1950, indistinguishability from a human interrogator via NLP, KR, reasoning, ML), and **(4) Acting Rationally** (rational agents maximizing expected performance).',
        hinglishExplanation:
          'AI ka lakshya machine ko intelligent banana hai — 4 classic categories: **Thinking Humanly, Thinking Rationally, Acting Humanly (Turing Test), Acting Rationally**.',
      },
      {
        term: 'Intelligent Agents, PEAS & Uncertain Environments',
        englishDefinition:
          'An **Agent** perceives its environment via **sensors** and acts via **actuators**; its task environment is specified by **PEAS** (**Performance measure, Environment, Actuators, Sensors**). An environment is **uncertain** if it is **not fully observable OR not deterministic** (`ch14-q0178`). Five agent types: **Simple Reflex** (acts ONLY on current percept, ignoring percept history!), **Model-Based Reflex** (maintains internal world state), **Goal-Based**, **Utility-Based** (maps states to happiness/utility scores), and **Learning Agent**. A **Multi-Agent System (MAS)** comprises multiple autonomous agents with diverse objectives and communication abilities.',
        hinglishExplanation:
          '**Simple Reflex Agent** sirf current percept dekhta hai (past history ignore karta hai). Environment tab **uncertain** hota hai jab woh fully observable na ho ya non-deterministic ho. **PEAS** = Performance, Environment, Actuators, Sensors.',
      },
      {
        term: 'A* Search (`f(n) = g(n) + h(n)`), Admissibility, Consistency & Dominance',
        englishDefinition:
          '**A* Search** evaluates each node by **`f(n) = g(n) + h(n)`**, where `g(n)` is exact path cost from start to `n` and `h(n)` is heuristic estimated cost from `n` to goal. A heuristic is **Admissible** if it **never overestimates** true cost (`0 ≤ h(n) ≤ h*(n)`), guaranteeing A* Tree-Search optimality! It is **Consistent (Monotonic)** if `h(n) ≤ c(n, a, n\') + h(n\')`, guaranteeing A* Graph-Search optimality! Given admissible heuristics `h_1, ..., h_m` with none dominating the others, the best composite admissible heuristic is **`h(n) = max{h_1(n), ..., h_m(n)}`**! A* expands **every node with `f(n) < C*`** (where `C*` is optimal goal cost).',
        hinglishExplanation:
          'A* mein `f(n) = g(n) + h(n)`: agar `h(n)` kabhi true cost se zyada estimate na kare (**Admissible**), toh A* hamesha optimal path dhoondhta hai! Multiple admissible heuristics mein best combine karne ka formula **`h(n) = max(h_1, ..., h_m)`** hota hai!',
      },
      {
        term: 'CSP (Constraint Satisfaction Problem) & STRIPS Classical Planning',
        englishDefinition:
          'A **CSP** defines variables, domains, and **constraints stated as arithmetic equations/inequalities or relations that bind variable values** (e.g., Map Coloring, Sudoku, N-Queens). **STRIPS** (Stanford Research Institute Problem Solver) represents classical planning actions via **Preconditions**, **Add List**, and **Delete List** (NOT related to NLP!). A **Planning Graph** is a **sequence of alternating state/literal levels and action levels**; dropping negative (delete) effects from every action schema produces a **relaxed planning problem** for admissible planning heuristics.',
        hinglishExplanation:
          'CSP mein variables ki values ko equations/inequalities (constraints) baandhte hain. **STRIPS** classical AI planning ka representation hai (Precondition + Add/Delete effects; NLP se iska lena-dena nahi!). Planning graph **levels ki sequence** hota hai.',
      },
    ],
    detailedContent: `### 1. Uninformed (Blind) vs Informed (Heuristic) Search Strategies
Let \`b\` = branching factor, \`d\` = shallowest goal depth, \`m\` = maximum tree depth, \`C*\` = optimal cost, \`ε\` = min step cost:
1. **Uninformed (No Domain Knowledge):**
   - **BFS (Breadth-First Search — FIFO Queue):** Complete, Optimal (if unit step costs), Time & Space = **\`O(b^d)\`** (huge memory!).
   - **UCS (Uniform-Cost Search — Priority Queue by \`g(n)\`):** Complete, Optimal for any positive step costs!
   - **DFS (Depth-First Search — LIFO Stack):** NOT complete (infinite loops), NOT optimal, Time \`O(b^m)\`, Space = **\`O(b·m)\`** (linear memory!).
   - **DLS (Depth-Limited Search):** DFS bounded by limit \`l\` (incomplete if \`l < d\`).
   - **IDDFS (Iterative Deepening DFS):** Runs DLS for \`l = 0, 1, 2, ...\` — combines **BFS completeness & optimality** with **DFS linear space \`O(b·d)\`**!
2. **Informed (Heuristic \`h(n)\`):**
   - **Greedy Best-First Search:** Expands lowest \`h(n)\` only — fast, but NOT optimal and NOT complete in graphs.
   - **A* Search:** Expands lowest \`f(n) = g(n) + h(n)\` — **Complete & Optimally Efficient** (no other optimal algorithm with the same consistent heuristic expands fewer nodes!). Expands ALL nodes with **\`f(n) < C*\`**, some with \`f(n) = C*\`, and ZERO nodes with \`f(n) > C*\` (\`ch14-q0181\`)!
3. **Local & Online Search:**
   - **Hill Climbing:** Greedy local neighbor improvement — can get stuck in **local maxima**, **plateaus**, or **ridges**.
   - **Simulated Annealing:** Accepts worse moves with probability \`e^(ΔE / T)\` (decreasing temperature \`T\`) to escape local maxima!
   - **Online Search (\`ch14-q0171\`):** Agent operates in unknown environments by **interleaving computation and physical action** (takes an action, observes real world, computes next move!).

### 2. Adversarial Search (Game Playing — \`ch14-q0194\`)
- **Best method for game-playing problems:** **Heuristic search** (evaluation functions over game trees, e.g., Chess/Go).
- **Minimax Algorithm:** Two-player zero-sum perfect-information games — **MAX** player maximizes utility, **MIN** player minimizes utility (DFS time \`O(b^m)\`, space \`O(b·m)\`).
- **Alpha-Beta Pruning:** Tracks \`α\` (best already guaranteed for MAX) and \`β\` (best already guaranteed for MIN). Prunes remaining sibling branches whenever **\`α ≥ β\`**! Produces the **EXACT same minimax move** while reducing effective search time in the best move-ordering case from \`O(b^m)\` down to **\`O(b^{m/2})\`** (doubles search depth!).

### 3. Classical Planning & Problem Solving Notes (\`ch14-q0177\`, \`q0182\`, \`q0193\`, \`q0197\`, \`q0205\`)
- **Classic Planning Definition Components:** Initial State, Goal State, and Actions/Operators (a separate "Domain" object is NOT listed as one of the 3 classic STRIPS tuple components \`<I, G, A>\` — \`ch14-q0205\`!).
- **Agent Happy/Unhappy States (\`ch14-q0195\`):** Utility-based agents measure degree of happiness/utility; note in the PDF answer key of \`ch14-q0195\`, Model-based agent is marked when Utility-based is contrasted/absent — remember **Utility-based** explicitly defines the utility function mapping states to real-number happiness, while **Model-based** tracks internal unobserved state!`,
    keyPoints: [
      'AI’s 4 definition categories: **Thinking Humanly, Thinking Rationally, Acting Humanly, Acting Rationally**.',
      'An environment is **uncertain** if **not fully observable or not deterministic**; a **Simple Reflex Agent** acts ONLY on the **current percept** (ignoring history).',
      'Composite admissible heuristic: **`h(n) = max{h_1(n), ..., h_m(n)}`**; A* expands all nodes with **`f(n) < C*`**.',
      '**IDDFS** combines BFS completeness/optimality with DFS linear `O(b·d)` space; **Alpha-Beta Pruning** cuts when **`α ≥ β`**, improving best-case time from `O(b^m)` to **`O(b^{m/2})`**.',
      '**Online search** interleaves computation and action; **CSP** constraints are arithmetic equations/inequalities binding variables.',
      '**STRIPS** is classical AI planning (NOT NLP!); **Planning Graph** contains a **sequence of levels**; dropping negative effects gives a relaxed planning problem.',
    ],
    formulas: [
      {
        name: 'A* Evaluation Function & Dominant Composite Heuristic',
        formula: 'f(n) = g(n) + h(n);     h_best(n) = max{h_1(n), h_2(n), ..., h_m(n)}',
        variables: 'g(n) = path cost from start to n; h(n) = admissible estimated cost from n to goal.',
        derivationOrNote: 'Since each h_i(n) ≤ h*(n), their maximum is ALSO ≤ h*(n) (admissible!) and dominates every individual h_i(n).',
        example: '8-Puzzle: h_1 (misplaced tiles) = 4, h_2 (Manhattan distance) = 6 → h(n) = max(4, 6) = 6.',
      },
      {
        name: 'Alpha-Beta Pruning Cut-off Condition',
        formula: 'Prune remaining children whenever α ≥ β   (Best-case complexity: O(b^{m/2}))',
        variables: 'α = MAX’s best lower bound on path; β = MIN’s best upper bound on path.',
        derivationOrNote: 'Exact same decision as Minimax with dramatically fewer evaluated leaf nodes.',
        example: 'If MAX already has α = 7 and a MIN child returns 5 (β = 5 ≤ 7), prune remaining siblings of that MIN node!',
      },
    ],
    diagrams: [
      {
        title: 'A* Search Expansion & Alpha-Beta Pruning Cutoff',
        caption: 'A* chooses lowest f = g + h at every step; Alpha-Beta skips branches once alpha >= beta.',
        ascii: `A* Search:   Start S (g=0, h=7, f=7)
                /                 \\
          A (g=2,h=4,f=6)      B (g=3,h=5,f=8)    <-- Expand A first (f=6 < 8)!
             |
          G (g=5,h=0,f=5)                         <-- Optimal Goal found (C* = 5)!
                                                      B (f=8 > C*) is NEVER expanded!`,
      },
    ],
    tables: [
      {
        title: 'Comparison of AI Search Algorithms (BFS, DFS, IDDFS, UCS, A*, Minimax)',
        headers: ['Algorithm', 'Data Structure', 'Complete?', 'Optimal?', 'Time', 'Space'],
        rows: [
          ['**BFS**', 'FIFO Queue', 'Yes (finite `b`)', 'Yes (unit cost)', '`O(b^d)`', '`O(b^d)`'],
          ['**UCS**', 'Min-Heap (`g`)', 'Yes (`ε > 0`)', '**Yes**', '`O(b^{1+C*/ε})`', '`O(b^{1+C*/ε})`'],
          ['**DFS**', 'LIFO Stack', 'No (cycles/∞)', 'No', '`O(b^m)`', '**`O(b·m)`**'],
          ['**IDDFS**', 'Repeated DLS', '**Yes**', 'Yes (unit cost)', '`O(b^d)`', '**`O(b·d)`**'],
          ['**A***', 'Min-Heap (`g+h`)', '**Yes**', '**Yes** (admissible/consistent)', 'Exponential (worst)', 'Exponential'],
          ['**Minimax / α-β**', 'DFS Game Tree', 'Yes (finite game)', 'Yes (vs optimal foe)', '`O(b^m)` / `O(b^{m/2})`', '`O(b·m)`'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'A* Search Trace on a Weighted Graph',
        problem: 'Start `S`, Goal `G`. Edges: `S→A (2)`, `S→B (4)`, `A→G (5)`, `B→G (1)`. Heuristics: `h(S)=5, h(A)=4, h(B)=1, h(G)=0`. Trace A*.',
        steps: [
          'Check admissibility: true distances `h*(G)=0, h*(B)=1, h*(A)=5, h*(S)=5`. Every `h(n) ≤ h*(n)` → Admissible ✓.',
          'Start Frontier: `[S: f = 0+5 = 5]`. Pop `S`, push `A (g=2, h=4, f=6)` and `B (g=4, h=1, f=5)`.',
          'Pop lowest `f`: `B (f = 5)`! Expand `B → G (g = 4+1 = 5, h = 0, f = 5)`.',
          'Frontier: `[G: f=5, A: f=6]`. Pop `G (f = 5)` — GOAL REACHED!',
          'Optimal path `S → B → G` with cost `C* = 5`. Note `A (f = 6 > C*)` was never even expanded!',
        ],
        finalAnswer: 'Optimal path `S → B → G` with total cost `5`.',
      },
    ],
    commonMisconceptions: [
      'Thinking A* stops the moment a goal is *generated* (pushed to frontier) — WRONG! A* guarantees optimality ONLY when the goal is **popped/selected for expansion** from the priority queue!',
      'Thinking Alpha-Beta Pruning is an approximation that might return a different move than Minimax — FALSE! Alpha-Beta is 100% exact and returns the identical root value.',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0178`–`q0181`): Uncertain environment = **Not fully observable or not deterministic**; Simple reflex = **Current percept only**; Multiple admissible heuristics = **`max{h_1, ..., h_m}`**; A* expands all nodes with **`f(n) < C*`**.',
      'PDF FAQ (`ch14-q0154`, `q0163`, `q0171`, `q0193`, `q0197`, `q0212`): CSP constraints = arithmetic equations/inequalities; Online search = interleaving computation & action; Planning graph = sequence of levels; STRIPS NOT related to = **NLP**; 4 AI categories = **Artificial Intelligence**.',
    ],
    realWorldApplications: ['Google Maps / GPS A* route finding, Stockfish/AlphaZero game-tree engines, airline crew scheduling (CSP), autonomous warehouse robotics (STRIPS planning).'],
    connectionsToOtherTopics: ['Knowledge Representation, ML, ANN & NLP (14-02 Topic 9)', 'Graph Shortest Paths & Heuristics (Ch 03/04)'],
    pdfQuestionIds: ['ch14-q0154', 'ch14-q0155', 'ch14-q0163', 'ch14-q0171', 'ch14-q0172', 'ch14-q0177', 'ch14-q0178', 'ch14-q0179', 'ch14-q0180', 'ch14-q0181', 'ch14-q0182', 'ch14-q0187', 'ch14-q0193', 'ch14-q0194', 'ch14-q0195', 'ch14-q0197', 'ch14-q0205', 'ch14-q0212'],
  },

  // ==================== 14-02 Topic 9 ====================
  {
    subChapterId: '14-02',
    title: 'Knowledge Representation, Expert Systems, Machine Learning, Neural Networks (ANN/RNN), Genetic Algorithms & NLP',
    summaryIntro:
      'Beyond search, modern AI relies on symbolic Knowledge Representation (FOPL, Inference Rules, Semantic Networks, Frames, Expert Systems, Bayesian Networks, Fuzzy Logic) and statistical/connectionist learning (Supervised/Unsupervised/Reinforcement Learning, Artificial Neural Networks, Backpropagation, RNNs, Vanishing Gradients, Genetic Algorithms, Pattern Recognition, and NLP). This module covers all 43 remaining AI MCQs in Subchapter 14-02.',
    definitions: [
      {
        term: 'FOPL, Modus Ponens vs Modus Tollens & Forward/Backward Chaining',
        englishDefinition:
          '**FOPL** stands for **First-Order Predicate Logic** (uses predicates, quantifiers `∀, ∃`, variables, and functions). **Modus Ponens (MP):** from `α → β` and `α`, infer `β`. **Modus Tollens (MT):** from `α → β` and `¬β`, infer `¬α`! **Forward Chaining** is data-driven (starts from known facts to derive conclusions); **Backward Chaining** is goal-driven (starts from query/goal and works backward to prove facts, as in Prolog & MYCIN).',
        hinglishExplanation:
          '**FOPL** = First-Order Predicate Logic. Classic PDF trap (`ch14-q0192`): `α → β` aur `α` se `β` nikalna **Modus Ponens** hai (Modus Tollens NAHI!), aur `α → β` aur `¬β` se `¬α` nikalna **Modus Tollens** hai (`¬α` se `¬β` nikalna galat hota hai!).',
      },
      {
        term: 'Semantic Networks, Frames & Expert Systems (MYCIN)',
        englishDefinition:
          'A **Semantic Network** is a **graph-based** knowledge representation where **nodes** represent objects/concepts and labeled **edges** represent relationships (`is-a`, `has-a`). **Frames** (Marvin Minsky) are structured object-like records containing **Slots** (attributes) and **Facets** (constraints/procedures/default values). An **Expert System** (e.g., **MYCIN** for blood infection diagnosis, DENDRAL) has a **Knowledge Base** and an **Inference Engine** (applies logical rules to derive conclusions), plus an **Intelligent Editor** interfacing with the domain expert.',
        hinglishExplanation:
          '**Semantic Network** graph (nodes + edges) hota hai; **Frames** mein **Slots aur Facets** hote hain; **Expert System** ka dimaag **Inference Engine** hota hai jo Knowledge Base ke rules lagakar conclusion nikalta hai!',
      },
      {
        term: 'Machine Learning Paradigms, Overfitting & Bayesian Networks',
        englishDefinition:
          '**Supervised Learning** trains on **labeled data** (e.g., Decision Trees, Logistic Regression — Binomial/Ordinal/Multinomial, MLP). **Unsupervised Learning** discovers hidden patterns/clusters from **unlabeled data** (e.g., K-Means, **Self-Organizing Feature Map / SOM**). **Reinforcement Learning** is formalized via **Markov Decision Processes (MDPs)** where an agent learns optimal policy from rewards/penalties across **states** and actions. **Overfitting** occurs when training error keeps decreasing while **test/validation error increases**! A **Bayesian Network** (DAG + CPTs) provides a **complete joint probability description of the domain**.',
        hinglishExplanation:
          'Labeled data = **Supervised**; bina label pattern/clustering = **Unsupervised** (jaise SOM); reward/punishment + MDP = **Reinforcement**. Jab model training data rat le (training error ghate par test error badh jaye) toh use **Overfitting** kehte hain!',
      },
      {
        term: 'Artificial Neural Networks (ANN), Backpropagation, RNN & Genetic Algorithms',
        englishDefinition:
          '**ANNs** are inspired by the **human brain’s biological neural network** (a **Neuron/Perceptron** receives signals via dendrites, combines weighted inputs through an **Activation Function**, and sends impulses out along its **Axon**). **Weights** adjust to improve network performance via the **Delta Rule** and **Backpropagation** (reduces output error via gradient descent). **Feedforward NNs** flow strictly forward, whereas **Recurrent Neural Networks (RNNs)** use **feedback loops** for sequential data. **Vanishing Gradient** occurs in deep networks when backpropagated gradients shrink near zero, slowing/stalling early-layer learning. **Genetic Algorithms (GAs)** represent candidate solutions as **Chromosomes** and evolve them via **Selection, Crossover, and Mutation** (**Backpropagation** is NOT a GA operator!).',
        hinglishExplanation:
          'ANN mein **Perceptron** neuron hai, **Axon** output impulse le jata hai, **Weights** performance adjust karte hain, aur **Backpropagation** error kam karta hai. **RNN** mein feedback loops hote hain. **Genetic Algorithm** mein solution = **Chromosome** (operators: Selection, Crossover, Mutation — Backpropagation NAHI!).',
      },
    ],
    detailedContent: `### 1. Knowledge Representation Properties & Production Systems (\`ch14-q0184\`, \`q0186\`)
- **4 Textbook Properties of a Good KR System (Rich & Knight):**
  1. **Representational Adequacy** (ability to represent all required domain knowledge)
  2. **Inferential Adequacy** (ability to derive new knowledge from old)
  3. **Inferential Efficiency** (ability to focus inference productively)
  4. **Acquisitional Efficiency** (ability to acquire new knowledge easily)
  *(**Exam Trap:** "Presentation adequacy" is NOT one of the 4 standard properties!)*
- **Production System Conflict Resolution Strategies:** Priority/Rule ordering, Specificity (most specific condition first), Recency (most recently added facts first), Refractoriness (don’t fire the same rule twice on the same data). *(Assigning preference based on what action the matched object would perform is NOT a basic strategy — \`ch14-q0186\`.)*
- **Hard Computing vs Soft Computing (\`ch14-q0170\`):** **Hard Computing** uses precise mathematical models for exact, deterministic solutions quickly; **Soft Computing** (Fuzzy Logic, ANN, Genetic Algorithms) tolerates imprecision, uncertainty, and approximation!

### 2. Neural Network Architectures & Learning Types (Heavy PDF Cluster!)
- **Supervised ANNs:** **Multilayer Perceptron (MLP)** trained by **Backpropagation**, Single-layer Perceptron (Delta Learning Rule).
- **Unsupervised ANNs:** **Self-Organizing Feature Map (SOM / Kohonen Network)** — classic unsupervised clustering NN (\`ch14-q0175\`, \`q0191\`, \`q0211\`!), Hopfield Network (associative memory).
- **Key ANN Facts (\`ch14-q0183\`, \`q0188\`–\`q0191\`, \`q0200\`–\`q0204\`):**
  - Applications: **NLP, Image Processing, Pattern Recognition, Speech Recognition** (ALL of them!).
  - Training time depends on network size; ANNs are massively parallel and fault-tolerant (can be simulated on standard digital computers, NOT requiring custom analog hardware exclusively!).
  - **Pattern Recognition Pipeline (\`ch14-q0199\`):** **\`Data Acquisition → Feature Extraction → Matching → Classification\`**!
  - **Logistic Regression Types (\`ch14-q0164\`):** **Binomial** (2 classes), **Ordinal** (ordered categories), or **Multinomial** (3+ unordered classes).

### 3. Natural Language Processing (NLP — \`ch14-q0185\`, \`q0207\`) & Cloud Computing Basics (\`ch14-q0152\`, \`q0158\`, \`q0206\`, \`q0210\`)
- **5 Standard Stages of NLP / NLU:** (1) Morphological/Lexical Analysis, (2) Syntactic Analysis (Parsing), (3) **Semantic Analysis**, (4) Discourse Integration, (5) Pragmatic Analysis. *(Note: "Meaning analysis" is NOT the formal component name — it’s called **Semantic Analysis**! \`ch14-q0185\`.)*
- **Analogical Problem Solving (\`ch14-q0167\`):** Uses both **Transformational Analogy** and **Derivational Analogy**.
- **Cloud Computing Essentials (tested inside \`14-02\` & \`14-04\`):**
  - Major platforms: **Microsoft Azure**, AWS, Google Cloud Platform.
  - Key features: On-demand self-service, Elasticity/Scalability, **Pay-per-use** metering.
  - **IaaS** (Infrastructure: **Virtual Machines** with CPU/RAM/Disk, Storage), **PaaS** (Platform: adds **Operating System & Application Stack/Runtime** — \`ch14-q0158\`!), **SaaS** (Software: ready apps like Gmail, **CRM Business Services** — \`ch14-q0334\`!).
  - Machine placing data access requests = **Client machine**; Multi-sensory input addresses different user styles.`,
    keyPoints: [
      '**FOPL** = First-Order Predicate Logic; **Modus Ponens**: `α → β, α ⊢ β`; **Modus Tollens**: `α → β, ¬β ⊢ ¬α` (watch the swapped-definition trap in `ch14-q0192`!).',
      '**Semantic Network** = graph of nodes (objects) & edges (relations); **Frames** use **Slots and Facets**; **Expert System** **Inference Engine** applies logical rules to derive conclusions; **Bayesian Network** provides a complete domain probability description.',
      '**Supervised** = labeled data (**MLP**, Decision Tree, Logistic Regression: binomial/**ordinal**/multinomial); **Unsupervised** = unlabeled data (**Self-Organizing Feature Map / SOM**); **Reinforcement** = **MDPs** & states/actions.',
      '**Overfitting** = training error decreases while **test error increases**; **Vanishing Gradient** = gradients become too small, slowing deep learning; **Backpropagation** reduces error; **RNNs** use **feedback loops**.',
      '**Genetic Algorithms** represent solutions as **Chromosomes** (Selection, Crossover, Mutation — **Backpropagation** is NOT a GA operator!).',
      'Pattern Recognition order: **Data Acquisition → Feature Extraction → Matching → Classification**. Cloud **PaaS** adds **OS & Application Stack**; **Microsoft Azure** is a major cloud platform.',
    ],
    formulas: [
      {
        name: 'Bayes’ Theorem & Artificial Neuron Activation',
        formula: 'P(H | E) = [ P(E | H) · P(H) ] / P(E);     y = φ( Σ w_i x_i + b )',
        variables: 'H = hypothesis, E = evidence; w_i = synaptic weights, x_i = inputs, b = bias, φ = activation function.',
        derivationOrNote: 'Bayes’ rule updates posterior belief from prior & likelihood; Perceptron fires based on weighted sum passed through φ (Sigmoid/ReLU/Step).',
        example: 'Delta weight update rule: Δw_i = η · (target − output) · x_i.',
      },
    ],
    tables: [
      {
        title: 'AI & Machine Learning Concept Match Cheat Sheet (Original PDF `ch14-q0211`, `q0293`, `q0294`, `q0300`)',
        headers: ['Concept / Model', 'Category / Key Mechanism', 'Direct Exam Association'],
        rows: [
          ['**MLP (Multilayer Perceptron)**', 'Supervised ANN', 'Trained via **Backpropagation** (error reduction)'],
          ['**SOM (Self-Organizing Map)**', 'Unsupervised ANN', 'Competitive clustering without labels'],
          ['**RNN (Recurrent Neural Net)**', 'Sequential Deep Learning', 'Uses **feedback loops** (unlike Feedforward NN)'],
          ['**Perceptron Learning**', 'Supervised Single-Layer', 'Uses **Delta Learning Rule** + Activation Function'],
          ['**Genetic Algorithm (GA)**', 'Evolutionary Search', '**Chromosome**, Selection, Crossover, Mutation (Scramble)'],
          ['**Expert System**', 'Symbolic AI', 'Knowledge Base + **Inference Engine** + **Intelligent Editor**'],
          ['**Frames & Semantic Nets**', 'Knowledge Representation', 'Frames = **Slots & Facets**; Semantic Net = **Graph**'],
          ['**Cloud IaaS / PaaS / SaaS**', 'Cloud Computing', 'IaaS = **VM**; PaaS = **OS + App stack**; SaaS = **CRM**'],
        ],
      },
    ],
    commonMisconceptions: [
      'Confusing Modus Ponens and Modus Tollens — `α → β` + `α` gives `β` (**Modus Ponens**); `α → β` + `¬β` gives `¬α` (**Modus Tollens**). From `α → β` and `¬α`, you CANNOT infer `¬β`!',
      'Thinking Backpropagation is a Genetic Algorithm operator — FALSE! Backpropagation is a gradient-based **Neural Network** training algorithm; GAs use Selection, Crossover, and Mutation.',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0156`, `q0159`, `q0161`, `q0162`, `q0166`): Overfitting = train error↓ test error↑; Vanishing gradient = gradients too small; RNN = feedback loops; NOT GA = **Backpropagation**; GA solution = **Chromosome**.',
      'PDF FAQ (`ch14-q0165`, `q0175`, `q0176`, `q0191`, `q0196`, `q0198`, `q0199`): Expert system rules = **Inference engine**; Unsupervised NN = **SOM**; Supervised NN = **MLP**; RL = **MDP, states**; Frames = **Slots & facets**; Pattern recognition = **Data Acquisition → Feature Extraction → Matching → Classification**.',
      'PDF FAQ (`ch14-q0184`, `q0185`, `q0200`–`q0203`, `q0208`): NOT KR property = **Presentation adequacy**; NOT NLU component = **Meaning analysis**; **LISP** = List Processing; **FOPL** = First-Order Predicate Logic; Bayesian network = complete domain description.',
    ],
    realWorldApplications: ['Medical diagnostic expert systems, spam/fraud classifiers (Supervised ML), customer segmentation (SOM/K-Means), LLM/RNN speech & NLP assistants, autonomous control (RL).'],
    connectionsToOtherTopics: ['AI Search & Planning (14-02 Topic 8)', 'Data Mining & Cloud Essentials (14-04 Topic 13)'],
    pdfQuestionIds: ['ch14-q0152', 'ch14-q0153', 'ch14-q0156', 'ch14-q0157', 'ch14-q0158', 'ch14-q0159', 'ch14-q0160', 'ch14-q0161', 'ch14-q0162', 'ch14-q0164', 'ch14-q0165', 'ch14-q0166', 'ch14-q0167', 'ch14-q0168', 'ch14-q0169', 'ch14-q0170', 'ch14-q0173', 'ch14-q0174', 'ch14-q0175', 'ch14-q0176', 'ch14-q0183', 'ch14-q0184', 'ch14-q0185', 'ch14-q0186', 'ch14-q0188', 'ch14-q0189', 'ch14-q0190', 'ch14-q0191', 'ch14-q0192', 'ch14-q0196', 'ch14-q0198', 'ch14-q0199', 'ch14-q0200', 'ch14-q0201', 'ch14-q0202', 'ch14-q0203', 'ch14-q0204', 'ch14-q0206', 'ch14-q0207', 'ch14-q0208', 'ch14-q0209', 'ch14-q0210', 'ch14-q0211'],
  },

  // ==================== 14-03 Topic 10 ====================
  {
    subChapterId: '14-03',
    title: 'Internet of Things (IoT) & Industry 4.0: Architecture, Sensors/Actuators, Protocols (MQTT/CoAP/BLE/ZigBee), Gateways & Edge/Cloud',
    summaryIntro:
      'The Internet of Things (IoT) connects billions of physical sensors, actuators, and embedded controllers (Arduino, Raspberry Pi) to cloud/fog/edge analytics, driving the Industry 4.0 revolution. Mastering 3-layer & 5-layer IoT architecture, Data Link wireless connectivity, IoT Gateway protocol abstraction, MQTT vs CoAP vs HTTP vs AMQP, BLE & ZigBee device roles, resource management, and IoT platforms covers 100% of Subchapter 14-03.',
    definitions: [
      {
        term: 'Internet of Things (IoT) & Industry 4.0',
        englishDefinition:
          '**IoT** is a dynamic global network of uniquely identifiable physical objects ("Things") embedded with sensors, actuators, software, and network connectivity to collect and exchange data autonomously. **Industry 4.0** (Fourth Industrial Revolution) is characterized by **IoT, real-time data analytics, Cyber-Physical Systems (CPS), AI, and smart automated factories**.',
        hinglishExplanation:
          'Physical sensors aur machines ko internet se jodkar real-time data exchange aur automation karna **IoT** hai. IoT, real-time data aur **Cyber-Physical Systems** ne **Industry 4.0** (chauthi industrial revolution) ko janm diya!',
      },
      {
        term: 'Sensors vs Actuators & Arduino vs Raspberry Pi',
        englishDefinition:
          'A **Sensor** converts a physical phenomenon (temperature, humidity, motion, light, gas, pressure) into an electrical/digital signal (input). An **Actuator** converts an electrical control signal into physical action (motors, relays, valves, LEDs — output). **Arduino** is a **microcontroller** board (no full OS, real-time C/C++ loops, ultra-low power), whereas **Raspberry Pi** is a full **single-board computer (SBC)** running Linux/Python with HDMI/Wi-Fi.',
        hinglishExplanation:
          '**Sensor** environment ko *feel/read* karta hai (jaise DHT11 temperature sensor); **Actuator** physical *action* karta hai (jaise motor/relay chalu karna). **Arduino** microcontroller hai (no OS); **Raspberry Pi** poora mini Linux computer hai!',
      },
      {
        term: 'IoT Gateway (Protocol Abstraction) & Wireless Data Link Layer',
        englishDefinition:
          'An **IoT Gateway** bridges heterogeneous field devices (using BLE, ZigBee, Z-Wave, Modbus) with IP-based cloud networks by providing **Protocol Abstraction** (translating between incompatible local wireless protocols and cloud protocols like MQTT/HTTP), security, and edge aggregation. Wireless connections in IoT devices operate at the **Data Link Layer** (IEEE 802.15.4, IEEE 802.11 Wi-Fi, BLE link layer).',
        hinglishExplanation:
          'Alag-alag sensors (ZigBee, BLE, LoRa) ko cloud (HTTP/MQTT) se baat karwane ke liye **IoT Gateway** **Protocol Abstraction** deta hai. IoT devices mein wireless connection **Data Link Layer** par hota hai!',
      },
      {
        term: 'MQTT, CoAP, BLE & ZigBee Devices',
        englishDefinition:
          '**MQTT (Message Queuing Telemetry Transport)** is a lightweight **publish-subscribe** messaging protocol over **TCP** (port 1883/8883) using a central **Broker**, ideal for constrained IoT devices. **CoAP (Constrained Application Protocol)** is a lightweight RESTful request-response protocol over **UDP** (port 5683). **BLE** stands for **Bluetooth Low Energy** (short-range, ultra-low power consumption!). **ZigBee** (IEEE 802.15.4 mesh) defines 3 device roles: **Coordinator** (forms/manages network), **ZigBee Router** (transfers/forwards data between ZigBee devices), and **End Device** (low-power sensor leaf).',
        hinglishExplanation:
          '**MQTT** broker-based publish-subscribe IoT protocol hai; **BLE** = **Bluetooth Low Energy** (short-range, sabse kam power!); **ZigBee Router** ek ZigBee device se doosre ZigBee device tak data transfer/relay karta hai.',
      },
    ],
    detailedContent: `### 1. IoT 3-Layer & 5-Layer Architecture
- **Classic 3-Layer Architecture:**
  1. **Perception (Sensing) Layer:** Physical sensors, RFID tags, actuators, embedded microcontrollers.
  2. **Network (Transport) Layer:** Wireless **Data Link** technologies (BLE, ZigBee, Wi-Fi, LoRaWAN, 6LoWPAN) + Gateways (**Protocol Abstraction**) + Internet routing.
  3. **Application Layer:** Smart Home, Smart Grid, Healthcare, Agriculture, Industrial IoT dashboards.
- **Extended 5-Layer Architecture:** Perception → Transport → **Processing (Middleware / Cloud-Fog-Edge)** → Application → **Business Layer** (analytics, monetization, governance).

### 2. IoT Resource Management, Platforms & Cloud/Fog/Edge Computing
- **Overcoming IoT Resource Management Challenges (\`ch14-q0216\`):** Uses **Cluster, Software Agent, and Synchronization techniques** to manage energy, bandwidth, and heterogeneous device coordination.
- **Major IoT Cloud Platforms:** **AWS IoT Core**, **Microsoft Azure IoT Hub**, **Google Cloud IoT**, **ThingSpeak**, **IBM Watson IoT**, **Cisco Jasper**, **Salesforce IoT**. *(E-commerce sites like **Flipkart** are **NOT** IoT platforms — \`ch14-q0220\`!)*
- **Cloud vs Fog vs Edge Computing:**
  - **Edge Computing:** Processes raw sensor data directly on the IoT device/gateway (ultra-low latency, saves bandwidth, works offline).
  - **Fog Computing (Cisco):** Intermediate compute layer on local LAN gateways/routers between Edge devices and distant Cloud data centers.
  - **Cloud Computing:** Centralized massive storage, historical big-data analytics, and global ML model training.

### 3. IoT Protocols & Wireless Technologies Deep-Dive
- **Application-Layer Messaging Protocols:**
  - **MQTT:** TCP-based, **Publish-Subscribe** via Broker, 3 QoS levels (\`0\` at-most-once, \`1\` at-least-once, \`2\` exactly-once), tiny 2-byte header.
  - **CoAP:** UDP-based, RESTful (\`GET/POST/PUT/DELETE\` like lightweight HTTP), low overhead for battery nodes.
  - **AMQP (Advanced Message Queuing Protocol):** Enterprise TCP broker-based reliable queuing (banking/server-to-server).
  - **HTTP/REST:** Heavyweight TCP text protocol (ubiquitous web compatibility, higher power/overhead than MQTT/CoAP).
- **Short-Range & LPWAN Wireless Technologies:**
  - **Bluetooth / BLE (Bluetooth Low Energy):** Short-range (~10–100 m), **consumes the least power** among classic short-range IoT radios (wearables, beacons, smart locks).
  - **ZigBee (IEEE 802.15.4):** Low-power mesh network (2.4 GHz, ~10–100 m, up to 65,000 nodes; Coordinator + **ZigBee Router** + End Device).
  - **6LoWPAN:** Adapts **IPv6** packets to run over low-power IEEE 802.15.4 wireless sensor networks.
  - **LoRaWAN & NB-IoT (LPWAN):** Long-range (5–15+ km), ultra-low bit rate, multi-year battery life (smart agriculture, metering).
  - **RFID & NFC:** Contactless passive/active short-range identification (NFC ~4 cm for payments/access cards; RFID up to several meters for supply-chain inventory).

### 4. IoT Security Challenges
Default hardcoded credentials, unencrypted wireless links, lack of OTA firmware patching, physical tampering, and massive IoT botnets (e.g., Mirai DDoS) — mitigated via TLS/DTLS encryption, X.509 device certificates, secure boot, and network segmentation.`,
    keyPoints: [
      '**Industry 4.0** is marked by **IoT, real-time data, and Cyber-Physical Systems (CPS)**.',
      '**Bluetooth / BLE (Bluetooth Low Energy)** is widely used for **short-range** IoT communication and consumes the **least power**.',
      '**ZigBee Router** transfers/relays data between ZigBee devices; wireless connectivity in IoT operates at the **Data Link Layer**.',
      '**MQTT** is the flagship lightweight publish-subscribe IoT device communication protocol; **IoT Gateways** must provide **Protocol Abstraction**.',
      'IoT resource management challenges are overcome using **Cluster, Software Agent, and Synchronization techniques**.',
      '**Flipkart** is an e-commerce store — **NOT** an IoT platform (real platforms: AWS IoT, Azure IoT, ThingSpeak, IBM Watson IoT).',
    ],
    diagrams: [
      {
        title: 'IoT 5-Layer Architecture & Edge-Fog-Cloud Stack',
        caption: 'Data flows upward from physical sensors through Data Link & Gateway Protocol Abstraction to Cloud/Business layers.',
        ascii: `+-------------------------------------------------------+
| 5. Business Layer   : Analytics, ROI, Governance      |
+-------------------------------------------------------+
| 4. Application Layer: Smart Home, Healthcare, IIoT    |
+-------------------------------------------------------+
| 3. Processing Layer : Cloud / Fog / Edge, MQTT Broker |
+-------------------------------------------------------+
| 2. Network Layer    : IoT Gateway (Protocol Abstract.)|
|    (Data Link)        BLE | ZigBee | Wi-Fi | LoRaWAN  |
+-------------------------------------------------------+
| 1. Perception Layer : Sensors, Actuators, RFID, MCU   |
+-------------------------------------------------------+`,
      },
    ],
    tables: [
      {
        title: 'IoT Messaging Protocols Comparison (MQTT vs CoAP vs HTTP vs AMQP)',
        headers: ['Protocol', 'Transport', 'Pattern', 'Header / Power Overhead', 'Best IoT Use Case'],
        rows: [
          ['**MQTT**', 'TCP (1883/8883)', '**Publish-Subscribe** (Broker)', 'Very Low (2-byte header)', 'Telemetry, sensors-to-cloud fan-out'],
          ['**CoAP**', '**UDP** (5683)', 'Request-Response (REST)', 'Ultra Low (4-byte header)', 'Battery-constrained sensor nodes'],
          ['**HTTP**', 'TCP (80/443)', 'Request-Response (REST)', 'High (text headers)', 'Web APIs, mains-powered gateways'],
          ['**AMQP**', 'TCP (5672)', 'Publish-Subscribe / Queues', 'Medium-High', 'Reliable enterprise server messaging'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking MQTT uses UDP — FALSE! **MQTT runs over TCP** (for reliable ordered delivery via a broker), whereas **CoAP runs over UDP**!',
      'Confusing ZigBee Coordinator with ZigBee Router — Coordinator initializes the network (only 1 per PAN); **ZigBee Router** transfers/routes data between ZigBee devices.',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0213`, `q0218`, `q0219`): Short-range / least-power IoT wireless = **Bluetooth**; **BLE** = **Bluetooth Low Energy**.',
      'PDF FAQ (`ch14-q0214`, `q0215`, `q0217`, `q0221`, `q0223`): Transfers data between ZigBee devices = **ZigBee Router**; IoT + real-time + CPS era = **Industry 4.0**; IoT device protocol = **MQTT**; Wireless connection layer = **Data link layer**; IoT gateway provides = **Protocol abstraction**.',
      'PDF FAQ (`ch14-q0216`, `q0220`, `q0222`): IoT resource management = **Cluster, Software agent, and Synchronization techniques**; NOT an IoT platform = **Flipkart**.',
    ],
    realWorldApplications: ['Smart electricity metering (LoRaWAN/NB-IoT), wearable ECG/fitness trackers (BLE), smart factories (Industry 4.0 CPS), precision irrigation (Arduino/MQTT).'],
    connectionsToOtherTopics: ['Cloud IaaS/PaaS/SaaS (14-02 Topic 9)', 'Computer Networks OSI Data Link Layer (Ch 07)'],
    pdfQuestionIds: ['ch14-q0213', 'ch14-q0214', 'ch14-q0215', 'ch14-q0216', 'ch14-q0217', 'ch14-q0218', 'ch14-q0219', 'ch14-q0220', 'ch14-q0221', 'ch14-q0222', 'ch14-q0223'],
  },

  // ==================== 14-04 Topic 11 ====================
  {
    subChapterId: '14-04',
    title: 'Theory of Computation I: Finite Automata (DFA, NFA, Subset & Thompson Construction), Regular Expressions, Arden’s Theorem & Pumping Lemma',
    summaryIntro:
      'Theory of Computation defines the exact mathematical limits of what machines can recognize and compute. Starting from alphabets, strings, and formal languages, this module masters Deterministic & Non-Deterministic Finite Automata (DFA, NFA, ε-NFA), Subset Construction (`2^n` worst-case states), Thompson’s RE-to-NFA Construction, DFA Minimization, Regular Expressions, Arden’s Theorem, the Pumping Lemma (Pigeonhole Principle), and Regular Language closure properties.',
    definitions: [
      {
        term: 'DFA vs NFA vs ε-NFA (5-Tuple `M = (Q, Σ, δ, q_0, F)`)',
        englishDefinition:
          'A **Finite Automaton** is a 5-tuple `(Q, Σ, δ, q_0, F)`: finite states `Q`, input alphabet `Σ`, transition function `δ`, start state `q_0 ∈ Q`, and accepting/final states `F ⊆ Q`. In a **DFA**, for every state `q` and symbol `a ∈ Σ`, there is **exactly one** (at most one outgoing edge labeled `a` in a partial diagram) transition (`δ: Q × Σ → Q`). In an **NFA**, a state can have `0, 1, or multiple` transitions on `a` (`δ: Q × Σ → 2^Q`); an **ε-NFA** also allows empty-string `ε` transitions. **DFA, NFA, and ε-NFA have IDENTICAL expressive power** (all recognize exactly Regular Languages!).',
        hinglishExplanation:
          'DFA mein har state se har input symbol par **ek hi** edge nikalti hai (deterministic); NFA mein ek symbol par multiple edges ya `ε`-move ho sakte hain. **Power bilkul barabar hai**: har NFA ko **Subset Construction** se equivalent DFA mein badla ja sakta hai!',
      },
      {
        term: 'Subset Construction & Thompson’s Construction',
        englishDefinition:
          '**Subset Construction (Powerset Construction)** converts an **NFA** with `n` states into an equivalent **DFA** having at most **`2^n`** states (each DFA state represents a subset of NFA states). **Thompson’s Construction** recursively converts a **Regular Expression** into an equivalent **ε-NFA** — crucially, for concatenation `N(st)`, the accepting state of `N(s)` is merged with the start state of `N(t)` and is **NO LONGER an accepting state** (only `N(t)`’s accepting state accepts `N(st)`!).',
        hinglishExplanation:
          'NFA se DFA banane ki vidhi **Subset Construction** hai (max `2^n` states). Regular Expression se ε-NFA banane ki vidhi **Thompson’s Construction** hai — `N(st)` mein `N(s)` ki final state ab final NAHI rehti, sirf `N(t)` ki final state accept karti hai!',
      },
      {
        term: 'Regular Expressions & Arden’s Theorem',
        englishDefinition:
          'A **Regular Expression (RE)** algebraically describes a Regular Language using union (`+` or `|`), concatenation, and Kleene star (`*`, zero or more) / positive closure (`+`, one or more). **Arden’s Theorem** solves linear language equations to extract an RE from a DFA: if `P` does NOT contain `ε`, then the equation **`R = Q + R·P`** has the unique solution **`R = Q·P*`**!',
        hinglishExplanation:
          'DFA se Regular Expression nikalne ka smart shortcut **Arden’s Theorem** hai: agar `ε ∉ P`, toh `R = Q + RP` ka unique solution `R = QP*` hota hai!',
      },
      {
        term: 'Pumping Lemma for Regular Languages (Pigeonhole Principle)',
        englishDefinition:
          'Grounded directly in the **Pigeonhole Principle** (any path of length `≥ n` in an `n`-state DFA must revisit some state, forming a repeatable cycle!), the **Pumping Lemma** states that for every Regular Language `L`, there exists a pumping length `p ≥ 1` such that any string `w ∈ L` with `|w| ≥ p` splits into `w = xyz` with `|y| ≥ 1`, `|xy| ≤ p`, and **`xy^i z ∈ L` for all `i ≥ 0`**. It applies to **all regular languages**, and is used **ONLY as a negative test to PROVE that a language is NOT regular** (never to prove regularity!).',
        hinglishExplanation:
          '**Pumping Lemma** **Pigeonhole Principle** par aadharit hai aur sabhi regular languages par lagu hota hai. Iska use SIRF yeh **prove karne ke liye hota hai ki koi language REGULAR NAHI hai** (jaise `{a^n b^n}`, `{a^n b^m | n ≠ m}`, `{(ab)^n a^k | n > k}`)!',
      },
    ],
    detailedContent: `### 1. Alphabets, Strings, Languages & DFA State Bounds
- **Alphabet (\`Σ\`):** Finite non-empty set of symbols (e.g., \`Σ = {0, 1}\`). **\`Σ*\`** = set of all finite strings over \`Σ\` (including empty string \`ε\`, \`|ε| = 0\`); **\`Σ+ = Σ* − {ε}\`**.
- **Number of strings of length \`k\`** over alphabet of size \`m\`: \`m^k\`.
- **Sum of Minimum and Maximum Final States of a \`p\`-State DFA (\`ch14-q0237\`):**
  - **Exam Convention (\`ch14-q0237\`):** For a DFA accepting a **non-empty** language, minimum final states = **\`1\`**, maximum final states = **\`p\`** (all states accepting), so sum = **\`p + 1\`**!
  - *(Formal Mathematical Note: If empty language \`∅\` is permitted, \`F = ∅\` gives \`0\` final states, making formal sum \`0 + p = p\`. Remember **\`p + 1\`** specifically for this classic Indian exam MCQ!)*
- **DFA Minimization (Myhill-Nerode Theorem):** Merges **indistinguishable (equivalent)** states via Partition Refinement (\`0\`-equivalence splits \`F\` vs \`Q - F\`, then refines until stable). Produces the **unique minimal DFA** (up to state renaming)!

### 2. Regular Expressions: Matching & Non-Matching Traps (Direct PDF Qs!)
- **\`(a)*(a + cba)\` (\`ch14-q0024\`):** Generates zero or more \`a\`s followed by EITHER a single \`a\` OR a single \`cba\` (e.g., \`a, aa, cba, acba, aacba\`). Therefore **\`acbacba\` does NOT belong** to it because \`cba\` cannot repeat!
- **Odd Binary Numbers Without Leading/Trailing Trap (\`ch14-q0291\`):**
  - Non-negative binary integers (MSB to LSB) that are **odd** MUST end with \`1\`.
  - **\`0*1*0*1+\`** matches strings ending in one or more \`1\`s, BUT it **FAILS** to generate all odd binary numbers (e.g., \`10101\` has two \`0\`-blocks inside, which \`0*1*0*1+\` CANNOT generate!). Notice \`(0+1)*1\` generates ALL odd binary numbers!

### 3. Thompson’s Construction for \`N(st)\` (\`ch14-q0348\` — Exact Trap!)
When building composite NFA \`N(st)\` from \`N(s)\` and \`N(t)\`:
1. Start state of \`N(s)\` becomes start state of \`N(st)\` — TRUE.
2. Accepting state of \`N(s)\` is merged with start state of \`N(t)\` — TRUE.
3. Accepting state of \`N(t)\` becomes accepting state of \`N(st)\` — TRUE.
4. **"The accepting state of \`N(s)\` becomes the accepting state of \`N(st)\`"** — **FALSE!** (Otherwise \`N(st)\` would accept \`s\` alone without \`t\`!)

### 4. Regular Language Closure & Decidability Properties
- **Regular Languages are CLOSED under ALL standard operations:** Union, Intersection, **Complementation**, Concatenation, Kleene Star, Difference, Reversal, Homomorphism, Inverse Homomorphism!
- **Regular Languages are DECIDABLE for ALL standard problems:** Membership (\`w ∈ L?\`), Emptiness (\`L = ∅?\`), Finiteness (\`L\` finite?), Equivalence (\`L_1 = L_2?\`), Subset (\`L_1 ⊆ L_2?\`)!
- **Non-Regular Languages (Proven via Pumping Lemma — \`ch14-q0231\`):**
  - \`L = {a^n b^n | n ≥ 0}\` (requires unbounded counting — finite memory DFA cannot count!).
  - \`L_1 = {(ab)^n a^k | n > k, k ≥ 0}\` → **NOT regular**!
  - \`L_2 = {a^n b^m | n ≠ m}\` → **NOT regular**! (If it were regular, its complement intersected with \`a*b*\` would be \`{a^n b^n}\`, contradiction!)`,
    keyPoints: [
      'In a **DFA** transition diagram, each state `S` and symbol `a` has **at most one** outgoing edge labeled `a`; **Subset Construction** converts an **NFA** to a **DFA** (up to `2^n` states).',
      'For a `p`-state DFA accepting a non-empty language, sum of min (`1`) and max (`p`) final states = **`p + 1`** (`ch14-q0237`).',
      'In **Thompson’s construction** for `N(st)`, the accepting state of `N(s)` does **NOT** become the accepting state of `N(st)` (it merges with `N(t)`’s start state!).',
      '**Arden’s Theorem**: `R = Q + RP` (with `ε ∉ P`) has unique solution **`R = QP*`**.',
      '**Pumping Lemma** is based on the **Pigeonhole Principle**, applies to **all regular languages**, and is used to **prove languages are NOT regular** (e.g., `{(ab)^n a^k | n > k}` and `{a^n b^m | n ≠ m}` are BOTH non-regular!).',
      'Regular languages are **closed under ALL operations** (including Intersection & Complementation) and **decidable for ALL standard questions** (Membership, Emptiness, Finiteness, Equivalence).',
    ],
    formulas: [
      {
        name: 'Subset Construction State Bound & Arden’s Theorem',
        formula: '|Q_DFA| ≤ 2^{|Q_NFA|};     R = Q + R·P  ⇒  R = Q·P*  (provided ε ∉ P)',
        variables: 'Q_NFA = NFA states; P, Q, R = regular expressions/languages.',
        derivationOrNote: 'DFA tracks the exact subset of simultaneously reachable NFA states.',
        example: 'An NFA with 5 states has at most 2^5 = 32 equivalent DFA states.',
      },
    ],
    workedExamples: [
      {
        title: 'Using Pumping Lemma & Closure to Prove `L_2 = {a^n b^m | n ≠ m}` Is Not Regular (Original PDF `ch14-q0231`)',
        problem: 'Show that `L_2 = {a^n b^m | n ≠ m}` is NOT regular.',
        steps: [
          'Method 1 (Closure Shortcut!): Assume `L_2` is regular. Since regular languages are closed under **Complementation** and **Intersection**, `L_2\' ∩ a*b*` must also be regular.',
          'Compute `L_2\' ∩ a*b* = {a^n b^n | n ≥ 0}` — which is the canonical NON-regular language! Contradiction!',
          'Method 2 (Direct Pumping Lemma): Pick `w = a^{p!} b^{p! + p!}` or `a^p b^{p + p!}` where `|xy| ≤ p` forces `y = a^k` (`1 ≤ k ≤ p`). Pumping `y` `i = 1 + (p!/k)` times adds `p!` `a`s, forcing `#a == #b`, which falls OUTSIDE `L_2`! Contradiction!',
        ],
        finalAnswer: 'Both `L_1 = {(ab)^n a^k | n > k}` and `L_2 = {a^n b^m | n ≠ m}` are **NOT regular**.',
      },
    ],
    commonMisconceptions: [
      'Using Pumping Lemma to *prove* a language IS regular — IMPOSSIBLE! Pumping Lemma is a **necessary** condition (not sufficient); some non-regular languages still satisfy it!',
      'Thinking an NFA is strictly more powerful than a DFA — FALSE! NFA and DFA recognize the **exact same** class (Regular Languages); only **NPDA > DPDA** differs in power!',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0226`, `q0227`, `q0237`): Subset construction converts **NFA → DFA**; At most one edge labeled `a` leaving `S` = **DFA**; Sum of min + max final states for `p`-state DFA = **`p + 1`**.',
      'PDF FAQ (`ch14-q0231`, `q0243`, `q0244`, `q0267`): Pumping lemma = **Pigeonhole principle**, applies to **all regular languages**, proves sets are **not regular**.',
      'PDF FAQ (`ch14-q0024`, `q0291`, `q0348`): `acbacba ∉ (a)*(a+cba)`; `0*1*0*1+` misses binary numbers like `10101`; Thompson `N(st)` FALSE statement = accepting state of `N(s)` becomes accepting state of `N(st)`.',
    ],
    realWorldApplications: ['Compiler lexical analyzers (`lex`/`flex`), regex engines (`grep`, Python `re`), network packet DPI filters, TCP state-machine verification.'],
    connectionsToOtherTopics: ['Chomsky Hierarchy, CFG, PDA & Turing Machines (14-04 Topic 12)', 'Lexical Analysis (14-04 Topic 13)'],
    pdfQuestionIds: ['ch14-q0226', 'ch14-q0227', 'ch14-q0231', 'ch14-q0237', 'ch14-q0243', 'ch14-q0244', 'ch14-q0267', 'ch14-q0291', 'ch14-q0348'],
  },

  // ==================== 14-04 Topic 12 ====================
  {
    subChapterId: '14-04',
    title: 'Theory of Computation II: Chomsky Hierarchy, CFG (CNF/GNF/Ambiguity), PDA (DPDA vs NPDA), Turing Machines, Decidability & NP-Completeness',
    summaryIntro:
      'Climbing the Chomsky Hierarchy from Regular to Context-Free, Context-Sensitive, and Recursively Enumerable languages unlocks the full architecture of computability. Mastering Chomsky Types 0–3, Context-Free Grammars (CNF, GNF, S-Grammar, Parse Tree Height bounds, Ambiguity), Pushdown Automata (DPDA < NPDA; 2-Stack PDA = Turing Machine), CFL closure & decision algorithms, Turing Machines (7-tuple, transitions, crash), Church-Turing Thesis, Undecidability (Halting Problem, Rice’s Theorem), and P/NP/NP-Complete complexity covers every advanced TOC MCQ.',
    definitions: [
      {
        term: 'Chomsky Hierarchy (Types 0, 1, 2, 3)',
        englishDefinition:
          'Noam Chomsky’s 4-level strict containment hierarchy (`Type-3 ⊂ Type-2 ⊂ Type-1 ⊂ Type-0`): **Type-3 (Regular)** ↔ Finite Automata; **Type-2 (Context-Free)** ↔ Pushdown Automata (PDA); **Type-1 (Context-Sensitive, `|α| ≤ |β|`)** ↔ **Linear Bounded Automata (LBA)**; **Type-0 (Unrestricted / Recursively Enumerable)** ↔ **Turing Machine (TM)**.',
        hinglishExplanation:
          'Chomsky Hierarchy ka rock-solid table yaad rakho: **Type 3** = Regular (FA), **Type 2** = Context-Free (PDA), **Type 1** = Context-Sensitive (**Linear Bounded Automata / LBA**), **Type 0** = Unrestricted (**Turing Machine**)! Har lower type ke liye Turing Machine banayi ja sakti hai.',
      },
      {
        term: 'CFG Normal Forms (CNF, GNF, S-Grammar) & Ambiguity',
        englishDefinition:
          'A **Context-Free Grammar (CFG)** `(V, T, P, S)` has productions `A → α` (`A ∈ V`). In **Chomsky Normal Form (CNF)**, every rule is `A → BC` or `A → a` (plus `S → ε` if `ε ∈ L`). In **Greibach Normal Form (GNF)**, every rule is `A → aα` (starts with a terminal followed by zero or more non-terminals). An **S-Grammar (Simple Grammar)** is GNF where each pair `(A, a)` appears at most once. A CFG is **Ambiguous** if some string has `≥ 2` distinct parse trees (or leftmost derivations); deciding whether an arbitrary CFG is ambiguous is **UNDECIDABLE**!',
        hinglishExplanation:
          '**CNF**: `A → BC` ya `A → a`. **GNF**: `A → aα` (pehle ek terminal, phir non-terminals). **S-grammar**: GNF jismein har `(A, a)` pair unique ho. Kisi arbitrary CFG ki **Ambiguity** check karna **Undecidable** problem hai!',
      },
      {
        term: 'Pushdown Automata (DPDA vs NPDA & 2-Stack PDA)',
        englishDefinition:
          'A **Pushdown Automaton (PDA)** is an FA equipped with **one unbounded LIFO stack**, recognizing exactly Context-Free (and Regular!) languages. Crucially, **DPDA and NPDA have DIFFERENT expressive power** (`DCFL ⊂ CFL` — e.g., even-length palindromes `ww^R` require NPDA!). Adding **2 or more stacks** (auxiliary memories) makes a PDA equivalent in power to a **Turing Machine**!',
        hinglishExplanation:
          'DFA = NFA hota hai, LEKIN **DPDA ≠ NPDA** (dono ki expressive power ALAG hai — NPDA zyada powerful hai!). Aur agar PDA mein **2 ya zyada stacks** laga dein toh woh **Turing Machine** ban jata hai!',
      },
      {
        term: 'Turing Machine, Decidability, Rice’s Theorem & P/NP/NP-Complete',
        englishDefinition:
          'A standard **Turing Machine (TM)** is a 7-tuple `(Q, Σ, Γ, δ, q_0, B, F)` with finite control, read/write head, and **one single infinite read/write tape** (it does **NOT** have a separate "output tape"!). A TM **crashes** if `δ(q, X)` is **not defined**. **Church-Turing Thesis:** every intuitively computable algorithm is computable by a TM. **Recursive (Decidable)** languages always halt (Accept or Reject); **Recursively Enumerable (RE)** languages halt on Accept but may loop forever on Reject (e.g., **Halting Problem** is RE but NOT Recursive!). **Rice’s Theorem:** every non-trivial *semantic* property of RE languages is **undecidable**. **Tractable** problems belong to **P** (polynomial time); **NP-Complete** problems are the hardest problems in NP for which **no polynomial-time algorithm has been discovered**.',
        hinglishExplanation:
          'Standard Turing Machine mein ek hi infinite Read/Write tape hoti hai — koi alag **Output tape NAHI** hoti! Agar transition function `δ` defined na ho toh TM **crash** kar jata hai. Polynomial time mein solve hone wali problems **Tractable (P)** hain; **NP-Complete** problems ke liye aaj tak koi polynomial-time algorithm nahi mila hai.',
      },
    ],
    detailedContent: `### 1. Parse Tree Height & CNF Yield Bounds (Direct PDF Questions \`ch14-q0235\`, \`q0301\`)
- **Derivation Tree Height Bound (\`ch14-q0235\`):** If every production of a CFG has the form \`A → v\` with \`|v| = k > 1\`, then for any generated string \`w ∈ L(G)\`, the height \`h\` of its derivation tree satisfies:
  **\`log_k |w| ≤ h ≤ (|w| − 1) / (k − 1)\`**
  - *Why?* Minimum height = complete \`k\`-ary tree (\`k^h ≥ |w| ⇒ h ≥ log_k |w|\`); maximum height = maximally skewed chain adding \`k - 1\` leaves per step (\`1 + h(k-1) = |w| ⇒ h = (|w|-1)/(k-1)\`)!
- **Maximum Yield Length of a CNF Grammar (\`ch14-q0301\`):** For a CNF grammar without cycles of max depth \`d\`, a binary tree of height \`h\` yields at most \`2^h\` terminals. For \`S → AB, A → CD, B → e, C → a, D → b\`: \`S → AB → CDe → abe\` (length 3, or max binary depth 2 yields \`2^2 = 4\` — note \`ch14-q0301\`’s exam key marks **\`4\`** from binary height 2!).

### 2. CFL Closure Properties & Finiteness Decision Algorithm (\`ch14-q0232\`, \`q0242\`)
- **CFLs ARE Closed Under:** Union, Concatenation, Kleene Star, Reversal, Homomorphism, Inverse Homomorphism, Intersection with a *Regular* Language!
- **CFLs Are NOT Closed Under:** **Intersection** (\`{a^n b^n c^m} ∩ {a^m b^n c^n} = {a^n b^n c^n}\` — NOT a CFL!) and **Complementation** (by De Morgan’s law: since closed under union, closure under complement would imply closure under intersection!).
- **Deciding Whether a CFL \`L\` Is Finite (\`ch14-q0242\`):**
  1. Convert CFG \`G\` to a **non-redundant CNF grammar** (remove null \`ε\`-productions, unit productions, and useless symbols).
  2. Build the dependency graph of non-terminals: **\`L(G)\` is INFINITE iff the dependency graph contains a cycle** (reachable from \`S\` and generating terminals) — equivalently, test whether \`G\` generates any string of length \`2^m ≤ |w| < 2^{m+1}\`!

### 3. Turing Machine Traces (Exact PDF Questions \`ch14-q0230\`, \`q0234\`)
- **\`ch14-q0234\`:** \`M = ({q_0, q_1}, {0, 1}, {0, 1, B}, δ, q_0, B, {q_1})\` with \`δ(q_0, 0) = (q_0, 0, R)\` and \`δ(q_0, B) = (q_1, B, R)\` (starting after one \`0\` or scanning \`0\`s to blank \`B\`): recognizes **\`00*\`** (all non-empty strings of \`0\`s, or \`0*\` if \`B\` allowed immediately)!
- **\`ch14-q0230\`:** Marking leftmost \`a → x\`, scanning right over \`a\`s and \`y\`s to match leftmost \`b → y\`, bouncing back left to find next \`a\`: classic Turing Machine recognizing **\`L = {a^n b^n | n ≥ 1}\`**!
- **Universal Containment (\`ch14-q0238\`):** Because Regular ⊂ CFL ⊂ CSL ⊂ RE, **for EVERY regular language AND for EVERY context-free language, we can design a Turing Machine** (BOTH statements TRUE!).

### 4. Decidability & Undecidability Summary
- **Decidable for CFLs:** Membership (CYK algorithm \`O(n^3)\`), Emptiness, Finiteness.
- **UNDECIDABLE for CFLs:** **Ambiguity** (\`ch14-q0233\`!), Equivalence (\`L_1 = L_2?\`), Universality (\`L = Σ*?\`), Intersection Emptiness (\`L_1 ∩ L_2 = ∅?\`), Regularity (\`Is L regular?\`).
- **UNDECIDABLE for TMs:** Halting Problem (\`HALT_TM\`), Acceptance Problem (\`A_TM\`), Emptiness (\`E_TM\`), Equivalence (\`EQ_TM\`), Post Correspondence Problem (PCP).

### 5. Propositional Logic & Fuzzy Membership Note (\`ch14-q0332\`, \`q0228\`)
- **Tautology:** Always True; **Contradiction:** Always False; **Contingency (\`ch14-q0332\`):** Compound proposition that is **neither a tautology nor a contradiction** (True for some truth assignments, False for others).`,
    keyPoints: [
      'Chomsky Hierarchy (`ch14-q0305`): **Type 0** ↔ **Turing Machine**, **Type 1** ↔ **Linear Bounded Automata (LBA)**, **Type 2** ↔ **Pushdown Automata (PDA)**, **Type 3** ↔ **Finite Automata (FA)**.',
      '**DPDA** and **NPDA** have **different expressive power** (`DCFL ⊂ CFL`); a PDA with **2 or more stacks** behaves like a **Turing Machine**!',
      'A PDA recognizes languages generated by **CFG or Regular Grammar**; a TM can be designed for **every Regular and every CFL**.',
      'CFLs are **NOT closed under Intersection or Complementation**; **Ambiguity** of CFG is **Undecidable**.',
      'A standard **Turing Machine** does **NOT** have a separate **output tape** and **crashes** when `δ` is undefined.',
      'Polynomial-time solvable problems = **Tractable (P)**; **NP-Complete** problems have **no known polynomial-time algorithm**; neither tautology nor contradiction = **Contingency**.',
    ],
    formulas: [
      {
        name: 'CFG Derivation Tree Height Bounds (Uniform RHS Length k > 1)',
        formula: 'log_k |w|  ≤  h  ≤  (|w| − 1) / (k − 1)',
        variables: 'w = derived terminal string, k = length of every production RHS (|v| = k > 1), h = tree height.',
        derivationOrNote: 'Lower bound comes from balanced k-ary tree; upper bound from maximally linear tree.',
        example: 'For binary CNF (k = 2) deriving |w| = 8 terminals: log_2(8) = 3 ≤ h ≤ (8 − 1)/(2 − 1) = 7.',
      },
    ],
    diagrams: [
      {
        title: 'Chomsky Hierarchy Containment & Recognizing Automata',
        caption: 'Every inner language class is strictly contained in the outer class and accepted by every outer automaton.',
        ascii: `+---------------------------------------------------------------+
| Type-0 : Recursively Enumerable (RE)  <-->  Turing Machine    |
|  +---------------------------------------------------------+  |
|  | Type-1 : Context-Sensitive (CSL)   <-->  LBA            |  |
|  |  +---------------------------------------------------+  |  |
|  |  | Type-2 : Context-Free (CFL)     <-->  NPDA        |  |  |
|  |  |  +---------------------------------------------+  |  |  |
|  |  |  | Type-3 : Regular (RL)  <-->  DFA / NFA / RE |  |  |  |
|  |  |  +---------------------------------------------+  |  |  |
|  |  +---------------------------------------------------+  |  |
|  +---------------------------------------------------------+  |
+---------------------------------------------------------------+`,
      },
    ],
    tables: [
      {
        title: 'Chomsky Hierarchy & Closure Properties Master Reference',
        headers: ['Type', 'Language Class', 'Grammar Rule', 'Automaton', 'Closed Under ∩?', 'Closed Under Complement?'],
        rows: [
          ['**Type 3**', 'Regular', '`A → aB | a`', 'Finite Automata (DFA/NFA)', '**Yes**', '**Yes**'],
          ['**Type 2**', 'Context-Free (CFL)', '`A → α`', 'Pushdown Automata (NPDA)', '**NO**', '**NO**'],
          ['**Type 1**', 'Context-Sensitive (CSL)', '`αAβ → αγβ` (`|LHS|≤|RHS|`)', '**Linear Bounded Automata**', '**Yes**', '**Yes** (Immerman–Szelepcsényi)'],
          ['**Type 0**', 'Recursively Enumerable', '`α → β` (`α ≠ ε`)', '**Turing Machine**', '**Yes**', '**NO** (Recursive IS closed!)'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Matching CNF, GNF, S-Grammar & LL Grammar (Original PDF `ch14-q0283`)',
        problem: 'Classify each grammar: (i) `S → bSS | aS | c`, (ii) `S → aSb | ab`, (iii) `S → AS | a, A → SA | b`, (iv) `S → aBSB, B → b`.',
        steps: [
          'Check (iii) `S → AS | a, A → SA | b`: Every rule is strictly `NonTerminal → TwoNonTerminals` or `SingleTerminal` → **Chomsky Normal Form (CNF)**!',
          'Check (iv) `S → aBSB, B → b`: Every RHS starts with a single terminal followed by zero or more non-terminals → **Greibach Normal Form (GNF)**!',
          'Check (i) `S → bSS | aS | c`: GNF AND every production for `S` begins with a distinct terminal (`b`, `a`, `c`) → **S-Grammar (Simple Grammar)**!',
          'Check (ii) `S → aSb | ab`: Left-factoring `S → a(Sb | b)` fits deterministic top-down lookahead → **LL Grammar**!',
        ],
        finalAnswer: 'CNF → (iii), GNF → (iv), S-Grammar → (i), LL Grammar → (ii).',
      },
    ],
    commonMisconceptions: [
      'Thinking DPDA and NPDA are equivalent just like DFA and NFA — FALSE! **DPDA is strictly weaker than NPDA** (`ch14-q0236`)!',
      'Thinking CFLs are closed under Complementation or Intersection — FALSE! Regular languages are closed under both, but **CFLs are NOT closed under Intersection or Complementation**!',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0232`, `q0233`, `q0236`, `q0239`–`q0241`): CFG NOT closed under = **Complementation**; Undecidable = **Ambiguity of CFG**; Different expressive power = **DPDA vs NPDA**; PDA = TM when auxiliary stacks = **2 or more**; CSL recognized by = **Linear Bounded Automata**.',
      'PDF FAQ (`ch14-q0224`, `q0229`, `q0305`, `q0314`, `q0332`, `q0343`): NP-complete = no poly-time algo discovered; TM crashes = transition undefined; NOT a TM component = **Output tape**; Tractable = polynomial time; Neither tautology nor contradiction = **Contingency**.',
    ],
    realWorldApplications: ['Programming language parsers (CFG/LALR), XML/JSON schema validators, formal verification & model checking, cryptographic hardness assumptions (NP vs P).'],
    connectionsToOtherTopics: ['Finite Automata & Regular Expressions (14-04 Topic 11)', 'Compiler Parsing & Phases (14-04 Topic 13)'],
    pdfQuestionIds: ['ch14-q0224', 'ch14-q0225', 'ch14-q0228', 'ch14-q0229', 'ch14-q0230', 'ch14-q0232', 'ch14-q0233', 'ch14-q0234', 'ch14-q0235', 'ch14-q0236', 'ch14-q0238', 'ch14-q0239', 'ch14-q0240', 'ch14-q0241', 'ch14-q0242', 'ch14-q0283', 'ch14-q0301', 'ch14-q0305', 'ch14-q0314', 'ch14-q0332', 'ch14-q0337', 'ch14-q0343'],
  },

  // ==================== 14-04 Topic 13 ====================
  {
    subChapterId: '14-04',
    title: 'Compiler Design (6 Phases, Parsing, 3-Address Code & Optimization), System Software & Data Mining / Big Data / CS Essentials',
    summaryIntro:
      'Over 80 questions in Subchapter 14-04 test Compiler Design (6-phase pipeline, Symbol Table, Top-Down vs Bottom-Up/CLR(1) Parsing, YACC, Intermediate Code Triples, Code Optimization, Cross Compilers, Assemblers/Macros/Linkers/Loaders), Declarative/Event-Driven Paradigms (Prolog, Lambda Calculus, .NET CLR), and Miscellaneous CS Foundations (Data Warehousing/ETL, Data Mining/K-Means/Eclat, Hadoop, Cloud, Linear Programming, E-Waste Rules & General Computing).',
    definitions: [
      {
        term: 'The Six Compiler Phases & Symbol Table',
        englishDefinition:
          'A **Compiler** translates HLL source into target machine code via **6 phases**: **(1) Lexical Analysis** (Scanner → generates **Token Stream**), **(2) Syntax Analysis** (Parser → Parse Tree), **(3) Semantic Analysis** (Type-checked Annotated Semantic Tree), **(4) Intermediate Code Generation** (Three-Address Code: Quadruples, **Triples**, Indirect Triples), **(5) Code Optimization** (improves speed/size), and **(6) Target Code Generation** (the **machine-dependent** back-end phase!). A **Symbol Table** is a central data structure shared across all phases storing each identifier and its attributes (type, scope, memory offset).',
        hinglishExplanation:
          'Compiler ke 6 phases ka exact order yaad rakho: **Lexical (Tokens) → Syntax (Parse Tree) → Semantic (Type Check) → Intermediate Code (Triples/Quadruples) → Optimization → Target Code Generation (machine-dependent!)**. Har identifier ke attributes **Symbol Table** mein store hote hain!',
      },
      {
        term: 'Top-Down vs Bottom-Up Parsing & YACC',
        englishDefinition:
          '**Top-Down Parsing** builds the parse tree from **root (Start symbol) down to leaves** (Leftmost derivation — e.g., **Recursive-Descent Parser**, `LL(1)`). Note: **NO general algorithm** can convert an arbitrary CFG to `LL(1)`! **Bottom-Up Parsing** builds the tree from leaves up to root (**Rightmost derivation in reverse**) via **Shift-Reduce** steps (Shift, **Reduce** handle at stack top to LHS non-terminal, Accept, Error). Power hierarchy: `LR(0) < SLR(1) < LALR(1) <` **`Canonical LR / CLR(1)`** (**most powerful** LR parser!). **YACC** stands for **Yet Another Compiler-Compiler** (generates LALR(1) bottom-up parsers!).',
        hinglishExplanation:
          'Root se leaves = **Top-Down** (Recursive Descent, LL(1)); Leaves se root (**Rightmost derivation in reverse**) = **Bottom-Up** (Shift-Reduce, LR). Sabse powerful LR parser **Canonical LR (CLR(1))** hai, aur **YACC** = Yet Another Compiler-Compiler!',
      },
      {
        term: 'Cross Compiler, Macros, Linker, Loader & Debugger vs Editor',
        englishDefinition:
          'A **Cross Compiler** runs on one machine (host) and generates executable code for a **different** target machine/architecture. An **Assembler** translates middle-level assembly into machine code; in assembly **Macros**, the macro definition is expanded at call sites and does **NOT appear in the expanded source code**! **Linking** resolves external symbolic references; a **Loader** allocates/relocates/loads executable into RAM (**does NOT perform Translation!**). A **Debugger** controls execution speed & tracks flow of execution; a **Text Editor** searches words & edits paragraphs.',
        hinglishExplanation:
          'Ek machine par chal kar doosri machine ka code banane wala **Cross Compiler**! **Linker** symbolic references resolve karta hai; **Loader** kabhi **Translation NAHI** karta! Expanded assembly code mein Macro ki definition nahi dikhti.',
      },
      {
        term: 'Data Warehousing (ETL, Fact Table), Data Mining (K-Means, Eclat) & Hadoop',
        englishDefinition:
          'In Data Warehousing, **ETL** stands for **Extract, Transform, Load**; the **Fact Table** stores primary quantitative measures surrounded by Dimension tables; **Dependent Data Marts** draw data from the central warehouse; **Data Scrubbing** upgrades data quality before loading (**Segmentation** is NOT data cleaning!). In Data Mining, **K-Means** performs **clustering by partitioning** (**K-Nearest Neighbor / KNN** is supervised classification, NOT clustering!); **Eclat** mines frequent itemsets using **vertical data format**; **Stratified Sampling** divides data into disjoint subsets and randomly samples each. In **Hadoop**, **NameNode = Master Node** and **DataNode = Worker Node**, paired with **MapReduce, HBase, and Hive**.',
        hinglishExplanation:
          '**ETL** = Extract-Transform-Load; Data warehouse ki primary info **Fact Table** mein hoti hai. **K-Means** clustering hai par **KNN** classification hai (clustering nahi!). **Hadoop** mein **NameNode = Master** aur **DataNode = Worker** hota hai!',
      },
    ],
    detailedContent: `### 1. Compiler Phases, Intermediate Code & Optimization (\`ch14-q0249\`, \`q0266\`, \`q0295\`–\`q0299\`, \`q0320\`–\`q0328\`, \`q0338\`, \`q0340\`–\`q0342\`)
- **Front-End (Machine-Independent):** Lexical → Syntax → Semantic → Intermediate Code Generation → Machine-Independent Code Optimization.
- **Back-End (Machine-Dependent):** **Target Code Generation** (register allocation, instruction selection — NOT machine-independent!) & Peephole/Target Optimization.
- **Why Intermediate Code? (\`ch14-q0249\`, \`q0297\`):** Decouples \`M\` front-ends from \`N\` back-ends (\`M + N\` instead of \`M × N\`) and **increases reuse of the machine-independent code optimizer**!
- **Three-Address Code Record Structures:** Quadruples \`(op, arg1, arg2, result)\`, **Triples** \`(op, arg1, arg2)\` (\`ch14-q0338\`!), and Indirect Triples.
- **Where Can Optimization Happen? (\`ch14-q0328\`):** On **Source code, Intermediate code, AND Target code**!
- **Optimization Sequence (\`ch14-q0266\`):** Algebraic Simplification → Redundant-Instruction Elimination → Use of Machine Idioms → Flow-of-Control Optimization → Register Allocation.
- **Code Generator Input (\`ch14-q0342\`):** Annotated **tree at semantic level** / intermediate representation.

### 2. Declarative, Event-Driven & Runtime Paradigms (\`ch14-q0259\`, \`q0276\`, \`q0279\`–\`q0280\`, \`q0284\`–\`q0285\`)
- **Functional Programming History (\`ch14-q0259\`):** **Lambda Calculus** = **Alonzo Church (1932)**; foundation of LISP, ML, Haskell.
- **Prolog (\`ch14-q0284\`, \`q0285\`):** Facts and rules end with a **full stop (\`.\`)**; variables begin with an uppercase letter or \`_\`; **NOT a strongly typed language**!
- **Microsoft .NET Virtual Machine (\`ch14-q0276\`):** **Common Language Runtime (CLR)** manages execution, JIT compilation, and memory of .NET programs.
- **Event-Driven Programming (\`ch14-q0279\`, \`q0280\`):** **Event** = user interaction (click/keypress); **Event Listener** = monitors/triggers on said event; **Event Handler** = code executing response; **Event Queue** = maintains the **sequence in which events are executed**.

### 3. Data Mining, Big Data, Cloud & Miscellaneous CS Facts in \`14-04\`
- **Statistics & Sampling (\`ch14-q0246\`, \`q0247\`):** **Median** is a measure of *central tendency* (NOT a measure of dispersion — Range, Variance, Standard Deviation are dispersion!); dividing dataset into disjoint strata then random sampling each = **Stratified Sampling**.
- **Data Warehousing & NoSQL (\`ch14-q0250\`–\`q0253\`, \`q0269\`, \`q0307\`, \`q0310\`–\`q0312\`, \`q0339\`):**
  - Most common change-data source = **Snapshot change data**; Data cleaning = **Data scrubbing** (Segmentation is NOT cleaning).
  - Big Data NoSQL stores: **Memcached** (key-value), **CouchDB** (document), **InfiniteGraph** (graph).
  - Hadoop ecosystem: **NameNode (Master)**, **DataNode (Worker)**, **MapReduce, HBase, Hive**; Hadoop 2.0 (YARN) supports live stream processing.
- **Optimization, OS, Crypto & General CS Gems in \`14-04\`:**
  - **Linear Programming (\`ch14-q0261\`, \`q0262\`, \`q0309\`):** Feasible region has the **Convexity** property; Revised Simplex needs fewer computations than standard Simplex; set of global minima of a convex function is a **convex set** (saying it is "concave" is FALSE!).
  - **Fractional Knapsack (\`ch14-q0303\`):** Solved optimally by **Greedy Algorithm** (sort by profit/weight ratio \`P/W\`).
  - **Producer-Consumer Semaphores (\`ch14-q0352\`):** Consumer MUST call **\`wait(F), wait(M)\`** (wait on Full slots *before* acquiring Mutex \`M\` to prevent deadlock!).
  - **Block Cipher Mode (\`ch14-q0306\`):** **Cipher Feedback Mode (CFB)** turns a block cipher into a self-synchronizing stream cipher.
  - **E-Waste (Management) Rules 2016 India (\`ch14-q0330\`, \`q0331\`):** Recognizes two broad categories (IT/Telecom equipment & Consumer Electrical/Electronics); exposure variability depends on **Type of E-waste**.
  - **Essential Computing Definitions (\`ch14-q0254\`–\`q0351\`):** **OLE** = Object Linking and Embedding; **GSM** = Global System for Mobile Communication; **UNIVAC** = Universal Automatic Computer; **Hybrid Computer** = digital + analog; **Diligence** = free from tiredness/boredom; **ANSI** = keyboard-to-bits standard; **Transistor** = semiconductor controlled switch; **POP3** = email protocol (NOT a hardware computer port!); **Output devices** = Plotter, VDU, Headphone; **System Analyst** = analyzes business needs & designs IS; **GDSS** = criticism-free idea generation; **ERP** = integrated suite of business apps; **Simulation** = imitation of real-world system dynamics; **UML tools** = IBM Rational Rose, Sybase PowerDesigner; **FFT** = compression/frequency-domain analysis; **DPCM** = source coding; **Random Probing** = collision resolution (NOT a hash function method!).`,
    keyPoints: [
      'Compiler phase order: **Lexical (Token Stream) → Syntax → Semantic → Intermediate Code (Triples) → Optimization → Target Code Generation** (the **machine-dependent** phase!).',
      '**Symbol Table** stores identifier attributes; **Cross Compiler** generates code for another target machine; **YACC** = Yet Another Compiler-Compiler.',
      '**Top-Down** (root-to-leaves: Recursive-Descent, LL(1)) vs **Bottom-Up** (**Rightmost derivation in reverse**: Shift-Reduce handle reduction; **Canonical LR / CLR(1)** is most powerful!).',
      '**Linker** resolves symbolic references; **Loader** does **NOT** perform translation; **Macro definition** does NOT appear in expanded source code; **.NET VM** = **CLR**.',
      '**Prolog** facts/rules end with `.` and Prolog is **NOT strongly typed**; **Lambda Calculus** = Alonzo Church (1932); **Event Queue** sequences event execution.',
      '**ETL** = Extract-Transform-Load; **Fact Table** = primary warehouse measures; **K-Means** = partitioning clustering (**KNN** is NOT clustering!); **Eclat** = vertical data format; **Hadoop** NameNode = Master, DataNode = Worker.',
      'Producer-Consumer Consumer wait order = **`wait(F), wait(M)`**; **CFB** = self-synchronizing stream cipher; **IaaS** = Virtual Machine (NOT PaaS); **SaaS CRM** = Business Services; **POP3** is NOT a hardware port.',
    ],
    diagrams: [
      {
        title: 'Six-Phase Optimizing Compiler Pipeline & Symbol Table',
        caption: 'Phases 1-5 are largely machine-independent (Front-End); Phase 6 is machine-dependent (Back-End).',
        ascii: `Source Code
    |
    v
[1. Lexical Analyzer] ---------> Token Stream        +----------------+
    |                                                |                |
[2. Syntax Analyzer] ----------> Parse Tree          |                |
    |                                                |  SYMBOL TABLE  |
[3. Semantic Analyzer] --------> Semantic Tree   <-->|  (Identifiers  |
    |                                                |  & Attributes) |
[4. Intermediate Code Gen] ----> 3-Addr / Triples    |                |
    |                                                |                |
[5. Code Optimizer] -----------> Optimized IR        +----------------+
    |
[6. Target Code Generator] ----> Machine Code (Machine-Dependent!)`,
      },
    ],
    tables: [
      {
        title: 'Top-Down vs Bottom-Up Parsers & LR Power Hierarchy',
        headers: ['Property', 'Top-Down Parsing', 'Bottom-Up Parsing'],
        rows: [
          ['Tree Construction', 'Root (Start symbol) → Leaves', 'Leaves (Tokens) → Root (Start symbol)'],
          ['Derivation Produced', '**Leftmost derivation**', '**Rightmost derivation in reverse**'],
          ['Key Action', 'Predict production & match token', '**Shift** token / **Reduce** handle at stack top'],
          ['Classic Examples', '**Recursive-Descent**, `LL(1)`', 'Shift-Reduce, `LR(0) < SLR(1) < LALR(1) <` **`CLR(1)`**'],
          ['Generator Tool', 'ANTLR', '**YACC** (Yet Another Compiler-Compiler — `LALR(1)`)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking `LALR(1)` is more powerful than `CLR(1)` — FALSE! **Canonical LR (`CLR(1)`)** is the **most powerful** LR parser (`LALR(1)` merges states to shrink tables at the cost of slightly less power).',
      'Confusing K-Means with K-Nearest Neighbors (KNN) — **K-Means** is unsupervised **clustering**; **KNN** is supervised **classification** (NOT a clustering method!).',
      'Calling `wait(M)` before `wait(F)` in Producer-Consumer — causes immediate **Deadlock** when the buffer is empty! Always call **`wait(F), wait(M)`**!',
    ],
    examTips: [
      'PDF FAQ (`ch14-q0295`, `q0298`, `q0299`, `q0308`, `q0320`–`q0327`, `q0338`–`q0349`): Lexical generates **Token stream**; Machine-dependent = **Code generation**; Most powerful parser = **Canonical LR**; Bottom-up = **Rightmost derivation in reverse**; Top-down = **Recursive-descent**; 3-address record = **Triple**; Symbol store = **Symbol table**; Cross compiler = targets another machine; Loader does NOT do **Translation**; **YACC** = Yet Another Compiler-Compiler.',
      'PDF FAQ (`ch14-q0245`–`q0258`, `q0269`, `q0290`, `q0310`–`q0312`, `q0339`): K-Means = clustering by partitioning; NOT clustering = **KNN**; NOT dispersion = **Median**; Eclat = **Vertical data format**; ETL `E` = **Extract**; Primary warehouse table = **Fact table**; Hadoop DataNode/NameNode = **Worker/Master**.',
      'PDF FAQ (`ch14-q0330`–`q0336`, `q0346`, `q0351`, `q0352`): NOT PaaS = **Virtual Machine** (IaaS); CRM SaaS = **Business Services**; NOT a port = **POP3**; Consumer semaphore = **`wait(F), wait(M)`**.',
    ],
    realWorldApplications: ['LLVM/GCC compiler toolchains, YACC/Bison SQL & language parsers, Apache Hadoop/Spark enterprise data lakes, industrial ETL data warehouses.'],
    connectionsToOtherTopics: ['Chomsky Hierarchy & CFG (14-04 Topic 12)', 'C++ & Python Compilation Models (14-01 Topic 1)'],
    pdfQuestionIds: ['ch14-q0245', 'ch14-q0246', 'ch14-q0247', 'ch14-q0248', 'ch14-q0249', 'ch14-q0250', 'ch14-q0251', 'ch14-q0252', 'ch14-q0253', 'ch14-q0254', 'ch14-q0255', 'ch14-q0256', 'ch14-q0257', 'ch14-q0258', 'ch14-q0259', 'ch14-q0260', 'ch14-q0261', 'ch14-q0262', 'ch14-q0263', 'ch14-q0264', 'ch14-q0265', 'ch14-q0266', 'ch14-q0268', 'ch14-q0269', 'ch14-q0270', 'ch14-q0271', 'ch14-q0272', 'ch14-q0273', 'ch14-q0274', 'ch14-q0275', 'ch14-q0276', 'ch14-q0277', 'ch14-q0278', 'ch14-q0279', 'ch14-q0280', 'ch14-q0281', 'ch14-q0282', 'ch14-q0284', 'ch14-q0285', 'ch14-q0286', 'ch14-q0287', 'ch14-q0288', 'ch14-q0289', 'ch14-q0290', 'ch14-q0292', 'ch14-q0293', 'ch14-q0294', 'ch14-q0295', 'ch14-q0296', 'ch14-q0297', 'ch14-q0298', 'ch14-q0299', 'ch14-q0300', 'ch14-q0302', 'ch14-q0303', 'ch14-q0304', 'ch14-q0306', 'ch14-q0307', 'ch14-q0308', 'ch14-q0309', 'ch14-q0310', 'ch14-q0311', 'ch14-q0312', 'ch14-q0313', 'ch14-q0315', 'ch14-q0316', 'ch14-q0317', 'ch14-q0318', 'ch14-q0319', 'ch14-q0320', 'ch14-q0321', 'ch14-q0322', 'ch14-q0323', 'ch14-q0324', 'ch14-q0325', 'ch14-q0326', 'ch14-q0327', 'ch14-q0328', 'ch14-q0329', 'ch14-q0330', 'ch14-q0331', 'ch14-q0333', 'ch14-q0334', 'ch14-q0335', 'ch14-q0336', 'ch14-q0338', 'ch14-q0339', 'ch14-q0340', 'ch14-q0341', 'ch14-q0342', 'ch14-q0344', 'ch14-q0345', 'ch14-q0346', 'ch14-q0347', 'ch14-q0349', 'ch14-q0350', 'ch14-q0114-p624-2', 'ch14-q0351', 'ch14-q0352'],
  },
];

const allCh14Topics = [...ch14Part1, ...ch14Part2];

writeTheoryChapter({
  chapterId: '14',
  overview:
    'Chapter 14 (Miscellaneous) covers all 353 original uploaded PDF MCQs across all 4 original subchapters (14-01 Languages, 14-02 Artificial Intelligence, 14-03 Internet of Things, and 14-04 Theory of Computation), organized cleanly into 13 textbook-level modules: Programming Language Generations & Paradigms (1GL–5GL, LISP, Prolog, Compilers vs Interpreters), Complete NCERT Class 11–12 Python (Fundamentals, Data Structures, Text/Binary `pickle`/CSV File Handling, Exceptions, MySQL & NumPy/Pandas/Matplotlib), Complete C++ & OOP Mastery (Streams, Pointers/References, Constructors/Destructors, Inheritance Visibility, Virtual Functions, Operator Overloading, Templates, STL & Exceptions), Artificial Intelligence (Agents/PEAS, BFS/DFS/A*/Minimax/Alpha-Beta, CSP, STRIPS, FOPL, Semantic Nets, Frames, Expert Systems, ML, ANN/RNN/Backprop, Genetic Algorithms & NLP), Internet of Things & Industry 4.0 (Architecture, MQTT/CoAP/BLE/ZigBee, Gateways & Edge/Cloud), and Theory of Computation & Compiler Design (DFA/NFA, Regular Expressions, Pumping Lemma, Chomsky Hierarchy, CFG/CNF/GNF, PDA, Turing Machines, Decidability, NP-Completeness, 6 Compiler Phases, LR/LL Parsing, Data Mining/Hadoop & CS Essentials).',
  topics: allCh14Topics,
  learningChecklist: [
    'Classify 1GL–5GL languages, Imperative vs Declarative (LISP Functional / Prolog Logic), and contrast Compiler, Interpreter, Assembler, Linker, and Loader.',
    'Trace NCERT Python fundamentals: `>>>`, case-sensitivity, mutability, `//`, `in`, `and/or/not`, `range(6,1,-2)`, `randrange(100)+1`, default parameter ordering, and LEGB scope.',
    'Master Python containers & persistence: negative indexing (`str1[-3]`), 1-element Tuple comma trap (`("Good Day")`), Dictionary key overwrite & valid methods, List Stacks, `readlines()`, `pickle`, `csv`, `try/except`, MySQL `commit()`, and Pandas `loc`/`iloc`.',
    'Master C++ OOP: `class` (private) vs `struct` (public), `cin`/`cout`/manipulators, `*ptrdata++`, function pointers, `new`/`delete[]`, Copy Constructors, `virtual ~Base()` order, `friend`/`static`, Inheritance visibility matrix, Abstract classes, 5 non-overloadable operators, Templates, STL reverse iterators, and `<fstream>`.',
    'Compare AI agents (PEAS, Simple Reflex), Uninformed vs Informed Search (BFS/DFS/IDDFS/UCS/A* `f=g+h`, `max{h_1..h_m}`), Alpha-Beta Pruning (`α ≥ β`), CSPs, and STRIPS/Planning Graphs.',
    'Distinguish FOPL Modus Ponens vs Modus Tollens, Semantic Networks, Frames (Slots/Facets), Expert Systems (Inference Engine), Supervised/Unsupervised/RL (MDP), Overfitting, ANN/MLP/SOM/RNN/Backpropagation/Vanishing Gradient, Genetic Algorithms, and NLP.',
    'Explain IoT & Industry 4.0, 3/5-layer architecture, Data Link wireless layer, IoT Gateway Protocol Abstraction, MQTT vs CoAP vs HTTP, BLE (least power), ZigBee Router, and Cloud/Fog/Edge computing.',
    'Convert NFA → DFA via Subset Construction (`2^n`), apply Thompson’s construction & Arden’s Theorem, prove non-regularity with the Pumping Lemma (Pigeonhole Principle), and recall the 4 Chomsky Hierarchy levels & Closure Properties.',
    'Distinguish DPDA vs NPDA, 2-stack PDA = TM, CNF/GNF/S-grammar, parse tree height bounds, CFG Ambiguity undecidability, Turing Machine 7-tuple (no output tape), Halting Problem, Rice’s Theorem, and P/NP/NP-Complete.',
    'Trace the 6 Compiler Phases, Symbol Table, Top-Down (Recursive-Descent/LL) vs Bottom-Up (Shift-Reduce/CLR(1)/YACC), 3-Address Code Triples, Code Optimization, Data Warehousing (ETL/Fact Table), K-Means vs KNN, and Hadoop (NameNode/DataNode).',
  ],
  importantConceptsToRemember: [
    {
      category: 'Fact',
      title: 'Top Python NCERT & PDF Exam Traps',
      detail: 'Python is **case-sensitive** (`>>>` = ready). `125 //= 13` = `9`; `randrange(100)+1` → `1..100`; `while 1 % 1:` runs `0` times; `Msg = ("Good Day")` is **`str`** (needs comma for tuple!); `dict` has NO `remove()`; duplicate keys overwrite; `pickle` = binary files; `try...except` = runtime errors; `len(F.readlines())` = line count.',
    },
    {
      category: 'Rule',
      title: 'Top C++ OOP & Pointer Rules',
      detail: '`class` defaults to `private`, `struct` to `public`. `virtual ~Base()` runs `Base Const → Derived Const → Derived dest → Base dest`. `friend` is NOT a member yet accesses all members; `static` member fn accesses ONLY `static` members. 5 non-overloadable operators: **`.`, `.*`, `::`, `?:`, `sizeof`**. STL `reverse_iterator` uses **`++`** to move backward!',
    },
    {
      category: 'Formula',
      title: 'A* Search, Alpha-Beta Pruning & AI Logic Rules',
      detail: '`f(n) = g(n) + h(n)`; best admissible combination = **`max{h_1..h_m}`**; A* expands all nodes with `f(n) < C*`. Alpha-Beta prunes at `α ≥ β` (`O(b^{m/2})`). **Modus Ponens**: `α → β, α ⊢ β`; **Modus Tollens**: `α → β, ¬β ⊢ ¬α`. Frames = Slots/Facets; SOM = Unsupervised NN; MLP = Supervised NN; Backprop is NOT a GA operator!',
    },
    {
      category: 'Fact',
      title: 'IoT & Industry 4.0 Quick Facts',
      detail: 'IoT + real-time data + CPS = **Industry 4.0**. Short-range / lowest power = **Bluetooth / BLE (Bluetooth Low Energy)**. Transfers ZigBee data = **ZigBee Router**. Wireless layer = **Data Link Layer**. Gateway role = **Protocol Abstraction**. Device pub-sub protocol = **MQTT** (TCP); CoAP uses UDP.',
    },
    {
      category: 'Difference',
      title: 'Chomsky Hierarchy, Closure & Automata Power',
      detail: 'Type-3 Regular (DFA = NFA) ⊂ Type-2 CFL (**DPDA < NPDA**) ⊂ Type-1 CSL (**LBA**) ⊂ Type-0 RE (**Turing Machine**, no separate output tape!). 2-stack PDA = TM. CFLs are **NOT closed** under Intersection or Complementation; CFG **Ambiguity** is **Undecidable**. Pumping Lemma = **Pigeonhole Principle** (proves non-regularity ONLY).',
    },
    {
      category: 'Rule',
      title: 'Compiler 6 Phases, Parsing & Big Data Essentials',
      detail: 'Lexical (Tokens) → Syntax → Semantic → Intermediate Code (**Triples**) → Optimization → **Code Generation (machine-dependent)**. Bottom-up = **Rightmost derivation in reverse**; most powerful LR = **Canonical LR (CLR(1))**; **YACC** = Yet Another Compiler-Compiler; **Loader** does NOT translate. **Hadoop**: NameNode = Master, DataNode = Worker; **K-Means** = clustering (**KNN** is NOT!).',
    },
  ],
  references: CH14_REFERENCES,
});
