// Textbook-grade Theory Builder for Chapter 04: Problem Solving through C Programming
// Grounded strictly in all 160 original uploaded PDF MCQs under subchapter 04-01,
// cleanly organized into 10 comprehensive, textbook-level topics.

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH04_REFERENCES = [
  'Brian W. Kernighan & Dennis M. Ritchie (K&R), The C Programming Language, 2nd Ed., Prentice Hall',
  'E. Balagurusamy, Programming in ANSI C, 8th Ed., McGraw-Hill',
  'Yashavant Kanetkar, Let Us C, 18th Ed., BPB Publications',
  'Byron Gottfried, Programming with C (Schaum’s Outline Series), McGraw-Hill',
  'ISO/IEC 9899 (C99 / C11 Standard) & NCERT Computer Science Foundation',
];

const ch04Part1 = [
  // ==================== Topic 1 ====================
  {
    subChapterId: '04-01',
    title: 'C Program Structure, Compilation Pipeline, Language Generations, Tokens & Identifiers',
    summaryIntro:
      'C, created by Dennis Ritchie at Bell Labs (1972) as a system programming language for UNIX, bridges high-level readability with low-level hardware control. Mastering the 4-stage C compilation pipeline, language processors, error categories, keywords, and identifier rules builds an unshakable foundation.',
    definitions: [
      {
        term: 'Compiler, Assembler, Linker & Loader',
        englishDefinition:
          '**Compiler** translates high-level source code to assembly/object code; **Assembler** converts assembly mnemonics to machine object code; **Linker** combines multiple object files and libraries into an executable; **Loader** loads the executable image from disk into main memory (RAM) for execution.',
        hinglishExplanation:
          'Source code (`.c`) ko machine language (`.exe`) tak pahunchane ki 4-team relay race: Preprocessor → Compiler → Assembler → Linker (`.exe` banata hai) → Loader (hard disk se RAM mein run karne ke liye load karta hai).',
      },
      {
        term: 'Tokens, Keywords & Identifiers',
        englishDefinition:
          'A **Token** is the smallest lexical unit in C (6 types: Keywords, Identifiers, Constants, String Literals, Operators, Punctuators). **Keywords** are 32 reserved words in ANSI C89 with fixed meanings; **Identifiers** are user-defined names for variables, functions, and arrays.',
        hinglishExplanation:
          'Program ke sabse chhote valid words Tokens kehlate hain. Keywords (`int`, `while`, `return`, etc.) reserved hote hain jinhe variable name nahi bana sakte; Identifiers hum khud naam rakhte hain.',
      },
      {
        term: 'Syntax, Runtime (Exception) & Logical Errors',
        englishDefinition:
          '**Syntax errors** violate grammar rules (caught at compile time); **Runtime errors / Exceptions** disrupt normal program execution at runtime (e.g., divide-by-zero, segmentation fault); **Logical errors** produce incorrect output without crashing.',
        hinglishExplanation:
          'Grammar galti (semicolon bhoolna) = Syntax error (compile time); chalte program mein crash (divide by 0) = Runtime error/Exception; program chale par galat answer de (`+` ki jagah `-`) = Logical error.',
      },
    ],
    detailedContent: `### History, Features & Language Generations
- **Father of C:** **Dennis Ritchie** (1972, AT&T Bell Laboratories); originally developed as a **system programming language** to rewrite the UNIX operating system.
- **Generations of Programming Languages:**
  1. **1GL (Machine Language):** Pure binary (\`0\`s and \`1\`s); directly executed by CPU, fastest, but machine-dependent and error-prone (used in first-generation computers).
  2. **2GL (Assembly Language):** Human-readable mnemonics (\`MOV\`, \`ADD\`); translated by an **Assembler**; still hardware-specific.
  3. **3GL (High-Level Languages):** Portable, English-like (\`C\`, \`C++\`, \`Java\`, \`Python\`, \`Perl\`). Compiled languages (\`C\`, \`C++\`) produce native machine executables ahead of time; typically interpreted/scripting languages (\`Perl\`, \`Python\`) execute line-by-line via an interpreter.
- **Modular Programming:** Divides a complex problem into independent **modules / subprograms** (functions & subroutines), improving readability, reusability, parallel development, and debugging.

### The Four-Stage C Compilation Pipeline (\`xyz.c\` → \`xyz.exe\`)
1. **Preprocessing (\`xyz.c → xyz.i\`):** Expands \`#include\` header files (e.g., replacing \`#include <stdio.h>\` with its full text), expands \`#define\` macros, strips comments.
2. **Compilation (\`xyz.i → xyz.s\`):** Checks syntax/semantics and translates expanded C code into **assembly code**.
3. **Assembling (\`xyz.s → xyz.obj / xyz.o\`):** Translates assembly instructions into relocatable binary **object code**.
4. **Linking (\`xyz.obj + libraries → xyz.exe / a.out\`):** Resolves external references (like \`printf\`), links standard/static libraries, and **creates the final executable (\`.exe\`) file**!
*(Note: The **Loader** transfers the \`.exe\` image from disk to RAM; the **Command Interpreter / Shell** reads and executes user commands; **Lex** is a lexical analyzer generator tool producing \`lex.yy.c\`!)*

### Rules for Forming Valid Identifiers in C
1. May contain **letters (\`A-Z\`, \`a-z\`)**, **digits (\`0-9\`)**, and **underscore (\`_\`)** ONLY (no spaces, hyphens, \`@\`, \`$\`, or punctuation).
2. **MUST begin with a letter or underscore (\`_\`)** — **NEVER with a digit** (e.g., \`2num\` is INVALID; \`_num2\` is VALID).
3. **Case-sensitive:** \`Count\`, \`count\`, and \`COUNT\` are three distinct identifiers.
4. **Cannot be a C Keyword** (32 ANSI C89 keywords: \`auto, break, case, char, const, continue, default, do, double, else, enum, extern, float, for, goto, if, int, long, register, return, short, signed, sizeof, static, struct, switch, typedef, union, unsigned, void, volatile, while\` — C99 added \`inline, restrict, _Bool, _Complex, _Imaginary\`).

### Command-Line Arguments (\`argc\` & \`argv\`)
\`int main(int argc, char *argv[])\`
- **\`argc\` (Argument Count):** Total number of command-line arguments (always \`≥ 1\`, because \`argv[0]\` is the program name itself!).
- **\`argv\` (Argument Vector):** An **array of character pointers (\`char *\`)** pointing to each argument string, with \`argv[argc] == NULL\`.`,
    keyPoints: [
      '**Dennis Ritchie** is the father of C, originally built as a **system programming language** for UNIX.',
      'Compilation pipeline: **`.c` → (Preprocessor) → `.i` → (Compiler) → `.s` → (Assembler) → `.obj/.o` → (Linker) → `.exe`**; **Loader** moves `.exe` from disk to RAM.',
      'The **`.exe`** file in C is created at the **Linking** stage (NOT during compilation alone!).',
      'Identifiers consist of letters, digits, and `_`, are case-sensitive, cannot be a keyword, and **cannot start with a digit**.',
      'In `main(int argc, char *argv[])`, **`argv`** is an **array of pointers to strings (char pointers)**.',
      'A runtime condition disrupting normal execution flow is an **Exception / Runtime error**; violating grammar rules gives a **Syntax error**.',
    ],
    diagrams: [
      {
        title: 'Four-Stage C Compilation & Execution Pipeline',
        caption: 'Exact intermediate files generated when compiling `prog.c`.',
        ascii: `prog.c --[Preprocessor]--> prog.i --[Compiler]--> prog.s --[Assembler]--> prog.o/.obj
                                                                               |
RAM Execution <--[Loader]-- prog.exe <--[Linker + C Standard Library (libc)]---+`,
      },
    ],
    tables: [
      {
        title: 'Language Processors & Their Exact Roles',
        headers: ['Tool', 'Input', 'Output', 'Core Function'],
        rows: [
          ['Preprocessor', 'Source `.c`', 'Expanded `.i`', 'Replaces `#include`, expands `#define`, strips comments'],
          ['Compiler', 'Expanded `.i`', 'Assembly `.s` / Object', 'Syntax/semantic checks & code generation'],
          ['Assembler', 'Assembly `.s`', 'Object `.o` / `.obj`', 'Converts mnemonics to machine opcodes'],
          ['Linker', 'Object files + Libs', 'Executable `.exe`', 'Combines modules & resolves external symbols'],
          ['Loader', 'Executable on Disk', 'Process in RAM', 'Transfers executable image into main memory'],
          ['Lex', 'Token rules `.l`', '`lex.yy.c`', 'Generates C lexical analyzer (`yylex()`)'],
        ],
      },
    ],
    commonMisconceptions: [
      'Thinking the Compiler directly creates `.exe` — the **Linker** creates `.exe` after linking object files with standard libraries!',
      'Thinking `main` is a C keyword — FALSE! `main` is a special user-defined **identifier** (NOT one of the 32 reserved keywords!).',
    ],
    examTips: [
      'PDF FAQ: "Father of C language" → **Dennis Ritchie**; "C was primarily developed as a ___" → **System programming language**.',
      'PDF FAQ: "In which stage is `#include <stdio.h>` replaced by contents of `stdio.h`?" → **Preprocessing**.',
      'PDF FAQ: "Transfers executable image from hard disk to main memory" → **Loader**; "Main function of command interpreter" → **Get and execute the next user-specified command**.',
    ],
    realWorldApplications: ['Operating system kernels (Linux, Windows core), embedded firmware, compilers, database engines (SQLite, PostgreSQL), Python/Git internals.'],
    connectionsToOtherTopics: ['Preprocessor Directives (Topic 10)', 'Operating Systems & Compilers (Ch 05, Ch 06)'],
    pdfQuestionIds: ['ch04-q0002', 'ch04-q0003', 'ch04-q0004', 'ch04-q0006', 'ch04-q0007', 'ch04-q0009', 'ch04-q0011', 'ch04-q0014', 'ch04-q0021', 'ch04-q0026', 'ch04-q0027', 'ch04-q0032', 'ch04-q0033', 'ch04-q0042', 'ch04-q0045', 'ch04-q0051', 'ch04-q0052', 'ch04-q0056', 'ch04-q0057', 'ch04-q0058', 'ch04-q0063', 'ch04-q0075', 'ch04-q0078', 'ch04-q0079', 'ch04-q0080', 'ch04-q0081', 'ch04-q0082', 'ch04-q0084', 'ch04-q0086', 'ch04-q0087', 'ch04-q0089', 'ch04-q0091', 'ch04-q0093', 'ch04-q0159', 'ch04-q0160'],
  },

  // ==================== Topic 2 ====================
  {
    subChapterId: '04-01',
    title: 'Data Types, Modifiers, Constants, Type Conversion, Format Specifiers & Endianness',
    summaryIntro:
      'A Data Type specifies the set of legal values a variable can hold, its memory footprint, and valid operations. Mastering C’s basic types, `void` vs `void *`, octal/hex literals, `printf`/`scanf` specifiers, implicit promotions, and Little-Endian byte layout directly answers dozens of C output MCQs.',
    definitions: [
      {
        term: 'Data Type',
        englishDefinition:
          'A classification specifying the domain of legal values, memory representation size (in bytes), and permitted operations for a variable or expression.',
        hinglishExplanation:
          'Variable mein kis tarah ka data store hoga (`int`, `float`, `char`), kitne bytes RAM lagegi, aur us par kaunse operations allowed hain — iski specification ko Data Type kehte hain.',
      },
      {
        term: 'Static & Weak Typing in C',
        englishDefinition:
          'C is **statically typed** (variable types are checked at compile time) and **weakly typed** (permits implicit conversions, pointer casts, and treating memory flexibly across types), unlike Java which is statically & strongly typed.',
        hinglishExplanation:
          'C compile time par types check karta hai (Static), lekin `int` ko `char`/`float` ya pointer casts ko aasaani se allow kar deta hai (Weak type system).',
      },
      {
        term: 'Little-Endian vs Big-Endian',
        englishDefinition:
          'In **Little-Endian** (x86/x64), the Least Significant Byte (LSB) of a multi-byte value is stored at the lowest memory address; in **Big-Endian** (network byte order), the Most Significant Byte (MSB) is stored at the lowest address.',
        hinglishExplanation:
          'Example `0x12345678`: Little-Endian mein memory ke lowest address par pehle `0x78` (LSB) store hota hai (`78 56 34 12`); Big-Endian mein pehle `0x12` (MSB) store hota hai (`12 34 56 78`).',
      },
    ],
    detailedContent: `### C Data Types, Modifiers & Typical Sizes (32/64-bit LP64/LLP64)
1. **Basic (Primitive) Types:** \`char\` (1 byte), \`int\` (4 bytes on 32/64-bit; 2 bytes on 16-bit Turbo C), \`float\` (4 bytes, ~6–7 decimal digits), \`double\` (8 bytes, ~15–16 digits), \`void\` (valuless / incomplete type).
2. **Type Modifiers:** \`signed\`, \`unsigned\`, \`short\` (2 bytes), \`long\` (4 or 8 bytes), \`long long\` (8 bytes), \`long double\` (10/12/16 bytes).
   - Signed \`n\`-bit range: **\`-2^(n-1)\` to \`2^(n-1) - 1\`** (e.g., \`signed char\`: \`-128\` to \`+127\`).
   - Unsigned \`n\`-bit range: **\`0\` to \`2^n - 1\`** (e.g., \`unsigned char\`: \`0\` to \`255\`).
3. **Derived Types:** Arrays, Pointers, Functions.
4. **User-Defined Types:** \`struct\`, \`union\`, \`enum\`, \`typedef\`.

### The \`void x;\` vs \`void *p;\` Rule (Classic PDF Trap!)
- **\`void x;\` is ILLEGAL (Compile-Time Error):** \`void\` is an incomplete type with no known byte size, so you can NEVER declare a variable of type \`void\`.
- **\`void *p;\` is COMPLETELY LEGAL:** A \`void *\` is a **generic pointer** (holds any memory address, size = 4 or 8 bytes); it just cannot be dereferenced (\`*p\`) or used in pointer arithmetic without first typecasting it!

### Integer Constants: Decimal, Octal & Hexadecimal (Top Output Trap!)
- **Decimal:** No leading zero — e.g., \`62\` = \`62\`.
- **Octal (Base 8):** Starts with leading **\`0\`** (digits \`0–7\` only!) — e.g., \`010\` = \`1×8 + 0 = 8\`; \`062\` = \`6×8 + 2 = 50\`. *(Writing \`089\` is a syntax error!)*
- **Hexadecimal (Base 16):** Starts with **\`0x\`** or **\`0X\`** — e.g., \`0x10\` = \`1×16 + 0 = 16\`; \`0x62\` = \`6×16 + 2 = 98\`.

### \`printf\` / \`scanf\` Conversion Specifiers & Return Values
- \`%d\` / \`%i\` (signed \`int\`), \`%u\` (\`unsigned int\`), \`%o\` (octal), \`%x\` / \`%X\` (hex), \`%c\` (\`char\`), \`%s\` (string), \`%p\` (pointer address).
- Floating-point specifiers: \`%f\` (fixed decimal), **\`%e\` / \`%E\`** (scientific notation with **exponent**!), **\`%g\` / \`%G\`** (shorter of \`%f\` or \`%e\`, strips trailing zeros), \`%lf\` (\`double\` in \`scanf\`).
- **Return Values (Exam Gold!):**
  - **\`printf(...)\`** returns the **exact number of characters printed** (e.g., \`printf("Hello")\` prints \`Hello\` and returns \`5\`!).
  - **\`scanf(...)\`** returns the **number of input items successfully matched and assigned** (or \`EOF\` on error).

### Type Conversion (Implicit vs Explicit)
- **Usual Arithmetic Conversions (Implicit Widening):** \`char/short → int → unsigned int → long → unsigned long → float → double → long double\`.
- **Integer Division Trap:** \`8 / 9\` evaluates to **\`0\`** (both operands are \`int\`, fractional part truncated!). Cast to \`(float)8 / 9\` to get \`0.888889\`.
- **Explicit Casting:** \`(target_type) expression\` — e.g., \`(int) 3.9\` yields \`3\`.`,
    keyPoints: [
      '`void x;` is **ILLEGAL** (compile error), while `void *p;` is **LEGAL** (generic pointer).',
      'Leading `0` means **Octal** (`010 = 8`, `062 = 50`); leading `0x` means **Hexadecimal** (`0x10 = 16`, `0x62 = 98`).',
      '`%e` displays a float in **scientific/exponent** format; `%g` picks the shorter of `%f` or `%e`; `%s` prints strings.',
      '`printf()` returns the **count of characters printed**; `scanf()` returns the **count of inputs successfully read**.',
      'C has a **weak type system with static types**; Java has a strong type system with static types.',
      'In **Little-Endian**, the LSB is stored at the lowest address (so casting `int x = 1` to `char *` reads `*p == 1`!).',
    ],
    tables: [
      {
        title: 'Standard C Data Types, Sizes, Ranges & Format Specifiers',
        headers: ['Data Type', 'Size (32/64-bit)', 'Range', 'Format Specifier'],
        rows: [
          ['signed char', '1 byte', '-128 to +127', '%c'],
          ['unsigned char', '1 byte', '0 to 255', '%c / %u'],
          ['short int', '2 bytes', '-32,768 to +32,767', '%hd'],
          ['int (signed)', '4 bytes (2 in 16-bit)', '-2,147,483,648 to +2,147,483,647', '%d / %i'],
          ['unsigned int', '4 bytes', '0 to 4,294,967,295', '%u'],
          ['float', '4 bytes', '3.4E-38 to 3.4E+38 (~7 digits)', '%f, %e, %g'],
          ['double', '8 bytes', '1.7E-308 to 1.7E+308 (~15 digits)', '%lf (scanf), %f/%e/%g'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Octal/Hex Constants & Nested `printf` Return Value (Original PDF Patterns)',
        language: 'c',
        code: `#include <stdio.h>

int main() {
    int a = 0x10, b = 010;
    printf("0x10 + 010 = %d\\n", a + b);
    printf("%d %d %d\\n", 62, 062, 0x62);
    if (printf("%d", printf("Hello")))
        printf("India\\n");
    else
        printf("BYE\\n");
    return 0;
}`,
        output: `0x10 + 010 = 24
62 50 98
Hello5India`,
        explanation:
          '`0x10 = 16`, `010 = 8`, sum = `24`. `62 = 62`, `062 = 50`, `0x62 = 98`. Inner `printf("Hello")` prints `Hello` and returns `5`; outer `printf("%d", 5)` prints `5` and returns `1` (true), triggering `printf("India")`.',
      },
    ],
    commonMisconceptions: [
      'Reading `062` as decimal 62 — any integer literal starting with `0` is **Octal** (`6×8 + 2 = 50`)!',
      'Thinking `printf("Hello")` returns `0` or `void` — it returns `int` equal to the number of characters printed (`5`).',
    ],
    examTips: [
      'PDF FAQ: "Statement I: `void x;` (FALSE/illegal), Statement II: `void *p;` (TRUE/legal)".',
      'PDF FAQ: "Conversion characters for float with exponent and string" → **`%e`** and **`%s`**.',
      'PDF FAQ: "Output of `printf("%d%d%d", 62, 062, 0x62);`" → **`625098`**.',
    ],
    realWorldApplications: ['Network protocol endianness conversion (`htons`/`ntohl`), embedded memory-mapped register sizing (`uint8_t`, `uint32_t`).'],
    connectionsToOtherTopics: ['Operators & Integer Promotion (Topic 3)', 'Unions & Endianness Probing (Topic 9)'],
    pdfQuestionIds: ['ch04-q0008', 'ch04-q0010', 'ch04-q0019', 'ch04-q0037', 'ch04-q0041', 'ch04-q0047', 'ch04-q0048', 'ch04-q0061', 'ch04-q0062', 'ch04-q0070', 'ch04-q0076', 'ch04-q0123', 'ch04-q0125', 'ch04-q0132', 'ch04-q0133', 'ch04-q0150'],
  },

  // ==================== Topic 3 ====================
  {
    subChapterId: '04-01',
    title: 'Operators, Precedence, Associativity, Short-Circuiting & Bitwise Tricks',
    summaryIntro:
      'C provides an extraordinarily rich set of operators — arithmetic, relational, logical, bitwise, assignment, ternary, comma, and increment/decrement. Knowing exact precedence, associativity, short-circuit evaluation, signed modulo rules, and Undefined Behavior prevents 90% of exam traps.',
    definitions: [
      {
        term: 'Operator Precedence & Associativity',
        englishDefinition:
          '**Precedence** determines which operator binds more tightly in an unparenthesized expression; **Associativity** breaks ties among operators of equal precedence (either Left-to-Right or Right-to-Left).',
        hinglishExplanation:
          'Precedence batata hai kaunsa operator pehle evaluate hoga (`*` pehle `+` se); aur barabar precedence wale operators mein kaunsa pehle chalega ye Associativity batata hai (e.g., `a = b = 5` Right-to-Left chalta hai).',
      },
      {
        term: 'Short-Circuit Evaluation',
        englishDefinition:
          'In logical expressions `A && B` (if `A` is false, `B` is NEVER evaluated) and `A || B` (if `A` is true, `B` is NEVER evaluated) — strictly guaranteed Left-to-Right by the C standard.',
        hinglishExplanation:
          '`&&` mein agar left part FALSE (0) ho toh right part bilkul evaluate nahi hota; `||` mein agar left part TRUE (non-zero) ho toh right part skip ho jata hai!',
      },
    ],
    detailedContent: `### Master Precedence & Associativity Ladder (Highest → Lowest)
1. **Postfix (L → R):** \`()\`, \`[]\`, \`->\`, \`.\`, postfix \`++\`, \`--\` (**Highest precedence!**)
2. **Unary (R → L):** prefix \`++\`, \`--\`, \`+\`, \`-\`, \`!\`, \`~\`, \`(type)\`, \`*\` (deref), \`&\` (addr), \`sizeof\`
3. **Multiplicative (L → R):** \`*\`, \`/\`, \`%\`
4. **Additive (L → R):** \`+\`, \`-\`
5. **Bitwise Shift (L → R):** \`<<\`, \`>>\`
6. **Relational (L → R):** \`<\`, \`<=\`, \`>\`, \`>=\`
7. **Equality (L → R):** \`==\`, \`!=\`
8. **Bitwise AND / XOR / OR (L → R):** \`&\` → \`^\` → \`|\` *(CRITICAL TRAP: Bitwise \`&\`, \`^\`, \`|\` have LOWER precedence than \`==\` and \`!=\`!)*
9. **Logical AND / OR (L → R):** \`&&\` → \`||\`
10. **Ternary Conditional (R → L):** \`cond ? expr1 : expr2\` (**3 operands**, NOT 4!)
11. **Assignment (R → L):** \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\`, etc.
12. **Comma Operator (L → R):** \`,\` (**Lowest precedence!** Evaluates left operand, discards it, evaluates & returns right operand).

### Five Classic C Operator Traps Directly Tested in Original PDF!
1. **Signed Modulo \`%\` Sign Rule (C99/C11):** Result of \`a % b\` ALWAYS takes the **sign of the dividend \`a\`** (and \`%\` works ONLY on integers, NEVER \`float\`/\`double\`!):
   - \`7 % -3 == 1\` | \`-7 % 3 == -1\` | \`-7 % -3 == -1\`.
2. **Chained Relational Trap:** \`x > n >= m\` does NOT mean "n is between m and x"! It parses Left-to-Right as \`(x > n) >= m\`, where \`(x > n)\` yields \`0\` or \`1\`, then compares \`0/1 >= m\`!
3. **Comma Operator:** \`k = (v = 20, v + 2);\` sets \`v = 20\`, evaluates \`v + 2 = 22\`, and assigns **\`k = 22\`**! (Without parentheses, \`k = v = 20, v + 2;\` assigns \`k = 20\` because \`=\` has higher precedence than \`,\`!)
4. **Pre vs Post Increment & Undefined Behavior:**
   - \`int k = 8, v = 8; i = k / ++v;\` → \`++v\` increments \`v\` to \`9\` BEFORE division → \`8 / 9 = 0\`!
   - **\`k = ++val * ++val;\`** modifies \`val\` twice without a sequence point → **Undefined Behavior** in ISO C (compiler-dependent: some older Turbo C compilers print \`9\` by doing both increments first \`3*3\`, GCC may print \`6\` or \`9\`!).
5. **Swapping Two Variables with ZERO Temporary Variables (\`0\` temp vars!):**
   - Arithmetic: \`a = a + b; b = a - b; a = a - b;\`
   - Bitwise XOR (no overflow!): \`a ^= b; b ^= a; a ^= b;\`
6. **Bitwise Set-Bit Counting (Brian Kernighan’s Trick):** \`while (N > 0) { count++; N = N & (N - 1); }\` clears the lowest set bit per iteration, returning the **number of 1-bits** in \`N\`! (And \`(N & (N - 1)) == 0\` checks if \`N\` is a **power of 2**!).`,
    keyPoints: [
      'Highest precedence operators: **`() [] -> .`**; Lowest precedence operator: **Comma (`,`)**.',
      'Right-to-Left associative operators: ONLY **Unary, Ternary (`?:`), and Assignment (`=`, `+=`)** — all others are Left-to-Right!',
      'Ternary operator `?:` requires exactly **3 operands** (NOT 4!).',
      'In C99/C11, `a % b` takes the sign of **`a` (dividend)**: `7 % -3 = 1`, `-7 % 3 = -1`.',
      'Minimum temporary variables needed to swap two numbers = **`0`** (using XOR or `+`/`-`).',
      'Bitwise `&`, `^`, `|` have **lower precedence** than `==`, `!=`, `<`, `>` — always parenthesize `(x & 1) == 0`!',
    ],
    tables: [
      {
        title: 'Bitwise Operators Quick Reference (Assuming 8-bit: a = 5 = 00000101, b = 3 = 00000011)',
        headers: ['Operator', 'Name', 'Expression', 'Result (Binary / Decimal)', 'Classic Trick'],
        rows: [
          ['&', 'Bitwise AND', 'a & b', '00000001 (1)', '`n & 1` checks odd/even; `n & (n-1)` clears lowest 1-bit'],
          ['|', 'Bitwise OR', 'a | b', '00000111 (7)', '`n | (1 << k)` sets k-th bit'],
          ['^', 'Bitwise XOR', 'a ^ b', '00000110 (6)', 'Swap without temp; `x ^ x = 0` finds unique element'],
          ['~', 'Bitwise NOT', '~a', '11111010 (-6 signed)', '1’s complement (`~n == -(n + 1)` in 2’s complement)'],
          ['<<', 'Left Shift', 'a << 1', '00001010 (10)', 'Fast multiply by `2^k`'],
          ['>>', 'Right Shift', 'a >> 1', '00000010 (2)', 'Fast floor divide by `2^k` (for non-negative)'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Comma, Modulo, Ternary, Pre-Increment & Precedence Expressions (Original PDF)',
        language: 'c',
        code: `#include <stdio.h>

int main() {
    int k, v;
    k = (v = 20, v + 2);
    printf("Comma k=%d\\n", k);
    printf("Modulo: %d %d\\n", 7 % -3, -7 % 3);

    int x = 22, y = 15;
    x = (x > y) ? (x + y) : (x - y);
    printf("Ternary x=%d\\n", x);

    int a = 8, b = 8;
    printf("8 / ++8 = %d\\n", a / ++b);

    // Precedence check: i=0, j=1, k=-1, x=0.5, y=0.0
    int i = 0, j = 1, m = -1;
    float fx = 0.5f, fy = 0.0f;
    printf("Expr1=%d Expr2=%d\\n", (fx * 3 && 3) || (j | m), (fx * fy < i + j) || m);
    return 0;
}`,
        output: `Comma k=22
Modulo: 1 -1
Ternary x=37
8 / ++8 = 0
Expr1=1 Expr2=1`,
        explanation:
          'Verifies every PDF operator expression: comma returns 22; `7%-3 = 1`, `-7%3 = -1`; ternary picks `22+15 = 37`; `8/9 = 0`; `0.5*3 = 1.5` (true) `&& 3` (true) `|| ...` short-circuits to `1`; `0.0 < 1` is `1`, `1 || -1` short-circuits to `1`.',
      },
    ],
    workedExamples: [
      {
        title: 'Exact Precedence Order in `if (m == 20 - 10 || n > 10)` (Original PDF `ch04-q0153`)',
        problem: 'Determine the exact order of operator execution in `if (m == 20 - 10 || n > 10)`.',
        steps: [
          'List operators: `-` (Additive), `>` (Relational), `==` (Equality), `||` (Logical OR).',
          'Precedence order (highest to lowest): 1st `-` (`20 - 10 = 10`), 2nd `>` (`n > 10`), 3rd `==` (`m == 10`), 4th `||` (short-circuit: note `m == (20 - 10)` is evaluated before `n > 10` at runtime due to `||` left-to-right short-circuiting, while by pure precedence table: `-` > `>` > `==` > `||`!).',
        ],
        finalAnswer: 'Operator precedence order: **`-`, `>`, `==`, `||`** (with short-circuit runtime evaluating left side of `||` first).',
      },
    ],
    commonMisconceptions: [
      'Thinking `=` and `==` do the same thing — `if (y = 3)` ASSIGNS `3` to `y` and ALWAYS evaluates to TRUE (`3 ≠ 0`)!',
      'Thinking `sizeof(++i)` increments `i` — FALSE! `sizeof` is evaluated at **compile time** (except for C99 VLAs), so `++i` is NEVER executed!',
    ],
    examTips: [
      'PDF FAQ: "Minimum temporary variables needed to swap two variables" → **`0`**.',
      'PDF FAQ: "Statement I: Ternary operator requires 4 operands (FALSE — it takes 3!)."',
      'PDF FAQ: "`>=` is a ___ operator" → **Relational operator**.',
    ],
    realWorldApplications: ['Embedded bit-masking & hardware registers, cryptographic XOR/shift primitives, branchless high-frequency trading code.'],
    connectionsToOtherTopics: ['Control Flow (Topic 4)', 'Structure Member Pointer Precedence `++p->z` (Topic 9)'],
    pdfQuestionIds: ['ch04-q0036', 'ch04-q0040', 'ch04-q0049', 'ch04-q0053', 'ch04-q0094', 'ch04-q0099', 'ch04-q0131', 'ch04-q0147', 'ch04-q0148', 'ch04-q0151', 'ch04-q0153', 'ch04-q0154', 'ch04-q0155', 'ch04-q0158'],
  },

  // ==================== Topic 4 ====================
  {
    subChapterId: '04-01',
    title: 'Control Flow: Branching (if-else, switch), Loops (for, while, do-while) & Block Scoping',
    summaryIntro:
      'Control structures direct program execution through selection (`if-else`, `switch`), iteration (`for`, `while`, `do-while`), and jump statements (`break`, `continue`, `goto`, `return`). Mastering switch fall-through, infinite loops, continue traps, and variable shadowing inside blocks guarantees accuracy on C trace MCQs.',
    definitions: [
      {
        term: 'Entry-Controlled vs Exit-Controlled Loops',
        englishDefinition:
          'In **Entry-Controlled** loops (`for`, `while`), the condition is tested BEFORE executing the body (runs **0 or more** times); in **Exit-Controlled** loops (`do-while`), the body executes BEFORE testing the condition (runs **at least 1 time**).',
        hinglishExplanation:
          '`for` aur `while` pehle condition check karte hain (agar shuru mein hi false ho toh 0 baar chalega); `do-while` pehle body chalata hai phir condition check karta hai (isliye kam se kam **1 baar** zaroor chalega!).',
      },
      {
        term: 'Infinite Loop',
        englishDefinition:
          'A loop whose termination condition never becomes false (0), causing endless repetition (e.g., `while (37)`, `while (1)`, `for (;;)`).',
        hinglishExplanation:
          'C mein koi bhi non-zero number TRUE hota hai — isliye `while(37)` ya `while(87)` kabhi false nahi hota aur **infinite times** chalta rehta hai!',
      },
    ],
    detailedContent: `### 1. Branching: \`if-else\` & \`switch-case\`
- **Truthiness in C:** \`0\` (and \`NULL\`) = **FALSE**; **EVERY non-zero value** (positive, negative, float \`0.5\`, \`37\`, \`-1\`) = **TRUE**!
- **Dangling \`else\` Rule:** An \`else\` always pairs with the **nearest preceding unmatched \`if\`** inside the same block.
- **\`switch-case\` Rules (Frequent Exam Traps!):**
  1. The controlling expression MUST be an **integral type** (\`int\`, \`char\`, \`enum\`) — **NEVER \`float\`, \`double\`, or string**!
  2. Every \`case\` label MUST be a **compile-time constant** (no variables like \`case x:\`, no duplicates).
  3. **Fall-Through:** Without \`break\`, execution falls straight into subsequent \`case\` blocks!
  4. **Unreachable Code:** Any statement placed **directly after \`break;\`** (and before the next \`case\` or \`}\`) inside a \`switch\` can NEVER execute (**unreachable code**)!
  5. \`default\` is optional and can appear anywhere inside \`switch\`.

### 2. Loops & Jump Statements (\`break\`, \`continue\`, \`goto\`)
- **\`for (init; cond; update)\`:** All 3 expressions are optional (\`for (;;)\` is an infinite loop).
- **\`break\`:** Exits the **innermost enclosing loop OR \`switch\`** immediately.
- **\`continue\`:** Skips the remaining statements of the **current iteration** and jumps to the loop’s update/condition check (valid ONLY inside loops, NOT inside \`switch\` alone!).
- **\`goto label;\`:** Unconditional jump within the same function (discouraged in structured programming because it creates spaghetti code, except cleanly exiting deeply nested loops).

### 3. Variable Shadowing & Block Scope Inside Loops (Original PDF \`ch04-q0137\`!)
A variable declared inside \`{ ... }\` has **block scope** and **shadows (hides)** any outer variable of the same name until the block closes.
Example:
\`int i = 3; while (i--) { int i = 10; i--; printf("%d ", i); }\`
The \`while (i--)\` tests and decrements the **outer \`i\`** (runs 3 times: \`3→2→1→0\`), while the body creates a fresh **inner \`i = 10\`**, decrements it to \`9\`, and prints **\`9 9 9\`**!

### 4. Classic Loop Algorithm Recognition (Original PDF \`ch04-q0096\` & \`ch04-q0098\`)
- Repeated addition loop: \`if (Y < 0) { X = -X; Y = -Y; } Z = 0; while (Y > 0) { Z = Z + X; Y = Y - 1; }\` computes **\`Z = X × Y\`** (handles negative \`Y\` too!).
- Subtraction loop: \`while (X != Y) { if (X > Y) X = X - Y; else Y = Y - X; }\` is **Euclid’s subtraction algorithm**, computing **\`GCD(X, Y)\`**!`,
    keyPoints: [
      'In C, `while(37)` or `while(87)` is an **infinite loop** because any non-zero integer is TRUE.',
      '`do-while` is exit-controlled and always executes **at least once**; `for` and `while` execute **0 or more** times.',
      '`switch` only accepts **integral** expressions (`int`/`char`/`enum` — NOT `float`!), and code immediately after `break;` before the next `case:` is **unreachable**.',
      '`continue` skips to the next iteration of a loop; `break` terminates the innermost loop or `switch`.',
      'A variable declared inside `{ }` has **block/local scope** and shadows outer variables of the same name.',
    ],
    codeSnippets: [
      {
        title: 'Block Shadowing & `continue`/`break` Loop Trace (Original PDF `ch04-q0127` & `ch04-q0137`)',
        language: 'c',
        code: `#include <stdio.h>

int main() {
    // Trace 1: Shadowing inside while loop
    int i = 3;
    while (i--) {
        int i = 10;
        i--;
        printf("%d ", i);
    }
    printf("\\n");

    // Trace 2: continue inside while loop
    int x = 10, y = 5, count = 0;
    while (x > 0) {
        x--; y--;
        if (y > 0) continue;
        count++; // Prints "India" whenever y <= 0 (i.e. 6 times: y=0,-1,-2,-3,-4,-5)
    }
    printf("India printed %d times\\n", count);
    return 0;
}`,
        output: `9 9 9 
India printed 6 times`,
        explanation:
          'In Trace 1, outer `i` controls 3 iterations while inner `i` resets to 10 → 9 each time. In Trace 2, `x` runs 10 times (`y` goes `4, 3, 2, 1` skipped by `continue`, then `0, -1, -2, -3, -4, -5` executed = 6 times!).',
      },
    ],
    commonMisconceptions: [
      'Putting a stray semicolon after `while (cond);` or `for (i=0; i<5; i++);` — creates an empty loop body!',
      'Forgetting `break` in a `switch` case — C does NOT auto-break; it falls through into the next `case`!',
    ],
    examTips: [
      'PDF FAQ: "Statement I: `while (37) printf("Message\\n");` will print Message 37 times" → **FALSE** (it prints **infinitely**!).',
      'PDF FAQ: "Which statement in `switch(x) { case 1: a1=100; case 2: a2=1000; a3=10; break; a4=10000; }` is unreachable?" → **`a4 = 10000;`**.',
      'PDF FAQ: Three core structured programming constructs are **Sequence, Selection (Branching), and Iteration (Looping)**.',
    ],
    realWorldApplications: ['State machines (`switch`), embedded polling loops (`while(1)`), menu-driven CLIs (`do-while`).'],
    connectionsToOtherTopics: ['Operators & Truthiness (Topic 3)', 'Loop Complexity Analysis (Ch 03-07)'],
    pdfQuestionIds: ['ch04-q0017', 'ch04-q0030', 'ch04-q0038', 'ch04-q0043', 'ch04-q0092', 'ch04-q0096', 'ch04-q0098', 'ch04-q0102', 'ch04-q0127', 'ch04-q0128', 'ch04-q0130', 'ch04-q0137', 'ch04-q0144'],
  },

  // ==================== Topic 5 ====================
  {
    subChapterId: '04-01',
    title: 'Functions, Recursion, Parameter Passing & Storage Classes (auto, static, extern, register)',
    summaryIntro:
      'Functions decompose programs into reusable units with well-defined parameter passing (Call by Value vs Call by Reference) and stack frames for Recursion. C’s four Storage Classes (`auto`, `static`, `extern`, `register`) precisely control every variable’s memory location, default value, scope, and lifetime.',
    definitions: [
      {
        term: 'Call by Value vs Call by Reference',
        englishDefinition:
          'In **Call by Value** (C’s default), a copy of each actual argument is passed so changes to formal parameters do NOT affect caller variables; in **Call by Reference** (simulated in C via pointers), the memory address is passed so the callee can modify caller data directly.',
        hinglishExplanation:
          'Call by Value mein original variable ki photocopy jati hai (original safe rehta hai); Call by Reference mein original ka address (`&x`) jata hai, jisse function original value badal sakta hai (corruption rokne ke liye `const` lagate hain!).',
      },
      {
        term: 'Recursion',
        englishDefinition:
          'A technique where a function directly or indirectly calls itself on smaller subproblems until a **base condition** terminates the chain; each active call pushes a new activation record (holding its automatic local variables) onto the **Call Stack**.',
        hinglishExplanation:
          'Function ka khud ko baar-baar call karna jab tak base condition na aa jaye — har recursive call ke liye Stack par naye `auto` variables bante hain (lekin `static` variable sirf EK baar banta hai aur saari calls mein share hota hai!).',
      },
      {
        term: 'Storage Class Specifiers in C',
        englishDefinition:
          'Keywords (`auto`, `register`, `static`, `extern`) that determine a variable’s **storage location** (RAM/Stack/Data Segment/CPU Register), **default initial value**, **scope**, and **lifetime**.',
        hinglishExplanation:
          'C mein sirf 4 storage classes hoti hain: `auto`, `register`, `static`, `extern` — yeh batati hain variable kahan store hoga, default value 0 hogi ya garbage, aur kab tak zinda rahega.',
      },
    ],
    detailedContent: `### 1. Parameter Passing & Protecting Caller Data
- **C supports ONLY Call by Value natively** — "Call by Reference" is achieved by passing pointers by value (\`F(&x, y)\`, receiving \`int *px, int y\`).
- **Preventing Inadvertent Corruption in Call by Reference:** Pass as **pointer-to-\`const\`** (e.g., \`void print(const int *p)\` or \`const T &x\` in C++) so the callee can read without modifying the caller’s data!
- **Arrays as Arguments:** Passing an array \`arr\` ALWAYS passes the **base address (pointer to \`arr[0]\`)**, so modifying \`arr[i]\` inside a function modifies the caller’s original array!

### 2. Recursion & Removing Recursion
- Every time a recursive function is called, ALL its **automatic (\`auto\`) local variables** are **pushed onto the runtime Stack** (fresh copy per call frame!).
- **Removing Recursion (Tail/General Recursion Elimination):** Replace recursive calls with an **iterative loop** (plus an **explicit Stack** for non-tail recursion).
- **Trace Trap with \`static\` Inside Recursion (Original PDF \`ch04-q0104\`!):**
  \`int f(int n) { static int i = 1; if (n >= 5) return n; n = n + i; i++; return f(n); }\`
  Because \`i\` is \`static\`, it is initialized to \`1\` **ONLY ONCE** and retains its updated value across recursive calls!
  - \`f(1)\`: \`i=1\` → \`n = 1+1 = 2\`, \`i = 2\` → calls \`f(2)\`
  - \`f(2)\`: \`i=2\` → \`n = 2+2 = 4\`, \`i = 3\` → calls \`f(4)\`
  - \`f(4)\`: \`i=3\` → \`n = 4+3 = 7\`, \`i = 4\` → calls \`f(7)\`
  - \`f(7)\`: \`7 >= 5\` → returns **\`7\`**!

### 3. The Four Storage Classes in C (Memorize Table 100%!)
1. **\`auto\` (default for local variables):** Stored on **Stack**; default value = **Garbage**; scope = **Block**; lifetime = **Until block exits**.
2. **\`register\`:** Hint to store in a **CPU Register** for fast loop counters; default = **Garbage**; scope = **Block**; lifetime = **Until block exits**. **CANNOT apply \`&\` (address-of) operator** to a \`register\` variable in C!
3. **\`static\`:** Stored in **Data / BSS Segment**; default value = **\`0\`**; lifetime = **Entire program execution**!
   - *Local \`static\`*: Block scope, **retains value across function calls** (not reinitialized!).
   - *Global \`static\`*: **Internal linkage** (visible ONLY within the same \`.c\` source file!).
4. **\`extern\`:** Declares a global variable defined in another file (or later in the same file) **without allocating new memory**; default = **\`0\`**; scope = **Global across files (External linkage)**; lifetime = **Entire program**.
*(Exam Trap: \`global\`, \`dynamic\`, \`public\`, \`private\`, \`volatile\` are NOT storage class specifiers in C!)*`,
    keyPoints: [
      'C has exactly **4 storage classes**: **`auto`, `register`, `static`, `extern`** (anything else like `dynamic`/`global`/`volatile` is NOT a storage class!).',
      'Default initial value: **`auto`/`register` = Garbage**; **`static`/`extern` = `0`**.',
      'A `static` local variable is initialized **only once** and **retains its value across function calls**.',
      'During recursion, all `auto` variables are **pushed onto the stack** per call; recursion can be removed using a **loop + stack**.',
      'You CANNOT take the memory address (`&r`) of a `register` variable in C.',
      'Passing `const` pointer/reference prevents a called function from corrupting caller data.',
    ],
    tables: [
      {
        title: 'Complete Comparison of C’s Four Storage Classes',
        headers: ['Storage Class', 'Storage Area', 'Default Value', 'Scope', 'Lifetime', 'Linkage'],
        rows: [
          ['auto', 'Stack (RAM)', 'Garbage', 'Local (Block)', 'End of block', 'None'],
          ['register', 'CPU Register (hint)', 'Garbage', 'Local (Block)', 'End of block', 'None (`&` forbidden)'],
          ['static (local)', 'Data / BSS Segment', '0', 'Local (Block)', 'Entire program', 'None'],
          ['static (global)', 'Data / BSS Segment', '0', 'File only', 'Entire program', 'Internal'],
          ['extern', 'Data / BSS Segment', '0', 'Global (multi-file)', 'Entire program', 'External'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Static Local in Recursion & Call-by-Reference via Pointer (Original PDF `ch04-q0104` & `ch04-q0126`)',
        language: 'c',
        code: `#include <stdio.h>

int f(int n) {
    static int i = 1;
    if (n >= 5) return n;
    n = n + i;
    i++;
    return f(n);
}

void F(int *x, int y) {
    *x = *x + 5;
    y = y + 5; // Only modifies local copy of y
}

int main() {
    printf("f(1) = %d\\n", f(1));
    int x = 10, y = 10;
    F(&x, y);
    printf("x=%d, y=%d\\n", x, y);
    return 0;
}`,
        output: `f(1) = 7
x=15, y=10`,
        explanation:
          '`f(1)` tracks persistent `static i`: `1+1=2`, `2+2=4`, `4+3=7` → returns `7`. `F(&x, y)` modifies caller’s `x` via pointer (`15`), while `y` passed by value remains `10`.',
      },
    ],
    commonMisconceptions: [
      'Thinking `extern int x;` allocates memory — NO, it is a **declaration** referencing memory defined elsewhere (unless given an initializer like `extern int x = 5;`).',
      'Thinking global variables can only be accessed inside `main()` — FALSE! Global variables are accessible by **all modules/functions** in the program.',
    ],
    examTips: [
      'PDF FAQ: "Which is NOT a storage class specifier in C?" → only `{auto, register, static, extern}` ARE storage classes!',
      'PDF FAQ: "When a recursive function is called, all its automatic variables are ___" → **pushed onto the stack**.',
      'PDF FAQ: "Variables accessed inside a module = **Local**; accessed by all modules = **Global**; not reinitialized across procedure calls = **Static**."',
    ],
    realWorldApplications: ['Module encapsulation via file-scope `static` functions, thread-safe reentrant code avoiding `static` locals, multi-file C firmware linking via `extern`.'],
    connectionsToOtherTopics: ['Stack Call Frames (Ch 03-02)', 'Pointers (Topic 7)'],
    pdfQuestionIds: ['ch04-q0012', 'ch04-q0015', 'ch04-q0020', 'ch04-q0022', 'ch04-q0028', 'ch04-q0034', 'ch04-q0035', 'ch04-q0039', 'ch04-q0044', 'ch04-q0046', 'ch04-q0050', 'ch04-q0066', 'ch04-q0071', 'ch04-q0088', 'ch04-q0104', 'ch04-q0126', 'ch04-q0139', 'ch04-q0143', 'ch04-q0157'],
  },
];

const ch04Part2 = [
  // ==================== Topic 6 ====================
  {
    subChapterId: '04-01',
    title: 'Arrays (1D, 2D & Multidimensional) & C Strings (`string.h` Functions & Null Terminator)',
    summaryIntro:
      'In C, an Array is a fixed-size contiguous block of homogeneous elements whose name decays to a constant pointer to its first element, while a C String is simply a `char` array terminated by the null character `\'\\0\'`. Knowing valid declarations, array-to-function decay, `scanf("%4s")`, and `string.h` routines is essential.',
    definitions: [
      {
        term: 'C Array',
        englishDefinition:
          'A derived data type storing a fixed-size sequential collection of homogeneous elements in contiguous memory, indexed from `0` to `n - 1`, where `a[i]` is strictly equivalent to `*(a + i)` and `i[a]`.',
        hinglishExplanation:
          'Ek hi data type ke elements ka lagataar block; C mein index hamesha `0` se shuru hota hai aur compiler bounds check nahi karta. `arr[i]`, `*(arr + i)`, aur `i[arr]` teeno bilkul barabar hain!',
      },
      {
        term: 'C String (Null-Terminated Character Array)',
        englishDefinition:
          'A 1D array of `char` ending with the sentinel null character `\'\\0\'` (ASCII 0), allowing library functions like `strlen` and `printf("%s")` to detect where the string ends.',
        hinglishExplanation:
          'C mein koi alag `string` data type nahi hota — `char` array ke aakhir mein `\'\\0\'` (null character) lagakar string banti hai. `"CAT"` ke liye **4 bytes** lagti hain (`\'C\', \'A\', \'T\', \'\\0\'`)!',
      },
    ],
    detailedContent: `### 1. Valid vs Invalid Array Declarations in C (Direct PDF Question \`ch04-q0124\`!)
- **\`int a1[] = {2, 3, 5};\`** → **VALID** (compiler automatically deduces size = 3).
- **\`int a2[];\`** → **INVALID** (neither size nor initializer provided!).
- **\`int a3[0];\`** → **INVALID in strict ISO C** (array size must be a positive integer \`> 0\`).
- **\`int a4[1];\`** → **VALID** (1-element array).
- **\`float a5[3.5];\`** → **INVALID** (size MUST be an integer constant expression, NEVER a float!).
- **Partial Initialization Rule:** \`int b[5] = {1, 2};\` initializes \`b[0]=1, b[1]=2\`, and automatically sets ALL remaining elements \`b[2]=0, b[3]=0, b[4]=0\`!
- **2D Arrays in C (Row-Major):** When declaring or passing a 2D array to a function, the **column size MUST be specified** (\`void fn(int a[][5])\` is valid; \`void fn(int a[][])\` is INVALID!).
- **Triangular Matrix 1D Mapping (PDF \`ch04-q0016\`):** Lower triangular elements stored row-by-row \`A[1,1], A[2,1], A[2,2], A[3,1], A[3,2], A[3,3], ...\`: element \`A[i, j]\` (\`i ≥ j\`, 1-based) resides at 1D position **\`i(i - 1)/2 + j\`**!

### 2. Array Decay When Passed to Functions (PDF \`ch04-q0073\`!)
When you pass an array \`arr\` to a function \`foo(arr)\`, C does **NOT** copy all elements — the array name **decays into a pointer to its first element (\`&arr[0]\`)**, so **the base address of the array** is what actually gets passed! (Consequently, inside \`foo(int arr[])\`, \`sizeof(arr)\` returns the size of a **pointer** — 4 or 8 bytes — NOT the total array byte size!).

### 3. C Strings, Console Input & \`<string.h>\` Functions
- **Reading Strings from Console:**
  - \`scanf("%s", str)\` stops at the **first whitespace** (space/tab/newline).
  - **\`scanf("%4s", str)\` (PDF \`ch04-q0005\`!):** Reads a string of **at most 4 characters** (skipping leading whitespace and appending \`\'\\0\'\`, so \`str\` needs ≥ 5 bytes!).
  - \`gets(str)\` reads a whole line with spaces (classic textbook answer, though deprecated/removed in C11 for buffer overflow; modern safe alternative is **\`fgets(str, sizeof(str), stdin)\`**!).
- **Essential \`<string.h>\` Library Functions:**
  - \`strlen(s)\` — returns length **excluding** \`\'\\0\'\` (whereas \`sizeof("Hello") == 6\` **includes** \`\'\\0\'\`!).
  - \`strcpy(dest, src)\` / \`strncpy(dest, src, n)\` — copies \`src\` into \`dest\`.
  - \`strcat(dest, src)\` — appends \`src\` onto end of \`dest\`.
  - \`strcmp(s1, s2)\` — lexicographical comparison (returns \`0\` if equal, \`< 0\` if \`s1 < s2\`, \`> 0\` if \`s1 > s2\`).
  - **\`strcmpi(s1, s2)\` / \`stricmp(s1, s2)\`** (non-standard Turbo C / MSVC extension, tested in PDF \`ch04-q0054\`!) — compares two strings **ignoring case** (case-insensitive comparison: \`"Hello"\` and \`"hello"\` return \`0\`!).`,
    keyPoints: [
      'Valid declarations: `int a1[] = {2, 3, 5};` and `int a4[1];`; Invalid: `int a2[];`, `int a3[0];`, `float a5[3.5];`.',
      'Passing an array to a function passes its **base address (`&arr[0]`)** (array decays to pointer).',
      '`scanf("%4s", str);` reads **at most 4 characters** into `str` and appends `\'\\0\'`.',
      '`strlen("ABC")` returns **`3`** (excludes `\'\\0\'`), whereas `sizeof("ABC")` returns **`4`** (includes `\'\\0\'`).',
      '`strcmpi` / `stricmp` compares two strings **case-insensitively**; `strcmp` is **case-sensitive**.',
      'Lower triangular array `A[i, j]` (1-based, row-by-row) is located at index **`i(i - 1)/2 + j`**.',
    ],
    tables: [
      {
        title: 'Key `<string.h>` Functions Summary',
        headers: ['Function', 'Purpose', 'Return Value'],
        rows: [
          ['`strlen(s)`', 'Counts characters before `\'\\0\'`', '`size_t` length (excludes null byte)'],
          ['`strcpy(d, s)`', 'Copies `s` (including `\'\\0\'`) into `d`', 'Pointer to `d`'],
          ['`strcat(d, s)`', 'Appends `s` to end of `d`', 'Pointer to `d`'],
          ['`strcmp(a, b)`', 'Case-sensitive lexicographical compare', '`0` (equal), `<0` (`a<b`), `>0` (`a>b`)'],
          ['`strcmpi(a, b)`', 'Case-insensitive compare (DOS/Win)', '`0` if equal ignoring case'],
          ['`strchr(s, c)` / `strstr(s, sub)`', 'Finds first occurrence of char / substring', 'Pointer to match or `NULL`'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Array Indexing Symmetry & `strlen` vs `sizeof` in C',
        language: 'c',
        code: `#include <stdio.h>
#include <string.h>

int main() {
    int a[4] = {10, 20}; // Remaining elements auto-zeroed: {10, 20, 0, 0}
    printf("a[1]=%d, 1[a]=%d, a[3]=%d\\n", a[1], 1[a], a[3]);

    char s[] = "Bihar";
    printf("strlen=%zu, sizeof=%zu\\n", strlen(s), sizeof(s));
    return 0;
}`,
        output: `a[1]=20, 1[a]=20, a[3]=0
strlen=5, sizeof=6`,
        explanation:
          'Because `a[i]` translates to `*(a + i)` and addition is commutative, `1[a]` equals `*(1 + a) = a[1] = 20`. `strlen("Bihar")` is 5 while `sizeof("Bihar")` is 6 (includes `\'\\0\'`).',
      },
    ],
    commonMisconceptions: [
      'Comparing two C strings with `if (s1 == s2)` — WRONG! That compares their **memory addresses**, NOT their characters! Always use `strcmp(s1, s2) == 0`.',
      'Assigning arrays directly with `a = b;` — ILLEGAL in C because an array name is a non-modifiable lvalue! Use `memcpy` or `strcpy`.',
    ],
    examTips: [
      'PDF FAQ: "What does `scanf("%4s", str);` mean?" → **Reads a string of maximum 4 characters**.',
      'PDF FAQ: "When we pass an array to a function, what actually gets passed?" → **Base address of the array**.',
      'PDF FAQ: "Inbuilt C function used to read a string from console" → **`gets()`** (or `fgets()`/`scanf()`).',
    ],
    realWorldApplications: ['Text buffers, HTTP header parsing, matrix numerical computing, binary protocol packet arrays.'],
    connectionsToOtherTopics: ['Row/Column-Major Formulas (Ch 03-02)', 'Pointers & Pointer Arithmetic (Topic 7)'],
    pdfQuestionIds: ['ch04-q0001', 'ch04-q0005', 'ch04-q0013', 'ch04-q0016', 'ch04-q0054', 'ch04-q0073', 'ch04-q0074', 'ch04-q0124', 'ch04-q0136', 'ch04-q0149'],
  },

  // ==================== Topic 7 ====================
  {
    subChapterId: '04-01',
    title: 'Pointers, Pointer Arithmetic, Arrays of Pointers, Complex Declarations & Function Pointers',
    summaryIntro:
      'A Pointer stores the memory address of another variable or function. Mastering pointer arithmetic scaling, illegal address-of literals (`&44`), Pointer-to-Array vs Array-of-Pointers, Function Pointers, and the Clockwise/Spiral Rule conquers the toughest questions in C programming.',
    definitions: [
      {
        term: 'Pointer Variable',
        englishDefinition:
          'A variable that stores the memory address of an object (or function) of a specific type; `&` (address-of) obtains an lvalue’s address and `*` (dereference/indirection) accesses the value at that address.',
        hinglishExplanation:
          'Ek aisa variable jo normal value nahi balki kisi doosre variable ka **memory address** store karta hai. `&x` se address milta hai aur `*p` se us address par rakhi value padh/badal sakte hain.',
      },
      {
        term: 'Null, Void, Wild & Dangling Pointers',
        englishDefinition:
          '**NULL pointer** points to nothing (`0`/`NULL`); **Void pointer (`void *`)** is a generic untyped address holder; **Wild pointer** is an uninitialized pointer holding a garbage address; **Dangling pointer** points to memory that has already been freed or gone out of scope.',
        hinglishExplanation:
          'NULL = khali safe pointer; Void = kisi bhi type ka address rakhne wala generic pointer; Wild = bina initialize kiya hua khatarnaak pointer; Dangling = jo memory `free()` ho chuki hai usi ko point karta rehne wala pointer!',
      },
    ],
    detailedContent: `### 1. Legal vs Illegal Pointer Statements (Direct PDF \`ch04-q0060\`!)
- **\`int *p = &44;\`** → **ILLEGAL!** \`44\` is a literal constant (rvalue), NOT a memory location — you CANNOT apply \`&\` to a constant or expression like \`&(a + b)\`!
- **\`int *p = &r;\`** → **LEGAL** (assuming \`r\` is an \`int\` variable).
- **\`int p = &a;\`** → **ILLEGAL / Type Mismatch** (storing an \`int *\` address in a plain \`int\`).
- **What Pointers CAN and CANNOT Do:**
  - **CAN:** Access array elements, achieve Call-by-Reference, build dynamic structures (Linked Lists/Trees), point to functions (callbacks), pass strings efficiently.
  - **CANNOT:** Do pointer addition (\`p1 + p2\`), pointer multiplication (\`p1 * p2\`), pointer division (\`p1 / p2\`), or take address of a literal/register variable!

### 2. Scaled Pointer Arithmetic (CRITICAL Exam Formula!)
When pointer \`T *p\` is incremented by integer \`k\`:
**\`p + k\` advances address by \`k × sizeof(T)\` bytes!**
When subtracting two pointers \`p2 - p1\` pointing into the **same array** of type \`T\`:
- **\`p2 - p1\`** returns the **number of elements** between them (i.e., \`(raw_byte_diff) / sizeof(T)\`)!
- **\`(char *)p2 - (char *)p1\`** returns the **exact byte distance**!
*(Original PDF \`ch04-q0134\`: \`float a[5]\`, \`j = a\`, \`k = a + 4\`. Then \`k - j = 4\` elements, while \`(char *)k - (char *)j = 4 × sizeof(float) = 16\` bytes!)*

### 3. Pointer Expression Precedence Traps (\`*p++\`, \`*++p\`, \`++*p\`, \`(*p)++\`)
Because unary \`*\` and prefix \`++\` share the same precedence and associate **Right-to-Left**, while postfix \`++\` has **higher** precedence than \`*\`:
- **\`*p++\`** ≡ \`*(p++)\` → read \`*p\`, then advance pointer \`p\` to next element.
- **\`*++p\`** ≡ \`*(++p)\` → advance pointer \`p\` first, then read new \`*p\`.
- **\`++*p\`** ≡ \`++(*p)\` → increment the **value** pointed to by \`p\` (pointer \`p\` stays unchanged!).
- **\`(*p)++\`** → use \`*p\`, then increment the **value** pointed to by \`p\`.

### 4. Reading Complex C Declarations (Clockwise / Right-Left Spiral Rule!)
Start at the identifier name, look **right** first (for \`()\` or \`[]\`), then **left** (for \`*\`), respecting parentheses:
- **\`int *arr[5];\`** → \`arr\` is an **array of 5 pointers to \`int\`** (\`[]\` binds tighter than \`*\`).
- **\`int (*ptr)[5];\`** → \`ptr\` is a **pointer to an array of 5 \`int\`s**.
- **\`int (*fp)(int, int);\`** → \`fp\` is a **pointer to a function** taking two \`int\`s and returning \`int\`.
- **\`int (*f())[];\` (Original PDF \`ch04-q0156\`!):** \`f\` is a **function returning a pointer to an array of \`int\`**!
- **\`int *fn(float *, char **);\` (Original PDF \`ch04-q0090\`!):** \`fn\` is a **function taking a pointer to \`float\` and a pointer to pointer to \`char\`, returning a pointer to \`int\`**!

### 5. \`const\` with Pointers
- \`const int *p\` (Pointer to constant \`int\`): cannot change \`*p\`, CAN change \`p\`.
- \`int *const p\` (Constant pointer to \`int\`): CAN change \`*p\`, cannot change \`p\`.
- \`const int *const p\`: neither \`*p\` nor \`p\` can be modified.`,
    keyPoints: [
      'Legal pointer ops: `p + k`, `p - k`, `p2 - p1` (same array), `p1 == p2`, `p1 < p2`. **ILLEGAL:** `p1 + p2`, `p1 * p2`, `p1 / p2`, `&44`.',
      'For `float *j = a, *k = a + 4;`: **`k - j` = `4` (elements)**, whereas **`(char *)k - (char *)j` = `16` (bytes)**.',
      'In 1D array `arr`, `arr + 2` points to `arr[2]`; `ptr[-1]` is valid and equals `*(ptr - 1)`!',
      '`int *p[5]` = **Array of 5 int pointers**; `int (*p)[5]` = **Pointer to array of 5 ints**.',
      '`int (*f())[]` = **Function returning a pointer to an array of `int`**.',
      'Every pointer type (`char *`, `int *`, `double *`, `void *`) occupies the **exact same size** on a given platform (4 bytes on 32-bit, 8 bytes on 64-bit).',
    ],
    diagrams: [
      {
        title: 'Pointer Arithmetic Scaling on `int arr[5]` (4-byte int, Base = 1000)',
        caption: 'Adding 1 to an `int *` jumps 4 bytes; negative subscript `ptr[-1]` accesses preceding element.',
        ascii: `Address:   1000      1004      1008      1012      1016
         +-------+ +-------+ +-------+ +-------+ +-------+
arr[]:   |  10   | |  20   | |  30   | |  40   | |  50   |
         +-------+ +-------+ +-------+ +-------+ +-------+
             ^                   ^                   ^
            arr             ptr = arr + 2         arr + 4
                          ptr[-1] == 20
                          ptr[+1] == 40`,
      },
    ],
    codeSnippets: [
      {
        title: 'Pointer Subtraction & Array-Pointer Indexing (Original PDF `ch04-q0134`, `q0140`, `q0141`)',
        language: 'c',
        code: `#include <stdio.h>

int main() {
    static float a[] = {13.24f, 1.5f, 4.5f, 5.4f, 3.5f};
    float *j = a, *k = a + 4;
    printf("k-j = %td, bytes = %td\\n", k - j, (char *)k - (char *)j);

    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr + 2; // Points to 30
    printf("ptr[-1]=%d, *ptr=%d, ptr[1]=%d\\n", ptr[-1], *ptr, ptr[1]);
    return 0;
}`,
        output: `k-j = 4, bytes = 16
ptr[-1]=20, *ptr=30, ptr[1]=40`,
        explanation:
          'Demonstrates scaled pointer subtraction (`k - j = 4` elements vs `16` bytes on 4-byte `float`) and negative pointer indexing (`ptr[-1]` accesses `arr[1] = 20`).',
      },
    ],
    commonMisconceptions: [
      'Thinking `sizeof(double *)` is 8 bytes while `sizeof(char *)` is 1 byte — FALSE! Both are **pointers** storing addresses, so BOTH have the exact same size (e.g., 8 bytes on 64-bit, 4 bytes on 32-bit)!',
      'Dereferencing a `void *` directly (`*vp`) — COMPILE ERROR! You must cast it first (`*(int *)vp`).',
    ],
    examTips: [
      'PDF FAQ: "Legal statement among `int *P = &44`, `int *P = &r`, `int P = &a`" → ONLY **`int *P = &r;`** is legal!',
      'PDF FAQ: "`int (*f())[]` declares ___" → **a function returning a pointer to an array of integers**.',
      'PDF FAQ: "Function taking `float *` and `char **` returning `int *`" → **`int *func(float *, char **);`**.',
    ],
    realWorldApplications: ['Callback functions (`qsort` comparator), OS device driver memory-mapped I/O, linked data structures, zero-copy string/buffer slicing.'],
    connectionsToOtherTopics: ['Dynamic Memory Allocation (Topic 8)', 'Structures & `->` Operator (Topic 9)'],
    pdfQuestionIds: ['ch04-q0060', 'ch04-q0065', 'ch04-q0067', 'ch04-q0090', 'ch04-q0134', 'ch04-q0140', 'ch04-q0141', 'ch04-q0156'],
  },

  // ==================== Topic 8 ====================
  {
    subChapterId: '04-01',
    title: 'Dynamic Memory Allocation (`malloc`, `calloc`, `realloc`, `free`, Memory Leaks & `new` vs `malloc`)',
    summaryIntro:
      'Dynamic Memory Allocation (DMA) reserves variable-sized memory blocks from the Heap at runtime via `<stdlib.h>` functions (`malloc`, `calloc`, `realloc`, `free`). Mastering initialization differences, 2D dynamic array deallocation order, dangling pointers, memory leaks, and `new` vs `malloc` is mandatory.',
    definitions: [
      {
        term: 'Heap vs Stack Memory',
        englishDefinition:
          '**Stack** automatically allocates/frees fixed-size local variables and function call frames in LIFO order; **Heap** is a large free-store pool explicitly managed by the programmer at runtime via `malloc`/`calloc`/`free`.',
        hinglishExplanation:
          'Stack memory function khatam hote hi apne aap clean ho jati hai (fast par limited size); Heap memory hum runtime par apni zaroorat ke hisaab se `malloc`/`calloc` se maangte hain aur khud `free()` karni padti hai!',
      },
      {
        term: 'Memory Leak vs Dangling Pointer',
        englishDefinition:
          'A **Memory Leak** occurs when Heap memory is no longer reachable by any pointer yet was never `free()`d; a **Dangling Pointer** occurs when a pointer still holds the address of already-freed memory.',
        hinglishExplanation:
          'Memory Leak = `free()` karna bhool gaye aur address kho diya (RAM waste!); Dangling Pointer = `free(p)` kar diya par `p = NULL` nahi kiya, toh `p` abhi bhi dead address ko point kar raha hai!',
      },
    ],
    detailedContent: `### 1. The Four \`<stdlib.h>\` DMA Functions
1. **\`void *malloc(size_t bytes)\` (Memory Allocation):**
   - Allocates a single contiguous block of \`bytes\` bytes on the Heap.
   - **Contains GARBAGE values** (uninitialized!).
   - Returns \`void *\` pointing to start of block, or \`NULL\` on failure.
   - Example (PDF \`ch04-q0059\`): To allocate 20 bytes to \`int *p\`: **\`p = (int *)malloc(20);\`** (or \`malloc(5 * sizeof(int))\`).
2. **\`void *calloc(size_t n, size_t elem_size)\` (Contiguous Allocation):**
   - Allocates space for \`n\` elements of \`elem_size\` bytes each.
   - **Initializes EVERY byte to ZERO (\`0\`)**!
3. **\`void *realloc(void *ptr, size_t new_bytes)\` (Re-allocation):**
   - Resizes a previously allocated block (preserving existing contents up to \`min(old, new)\` bytes; may move block to a new address if contiguous space isn’t available!).
4. **\`void free(void *ptr)\`:**
   - Releases Heap memory back to the allocator. Always immediately set **\`ptr = NULL;\`** afterward to prevent **Dangling Pointers** and **Double-Free** crashes! (\`free(NULL)\` is guaranteed to be a safe no-op!).

### 2. Properly Freeing a Dynamically Allocated 2D Array (Original PDF \`ch04-q0135\`!)
Suppose a 2D matrix of \`MAXROW\` rows is allocated via an array of row pointers \`int **arr = malloc(MAXROW * sizeof(int *))\` where each \`arr[i] = malloc(MAXCOL * sizeof(int))\`:
- **CORRECT Deallocation Order (Inner-to-Outer!):**
  1. First \`for (int i = 0; i < MAXROW; i++) free(arr[i]);\` (free EVERY row first!)
  2. Then \`free(arr);\` (free the outer array of row pointers last!).
- *(If you call \`free(arr)\` first, you lose all \`arr[i]\` pointers and leak every row!)*

### 3. C \`malloc\` vs C++ \`new\` / \`delete[]\` (Direct PDF \`ch04-q0023\` & \`ch04-q0097\`!)
- **\`new\` is an OPERATOR** (built into C++); **\`malloc\` is a LIBRARY FUNCTION** (\`<stdlib.h>\`).
- \`new\` automatically calculates exact byte size, returns a **typed pointer** (no cast needed), invokes **object constructors**, and throws \`std::bad_alloc\` on failure; \`malloc\` requires explicit byte count, returns \`void *\`, does NOT call constructors, and returns \`NULL\` on failure.
- In C++, memory allocated to a dynamic array via \`new T[n]\` MUST be freed with **\`delete[] pp;\`** (NOT plain \`delete pp;\` and NEVER \`free(pp)\`!).`,
    keyPoints: [
      '`malloc(bytes)` leaves memory **uninitialized (garbage)**; `calloc(n, size)` **zero-initializes** all bytes to `0`.',
      'All DMA functions (`malloc`, `calloc`, `realloc`) are declared in **`<stdlib.h>`** and return **`void *`** (or **`NULL`** on failure).',
      'To free a dynamically allocated 2D array `int **a`: **free each row `a[i]` first**, then **free `a`**!',
      'Prevent dangling pointers by setting **`p = NULL;`** immediately after `free(p);`.',
      'C++ **`new`** is an **operator** (calls constructor, typed); C **`malloc`** is a **function** (no constructor, returns `void *`). Dynamic C++ arrays are freed via **`delete[] pp;`**. ',
    ],
    tables: [
      {
        title: '`malloc()` vs `calloc()` vs C++ `new`',
        headers: ['Feature', '`malloc()` (C)', '`calloc()` (C)', '`new` (C++)'],
        rows: [
          ['Kind', 'Library function (`<stdlib.h>`)', 'Library function (`<stdlib.h>`)', 'Built-in language operator'],
          ['Arguments', '1 arg: total bytes', '2 args: `(num_items, item_size)`', 'Type / `[count]`'],
          ['Initialization', 'Garbage (uninitialized)', 'All bits set to `0`', 'Calls constructor'],
          ['Return Type', '`void *`', '`void *`', 'Exact typed pointer (`T *`)'],
          ['Failure Behavior', 'Returns `NULL`', 'Returns `NULL`', 'Throws `std::bad_alloc`'],
          ['Deallocation', '`free(p)`', '`free(p)`', '`delete p` / `delete[] arr`'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Allocating & Safely Freeing a Dynamic 2D Matrix in C (Original PDF `ch04-q0135`)',
        language: 'c',
        code: `#include <stdio.h>
#include <stdlib.h>
#define MAXROW 3
#define MAXCOL 4

int main() {
    int **mat = (int **)malloc(MAXROW * sizeof(int *));
    for (int i = 0; i < MAXROW; i++)
        mat[i] = (int *)calloc(MAXCOL, sizeof(int)); // Zero-initialized rows

    mat[1][2] = 42;
    printf("mat[1][2] = %d, mat[0][0] = %d\\n", mat[1][2], mat[0][0]);

    // Correct deallocation: free each row FIRST, then the pointer array!
    for (int i = 0; i < MAXROW; i++)
        free(mat[i]);
    free(mat);
    mat = NULL; // Avoid dangling pointer
    return 0;
}`,
        output: 'mat[1][2] = 42, mat[0][0] = 0',
        explanation: 'Demonstrates `calloc` zero-initialization and proper reverse-order deallocation of 2D dynamic arrays without memory leaks.',
      },
    ],
    commonMisconceptions: [
      'Calling `free(mat)` alone on a 2D array of pointers — leaks all `MAXROW` row allocations!',
      'Using `sizeof(p)` on a `malloc`’d pointer to find allocated block size — WRONG! `sizeof(p)` only returns the pointer size (4 or 8 bytes), never the allocated Heap size.',
    ],
    examTips: [
      'PDF FAQ: "Valid C statement to allocate 20 bytes to integer pointer `P`" → **`P = (int *)malloc(20);`**.',
      'PDF FAQ: "`new` is an operator while `malloc` is a function" → **TRUE**.',
      'PDF FAQ: "Correct C++ statement to return dynamic array pointer `pp` to free store" → **`delete[] pp;`**.',
    ],
    realWorldApplications: ['Dynamic resizable vectors/hash maps, OS memory allocators (`jemalloc`/`ptmalloc`), variable-size image & audio buffers.'],
    connectionsToOtherTopics: ['Heap Allocation in Languages (Ch 03-11)', 'Linked Lists & Self-Referential Structs (Topic 9)'],
    pdfQuestionIds: ['ch04-q0023', 'ch04-q0059', 'ch04-q0097', 'ch04-q0135'],
  },

  // ==================== Topic 9 ====================
  {
    subChapterId: '04-01',
    title: 'Structures, Unions, Bit-Fields, Enumerations & `typedef`',
    summaryIntro:
      'Structures (`struct`) group heterogeneous fields into a single composite record, while Unions (`union`) overlay multiple fields in shared memory equal to the largest member. Combined with self-referential pointers, bit-fields, `enum`, and `typedef`, they power every system data structure in C.',
    definitions: [
      {
        term: 'Structure (`struct`)',
        englishDefinition:
          'A user-defined composite data type grouping variables of possibly different types under one name, where **each member occupies its own distinct memory space** (subject to alignment padding).',
        hinglishExplanation:
          'Alag-alag data types (jaise `int roll`, `char name[20]`, `float marks`) ko ek single packet mein band karna — har member ko apni alag memory milti hai.',
      },
      {
        term: 'Union (`union`)',
        englishDefinition:
          'A user-defined type in which **all members share the exact same starting memory address**, so total size equals the size of the **largest member** (plus alignment) and only one member holds a meaningful value at a time.',
        hinglishExplanation:
          '`struct` mein sab members ko alag memory milti hai (sum of sizes + padding); `union` mein saare members **ek hi memory share** karte hain (size = sabse bade member ka size) — RAM bachane aur endianness check karne ke kaam aata hai!',
      },
      {
        term: 'Self-Referential Structure',
        englishDefinition:
          'A `struct` containing at least one member that is a **pointer to the same `struct` type** (e.g., `struct node *next;`), forming the building block of Linked Lists, Trees, and Graphs.',
        hinglishExplanation:
          'Aisa `struct` jiske andar usi `struct` type ka ek **pointer** ho (`struct node *next;`) — dhyaan rahe: pointer allowed hai, lekin direct `struct node next;` (non-pointer) infinite size hone ki wajah se ILLEGAL hai!',
      },
    ],
    detailedContent: `### 1. Accessing Structure Members: Dot (\`.\`) vs Arrow (\`->\`)
- Given a structure variable \`struct Book b;\` → use **Dot operator (\`.\`)**: **\`b.price\`**, **\`b.page\`** (PDF \`ch04-q0103\`!).
- Given a pointer to structure \`struct Book *p = &b;\` → use **Arrow operator (\`->\`)**: **\`p->price\`** (strictly equivalent to \`(*p).price\`).
- **Precedence Trap (\`++p->z\` vs \`(++p)->z\` — Classic GATE / PDF \`ch04-q0101\`!):**
  - \`->\` has **HIGHER precedence** than prefix \`++\`!
  - So **\`++p->z\`** parses as \`++(p->z)\` (increments member \`z\` of current struct!), whereas **\`(++p)->z\`** advances pointer \`p\` to the next struct first, then accesses \`z\`!

### 2. Structure Padding, Alignment & Size Calculation
CPUs fetch multi-byte types fastest at addresses divisible by their size (e.g., 4-byte \`int\` at multiples of 4). Therefore, the compiler inserts invisible **padding bytes** between/after members:
- Example: \`struct S { char a; int b; char c; };\` → \`a\` (1B) + 3B pad + \`b\` (4B) + \`c\` (1B) + 3B trailing pad = **12 bytes** (NOT 6 bytes!). Reordering as \`{ int b; char a; char c; }\` shrinks it to **8 bytes**!
- Total \`sizeof(struct)\` is always a multiple of its largest member’s alignment.

### 3. Unions, Bit-Fields, Enumerations & \`typedef\`
- **Union Size:** \`union U { short s; float f; long l; };\` where \`short=2B, float=4B, long=8B\` → \`sizeof(union U) = 8\` bytes (size of largest member!).
- **Bit-Fields:** Pack small integer flags tightly inside a \`struct\` to exact bit widths: \`struct Flags { unsigned int read:1; unsigned int write:1; unsigned int mode:3; };\` (Note: you CANNOT apply \`&\` or \`sizeof\` to a bit-field!).
- **Enumeration (\`enum\`):** Assigns named integer constants starting at \`0\` by default: \`enum Color { RED, GREEN = 5, BLUE };\` → \`RED = 0, GREEN = 5, BLUE = 6\`.
- **\`typedef\`:** Creates a clean type alias (handled by the **Compiler**, NOT the Preprocessor!): \`typedef struct Node { int data; struct Node *next; } Node;\`.`,
    keyPoints: [
      'Access struct variable members via **`.`** (`book.price`); access struct pointer members via **`->`** (`ptr->price` ≡ `(*ptr).price`).',
      'Linked list node declaration uses a **self-referential pointer**: `struct node { int data; struct node *next; };`.',
      '`sizeof(struct)` ≥ sum of member sizes (due to alignment padding); `sizeof(union)` = size of **largest member** (shared memory!).',
      'Operator `->` has higher precedence than prefix `++`: `++p->z` means `++(p->z)`, NOT `(++p)->z`!',
      '`enum` constants default to `0, 1, 2, ...` and increment by `+1` from any explicitly assigned value.',
      '`typedef` is processed by the **Compiler** (respects scope & pointers safely), whereas `#define` is textual substitution by the **Preprocessor**.',
    ],
    tables: [
      {
        title: '`struct` vs `union` Comparison',
        headers: ['Property', 'Structure (`struct`)', 'Union (`union`)'],
        rows: [
          ['Memory Allocation', 'Separate memory for every member', 'Single shared memory block for all members'],
          ['Total Size (`sizeof`)', 'Sum of all member sizes + alignment padding', 'Size of the largest member (+ alignment)'],
          ['Active Members', 'All members can hold values simultaneously', 'Only one member holds a valid value at a time'],
          ['Initialization', 'Can initialize all members at once', 'Can initialize only the first member (or designated in C99)'],
          ['Primary Use', 'Records (Student, Employee, Linked List Node)', 'Memory-saving variant types, hardware registers, endianness check'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Self-Referential Linked List Struct & Union Size / Endianness Check',
        language: 'c',
        code: `#include <stdio.h>

typedef struct Node {
    int data;
    struct Node *next; // Self-referential pointer (valid!)
} Node;

union Test {
    int num;
    unsigned char bytes[4];
};

int main() {
    union Test t;
    t.num = 1; // 0x00000001
    printf("sizeof(union Test) = %zu\\n", sizeof(t));
    printf("Endianness: %s\\n", t.bytes[0] == 1 ? "Little-Endian" : "Big-Endian");
    return 0;
}`,
        output: `sizeof(union Test) = 4
Endianness: Little-Endian`,
        explanation: 'All members of `union Test` share 4 bytes. Writing `t.num = 1` puts `0x01` into `bytes[0]` on Little-Endian x86/x64 CPUs.',
      },
    ],
    commonMisconceptions: [
      'Writing `struct node { int data; struct node next; };` — COMPILE ERROR! A struct cannot contain an instance of itself directly (infinite recursion in size); it MUST be a **pointer** (`struct node *next;`).',
      'Comparing two `struct` variables with `if (s1 == s2)` — ILLEGAL in C! (Though struct assignment `s1 = s2;` IS legal!).',
    ],
    examTips: [
      'PDF FAQ: "Right syntax to access member of structure variable `book {price, page}`" → **`book.price` and `book.page`**.',
      'PDF FAQ: "Correct declaration of linked list node" → **`struct node { int data; struct node *next; };`**.',
      'PDF FAQ: In `struct` + `union` pointer offset puzzles (like `ch04-q0129`), remember `struct` fields stack sequentially with alignment, while `union` fields overlap at offset 0!',
    ],
    realWorldApplications: ['OS PCB/inode structures, TCP/IP packet headers (bit-fields), tagged unions / variant types in interpreters and JSON parsers.'],
    connectionsToOtherTopics: ['Linked Lists (Ch 03-02)', 'Pointers & Precedence (Topics 3 & 7)'],
    pdfQuestionIds: ['ch04-q0100', 'ch04-q0101', 'ch04-q0103', 'ch04-q0129', 'ch04-q0152'],
  },

  // ==================== Topic 10 ====================
  {
    subChapterId: '04-01',
    title: 'Preprocessor Directives (`#define` Macros, `#include`, Conditional Compilation) & File Handling in C',
    summaryIntro:
      'The C Preprocessor transforms source text before compilation via `#include`, `#define` macros (notorious for operator-precedence expansion traps!), and conditional guards, while `<stdio.h>` File Handling enables persistent sequential and random-access binary/text I/O via `FILE *`, `fopen`, `fprintf`/`fscanf`, and `fseek`/`ftell`.',
    definitions: [
      {
        term: 'C Preprocessor Directives',
        englishDefinition:
          'Lines beginning with `#` (no trailing semicolon!) processed textually before compilation — including file inclusion (`#include`), macro substitution (`#define`), and conditional compilation (`#ifdef`/`#ifndef`/`#endif`).',
        hinglishExplanation:
          'Compilation shuru hone se pehle `#` wali lines (`#include`, `#define`) seedha text copy-paste / replace kar deti hain — inke aakhir mein semicolon `;` NAHI lagate!',
      },
      {
        term: 'File Pointer (`FILE *`) & Streams',
        englishDefinition:
          'An opaque structure pointer in `<stdio.h>` tracking a file’s buffer, current read/write offset, mode, and EOF/error flags; every C program automatically opens three standard streams: `stdin`, `stdout`, and `stderr`.',
        hinglishExplanation:
          'File ke saath kaam karne ka handle (`FILE *fp = fopen(...)`) jo file ki current cursor position aur buffer manage karta hai. Keyboard = `stdin`, Screen = `stdout`, Error screen = `stderr`.',
      },
    ],
    detailedContent: `### 1. Preprocessor Directives & The Classic Macro Trap!
- **\`#include <stdio.h>\`** searches standard system header paths; **\`#include "myheader.h"\`** searches current project directory first, then system paths.
- **\`#define\` Macros:** Pure **blind textual substitution** (NO type checking, NO expression evaluation before substitution!).
  - **Classic PDF Trap (\`ch04-q0138\`):**
    \`#define SQR(x) (x * x)\`
    \`int b = 3; int a = SQR(b + 2);\`
    Expands literally to: \`(b + 2 * b + 2)\` = \`3 + (2 * 3) + 2\` = **\`11\`** (NOT \`25\`!!).
    **Fix:** Always parenthesize BOTH every parameter AND the entire body: **\`#define SQR(x) ((x) * (x))\`** → \`((3 + 2) * (3 + 2)) = 25\`!
  - **Side-Effect Trap:** \`SQR(++b)\` expands to \`((++b) * (++b))\` — evaluates \`++b\` TWICE (Undefined Behavior)!
- **Conditional Compilation & Include Guards:** \`#ifndef HEADER_H\` / \`#define HEADER_H\` / \`#endif\` prevents multiple inclusion of the same header file; \`#ifdef DEBUG\` toggles debug logs; \`#undef\` removes a macro.

### 2. File Handling in C (\`<stdio.h>\`)
#### Standard Streams Equivalence (Original PDF \`ch04-q0095\`!)
- \`scanf("%d", &val);\` is **100% equivalent** to **\`fscanf(stdin, "%d", &val);\`**!
- \`printf("%d", val);\` is **100% equivalent** to **\`fprintf(stdout, "%d", val);\`**!

#### File Opening Modes (\`fopen(filename, mode)\` — returns \`NULL\` on failure)
- **\`"r"\`:** Read only (file MUST exist, else returns \`NULL\`).
- **\`"w"\`:** Write only (creates new file, or **truncates/erases** existing file!).
- **\`"a"\`:** Append only (writes at end; creates file if absent; preserves existing data).
- **\`"r+"\`:** Read & Write (file must exist, does NOT truncate).
- **\`"w+"\`:** Read & Write (creates or truncates existing file).
- **\`"a+"\`:** Read & Append (creates if absent; writes always at end).
- Add **\`b\`** (\`"rb"\`, \`"wb"\`, \`"ab"\`, \`"rb+"\`) for **Binary files** (used with \`fread\` / \`fwrite\`).

#### Random File Access (\`fseek\`, \`ftell\`, \`rewind\`) (Original PDF \`ch04-q0018\`!)
- **\`int fseek(FILE *fp, long offset, int origin);\`** moves the file position indicator:
  - \`SEEK_SET\` (0): from **beginning** of file
  - \`SEEK_CUR\` (1): from **current** cursor position
  - \`SEEK_END\` (2): from **end** of file
  - **Jumping to the \`N\`-th record (1-based) in a binary file:** **\`fseek(fp, (N - 1) * sizeof(record), SEEK_SET);\`** (or \`N * sizeof(record)\` if 0-based!).
- **\`long ftell(FILE *fp);\`** returns the current byte offset from the start of the file (useful to measure file size after \`fseek(fp, 0, SEEK_END)\`!).
- **\`void rewind(FILE *fp);\`** resets file pointer directly back to byte \`0\` (\`fseek(fp, 0L, SEEK_SET)\` + clears error indicator).
- Always close open files with **\`fclose(fp);\`** to flush output buffers and free OS file descriptors!`,
    keyPoints: [
      'Preprocessor runs BEFORE compilation: replaces `#include` with header file contents and textually substitutes `#define` macros.',
      'Unparenthesized macro trap: `#define SQR(x) (x*x)` with `b = 3; SQR(b + 2)` evaluates to `3 + 2*3 + 2 = 11` (NOT 25!).',
      'File-handling equivalent of `scanf("%d", &val)` is **`fscanf(stdin, "%d", &val)`**.',
      '`"w"` truncates existing files; `"a"` appends at the end without erasing; `"r"` returns `NULL` if file doesn’t exist.',
      'Random access functions: **`fseek(fp, offset, SEEK_SET/CUR/END)`**, **`ftell(fp)`** (current byte offset), **`rewind(fp)`** (jump to start).',
      'Binary block I/O uses **`fread(&rec, sizeof(rec), 1, fp)`** and **`fwrite(&rec, sizeof(rec), 1, fp)`**.',
    ],
    tables: [
      {
        title: 'C `fopen()` File Modes Cheat Sheet',
        headers: ['Mode', 'Meaning', 'If File Exists', 'If File Does Not Exist'],
        rows: [
          ['`"r"` / `"rb"`', 'Read only', 'Opens at start', 'Returns `NULL` (error)'],
          ['`"w"` / `"wb"`', 'Write only', '**Erases (truncates) content!**', 'Creates new empty file'],
          ['`"a"` / `"ab"`', 'Append only', 'Preserves content, writes at end', 'Creates new empty file'],
          ['`"r+"` / `"rb+"`', 'Read + Write', 'Opens at start (no erase)', 'Returns `NULL`'],
          ['`"w+"` / `"wb+"`', 'Read + Write', '**Erases (truncates) content!**', 'Creates new empty file'],
          ['`"a+"` / `"ab+"`', 'Read + Append', 'Preserves content, appends at end', 'Creates new empty file'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Macro Precedence Trap & Binary File Random Access (`fseek`/`ftell`) (Original PDF `ch04-q0138`)',
        language: 'c',
        code: `#include <stdio.h>
#define SQR_BAD(x)  (x * x)
#define SQR_GOOD(x) ((x) * (x))

int main() {
    int b = 3;
    printf("SQR_BAD(b+2)  = %d\\n", SQR_BAD(b + 2));   // (3 + 2 * 3 + 2) = 11
    printf("SQR_GOOD(b+2) = %d\\n", SQR_GOOD(b + 2));  // ((3 + 2) * (3 + 2)) = 25

    // Random-access pattern for N-th binary record (1-based):
    // fseek(fp, (N - 1) * sizeof(struct Record), SEEK_SET);
    // fread(&rec, sizeof(struct Record), 1, fp);
    return 0;
}`,
        output: `SQR_BAD(b+2)  = 11
SQR_GOOD(b+2) = 25`,
        explanation: 'Illustrates why `#define SQR(x) (x*x)` evaluates `SQR(3+2)` as `3 + 2*3 + 2 = 11` instead of `25`, and shows exact `fseek` positioning for binary records.',
      },
    ],
    commonMisconceptions: [
      'Putting a semicolon at the end of `#define PI 3.14;` — causes syntax errors wherever `PI` is expanded inside expressions like `2 * PI * r` (`2 * 3.14; * r`)!',
      'Using `while (!feof(fp))` directly to read files — classic bug that reads the last item twice! Instead test the return value of `fscanf`/`fgets`/`fread`.',
    ],
    examTips: [
      'PDF FAQ: "Output of `#define SQR(x) (x*x)` with `b = 3; a = SQR(b + 2);`" → **`11`**!',
      'PDF FAQ: "In C file handling, equivalent to `scanf("%d", &val);` is ___" → **`fscanf(stdin, "%d", &val);`**.',
      'PDF FAQ: "Move file pointer to N-th record in binary file F" → **`fseek`** (C) / **`seekg`** (C++).',
      'PDF FAQ: "Preprocessor tasks: replace `#include` with file contents AND expand `#define` macros" → **Both TRUE**.',
    ],
    realWorldApplications: ['Cross-platform `#ifdef _WIN32` builds, binary database page files (`fseek`/`fread`), configuration loggers (`fprintf`).'],
    connectionsToOtherTopics: ['Compilation Pipeline (Topic 1)', 'External B-Tree Disk Blocks (Ch 03-10)'],
    pdfQuestionIds: ['ch04-q0018', 'ch04-q0083', 'ch04-q0095', 'ch04-q0138'],
  },
];

const allCh04Topics = [...ch04Part1, ...ch04Part2];

writeTheoryChapter({
  chapterId: '04',
  overview:
    'Chapter 04 (Problem Solving through C Programming) covers all 160 original PDF MCQs from Subchapter 04-01 (Basic Programming Concepts), organized cleanly into 10 textbook-level modules: C Compilation Pipeline & Tokens, Data Types & Format Specifiers, Operators & Bitwise Tricks, Control Flow & Block Scoping, Functions/Recursion & Storage Classes, Arrays & C Strings, Pointers & Complex Declarations, Dynamic Memory Allocation, Structures/Unions/Enums, and Preprocessor Macros & File Handling.',
  topics: allCh04Topics,
  learningChecklist: [
    'Trace the 4-stage C compilation pipeline (`.c → .i → .s → .obj → .exe`) and distinguish Compiler, Assembler, Linker, and Loader.',
    'Differentiate legal vs illegal identifiers, 32 ANSI C keywords, `void x` vs `void *p`, and Decimal/Octal (`062`)/Hex (`0x62`) integer constants.',
    'Evaluate C expressions accurately using Operator Precedence, Associativity, Short-Circuiting (`&&`/`||`), Signed Modulo (`%`), Comma, and Bitwise tricks.',
    'Trace `switch-case` fall-through & unreachable code, infinite loops (`while(37)`), `continue`/`break`, and inner-block variable shadowing.',
    'Compare Call-by-Value vs Call-by-Reference, trace `static` variables inside recursion, and recall storage/default/scope/lifetime of `auto`, `register`, `static`, `extern`.',
    'Validate C array declarations, explain array-to-pointer decay, use `scanf("%4s")`, and contrast `strlen` vs `sizeof` and `strcmp` vs `strcmpi`.',
    'Perform scaled pointer arithmetic (`k - j` elements vs `(char *)k - (char *)j` bytes) and decode complex declarations like `int (*f())[]`.',
    'Compare `malloc`, `calloc`, `realloc`, `free`, and C++ `new`/`delete[]`, and properly free 2D dynamic arrays without memory leaks.',
    'Distinguish `struct` vs `union` memory layout/padding, build self-referential linked list nodes, and resolve `++p->z` vs `(++p)->z`.',
    'Spot `#define` macro expansion precedence bugs (`SQR(b+2) == 11`) and use `fopen` modes, `fscanf(stdin, ...)`, `fseek`, `ftell`, and `rewind`.',
  ],
  importantConceptsToRemember: [
    {
      category: 'Rule',
      title: 'C Compilation Stages & Exact Output Files',
      detail: 'Preprocessor (`#include`/`#define` → `.i`) → Compiler (`.s`) → Assembler (`.obj`/`.o`) → **Linker** (creates `.exe`) → **Loader** (loads `.exe` from disk to RAM).',
    },
    {
      category: 'Fact',
      title: 'Octal, Hexadecimal & `printf` Return Value Traps',
      detail: 'Leading `0` = Octal (`010 = 8`, `062 = 50`); `0x` = Hex (`0x10 = 16`, `0x62 = 98`). `printf()` returns the number of characters printed (`printf("Hello")` returns `5`). `void x;` is ILLEGAL; `void *p;` is LEGAL.',
    },
    {
      category: 'Rule',
      title: 'Key Operator Rules: Precedence, Modulo, Comma & Swap',
      detail: 'Highest: `() [] -> .`; Lowest: Comma `,` (`k = (v=20, v+2)` → `22`). Signed `%` takes dividend’s sign (`7%-3 = 1`, `-7%3 = -1`). Only Unary, Ternary `?:` (3 operands), and Assignment are Right-to-Left. Min temp variables to swap = `0`.',
    },
    {
      category: 'Difference',
      title: 'C’s Four Storage Classes (`auto`, `register`, `static`, `extern`)',
      detail: '`auto` & `register` default to **Garbage** (block lifetime; cannot take `&` of `register`). `static` & `extern` default to **`0`** (program lifetime; `static` local retains value across recursive/repeated calls!).',
    },
    {
      category: 'Rule',
      title: 'Pointers, Scaled Arithmetic & Complex Declarations',
      detail: '`int *p = &44;` is ILLEGAL. `p2 - p1` gives element count; `(char *)p2 - (char *)p1` gives byte count. `int *p[5]` = array of 5 pointers; `int (*p)[5]` = pointer to array of 5 ints; `int (*f())[]` = function returning pointer to array of ints.',
    },
    {
      category: 'Difference',
      title: '`malloc` vs `calloc` vs C++ `new` & `struct` vs `union`',
      detail: '`malloc` = uninitialized garbage; `calloc` = zero-initialized; C++ `new` is an operator (calls constructor) freed by `delete[]` for arrays. `struct` gives separate memory per member; `union` shares memory equal to the largest member.',
    },
    {
      category: 'Fact',
      title: 'Preprocessor Macro Trap & File Handling Equivalents',
      detail: '`#define SQR(x) (x*x)` expands `SQR(3+2)` to `3 + 2*3 + 2 = 11` (always use `((x)*(x))`!). `fscanf(stdin, "%d", &val)` ≡ `scanf("%d", &val)`. Use `fseek(fp, (N-1)*sizeof(rec), SEEK_SET)` for random binary access.',
    },
  ],
  references: CH04_REFERENCES,
});
