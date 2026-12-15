import assert from 'node:assert/strict';
import { makeQ } from '../advanced-bank-helper.mjs';

const CH_ID = '14';
const CH_NAME = 'Miscellaneous';
const SUB_LANG = 'Languages';
const SRC_N11 = 'NCERT Class 11 Computer Science';
const SRC_N12 = 'NCERT Class 12 Computer Science';

// Sanity-verify arithmetic & logic traces mirrored in JS
assert.equal(Math.floor(-7 / 2), -4);
assert.equal((-7 % 3 + 3) % 3, 2);
assert.equal(2 ** (3 ** 2), 512);
assert.equal(-(3 ** 2), -9);
assert.equal(~5, -6);
assert.equal(10 ^ 6, 12);

export function buildCh14Part1() {
  const qs = [];
  let qn = 1;
  const add = (cfg) => {
    qs.push(
      makeQ({
        chapterId: CH_ID,
        chapterName: CH_NAME,
        subChapter: SUB_LANG,
        questionNumber: qn++,
        ...cfg,
      })
    );
  };

  // =========================================================================
  // SECTION A: Python Basics (18 Qs: Q1 - Q18)
  // =========================================================================

  add({
    questionText: 'In Python, what is the primary difference between Interactive Mode and Script Mode?',
    correctText: 'Interactive mode executes one statement at a time at the `>>>` prompt without saving code for reuse, whereas Script mode saves instructions in a `.py` file to execute repeatedly.',
    distractors: [
      { text: 'Interactive mode compiles Python to `.exe` binaries, whereas Script mode interprets code line-by-line.', whyWrong: 'Both modes run on the Python interpreter (bytecode -> PVM); neither produces standalone `.exe` files by default.' },
      { text: 'Script mode cannot use `print()` statements, whereas Interactive mode requires `print()` for every expression.', whyWrong: 'It is the opposite: Interactive mode auto-displays expression values, while Script mode requires explicit `print()` to display output.' },
      { text: 'Interactive mode supports only Python 2, whereas Script mode supports only Python 3.', whyWrong: 'Both Python 2 and Python 3 provide Interactive (REPL) and Script modes.' },
    ],
    explanation: 'According to NCERT Class 11 Chapter 5, Interactive mode (REPL prompt `>>>`) immediately evaluates and displays single commands — ideal for quick testing — but does not save them. Script mode stores complete programs in `.py` files so they can be edited, saved, and executed repeatedly.',
    conceptSummary: 'Interactive mode (`>>>`) = instant single-line testing; Script mode (`.py`) = saved reusable programs.',
    example: 'Typing `2 + 3` at `>>>` immediately prints `5`, whereas inside `app.py` you must write `print(2 + 3)`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Python Modes',
  });

  add({
    questionText: 'Which of the following is a VALID identifier name in Python 3?',
    correctText: `_total_marks_2`,
    distractors: [
      { text: `2nd_rank`, whyWrong: 'Python identifiers CANNOT begin with a digit (`0`–`9`).' },
      { text: `class`, whyWrong: '`class` is a reserved Python keyword and cannot be used as an identifier.' },
      { text: `student-name`, whyWrong: 'Hyphens (`-`) are subtraction operators and are illegal inside identifier names (only letters, digits, and `_` are allowed).' },
    ],
    explanation: 'Python identifier rules (NCERT Class 11): an identifier must start with a letter (`A-Z`, `a-z`) or underscore (`_`), followed by letters, digits (`0-9`), or underscores, cannot contain spaces or special symbols like `-`, `@`, `$`, and cannot be a reserved keyword.',
    conceptSummary: 'Valid Python identifier: starts with letter or `_`, contains only letters/digits/`_`, and is not a keyword.',
    example: '`_count`, `Score1`, and `marks_cs` are valid; `1score`, `for`, and `my$var` are invalid.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Python Identifiers',
  });

  add({
    questionText: 'Which three Python keywords are the ONLY keywords that begin with a capital (uppercase) letter?',
    correctText: '`True`, `False`, and `None`',
    distractors: [
      { text: '`If`, `Else`, and `While`', whyWrong: 'Control flow keywords in Python are strictly lowercase (`if`, `else`, `while`).' },
      { text: '`Print`, `Input`, and `Range`', whyWrong: '`print`, `input`, and `range` are lowercase built-in functions/types, not keywords.' },
      { text: '`Class`, `Def`, and `Return`', whyWrong: '`class`, `def`, and `return` are all strictly lowercase keywords.' },
    ],
    explanation: 'Python is case-sensitive. Every keyword in Python (`and`, `def`, `elif`, `lambda`, `yield`, etc.) is completely lowercase EXCEPT the three singleton literal keywords: `True`, `False`, and `None`.',
    conceptSummary: 'All Python keywords are lowercase except `True`, `False`, and `None`.',
    example: 'Writing `true = 10` is syntactically valid (a variable name), whereas `True = 10` raises a `SyntaxError`!',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Python Keywords',
  });

  add({
    questionText: 'Which of the following groups contains ONLY IMMUTABLE data types in Python?',
    correctText: '`int`, `float`, `str`, `tuple`, `bool`',
    distractors: [
      { text: '`int`, `list`, `str`, `tuple`', whyWrong: '`list` is MUTABLE — its elements can be changed, appended, or deleted in place.' },
      { text: '`str`, `tuple`, `dict`, `float`', whyWrong: '`dict` is MUTABLE — key-value pairs can be added, updated, or deleted in place.' },
      { text: '`bool`, `set`, `int`, `complex`', whyWrong: '`set` is MUTABLE (unlike `frozenset`, which is immutable).' },
    ],
    explanation: 'In Python (NCERT Class 11), Immutable types (cannot modify object value in place without creating a new object) include `int`, `float`, `bool`, `complex`, `str`, `tuple`, `bytes`, and `frozenset`. Mutable types (can be modified in place with same `id()`) are `list`, `dict`, `set`, and `bytearray`.',
    conceptSummary: 'Immutable: `int`, `float`, `bool`, `complex`, `str`, `tuple`. Mutable: `list`, `dict`, `set`.',
    example: 'Assigning `s = "Hi"; s[0] = "B"` raises `TypeError` (immutable), whereas `L = [1, 2]; L[0] = 9` succeeds (mutable).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Mutable vs Immutable Types',
  });

  add({
    questionText: 'What is the exact output of `print(-7 // 2, 7 // 2, -7 // -2)` in Python 3?',
    correctText: '`-4 3 3`',
    distractors: [
      { text: '`-3 3 3`', whyWrong: 'Python’s `//` is FLOOR division (rounds toward negative infinity), NOT truncation toward zero! `floor(-3.5)` is `-4`, not `-3`.' },
      { text: '`-4 3 -3`', whyWrong: '`(-7) / (-2) = +3.5`, whose floor is `+3`, not `-3`.' },
      { text: '`-3.5 3.5 3.5`', whyWrong: '`//` performs floor integer division on ints (returning `int`), whereas `/` returns floating-point `3.5`.' },
    ],
    explanation: 'Python’s floor division operator `//` always rounds DOWN toward $-\\infty$:\n• `-7 // 2 = floor(-3.5) = -4`\n• `7 // 2 = floor(3.5) = 3`\n• `-7 // -2 = floor(+3.5) = 3`.',
    conceptSummary: 'Python `//` rounds toward $-\\infty$ (floor), NOT toward zero: `-7 // 2 == -4`.',
    example: 'Compare C/Java `-7 / 2 == -3` (truncation) vs Python `-7 // 2 == -4` (floor).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Floor Division Operator',
  });

  add({
    questionText: 'What is the exact output of `print(-7 % 3, 7 % -3)` in Python 3?',
    correctText: '`2 -2`',
    distractors: [
      { text: '`-1 1`', whyWrong: 'In C/Java, `%` takes the dividend’s sign (`-1, 1`), but in Python `%` ALWAYS satisfies `a == (a // b) * b + (a % b)` and takes the DIVISOR’s sign!' },
      { text: '`1 -1`', whyWrong: '`-7 = (-3)*3 + 2` (remainder `2`, not `1`), and `7 = (-3)*(-3) + (-2)` (remainder `-2`, not `-1`).' },
      { text: '`-2 2`', whyWrong: 'The remainder carries the sign of the DIVISOR (`+3` -> `+2`, `-3` -> `-2`), not the opposite.' },
    ],
    explanation: 'Python guarantees `a % b == a - (a // b) * b`, so the non-zero result always has the SAME sign as divisor `b`:\n• `-7 // 3 = -3` -> `-7 % 3 = -7 - (-3)(3) = -7 + 9 = 2`.\n• `7 // -3 = -3` -> `7 % -3 = 7 - (-3)(-3) = 7 - 9 = -2`.',
    conceptSummary: 'Python modulo: `a % b = a - (a // b) * b`; non-zero result always carries the sign of divisor `b`.',
    example: '`-1 % 5 == 4` (very useful for cyclic wrap-around indexing in Python!).',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Python Modulo Semantics',
  });

  add({
    questionText: 'What is the exact output of `print(2 ** 3 ** 2, (2 ** 3) ** 2)` in Python?',
    correctText: '`512 64`',
    distractors: [
      { text: '`64 64`', whyWrong: 'The exponentiation operator `**` is RIGHT-TO-LEFT associative, so `2 ** 3 ** 2` evaluates as `2 ** (3 ** 2) = 2 ** 9 = 512`, NOT `(2 ** 3) ** 2`!' },
      { text: '`512 512`', whyWrong: 'Explicit parentheses in `(2 ** 3) ** 2` force `8 ** 2 = 64`.' },
      { text: '`64 512`', whyWrong: 'This reverses the two outputs.' },
    ],
    explanation: 'Unlike `+`, `-`, `*`, `/` (which are left-to-right associative), the power operator `**` in Python is RIGHT-TO-LEFT associative. Hence `2 ** 3 ** 2` parses as `2 ** (3 ** 2) = 2 ** 9 = 512`, while `(2 ** 3) ** 2 = 8 ** 2 = 64`.',
    conceptSummary: '`**` is right-associative: `a ** b ** c` means `a ** (b ** c)`.',
    example: '`2 ** 2 ** 3 = 2 ** 8 = 256`, whereas `(2 ** 2) ** 3 = 4 ** 3 = 64`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Exponentiation Associativity',
  });

  add({
    questionText: 'What is the output of the following Python snippet?\n```python\na = [1, 2, 3]\nb = [1, 2, 3]\nc = a\nprint(a == b, a is b, a is c)\n```',
    correctText: '`True False True`',
    distractors: [
      { text: '`True True True`', whyWrong: '`a` and `b` are two SEPARATE list objects in memory with different `id()`s, so `a is b` is `False`!' },
      { text: '`False False True`', whyWrong: '`==` compares values (contents), and `[1, 2, 3] == [1, 2, 3]` is `True`.' },
      { text: '`True False False`', whyWrong: '`c = a` binds `c` to the EXACT same list object as `a`, so `a is c` is `True`.' },
    ],
    explanation: '`==` checks VALUE equality (whether both objects contain equal elements -> `a == b` is `True`). `is` checks OBJECT IDENTITY (whether both names point to the same memory address `id(x) == id(y)`): `a` and `b` are distinct lists (`a is b` is `False`), while `c = a` creates an alias to the same list (`a is c` is `True`).',
    conceptSummary: '`==` tests equal value; `is` tests identical object reference (`id(a) == id(b)`).',
    example: 'Use `x is None` (identity) rather than `x == None` per PEP 8 guidelines.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Identity (is) vs Equality (==)',
  });

  add({
    questionText: 'What is the exact output of `print(-3 ** 2, (-3) ** 2)` in Python?',
    correctText: '`-9 9`',
    distractors: [
      { text: '`9 9`', whyWrong: '`**` has HIGHER precedence than unary negation `-` on its left! So `-3 ** 2` evaluates as `-(3 ** 2) = -9`, NOT `(-3) ** 2`!' },
      { text: '`-9 -9`', whyWrong: 'Parentheses in `(-3) ** 2` square `-3`, yielding `+9`.' },
      { text: '`9 -9`', whyWrong: 'This reverses the two outputs.' },
    ],
    explanation: 'In Python’s operator precedence table, exponentiation `**` binds tighter than a unary `-` to its left, so `-3 ** 2` is parsed as `-(3 ** 2) = -9`. (Note: unary `-` to the RIGHT of `**` binds to the exponent, e.g., `2 ** -3 = 0.125`.)',
    conceptSummary: 'Precedence trap: `-3 ** 2` means `-(3 ** 2) = -9`, whereas `(-3) ** 2 = 9`.',
    example: 'Always parenthesize negative bases: `(-2) ** 4 == 16`, while `-2 ** 4 == -16`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Operator Precedence',
  });

  add({
    questionText: 'What is the output of `print(5 > 3 == True, (5 > 3) == True)` in Python?',
    correctText: '`False True`',
    distractors: [
      { text: '`True True`', whyWrong: 'Python supports CHAINED comparisons! `5 > 3 == True` expands to `(5 > 3) and (3 == True)`. Since `True == 1`, `3 == True` is `False`!' },
      { text: '`False False`', whyWrong: 'With parentheses, `(5 > 3)` evaluates to `True`, and `True == True` is `True`.' },
      { text: '`True False`', whyWrong: 'This swaps the two results.' },
    ],
    explanation: 'In Python, comparison operators (`<`, `>`, `==`, `!=`, `is`, `in`) chain automatically: `a op1 b op2 c` means `(a op1 b) and (b op2 c)`. Thus `5 > 3 == True` means `(5 > 3) and (3 == True)` -> `True and False` -> `False`! Parenthesizing `(5 > 3) == True` evaluates `True == True` -> `True`.',
    conceptSummary: 'Chained comparison `a op1 b op2 c` evaluates as `(a op1 b) and (b op2 c)`.',
    example: '`1 < 5 < 10` is `True`, and `1 == True` is `True`, but `3 == True` is `False`.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Chained Comparisons',
  });

  add({
    questionText: 'Using Python’s short-circuit evaluation rules, what does `print(0 or "CS" and 42, repr("" and "TRE"))` output?',
    correctText: "`42 ''`",
    distractors: [
      { text: '`True False`', whyWrong: 'Python’s `and` and `or` return one of the ACTUAL OPERANDS, not strictly `True`/`False`!' },
      { text: "`CS ''`", whyWrong: '`and` has HIGHER precedence than `or`! `"CS" and 42` evaluates both truthy operands and returns the last one (`42`), then `0 or 42` returns `42`.' },
      { text: "`0 'TRE'`", whyWrong: '`0` is falsy so `0 or 42` returns `42`; `""` is falsy so `"" and "TRE"` short-circuits and returns `""`.' },
    ],
    explanation: 'Precedence: `not` > `and` > `or`.\n• `"CS" and 42` -> both truthy -> returns last operand `42`.\n• `0 or 42` -> `0` is falsy -> returns `42`.\n• `"" and "TRE"` -> `""` is falsy -> short-circuits immediately and returns `""`.',
    conceptSummary: '`x and y` returns `x` if falsy else `y`; `x or y` returns `x` if truthy else `y`; precedence `not > and > or`.',
    example: '`name = user_input or "Guest"` uses short-circuit `or` to supply a default when `user_input` is empty.',
    difficulty: 'Difficult',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Logical Short-Circuit Evaluation',
  });

  add({
    questionText: 'Suppose the user enters `15` and then `25` in response to the following Python code. What will be printed?\n```python\na = input("First: ")\nb = input("Second: ")\nprint(a + b)\n```',
    correctText: '`1525`',
    distractors: [
      { text: '`40`', whyWrong: '`input()` ALWAYS returns a `str` in Python 3! Without `int()`, `+` performs string concatenation (`"15" + "25" = "1525"`).' },
      { text: '`15 25`', whyWrong: 'String concatenation `+` joins strings directly without inserting any space.' },
      { text: '`TypeError`', whyWrong: 'Adding two strings with `+` is valid concatenation and raises no error.' },
    ],
    explanation: 'In Python 3 (NCERT Class 11), `input()` ALWAYS returns user input as a string (`str`), even if digits are typed. Therefore `"15" + "25"` concatenates to `"1525"`. To add numerically, you must convert with `int(input())` or `float(input())`.',
    conceptSummary: '`input()` always returns `str`; cast with `int()` or `float()` before arithmetic.',
    example: '`int("15") + int("25")` evaluates to `40`, whereas `"15" + "25"` evaluates to `"1525"`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'input() Return Type',
  });

  add({
    questionText: 'What is the exact output of the following two Python `print()` statements?\n```python\nprint("Bihar", "TRE", 4, sep="-", end="##")\nprint("CS")\n```',
    correctText: '`Bihar-TRE-4##CS`',
    distractors: [
      { text: '`Bihar-TRE-4##` on line 1 and `CS` on line 2', whyWrong: '`end="##"` replaces the default newline `\\n`, so `CS` prints immediately on the SAME line after `##`!' },
      { text: '`Bihar TRE 4##CS`', whyWrong: '`sep="-"` replaces the default space separator between arguments with `-`.' },
      { text: '`Bihar-TRE-4-CS##`', whyWrong: 'The first `print()` finishes with `end="##"`, and the second `print("CS")` outputs `CS` afterward.' },
    ],
    explanation: '`print()` defaults to `sep=" "` and `end="\\n"`. Overriding `sep="-"` joins `"Bihar"`, `"TRE"`, and `4` as `Bihar-TRE-4`; overriding `end="##"` appends `##` with NO newline, so the second `print("CS")` prints directly adjacent: `Bihar-TRE-4##CS`.',
    conceptSummary: '`print(..., sep=" ", end="\\n")`: `sep` separates arguments, `end` replaces the trailing newline.',
    example: '`print(1, 2, 3, sep=":")` outputs `1:2:3`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'print() sep and end',
  });

  add({
    questionText: 'What is the exact output of `print(bool(""), bool("False"), bool(0.0), bool([0]))` in Python?',
    correctText: '`False True False True`',
    distractors: [
      { text: '`False False False False`', whyWrong: 'ANY non-empty string (`"False"`, length 5) and ANY non-empty list (`[0]`, length 1) is TRUTHY (`True`) in Python!' },
      { text: '`False False False True`', whyWrong: '`"False"` is a non-empty string of 5 characters, NOT the boolean literal `False`, so `bool("False")` is `True`!' },
      { text: '`False True True True`', whyWrong: 'Numeric zero (`0`, `0.0`, `0j`) is always falsy (`bool(0.0) == False`).' },
    ],
    explanation: 'In Python, falsy values are `False`, `None`, numeric zero (`0`, `0.0`, `0j`), and EMPTY collections (`""`, `[]`, `()`, `{}`, `set()`). Both `"False"` (non-empty string) and `[0]` (non-empty list containing one element `0`) evaluate to `True`!',
    conceptSummary: 'Non-empty strings (`"False"`, `"0"`, `" "`) and non-empty containers (`[0]`, `(False,)`) are ALWAYS `True` in `bool()`.',
    example: '`bool(" ")` is `True` (1 space character), while `bool("")` is `False` (empty string).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Truthy and Falsy Values',
  });

  add({
    questionText: 'What is the output of `print(type((5)), type((5,)))` in Python?',
    correctText: "`<class 'int'> <class 'tuple'>`",
    distractors: [
      { text: "`<class 'tuple'> <class 'tuple'>`", whyWrong: '`(5)` without a trailing comma is just an integer inside grouping parentheses — NOT a tuple!' },
      { text: "`<class 'int'> <class 'int'>`", whyWrong: 'The trailing comma in `(5,)` explicitly constructs a 1-element tuple.' },
      { text: "`<class 'int'> <class 'list'>`", whyWrong: 'Square brackets `[5]` create a list; parentheses with a comma `(5,)` create a tuple.' },
    ],
    explanation: 'In Python, it is the COMMA (not parentheses alone) that defines a single-element tuple. `(5)` evaluates to the integer `5`, whereas `(5,)` (or even `5,`) creates a 1-element `tuple`.',
    conceptSummary: 'Single-element tuple MUST include a trailing comma: `(5,)` is `tuple`, while `(5)` is `int`.',
    example: '`t = ("Bihar",)` has `len(t) == 1` and `type(t) is tuple`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Single-Element Tuple Syntax',
  });

  add({
    questionText: 'What is the exact output of `print(~5, 10 ^ 6)` using Python bitwise operators?',
    correctText: '`-6 12`',
    distractors: [
      { text: '`-5 12`', whyWrong: 'Bitwise NOT `~x` in two’s complement equals `-(x + 1)`, so `~5 = -(5 + 1) = -6`, NOT `-5`!' },
      { text: '`-6 2`', whyWrong: '`10` is `1010₂` and `6` is `0110₂`; `10 & 6 = 0010₂ = 2` (AND), whereas `10 ^ 6 = 1100₂ = 12` (XOR)!' },
      { text: '`6 14`', whyWrong: '`10 | 6 = 1110₂ = 14` (OR), not XOR (`12`), and `~5` is `-6`, not `6`.' },
    ],
    explanation: '• Bitwise NOT: `~x = -(x + 1)` -> `~5 = -6`.\n• Bitwise XOR (`^`): `10 = 1010₂`, `6 = 0110₂`. Differing bits: `1^0=1, 0^1=1, 1^1=0, 0^0=0` -> `1100₂ = 12`.',
    conceptSummary: 'Bitwise identities: `~x == -(x + 1)`; XOR (`^`) sets bits where operands differ.',
    example: '`~(-1) == 0` and `~0 == -1`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Python Bitwise Operators',
  });

  add({
    questionText: 'What is the output of `print(type(8 / 2), type(8 // 2), type(None))` in Python 3?',
    correctText: "`<class 'float'> <class 'int'> <class 'NoneType'>`",
    distractors: [
      { text: "`<class 'int'> <class 'int'> <class 'NoneType'>`", whyWrong: 'True division `/` ALWAYS returns a `float` in Python 3 (`8 / 2 == 4.0`), even when evenly divisible!' },
      { text: "`<class 'float'> <class 'float'> <class 'NoneType'>`", whyWrong: 'Floor division `//` of two `int`s returns an `int` (`4`), not a `float`.' },
      { text: "`<class 'float'> <class 'int'> <class 'bool'>`", whyWrong: '`None` is the sole instance of `NoneType`, not `bool`.' },
    ],
    explanation: 'In Python 3, `/` ALWAYS produces a `float` (`8 / 2` is `4.0`). `//` produces an `int` when both operands are `int` (`8 // 2` is `4`, and `float` if either operand is `float`). `None` has its own distinct type `NoneType`.',
    conceptSummary: 'In Python 3: `int / int -> float`; `int // int -> int`; `type(None) -> NoneType`.',
    example: '`9 / 3 == 3.0` (`float`), whereas `9 // 3 == 3` (`int`) and `9.0 // 3 == 3.0` (`float`).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Division Return Types and NoneType',
  });

  add({
    questionText: 'What does `print(int(3.9), int(-3.9), round(2.5), round(3.5))` output in Python 3?',
    correctText: '`3 -3 2 4`',
    distractors: [
      { text: '`4 -4 3 4`', whyWrong: '`int()` TRUNCATES the fractional part toward zero (`3`, `-3`), and Python 3 `round()` uses Banker’s Rounding (round-half-to-even), so `round(2.5) == 2`!' },
      { text: '`3 -4 2 4`', whyWrong: '`int(-3.9)` truncates toward zero (`-3`), unlike `math.floor(-3.9)` which returns `-4`.' },
      { text: '`3 -3 3 4`', whyWrong: 'Python 3 `round()` resolves exact `.5` ties to the nearest EVEN integer: `round(2.5) -> 2`, `round(3.5) -> 4`.' },
    ],
    explanation: '• `int(x)` truncates decimals toward zero: `int(3.9) = 3`, `int(-3.9) = -3`.\n• Python 3 `round()` uses IEEE-754 Round-Half-to-Even (Banker’s Rounding): both `2.5` and `3.5` sit halfway between integers, so `2.5` rounds to even `2` and `3.5` rounds to even `4`.',
    conceptSummary: '`int()` truncates toward 0; Python 3 `round()` rounds `.5` ties to the nearest EVEN integer.',
    example: '`round(0.5) == 0`, `round(1.5) == 2`, `round(4.5) == 4`.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'int() Truncation and Banker Rounding',
  });

  // =========================================================================
  // SECTION B: Control Flow & Functions (20 Qs: Q19 - Q38)
  // =========================================================================

  add({
    questionText: 'What is the exact output of `print(list(range(10, 2, -3)))` in Python?',
    correctText: '`[10, 7, 4]`',
    distractors: [
      { text: '`[10, 7, 4, 1]`', whyWrong: '`stop = 2` is EXCLUSIVE: with step `-3`, the sequence stops while values are strictly greater than `2`, so `1` is excluded.' },
      { text: '`[10, 8, 6, 4]`', whyWrong: 'Step is `-3`, not `-2`: `10`, `10-3=7`, `7-3=4`.' },
      { text: '`[]`', whyWrong: 'When `start (10) > stop (2)` and `step (-3) < 0`, `range()` counts downward cleanly.' },
    ],
    explanation: '`range(start, stop, step)` starts at `10`, adds `-3` each iteration, and stops strictly before reaching or passing `stop = 2`: `10 -> 7 -> 4` (next value `1 <= 2`, so stop). Output: `[10, 7, 4]`.',
    conceptSummary: '`range(start, stop, step)` includes `start`, excludes `stop`; negative step counts downward while `val > stop`.',
    example: '`list(range(5, 1, -1))` produces `[5, 4, 3, 2]`, while `list(range(5, 1))` produces `[]` (default step is `+1`).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'range() Function Trace',
  });

  add({
    questionText: 'In Python, when does the `else` block attached to a `for` or `while` loop execute?',
    correctText: 'ONLY when the loop finishes all iterations normally WITHOUT encountering a `break` statement.',
    distractors: [
      { text: 'ONLY when the loop terminates early via a `break` statement.', whyWrong: 'That is the exact opposite: executing `break` SKIPS the loop’s `else` clause!' },
      { text: 'ONLY when the loop body executes zero times.', whyWrong: 'The `else` block runs whenever no `break` occurs — whether the loop ran 0 times or 100 times!' },
      { text: 'Python does not allow an `else` clause on `for` or `while` loops.', whyWrong: 'Loop-`else` is a unique and frequently tested Python feature (ideal for search/primality loops).' },
    ],
    explanation: 'Think of Python’s loop `else` as "no-break". If the loop completes naturally (condition becomes `False` or iterable is exhausted) without hitting `break`, the `else` block runs. If `break` exits the loop, the `else` block is skipped.',
    conceptSummary: 'Loop `else` runs iff the loop completes normally WITHOUT executing `break`.',
    example: 'Primality check: loop tests divisors and `break`s if composite; the `else:` block prints `"Prime"` only if no divisor triggered `break`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Loop-else Semantics',
  });

  add({
    questionText: 'Trace the exact output of the following Python code:\n```python\nfor i in range(1, 5):\n    if i == 3:\n        break\n    print(i, end=" ")\nelse:\n    print("Done")\n```',
    correctText: '`1 2 `',
    distractors: [
      { text: '`1 2 Done`', whyWrong: 'Because `i == 3` triggers `break`, the loop’s `else:` block (`print("Done")`) is SKIPPED!' },
      { text: '`1 2 4 Done`', whyWrong: '`break` terminates the entire loop at `i == 3` (that behavior would require `continue`, not `break`).' },
      { text: '`1 2 3`', whyWrong: '`break` executes BEFORE `print(i)` when `i == 3`, so `3` is never printed.' },
    ],
    explanation: 'Iteration `i = 1`: prints `1 `. Iteration `i = 2`: prints `2 `. Iteration `i = 3`: `if i == 3` is True -> `break` exits the loop immediately, skipping both `print(3)` and the `else` block. Output: `1 2 `.',
    conceptSummary: '`break` exits the enclosing loop immediately AND suppresses the loop’s `else` clause.',
    example: 'If `if i == 10:` were used instead, `break` would never run and the output would be `1 2 3 4 Done`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'for-else Break Trace',
  });

  add({
    questionText: 'How does the `pass` statement differ from `continue` and `break` inside a Python loop?',
    correctText: '`pass` is a null no-op placeholder that does nothing and continues to the next statement inside the same iteration; `continue` skips the rest of the current iteration; `break` exits the loop completely.',
    distractors: [
      { text: '`pass` skips the rest of the current iteration just like `continue`.', whyWrong: '`pass` does NOT jump to the next iteration — statements immediately following `pass` still execute!' },
      { text: '`pass` exits the entire Python program immediately.', whyWrong: '`sys.exit()` terminates a program; `pass` does nothing at all.' },
      { text: '`pass` can only be used inside `for` loops, never in functions or classes.', whyWrong: '`pass` is commonly used as an empty stub inside `def`, `class`, `if`, `except`, and loops.' },
    ],
    explanation: 'Because Python uses indentation rather than `{}` braces, empty blocks cause `IndentationError`. `pass` acts as a syntactic no-op placeholder where code is required syntactically but no action is desired. Inside a loop, execution simply proceeds to the very next line after `pass`.',
    conceptSummary: '`pass` = do nothing (syntactic stub); `continue` = next iteration; `break` = exit loop.',
    example: '`for x in [1,2]: pass; print(x)` prints both `1` and `2`, whereas `continue` would skip `print(x)`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'break vs continue vs pass',
  });

  add({
    questionText: 'What is the exact output of the following Python code?\n```python\ntotal = 0\nfor n in range(1, 7):\n    if n % 2 == 0:\n        continue\n    total += n\nprint(total)\n```',
    correctText: '`9`',
    distractors: [
      { text: '`21`', whyWrong: '21 is the sum of all numbers 1..6; `continue` skips all even numbers (2, 4, 6).' },
      { text: '`12`', whyWrong: '12 is the sum of even numbers (2 + 4 + 6), whereas `continue` SKIPS evens and sums odds (1 + 3 + 5 = 9).' },
      { text: '`1`', whyWrong: '1 would occur if `break` were used instead of `continue` at `n = 2`.' },
    ],
    explanation: '`range(1, 7)` generates `1, 2, 3, 4, 5, 6`. Whenever `n` is even (`2, 4, 6`), `continue` jumps straight to the next iteration, skipping `total += n`. Only odd numbers (`1, 3, 5`) are added: `1 + 3 + 5 = 9`.',
    conceptSummary: '`continue` skips remaining loop-body statements for the current iteration and moves to the next iteration.',
    example: 'Trace: `n=1 -> total=1`, `n=2 -> skip`, `n=3 -> total=4`, `n=4 -> skip`, `n=5 -> total=9`, `n=6 -> skip`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'continue Loop Trace',
  });

  add({
    questionText: 'What is the output of this nested loop snippet in Python?\n```python\ncount = 0\nfor i in range(3):\n    for j in range(3):\n        if j == 1:\n            break\n        count += 1\nprint(count)\n```',
    correctText: '`3`',
    distractors: [
      { text: '`1`', whyWrong: '`break` exits ONLY the innermost `for j` loop, NOT the outer `for i` loop! The outer loop still runs all 3 times.' },
      { text: '`6`', whyWrong: '6 would occur if `continue` were used instead of `break` (`j = 0` and `j = 2` for each of 3 `i` values).' },
      { text: '`9`', whyWrong: '9 would occur with no `break` at all ($3 \\times 3$).' },
    ],
    explanation: 'For each of the 3 outer iterations (`i = 0, 1, 2`): inner loop runs `j = 0` (`count += 1`), then at `j = 1` executes `break` (exiting ONLY the inner loop). Thus `count` increments once per outer iteration: `1 + 1 + 1 = 3`.',
    conceptSummary: '`break` always exits ONLY the single innermost enclosing loop.',
    example: 'Outer runs 3 times × inner increments 1 time before breaking = 3.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Nested Loop Break Trace',
  });

  add({
    questionText: 'Which of the following Python function definitions will raise a `SyntaxError` at definition time?',
    correctText: '`def calc(a=5, b): return a + b`',
    distractors: [
      { text: '`def calc(a, b=5): return a + b`', whyWrong: 'Valid! Non-default parameter `a` precedes default parameter `b=5`.' },
      { text: '`def calc(a=2, b=5): return a + b`', whyWrong: 'Valid! Both parameters have default values.' },
      { text: '`def calc(a, *args, b=5): return a + b`', whyWrong: 'Valid! Keyword-only parameter `b=5` after `*args` is completely legal in Python 3.' },
    ],
    explanation: 'In Python function headers (NCERT Class 11/12), ALL non-default (required) positional parameters MUST appear BEFORE any parameters with default values. Writing `def calc(a=5, b):` immediately raises `SyntaxError: non-default argument follows default argument`.',
    conceptSummary: 'Rule for default parameters: required positional parameters MUST come BEFORE default parameters.',
    example: 'Write `def power(base, exp=2):` (valid), never `def power(exp=2, base):` (`SyntaxError`).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Default Parameter Syntax Rule',
  });

  add({
    questionText: 'Trace the output of this classic Python mutable default argument snippet:\n```python\ndef add_item(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(add_item(1), add_item(2))\n```',
    correctText: '`[1, 2] [1, 2]`',
    distractors: [
      { text: '`[1] [2]`', whyWrong: 'Default argument `lst=[]` is created ONLY ONCE when `def` runs — NOT recreated on every call!' },
      { text: '`[1] [1, 2]`', whyWrong: 'Look closely! Both `add_item(1)` and `add_item(2)` are evaluated as arguments to `print()` BEFORE `print()` outputs them, and BOTH return references to the EXACT SAME list object `lst` (now `[1, 2]`)!' },
      { text: '`TypeError`', whyWrong: 'Using a list as a default parameter is syntactically legal in Python, though a famous bug trap.' },
    ],
    explanation: 'Default values are evaluated ONCE at function definition time. Step 1: `add_item(1)` appends `1` to shared `lst` -> returns reference to `lst` (currently `[1]`). Step 2: `add_item(2)` appends `2` to that SAME shared `lst` -> `lst` is now `[1, 2]`. Step 3: `print(arg1, arg2)` prints the same mutated object twice: `[1, 2] [1, 2]`! (If printed on separate lines, line 1 would print `[1]` and line 2 would print `[1, 2]`.)',
    conceptSummary: 'Default arguments are evaluated ONCE at `def` time; never use mutable defaults like `lst=[]` — use `lst=None` instead.',
    example: 'Safe pattern: `def add_item(x, lst=None): lst = [] if lst is None else lst`.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Mutable Default Argument Pitfall',
  });

  add({
    questionText: 'Given `def show(a, b, c=10): print(a, b, c)`, which of the following function calls raises a `SyntaxError` or `TypeError`?',
    correctText: '`show(a=1, 2)` (positional argument following keyword argument -> `SyntaxError`)',
    distractors: [
      { text: '`show(1, 2)`', whyWrong: 'Valid! Assigns `a=1, b=2`, and uses default `c=10`.' },
      { text: '`show(1, c=30, b=20)`', whyWrong: 'Valid! Positional argument `1` comes first (`a=1`), followed by keyword arguments in any order.' },
      { text: '`show(c=5, b=4, a=3)`', whyWrong: 'Valid! All arguments are passed by keyword name, so order does not matter.' },
    ],
    explanation: 'In Python function calls, positional arguments MUST precede keyword arguments. Passing a positional argument (`2`) after a keyword argument (`a=1`) is strictly forbidden and raises `SyntaxError: positional argument follows keyword argument`.',
    conceptSummary: 'In calls: all positional arguments must come BEFORE keyword arguments; keyword arguments may appear in any order.',
    example: '`show(1, b=2)` is valid; `show(a=1, 2)` is a `SyntaxError`; `show(1, a=2)` is a `TypeError` (multiple values for `a`).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Positional vs Keyword Arguments',
  });

  add({
    questionText: 'In a Python function definition `def demo(*args, **kwargs):`, what data types do `args` and `kwargs` receive inside the function?',
    correctText: '`args` is a `tuple` of extra positional arguments; `kwargs` is a `dict` of extra keyword arguments',
    distractors: [
      { text: '`args` is a `list`; `kwargs` is a `set`', whyWrong: '`*args` packs positional values into an immutable `tuple`, and `**kwargs` packs `key=value` pairs into a `dict`.' },
      { text: '`args` is a `dict`; `kwargs` is a `tuple`', whyWrong: 'This swaps `*args` (tuple) and `**kwargs` (dict).' },
      { text: 'Both `args` and `kwargs` are `list` objects.', whyWrong: 'Neither is a `list`; `*args` is `tuple` and `**kwargs` is `dict`.' },
    ],
    explanation: 'Variable-length argument syntax: `*args` collects any number of unmatched positional arguments into a `tuple`, while `**kwargs` collects any number of unmatched keyword arguments (`k=v`) into a `dict` mapping parameter names (`str`) to their values.',
    conceptSummary: '`*args` -> `tuple` of extra positional args; `**kwargs` -> `dict` of extra keyword args.',
    example: 'Calling `demo(1, 2, x=10, y=20)` gives `args == (1, 2)` and `kwargs == {"x": 10, "y": 20}`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: '*args and **kwargs',
  });

  add({
    questionText: 'What is the output of the following Python code?\n```python\ndef greet(name):\n    print("Hi", name)\n\nres = greet("Ananya")\nprint(res)\n```',
    correctText: '`Hi Ananya` on line 1, followed by `None` on line 2',
    distractors: [
      { text: '`Hi Ananya` on line 1, followed by `"Hi Ananya"` on line 2', whyWrong: '`print()` writes to stdout and returns `None`; `greet()` has no `return` statement, so `res` receives `None`.' },
      { text: '`Hi Ananya` only (nothing on line 2)', whyWrong: '`print(res)` explicitly outputs `None`.' },
      { text: '`NameError` because `greet` does not return a value', whyWrong: 'In Python, every function without a `return` statement implicitly returns `None` without error.' },
    ],
    explanation: 'Functions without an explicit `return <expr>` statement (known as void functions in NCERT Class 11/12) automatically return `None`. First `greet("Ananya")` prints `Hi Ananya`, then returns `None` into `res`, and `print(res)` prints `None`.',
    conceptSummary: 'Every Python function without an explicit `return value` implicitly returns `None`.',
    example: '`def f(): pass` -> `f() is None` evaluates to `True`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Implicit None Return',
  });

  add({
    questionText: 'When a Python function executes `return x + y, x - y`, what type of object is actually returned to the caller?',
    correctText: 'A single `tuple` containing two elements `(x + y, x - y)`',
    distractors: [
      { text: 'A `list` containing `[x + y, x - y]`', whyWrong: 'Comma-separated return values are automatically packed into a `tuple`, not a `list`.' },
      { text: 'Two completely separate objects without any container', whyWrong: 'A Python function always returns one object; multiple comma-separated expressions are packed into one `tuple` (which the caller can unpack).' },
      { text: 'A `SyntaxError`, because Python functions can only return one expression', whyWrong: 'Returning comma-separated values is standard Python tuple packing.' },
    ],
    explanation: 'In Python, `return a, b` is shorthand for `return (a, b)` (tuple packing). Callers can capture the `tuple` directly (`res = calc(5, 2)` -> `(7, 3)`) or unpack it into separate variables (`s, d = calc(5, 2)`).',
    conceptSummary: 'Returning multiple comma-separated values returns a packed `tuple`.',
    example: '`divmod(17, 5)` returns the tuple `(3, 2)`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Multiple Return Values (Tuple)',
  });

  add({
    questionText: 'In what exact order does Python resolve a variable name according to the LEGB scope rule?',
    correctText: 'Local -> Enclosing -> Global -> Built-in',
    distractors: [
      { text: 'Local -> Global -> Enclosing -> Built-in', whyWrong: 'Enclosing (nonlocal outer function) scope is searched BEFORE module Global scope!' },
      { text: 'Global -> Local -> Enclosing -> Built-in', whyWrong: 'Local variables always shadow global variables, so Local is searched FIRST.' },
      { text: 'Built-in -> Global -> Enclosing -> Local', whyWrong: 'Built-in scope (like `len`, `sum`) is searched LAST (allowing local/global overrides, though not recommended).' },
    ],
    explanation: 'Python’s LEGB rule searches namespaces from innermost to outermost: (L) Local function scope -> (E) Enclosing nested function scopes (`nonlocal`) -> (G) Module-level Global scope (`global`) -> (B) Built-in scope (`builtins` module). If not found in any of the four, `NameError` is raised.',
    conceptSummary: 'LEGB = Local -> Enclosing -> Global -> Built-in (innermost to outermost).',
    example: 'Inside a nested function, referencing `x` checks its own locals first, then the outer function, then module globals, then Python built-ins.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'LEGB Scope Rule',
  });

  add({
    questionText: 'What happens when the following Python code is executed?\n```python\nx = 10\ndef update():\n    x = x + 5\n    print(x)\nupdate()\n```',
    correctText: 'Raises `UnboundLocalError` (cannot access local variable `x` before assignment)',
    distractors: [
      { text: 'Prints `15` and updates the global `x` to `15`', whyWrong: 'Because `x = ...` assigns to `x` inside `update()`, Python treats `x` as a LOCAL variable throughout `update()` unless `global x` is declared!' },
      { text: 'Prints `15` while leaving global `x` equal to `10`', whyWrong: 'Evaluating the right-hand side `x + 5` looks up the unassigned LOCAL `x`, immediately raising `UnboundLocalError`.' },
      { text: 'Prints `10`', whyWrong: 'Execution fails at `x = x + 5` before reaching `print(x)`.' },
    ],
    explanation: 'At compile time, ANY assignment to a name (`x = ...` or `x += ...`) inside a function marks that name as LOCAL for the entire function body unless declared `global x` (or `nonlocal x`). Thus `x + 5` tries to read the local `x` before it has been assigned, raising `UnboundLocalError`.',
    conceptSummary: 'Assigning to a global name inside a function without `global` makes it local and causes `UnboundLocalError` if read first.',
    example: 'Adding `global x` as the first line inside `update()` fixes the error and prints `15`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'UnboundLocalError and global',
  });

  add({
    questionText: 'Trace the exact output of the following Python program:\n```python\nx = 10\ndef f():\n    x = 20\n    print(x, end=" ")\nf()\nprint(x)\n```',
    correctText: '`20 10`',
    distractors: [
      { text: '`20 20`', whyWrong: 'Without `global x`, `x = 20` creates a brand-new LOCAL variable inside `f()`, leaving global `x = 10` untouched!' },
      { text: '`10 10`', whyWrong: 'Inside `f()`, local `x = 20` shadows global `x = 10`, so `f()` prints `20`.' },
      { text: '`UnboundLocalError`', whyWrong: '`x = 20` assigns directly without reading `x` first, so there is no error.' },
    ],
    explanation: 'Inside `f()`, `x = 20` creates a local variable `x` that shadows global `x`, printing `20 `. When `f()` exits, its local scope is destroyed and the module-level `print(x)` accesses the unchanged global `x = 10`. Final output: `20 10`.',
    conceptSummary: 'Local assignment shadows a global variable inside the function without modifying the global variable.',
    example: 'If `global x` were added inside `f()`, the output would become `20 20`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Local Shadowing Trace',
  });

  add({
    questionText: 'Trace the exact output of the following Python code using `global`:\n```python\ncount = 5\ndef inc(step):\n    global count\n    count += step\n\ninc(3)\ninc(2)\nprint(count)\n```',
    correctText: '`10`',
    distractors: [
      { text: '`5`', whyWrong: '`global count` explicitly tells Python to modify the module-level `count` variable, not a local copy.' },
      { text: '`8`', whyWrong: '`inc` is called twice (`5 + 3 = 8`, then `8 + 2 = 10`).' },
      { text: '`UnboundLocalError`', whyWrong: 'Declaring `global count` resolves `count` to the global variable cleanly, preventing `UnboundLocalError`.' },
    ],
    explanation: 'Because `global count` is declared inside `inc()`, `count += step` updates the global variable directly: `5 -> 8 -> 10`. Output: `10`.',
    conceptSummary: '`global var` binds assignments inside a function to the module-level global variable.',
    example: 'For nested functions modifying an enclosing function’s variable, use `nonlocal var` instead of `global var`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'global Keyword Trace',
  });

  add({
    questionText: 'What is the output of the following Python code using a `lambda` function?\n```python\npairs = [(1, "c"), (3, "a"), (2, "b")]\nres = sorted(pairs, key=lambda item: item[1])\nprint([p[0] for p in res])\n```',
    correctText: '`[3, 2, 1]`',
    distractors: [
      { text: '`[1, 2, 3]`', whyWrong: 'That sorts by `item[0]` (the integer), whereas `key=lambda item: item[1]` sorts alphabetically by the string (`"a" < "b" < "c"`)!' },
      { text: "`['a', 'b', 'c']`", whyWrong: 'The list comprehension extracts `p[0]` (the integer) from each sorted tuple, not `p[1]`.' },
      { text: '`[1, 3, 2]`', whyWrong: 'That is the original unsorted order.' },
    ],
    explanation: '`lambda item: item[1]` extracts the second element of each tuple as the sort key: `"a"` (from `(3,"a")`), `"b"` (from `(2,"b")`), `"c"` (from `(1,"c")`). So `res = [(3,"a"), (2,"b"), (1,"c")]`, and `[p[0] for p in res]` produces `[3, 2, 1]`.',
    conceptSummary: '`lambda args: expr` defines a single-expression anonymous function, widely used with `sorted()`, `map()`, and `filter()`.',
    example: '`(lambda x, y=2: x * y)(5)` evaluates immediately to `10`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Lambda Functions',
  });

  add({
    questionText: 'Trace the exact return value of `fun(5)` for the following recursive Python function:\n```python\ndef fun(n):\n    if n <= 1:\n        return 1\n    return n + fun(n - 2)\n```',
    correctText: '`9`',
    distractors: [
      { text: '`15`', whyWrong: '15 would be `5 + 4 + 3 + 2 + 1` (`fun(n - 1)`), whereas this function decrements by `2` (`fun(n - 2)`)!' },
      { text: '`8`', whyWrong: 'Base case `n <= 1` returns `1` (not `0`), so `5 + 3 + 1 = 9`, not `8`.' },
      { text: '`RecursionError`', whyWrong: '`5 -> 3 -> 1` cleanly hits the base case `n <= 1` and terminates!' },
    ],
    explanation: 'Tracing calls:\n• `fun(5) = 5 + fun(3)`\n• `fun(3) = 3 + fun(1)`\n• `fun(1) = 1` (base case `1 <= 1`)\nUnwinding: `fun(3) = 3 + 1 = 4`, `fun(5) = 5 + 4 = 9`.',
    conceptSummary: 'Trace recursion down to the base case, then unwind returning values back up the call stack.',
    example: 'For an even input `fun(4)`: `4 + fun(2) = 4 + (2 + fun(0)) = 4 + 2 + 1 = 7`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Python Recursion Trace',
  });

  add({
    questionText: 'What exception does Python raise if a recursive function lacks a reachable base case and exceeds the interpreter’s maximum call stack depth (default 1000)?',
    correctText: '`RecursionError`',
    distractors: [
      { text: '`MemoryError`', whyWrong: 'Python enforces a recursion depth guard (`sys.getrecursionlimit()`, default 1000) that raises `RecursionError` long before RAM is exhausted.' },
      { text: '`OverflowError`', whyWrong: '`OverflowError` occurs on floating-point numeric overflow (e.g. `math.exp(1000)`), not infinite recursion.' },
      { text: '`SyntaxError`', whyWrong: 'Missing a base case is syntactically valid and only fails at runtime.' },
    ],
    explanation: 'Python’s `sys.getrecursionlimit()` defaults to `1000` stack frames to protect the C call stack from crashing. Exceeding it raises `RecursionError: maximum recursion depth exceeded`.',
    conceptSummary: 'Infinite or overly deep recursion raises `RecursionError` (limit controlled via `sys.getrecursionlimit()` / `sys.setrecursionlimit()`).',
    example: '`def inf(): return inf()` raises `RecursionError` after ~1000 recursive calls.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'Medium',
    conceptTag: 'RecursionError and Depth Limit',
  });

  add({
    questionText: 'Trace the output of this Python parameter-passing snippet (call by object reference):\n```python\ndef modify(a, b):\n    a.append(4)\n    b = [99]\n\nx = [1, 2]\ny = [10, 20]\nmodify(x, y)\nprint(x, y)\n```',
    correctText: '`[1, 2, 4] [10, 20]`',
    distractors: [
      { text: '`[1, 2] [10, 20]`', whyWrong: '`a.append(4)` MUTATES the original list object in place, so caller’s `x` sees `[1, 2, 4]`!' },
      { text: '`[1, 2, 4] [99]`', whyWrong: '`b = [99]` REBINDS the local parameter name `b` to a brand-new list object without touching caller’s `y`!' },
      { text: '`[1, 2] [99]`', whyWrong: 'This reverses in-place mutation (`append`) vs local rebinding (`=`).' },
    ],
    explanation: 'Python passes arguments by object reference (assignment). `a.append(4)` mutates the shared list referenced by both `a` and `x`, so `x` becomes `[1, 2, 4]`. In contrast, `b = [99]` points local name `b` to a new list without mutating `y`, so `y` stays `[10, 20]`.',
    conceptSummary: 'In-place mutation of a mutable parameter (`a.append`) persists in the caller; rebinding the parameter (`b = ...`) does NOT.',
    example: 'To modify `y` in place without rebinding, you would write `b[:] = [99]`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Pass by Object Reference',
  });

  // =========================================================================
  // SECTION C: Strings, Lists, Tuples, Dictionaries & Sets (26 Qs: Q39 - Q64)
  // =========================================================================

  add({
    questionText: 'What happens if you run `s = "Bihar"; s[0] = "V"` in Python?',
    correctText: 'Raises `TypeError: \'str\' object does not support item assignment` because strings are immutable.',
    distractors: [
      { text: '`s` becomes `"Vihar"` in place.', whyWrong: 'Python strings are immutable; individual characters cannot be altered by index assignment.' },
      { text: 'Raises `IndexError`.', whyWrong: 'Index `0` is valid (`s[0]` is `"B"`), so the error is `TypeError` (immutability), not `IndexError`.' },
      { text: 'Silently ignores the assignment and keeps `"Bihar"`.', whyWrong: 'Python explicitly raises `TypeError` on any attempt to mutate a string.' },
    ],
    explanation: 'Strings in Python are immutable sequences. You cannot modify a character via `s[0] = "V"`; instead, you must construct a new string such as `s = "V" + s[1:]`.',
    conceptSummary: 'Strings are immutable: item assignment `s[i] = ch` always raises `TypeError`.',
    example: 'Correct way to create `"Vihar"`: `s = "V" + s[1:]`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'String Immutability',
  });

  add({
    questionText: 'What is the exact output of the following Python string slicing code?\n```python\ns = "COMPUTER"\nprint(s[1:6:2], s[-3:])\n```',
    correctText: '`OPT TER`',
    distractors: [
      { text: '`OMU TER`', whyWrong: '`s[1:6:2]` picks indices `1, 3, 5` -> `s[1]="O"`, `s[3]="P"`, `s[5]="T"` = `"OPT"` (not `1, 2, 4`).' },
      { text: '`OPTE TER`', whyWrong: 'Stop index `6` (`"E"`) is EXCLUSIVE, so index `6` is not included.' },
      { text: '`OPT RET`', whyWrong: '`s[-3:]` has default step `+1` (left to right from index `-3` `"T"` to the end) -> `"TER"`, not reversed `"RET"`.' },
    ],
    explanation: 'Indices of `"COMPUTER"`: `0:C, 1:O, 2:M, 3:P, 4:U, 5:T, 6:E, 7:R` (negative: `-3:T, -2:E, -1:R`).\n• `s[1:6:2]` -> indices `1, 3, 5` -> `"OPT"`.\n• `s[-3:]` -> indices `-3, -2, -1` -> `"TER"`.',
    conceptSummary: 'Slice `s[start:stop:step]` starts at `start`, increments by `step`, and stops strictly before `stop`.',
    example: '`s[::2]` picks every even-indexed character: `"CMUE"`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'String Slicing Trace',
  });

  add({
    questionText: 'What is the exact output of the following reverse-slicing Python snippet?\n```python\ns = "PYTHON"\nprint(s[::-1], s[4:1:-1])\n```',
    correctText: '`NOHTYP OHT`',
    distractors: [
      { text: '`NOHTYP OHTY`', whyWrong: 'Stop index `1` (`"Y"`) is EXCLUSIVE even when stepping backward! Indices visited are `4 ("O"), 3 ("H"), 2 ("T")` -> `"OHT"`.' },
      { text: '`NOHTYP NOH`', whyWrong: 'Index `4` is `"O"` (0:P, 1:Y, 2:T, 3:H, 4:O, 5:N), not `"N"` (which is index 5).' },
      { text: '`NOHTYP ` (empty second slice)', whyWrong: 'With negative step `-1`, `start (4) > stop (1)` is valid and steps downward `4, 3, 2` -> `"OHT"`.' },
    ],
    explanation: '`s = "PYTHON"` has `0:P, 1:Y, 2:T, 3:H, 4:O, 5:N`.\n• `s[::-1]` reverses the whole string -> `"NOHTYP"`.\n• `s[4:1:-1]` starts at index `4` (`"O"`), steps by `-1`, and stops before index `1` (`"Y"`): indices `4, 3, 2` -> `"OHT"`.',
    conceptSummary: 'Negative step slices run right-to-left (`start > stop`) and still EXCLUDE `stop`.',
    example: '`s == s[::-1]` is the classic one-line Python palindrome check!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Negative-Step Slicing Trace',
  });

  add({
    questionText: 'What happens when you execute `s = "ABC"; print(s[1:100]); print(s[100])` in Python?',
    correctText: 'The first `print` outputs `BC` cleanly, and the second `print` raises `IndexError`!',
    distractors: [
      { text: 'Both statements raise `IndexError`.', whyWrong: 'Python SLICING silently clamps out-of-range bounds without ever raising `IndexError`!' },
      { text: 'The first outputs `BC` and the second outputs an empty string `""`.', whyWrong: 'Direct INDEXING `s[100]` always raises `IndexError: string index out of range`.' },
      { text: 'Both statements output `BC`.', whyWrong: 'Only `s[1:100]` succeeds; `s[100]` fails with `IndexError`.' },
    ],
    explanation: 'Python intentionally makes SLICING forgiving: out-of-bounds slice indices are clamped to `[0, len(s)]` (`"ABC"[1:100]` -> `"BC"`, `"ABC"[50:100]` -> `""`). Direct single-element INDEXING (`s[100]`) is strict and raises `IndexError`.',
    conceptSummary: 'Out-of-bounds slicing clamps safely (no error); out-of-bounds indexing raises `IndexError`.',
    example: '`[10, 20][5:10]` returns `[]`, whereas `[10, 20][5]` raises `IndexError`.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Slicing vs Indexing Bounds',
  });

  add({
    questionText: 'What is the key difference between `str.find(sub)` and `str.index(sub)` when substring `sub` is NOT found?',
    correctText: '`find()` returns `-1`, whereas `index()` raises a `ValueError` exception.',
    distractors: [
      { text: '`find()` returns `None`, whereas `index()` returns `-1`.', whyWrong: '`find()` returns integer `-1`, and `index()` raises `ValueError`.' },
      { text: '`find()` raises `IndexError`, whereas `index()` returns `0`.', whyWrong: 'Neither raises `IndexError` or returns `0` (index `0` means found at the very start!).' },
      { text: '`find()` searches from right to left, whereas `index()` searches from left to right.', whyWrong: 'Both search left to right (`rfind()` and `rindex()` search right to left).' },
    ],
    explanation: 'Both `s.find(sub)` and `s.index(sub)` return the lowest starting index where `sub` appears in `s`. They differ ONLY when `sub` is absent: `s.find("z")` safely returns `-1`, whereas `s.index("z")` raises `ValueError: substring not found`.',
    conceptSummary: 'Substring missing: `str.find()` -> `-1`; `str.index()` -> `ValueError`.',
    example: '`"python".find("java")` returns `-1`; `"python".index("java")` raises `ValueError`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'str.find() vs str.index()',
  });

  add({
    questionText: 'Compare the outputs of `"a-b-c".split("-")` and `"a-b-c".partition("-")` in Python:',
    correctText: '`split("-")` returns `[\'a\', \'b\', \'c\']` (list); `partition("-")` returns `(\'a\', \'-\', \'b-c\')` (3-tuple splitting ONLY on the first occurrence).',
    distractors: [
      { text: 'Both return `[\'a\', \'b\', \'c\']`.', whyWrong: '`partition()` always returns a 3-element TUPLE `(before, sep, after)` splitting only at the FIRST separator.' },
      { text: '`split("-")` returns `(\'a\', \'b\', \'c\')`; `partition("-")` returns `[\'a\', \'-\', \'b\', \'-\', \'c\']`.', whyWrong: '`split()` returns a `list` (dropping the separator); `partition()` returns a 3-tuple (keeping the first separator).' },
      { text: '`partition("-")` removes all hyphens and returns `(\'a\', \'b\', \'c\')`.', whyWrong: '`partition()` explicitly retains the separator as the middle element of the 3-tuple.' },
    ],
    explanation: '`s.split(sep)` splits at ALL occurrences of `sep` (removing `sep`) and returns a `list`. `s.partition(sep)` splits ONLY at the FIRST occurrence of `sep` and always returns a 3-tuple `(head, sep, tail)` (or `(s, "", "")` if `sep` is absent).',
    conceptSummary: '`split()` -> `list` of all parts (drops sep); `partition()` -> 3-tuple `(before, sep, after)` at first sep.',
    example: '`"user@bihar.gov.in".partition("@")` cleanly returns `("user", "@", "bihar.gov.in")`.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'split() vs partition()',
  });

  add({
    questionText: 'What is the exact output of `print("-".join(["2026", "04", "15"]), "  hi  ".strip().upper())`?',
    correctText: '`2026-04-15 HI`',
    distractors: [
      { text: '`2026-04-15- HI`', whyWrong: '`join()` inserts the separator strictly BETWEEN elements, never after the last element.' },
      { text: '`2026-04-15   HI  `', whyWrong: '`.strip()` removes leading and trailing whitespace before `.upper()` capitalizes `"hi"` to `"HI"`.' },
      { text: '`TypeError`', whyWrong: 'All list elements are `str`, so `"-".join(...)` succeeds cleanly (note: joining `int` elements like `[2026, 4]` WOULD raise `TypeError`).' },
    ],
    explanation: '`"-".join(["2026", "04", "15"])` joins string items with `"-"` between them -> `"2026-04-15"`. `"  hi  ".strip()` strips whitespace from both ends -> `"hi"`, and `.upper()` turns it into `"HI"`.',
    conceptSummary: '`sep.join(iterable_of_str)` joins strings with `sep` between them; `.strip()` trims leading/trailing characters.',
    example: '`".".join(["192", "168", "1", "1"])` yields `"192.168.1.1"`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'join() and strip() Methods',
  });

  add({
    questionText: 'What is the exact output of the following Python string method calls?\n```python\ns = "data science"\nprint(s.capitalize(), "|", s.title(), "|", s.replace("a", "A", 1))\n```',
    correctText: '`Data science | Data Science | dAta science`',
    distractors: [
      { text: '`Data Science | Data Science | dAtA science`', whyWrong: '`capitalize()` uppercases ONLY the first character of the whole string (not each word), and `replace("a", "A", 1)` replaces ONLY the first `1` occurrence!' },
      { text: '`Data science | Data science | dAta science`', whyWrong: '`title()` capitalizes the first letter of EVERY word (`"Data Science"`).' },
      { text: '`DATA SCIENCE | Data Science | dAta science`', whyWrong: '`upper()` converts all characters; `capitalize()` uppercases only index 0 and lowercases the rest.' },
    ],
    explanation: '• `s.capitalize()` -> first char uppercase, rest lowercase: `"Data science"`.\n• `s.title()` -> first char of each word uppercase: `"Data Science"`.\n• `s.replace("a", "A", 1)` -> replaces at most `count = 1` occurrence of `"a"`: `"dAta science"`.',
    conceptSummary: '`capitalize()` = first letter of string; `title()` = first letter of every word; `replace(old, new, count)` limits replacements.',
    example: '`"hELLo wORld".capitalize()` -> `"Hello world"`, whereas `.title()` -> `"Hello World"`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'String Case and Replace Methods',
  });

  add({
    questionText: 'Trace the exact output of `append()` vs `extend()` in Python:\n```python\na = [1, 2]\nb = [1, 2]\na.append([3, 4])\nb.extend([3, 4])\nprint(len(a), len(b), a[2], b[2])\n```',
    correctText: '`3 4 [3, 4] 3`',
    distractors: [
      { text: '`4 4 3 3`', whyWrong: '`append([3, 4])` adds `[3, 4]` as ONE nested list element (`a == [1, 2, [3, 4]]`, length 3)!' },
      { text: '`3 3 [3, 4] [3, 4]`', whyWrong: '`extend([3, 4])` unpacks the iterable and appends each element individually (`b == [1, 2, 3, 4]`, length 4).' },
      { text: '`4 3 3 [3, 4]`', whyWrong: 'This reverses `append` (single element) and `extend` (iterable elements).' },
    ],
    explanation: '`a.append([3, 4])` inserts `[3, 4]` as a SINGLE item -> `a = [1, 2, [3, 4]]`, so `len(a) = 3` and `a[2] = [3, 4]`. `b.extend([3, 4])` iterates over `[3, 4]` and appends `3` and `4` separately -> `b = [1, 2, 3, 4]`, so `len(b) = 4` and `b[2] = 3`.',
    conceptSummary: '`list.append(x)` adds `x` as ONE element (len +1); `list.extend(iterable)` adds all elements of `iterable` (len +len(iterable)).',
    example: '`L = [1]; L.extend("AB")` produces `[1, "A", "B"]`, whereas `L.append("AB")` produces `[1, "AB"]`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'list.append() vs list.extend()',
  });

  add({
    questionText: 'What is the exact output of the following Python list removal code?\n```python\nL = [10, 20, 30, 20, 40]\nx = L.pop(1)\ny = L.remove(20)\nprint(x, y, L)\n```',
    correctText: '`20 None [10, 30, 40]`',
    distractors: [
      { text: '`20 20 [10, 30, 40]`', whyWrong: '`list.remove(val)` mutates the list in place and ALWAYS returns `None` (unlike `pop()`, which returns the removed element)!' },
      { text: '`10 None [20, 30, 40]`', whyWrong: 'Indexing is 0-based, so `L.pop(1)` removes index 1 (`20`), NOT index 0 (`10`).' },
      { text: '`20 None [10, 30, 20, 40]`', whyWrong: '`L.pop(1)` removes the FIRST `20`, leaving `[10, 30, 20, 40]`; then `L.remove(20)` removes the remaining `20`, leaving `[10, 30, 40]`!' },
    ],
    explanation: 'Step 1: `L.pop(1)` removes element at index 1 (`20`) and returns `20` into `x`; `L` becomes `[10, 30, 20, 40]`. Step 2: `L.remove(20)` removes the first occurrence of value `20` and returns `None` into `y`; `L` becomes `[10, 30, 40]`. Output: `20 None [10, 30, 40]`.',
    conceptSummary: '`pop(i)` removes & RETURNS element by index (default last); `remove(val)` removes first matching value & returns `None`.',
    example: '`L.remove(999)` raises `ValueError` if `999` is not in `L`; `L.pop(99)` raises `IndexError`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'list.pop() vs list.remove()',
  });

  add({
    questionText: 'What is printed by the following Python sorting snippet?\n```python\na = [3, 1, 2]\nb = a.sort()\nc = sorted([3, 1, 2], reverse=True)\nprint(a, b, c)\n```',
    correctText: '`[1, 2, 3] None [3, 2, 1]`',
    distractors: [
      { text: '`[1, 2, 3] [1, 2, 3] [3, 2, 1]`', whyWrong: '`a.sort()` sorts `a` IN PLACE and returns `None`, NOT the sorted list!' },
      { text: '`[3, 1, 2] [1, 2, 3] [3, 2, 1]`', whyWrong: '`a.sort()` modifies `a` directly and assigns `None` to `b`.' },
      { text: '`[1, 2, 3] None [1, 2, 3]`', whyWrong: '`reverse=True` sorts in descending order `[3, 2, 1]`.' },
    ],
    explanation: '`list.sort()` is a list-only method that sorts the list IN PLACE and returns `None` (just like `append`, `reverse`, `remove`). Built-in `sorted(iterable)` works on ANY iterable (lists, tuples, strings, dicts) and returns a BRAND-NEW sorted `list` without modifying the original.',
    conceptSummary: '`L.sort()` = in-place on list, returns `None`; `sorted(it)` = returns new sorted list, original unchanged.',
    example: '`sorted("cab")` returns `[\'a\', \'b\', \'c\']`, whereas `"cab".sort()` raises `AttributeError`!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'list.sort() vs sorted()',
  });

  add({
    questionText: 'Trace the output of this Python list aliasing vs shallow copy snippet:\n```python\na = [1, [2, 3]]\nb = a.copy()\nb[0] = 99\nb[1].append(4)\nprint(a)\n```',
    correctText: '`[1, [2, 3, 4]]`',
    distractors: [
      { text: '`[1, [2, 3]]`', whyWrong: '`a.copy()` creates a SHALLOW copy: the outer list is new, but the nested inner list `[2, 3]` is STILL SHARED between `a` and `b`!' },
      { text: '`[99, [2, 3, 4]]`', whyWrong: 'Because `b` is a distinct outer list object, `b[0] = 99` changes only `b[0]` and leaves `a[0]` as `1`.' },
      { text: '`[99, [2, 3]]`', whyWrong: 'This gets both shallow-copy behaviors backward!' },
    ],
    explanation: '`b = a.copy()` (equivalent to `a[:]`) duplicates only the top-level list references (shallow copy). Reassigning `b[0] = 99` does not affect `a[0]` (`1`), but mutating the shared nested list `b[1].append(4)` DOES modify `a[1]` -> `[1, [2, 3, 4]]`. Use `copy.deepcopy(a)` for full independence.',
    conceptSummary: 'Shallow copy (`L.copy()`, `L[:]`) copies outer list only (inner mutable objects remain shared); `copy.deepcopy()` copies recursively.',
    example: '`import copy; b = copy.deepcopy(a)` keeps `a` completely unchanged as `[1, [2, 3]]`.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Shallow Copy vs Deep Copy',
  });

  add({
    questionText: 'Trace the output of this famous Python 2D list creation pitfall:\n```python\nm = [[0] * 2] * 3\nm[0][0] = 7\nprint(m)\n```',
    correctText: '`[[7, 0], [7, 0], [7, 0]]`',
    distractors: [
      { text: '`[[7, 0], [0, 0], [0, 0]]`', whyWrong: '`[[0] * 2] * 3` repeats references to the SAME inner list object 3 times! Changing `m[0][0]` mutates all 3 rows!' },
      { text: '`[[7, 7], [0, 0], [0, 0]]`', whyWrong: 'Inside `[0] * 2`, integers are immutable so `m[0][0] = 7` changes column 0 only, NOT column 1.' },
      { text: '`[[7, 7], [7, 7], [7, 7]]`', whyWrong: 'Only column 0 of the shared row is changed to `7`; column 1 remains `0`.' },
    ],
    explanation: 'The `*` repetition operator on a list of lists copies REFERENCES to the same inner list rather than cloning it. All three elements `m[0]`, `m[1]`, `m[2]` point to the identical `[0, 0]` list, so `m[0][0] = 7` turns `m` into `[[7, 0], [7, 0], [7, 0]]`. Safe way: `[[0] * 2 for _ in range(3)]`.',
    conceptSummary: 'Never create 2D matrices with `[[0]*c]*r` (aliases all rows); use `[[0]*c for _ in range(r)]`.',
    example: 'Checking `m[0] is m[1]` returns `True` for `[[0]*2]*3` and `False` for `[[0]*2 for _ in range(3)]`.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'List Repetition Aliasing Pitfall',
  });

  add({
    questionText: 'What is the exact output of the following Python list comprehension?\n```python\nres = [x * x for x in range(1, 6) if x % 2 != 0]\nprint(res)\n```',
    correctText: '`[1, 9, 25]`',
    distractors: [
      { text: '`[1, 4, 9, 16, 25]`', whyWrong: 'The filter `if x % 2 != 0` excludes even numbers `2` and `4`.' },
      { text: '`[4, 16]`', whyWrong: '`x % 2 != 0` keeps ODD numbers (`1, 3, 5`), not even numbers (`2, 4`).' },
      { text: '`[1, 9, 25, 36]`', whyWrong: '`range(1, 6)` excludes `6` (and `6` is even anyway).' },
    ],
    explanation: '`range(1, 6)` produces `1, 2, 3, 4, 5`. Filtering `x % 2 != 0` keeps `1, 3, 5`. Squaring each with `x * x` yields `[1, 9, 25]`.',
    conceptSummary: 'List comprehension `[expr for var in iterable if cond]` filters first, then evaluates `expr`.',
    example: '`[x for x in "BIHAR" if x in "AEIOU"]` yields `[\'I\', \'A\']`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'List Comprehension Trace',
  });

  add({
    questionText: 'What is the exact output of the following Python list slice assignment?\n```python\na = [10, 20, 30, 40]\na[1:3] = [99]\nprint(a)\n```',
    correctText: '`[10, 99, 40]`',
    distractors: [
      { text: '`[10, [99], 40]`', whyWrong: 'Slice assignment replaces the slice `[20, 30]` with the ELEMENTS of the iterable `[99]`, NOT nesting `[99]` as a sublist!' },
      { text: '`[10, 99, 30, 40]`', whyWrong: '`a[1:3]` selects BOTH index 1 (`20`) AND index 2 (`30`), replacing both with `99`.' },
      { text: '`ValueError` (length mismatch)', whyWrong: 'For contiguous slices (step 1), Python allows replacing a slice with an iterable of ANY length (shrinking or growing the list)!' },
    ],
    explanation: 'Contiguous slice assignment `a[1:3] = [99]` removes elements at indices `1` and `2` (`20, 30`) and splices in the elements of `[99]`, shortening the list cleanly to `[10, 99, 40]`.',
    conceptSummary: 'Step-1 list slice assignment can shrink, grow, insert (`a[1:1] = [5]`), or delete (`a[1:3] = []`) elements.',
    example: '`a = [1, 2, 3]; a[1:1] = [8, 9]` inserts without deleting -> `[1, 8, 9, 2, 3]`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'List Slice Assignment',
  });

  add({
    questionText: 'What happens when the following Python tuple code is executed?\n```python\nt = (1, [2, 3], 4)\nt[1].append(5)\nprint(t)\n```',
    correctText: 'Prints `(1, [2, 3, 5], 4)` without any error',
    distractors: [
      { text: 'Raises `TypeError` because tuples are strictly immutable.', whyWrong: 'A tuple’s element REFERENCES cannot be reassigned (`t[1] = ...` raises `TypeError`), but if an element itself is a mutable `list`, mutating that inner list in place IS allowed!' },
      { text: 'Prints `(1, [2, 3], 4, 5)`', whyWrong: '`t[1].append(5)` appends `5` to the inner list `[2, 3]`, NOT to the outer tuple `t`.' },
      { text: 'Raises `AttributeError` because tuples do not have an `append` method.', whyWrong: '`append()` is called on `t[1]` (which is a `list`), NOT on `t` itself!' },
    ],
    explanation: 'Tuple immutability means the tuple’s slots cannot be rebound to different objects (`t[1] = [9]` raises `TypeError`). However, `t[1]` points to a mutable `list` object `[2, 3]`, and calling `t[1].append(5)` mutates that list in place while keeping the same reference inside `t` -> `(1, [2, 3, 5], 4)`.',
    conceptSummary: 'Tuples store immutable object references, but mutable objects (like lists) stored inside a tuple can still be mutated in place.',
    example: 'Because `t = (1, [2, 3])` contains a mutable list, `t` is NOT hashable and CANNOT be used as a dictionary key!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Tuple Mutability Nuance',
  });

  add({
    questionText: 'What is the exact output of this Python extended tuple unpacking snippet?\n```python\na, *b, c = (10, 20, 30, 40, 50)\nprint(a, b, c)\n```',
    correctText: '`10 [20, 30, 40] 50`',
    distractors: [
      { text: '`10 (20, 30, 40) 50`', whyWrong: 'Starred unpacking `*b` ALWAYS produces a `list` (`[20, 30, 40]`), even when unpacking from a `tuple`!' },
      { text: '`10 20 [30, 40, 50]`', whyWrong: '`c` captures the last element `50`, and `*b` captures everything in between (`[20, 30, 40]`).' },
      { text: '`ValueError: too many values to unpack`', whyWrong: 'The `*b` catch-all target specifically absorbs any surplus middle elements without error.' },
    ],
    explanation: 'Extended iterable unpacking (PEP 3132) assigns the first item to `a` (`10`), the last item to `c` (`50`), and collects all remaining middle items into `b` as a `list` (`[20, 30, 40]`).',
    conceptSummary: 'Starred unpacking `a, *b, c = seq` always assigns a `list` to `b` (even if empty `[]`).',
    example: 'Swapping two variables cleanly uses tuple packing/unpacking: `a, b = b, a`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'Tuple Unpacking',
  });

  add({
    questionText: 'Which of the following CANNOT be used as a key in a Python dictionary (`dict`)?',
    correctText: '`[1, 2]` (a `list`)',
    distractors: [
      { text: '`(1, 2)` (a `tuple` of integers)', whyWrong: 'A tuple containing only immutable/hashable elements IS hashable and completely valid as a dictionary key!' },
      { text: `42` + ' (an `int`)', whyWrong: 'Integers are immutable and hashable — valid dictionary keys.' },
      { text: `\"roll_no\"` + ' (a `str`)', whyWrong: 'Strings are immutable and hashable — the most common dictionary keys.' },
    ],
    explanation: 'Python dictionary keys must be HASHABLE (immutable, with a constant hash value). Mutable objects like `list`, `dict`, and `set` are unhashable; attempting `d = {[1, 2]: "x"}` raises `TypeError: unhashable type: \'list\'`. Tuples are valid keys ONLY if all their elements are also immutable.',
    conceptSummary: 'Dictionary keys must be unique and hashable/immutable (`int`, `str`, `tuple` of immutables); `list`/`dict`/`set` raise `TypeError`.',
    example: '`(1, [2])` also fails as a dict key because it contains a mutable list inside!',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Dictionary Key Hashability',
  });

  add({
    questionText: 'What is the output of the following Python dictionary code?\n```python\nd = {"a": 1, "b": 2}\nprint(d.get("b", 0), d.get("c", 99), d.get("c"))\n```',
    correctText: '`2 99 None`',
    distractors: [
      { text: '`2 99 KeyError`', whyWrong: '`dict.get(key)` NEVER raises `KeyError` — when no default is given and the key is absent, it returns `None`!' },
      { text: '`0 99 None`', whyWrong: '`"b"` exists in `d` with value `2`, so the fallback `0` is ignored.' },
      { text: '`2 0 None`', whyWrong: 'The second call passes explicit default `99`, returning `99`.' },
    ],
    explanation: '`d.get(k, default)` returns `d[k]` if `k` exists, otherwise returns `default` (which defaults to `None`). Unlike `d["c"]` (which raises `KeyError`), `d.get("c")` safely returns `None` and does NOT insert `"c"` into `d`.',
    conceptSummary: '`d.get(k, default=None)` safely fetches a key without raising `KeyError` or modifying `d`.',
    example: 'Frequency counter idiom: `freq[ch] = freq.get(ch, 0) + 1`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'dict.get() Method',
  });

  add({
    questionText: 'What is the exact output of the following Python dictionary iteration and update snippet?\n```python\nd = {"x": 10, "y": 20}\nd.update({"y": 25, "z": 30})\nprint(len(d), sum(d.values()), "y" in d, 25 in d)\n```',
    correctText: '`3 65 True False`',
    distractors: [
      { text: '`4 85 True True`', whyWrong: 'Dictionaries cannot have duplicate keys: `"y": 25` OVERWRITES `"y": 20` (so `len == 3`, sum `10+25+30 = 65`), and `in` checks KEYS only (`25 in d` is `False`)!' },
      { text: '`3 65 True True`', whyWrong: 'The membership operator `in` on a dictionary checks ONLY KEYS (`"x"`, `"y"`, `"z"`), NOT values (`25 in d` is `False`)!' },
      { text: '`3 60 True False`', whyWrong: '`"y"` was updated from `20` to `25`, so `10 + 25 + 30 = 65`.' },
    ],
    explanation: '`d.update({"y": 25, "z": 30})` overwrites `"y"` with `25` and adds `"z": 30` -> `d = {"x": 10, "y": 25, "z": 30}`. Thus `len(d) = 3`, `sum(d.values()) = 65`, `"y" in d` is `True` (key exists), and `25 in d` is `False` (since `in` tests keys, not values; you’d need `25 in d.values()`).',
    conceptSummary: '`dict.update()` overwrites existing keys and adds new keys; `x in d` checks KEYS only!',
    example: '`for k in d:` iterates over dictionary KEYS; use `for k, v in d.items():` to iterate over `(key, value)` pairs.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Dictionary Update and Membership',
  });

  add({
    questionText: 'Trace the exact output of this Python frequency-counting dictionary snippet:\n```python\nd = {}\nfor ch in "ABAC":\n    d[ch] = d.get(ch, 0) + 1\nprint(d["A"], len(d))\n```',
    correctText: '`2 3`',
    distractors: [
      { text: '`1 4`', whyWrong: '`"A"` appears twice in `"ABAC"`, so `d["A"]` increments from `1` to `2`, and there are `3` unique keys (`A, B, C`).' },
      { text: '`2 4`', whyWrong: 'There are only 3 distinct characters (`"A"`, `"B"`, `"C"`), so `len(d) == 3`.' },
      { text: '`KeyError`', whyWrong: '`d.get(ch, 0)` safely defaults missing keys to `0` without raising `KeyError`.' },
    ],
    explanation: 'Iteration trace: `ch="A" -> d={"A":1}`; `ch="B" -> d={"A":1,"B":1}`; `ch="A" -> d={"A":2,"B":1}`; `ch="C" -> d={"A":2,"B":1,"C":1}`. Thus `d["A"] == 2` and `len(d) == 3`.',
    conceptSummary: '`d[k] = d.get(k, 0) + 1` is the standard NCERT Class 11 idiom for counting character/word frequencies.',
    example: 'For `"BANANA"`, this produces `{"B": 1, "A": 3, "N": 2}`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Dictionary Frequency Counting Trace',
  });

  add({
    questionText: 'How do you create an EMPTY `set` in Python, and what type does `{}` create?',
    correctText: '`set()` creates an empty `set`; `{}` creates an empty `dict`',
    distractors: [
      { text: '`{}` creates an empty `set`; `dict()` is the only way to create an empty `dict`.', whyWrong: 'In Python syntax, empty braces `{}` ALWAYS create an empty dictionary (`type({}) is dict`)!' },
      { text: '`[]` creates an empty `set`; `{}` creates an empty `tuple`.', whyWrong: '`[]` is an empty `list` and `()` is an empty `tuple`.' },
      { text: '`{,}` creates an empty `set`.', whyWrong: '`{,}` is a `SyntaxError` in Python.' },
    ],
    explanation: 'Because dictionaries predated sets in Python, empty curly braces `{}` create an empty `dict`. Non-empty `{1, 2}` creates a `set`, while an empty set MUST be created with `set()`.',
    conceptSummary: 'Empty literals: `[]` -> list, `()` -> tuple, `{}` -> dict, `set()` -> empty set.',
    example: '`type({})` is `<class \'dict\'>`, whereas `type(set())` is `<class \'set\'>`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Empty Set vs Empty Dict',
  });

  add({
    questionText: 'What is the exact output of the following Python set operations?\n```python\nA = {1, 2, 3, 4}\nB = {3, 4, 5, 6}\nprint(sorted(A & B), sorted(A - B), sorted(A ^ B))\n```',
    correctText: '`[3, 4] [1, 2] [1, 2, 5, 6]`',
    distractors: [
      { text: '`[1, 2, 3, 4, 5, 6] [1, 2] [3, 4]`', whyWrong: '`A & B` is INTERSECTION (`{3, 4}`), not Union (`A | B`), and `A ^ B` is Symmetric Difference (`{1, 2, 5, 6}`).' },
      { text: '`[3, 4] [5, 6] [1, 2, 5, 6]`', whyWrong: '`A - B` contains elements in `A` NOT in `B` (`{1, 2}`), whereas `B - A` is `{5, 6}`.' },
      { text: '`[3, 4] [1, 2] [1, 2, 3, 4, 5, 6]`', whyWrong: '`A ^ B` (symmetric difference) excludes common elements `3, 4`.' },
    ],
    explanation: '• `A & B` (Intersection): common elements -> `{3, 4}`.\n• `A - B` (Difference): in `A` only -> `{1, 2}`.\n• `A ^ B` (Symmetric Difference): in `A` or `B` but NOT both -> `{1, 2, 5, 6}`.',
    conceptSummary: 'Set operators: `|` union, `&` intersection, `-` difference, `^` symmetric difference.',
    example: '`len(set([1, 2, 2, 3, 3, 3]))` equals `3` because sets automatically remove duplicates.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N11,
    priority: 'High',
    conceptTag: 'Python Set Operations Trace',
  });

  add({
    questionText: 'What is the exact output of the following Python snippet using `zip()` and `enumerate()`?\n```python\nnames = ["A", "B", "C"]\nscores = [90, 85]\nprint(list(zip(names, scores)))\n```',
    correctText: "`[('A', 90), ('B', 85)]`",
    distractors: [
      { text: "`[('A', 90), ('B', 85), ('C', None)]`", whyWrong: 'Built-in `zip()` stops at the SHORTEST iterable (dropping `"C"`), without padding with `None` (padding requires `itertools.zip_longest`).' },
      { text: '`ValueError` due to unequal list lengths', whyWrong: 'By default (`strict=False`), `zip()` safely truncates to the shortest sequence without raising an error.' },
      { text: "`[['A', 90], ['B', 85]]`", whyWrong: '`zip()` yields paired `tuple`s, not `list`s.' },
    ],
    explanation: '`zip(iter1, iter2)` pairs corresponding elements into tuples and terminates as soon as the shortest input iterable is exhausted (`len(scores) == 2`). Result: `[(\'A\', 90), (\'B\', 85)]`.',
    conceptSummary: '`zip()` pairs iterables into tuples, stopping at the shortest iterable; `enumerate(it, start=0)` yields `(index, item)` pairs.',
    example: '`dict(zip(["a", "b"], [1, 2]))` cleanly builds `{"a": 1, "b": 2}`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'zip() and enumerate()',
  });

  add({
    questionText: 'What is the output of `print(list(map(lambda x: x + 1, filter(lambda x: x > 2, [1, 2, 3, 4]))))`?',
    correctText: '`[4, 5]`',
    distractors: [
      { text: '`[3, 4, 5]`', whyWrong: '`x > 2` is strictly greater than 2, so `2` is filtered out, leaving `[3, 4]`; adding `1` gives `[4, 5]`.' },
      { text: '`[3, 4]`', whyWrong: 'You forgot `map(lambda x: x + 1, ...)` which adds `1` to each kept element (`3->4, 4->5`).' },
      { text: '`[2, 3, 4, 5]`', whyWrong: '`filter` runs FIRST, dropping `1` and `2` before `map` runs.' },
    ],
    explanation: 'Inner `filter(lambda x: x > 2, [1, 2, 3, 4])` keeps only `3` and `4`. Outer `map(lambda x: x + 1, ...)` transforms `3 -> 4` and `4 -> 5`. `list(...)` materializes `[4, 5]`.',
    conceptSummary: '`filter(pred, it)` selects items where `pred(x)` is truthy; `map(fn, it)` transforms every item with `fn(x)`.',
    example: 'Equivalent list comprehension: `[x + 1 for x in [1, 2, 3, 4] if x > 2]` -> `[4, 5]`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N12,
    priority: 'Medium',
    conceptTag: 'map() and filter() Trace',
  });

  add({
    questionText: 'What is the exact output of `d = {"a": 1, "b": 2}; print(d.pop("a"), d.setdefault("c", 3), d)`?',
    correctText: "`1 3 {'b': 2, 'c': 3}`",
    distractors: [
      { text: "`1 3 {'b': 2}`", whyWrong: 'Unlike `get()`, `d.setdefault("c", 3)` INSERTS `"c": 3` into `d` when `"c"` is missing!' },
      { text: "`None 3 {'b': 2, 'c': 3}`", whyWrong: '`d.pop("a")` removes key `"a"` and RETURNS its value `1`, not `None`.' },
      { text: "`('a', 1) 3 {'b': 2, 'c': 3}`", whyWrong: '`d.pop("a")` returns ONLY the value `1`; `d.popitem()` returns a `(key, value)` tuple.' },
    ],
    explanation: '• `d.pop("a")` deletes `"a"` and returns `1` (`d` becomes `{"b": 2}`).\n• `d.setdefault("c", 3)` sees `"c"` is absent, inserts `"c": 3` into `d`, and returns `3`.\n• Final `d` is `{\'b\': 2, \'c\': 3}`.',
    conceptSummary: '`d.pop(k)` removes & returns value; `d.popitem()` removes & returns last `(k, v)` pair; `d.setdefault(k, v)` inserts `k: v` if missing.',
    example: 'If `"b"` already existed, `d.setdefault("b", 99)` would leave `d["b"] == 2` unchanged and return `2`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N11,
    priority: 'Medium',
    conceptTag: 'dict.pop() and setdefault()',
  });

  // =========================================================================
  // SECTION D: File Handling — NCERT Class 12 (14 Qs: Q65 - Q78)
  // =========================================================================

  add({
    questionText: 'In Python file handling (NCERT Class 12), what happens when you open an ALREADY EXISTING file `"notes.txt"` in `"w"` mode vs `"a"` mode?',
    correctText: '`"w"` mode immediately truncates (erases) all existing content and writes from the start; `"a"` mode preserves existing content and appends new data at the end.',
    distractors: [
      { text: '`"w"` mode raises `FileExistsError` if the file exists; `"a"` mode erases existing content.', whyWrong: 'Raising `FileExistsError` on an existing file is `"x"` (exclusive creation) mode, NOT `"w"` mode; `"a"` never erases.' },
      { text: 'Both `"w"` and `"a"` preserve existing content, differing only in character encoding.', whyWrong: '`"w"` ALWAYS overwrites/truncates an existing file to zero length upon opening!' },
      { text: '`"a"` mode fails with `FileNotFoundError` if the file does not exist.', whyWrong: 'Both `"w"` and `"a"` automatically create a new file if it does not already exist (only `"r"` and `"r+"` require the file to exist).' },
    ],
    explanation: 'Standard text file modes:\n• `"r"`: Read-only (file must exist, else `FileNotFoundError`).\n• `"w"`: Write-only (creates new OR truncates existing file!).\n• `"a"`: Append-only (creates new OR writes at end, keeping existing data).\n• `"x"`: Exclusive create (creates new, fails with `FileExistsError` if it exists).',
    conceptSummary: '`"w"` overwrites/truncates; `"a"` preserves & appends at EOF; `"r"` requires existing file; `"x"` fails if file exists.',
    example: 'Opening a log file with `open("app.log", "a")` safely keeps previous log entries.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'File Open Modes (r, w, a, x)',
  });

  add({
    questionText: 'What is the exact difference between file open modes `"r+"` and `"w+"` in Python?',
    correctText: 'Both allow reading and writing, but `"r+"` requires the file to exist and preserves existing content (pointer at start), whereas `"w+"` creates a new file or truncates an existing file to 0 bytes.',
    distractors: [
      { text: '`"r+"` is read-only and `"w+"` is write-only.', whyWrong: 'The `+` suffix in any mode enables BOTH reading and writing (updating).' },
      { text: '`"r+"` places the file pointer at the end of the file, whereas `"w+"` places it at the start.', whyWrong: 'Placing the file pointer at the end for read/write is `"a+"`, NOT `"r+"`.' },
      { text: '`"r+"` opens binary files, whereas `"w+"` opens text files.', whyWrong: 'Binary mode requires the `"b"` flag (`"rb+"`, `"wb+"`).' },
    ],
    explanation: '• `"r+"`: Read + Write; raises `FileNotFoundError` if missing; does NOT truncate; initial offset = `0`.\n• `"w+"`: Write + Read; creates if missing; TRUNCATES existing content to empty; initial offset = `0`.\n• `"a+"`: Append + Read; creates if missing; preserves content; writes always append at EOF.',
    conceptSummary: '`"r+"` = R/W existing without truncating; `"w+"` = R/W with truncation/creation; `"a+"` = R/W preserving data at EOF.',
    example: 'To update a specific byte range in an existing file without wiping it, open in `"r+"` (or `"rb+"`).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'File Modes r+ vs w+ vs a+',
  });

  add({
    questionText: 'Compare the return types of `f.read()`, `f.readline()`, and `f.readlines()` on a text file object `f`:',
    correctText: '`read()` returns a single `str` (entire remaining file); `readline()` returns a single `str` (one line including `\\n`); `readlines()` returns a `list` of `str` (all remaining lines).',
    distractors: [
      { text: '`read()` returns a `list` of words; `readline()` returns a `tuple`; `readlines()` returns a `dict`.', whyWrong: '`read()` and `readline()` both return `str`, and `readlines()` returns a `list` of line strings.' },
      { text: '`readline()` automatically strips trailing `\\n`, whereas `readlines()` keeps `\\n`.', whyWrong: 'BOTH `readline()` and `readlines()` retain the trailing newline `\\n` on each line!' },
      { text: '`read(10)` reads 10 lines, whereas `readline(10)` reads 10 files.', whyWrong: '`read(10)` reads at most 10 CHARACTERS (in text mode), and `readline(10)` reads at most 10 characters from the current line.' },
    ],
    explanation: '• `f.read()` / `f.read(n)`: returns `str` (entire file or up to `n` characters).\n• `f.readline()`: returns `str` containing the next single line (including trailing `\\n`), or `""` at EOF.\n• `f.readlines()`: returns a `list` of strings where each element is one line (including `\\n`).',
    conceptSummary: '`read()` -> `str`; `readline()` -> `str` (1 line); `readlines()` -> `list[str]` (all lines, keeping `\\n`).',
    example: 'To count total lines in a small text file: `len(f.readlines())`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'read() vs readline() vs readlines()',
  });

  add({
    questionText: 'Does `f.writelines(["Line1", "Line2"])` automatically insert newline (`\\n`) characters between strings in the list?',
    correctText: 'No — it writes `"Line1Line2"` back-to-back unless you explicitly include `\\n` in each string.',
    distractors: [
      { text: 'Yes — `writelines()` always appends `\\n` after every element automatically.', whyWrong: 'A classic exam trap! Neither `write()` nor `writelines()` adds automatic newlines!' },
      { text: 'Yes — it separates strings with a single space `" "`.', whyWrong: '`writelines()` writes each string verbatim with zero added separators.' },
      { text: 'No — `writelines()` only accepts integers, not strings.', whyWrong: '`writelines()` requires an iterable of strings (writing non-strings raises `TypeError`).' },
    ],
    explanation: 'Both `f.write(s)` and `f.writelines(seq)` write strings verbatim without appending `\\n`. To write separate lines, you must pass `["Line1\\n", "Line2\\n"]`.',
    conceptSummary: 'Neither `write()` nor `writelines()` automatically adds `\\n` — include `\\n` explicitly!',
    example: '`f.writelines(["A\\n", "B\\n"])` writes two distinct lines; `f.writelines(["A", "B"])` writes `"AB"`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'write() and writelines()',
  });

  add({
    questionText: 'In Python file handling, what do `f.tell()` and `f.seek(offset, whence)` do?',
    correctText: '`tell()` returns the current integer byte offset of the file pointer from the beginning; `seek(offset, whence)` moves the file pointer to a specified position (`whence`: `0`=start, `1`=current, `2`=end).',
    distractors: [
      { text: '`tell()` prints the entire file to screen; `seek()` searches the file for a substring.', whyWrong: '`seek()` moves the cursor to a byte offset — it does NOT search for text!' },
      { text: '`tell()` returns total line count; `seek(n)` jumps to line number `n`.', whyWrong: 'Both `tell()` and `seek()` work in BYTE offsets, NOT line numbers.' },
      { text: '`seek()` works only in `"w"` mode and fails in `"r"` mode.', whyWrong: '`seek()` works in read, write, and binary modes.' },
    ],
    explanation: '`f.tell()` reports the current file cursor byte offset (starting at `0`). `f.seek(offset, reference_point)` repositions the cursor relative to `0` (beginning of file, default), `1` (current position), or `2` (end of file). Note: in Python 3 TEXT mode, non-zero offsets are only permitted from `0` (use binary mode `"rb"` for relative/end-relative negative seeks like `f.seek(-5, 2)`).',
    conceptSummary: '`tell()` = current byte offset; `seek(offset, whence)` repositions cursor (`0`=BOF, `1`=current, `2`=EOF; non-zero `1`/`2` require binary mode).',
    example: '`f.seek(0)` rewinds a file back to the very beginning so it can be read again.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'File Pointer seek() and tell()',
  });

  add({
    questionText: 'A text file `"exam.txt"` contains `"BIHAR_TRE"`. What is the exact output of the following code?\n```python\nwith open("exam.txt", "r") as f:\n    s1 = f.read(5)\n    pos = f.tell()\n    f.seek(2)\n    s2 = f.read(3)\nprint(s1, pos, s2)\n```',
    correctText: '`BIHAR 5 HAR`',
    distractors: [
      { text: '`BIHAR 4 HAR`', whyWrong: 'After reading 5 ASCII bytes (`B,I,H,A,R` at indices 0..4), the file pointer sits at byte offset `5` (`_`), NOT `4`!' },
      { text: '`BIHAR 5 IHA`', whyWrong: '`f.seek(2)` moves to 0-based byte offset `2` (`H`), so `f.read(3)` reads `"HAR"` (offsets 2, 3, 4), not `"IHA"` (offsets 1, 2, 3).' },
      { text: '`BIHAR_ 6 HAR`', whyWrong: '`f.read(5)` reads exactly 5 characters (`"BIHAR"`), stopping before `"_"`.' },
    ],
    explanation: 'Offsets of `"BIHAR_TRE"`: `0:B, 1:I, 2:H, 3:A, 4:R, 5:_, 6:T, 7:R, 8:E`.\n1. `f.read(5)` reads offsets 0..4 -> `"BIHAR"`, leaving cursor at `5`.\n2. `f.tell()` returns `5`.\n3. `f.seek(2)` jumps to offset `2` (`H`).\n4. `f.read(3)` reads offsets 2, 3, 4 -> `"HAR"`. Output: `BIHAR 5 HAR`.',
    conceptSummary: 'After `f.read(k)` from start on ASCII text, `f.tell()` equals `k`, and `f.seek(i)` positions at 0-based byte `i`.',
    example: 'After `f.read(3)` from offset 2, `f.tell()` returns `2 + 3 = 5`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'seek() and tell() Trace',
  });

  add({
    questionText: 'What is the main advantage of opening files using the `with open("data.txt", "r") as f:` context manager over `f = open("data.txt", "r")`?',
    correctText: 'The file is guaranteed to be automatically closed as soon as the `with` block exits — even if an unhandled runtime exception occurs inside the block.',
    distractors: [
      { text: 'It doubles the disk read/write speed automatically.', whyWrong: 'Context managers ensure deterministic resource cleanup, not faster disk I/O.' },
      { text: 'It automatically converts binary files into CSV files.', whyWrong: '`with` manages opening/closing (`__enter__`/`__exit__`) without changing file formats.' },
      { text: 'It allows writing to a file opened in `"r"` mode.', whyWrong: 'File mode permissions (`"r"` vs `"w"`) are strictly enforced regardless of `with`.' },
    ],
    explanation: 'In NCERT Class 12 File Handling, `with open(...) as f:` invokes the file object’s `__exit__()` method automatically upon leaving the indented suite, flushing buffers and closing the OS file descriptor even when exceptions occur — preventing resource leaks and data corruption.',
    conceptSummary: '`with open(...) as f:` guarantees automatic `f.close()` on normal exit OR exception.',
    example: 'Checking `f.closed` immediately after a `with open(...) as f:` block always returns `True`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'with open() Context Manager',
  });

  add({
    questionText: 'Why does writing `open("C:\\new\\test.txt")` often fail on Windows in Python, and what is the cleanest way to prevent it?',
    correctText: '`\\n` and `\\t` are interpreted as newline and tab escape sequences; prefix the path with `r` (raw string `r"C:\\new\\test.txt"`) or use double backslashes / forward slashes.',
    distractors: [
      { text: 'Python does not support uppercase drive letters like `C:`.', whyWrong: 'Drive letters like `C:` work fine; the bug is unescaped `\\n` and `\\t` inside normal string literals.' },
      { text: 'Python forbids `.txt` extensions in absolute paths.', whyWrong: 'Any extension is permitted; escape sequence interpretation causes the broken path.' },
      { text: 'Windows paths must always be opened in `"rb"` mode.', whyWrong: 'Text mode `"r"` works fine once backslashes are escaped or marked as a raw string `r"..."`.' },
    ],
    explanation: 'In normal Python string literals, `\\n` becomes a newline and `\\t` becomes a tab, corrupting `"C:\\new\\test.txt"`. Using a raw string literal `r"C:\\new\\test.txt"`, escaping backslashes (`"C:\\\\new\\\\test.txt"`), or using forward slashes (`"C:/new/test.txt"`) fixes it cleanly.',
    conceptSummary: 'Use raw strings `r"C:\\path\\file.txt"` or forward slashes to prevent `\\n`/`\\t` escape bugs in Windows file paths.',
    example: '`len(r"\\n")` is `2` (literal backslash + `n`), whereas `len("\\n")` is `1` (newline character).',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_N12,
    priority: 'Medium',
    conceptTag: 'Raw Strings and File Paths',
  });

  add({
    questionText: 'In Python’s `pickle` module (NCERT Class 12), what do "Pickling" (`pickle.dump()`) and "Unpickling" (`pickle.load()`) perform, and which file modes MUST be used?',
    correctText: '`pickle.dump(obj, file)` serializes a Python object into a byte stream in a binary file (`"wb"`/`"ab"`), and `pickle.load(file)` deserializes the byte stream back into a Python object (`"rb"`).',
    distractors: [
      { text: '`pickle.dump()` writes human-readable CSV rows in `"w"` mode, and `pickle.load()` reads lines in `"r"` mode.', whyWrong: '`pickle` writes a binary byte stream and MUST use binary modes (`"wb"`, `"rb"`, `"ab"`) — text modes raise `TypeError`!' },
      { text: '`pickle.load()` writes objects to disk, and `pickle.dump()` deletes them from disk.', whyWrong: 'This reverses their roles: `dump()` writes (serializes), `load()` reads (deserializes).' },
      { text: '`pickle` can only store plain strings, never lists or dictionaries.', whyWrong: '`pickle` preserves full Python structures — lists, dictionaries, tuples, sets, and custom class instances!' },
    ],
    explanation: 'Serialization (Pickling) converts Python objects (dicts, lists, records) into a binary byte stream via `pickle.dump(data, file_obj)` (opened in `"wb"` or `"ab"`). Deserialization (Unpickling) reconstructs the exact Python object via `pickle.load(file_obj)` (opened in `"rb"`).',
    conceptSummary: 'Pickling = `pickle.dump(obj, f)` (`"wb"`/`"ab"`); Unpickling = `pickle.load(f)` (`"rb"`).',
    example: '`with open("students.dat", "wb") as f: pickle.dump({"roll": 1, "name": "Ravi"}, f)` saves a dict directly.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Binary Files and pickle Module',
  });

  add({
    questionText: 'When reading an unknown number of pickled records from a binary file using a `while True:` loop with `pickle.load(f)`, which exception signals that End-Of-File (EOF) has been reached?',
    correctText: '`EOFError`',
    distractors: [
      { text: '`StopIteration`', whyWrong: '`StopIteration` is raised by iterators like `next(it)`, whereas `pickle.load()` raises `EOFError` at end of file.' },
      { text: '`FileNotFoundError`', whyWrong: '`FileNotFoundError` occurs when opening a missing file, not when finishing reading an open file.' },
      { text: '`pickle.load()` simply returns `None` at EOF without raising any exception.', whyWrong: 'Unlike `readline()` (which returns `""`), `pickle.load()` raises `EOFError` when no more data remains (since `None` itself is a valid pickled object!).' },
    ],
    explanation: 'Because `None` or `""` could legitimately have been pickled into the file, `pickle.load(f)` signals end-of-file by raising `EOFError`. NCERT Class 12 standard pattern wraps the `while True:` loop in `try: ... except EOFError: break`.',
    conceptSummary: 'Reading multiple records with `pickle.load(f)`: loop inside `try:` and stop cleanly on `except EOFError:`.',
    example: '`try:\n    while True: rec = pickle.load(f)\nexcept EOFError: pass` reads all binary records safely.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'pickle.load() EOFError Pattern',
  });

  add({
    questionText: 'When reading a CSV file using Python’s `csv.reader(f)`, what data type is yielded for EVERY row (even if a column contains numeric values like `95`)?',
    correctText: 'A `list` of strings (`list[str]`), e.g. `[\'101\', \'Riya\', \'95\']`',
    distractors: [
      { text: 'A `list` with automatic `int`/`float` conversion, e.g. `[101, \'Riya\', 95]`', whyWrong: '`csv.reader()` ALWAYS parses every field as a `str` — you must explicitly call `int()` or `float()` on numeric fields!' },
      { text: 'A `dict` mapping column headers to values', whyWrong: 'Returning a `dict` per row is `csv.DictReader()`, NOT `csv.reader()`.' },
      { text: 'A single comma-separated string per row', whyWrong: 'Splitting each line on the delimiter into a `list` of string fields is the entire job of `csv.reader()`.' },
    ],
    explanation: 'In Python’s `csv` module (NCERT Class 12), `csv.reader(file_obj)` returns a reader iterator where each iteration yields one row as a `list` of `str` elements (splitting on `,` by default, or a custom `delimiter`).',
    conceptSummary: '`csv.reader(f)` yields each row as a `list` of `str`; convert numeric columns manually with `int()`/`float()`.',
    example: 'To sum marks in column index 2: `total += int(row[2])`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'csv.reader() Output Type',
  });

  add({
    questionText: 'When writing a CSV file on Windows using `csv.writer`, why does NCERT Class 12 recommend `open("data.csv", "w", newline="")`?',
    correctText: 'To suppress Python’s automatic newline translation (`\\n -> \\r\\n`) so `csv.writer`’s own `\\r\\n` terminator does NOT create an extra blank line after every row.',
    distractors: [
      { text: 'Because `csv.writer` raises `SyntaxError` without `newline=""`.', whyWrong: 'Omitting `newline=""` does not raise a syntax error — it silently inserts blank empty lines between every CSV row on Windows!' },
      { text: 'To join all CSV rows onto a single long line with no line breaks.', whyWrong: '`csv.writer` STILL writes its own row terminator (`lineterminator="\\r\\n"`), so rows stay properly separated without double spacing.' },
      { text: 'Because `newline=""` opens the file in binary mode.', whyWrong: 'CSV files are text files (`"w"`/`"r"`), not binary files.' },
    ],
    explanation: '`csv.writer` writes `\\r\\n` at the end of each row by default. On Windows, Python’s text mode translates `\\n` to `\\r\\n`, turning `\\r\\n` into `\\r\\r\\n` (an extra blank line between every record!). Passing `newline=""` disables duplicate translation.',
    conceptSummary: 'Always pass `newline=""` in `open(..., "w", newline="")` for `csv.writer` to prevent extra blank rows on Windows.',
    example: '`with open("marks.csv", "w", newline="") as f: w = csv.writer(f); w.writerow(["Roll", "Marks"])`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'csv.writer newline="" Parameter',
  });

  add({
    questionText: 'Which two methods of a `csv.writer` object write (a) a single row and (b) multiple rows at once?',
    correctText: '(a) `writerow(row_list)` and (b) `writerows(list_of_row_lists)`',
    distractors: [
      { text: '(a) `write(row)` and (b) `writelines(rows)`', whyWrong: '`write()` and `writelines()` are plain file-object methods, NOT `csv.writer` methods.' },
      { text: '(a) `dump(row)` and (b) `dumpall(rows)`', whyWrong: '`dump()` belongs to `pickle`/`json`, not `csv.writer`.' },
      { text: '(a) `addrow(row)` and (b) `addrows(rows)`', whyWrong: 'No `addrow`/`addrows` methods exist on `csv.writer`.' },
    ],
    explanation: 'A `csv.writer` object provides `writerow(seq)` to write a single 1D sequence (list/tuple) as one delimited row, and `writerows(nested_seq)` to write a 2D sequence (list of lists/tuples) as multiple rows in one call.',
    conceptSummary: '`csv.writer`: `writerow(1D_seq)` for 1 row; `writerows(2D_seq)` for multiple rows.',
    example: '`writer.writerows([[1, "Aman"], [2, "Priya"]])` writes two CSV lines at once.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'csv.writer Methods',
  });

  add({
    questionText: 'What is the role of `f.flush()` in Python file handling?',
    correctText: 'It forces any buffered output data still held in memory to be immediately written to the physical file on disk WITHOUT closing the file.',
    distractors: [
      { text: 'It deletes all data inside the file and resets its size to 0 bytes.', whyWrong: 'Truncating a file is `f.truncate(0)`, NOT `f.flush()`!' },
      { text: 'It closes the file permanently so no further writes are possible.', whyWrong: '`f.close()` flushes AND closes; `f.flush()` only flushes buffers while keeping the file open.' },
      { text: 'It moves the file pointer back to byte offset 0.', whyWrong: 'Rewinding to offset 0 is `f.seek(0)`, not `f.flush()`.' },
    ],
    explanation: 'For performance, Python buffers `write()` calls in RAM before committing blocks to disk. Calling `f.flush()` immediately pushes buffered data out to the OS/disk while keeping the file open for subsequent operations (automatically called by `f.close()` too).',
    conceptSummary: '`f.flush()` commits RAM write-buffers to disk immediately while keeping `f` open.',
    example: 'Long-running sensor loggers call `f.flush()` after writing critical readings so data survives power loss.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'Medium',
    conceptTag: 'File Buffer flush()',
  });

  // =========================================================================
  // SECTION E: Exception Handling — NCERT Class 12 (10 Qs: Q79 - Q88)
  // =========================================================================

  add({
    questionText: 'What is the fundamental distinction between a Syntax Error and a Runtime Exception in Python (NCERT Class 12)?',
    correctText: 'A Syntax Error violates Python grammar and prevents the program from running at all (detected during parsing), whereas an Exception occurs during runtime execution of syntactically valid code and can be caught with `try...except`.',
    distractors: [
      { text: 'Syntax Errors can be caught with `try...except`, whereas Runtime Exceptions cannot.', whyWrong: 'A `SyntaxError` in the same script stops compilation BEFORE any `try` block ever executes, so it cannot be caught by `try...except` around it!' },
      { text: 'Runtime Exceptions only happen in Script mode, never in Interactive mode.', whyWrong: 'Exceptions like `ZeroDivisionError` occur in both Interactive and Script modes.' },
      { text: 'Syntax Errors occur only when importing external modules.', whyWrong: 'Any grammar mistake (missing colon `:`, mismatched parenthesis, bad indentation) causes a Syntax Error.' },
    ],
    explanation: 'Python first parses source code into bytecode; grammar violations (like `if x == 5` missing `:`) raise `SyntaxError` before execution begins. Syntactically valid code that hits an error at runtime (like `10 / 0` or opening a missing file) raises an Exception that can be intercepted and handled via `try...except`.',
    conceptSummary: 'Syntax Error = parse-time grammar error (cannot run); Exception = runtime error (catchable via `try...except`).',
    example: '`print(1 / 0)` is syntactically valid (runs and raises `ZeroDivisionError`); `print(1 / )` is a `SyntaxError`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Syntax Error vs Exception',
  });

  add({
    questionText: 'In a complete Python `try ... except ... else ... finally` construct, when do the `else` block and the `finally` block execute?',
    correctText: 'The `else` block executes ONLY if NO exception was raised in `try`; the `finally` block ALWAYS executes regardless of whether an exception occurred or was handled.',
    distractors: [
      { text: 'The `else` block runs when an exception IS raised; `finally` runs only if no exception occurred.', whyWrong: 'This completely reverses `else` and `finally`!' },
      { text: 'Both `else` and `finally` execute ONLY when no exception occurs.', whyWrong: '`finally` ALWAYS executes (even after an uncaught exception or a `return` statement), making it ideal for cleanup.' },
      { text: '`finally` is skipped if an `except` block catches the exception.', whyWrong: '`finally` executes whether `try` succeeded, `except` caught an error, or an unhandled error propagates out.' },
    ],
    explanation: 'Execution contract (NCERT Class 12):\n• `try`: risky code.\n• `except`: runs iff matching exception occurs in `try`.\n• `else`: runs iff `try` finishes with NO exception.\n• `finally`: ALWAYS runs (cleanup of files, DB connections, locks).',
    conceptSummary: '`else` = no-exception path; `finally` = always-executed cleanup block.',
    example: 'Place `conn.close()` in `finally:` so database connections are always released even if a query fails.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'try-except-else-finally Flow',
  });

  add({
    questionText: 'Trace the exact output of the following Python exception-handling code:\n```python\nfor val in [2, 0]:\n    try:\n        r = 10 // val\n    except ZeroDivisionError:\n        print("E", end="")\n    else:\n        print(r, end="")\n    finally:\n        print("F", end="")\n```',
    correctText: '`5FEF`',
    distractors: [
      { text: '`5F5F`', whyWrong: 'For `val = 0`, `10 // 0` raises `ZeroDivisionError`, printing `E` (NOT `5`), skipping `else`, and running `finally` (`F`).' },
      { text: '`5EF`', whyWrong: '`finally` runs on EVERY iteration (`val = 2` prints `5` then `F`; `val = 0` prints `E` then `F`) -> `5FEF`!' },
      { text: '`5FE5F`', whyWrong: 'When `val = 0` raises an exception, `else` is skipped, so `5` is not printed a second time.' },
    ],
    explanation: '• Iteration 1 (`val = 2`): `r = 5` (no error) -> `except` skipped -> `else` prints `5` -> `finally` prints `F` => `5F`.\n• Iteration 2 (`val = 0`): `10 // 0` raises `ZeroDivisionError` -> `except` prints `E` -> `else` skipped -> `finally` prints `F` => `EF`.\nCombined output: `5FEF`.',
    conceptSummary: 'No error -> `try -> else -> finally`; Matching error -> `try -> except -> finally`.',
    example: 'Notice `finally` printed `F` in BOTH the success iteration and the error iteration.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Exception Flow Trace',
  });

  add({
    questionText: 'What is the exact output of this subtle Python `return` + `finally` snippet?\n```python\ndef test():\n    try:\n        return 10\n    finally:\n        print("Cleanup", end=" ")\n\nprint(test())\n```',
    correctText: '`Cleanup 10`',
    distractors: [
      { text: '`10` only (`Cleanup` is never printed)', whyWrong: '`finally` ALWAYS executes BEFORE the function actually returns `10` to the caller!' },
      { text: '`10 Cleanup`', whyWrong: '`finally` finishes executing BEFORE `test()` returns `10` to the outer `print(test())`, so `Cleanup ` prints FIRST, then `10`!' },
      { text: '`Cleanup None`', whyWrong: 'Because `finally` has no `return` of its own, the pending `return 10` from `try` is preserved and returned.' },
    ],
    explanation: 'When `return 10` is reached inside `try`, Python suspends returning, executes the `finally` block (`print("Cleanup", end=" ")`), and THEN returns `10` to `print(test())`. Thus output is `Cleanup 10`.',
    conceptSummary: '`finally` ALWAYS executes before a `try`/`except` `return` completes.',
    example: 'Note: if `finally` itself contained `return 20`, it would override the pending `return 10`!',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_N12,
    priority: 'Medium',
    conceptTag: 'finally with return Trace',
  });

  add({
    questionText: 'Which Python statements allow a programmer to (a) explicitly trigger a specific exception manually and (b) test a debugging condition that raises `AssertionError` if false?',
    correctText: '(a) `raise` and (b) `assert`',
    distractors: [
      { text: '(a) `throw` and (b) `check`', whyWrong: '`throw` is Java/C++/JS syntax; Python uses `raise` and `assert`.' },
      { text: '(a) `except` and (b) `verify`', whyWrong: '`except` catches exceptions rather than triggering them, and `verify` is not a Python keyword.' },
      { text: '(a) `error` and (b) `assert`', whyWrong: '`error` is not a Python keyword; Python uses `raise ValueError("msg")`.' },
    ],
    explanation: 'NCERT Class 12 Chapter 1 covers two mechanisms for triggering exceptions deliberately:\n1. `raise ExceptionType("message")` manually throws any exception.\n2. `assert condition, "message"` evaluates `condition` and raises `AssertionError("message")` if `condition` is `False`.',
    conceptSummary: '`raise` manually triggers any exception; `assert cond, msg` raises `AssertionError` if `cond` is falsy.',
    example: '`if age < 0: raise ValueError("Age cannot be negative")` and `assert denominator != 0, "Zero divisor"`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'raise and assert Statements',
  });

  add({
    questionText: 'Match the following three Python expressions with the exact built-in exceptions they raise:\n(1) `10 / 0`, (2) `[1, 2][5]`, (3) `{"a": 1}["b"]`',
    correctText: '(1) `ZeroDivisionError`, (2) `IndexError`, (3) `KeyError`',
    distractors: [
      { text: '(1) `ArithmeticError`, (2) `KeyError`, (3) `IndexError`', whyWrong: 'List index out of bounds raises `IndexError` (not `KeyError`), and missing dictionary key raises `KeyError` (not `IndexError`).' },
      { text: '(1) `ValueError`, (2) `IndexError`, (3) `NameError`', whyWrong: 'Dividing by zero raises `ZeroDivisionError`, and missing dict key raises `KeyError`.' },
      { text: '(1) `ZeroDivisionError`, (2) `ValueError`, (3) `AttributeError`', whyWrong: 'Out-of-range sequence index raises `IndexError`; missing dict key raises `KeyError`.' },
    ],
    explanation: '• `10 / 0` -> `ZeroDivisionError`.\n• `[1, 2][5]` -> `IndexError` (sequence subscript out of range).\n• `{"a": 1}["b"]` -> `KeyError` (mapping key not found). (Both `IndexError` and `KeyError` inherit from `LookupError`.)',
    conceptSummary: 'Division by 0 -> `ZeroDivisionError`; bad list/str index -> `IndexError`; missing dict key -> `KeyError`.',
    example: 'Both `10 % 0` and `10 // 0` also raise `ZeroDivisionError`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Built-in Exceptions Mapping',
  });

  add({
    questionText: 'What exact built-in exceptions are raised by (1) `"5" + 3`, (2) `int("abc")`, and (3) `print(undeclared_var)` respectively?',
    correctText: '(1) `TypeError`, (2) `ValueError`, (3) `NameError`',
    distractors: [
      { text: '(1) `ValueError`, (2) `TypeError`, (3) `NameError`', whyWrong: 'Adding incompatible types (`str + int`) is `TypeError`; passing the RIGHT type (`str`) with an invalid value (`"abc"`) to `int()` is `ValueError`!' },
      { text: '(1) `TypeError`, (2) `SyntaxError`, (3) `KeyError`', whyWrong: '`int("abc")` is a runtime `ValueError`, and referencing an undefined identifier is `NameError`.' },
      { text: '(1) `SyntaxError`, (2) `ValueError`, (3) `AttributeError`', whyWrong: '`"5" + 3` is syntactically valid and raises `TypeError` at runtime; undefined variable is `NameError`.' },
    ],
    explanation: '• `TypeError`: operation applied to an object of inappropriate TYPE (`"5" + 3`, `len(42)`).\n• `ValueError`: function receives an argument of the RIGHT type (`str`) but inappropriate VALUE (`int("abc")`, `math.sqrt(-1)`).\n• `NameError`: local or global identifier is not defined.',
    conceptSummary: 'Wrong type -> `TypeError`; right type + invalid value -> `ValueError`; undefined identifier -> `NameError`.',
    example: '`int([1, 2])` raises `TypeError` (wrong type), whereas `int("hello")` raises `ValueError` (bad string value)!',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'TypeError vs ValueError vs NameError',
  });

  add({
    questionText: 'When a `try` block has multiple `except` clauses, why must a specific handler like `except ZeroDivisionError:` be placed BEFORE a general handler like `except Exception:`?',
    correctText: 'Python checks `except` clauses top-to-bottom and executes ONLY the FIRST matching handler; if `except Exception:` comes first, it catches every subclass exception and the specific `ZeroDivisionError` handler becomes unreachable.',
    distractors: [
      { text: 'Python executes ALL matching `except` blocks in bottom-up order.', whyWrong: 'Python executes AT MOST ONE `except` block — the first one whose type matches the raised exception (or a superclass of it).' },
      { text: 'Placing `except Exception:` first causes a `SyntaxError`.', whyWrong: 'A bare `except:` must be last (otherwise `SyntaxError`), whereas `except Exception:` first is legal syntax that silently shadows all later handlers!' },
      { text: '`ZeroDivisionError` does not inherit from `Exception`.', whyWrong: '`ZeroDivisionError -> ArithmeticError -> Exception -> BaseException`.' },
    ],
    explanation: 'Because `ZeroDivisionError` is a subclass of `Exception`, `except Exception:` matches it too. Python scans handlers from top to bottom and stops at the first match, so more specific exceptions MUST appear above more general parent exceptions (and a bare `except:` must always be last).',
    conceptSummary: 'Order `except` blocks from MOST SPECIFIC to MOST GENERAL; bare `except:` must be last.',
    example: 'Write `except ZeroDivisionError:` -> `except ValueError:` -> `except Exception:` in that order.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Multiple except Block Ordering',
  });

  add({
    questionText: 'Which is the CORRECT Python 3 syntax to catch BOTH `ValueError` and `TypeError` in a single `except` clause and bind the exception object to variable `e`?',
    correctText: '`except (ValueError, TypeError) as e:`',
    distractors: [
      { text: '`except ValueError, TypeError as e:`', whyWrong: 'Multiple exception types MUST be enclosed in a parenthesized tuple `(ValueError, TypeError)`!' },
      { text: '`except [ValueError, TypeError] as e:`', whyWrong: 'Square brackets (a `list`) are invalid in an `except` clause; Python requires a `tuple`.' },
      { text: '`except ValueError or TypeError as e:`', whyWrong: '`ValueError or TypeError` short-circuits to ONLY `ValueError`, completely failing to catch `TypeError`!' },
    ],
    explanation: 'To handle multiple exception types with one block, group them as a tuple: `except (ValueError, TypeError) as e:`. Writing `ValueError or TypeError` is a notorious bug because Python evaluates the boolean expression first (`ValueError` is truthy -> only `ValueError` is caught!).',
    conceptSummary: 'Catch multiple exceptions with a TUPLE: `except (Exc1, Exc2) as e:`.',
    example: '`except (FileNotFoundError, PermissionError) as err: print(err)` handles both I/O errors cleanly.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Catching Multiple Exceptions',
  });

  add({
    questionText: 'Which built-in Python exceptions are raised by (1) `open("missing_file.txt", "r")`, (2) `"hello".append("!")`, and (3) `import nonexistent_mod` respectively?',
    correctText: '(1) `FileNotFoundError`, (2) `AttributeError`, (3) `ModuleNotFoundError` (subclass of `ImportError`)',
    distractors: [
      { text: '(1) `EOFError`, (2) `TypeError`, (3) `NameError`', whyWrong: 'Missing file raises `FileNotFoundError` (not `EOFError`); nonexistent method on `str` raises `AttributeError`; missing module raises `ModuleNotFoundError`/`ImportError`.' },
      { text: '(1) `KeyError`, (2) `IndexError`, (3) `SyntaxError`', whyWrong: 'None of these match file opening, attribute lookup, or module import.' },
      { text: '(1) `FileNotFoundError`, (2) `ValueError`, (3) `TypeError`', whyWrong: 'Calling a method that does not exist on an object (`str.append`) always raises `AttributeError`.' },
    ],
    explanation: '• Opening a nonexistent file in `"r"` mode -> `FileNotFoundError` (subclass of `OSError`).\n• Accessing a nonexistent attribute/method (`"hello".append`) -> `AttributeError`.\n• Importing a nonexistent module -> `ModuleNotFoundError` (subclass of `ImportError`).',
    conceptSummary: 'Missing file -> `FileNotFoundError`; missing method/attribute -> `AttributeError`; missing module -> `ModuleNotFoundError`/`ImportError`.',
    example: 'Checking `isinstance(FileNotFoundError(), OSError)` is `True`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'FileNotFoundError, AttributeError, ImportError',
  });

  // =========================================================================
  // SECTION F: Python-MySQL Connectivity — NCERT Class 12 (12 Qs: Q89 - Q100)
  // =========================================================================

  add({
    questionText: 'In NCERT Class 12 Python-MySQL connectivity, which module and function are used to establish a connection to a MySQL database server?',
    correctText: '`import mysql.connector` and `mysql.connector.connect(host=..., user=..., password=..., database=...)`',
    distractors: [
      { text: '`import sql.mysql` and `sql.mysql.open(...)`', whyWrong: 'No standard `sql.mysql.open()` library exists in the NCERT curriculum.' },
      { text: '`import mysql.cursor` and `mysql.cursor.login(...)`', whyWrong: 'A cursor is created FROM an existing connection object (`conn.cursor()`), not used to open the connection.' },
      { text: '`import database` and `database.start_mysql(...)`', whyWrong: 'Standard MySQL Python driver used in NCERT/CBSE Class 12 is `mysql.connector`.' },
    ],
    explanation: 'To connect Python with MySQL, install `mysql-connector-python`, import `mysql.connector`, and call `conn = mysql.connector.connect(host="localhost", user="root", password="...", database="school")`, which returns a `MySQLConnection` object.',
    conceptSummary: 'Connect via `conn = mysql.connector.connect(host, user, password, database)`.',
    example: 'If `database` is omitted, you connect to the MySQL server and can run `CREATE DATABASE` or `USE dbname`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'MySQL Connector Connection',
  });

  add({
    questionText: 'After calling `conn = mysql.connector.connect(...)`, which method verifies whether the Python-MySQL connection is currently active and open?',
    correctText: '`conn.is_connected()`',
    distractors: [
      { text: '`conn.status()`', whyWrong: '`MySQLConnection` uses `is_connected()`, which returns `True` or `False`.' },
      { text: '`conn.check()`', whyWrong: '`check()` is not a method on `mysql.connector` connection objects.' },
      { text: '`conn.alive()`', whyWrong: 'The exact method name in `mysql.connector` is `is_connected()`.' },
    ],
    explanation: '`conn.is_connected()` returns a boolean (`True` if the connection to the MySQL server is alive, `False` if closed or dropped).',
    conceptSummary: '`conn.is_connected()` returns `True` if the MySQL connection is active.',
    example: '`if conn.is_connected(): print("Successfully connected to MySQL")`',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'is_connected() Verification',
  });

  add({
    questionText: 'In Python-MySQL database programming, what is the role of the `cursor` object created by `cur = conn.cursor()`?',
    correctText: 'It serves as a control structure / temporary memory work-area to execute SQL queries via `execute()` and traverse/fetch rows from the returned result set.',
    distractors: [
      { text: 'It moves the mouse pointer on screen to click MySQL Workbench buttons.', whyWrong: 'A database cursor is a programmatic SQL execution/result-set handle, unrelated to GUI mouse cursors.' },
      { text: 'It permanently encrypts the MySQL user password on disk.', whyWrong: 'Cursors execute SQL statements and fetch rows, not password encryption.' },
      { text: 'It automatically commits every SQL query without needing `conn.commit()`.', whyWrong: '`commit()` is called on the CONNECTION object (`conn.commit()`), not automatically by `cursor()`.' },
    ],
    explanation: 'A database cursor (`cur = conn.cursor()`) acts as a workspace/pointer over the query’s result set. You pass SQL strings to `cur.execute(sql)` and pull records out one-by-one or in batches using `fetchone()`, `fetchmany()`, or `fetchall()`.',
    conceptSummary: '`cur = conn.cursor()` executes SQL statements and retrieves rows from the query result set.',
    example: '`cur = conn.cursor(); cur.execute("SELECT * FROM student"); rows = cur.fetchall()`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'MySQL Cursor Role',
  });

  add({
    questionText: 'Why should parameterized queries like `cur.execute("SELECT * FROM users WHERE name = %s", (uname,))` be used instead of string formatting `f"SELECT * FROM users WHERE name = \'{uname}\'"`?',
    correctText: 'Parameterized queries separate SQL code from data values, preventing SQL Injection attacks and automatically handling quotes/escaping safely.',
    distractors: [
      { text: 'Because Python f-strings cannot contain SQL keywords like `SELECT`.', whyWrong: 'f-strings can build any string, which is precisely why unsanitized f-strings create dangerous SQL Injection vulnerabilities!' },
      { text: 'Because `cur.execute()` only accepts `SELECT` queries when `%s` is present.', whyWrong: '`%s` parameterized placeholders work for `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.' },
      { text: 'Because `%s` can only substitute integer values, never strings.', whyWrong: 'In `mysql.connector`, `%s` is the universal placeholder for ALL data types (strings, ints, floats, dates)!' },
    ],
    explanation: 'Passing parameters as a tuple `(uname,)` to `cur.execute(sql, params)` lets the MySQL driver safely escape and bind values separately from the SQL statement, completely blocking SQL Injection (e.g., `uname = "\' OR \'1\'=\'1"`). Note: pass a 1-tuple `(uname,)` with a trailing comma!',
    conceptSummary: 'Always use parameterized `cur.execute(sql, (val1, val2))` with `%s` placeholders to prevent SQL Injection.',
    example: '`cur.execute("INSERT INTO emp VALUES (%s, %s)", (101, "Kiran"))`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Parameterized Queries & SQL Injection',
  });

  add({
    questionText: 'What does `cur.fetchone()` return after executing a `SELECT` query, and what does it return once all rows have already been fetched?',
    correctText: 'Returns the next single row as a `tuple`; returns `None` when no more rows remain.',
    distractors: [
      { text: 'Returns a `list` of one row; raises `EOFError` when no rows remain.', whyWrong: '`fetchone()` returns a single `tuple` (not a list) and returns `None` (no error!) when exhausted.' },
      { text: 'Returns a `dict`; returns `{}` when no rows remain.', whyWrong: 'Standard cursor `fetchone()` returns a `tuple` and `None` at the end (unless `cursor(dictionary=True)` is explicitly specified).' },
      { text: 'Always re-returns the very first row of the table on every call.', whyWrong: '`fetchone()` advances the internal cursor forward one row on each call.' },
    ],
    explanation: 'Each call to `cur.fetchone()` fetches the next unread row from the result set as a `tuple` (e.g. `(101, "Amit", 92)`) and advances the cursor by 1. Once all rows have been read, `fetchone()` returns `None`.',
    conceptSummary: '`fetchone()` -> next single row as `tuple`, or `None` when exhausted.',
    example: '`while (row := cur.fetchone()) is not None: print(row)` loops through rows one at a time.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'cursor.fetchone()',
  });

  add({
    questionText: 'What data structure does `cur.fetchall()` return after a `SELECT` query returning 3 matching rows (and what if 0 rows match)?',
    correctText: 'A `list` of 3 `tuple`s (one tuple per row); an empty `list` `[]` if 0 rows match.',
    distractors: [
      { text: 'A `tuple` of 3 `list`s; `None` if 0 rows match.', whyWrong: '`fetchall()` returns a `list` of `tuple`s (never `None` — an empty result set gives `[]`).' },
      { text: 'A single giant flat `tuple` combining all columns of all rows.', whyWrong: 'Each row is its own separate `tuple` inside the outer `list`.' },
      { text: 'A `dict` keyed by primary key; raises `KeyError` if 0 rows match.', whyWrong: '`fetchall()` returns `list[tuple]` and returns `[]` cleanly when empty.' },
    ],
    explanation: '`cur.fetchall()` retrieves all remaining unread rows from the cursor’s result set as a `list` of `tuple`s: `[(r1c1, r1c2), (r2c1, r2c2), ...]`. If no rows remain or the query matched nothing, it returns `[]`.',
    conceptSummary: '`fetchall()` -> `list` of `tuple`s for all remaining rows (or `[]` if none).',
    example: 'If 1 row matched, `fetchall()` returns `[(101, "Neha")]` (a list containing 1 tuple!).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'cursor.fetchall()',
  });

  add({
    questionText: 'A `SELECT` query matches exactly 5 rows in MySQL. Trace how many rows are returned by each of the following three consecutive calls:\n```python\nr1 = cur.fetchone()\nr2 = cur.fetchmany(2)\nr3 = cur.fetchall()\n```',
    correctText: '`r1` gets row 1 (a single `tuple`); `r2` gets rows 2 & 3 (a `list` of 2 tuples); `r3` gets rows 4 & 5 (a `list` of 2 remaining tuples).',
    distractors: [
      { text: '`r1` gets row 1; `r2` gets rows 1 & 2; `r3` gets all 5 rows.', whyWrong: 'The cursor does NOT reset between fetch calls! Each fetch advances the cursor forward, so `fetchall()` only returns the REMAINING unread rows (rows 4 & 5)!' },
      { text: '`r1` gets row 1; `r2` gets rows 2 & 3; `r3` raises `IndexError`.', whyWrong: '`fetchall()` cleanly returns the remaining 2 rows `[row4, row5]`.' },
      { text: '`r1` gets a list of 1 tuple; `r2` gets 2 tuples; `r3` gets 3 tuples.', whyWrong: '`fetchone()` returns a bare `tuple` (not a list), and `5 - 1 - 2 = 2` rows remain for `r3`, not 3.' },
    ],
    explanation: 'A cursor maintains a forward-only position across the 5 rows:\n1. `fetchone()` consumes row 1 -> returns 1 `tuple` (4 rows left).\n2. `fetchmany(2)` consumes rows 2 & 3 -> returns `list` of 2 `tuple`s (2 rows left).\n3. `fetchall()` consumes all remaining rows 4 & 5 -> returns `list` of 2 `tuple`s (0 rows left).',
    conceptSummary: 'Fetch methods share and advance the SAME cursor position — `fetchall()` fetches only the remaining unread rows!',
    example: 'Calling `cur.fetchall()` a second time immediately afterward returns `[]`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Cursor Fetch Progression Trace',
  });

  add({
    questionText: 'If only 2 unread rows remain in a MySQL cursor and you call `cur.fetchmany(5)`, what happens?',
    correctText: 'It returns a `list` containing the 2 available `tuple`s without raising any error.',
    distractors: [
      { text: 'It raises `IndexError` because fewer than 5 rows are available.', whyWrong: '`fetchmany(n)` returns AT MOST `n` rows — fewer if fewer remain, never raising an error.' },
      { text: 'It pads the returned list with three `None` entries to reach length 5.', whyWrong: 'No padding is added; the list simply has length 2.' },
      { text: 'It returns `None`.', whyWrong: '`fetchmany()` always returns a `list` (`[]` if 0 rows remain, never `None`).' },
    ],
    explanation: '`cur.fetchmany(size)` fetches the next `size` rows as a `list` of `tuple`s. If fewer than `size` rows remain, it returns however many rows are left (and `[]` when empty). Default `size` is `1` (from `cursor.arraysize`).',
    conceptSummary: '`fetchmany(n)` returns a `list` of up to `n` tuples (or `[]` when exhausted; never errors if `< n` remain).',
    example: 'With 2 rows left, `len(cur.fetchmany(5))` equals `2`.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_N12,
    priority: 'Medium',
    conceptTag: 'cursor.fetchmany() Edge Case',
  });

  add({
    questionText: 'In `mysql.connector`, what does the attribute `cur.rowcount` report?',
    correctText: 'For DML (`INSERT`, `UPDATE`, `DELETE`), the number of rows affected; for `SELECT`, the number of rows fetched so far (or total rows if buffered).',
    distractors: [
      { text: 'The total number of columns in the database table.', whyWrong: 'Number of columns is given by `len(cur.description)`, NOT `rowcount`.' },
      { text: 'The total number of tables inside the MySQL database.', whyWrong: '`rowcount` counts ROWS of the most recent query, not tables.' },
      { text: 'It is a method called as `cur.rowcount()` that deletes rows.', whyWrong: '`rowcount` is a READ-ONLY INTEGER ATTRIBUTE (`cur.rowcount`), NOT a method with parentheses!' },
    ],
    explanation: '`cur.rowcount` is an integer attribute (note: no parentheses!). After an `UPDATE` or `DELETE`, it tells how many rows were modified/deleted. After a `SELECT` + `fetchall()`, it equals the number of rows fetched (returns `-1` if no query has been executed or before fetching on an unbuffered cursor).',
    conceptSummary: '`cur.rowcount` (attribute, no `()`) = rows affected by DML or rows fetched from `SELECT`.',
    example: '`cur.execute("DELETE FROM emp WHERE dept=\'Temp\'"); print(cur.rowcount, "rows deleted")`.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'cursor.rowcount Attribute',
  });

  add({
    questionText: 'After executing an `INSERT`, `UPDATE`, or `DELETE` query via `cur.execute(...)` in `mysql.connector`, why do changes disappear when the program exits unless you call `conn.commit()`?',
    correctText: 'By default `autocommit` is `False` in `mysql.connector`, so DML modifications remain pending inside a transaction until permanently saved with `conn.commit()` (or undone with `conn.rollback()`).',
    distractors: [
      { text: '`commit()` is called on the cursor (`cur.commit()`), not the connection.', whyWrong: '`commit()` and `rollback()` are methods on the CONNECTION object (`conn.commit()`), NOT on the cursor!' },
      { text: '`conn.commit()` is required ONLY after `SELECT` queries.', whyWrong: '`SELECT` only reads data and does NOT need `commit()`; DML (`INSERT`/`UPDATE`/`DELETE`) requires `conn.commit()`!' },
      { text: 'Because `cur.execute()` only validates syntax without sending DML to MySQL.', whyWrong: '`cur.execute()` sends the DML inside an active transaction; `conn.commit()` makes that transaction permanent.' },
    ],
    explanation: 'In DB-API 2.0 / `mysql.connector`, transactions are not auto-committed by default. Calling `conn.commit()` permanently persists all `INSERT`, `UPDATE`, and `DELETE` changes to the database; calling `conn.rollback()` reverts uncommitted changes if an error occurs.',
    conceptSummary: 'DML (`INSERT`/`UPDATE`/`DELETE`) MUST be followed by `conn.commit()` on the Connection object to persist changes.',
    example: '`cur.execute("UPDATE student SET marks=95 WHERE roll=1"); conn.commit()`.',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'conn.commit() and rollback()',
  });

  add({
    questionText: 'Which cursor method efficiently inserts 500 student records from a list of tuples `records` using a single parameterized `INSERT` statement?',
    correctText: '`cur.executemany(sql, records)`',
    distractors: [
      { text: '`cur.executeall(sql, records)`', whyWrong: 'There is no `executeall()` method in Python DB-API / `mysql.connector`.' },
      { text: '`cur.insertmany(sql, records)`', whyWrong: 'The DB-API bulk execution method is `executemany()`, not `insertmany()`.' },
      { text: '`cur.fetchmany(sql, records)`', whyWrong: '`fetchmany()` READS rows from a `SELECT` result set; it does not execute `INSERT`s.' },
    ],
    explanation: '`cur.executemany(operation, seq_of_params)` prepares the parameterized SQL statement once and executes it efficiently for every tuple in `seq_of_params`, followed by `conn.commit()`.',
    conceptSummary: '`cur.executemany(sql, list_of_tuples)` performs efficient bulk DML inserts/updates.',
    example: '`cur.executemany("INSERT INTO s VALUES (%s,%s)", [(1,"A"), (2,"B")]); conn.commit()`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_N12,
    priority: 'Medium',
    conceptTag: 'cursor.executemany()',
  });

  add({
    questionText: 'What is the correct standard step-by-step lifecycle order for performing a database operation in Python with MySQL (NCERT Class 12)?',
    correctText: 'Import `mysql.connector` -> Open Connection (`connect()`) -> Create Cursor (`cursor()`) -> Execute SQL (`execute()`) -> Fetch rows / `commit()` -> Close Cursor & Connection (`close()`)',
    distractors: [
      { text: 'Create Cursor -> Import `mysql.connector` -> Execute SQL -> Open Connection -> Close', whyWrong: 'You cannot create a cursor or execute SQL before importing the driver and opening a connection!' },
      { text: 'Import -> Open Connection -> Execute SQL directly on Connection -> Fetch -> Close', whyWrong: 'In `mysql.connector`, SQL queries are executed on a `cursor` object, not directly on the `connection` object.' },
      { text: 'Import -> Open Connection -> Create Cursor -> Close Connection -> Fetch rows', whyWrong: 'Closing the connection before fetching discards the cursor/connection and causes an error.' },
    ],
    explanation: 'The canonical 6-step Python-MySQL workflow taught in NCERT Class 12: (1) `import mysql.connector`, (2) `conn = mysql.connector.connect(...)`, (3) `cur = conn.cursor()`, (4) `cur.execute(query)`, (5) `fetchall()`/`fetchone()` for `SELECT` or `conn.commit()` for DML, and (6) `cur.close(); conn.close()`.',
    conceptSummary: '6-step DB-API flow: Import -> Connect -> Cursor -> Execute -> Fetch/Commit -> Close.',
    example: 'Placing `cur.close()` and `conn.close()` inside a `finally:` block ensures clean teardown.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_N12,
    priority: 'High',
    conceptTag: 'Python-MySQL Lifecycle',
  });

  assert.equal(qs.length, 100, `Expected 100 questions in ch14-part1, got ${qs.length}`);
  return qs;
}
