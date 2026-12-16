// Builder for Chapter 05: Object Oriented Techniques (Pages 238–258, 131 Original PDF MCQs)
// Grounded strictly in public/data/chapters/ch-05.json + standard CS textbooks.

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH05_REFERENCES = [
  'E. Balagurusamy — Object-Oriented Programming with C++ (8th Edition, McGraw-Hill)',
  'Herbert Schildt — Java: The Complete Reference (12th Edition, McGraw-Hill)',
  'Grady Booch, Robert A. Maksimchuk et al. — Object-Oriented Analysis and Design with Applications (3rd Edition, Addison-Wesley)',
  'Bjarne Stroustrup — The C++ Programming Language (4th Edition, Addison-Wesley)',
  'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides (GoF) — Design Patterns: Elements of Reusable Object-Oriented Software',
  'NCERT Class XI & XII Computer Science Textbooks — Object-Oriented Concepts',
];

const topics = [
  // =========================================================================
  // 05-01: Object Orientation (12 PDF Qs: ch05-q0001 .. ch05-q0012)
  // =========================================================================
  {
    subChapterId: '05-01',
    topicId: 'th-05-01-01',
    title: 'Core Object Orientation: Classes, Objects, ADT, Pillars, Message Passing & Namespaces',
    summaryIntro:
      'Object-Oriented Programming (OOP) organizes software as a collection of discrete, interacting objects that bind state (data attributes) and behavior (member methods) together. Built on the four foundational pillars — Encapsulation, Abstraction, Inheritance, and Polymorphism — OOP improves modularity, maintainability, and code reuse far beyond traditional procedural programming.',
    definitions: [
      {
        term: 'Class (Abstract Data Type)',
        englishDefinition:
          'A user-defined blueprint or template that specifies the data members (attributes) and member functions (methods) common to all objects of a particular kind. Because a class hides internal representation and exposes operations, it acts as an Abstract Data Type (ADT).',
        hinglishExplanation:
          'Class ek naksha (blueprint) hota hai — jaise ghar ka map. Map khud jagah (memory) nahi leta, balki usse jitne chahe asli ghar (objects) banaye ja sakte hain. Kyunki class data aur uske operations ko ek logical unit mein bandhti hai, isey Abstract Data Type (ADT) kaha jata hai.',
      },
      {
        term: 'Object (Instance)',
        englishDefinition:
          'A concrete run-time entity created from a class that possesses three essential characteristics: State (attribute values), Behavior (methods it can perform), and Identity (unique memory address/reference).',
        hinglishExplanation:
          'Object class ka real instance hota hai jo RAM mein memory occupy karta hai. Jaise "Student" class hai, to "Aarav (roll=101, marks=92)" aur "Meera (roll=102, marks=96)" uske do alag objects hain jinki apni-apni state aur identity hoti hai.',
      },
      {
        term: 'Message Passing',
        englishDefinition:
          'The fundamental mechanism by which objects communicate with one another in OOP: a sender object invokes a method on a receiver object, optionally passing arguments and receiving a return value.',
        hinglishExplanation:
          'OOP mein objects aapas mein seedha data chhed-chhad nahi karte; balki ek object dusre object ko message bhejta hai (matlab uska public method call karta hai, jaise `account.deposit(500)`).',
      },
      {
        term: 'Abstraction',
        englishDefinition:
          'The process of removing irrelevant implementation details from a given state representation and exposing only the essential features relevant to the user or problem domain.',
        hinglishExplanation:
          'Car chalate waqt aapko sirf steering, accelerator aur brake dikhta hai — andar engine kaise combustion kar raha hai woh chhupa rehta hai. Sirf zaroori cheezein dikhana aur complex details hatana hi Abstraction hai.',
      },
      {
        term: 'Namespace',
        englishDefinition:
          'A declarative logical region that provides a scope to identifiers (classes, functions, variables) to organize large codebases into logical groups and prevent naming collisions across libraries.',
        hinglishExplanation:
          'Agar do alag libraries mein `sort()` naam ka function ho to conflict ho sakta hai. Namespace (jaise C++ mein `std::` ya custom `namespace Finance`) code ko logical groups mein baant kar name clashes ko rokta hai.',
      },
    ],
    detailedContent: `Object-Oriented Programming (OOP) emerged to overcome the scalability and data-security limitations of Procedural Programming (such as C, Pascal, and FORTRAN). In procedural code, data flows freely across global variables and independent functions, making large programs fragile. OOP flips this perspective: it places **data first** and binds each piece of data closely with the functions allowed to operate on it.

### The Four Pillars of OOP (Exam Core)
Every classic CS exam tests the four pillars of Object Orientation:
1. **Encapsulation**: Wrapping data members and member functions into a single unit (a class) and restricting unauthorized direct access.
2. **Abstraction**: Hiding internal complexity and showing only essential interfaces (implemented via abstract classes, interfaces, and access control).
3. **Inheritance**: Establishing an **IS-A** (generalization/specialization) hierarchy where a derived/child class acquires properties and behaviors of a base/parent class, enabling **code reuse** — the primary engineering goal of OOP.
4. **Polymorphism**: "Many forms" — allowing the same function name, operator, or base-class interface to behave differently depending on argument types (compile-time) or the runtime object type (run-time).

### Pure OOP vs Hybrid OOP Languages
A **Pure Object-Oriented Language** (most famously **Smalltalk**, as well as Ruby) must satisfy strict criteria: every value including primitives must be an object, all operations are performed via message passing, and all four OOP pillars (Encapsulation, Inheritance, Polymorphism, Abstraction) plus predefined/user-defined types as objects are enforced.
- **C++** is a **hybrid** (multi-paradigm) OOP language: it supports standalone non-member functions, primitive types (\`int\`, \`double\`), and global variables.
- **Java** is strongly object-oriented (every method must belong to a class — there are no standalone functions), yet it is technically *not* 100% pure OOP because it includes primitive types (\`int\`, \`char\`, \`boolean\`) for performance (though wrapper classes like \`Integer\` exist).

### Essential C++ / OOP Building Blocks Tested in 05-01
- **Constructors**: Special member functions having the exact same name as the class, invoked **automatically** when an object is created. Crucially, constructors have **NO return type** — not even \`void\`! They can be overloaded, cannot be \`virtual\` or \`static\`, and are generally declared \`public\` so objects can be instantiated anywhere.
- **Destructors (\`~ClassName()\`)**: Invoked automatically when an object goes out of scope or is deleted. Providing an explicit destructor becomes **mandatory** whenever a class dynamically allocates resources (e.g., heap memory via \`new\`, file handles, network sockets) so that memory leaks are prevented.
- **Abstract Methods**: Methods declared without a body (implementation) inside an abstract class (in C++, via pure virtual syntax \`virtual void draw() = 0;\`; in Java, via \`abstract void draw();\`). Subclasses must override and define them to become concrete instantiable classes.
- **Extensibility**: Because OOP languages allow programmers to define brand-new user-defined data types (classes) that behave seamlessly like built-in types (even supporting operator overloading in C++), OOP languages are described as **extensible**.`,
    keyPoints: [
      'A Class is an Abstract Data Type (ADT) and blueprint; an Object is its runtime instance occupying memory.',
      'Objects communicate exclusively via Message Passing (invoking methods on receiver objects).',
      'Four OOP pillars: Encapsulation, Abstraction, Inheritance, Polymorphism (note: "Abduction" and "Platform Independence" are NOT OOP pillars!).',
      'Primary software engineering goal of OOP is Code Reuse and Modularity.',
      'Constructors have NO return type (not even void) and are invoked automatically upon object creation.',
      'A custom Destructor is mandatory when class objects allocate dynamic memory/resources to avoid memory leaks.',
      'Namespaces organize code into logical groups and prevent identifier name collisions across libraries.',
    ],
    tables: [
      {
        title: 'Procedural Programming vs Object-Oriented Programming (OOP)',
        headers: ['Dimension', 'Procedural Programming (C, Pascal)', 'Object-Oriented Programming (C++, Java, Smalltalk)'],
        rows: [
          ['Primary Focus', 'Functions / Procedures (algorithms)', 'Data and Objects (state + behavior)'],
          ['Design Approach', 'Top-down decomposition', 'Bottom-up modeling of real-world entities'],
          ['Data Security', 'Weak — global data accessible across functions', 'Strong — data hiding via private/protected access'],
          ['Communication', 'Direct function calls passing raw data', 'Message passing between objects'],
          ['Extensibility', 'Adding new data types requires editing many functions', 'Easy via new classes, inheritance, and polymorphism'],
          ['Code Reuse', 'Function libraries only', 'Inheritance, composition, templates/generics'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Class, Constructor, Destructor, Inheritance & Message Passing in C++',
        language: 'cpp',
        code: `#include <iostream>
#include <string>
using namespace std;

namespace Academy {
    class Student {
    protected:
        int marks;
    public:
        Student(int m) : marks(m) {
            cout << "Student constructed\\n";
        }
        virtual ~Student() {
            cout << "Student destroyed\\n";
        }
        int getMarks() const { return marks; }
    };

    class Topper : public Student {
        int age;
        int* bonusHeap;
    public:
        Topper(int m, int a) : Student(m), age(a) {
            bonusHeap = new int(5); // dynamic resource -> destructor mandatory!
        }
        ~Topper() {
            delete bonusHeap;
            cout << "Topper heap freed\\n";
        }
        void display() const {
            cout << "Total=" << (marks + *bonusHeap) << ", Age=" << age << "\\n";
        }
    };
}

int main() {
    Academy::Topper t(90, 20);
    t.display(); // Message passing to object t
    return 0;
}`,
        output: `Student constructed
Total=95, Age=20
Topper heap freed
Student destroyed`,
        explanation:
          'Demonstrates namespace scoping (`Academy`), Encapsulation + Inheritance (`Topper` inherits `Student`), constructor initialization without return type, message passing (`t.display()`), and mandatory dynamic-memory cleanup inside `~Topper()`. Notice destruction happens in exact reverse order of construction.',
      },
    ],
    diagrams: [
      {
        title: 'Class Blueprint vs Object Instances & Message Passing',
        caption: 'One Class ADT spawns multiple independent Objects communicating through messages.',
        ascii: `+----------------------------------+
|        CLASS: BankAccount        |  <-- Blueprint / ADT (0 object RAM)
|----------------------------------|
| - balance : double  (private)    |
|----------------------------------|
| + deposit(amt)                   |
| + withdraw(amt)                  |
+----------------+-----------------+
                 | instantiation (new)
       +---------+---------+
       v                   v
+--------------+    +--------------+
| Obj: acc1    |    | Obj: acc2    |
| balance=5000 |    | balance=1200 |
+------+-------+    +------+-------+
       |   transfer(500)   ^
       +---- Message ----->+`,
      },
    ],
    workedExamples: [
      {
        title: 'Identifying OOP Features in Code & Evaluating Constructor Rules',
        problem:
          'Given `class Student { int marks; }; class Topper : public Student { int age; Topper(int age){ this->age = age; } };`, identify (a) which OOP features are exhibited, (b) what is wrong if `Topper` is instantiated from `main()`, and (c) what return type `Topper(...)` has.',
        steps: [
          'Step 1: Wrapping data (`marks`, `age`) inside classes demonstrates Encapsulation; deriving `Topper` from `Student` demonstrates Inheritance.',
          'Step 2: In C++, default access in a `class` is `private`. Because `Topper(int age)` has no `public:` label above it, it is private and `main()` cannot instantiate `Topper` — a compiler error occurs unless `public:` precedes the constructor.',
          'Step 3: Constructors never specify a return type (not even `void`).',
        ],
        finalAnswer:
          '(a) Encapsulation and Inheritance; (b) Constructor must be `public:` to allow instantiation outside the class; (c) No return type.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A `struct` in C++ is identical to a `class` EXCEPT default member and inheritance access is `public` in `struct` and `private` in `class`.',
      'Although constructors cannot be declared `virtual`, destructors in polymorphic base classes SHOULD be declared `virtual` to ensure derived-class cleanup runs when deleting via a base pointer.',
    ],
    commonMisconceptions: [
      'Trap: "Constructors have `void` return type." FALSE! Constructors have NO return type at all; writing `void ClassName()` causes a compilation error in C++ and turns it into a normal method in Java!',
      'Trap: "Platform independence is a pillar of OOP." FALSE! Platform independence is a feature of Java/JVM bytecode, NOT an OOP paradigm pillar.',
    ],
    examTips: [
      'Watch out for distractor word "Abduction" in "Which is NOT an OOP feature?" (ch05-q0001) — the pillars are Abstraction, Encapsulation, Inheritance, Polymorphism.',
      'Remember the exact phrase from standard exams: "How do objects interact?" -> "By sending messages" (ch05-q0003).',
      'Whenever an MCQ asks "Which is an Abstract Data Type?" -> answer is "Class" (ch05-q0004).',
    ],
    realWorldApplications: [
      'GUI toolkits (Qt, Swing, Android Views) model buttons, windows, and layouts as inherited object hierarchies communicating via event messages.',
      'Banking, ERP, and game engines model entities (Accounts, Players, Weapons) as encapsulated classes with deterministic lifecycle destructors.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to Encapsulation & Access Specifiers (05-02), Polymorphism (05-03), and C++/Java class mechanics (05-06, 05-07).',
    ],
    pdfQuestionIds: [
      'ch05-q0001', 'ch05-q0002', 'ch05-q0003', 'ch05-q0004', 'ch05-q0005', 'ch05-q0006',
      'ch05-q0007', 'ch05-q0008', 'ch05-q0009', 'ch05-q0010', 'ch05-q0011', 'ch05-q0012',
    ],
  },

  // =========================================================================
  // 05-02: Encapsulation (2 PDF Qs: ch05-q0013 .. ch05-q0014)
  // =========================================================================
  {
    subChapterId: '05-02',
    topicId: 'th-05-02-01',
    title: 'Encapsulation, Data Hiding, Access Specifiers, Cohesion/Coupling & Friend Functions',
    summaryIntro:
      'Encapsulation bundles an object’s internal state and the operations that manipulate that state into a single protected capsule, enforcing Data Hiding through access specifiers. In software engineering, Encapsulation is the primary mechanism for achieving High Cohesion and Low Coupling.',
    definitions: [
      {
        term: 'Encapsulation',
        englishDefinition:
          'The OOP mechanism of packaging (binding) data attributes and the methods that operate on them into a single logical unit (class), while restricting direct outside access to internal state.',
        hinglishExplanation:
          'Jaise dawai ke capsule ke andar alag-alag chemical ingredients band rehte hain aur bahar se seedha touch nahi kiye ja sakte, waise hi class ke andar data aur functions ko ek saath pack karke surakshit rakhna Encapsulation hai.',
      },
      {
        term: 'Data Hiding (Information Hiding)',
        englishDefinition:
          'The security principle achieved via encapsulation where internal representation details (declared `private`) are concealed from external code so invariants cannot be corrupted.',
        hinglishExplanation:
          'Account ka `balance` agar `private` rakha jaye, to koi bahar ka code `acc.balance = -99999` nahi kar sakta — usey `withdraw()` method ke validation se guzarna padega. Yahi Data Hiding hai.',
      },
      {
        term: 'Cohesion & Coupling',
        englishDefinition:
          'Cohesion measures how closely related and focused the responsibilities within a single module/class are (higher is better). Coupling measures the degree of interdependence between separate modules/classes (lower is better).',
        hinglishExplanation:
          'High Cohesion ka matlab ek class apna ek hi kaam acche se aur tightly focused hoke kare. Low Coupling ka matlab ek class mein badlav karne par dusri classes tootni nahi chahiye. Encapsulation in dono goals ko achieve karne ki chaabi (key) hai.',
      },
      {
        term: 'Friend Function & Friend Class (C++)',
        englishDefinition:
          'A non-member function or another class explicitly granted permission via the `friend` keyword inside a class to access its `private` and `protected` members directly.',
        hinglishExplanation:
          'C++ mein `friend` ek special VIP pass jaisa hai: koi bahar ka function ya doosri unrelated class kisi class ke private members ko access kar sakti hai agar class ne khud usey `friend` declare kiya ho.',
      },
    ],
    detailedContent: `### Abstraction vs Encapsulation — Subtle Exam Distinction
Students frequently confuse Abstraction and Encapsulation. Remember this crystal-clear distinction:
- **Abstraction** is a **design-level** concept: it asks *"What does this object do?"* — removing unnecessary details so the user sees only the essential interface (e.g., \`Stack\` exposes \`push()\`, \`pop()\`, \`top()\`).
- **Encapsulation** is an **implementation-level** mechanism: it asks *"How do we protect and package the internals?"* — wrapping the underlying array/linked-list and methods inside a class with \`private\` data and \`public\` accessors (getters/setters).
Both work together: Encapsulation *implements* and enforces the boundary designed by Abstraction.

### Maximizing Cohesion & Minimizing Coupling
A classic Software Engineering & OOP exam question asks: *"Module design aims to maximize cohesion and minimize coupling — what is the key OOP principle to implement this rule?"* The exact answer is **Encapsulation**. By hiding internal data structures behind a narrow, stable public interface:
1. All code touching an object's state lives *inside* the class (**High Cohesion**).
2. External classes depend only on public method signatures, never on internal field names or storage layouts (**Low Coupling**).

### Access Specifiers Matrix (C++ vs Java)
Access specifiers control visibility across the same class, subclasses, same package/friends, and unrelated external code:
- **\`private\`**: Accessible ONLY inside the same class (and to \`friend\` functions/classes in C++). Note a famous exam fact: *private members ARE inherited into the derived object's memory layout, but are NOT directly accessible by the derived class!*
- **\`protected\`**: Accessible within the same class and derived subclasses (and same package in Java).
- **\`public\`**: Accessible from anywhere.
- **Package-private (default in Java)**: When no modifier is written in Java, accessible to all classes in the same package (whereas in C++, default inside \`class\` is \`private\` and inside \`struct\` is \`public\`).

### Getters, Setters & Controlled Mutation
Instead of making fields \`public\`, well-encapsulated classes expose **Getters (Accessors)** like \`getBalance()\` and **Setters (Mutators)** like \`setAge(int a)\` that validate invariants (e.g., rejecting negative ages or overdrafts) before modifying state.

### C++ \`friend\` Rules (Frequently Tested!)
1. Friendship is **granted, not taken** — Class A must explicitly declare \`friend void f(A&);\` or \`friend class B;\`.
2. Friendship is **NOT symmetric**: if A declares B as a friend, A does NOT automatically get access to B's private members.
3. Friendship is **NOT transitive**: if A is friend of B, and B is friend of C, A is NOT automatically a friend of C.
4. Friendship is **NOT inherited** by derived classes.
5. A \`friend\` function is NOT a member function, so it has no \`this\` pointer and can be declared under \`private:\` or \`public:\` with identical effect.`,
    keyPoints: [
      'Encapsulation = Packaging data + methods into one unit + restricting unauthorized access (Data Hiding).',
      'Key principle to maximize cohesion and minimize coupling in module design is Encapsulation (ch05-q0014).',
      'Abstraction focuses on WHAT an object does (design level); Encapsulation focuses on HOW data is bundled & hidden (implementation level).',
      'C++ default access: `private` in `class`, `public` in `struct`. Java default access: package-private.',
      'Friend functions in C++ allow an external function or unrelated class to access private/protected members; friendship is neither symmetric, transitive, nor inherited.',
    ],
    tables: [
      {
        title: 'Access Specifiers Comparison in C++ and Java',
        headers: ['Modifier', 'Same Class', 'Derived Class (Same Pkg)', 'Derived Class (Diff Pkg - Java)', 'Outside / World'],
        rows: [
          ['private', 'Yes', 'No (C++ friends only)', 'No', 'No'],
          ['default (Java only)', 'Yes', 'Yes', 'No', 'Same package only'],
          ['protected', 'Yes', 'Yes', 'Yes', 'No (Java: same pkg Yes)'],
          ['public', 'Yes', 'Yes', 'Yes', 'Yes'],
        ],
      },
      {
        title: 'Abstraction vs Encapsulation',
        headers: ['Aspect', 'Abstraction', 'Encapsulation'],
        rows: [
          ['Level', 'Design / Conceptual level', 'Implementation / Code level'],
          ['Focus', 'What essential behavior is exposed', 'How data & methods are bundled and protected'],
          ['Mechanism', 'Abstract classes, Interfaces, ADTs', 'Class boundary, private/protected specifiers, Getters/Setters'],
          ['Problem Solved', 'Manages cognitive complexity', 'Prevents unintended data corruption & tight coupling'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Encapsulation with Validation Setters & C++ Friend Function',
        language: 'cpp',
        code: `#include <iostream>
using namespace std;

class Box {
private:
    double width; // hidden data
public:
    Box(double w) : width(w > 0 ? w : 1.0) {}
    void setWidth(double w) {
        if (w > 0) width = w; // invariant preserved
    }
    double getWidth() const { return width; }
    friend void printSecretWidth(const Box& b); // friend declaration
};

void printSecretWidth(const Box& b) {
    // Non-member accessing private width directly
    cout << "Friend sees width = " << b.width << "\\n";
}

int main() {
    Box b(10.5);
    b.setWidth(-5.0); // rejected silently by encapsulation guard
    printSecretWidth(b);
    return 0;
}`,
        output: `Friend sees width = 10.5`,
        explanation:
          'Attempting to set a negative width fails safely because `width` is `private` and guarded by `setWidth()`. Meanwhile, `printSecretWidth` accesses `b.width` directly because `Box` granted it `friend` access.',
      },
    ],
    commonMisconceptions: [
      'Trap: "Encapsulation and Abstraction are identical terms." FALSE — Abstraction hides unnecessary *design complexity* (focusing on essential interface), whereas Encapsulation hides *internal state* by bundling data and methods with access control.',
      'Trap: "Friend functions completely break OOP so they are illegal." Nuance: Friend functions are a controlled C++ escape hatch used especially for binary operator overloading (like `operator<<` for `cout`) and bridging two tightly cooperating classes.',
    ],
    examTips: [
      'Memorize the exact mapping from ch05-q0014: "Maximize cohesion and minimize coupling -> Encapsulation".',
      'Watch out for statement-based traps (ch05-q0013) that swap the definitions of Abstraction and Encapsulation!',
      'Remember for ch05-q0025 & ch05-q0119: A friend class grants ALL its member functions unrestricted access to the granting class’s private & protected members.',
    ],
    realWorldApplications: [
      'Database connection pools and banking ledgers hide raw buffers and balances behind thread-safe getter/setter APIs so invariants never break.',
    ],
    connectionsToOtherTopics: [
      'Directly underpins Inheritance visibility modes (05-06) and Java access modifiers/packages (05-07).',
    ],
    pdfQuestionIds: ['ch05-q0013', 'ch05-q0014'],
  },

  // =========================================================================
  // 05-03: Polymorphism (10 PDF Qs: ch05-q0015 .. ch05-q0024)
  // =========================================================================
  {
    subChapterId: '05-03',
    topicId: 'th-05-03-01',
    title: 'Polymorphism: Compile-Time (Overloading & Templates) vs Runtime (Overriding, Virtual Functions & vtable)',
    summaryIntro:
      'Polymorphism ("many forms") enables one interface, function name, or operator to operate on different types or execute different subclass implementations. Mastering the contrast between Compile-Time (Static) Polymorphism and Run-Time (Dynamic) Polymorphism via virtual dispatch is among the highest-yield topics in CS exams.',
    definitions: [
      {
        term: 'Polymorphism',
        englishDefinition:
          'An OOP property allowing entities (functions, operators, references, or base pointers) to take multiple forms, enabling different derived classes to be used interchangeably through a common base class interface.',
        hinglishExplanation:
          'Poly = kai (many), Morph = roop (forms). Jaise ek hi `+` operator do numbers ko jodta hai aur do strings ko concatenate karta hai, ya ek hi `Shape*` pointer `Circle::area()` aur `Rectangle::area()` dono ko runtime par sahi tareeke se call kar leta hai.',
      },
      {
        term: 'Compile-Time (Static / Early Binding) Polymorphism',
        englishDefinition:
          'Polymorphism resolved during compilation when the compiler determines the exact function or template instantiation to invoke based on argument types/counts. Achieved in C++ via Function Overloading, Operator Overloading, and Templates.',
        hinglishExplanation:
          'Jab compiler program run hone se pehle hi (compile time par) decide kar le ki kaun sa function chalega, usey Static ya Early Binding kehte hain. Function overloading, operator overloading aur C++ templates iske examples hain.',
      },
      {
        term: 'Run-Time (Dynamic / Late Binding) Polymorphism',
        englishDefinition:
          'Polymorphism resolved at execution time using inheritance, method overriding, virtual functions, and base-class pointers/references so the method belonging to the actual derived object is dispatched via a virtual table (`vtable`).',
        hinglishExplanation:
          'Jab base class ka pointer ya reference runtime par alag-alag derived objects ko point kare aur `virtual` function ki wajah se program chalte waqt (run time par) sahi derived version call ho, usey Dynamic ya Late Binding kehte hain.',
      },
      {
        term: 'Method Overloading vs Method Overriding',
        englishDefinition:
          'Overloading defines multiple functions with the same name in the same scope differing in parameter list (count, types, or order). Overriding redefines a base-class method in a derived class with the exact same name and parameter signature.',
        hinglishExplanation:
          'Overloading = ek hi class mein same naam ke functions par alag parameters (jaise `add(int,int)` vs `add(double,double)`). Overriding = parent class ke method ko child class mein bilkul SAME signature ke saath dobara likhna.',
      },
    ],
    detailedContent: `### Taxonomy of Polymorphism
1. **Compile-Time Polymorphism (Early / Static Binding)**:
   - **Function / Method Overloading**: Same function name, different parameter count, parameter types, or parameter order. **Critical Rule**: Changing *only* the return type does NOT constitute valid overloading and causes a compile error!
   - **Operator Overloading (C++)**: Giving user-defined meaning to built-in operators (e.g., \`+\`, \`==\`, \`<<\`) for classes.
     - Operators that **CANNOT** be overloaded in C++ (5 classic exam favorites): Scope resolution \`::\`, Member access \`.\`, Pointer-to-member \`.*\`, Ternary conditional \`?:\`, and \`sizeof\` (plus \`typeid\`).
     - Operator overloading cannot change operator precedence, associativity, or arity (unary stays unary, binary stays binary).
   - **Templates / Parametric Polymorphism (C++)**: Writing generic functions/classes (\`template <typename T>\`) instantiated by the compiler for specific types at compile time (directly asked in \`ch05-q0019\`!).

2. **Run-Time Polymorphism (Late / Dynamic Binding)**:
   - In **C++**, runtime polymorphism strictly requires **three ingredients** (tested in \`ch05-q0016\`!):
     1. **Inheritance** (base and derived classes),
     2. **Virtual Functions** (\`virtual\` keyword in the base class), and
     3. **Base-class Pointer or Reference** pointing to a derived object.
   - Without \`virtual\`, C++ defaults to **early binding** based on the pointer's static type!
   - In **Java**, all non-static, non-private, non-final instance methods are **implicitly virtual** — dynamic method dispatch works automatically!

### How C++ Implements Dynamic Dispatch: \`vptr\` and \`vtable\`
When a class defines or inherits at least one \`virtual\` function:
- The compiler generates one static **Virtual Table (\`vtable\`)** per polymorphic class containing function pointers to its most-derived virtual method implementations.
- Every object of that class secretly carries a hidden pointer called **\`vptr\`** (typically 8 bytes on 64-bit systems), initialized by the constructor to point to its class's \`vtable\`.
- At runtime, \`basePtr->draw()\` dereferences \`basePtr->vptr\` -> looks up the \`draw\` slot in \`vtable\` -> jumps to \`Circle::draw()\`.

### Preventing Method Overriding (\`final\`)
- In **Java** (and C++11 onwards), marking a method with the **\`final\`** modifier (at the start of method declaration in Java, e.g., \`public final void calc()\`, or trailing \`final\` in C++) **prevents subclasses from overriding it**.
- Similarly, marking a class \`final\` prevents inheritance altogether, and \`private\` / \`static\` methods cannot be overridden (redeclaring a \`static\` method in a subclass is *method hiding*, not overriding!).`,
    keyPoints: [
      'Compile-time polymorphism = Function Overloading, Operator Overloading, and Templates (Early/Static Binding).',
      'Run-time polymorphism = Inheritance + Virtual Functions + Base Pointer/Reference (Late/Dynamic Binding).',
      'Return type alone CANNOT distinguish overloaded functions.',
      '5 C++ operators that CANNOT be overloaded: `::`, `.`, `.*`, `?:`, `sizeof`.',
      'Virtual functions work via per-class `vtable` and per-object hidden `vptr` (adding 1 pointer overhead to object size).',
      'Method overriding requires IDENTICAL name and parameter signature in subclass and superclass.',
      'Using `final` modifier prevents a method from being overridden (or a class from being subclassed).',
    ],
    tables: [
      {
        title: 'Compile-Time (Overloading) vs Run-Time (Overriding) Polymorphism',
        headers: ['Feature', 'Function/Method Overloading', 'Method Overriding'],
        rows: [
          ['Binding Time', 'Compile-time (Static / Early Binding)', 'Run-time (Dynamic / Late Binding)'],
          ['Scope', 'Same class / same scope', 'Across Inheritance (Base & Derived classes)'],
          ['Signature', 'Same name, DIFFERENT parameter list', 'Same name AND EXACT SAME parameter list'],
          ['Return Type', 'May differ (cannot differ alone)', 'Same or Covariant return type'],
          ['C++ Keyword', 'None needed', '`virtual` in base class (`override` optional)'],
          ['Performance', 'Zero runtime lookup overhead', 'Tiny vtable indirection overhead'],
          ['Preventing It', 'N/A', '`final` keyword (Java/C++11), or `private`/`static`'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Compile-Time Overloading & Templates vs Runtime Virtual Dispatch in C++',
        language: 'cpp',
        code: `#include <iostream>
using namespace std;

// 1. Compile-time Polymorphism: Template
template <typename T>
T add(T a, T b) { return a + b; }

// 2. Run-time Polymorphism: Inheritance + virtual + base pointer
class Shape {
public:
    virtual void draw() const { cout << "Drawing Shape\\n"; }
    virtual ~Shape() {}
};

class Circle : public Shape {
public:
    void draw() const override { cout << "Drawing Circle\\n"; }
};

int main() {
    cout << "Int sum: " << add(3, 4) << ", Double sum: " << add(2.5, 1.5) << "\\n";
    Circle c;
    Shape* ptr = &c;   // Base pointer -> Derived object
    ptr->draw();       // Dynamic binding via vtable!
    return 0;
}`,
        output: `Int sum: 7, Double sum: 4
Drawing Circle`,
        explanation:
          '`add(3,4)` and `add(2.5,1.5)` are resolved at compile time via template instantiation. `ptr->draw()` resolves dynamically at run time to `Circle::draw()` because `Shape::draw()` is `virtual`. Without `virtual`, it would print `Drawing Shape`.',
      },
    ],
    diagrams: [
      {
        title: 'C++ Dynamic Binding Mechanism (vptr and vtable)',
        caption: 'Base pointer calls derived implementation via object vptr -> class vtable lookup.',
        ascii: `Base* ptr -----> +-------------------+
                 |  Circle Object    |
                 |  [ vptr ] --------+---> Circle vtable:
                 |  radius = 5.0     |     +------------------------+
                 +-------------------+     | draw() -> Circle::draw |
                                           | ~dtor  -> Circle::~    |
                                           +------------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Static vs Dynamic Binding When `virtual` is Omitted',
        problem:
          'Suppose `class Base { public: void f(){ cout << "B"; } virtual void g(){ cout << "VB"; } }; class Der : public Base { public: void f(){ cout << "D"; } void g(){ cout << "VD"; } };` What prints for `Base* p = new Der(); p->f(); p->g();`?',
        steps: [
          'Step 1: Static type of `p` is `Base*`, while dynamic (actual runtime) type of `*p` is `Der`.',
          'Step 2: `f()` is NOT virtual -> compile-time early binding uses static type `Base*` -> calls `Base::f()` -> prints `B`.',
          'Step 3: `g()` IS virtual -> run-time dynamic binding follows `vptr` to `Der` vtable -> calls `Der::g()` -> prints `VD`.',
        ],
        finalAnswer: 'Output is `BVD`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Constructors CANNOT be `virtual` (vptr is only initialized *inside* the constructor!).',
      'Static member functions CANNOT be `virtual` (they belong to the class, not an object, so they have no `this` or `vptr`).',
      'Java does NOT support user-defined operator overloading (only built-in `+` for String concatenation).',
    ],
    commonMisconceptions: [
      'Trap: "In C++, overriding alone automatically gives runtime polymorphism." FALSE! Without the `virtual` keyword AND calling through a base pointer or reference, C++ performs static binding.',
      'Trap: "All function calls in an OOP language are resolved dynamically." FALSE (tested in ch05-q0058)! Non-virtual/overloaded/static calls are resolved at compile time.',
    ],
    examTips: [
      'ch05-q0016 exact answer: In C++, runtime polymorphism requires "Inheritance, Virtual functions, and pointers/references".',
      'ch05-q0019 exact answer: Compile-time polymorphism in C++ can be implemented using "Templates" (as well as function/operator overloading).',
      'ch05-q0022 exact answer: Method overriding in Java is prevented by putting `final` at the start of method declaration.',
    ],
    realWorldApplications: [
      'Plugin architectures, payment gateways (`PaymentProcessor` -> `UPIProcessor`, `CardProcessor`), and graphics renderers rely on dynamic polymorphism so new types plug in without modifying existing callers.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Pure Virtual Functions & Abstract Classes (05-06) and Java Interface/Overriding mechanics (05-07).',
    ],
    pdfQuestionIds: [
      'ch05-q0015', 'ch05-q0016', 'ch05-q0017', 'ch05-q0018', 'ch05-q0019',
      'ch05-q0020', 'ch05-q0021', 'ch05-q0022', 'ch05-q0023', 'ch05-q0024',
    ],
  },

  // =========================================================================
  // 05-04: Object Oriented Design (2 PDF Qs: ch05-q0025 .. ch05-q0026)
  // =========================================================================
  {
    subChapterId: '05-04',
    topicId: 'th-05-04-01',
    title: 'Object-Oriented Design (OOD), UML Diagrams, Class Relationships & OODBMS',
    summaryIntro:
      'Object-Oriented Analysis and Design (OOAD) models real-world systems visually using the Unified Modeling Language (UML) before writing code. Understanding structural vs behavioral UML diagrams, the exact strength hierarchy of class relationships (Association, Aggregation, Composition, Generalization), and Object-Oriented Databases (OODBMS) is essential for design exams.',
    definitions: [
      {
        term: 'UML (Unified Modeling Language)',
        englishDefinition:
          'A standardized visual modeling language (created by Grady Booch, James Rumbaugh, and Ivar Jacobson — the "Three Amigos" — and standardized by OMG) used to specify, visualize, construct, and document artifacts of software systems.',
        hinglishExplanation:
          'UML software engineers ka universal drawing language hai jisme code likhne se pehle system ke classes, user interactions aur state transitions ke standardized diagrams banaye jate hain.',
      },
      {
        term: 'Association, Aggregation & Composition',
        englishDefinition:
          'Association is a general "uses-a" link between classes. Aggregation is a weak "part-whole" / "has-a" association (hollow diamond) where the part can outlive the whole. Composition is a strong "part-whole" association (filled diamond) with full lifecycle ownership where destroying the whole destroys its parts.',
        hinglishExplanation:
          'Association = normal rishta (Teacher teaches Student). Aggregation = weak "has-a" (Department has Professors — Department band ho jaye tab bhi Professor exist karta hai, hollow diamond ◇). Composition = strong ownership (House has Rooms — House toot gaya to Rooms bhi khatam, filled diamond ◆).',
      },
      {
        term: 'Sequence Diagram',
        englishDefinition:
          'A UML behavioral interaction diagram that depicts objects participating in a scenario as boxes across the top, each attached to a vertical dashed lifeline, with horizontal arrows showing time-ordered messages passed between them.',
        hinglishExplanation:
          'Sequence diagram upar boxes mein objects dikhata hai aur unke neeche vertical dashed lines (lifelines) hoti hain. Upar se neeche time badhta hai aur horizontal arrows dikhate hain ki kis object ne kis order mein message bheja.',
      },
      {
        term: 'Object-Oriented Database (OODBMS)',
        englishDefinition:
          'A database management system that stores data directly as persistent objects (supporting classes, OIDs, inheritance, and methods), well-suited for complex CAD/CAM, multimedia, and graph-like data, whereas Relational DBMS excels at structured tabular analytical queries.',
        hinglishExplanation:
          'OODBMS mein tables/rows ki bajaye seedhe objects store hote hain (unke OID aur methods ke saath). Yeh complex multimedia/CAD data ke liye best hai, lekin structured analytical reporting mein RDBMS zyada strong aur mature hota hai.',
      },
    ],
    detailedContent: `### UML Diagram Classification (Structural vs Behavioral)
UML 2.x divides diagrams into two major families:
1. **Structural (Static) Diagrams** — capture system architecture at rest:
   - **Class Diagram**: Shows classes (3 compartments: Name, Attributes, Operations), visibility (\`+\` public, \`-\` private, \`#\` protected, \`~\` package), multiplicity (\`1\`, \`0..*\`, \`1..*\`), and relationships.
   - **Object Diagram**: Snapshot of concrete object instances and links at a specific instant.
   - **Component & Deployment Diagrams**: Physical software modules and hardware execution nodes.
2. **Behavioral (Dynamic) Diagrams** — capture runtime interactions and workflows:
   - **Use Case Diagram**: Actors (stick figures) interacting with system Use Cases (ovals) inside a system boundary; includes \`<<include>>\` (mandatory sub-step) and \`<<extend>>\` (optional behavior).
   - **Sequence Diagram**: Time-ordered object interactions along **vertical dashed lifelines** (directly tested in \`ch05-q0024\`!).
   - **Activity Diagram**: Flowchart-like control/data workflow supporting parallel fork/join bars and swimlanes.
   - **State Machine (Statechart) Diagram**: Lifecycle states of a single object and event-driven transitions between them.

### UML Relationship Strength Hierarchy (Weakest to Strongest)
1. **Dependency** (\`----->\` dashed arrow): Temporary "uses" relationship (e.g., passed as method parameter).
2. **Association** (\`-----\` solid line): Persistent structural relationship (e.g., \`Student\` enrolls in \`Course\`).
3. **Aggregation** (\`◇----\` hollow diamond at whole): Weak "part-of" relationship; parts are independently shareable and survive whole deletion (e.g., \`Team ◇--- Player\`).
4. **Composition** (\`◆----\` filled diamond at whole): Strong "part-of" with exclusive full ownership; lifecycle of part depends strictly on whole (e.g., \`Car ◆--- Engine\` or \`Order ◆--- OrderLine\`).
5. **Generalization / Inheritance** (\`----▷\` solid line, hollow triangle pointing to parent): "IS-A" relationship (\`Cat ---▷ Animal\`).
6. **Realization / Implementation** (\`----▷\` dashed line, hollow triangle): Class implements an Interface.

### OOD Best Practices & OODBMS Reality Check
- In C++ OOD, when two unrelated classes need tight low-level cooperation without making fields public to the entire world, a **\`friend\` function** or class provides scoped access (\`ch05-q0025\`).
- Regarding **OODBMS vs RDBMS** (\`ch05-q0026\`): OODBMS eliminates the *object-relational impedance mismatch* for complex nested objects (CAD, GIS, multimedia), BUT a classic exam FALSE statement claims "OODBMS is more adept at handling structured analytical data than RDBMS" — in reality, **RDBMS** dominates structured tabular OLTP/analytical SQL workloads!`,
    keyPoints: [
      'UML Structural diagrams: Class, Object, Component, Deployment. Behavioral diagrams: Use Case, Sequence, Activity, State Machine.',
      'Sequence Diagram signature feature: Objects as boxes at top attached to vertical dashed lifelines (ch05-q0024).',
      'Aggregation = weak "part-whole" (hollow diamond ◇, independent lifecycle); Composition = strong "part-whole" with full ownership (filled diamond ◆, dependent lifecycle).',
      'Class Diagram visibility symbols: `+` public, `-` private, `#` protected, `~` package.',
      'OODBMS excels at complex nested/multimedia objects, NOT at structured analytical queries (where RDBMS wins).',
    ],
    tables: [
      {
        title: 'UML Class Relationships Quick Reference',
        headers: ['Relationship', 'UML Notation', 'Meaning', 'Lifecycle Dependency', 'Example'],
        rows: [
          ['Dependency', 'Dashed arrow `---->`', 'Temporarily uses', 'None', 'Controller -> Logger'],
          ['Association', 'Solid line `-----`', 'Knows / links to', 'Independent', 'Doctor --- Patient'],
          ['Aggregation', 'Hollow diamond `◇---`', 'Weak part-whole (HAS-A)', 'Independent (part survives)', 'Library ◇--- Book'],
          ['Composition', 'Filled diamond `◆---`', 'Strong ownership (PART-OF)', 'Strict (whole dies -> part dies)', 'House ◆--- Room'],
          ['Generalization', 'Solid hollow triangle `---▷`', 'Inheritance (IS-A)', 'Compile-time hierarchy', 'Dog ---▷ Animal'],
          ['Realization', 'Dashed hollow triangle `..▷`', 'Implements contract', 'Interface contract', 'ArrayList ..▷ List'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'UML Sequence Diagram Structure (Vertical Dashed Lifelines)',
        caption: 'Time flows top-to-bottom; boxes sit atop vertical dashed lifelines.',
        ascii: `+--------+        +------------+        +----------+
| :User  |        | :ATMSystem |        | :BankDB  |
+---+----+        +-----+------+        +----+-----+
    |                   |                    |
    | insertCard()      |                    |
    +------------------>|                    |
    |                   | verifyPIN(pin)     |
    |                   +------------------->|
    |                   |   <-- valid ---    |
    |  showMenu()       |                    |
    |<------------------+                    |
    |                   |                    |`,
      },
    ],
    commonMisconceptions: [
      'Trap: Confusing hollow diamond (Aggregation) with filled diamond (Composition). Memory hook: **Filled** diamond = **Full** ownership = **Composition**!',
      'Trap: Assuming OODBMS beats RDBMS at every task — RDBMS remains superior for structured relational/analytical reporting.',
    ],
    examTips: [
      'ch05-q0024: "Objects shown at top as boxes attached to a vertical dashed line" -> Sequence Diagram.',
      'ch05-q0064 & ch05-q0071: Know both exact textbook phrasings — Aggregation = "part-whole / a-part-of"; Composition = "strong association with full ownership".',
      'ch05-q0026: "OODBMS is more adept at structured analytical data than RDBMS" is FALSE.',
    ],
    realWorldApplications: [
      'Software architects draft UML Class & Sequence diagrams during system design reviews before coding microservices and database schemas.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to Object Design (05-05) where UML class diagrams are refined using SOLID principles and GoF Design Patterns.',
    ],
    pdfQuestionIds: ['ch05-q0025', 'ch05-q0026'],
  },

  // =========================================================================
  // 05-05: Object Design (1 PDF Q: ch05-q0027)
  // =========================================================================
  {
    subChapterId: '05-05',
    topicId: 'th-05-05-01',
    title: 'Object Design: SOLID Principles, Design Patterns & Abstract Classes vs Interfaces',
    summaryIntro:
      'Object Design translates high-level analysis models into clean, maintainable class blueprints and object instantiation contracts. This topic covers the Class-Object relationship, Robert C. Martin’s SOLID design principles, Gang of Four (GoF) Design Patterns, and when to choose an Abstract Class over an Interface.',
    definitions: [
      {
        term: 'SOLID Principles',
        englishDefinition:
          'Five object-oriented design principles coined by Robert C. Martin (Uncle Bob) to produce flexible, testable, and maintainable software: Single Responsibility (SRP), Open/Closed (OCP), Liskov Substitution (LSP), Interface Segregation (ISP), and Dependency Inversion (DIP).',
        hinglishExplanation:
          'SOLID 5 golden design rules ka shortcut hai jo badhiya OOP code likhne mein madad karta hai — har class ka ek hi kaam ho (SRP), naye features bina purana code tode add hon (OCP), aur subclasses apne parent ki jagah bina dikkat fit hon (LSP).',
      },
      {
        term: 'Design Pattern (GoF)',
        englishDefinition:
          'A proven, reusable architectural solution template to a recurring object-oriented software design problem, categorized by the Gang of Four into Creational, Structural, and Behavioral patterns.',
        hinglishExplanation:
          'Design Pattern koi ready-made code nahi, balki real-world software problems ko solve karne ka tested blueprint hai — jaise poore app mein ek hi DB connection rakhne ke liye Singleton pattern.',
      },
      {
        term: 'Abstract Class vs Interface',
        englishDefinition:
          'An Abstract Class is a partially implemented blueprint (containing at least one abstract/pure virtual method plus optional concrete methods and instance fields) that cannot be instantiated directly. An Interface is a pure behavioral contract defining method signatures that implementing classes must fulfill (supporting multiple inheritance of type).',
        hinglishExplanation:
          'Abstract class ek adhoora blueprint hai jisme kuch methods ka default code ho sakta hai aur kuch adhure (abstract) hote hain; iska direct object (`new`) nahi ban sakta. Interface ek strict contract hai — ek class sirf EK abstract class inherit kar sakti hai, par KAI interfaces implement kar sakti hai!',
      },
    ],
    detailedContent: `### The Fundamental Class–Object Contract
At the heart of Object Design lies the exact relationship tested repeatedly in exams (\`ch05-q0027\`, \`ch05-q0040\`, \`ch05-q0075\`):
- A **Class** is a compile-time blueprint/specification defining attributes and methods.
- An **Object** is a runtime **instance of its class** (created via \`new\` in Java/C++ heap allocation or stack declaration in C++).
- Good object design enforces **Program to an Interface, not an Implementation** and **Favor Composition over Inheritance** so objects remain loosely coupled.

### The Five SOLID Principles Explained Simply
1. **S — Single Responsibility Principle (SRP)**: A class should have only *one reason to change* (e.g., separate \`InvoiceCalculator\` from \`InvoicePrinter\`).
2. **O — Open/Closed Principle (OCP)**: Software entities should be *open for extension, closed for modification* (add a new \`Triangle\` subclass instead of editing \`if-else\` chains in \`AreaCalculator\`).
3. **L — Liskov Substitution Principle (LSP)**: Objects of a derived class must be substitutable for objects of their base class without breaking correctness (directly linked to public inheritance creating a valid subtype!).
4. **I — Interface Segregation Principle (ISP)**: Clients should not be forced to depend on fat interfaces with methods they do not use; split into small, role-specific interfaces.
5. **D — Dependency Inversion Principle (DIP)**: High-level modules should depend on *abstractions* (interfaces), not concrete low-level implementations.

### Overview of Gang of Four (GoF) Design Patterns (23 Classic Patterns)
- **Creational Patterns** (object creation):
  - **Singleton**: Guarantees a class has only *one* global instance (uses a \`private\` constructor + \`static getInstance()\`).
  - **Factory Method / Abstract Factory**: Delegates object creation to subclasses/factories without exposing concrete classes.
  - **Builder**: Constructs complex objects step-by-step.
- **Structural Patterns** (class/object composition):
  - **Adapter**: Converts one interface into another expected by clients (like a travel power plug adapter).
  - **Decorator**: Dynamically wraps an object to add behavior without subclass explosion (e.g., Java I/O \`new BufferedReader(new FileReader(...))\`).
  - **Facade**: Provides a simplified unified interface to a complex subsystem.
- **Behavioral Patterns** (object communication):
  - **Observer**: One-to-many publish-subscribe notification (GUI event listeners, MVC).
  - **Strategy**: Encapsulates interchangeable algorithms (e.g., swapping sorting or payment strategies at runtime).

### Choosing Between Abstract Class and Interface
Use an **Abstract Class** when related classes share common state (instance variables) and **default method implementations** (IS-A hierarchy, e.g., \`Animal -> Dog\`). Use an **Interface** when unrelated classes share a **capability contract** (CAN-DO, e.g., \`Comparable\`, \`Serializable\`, \`Flyable\`), because a class in Java/C# can extend only ONE abstract class but can implement MULTIPLE interfaces!`,
    keyPoints: [
      'Core truth: An Object is an instance of its Class (ch05-q0027).',
      'SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.',
      'GoF Patterns fall into 3 categories: Creational (Singleton, Factory), Structural (Adapter, Decorator, Facade), Behavioral (Observer, Strategy).',
      'Singleton uses a `private` constructor to prevent external instantiation via `new`.',
      'Key advantage of Abstract Class over Interface: Abstract classes can provide default method implementations and instance state (ch05-q0046).',
      'Key advantage of Interface: A class can implement multiple interfaces (solving multiple inheritance cleanly in Java, ch05-q0066).',
    ],
    tables: [
      {
        title: 'Abstract Class vs Interface (High-Frequency Exam Comparison)',
        headers: ['Criterion', 'Abstract Class', 'Interface (Classic OOP / Java)'],
        rows: [
          ['Direct Instantiation (`new`)', 'NOT allowed', 'NOT allowed'],
          ['Method Implementations', 'Can mix abstract & concrete (default) methods', 'Abstract contract (Java 8+ allows `default`/`static` helpers)'],
          ['Instance Variables', 'Can have normal instance fields & constructors', 'Only `public static final` constants; NO constructors'],
          ['Multiple Inheritance', 'Single inheritance only (in Java)', 'A class can implement MULTIPLE interfaces'],
          ['Access Modifiers', 'private, protected, public allowed', 'Methods implicitly `public abstract`'],
          ['Best Use Case', 'Shared base state & code ("IS-A")', 'Cross-cutting capability contract ("CAN-DO")'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Singleton Pattern & Interface Contract in Java',
        language: 'java',
        code: `interface Notifier {
    void send(String msg); // implicitly public abstract
}

class ConfigManager {
    private static ConfigManager instance;
    private ConfigManager() {} // private constructor prevents direct new!
    public static ConfigManager getInstance() {
        if (instance == null) instance = new ConfigManager();
        return instance;
    }
}

public class Main {
    public static void main(String[] args) {
        ConfigManager c1 = ConfigManager.getInstance();
        ConfigManager c2 = ConfigManager.getInstance();
        System.out.println("Same instance? " + (c1 == c2));
    }
}`,
        output: `Same instance? true`,
        explanation:
          'Making the constructor `private` enforces the Singleton Creational Pattern so `c1` and `c2` reference the exact same object in heap memory.',
      },
    ],
    commonMisconceptions: [
      'Trap: "Abstract classes cannot have constructors." FALSE! Abstract classes DO have constructors — they cannot be called directly with `new`, but they execute via `super()` when a concrete subclass is instantiated.',
    ],
    examTips: [
      'ch05-q0027: "An object is an instance of its class" — fundamental definition.',
      'ch05-q0046 & ch05-q0065 & ch05-q0066: Abstract class cannot be instantiated with `new`, can give default implementations, and a class can inherit only one abstract class (in Java) but implement multiple interfaces.',
    ],
    realWorldApplications: [
      'Java’s `java.io` streams implement the Decorator Pattern, `java.util.Comparator` implements the Strategy Pattern, and Spring Framework relies heavily on Dependency Inversion (DIP) and Singleton beans.',
    ],
    connectionsToOtherTopics: [
      'Directly connects to Abstract Classes & Pure Virtual Functions in C++ (05-06) and Java Interfaces (05-07).',
    ],
    pdfQuestionIds: ['ch05-q0027'],
  },

  // =========================================================================
  // 05-06: Object Oriented Programming Style (50 PDF Qs: ch05-q0028 .. ch05-q0077)
  // Split into 2 thorough topics:
  //   th-05-06-01: Inheritance Modes, Diamond Problem, Constructors/Destructors, this/static/const
  //   th-05-06-02: Templates, Exception Handling, Pure Virtual/Abstract Classes, Paradigms & OOP Style
  // =========================================================================
  {
    subChapterId: '05-06',
    topicId: 'th-05-06-01',
    title: 'C++ Inheritance Modes, Virtual Base Class (Diamond Problem), Constructors, Destructors & Keywords (`this`, `static`, `const`)',
    summaryIntro:
      'C++ offers fine-grained control over inheritance visibility, object construction/destruction lifecycles, and memory management. This topic masters Public/Protected/Private inheritance visibility rules, the Diamond Problem solved by Virtual Base Classes, Copy Constructors, and the exact semantics of `this`, `static`, `const`, and `new`/`delete`.',
    definitions: [
      {
        term: 'Inheritance (Derivation / Generalization)',
        englishDefinition:
          'The OOP mechanism of creating a new class (Derived/Child/Subclass) from an existing class (Base/Parent/Superclass) to reuse and extend its properties and behavior, reflecting Generalization (e.g., `Animal` generalized from `Cat`).',
        hinglishExplanation:
          'Existing Base class ki properties aur methods ko naye Derived class mein lena Inheritance (ya Derivation) kehlata hai. Isse code reuse hota hai aur parent-child ("IS-A", jaise Cat IS-A Animal) relation banta hai.',
      },
      {
        term: 'Multiple Inheritance & Diamond Problem',
        englishDefinition:
          'Multiple Inheritance allows a derived class to inherit from two or more base classes. When two parent classes both inherit from a common grandparent class (`A -> B`, `A -> C`, `B,C -> D`), `D` receives two duplicate copies of `A` causing ambiguity — known as the Diamond Problem, resolved in C++ via Virtual Base Classes (`virtual public A`).',
        hinglishExplanation:
          'Jab ek child class do ya zyada parent classes se inherit kare (Multiple Inheritance) aur dono parents ka ek hi grandparent ho, to child mein grandparent ki do copies aa jati hain (Diamond Problem). C++ mein `virtual` base class lagane se sirf ek shared copy banti hai!',
      },
      {
        term: 'Copy Constructor',
        englishDefinition:
          'A special constructor with signature `ClassName(const ClassName& other)` invoked automatically when a new object is initialized from an existing object of the same class, passed by value, or returned by value.',
        hinglishExplanation:
          'Jab ek existing object ki copy banake naya object initialize kiya jata hai (jaise `Student s2 = s1;`), tab Copy Constructor chalta hai. Dynamic pointer wale classes mein Shallow Copy (dangling pointer) se bachne ke liye Deep Copy Constructor likhna zaroori hota hai.',
      },
      {
        term: '`this` Pointer & `static` Members',
        englishDefinition:
          'In C++, `this` is an implicit constant pointer (`ClassName* const`) available inside every non-static member function pointing to the invoking object. A `static` data member has only one shared copy per class across all objects; a `static` member function has no `this` pointer and can only access static members.',
        hinglishExplanation:
          '`this` har non-static method ke andar current object ka address rakhta hai (parameter aur member variable ka naam same hone par `this->age = age` se fark batate hain). `static` variable poori class ke liye sirf ek hi copy hota hai jo saare objects share karte hain.',
      },
    ],
    detailedContent: `### Inheritance Visibility Matrix in C++ (Huge Exam Favorite!)
When \`class Derived : <mode> Base\` is declared, base class members transform as follows:
- **Base \`private\` members**: Are **inherited** (they occupy memory inside the derived object!), yet remain **inaccessible** directly in the derived class under *every* inheritance mode (public, protected, OR private — tested in \`ch05-q0028\` & \`ch05-q0057\`!).
- **Public Inheritance (\`class D : public B\`)**: Base \`public\` -> Derived \`public\`; Base \`protected\` -> Derived \`protected\`. Models true **IS-A subtyping** (\`ch05-q0068\`).
- **Protected Inheritance (\`class D : protected B\`)**: Base \`public\` & \`protected\` -> both become Derived \`protected\`.
- **Private Inheritance (\`class D : private B\`)**: Base \`public\` & \`protected\` -> both become Derived \`private\`. (This is the C++ default for \`class\` if you omit the keyword!).

### Five Types of Inheritance
1. **Single**: \`A -> B\` (one base, one derived).
2. **Multilevel**: \`A -> B -> C\` (chain of inheritance).
3. **Hierarchical**: \`A -> B\`, \`A -> C\` (one base, multiple derived).
4. **Multiple**: \`A, B -> C\` (one derived class has 2+ parents — supported in C++ classes, NOT supported for classes in Java!).
5. **Hybrid**: Combination of two or more types (e.g., Hierarchical + Multiple = Diamond).

### Constructor & Destructor Execution Order in Inheritance
- **Construction**: Base class constructor executes **FIRST** (from top grandparent down), then member objects, then Derived class constructor.
- **Destruction**: Exact **REVERSE** order — Derived class destructor executes **FIRST**, then Base class destructor.
- **Rule of Three / Five (C++)**: If a class manages dynamic memory (\`new\`), you must define a custom Destructor, Copy Constructor (deep copy), and Copy Assignment Operator (\`operator=\`).

### \`const\` Correctness in C++
- **\`const\` data member**: Must be initialized via Constructor Member Initializer List (\`: id(x)\`), never assigned inside the body.
- **\`const\` member function** (\`int getMarks() const;\`): Promises not to modify any non-mutable data member; the *only* member functions callable on a \`const\` object.
- **\`new\` and \`delete\`**: \`new\` allocates heap memory AND invokes the constructor (unlike C's \`malloc\`); \`delete\` invokes the destructor AND frees heap memory (use \`delete[]\` for arrays).`,
    keyPoints: [
      'Private members of Base ARE inherited in Derived object memory, but are NEVER directly accessible in Derived (ch05-q0028, ch05-q0057).',
      'Public inheritance establishes a true subtype ("IS-A") relationship and promotes code reuse (ch05-q0068).',
      'Constructors execute Top-Down (Base -> Derived); Destructors execute Bottom-Up (Derived -> Base).',
      'Diamond Problem in Multiple Inheritance is solved in C++ using Virtual Base Classes (`virtual public Base`).',
      'Copy constructor takes parameter by `const` reference (`T(const T&)`), NEVER by value (which would cause infinite recursion!).',
      '`static` member functions have NO `this` pointer and cannot be `virtual` or `const`.',
      'In OOP, constructors should be `public` for objects to be created in any function (ch05-q0055).',
    ],
    tables: [
      {
        title: 'C++ Inheritance Access Transformation Table',
        headers: ['Base Member Access', 'Public Inheritance', 'Protected Inheritance', 'Private Inheritance'],
        rows: [
          ['public', 'public', 'protected', 'private'],
          ['protected', 'protected', 'protected', 'private'],
          ['private', 'Not directly accessible (inherited in memory)', 'Not directly accessible', 'Not directly accessible'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Solving the Diamond Problem with Virtual Base Class in C++',
        language: 'cpp',
        code: `#include <iostream>
using namespace std;

class Device {
public:
    int id;
    Device(int i = 101) : id(i) { cout << "Device(" << id << ")\\n"; }
};

class Scanner : virtual public Device {
public:
    Scanner() { cout << "Scanner\\n"; }
};

class Printer : virtual public Device {
public:
    Printer() { cout << "Printer\\n"; }
};

class Copier : public Scanner, public Printer {
public:
    Copier() : Device(999) { cout << "Copier, single id=" << id << "\\n"; }
};

int main() {
    Copier c;
    return 0;
}`,
        output: `Device(999)
Scanner
Printer
Copier, single id=999`,
        explanation:
          'Because `Scanner` and `Printer` both inherit `virtual public Device`, `Copier` contains ONLY ONE shared `Device` subobject (initialized directly by the most-derived class `Copier`), eliminating ambiguity on `c.id`.',
      },
    ],
    diagrams: [
      {
        title: 'Diamond Problem Resolved via Virtual Base Class',
        caption: 'Without `virtual`, Copier has two copies of Device; with `virtual`, only one shared Device exists.',
        ascii: `          +----------+
          |  Device  |  <-- Single shared copy (virtual base)
          +----+-----+
         virtual/   \\virtual
         v           v
   +---------+   +---------+
   | Scanner |   | Printer |
   +----+----+   +----+----+
         \\           /
          v         v
          +---------+
          | Copier  |  --> Copier::id is unambiguous!
          +---------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Checking Copy Constructor Trigger Count & Static Counter',
        problem:
          'A class `Item` has a `static int count = 0;` incremented in both its default constructor and copy constructor, and decremented in its destructor. Inside `main()`, `Item a; Item b = a; Item* p = new Item(b); delete p;` runs. What is `Item::count` just before `main()` returns?',
        steps: [
          'Step 1: `Item a;` calls default constructor -> `count = 1`.',
          'Step 2: `Item b = a;` initializes a NEW object from `a`, calling copy constructor -> `count = 2`.',
          'Step 3: `new Item(b)` allocates on heap via copy constructor -> `count = 3`.',
          'Step 4: `delete p;` invokes destructor on heap object -> `count = 2`.',
          'Step 5: Just before `main()` returns, stack objects `a` and `b` are still alive, so `count = 2`. (After return, `~b` then `~a` bring `count` to 0.)',
        ],
        finalAnswer: '`Item::count` is `2` right before `main()` returns.',
      },
    ],
    commonMisconceptions: [
      'Trap: "`Item b; b = a;` calls the Copy Constructor." FALSE! `b` already exists, so `b = a` calls the Copy Assignment Operator (`operator=`). Copy constructor runs ONLY when creating a *new* object (`Item b = a;` or `Item b(a);`).',
      'Trap: "In public inheritance, private members of base become public in derived." FALSE (ch05-q0028) — private members NEVER become accessible in derived classes!',
    ],
    examTips: [
      'ch05-q0048: "Which is correct for inheritance?" -> `Animal` to `Cat` (General -> Specific, NOT Car to Wheel which is Composition!).',
      'ch05-q0051: Multiple inheritance = child class has two or more parent classes.',
      'ch05-q0057: Members that are inherited but NOT accessible in derived class = `Private`.',
    ],
    realWorldApplications: [
      'C++ `iostream` library itself uses virtual inheritance (`ios` -> `istream` & `ostream` -> `iostream`) to prevent duplicate stream-state buffers!',
    ],
    connectionsToOtherTopics: [
      'Leads directly to Generic Programming, Pure Virtual Functions & Exception Handling in C++ (th-05-06-02).',
    ],
    pdfQuestionIds: [
      'ch05-q0028', 'ch05-q0035', 'ch05-q0036', 'ch05-q0038', 'ch05-q0040', 'ch05-q0042',
      'ch05-q0044', 'ch05-q0045', 'ch05-q0048', 'ch05-q0050', 'ch05-q0051', 'ch05-q0055',
      'ch05-q0057', 'ch05-q0068', 'ch05-q0075', 'ch05-q0076',
    ],
  },
  {
    subChapterId: '05-06',
    topicId: 'th-05-06-02',
    title: 'Templates (Generic Programming), Exception Handling, Pure Virtual Functions, Paradigms & OOP Style',
    summaryIntro:
      'Modern OOP programming style goes beyond basic classes to include type-safe Generic Programming (Templates), structured Exception Handling, Pure Virtual Abstract Classes, thread synchronization, and understanding how OOP fits among broader Programming Paradigms.',
    definitions: [
      {
        term: 'Template (Generic Function / Class)',
        englishDefinition:
          'A C++ compile-time parameterization mechanism (`template <typename T>`) that lets a single function or class definition operate generically on any data type without duplicating code.',
        hinglishExplanation:
          'Agar aapko `int`, `float`, aur `string` teeno ke liye same `swap()` function likhna ho, to 3 alag functions likhne ke bajaye ek `template <typename T>` function bana do — compiler har type ke liye automatic code generate kar dega.',
      },
      {
        term: 'Pure Virtual Function & Abstract Class (C++)',
        englishDefinition:
          'A virtual function declared with `= 0` (e.g., `virtual double area() = 0;`) having no mandatory base implementation. Any class containing at least one pure virtual function automatically becomes an Abstract Class and cannot be instantiated directly.',
        hinglishExplanation:
          'C++ mein `abstract` keyword nahi hota — kisi bhi class ko Abstract Class banane ke liye usme kam se kam ek Pure Virtual Function (`= 0`) declare kiya jata hai. Aisi class ka direct object nahi ban sakta; derived class ko usey override karna padta hai.',
      },
      {
        term: 'Exception Handling (`try`, `throw`, `catch`)',
        englishDefinition:
          'A structured runtime error-handling mechanism separating normal execution (`try`) from anomaly signaling (`throw`) and recovery (`catch`), performing stack unwinding automatically to clean up local objects.',
        hinglishExplanation:
          'Program chalte waqt agar divide-by-zero ya file-not-found jaisi error aaye to crash hone ke bajaye `throw` se exception phenka jata hai aur `catch` block usey gracefully handle kar leta hai.',
      },
      {
        term: 'Programming Paradigms',
        englishDefinition:
          'Fundamental styles of computer programming: Imperative (step-by-step mutable state changes — C), Object-Oriented (interacting encapsulated objects — Smalltalk, C++, Java), Functional (pure mathematical functions, no side effects — Lisp, Haskell), and Logic/Declarative (facts, clauses, theorem proving — Prolog).',
        hinglishExplanation:
          'Programming karne ke 4 mukhya tareeke (paradigms) hain: Imperative (commands ka sequence), OOP (objects & classes), Functional (pure math functions — Lisp/Haskell), aur Logic/Declarative (rules & facts se conclusion nikalna — Prolog).',
      },
    ],
    detailedContent: `### C++ Templates & Generic Programming
- **Function Template**: \`template <class T> T maxVal(T a, T b) { return (a > b) ? a : b; }\` — creates a generic function (\`ch05-q0029\`).
- **Class Template**: Powers the entire C++ Standard Template Library (STL) — \`std::vector<T>\`, \`std::stack<T>\`, \`std::map<K, V>\`.
- Note: Templates are expanded at **compile time** (zero runtime overhead, classified as compile-time/parametric polymorphism).

### Pure Virtual Functions & Abstract Classes in C++
- Syntax: \`virtual void display() = 0;\`
- **Rules heavily tested in PDF MCQs (\`ch05-q0065\`, \`ch05-q0067\`, \`ch05-q0082\`, \`ch05-q0094\`)**:
  1. Making **at least one** member function pure virtual makes the entire class an **Abstract Class**.
  2. You can **NEVER instantiate an object** of an abstract class (neither \`Shape s;\` nor \`new Shape();\`).
  3. You **CAN** declare pointers or references to an abstract class (\`Shape* s = new Circle();\`) to achieve runtime polymorphism!
  4. If a derived class fails to override ALL inherited pure virtual functions, the derived class also remains abstract.

### Exception Handling in C++
- \`try { ... throw expr; ... } catch (Type e) { ... } catch (...) { /* catch-all */ }\`
- **Stack Unwinding**: When an exception is thrown, C++ destroys all local stack objects in reverse order as it unwinds the call stack looking for a matching \`catch\` handler (RAII — Resource Acquisition Is Initialization!).
- **Catch ordering rule**: Always place derived-exception \`catch\` blocks *before* base-exception \`catch\` blocks, and \`catch(...)\` strictly at the very end!
- Unlike Java, C++ has **NO \`finally\` block** — deterministic destructors (RAII) perform cleanup automatically.

### Programming Paradigms, Smalltalk & Concurrency Notes from PDF
- **Pure OOP with Runtime Metadata**: **Smalltalk** (\`ch05-q0072\`) is the classic pure OOP language where everything (even integers and classes themselves) is an object with modifiable runtime metadata.
- **OOP Terms Matching (\`ch05-q0063\`)**:
  - **Encapsulation** = Packaging/binding a collection of data and methods into one unit.
  - **Abstraction** = Removing irrelevant details from a state representation.
  - **Modularity / Localization** = Grouping logically related elements together so changes stay localized.
- **Synchronized Methods (\`ch05-q0069\`)**: In multi-threaded OOP (such as Java), \`synchronized\` methods acquire an object's intrinsic monitor lock so only one thread accesses the object's critical state at a time.
- **Standard C/C++ File I/O Functions (\`ch05-q0070\`)**: \`fopen()\` opens a file returning a \`FILE*\` stream pointer, \`fclose()\` closes an open file, \`feof()\` checks end-of-file, and \`ferror()\` checks I/O error status.`,
    keyPoints: [
      'A generic function in C++ is created using `template` (ch05-q0029).',
      'To make an Abstract Class in C++, declare at least one pure virtual function (`= 0`) (ch05-q0067).',
      'You can NEVER create an object of a class containing a pure virtual function, though pointers/references to it are valid (ch05-q0065, ch05-q0082).',
      'Four Paradigms: Imperative (C), OOP (Smalltalk/C++/Java), Functional (Lisp/Haskell), Logic/Declarative with clausal theorem proving (Prolog) (ch05-q0062).',
      'Smalltalk is the classic pure OOP language with extensive modifiable runtime metadata (ch05-q0072).',
      'Synchronized methods control concurrent access to shared objects in multi-threaded OOP (ch05-q0069).',
    ],
    tables: [
      {
        title: 'Comparison of Major Programming Paradigms (ch05-q0062)',
        headers: ['Paradigm', 'Core Characteristic', 'Primary Unit', 'Classic Languages'],
        rows: [
          ['Imperative / Procedural', 'Explicit step-by-step commands modifying mutable state', 'Statements & Procedures', 'C, Pascal, FORTRAN'],
          ['Object-Oriented', 'Discrete objects bundling data + behavior with inheritance/polymorphism', 'Classes & Objects', 'Smalltalk, C++, Java, C#'],
          ['Functional', 'Evaluation of pure mathematical functions, immutability, recursion', 'Functions & Expressions', 'Lisp, Scheme, Haskell'],
          ['Logic / Declarative', 'Facts, rules, clausal representation, automated theorem proving', 'Predicates & Clauses', 'Prolog, Datalog'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Pure Virtual Abstract Class, Function Template & Exception Handling in C++',
        language: 'cpp',
        code: `#include <iostream>
#include <stdexcept>
using namespace std;

template <typename T>
T safeDivide(T a, T b) {
    if (b == 0) throw runtime_error("Division by zero!");
    return a / b;
}

class Figure { // Abstract class (has pure virtual function)
public:
    virtual double area() const = 0;
    virtual ~Figure() {}
};

class Square : public Figure {
    double side;
public:
    Square(double s) : side(s) {}
    double area() const override { return side * side; }
};

int main() {
    // Figure f; // ERROR: cannot instantiate abstract class!
    Figure* fig = new Square(4.0);
    cout << "Area=" << fig->area() << "\\n";
    delete fig;

    try {
        cout << safeDivide(10.0, 2.0) << "\\n";
        cout << safeDivide(10.0, 0.0) << "\\n";
    } catch (const runtime_error& e) {
        cout << "Caught: " << e.what() << "\\n";
    }
    return 0;
}`,
        output: `Area=16
5
Caught: Division by zero!`,
        explanation:
          '`Figure` cannot be instantiated directly because `area() = 0` is pure virtual, yet `Figure*` polymorphically invokes `Square::area()`. `safeDivide<double>` demonstrates both template instantiation and `try`/`throw`/`catch` exception recovery.',
      },
    ],
    commonMisconceptions: [
      'Trap: "Pure virtual functions can never have a body in C++." Subtle C++ fact: Although almost always defined in derived classes (the standard exam answer in `ch05-q0094`), C++ technically allows an out-of-line body for a pure virtual function (useful for pure virtual destructors!), yet the class STILL stays abstract.',
    ],
    examTips: [
      'ch05-q0059: A language that can create new user-defined data types is called "Extensible".',
      'ch05-q0062: Memorize Logic paradigm = "Declarative, clausal representation, theorem proving" (Prolog).',
      'ch05-q0074: Exact Grady Booch / Rumbaugh definition: "Object-oriented means organizing software as a collection of discrete objects incorporating both data structure and behaviour."',
    ],
    realWorldApplications: [
      'C++ STL containers (`vector`, `unordered_map`), game engine interfaces, and high-frequency trading engines combine zero-cost templates with RAII exception safety.',
    ],
    connectionsToOtherTopics: [
      'Sets up direct comparison with Java’s `abstract` classes, `interface`, Generics, and `try-catch-finally` in 05-07.',
    ],
    pdfQuestionIds: [
      'ch05-q0029', 'ch05-q0030', 'ch05-q0037', 'ch05-q0039', 'ch05-q0041', 'ch05-q0043',
      'ch05-q0046', 'ch05-q0047', 'ch05-q0049', 'ch05-q0052', 'ch05-q0053', 'ch05-q0054',
      'ch05-q0056', 'ch05-q0058', 'ch05-q0059', 'ch05-q0060', 'ch05-q0061', 'ch05-q0062',
      'ch05-q0063', 'ch05-q0064', 'ch05-q0065', 'ch05-q0066', 'ch05-q0067', 'ch05-q0069',
      'ch05-q0070', 'ch05-q0071', 'ch05-q0072', 'ch05-q0073', 'ch05-q0074', 'ch05-q0077',
    ],
  },

  // =========================================================================
  // 05-07: Introduction to Java (45 PDF Qs: ch05-q0078 .. ch05-q0122)
  // Split into 2 rich topics:
  //   th-05-07-01: JVM/JRE/JDK, Bytecode, Data Types, Arrays, Strings, Bitwise & Recursion Tracing
  //   th-05-07-02: Java OOP, Inheritance, Interfaces, Packages, Exceptions, I/O, Multithreading & Collections
  // =========================================================================
  {
    subChapterId: '05-07',
    topicId: 'th-05-07-01',
    title: 'Java Architecture (JDK, JRE, JVM), Bytecode, Data Types, Strings, Arrays & Code Tracing Traps',
    summaryIntro:
      'Java achieved "Write Once, Run Anywhere" (WORA) by compiling source code into platform-independent Bytecode executed by the Java Virtual Machine (JVM). Because nearly a third of Chapter 05 PDF MCQs test Java fundamentals and exact output tracing, mastering JVM tools (`javac`, `java`, `javap`), primitive overflows, String concatenation, array `.length`, and recursion tracing is crucial.',
    definitions: [
      {
        term: 'JVM, JRE & JDK',
        englishDefinition:
          'JVM (Java Virtual Machine) is an abstract computing machine that loads, verifies, and executes Java Bytecode (using interpreter + JIT compiler) and performs Garbage Collection. JRE = JVM + Standard Class Libraries (runtime support to run Java programs). JDK = JRE + Development Tools (`javac`, `javap`, `javadoc`, `jdb`).',
        hinglishExplanation:
          'JVM woh engine hai jo `.class` bytecode chalata hai. JRE = JVM + libraries (sirf program run karne ke liye). JDK = JRE + compiler (`javac`) aur developer tools (program likhne aur compile karne ke liye).',
      },
      {
        term: 'Bytecode & `javap`',
        englishDefinition:
          'Bytecode is the intermediate, platform-independent instruction set (stored in `.class` files) generated by `javac`. The `javap` utility disassembles `.class` files to inspect class fields, method signatures, and bytecode instructions.',
        hinglishExplanation:
          '`javac` aapke `.java` code ko direct machine code mein nahi, balki intermediate Bytecode (`.class`) mein badalta hai jo har OS ke JVM par chal sakta hai. `javap` tool is `.class` file ko disassemble karke dikhata hai.',
      },
      {
        term: 'Garbage Collection (GC)',
        englishDefinition:
          'Java’s automatic memory management mechanism inside the JVM that detects heap objects with zero remaining live references and reclaims their memory automatically, eliminating manual `delete` and dangling pointers.',
        hinglishExplanation:
          'Java mein C++ ki tarah `delete` nahi likhna padta. Jab kisi heap object ka koi bhi reference variable bacha nahi rehta, JVM ka Garbage Collector apne aap uski memory free kar deta hai.',
      },
      {
        term: 'Immutable `String` vs Mutable `StringBuilder` / `StringBuffer`',
        englishDefinition:
          '`java.lang.String` objects are immutable (their character sequence cannot be modified after creation; string literals live in the String Constant Pool). `StringBuilder` (fast, non-synchronized) and `StringBuffer` (thread-safe, synchronized) provide mutable character sequences.',
        hinglishExplanation:
          'Java ka `String` ek baar ban gaya to change nahi hota (immutable); har `+` operation naya String object banata hai. Loop mein baar-baar string jodna ho to mutable `StringBuilder` (single-thread) ya `StringBuffer` (thread-safe) use karte hain.',
      },
    ],
    detailedContent: `### Java Compilation & Execution Pipeline
1. Programmer writes \`Hello.java\` (Note: In Java, ALL functions/methods MUST be declared inside a class; defining a method outside a class is illegal, and placing a semicolon after a method header \`void f(); {}\` is a syntax error — \`ch05-q0117\`, \`ch05-q0121\`!).
2. **\`javac Hello.java\`** compiles source code into **Bytecode** (\`Hello.class\`).
3. **\`java Hello\`** invokes the **JVM** (ClassLoader -> Bytecode Verifier -> Execution Engine with Interpreter + Just-In-Time (JIT) compiler).
4. **\`javap Hello\`** disassembles \`Hello.class\` (\`ch05-q0114\`).

### Strongly Typed Primitives, Relational Operators & Bitwise Traps
Java is a **strongly typed** language (\`ch05-q0092\`): every variable must have an explicit declared type and strict type checking is enforced.
- **8 Primitive Types**: \`byte\` (1B, -128..127), \`short\` (2B), \`int\` (4B), \`long\` (8B), \`float\` (4B), \`double\` (8B), \`char\` (2B unsigned UTF-16 Unicode!), \`boolean\` (true/false ONLY — \`while(1)\` is a **compile error** in Java because \`int\` does NOT convert to \`boolean\`!).
- **Valid Relational Operators**: \`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`. Watch out: \`=>\` is **INVALID** (\`ch05-q0083\`)!
- **Reserved Keyword Trap (\`ch05-q0095\`)**: Keywords like \`while\`, \`class\`, \`int\` CANNOT be used as class or variable names (\`public class while\` is a syntax error on line 1!).
- **Bitwise Shift + Byte Cast Trap (\`ch05-q0118\`)**: In Java, \`byte x = 64; byte y = (byte)(x << 4);\`. First \`x\` is promoted to 32-bit \`int\` (\`64 = 0000...0100_0000\`). Shifting left by 4 gives \`64 * 16 = 1024 = 0x00000400\` (binary \`0100_0000_0000\`). Narrowing cast to 8-bit \`byte\` keeps ONLY the lowest 8 bits \`0000_0000\` = **\`0\`**!

### Arrays & String Concatenation Exam Traps
- **Array length is a FIELD, String length is a METHOD (\`ch05-q0091\`)**:
  - \`arr.length\` (NO parentheses!) vs \`str.length()\` (WITH parentheses!).
- **Default Initialization (\`ch05-q0099\`)**: Heap arrays and instance fields get automatic default values: \`0\` for numbers, \`false\` for boolean, \`'\\u0000'\` for char, and **\`null\`** for object references like \`String[] var1 = new String[3];\` -> \`var1[1]\` prints \`null\`.
- **Left-to-Right String Concatenation (\`ch05-q0113\`)**:
  - \`"exam" + 9 + 9 + 9\` evaluates left-to-right: \`("exam" + 9) -> "exam9"\`, then \`"exam99"\`, then **\`"exam999"\`**!
  - Contrast: \`9 + 9 + 9 + "exam"\` evaluates arithmetic first -> \`"27exam"\`!
- **\`==\` vs \`.equals()\` (\`ch05-q0101\`)**: \`==\` compares **object references** (memory addresses), while \`.equals()\` compares **logical content** (when properly overridden — watch out for overloading \`equals(Good n)\` vs overriding \`equals(Object o)\`!).`,
    keyPoints: [
      'Java compiler (`javac`) translates `.java` source into platform-independent Bytecode (`.class`) for JVM (ch05-q0097, ch05-q0116).',
      '`javap` disassembles `.class` files (ch05-q0114).',
      'Java is strongly typed; `while(1)` is ILLEGAL (must be boolean); `=>` is an invalid relational operator (use `>=`).',
      'Arrays use `.length` (property, no brackets), while Strings use `.length()` (method) (ch05-q0091).',
      'Default value of uninitialized `String[]` array elements is `null` (ch05-q0099).',
      'All functions in Java MUST reside inside a class and are called methods (ch05-q0121).',
      'Garbage Collection automatically frees heap objects once zero live references point to them (ch05-q0090).',
    ],
    tables: [
      {
        title: 'Java Primitive Data Types & Default Values',
        headers: ['Type', 'Size (Bytes / Bits)', 'Range / Representation', 'Default Field Value'],
        rows: [
          ['byte', '1 byte (8 bits)', '-128 to +127 (2’s complement)', '0'],
          ['short', '2 bytes (16 bits)', '-32,768 to +32,767', '0'],
          ['int', '4 bytes (32 bits)', '-2^31 to 2^31 - 1', '0'],
          ['long', '8 bytes (64 bits)', '-2^63 to 2^63 - 1', '0L'],
          ['float', '4 bytes (32 bits)', 'IEEE 754 single precision', '0.0f'],
          ['double', '8 bytes (64 bits)', 'IEEE 754 double precision', '0.0d'],
          ['char', '2 bytes (16 bits)', '0 to 65,535 (unsigned Unicode UTF-16)', "'\\u0000'"],
          ['boolean', 'JVM dependent (1 bit logical)', 'true or false ONLY', 'false'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Classic Java Exam Tracing Traps (String +, Bit Shift, Array Default, Loop Convergence)',
        language: 'java',
        code: `public class JavaTraps {
    public static void main(String[] args) {
        // Trap 1: Left-to-right string concatenation (ch05-q0113)
        String s = "exam" + 9 + 9 + 9;
        System.out.println(s);

        // Trap 2: Bitwise shift & narrowing byte cast (ch05-q0118)
        byte x = 64;
        byte y = (byte) (x << 4); // 64 * 16 = 1024 = 0x400 -> lower byte = 0
        System.out.println("y = " + y);

        // Trap 3: Default value of String array (ch05-q0099)
        String[] arr = new String[3];
        System.out.println("arr[1] = " + arr[1] + ", len = " + arr.length);

        // Trap 4: Midpoint convergence loop (ch05-q0122)
        int m = 1000, k = 3000;
        while (++m < --k);
        System.out.println("m = " + m);
    }
}`,
        output: `exam999
y = 0
arr[1] = null, len = 3
m = 2000`,
        explanation:
          'Covers four verbatim exam patterns from the original PDF: string concatenation associativity, 8-bit truncation of `1024` to `0`, `null` default for object arrays with `.length` property, and `++m < --k` meeting exactly at `(1000 + 3000) / 2 = 2000`.',
      },
    ],
    diagrams: [
      {
        title: 'JDK / JRE / JVM Layered Architecture',
        caption: 'JDK wraps JRE and developer tools; JRE wraps JVM and core Java APIs.',
        ascii: `+--------------------------------------------------+
|  JDK (Java Development Kit)                      |
|  Tools: javac, java, javap, javadoc, jdb         |
|  +--------------------------------------------+  |
|  |  JRE (Java Runtime Environment)            |  |
|  |  Standard Libraries (java.lang, java.util) |  |
|  |  +--------------------------------------+  |  |
|  |  |  JVM (Java Virtual Machine)          |  |  |
|  |  |  ClassLoader | Interpreter+JIT | GC  |  |  |
|  |  +--------------------------------------+  |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Recursive Java Function (McCarthy-Style, ch05-q0109)',
        problem:
          'Trace `static int CBSE(int x) { if (x < 100) x = CBSE(x + 10); return (x - 1); }` when called as `CBSE(60)`.',
        steps: [
          'Step 1: `CBSE(60)` calls `CBSE(70)` -> calls `CBSE(80)` -> calls `CBSE(90)` -> calls `CBSE(100)`.',
          'Step 2: In `CBSE(100)`, `100 < 100` is false -> returns `100 - 1 = 99`.',
          'Step 3: Unwinding `CBSE(90)`: receives `x = 99`, returns `99 - 1 = 98`.',
          'Step 4: Unwinding `CBSE(80)`: returns `98 - 1 = 97`.',
          'Step 5: Unwinding `CBSE(70)`: returns `97 - 1 = 96`.',
          'Step 6: Unwinding `CBSE(60)`: returns `96 - 1 = 95`.',
        ],
        finalAnswer: 'Output is `95`. (In general, 5 recursive frames each subtract 1 from 100: `100 - 5 = 95`.)',
      },
    ],
    commonMisconceptions: [
      'Trap: "Java is purely interpreted." Nuance: Modern JVMs (HotSpot) combine a bytecode interpreter with a **JIT (Just-In-Time) compiler** that compiles hot bytecode paths into native machine code for high speed.',
      'Trap: "Local variables in Java get default value 0." FALSE! Only class/instance fields and array elements receive automatic defaults; reading an uninitialized local variable is a **compile-time error**!',
    ],
    examTips: [
      'For `while(++m < --k);` starting at `m=1000, k=3000` (ch05-q0122), immediately compute midpoint `(1000 + 3000)/2 = 2000`! (When m=1999, k=2001 -> ++m=2000 < --k=2000 is false -> loop ends with m=2000.)',
      'Watch out for `X.length()` on an array in error-spotting questions (ch05-q0091) — arrays ALWAYS use `X.length` without parentheses.',
    ],
    realWorldApplications: [
      'JVM powers enterprise backends (Spring Boot), Android ecosystem (ART/Dalvik bytecode heritage), and big-data platforms (Apache Kafka, Hadoop, Spark).',
    ],
    connectionsToOtherTopics: [
      'Builds straight into Java OOP, Interfaces, Exceptions, Streams, Multithreading & Collections (th-05-07-02).',
    ],
    pdfQuestionIds: [
      'ch05-q0083', 'ch05-q0087', 'ch05-q0090', 'ch05-q0091', 'ch05-q0092', 'ch05-q0095',
      'ch05-q0097', 'ch05-q0098', 'ch05-q0099', 'ch05-q0101', 'ch05-q0102', 'ch05-q0103',
      'ch05-q0104', 'ch05-q0105', 'ch05-q0109', 'ch05-q0110', 'ch05-q0113', 'ch05-q0114',
      'ch05-q0116', 'ch05-q0117', 'ch05-q0118', 'ch05-q0121', 'ch05-q0122',
    ],
  },
  {
    subChapterId: '05-07',
    topicId: 'th-05-07-02',
    title: 'Java OOP, Inheritance, Interfaces, Packages, Exception Handling, I/O Streams, Multithreading & Collections',
    summaryIntro:
      'Java enforces a disciplined single-inheritance class hierarchy rooted at `java.lang.Object`, complemented by multiple interface implementation, structured exception handling, character/byte I/O streams, built-in asynchronous multithreading, and the Collections Framework.',
    definitions: [
      {
        term: '`java.lang.Object`',
        englishDefinition:
          'The universal cosmic root superclass of every class in Java. Every class without an explicit `extends` clause implicitly inherits `Object` and its core methods (`toString()`, `equals()`, `hashCode()`, `getClass()`, `wait()`, `notify()`).',
        hinglishExplanation:
          'Java mein har ek class (built-in ya user-defined) ka sabse upar wala parent class `java.lang.Object` hota hai.',
      },
      {
        term: '`super` and `final` Keywords',
        englishDefinition:
          '`super` refers to the immediate superclass (used to invoke parent constructors `super(...)`, overridden parent methods, or shadowed fields). `final` makes a variable a constant, prevents a method from being overridden, and prevents a class from being subclassed (inherited).',
        hinglishExplanation:
          '`super` child class ke andar se parent class ko refer karta hai. `final` ka 3-in-1 role hai: `final` variable = constant, `final` method = override nahi hoga, aur `final` class = inherit/subclass nahi hoga (jaise `String` class final hai).',
      },
      {
        term: 'Checked vs Unchecked Exceptions',
        englishDefinition:
          'Checked exceptions (subclasses of `Exception` excluding `RuntimeException`, e.g., `IOException`, `SQLException`) must be explicitly caught or declared with `throws` at compile time. Unchecked exceptions (`RuntimeException` like `NullPointerException`, `ArithmeticException`, and `Error`) are not enforced at compile time.',
        hinglishExplanation:
          'Checked exceptions ko compiler zabardasti `try-catch` ya `throws` se handle karwata hai (jaise file na milne par `IOException`). Unchecked exceptions runtime logic bugs hote hain (jaise `NullPointerException` ya divide-by-zero).',
      },
      {
        term: 'Byte Streams vs Character Streams',
        englishDefinition:
          'Byte streams (`InputStream` / `OutputStream` subclasses like `FileInputStream`) perform raw 8-bit binary I/O. Character streams (`Reader` / `Writer` subclasses like `BufferedReader`, `FileReader`, `PrintWriter`) perform 16-bit Unicode text I/O.',
        hinglishExplanation:
          'Image/audio jaisi binary files ke liye Byte Streams (`InputStream`/`OutputStream`) aur text files ke liye 16-bit Unicode Character Streams (jaise `BufferedReader`, `FileWriter`) use hote hain.',
      },
    ],
    detailedContent: `### Inheritance, \`abstract\`, \`final\`, and \`interface\` Rules in Java
- **Inheritance Keyword**: Java uses **\`extends\`** for class-to-class (and interface-to-interface) inheritance, and **\`implements\`** when a class implements one or more interfaces (\`ch05-q0100\`).
- **Abstract Classes & Methods (\`ch05-q0078\`, \`ch05-q0107\`)**:
  - Proper abstract method syntax: \`public abstract void method();\` (semicolon, NO curly braces!).
  - An abstract class CANNOT be instantiated with \`new\`; it exists solely to be extended by concrete subclasses.
- **Interface Rules (\`ch05-q0112\`)**:
  - Every classic interface method is implicitly \`public abstract\`, and every field is \`public static final\`.
  - **Crucial Exam Trap**: When a class implements an interface method, it **MUST explicitly declare that method \`public\`**! Leaving it default (package-private) narrows visibility and causes a **compile error**.
- **\`final\` Rules (\`ch05-q0081\`, \`ch05-q0106\`, \`ch05-q0115\`)**:
  - \`final class\` -> CANNOT be subclassed/extended (e.g., \`String\`, \`Math\`, \`Integer\`).
  - \`final method\` -> CANNOT be overridden by subclasses.
  - \`final variable\` -> Value can be assigned only once (constant).

### Packages & Exception Handling
- **Packages** (\`package com.app.model;\`, \`import java.util.*;\`): Namespace + access-control containers preventing naming conflicts; \`java.lang\` is imported automatically in every Java file.
- **Exception Handling (\`try-catch-finally-throw-throws\`)** (\`ch05-q0080\`, \`ch05-q0088\`):
  - \`try\`: Guards risky statements.
  - \`catch (ExceptionType e)\`: Receives the thrown exception object containing diagnostic details/message.
  - \`finally\`: Always executes (whether an exception occurred or not) — ideal for closing files/DB connections (except if \`System.exit(0)\` is called).
  - \`throw\`: Explicitly throws one exception instance inside a method; \`throws\`: Declares exception types in a method header.

### Multithreading & Collections Framework Overview
- **Multithreading (\`ch05-q0111\`)**: Java has built-in thread support (\`extends Thread\` or \`implements Runnable\`) enabling the entire runtime environment to be **asynchronous**! Thread lifecycle: *New -> Runnable -> Running -> Blocked/Waiting -> Terminated*. Use \`synchronized\` to prevent race conditions.
- **Java Collections Framework (\`java.util\`)**:
  - **\`List\`** (ordered, duplicates allowed): \`ArrayList\` (O(1) random access), \`LinkedList\`, \`Vector\`.
  - **\`Set\`** (unique elements only): \`HashSet\` (O(1) avg), \`LinkedHashSet\`, \`TreeSet\` (sorted Red-Black tree, O(log n)).
  - **\`Map\`** (key-value pairs, unique keys): \`HashMap\`, \`TreeMap\`, \`Hashtable\` (synchronized, no null keys/values).
- **Quick Acronym Note (\`ch05-q0089\`)**: **JESS** = **Java Expert System Shell** (rule engine written in Java for AI Expert Systems).`,
    keyPoints: [
      'Root superclass of ALL Java classes is `java.lang.Object` (ch05-q0093).',
      'Java uses `extends` for inheritance and `super` to access superclass members/constructors (ch05-q0086, ch05-q0100).',
      'A `final` class cannot be subclassed; a `final` method cannot be overridden (ch05-q0081, ch05-q0106, ch05-q0115).',
      'Implementing an interface method in a class MUST be declared `public` (ch05-q0112).',
      '`BufferedReader` is a Character Stream (subclass of `Reader`) (ch05-q0085).',
      'Java uses threads to make the runtime environment Asynchronous (ch05-q0111).',
      'JESS stands for Java Expert System Shell (ch05-q0089).',
    ],
    tables: [
      {
        title: 'Java `try-catch-finally-throw-throws` Keyword Roles',
        headers: ['Keyword', 'Purpose', 'Placement'],
        rows: [
          ['try', 'Encloses code that might throw an exception', 'Method/block body'],
          ['catch', 'Handles a thrown exception and inspects its message/state', 'Immediately after `try`'],
          ['finally', 'Cleanup block guaranteed to execute regardless of exception', 'After `try`/`catch`'],
          ['throw', 'Actively throws a single exception object (`throw new IOException()`)', 'Inside method body'],
          ['throws', 'Declares checked exceptions a method may propagate to caller', 'Method signature header'],
        ],
      },
      {
        title: 'Java Collections Framework Core Interfaces',
        headers: ['Interface', 'Duplicates?', 'Order', 'Key Implementations'],
        rows: [
          ['List', 'Allowed', 'Insertion / Index order', 'ArrayList, LinkedList, Vector'],
          ['Set', 'Not Allowed', 'Unordered / Sorted', 'HashSet, LinkedHashSet, TreeSet'],
          ['Queue / Deque', 'Allowed', 'FIFO / Priority order', 'PriorityQueue, ArrayDeque'],
          ['Map', 'Keys unique, Values may duplicate', 'Key-Value pairs', 'HashMap, TreeMap, ConcurrentHashMap'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Interface Implementation, `super`, Exception Handling & Character Stream in Java',
        language: 'java',
        code: `interface Printable {
    void print(); // implicitly public abstract
}

abstract class Document {
    protected String title;
    Document(String t) { this.title = t; }
    public abstract void render();
}

class Report extends Document implements Printable {
    Report(String t) { super(t); } // invoke parent constructor
    @Override public void render() { System.out.println("Rendering: " + title); }
    @Override public void print()  { System.out.println("Printing: " + title); } // MUST be public!
}

public class Demo {
    public static void main(String[] args) {
        Report r = new Report("Annual CS Audit");
        r.render();
        r.print();
        try {
            int x = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Handled: " + e.getMessage());
        } finally {
            System.out.println("Cleanup done");
        }
    }
}`,
        output: `Rendering: Annual CS Audit
Printing: Annual CS Audit
Handled: / by zero
Cleanup done`,
        explanation:
          'Demonstrates `abstract` class with constructor called via `super(t)`, `implements Printable` with mandatory `public` access on `print()`, and `try-catch-finally` exception recovery.',
      },
    ],
    commonMisconceptions: [
      'Trap: "In Java, `private` members can be accessed by subclasses." FALSE (ch05-q0084) — `private` members are accessible ONLY to other members of the exact same class!',
      'Trap: "`final`, `finally`, and `finalize()` are related." NO! `final` is a modifier (constant/no-override/no-subclass), `finally` is an exception cleanup block, and `finalize()` was a deprecated GC callback method on `Object`.',
    ],
    examTips: [
      'ch05-q0078: Exact abstract method declaration syntax in Java = `public abstract void method();` (no body!).',
      'ch05-q0085: Character stream = `BufferedReader` (if it ends with `Reader`/`Writer`, it is a Character Stream; if it ends with `InputStream`/`OutputStream`, it is a Byte Stream!).',
      'ch05-q0112: Implemented interface method MUST be `public`!',
    ],
    realWorldApplications: [
      'Enterprise Java web servers handle thousands of concurrent user HTTP requests asynchronously via thread pools, Collections (`ConcurrentHashMap`), and buffered I/O streams.',
    ],
    connectionsToOtherTopics: [
      'Prepares the ground for Enterprise JavaBeans (05-08) and Java Internet Technologies — Applets, Servlets, JDBC, Sockets & RMI (05-09).',
    ],
    pdfQuestionIds: [
      'ch05-q0078', 'ch05-q0079', 'ch05-q0080', 'ch05-q0081', 'ch05-q0082', 'ch05-q0084',
      'ch05-q0085', 'ch05-q0086', 'ch05-q0088', 'ch05-q0089', 'ch05-q0093', 'ch05-q0094',
      'ch05-q0096', 'ch05-q0100', 'ch05-q0106', 'ch05-q0107', 'ch05-q0108', 'ch05-q0111',
      'ch05-q0112', 'ch05-q0115', 'ch05-q0119', 'ch05-q0120',
    ],
  },

  // =========================================================================
  // 05-08: Enterprise Java Beans (EJB) (2 PDF Qs: ch05-q0123 .. ch05-q0124)
  // =========================================================================
  {
    subChapterId: '05-08',
    topicId: 'th-05-08-01',
    title: 'Enterprise JavaBeans (EJB) Architecture, Bean Types, Deployment Descriptors & J2EE Ecosystem',
    summaryIntro:
      'Enterprise JavaBeans (EJB) is the server-side component architecture of J2EE / Jakarta EE designed to build scalable, transactional, secure, and distributed multi-tier enterprise business applications without forcing developers to write low-level middleware plumbing.',
    definitions: [
      {
        term: 'Enterprise JavaBean (EJB)',
        englishDefinition:
          'A managed server-side Java software component that encapsulates business logic and executes inside an EJB Container (Application Server), which automatically provides transactions, security, concurrency, lifecycle pooling, and remote access.',
        hinglishExplanation:
          'EJB server-side Java components hote hain jo business logic (jaise bank transfer ya order processing) sambhalte hain. Inhe EJB Container chalata hai jo security, transactions, aur database pooling jaise mushkil kaam automatic kar deta hai.',
      },
      {
        term: 'EJB Container',
        englishDefinition:
          'The runtime environment inside a J2EE/Jakarta EE application server (e.g., WildFly, GlassFish, WebLogic) that manages EJB instances, intercepts client calls, enforces declarative security/ACID transactions, and provides JNDI naming services.',
        hinglishExplanation:
          'Client kabhi seedha EJB object se baat nahi karta — beech mein EJB Container ek smart manager ki tarah baitha hota hai jo har call par security check, transaction commit/rollback, aur object pooling handle karta hai.',
      },
      {
        term: 'JNDI (Java Naming and Directory Interface)',
        englishDefinition:
          'A standard Java API that allows Java applications and EJBs to discover and look up distributed resources, objects, and services (such as DataSources or Remote EJBs) by logical name across directory services (LDAP, DNS, RMI registry).',
        hinglishExplanation:
          'JNDI Java ka phonebook (directory service API) hai: client ko server ka IP/object location yaad rakhne ki zaroorat nahi, woh sirf logical naam se JNDI lookup karke EJB ya DB DataSource dhoondh leta hai.',
      },
    ],
    detailedContent: `### Classic EJB Component Anatomy (Direct PDF Question!)
In the foundational EJB 2.x specification (frequently tested in Indian CS competitive exams, \`ch05-q0123\`), **every EJB class file has**:
1. **Two Accompanying Interfaces**:
   - **Home Interface** (\`EJBHome\` / \`EJBLocalHome\`): Lifecycle factory methods (\`create()\`, \`findByPrimaryKey()\`, \`remove()\`).
   - **Component / Remote (or Local) Interface** (\`EJBObject\` / \`EJBLocalObject\`): Declares the actual business methods callable by clients.
2. **One Bean Implementation Class**: Implements the actual business logic.
3. **One XML Deployment Descriptor (\`ejb-jar.xml\`)**: Declares bean type, transaction attributes, security roles, and JNDI bindings declaratively.
*(Note: EJB 3.x / Jakarta Enterprise Beans simplified this using Java annotations like \`@Stateless\`, \`@Stateful\`, \`@MessageDriven\`, making XML optional while preserving the same container model.)*

### Three Types of Enterprise JavaBeans
1. **Session Beans** — encapsulate business workflow for a client:
   - **Stateless Session Bean (\`@Stateless\`)**: Maintains NO conversational state between calls; highly scalable via instance pooling (e.g., currency converter, tax calculator).
   - **Stateful Session Bean (\`@Stateful\`)**: Maintains client-specific state across multiple calls (e.g., online shopping cart).
   - **Singleton Session Bean (\`@Singleton\`, EJB 3.1+)**: Single shared instance per application (e.g., shared cache/configuration).
2. **Entity Beans** *(replaced by JPA — Java Persistence API in EJB 3.0+)*:
   - Represent persistent business data stored in a relational database table (e.g., \`Customer\`, \`Order\` rows). Supported CMP (Container-Managed Persistence) and BMP (Bean-Managed Persistence).
3. **Message-Driven Beans (MDB)** (\`@MessageDriven\`):
   - Asynchronous JMS (Java Message Service) consumers that have NO client interface; triggered automatically when messages arrive on a Queue or Topic.

### Core J2EE / Java Enterprise Terms (Tested in \`ch05-q0124\`)
- **JNDI**: API supporting naming and directory services to locate enterprise objects/resources.
- **RMI (Remote Method Invocation)**: Mechanism allowing an object in one JVM to invoke methods on an object running in another remote JVM over a network.
- **JRE**: Runtime environment providing libraries + JVM to run Java programs.
- **JDK**: Complete software development kit containing JRE + compilers/tools to develop Java programs.`,
    keyPoints: [
      'Every classic EJB class file has TWO accompanying interfaces (Home + Remote/Local) and ONE XML deployment descriptor (`ejb-jar.xml`) (ch05-q0123).',
      'Three EJB types: Session Beans (Stateless, Stateful, Singleton), Entity Beans (evolved into JPA), and Message-Driven Beans (async JMS).',
      'EJB Container automatically provides ACID transaction management, declarative security, pooling, concurrency, and lifecycle management.',
      'JNDI = Naming & Directory lookup API; RMI = Remote Method Invocation across JVMs (ch05-q0124).',
      'Do NOT confuse JavaBeans (simple reusable POJOs with getters/setters & no-arg constructor) with Enterprise JavaBeans (distributed server-side transactional components)!',
    ],
    tables: [
      {
        title: 'Comparison of the Three EJB Types',
        headers: ['EJB Type', 'Purpose', 'Statefulness', 'Client Communication'],
        rows: [
          ['Stateless Session Bean', 'Single-request business operations', 'No conversational state (pooled)', 'Synchronous (Local/Remote)'],
          ['Stateful Session Bean', 'Multi-step user session (e.g., Cart)', 'Maintains state per client', 'Synchronous (Local/Remote)'],
          ['Entity Bean / JPA Entity', 'Persistent DB table row mapping', 'Persistent in Database', 'Via EntityManager / Home'],
          ['Message-Driven Bean (MDB)', 'Background event / queue processing', 'Stateless', 'Asynchronous (JMS Queue/Topic)'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'Multi-Tier EJB Container Architecture',
        caption: 'Clients look up EJBs via JNDI and invoke business methods through Container-managed proxies.',
        ascii: `+---------------+     1. JNDI Lookup     +-----------------------------+
| Client Tier   | ---------------------> |  J2EE Application Server    |
| (Web/Desktop) |                        |  +-----------------------+  |
|               |  2. Remote/Local Call  |  |     EJB Container     |  |
|               | =====================> |  | [Security | Tx | Pool]|  |
+---------------+                        |  |  +-----------------+  |  |
                                         |  |  | Session / MDB   |  |  |
                                         |  |  +--------+--------+  |  |
                                         |  +-----------|-----------+  |
                                         +--------------|--------------+
                                                        v  (JDBC / JPA)
                                                 +--------------+
                                                 |  Database    |
                                                 +--------------+`,
      },
    ],
    commonMisconceptions: [
      'Trap: "JavaBeans and Enterprise JavaBeans are the same thing." FALSE! A JavaBean is a lightweight local component (private fields, public getters/setters, Serializable), whereas an EJB is a heavyweight distributed server-side component running inside an EJB Container.',
    ],
    examTips: [
      'ch05-q0123 verbatim fact: "Every EJB class file has -> Two accompanying interfaces and one XML file".',
      'ch05-q0124 match-the-following: JNDI (naming/directory API), RMI (remote object invocation), JRE (runtime support), JDK (development tools).',
    ],
    realWorldApplications: [
      'Core banking, telecom billing, and airline reservation backends use Jakarta EE / EJB containers (WildFly, WebLogic, WebSphere) for distributed ACID transactions.',
    ],
    connectionsToOtherTopics: [
      'Integrates directly with JDBC database access and RMI networking covered in 05-09.',
    ],
    pdfQuestionIds: ['ch05-q0123', 'ch05-q0124'],
  },

  // =========================================================================
  // 05-09: Java as Internet Programming Language (7 PDF Qs: ch05-q0125 .. ch05-q0131)
  // =========================================================================
  {
    subChapterId: '05-09',
    topicId: 'th-05-09-01',
    title: 'Java for the Internet: Applets, Servlets/JSP, JDBC, Networking/RMI & Web/GUI Scripting Essentials',
    summaryIntro:
      'Java gained rapid global adoption in the 1990s as the premier Internet programming language via browser-embedded Applets, server-side Servlets/JSP, uniform JDBC database connectivity, and clean TCP/UDP socket & RMI APIs. This topic also covers the closely linked PDF exam topics of JavaScript lexical/`this` scoping and Visual Basic GUI controls.',
    definitions: [
      {
        term: 'Java Applet',
        englishDefinition:
          'A small client-side Java program (subclass of `java.applet.Applet` or `javax.swing.JApplet`) embedded inside an HTML web page (using `<applet>` / `<object>`) and executed securely inside a sandboxed Java-capable web browser or `appletviewer`.',
        hinglishExplanation:
          'Applet ek chhota Java program hota hai jisme `main()` method nahi hota; yeh HTML page ke andar embed hokar browser ke sandbox mein run hota hai (client-side par).',
      },
      {
        term: 'Servlet & JSP (JavaServer Pages)',
        englishDefinition:
          'A Servlet is a server-side Java class running inside a Web Container (e.g., Apache Tomcat) that processes HTTP requests and generates dynamic responses. JSP lets developers embed Java code/tags directly inside HTML templates, which the container compiles into a Servlet.',
        hinglishExplanation:
          'Applet client (browser) par chalta tha, jabki Servlet aur JSP web server (jaise Tomcat) par chalte hain aur dynamic HTML page bana kar browser ko bhejte hain.',
      },
      {
        term: 'JDBC (Java Database Connectivity)',
        englishDefinition:
          'A standard Java API (`java.sql`) providing a uniform, database-independent interface for connecting Java applications to relational databases, executing SQL statements, and processing `ResultSet` rows.',
        hinglishExplanation:
          'JDBC ek standard bridge (API) hai jiske zariye Java program bina code badle MySQL, Oracle, ya PostgreSQL kisi bhi relational database se connect hokar SQL queries chala sakta hai.',
      },
      {
        term: 'Java Sockets & RMI',
        englishDefinition:
          'The `java.net` package provides `Socket` (client TCP endpoint), `ServerSocket` (listening TCP server), `DatagramSocket` (UDP), and `URL` classes. RMI (`java.rmi`) provides higher-level object-oriented remote procedure calls between JVMs using Stubs and Skeletons.',
        hinglishExplanation:
          'Network par do computers ke beech raw data bhejne ke liye `Socket` / `ServerSocket` (TCP) use hote hain, aur agar door ke JVM par rakhe object ka seedha method call karna ho to RMI use hota hai.',
      },
    ],
    detailedContent: `### Java Applet Lifecycle (Guaranteed Exam Question!)
Unlike standalone Java applications that start at \`public static void main(String[] args)\`, an **Applet has NO \`main()\` method** and is embedded inside another host application/browser (\`ch05-q0126\`, \`ch05-q0127\`). Its exact 5-method lifecycle is:
1. **\`init()\`** — Called **FIRST** and **only once** when the applet is loaded (\`ch05-q0128\`); used for initializing variables, fonts, and parameters.
2. **\`start()\`** — Called right after \`init()\`, and again every time the user returns to the web page (starts animations/threads).
3. **\`paint(Graphics g)\`** — Invoked whenever the applet needs to redraw its visual area on screen (belongs to \`java.awt.Component\`).
4. **\`stop()\`** — Called whenever the user navigates away from the page or minimizes the browser (pauses threads).
5. **\`destroy()\`** — Called **only once** just before the browser unloads the applet permanently (releases resources).

### Servlets & JSP Lifecycle (Server-Side Counterpart)
Web Container invokes: \`init()\` (once) -> \`service(req, res)\` -> dispatches to \`doGet()\` / \`doPost()\` (for every HTTP request) -> \`destroy()\` (once on shutdown). Unlike Applets, Servlets have no browser plugin issues and replaced Applets in modern web systems.

### JDBC: The 5 Standard Steps & 4 Driver Types
**5 Steps to Connect via JDBC**:
1. Load & register the Driver (\`Class.forName(...)\`, auto-loaded since JDBC 4.0).
2. Establish Connection: \`Connection con = DriverManager.getConnection(url, user, pass);\`.
3. Create Statement: \`Statement\` / \`PreparedStatement\` (prevents SQL Injection!) / \`CallableStatement\` (stored procedures).
4. Execute Query: \`executeQuery()\` (SELECT -> returns \`ResultSet\`) or \`executeUpdate()\` (INSERT/UPDATE/DELETE -> returns row count).
5. Close resources (\`rs.close()\`, \`stmt.close()\`, \`con.close()\`).

**4 JDBC Driver Types**:
- **Type 1**: JDBC-ODBC Bridge (slow, requires ODBC client; removed in Java 8).
- **Type 2**: Native-API / Partly Java Driver (uses vendor C/C++ client libraries).
- **Type 3**: Network Protocol / Middleware All-Java Driver (pure Java, talks to middleware server).
- **Type 4**: Thin / Pure-Java Direct-to-Database Driver (fastest, most widely used in production!).

### Web Scripting & Classic GUI Controls Tested in Original PDF (05-09)
- **JavaScript \`this\` vs Lexical Scope (\`ch05-q0125\`)**:
  - In non-strict browser JS, a top-level \`var y = "12";\` attaches to the global \`window\` object. Inside a plain function call \`f()\`, \`this\` refers to \`window\` (so \`this.y\` is \`"12"\`!), while a nested function \`g()\` resolves unqualified \`y\` via **lexical closure scope** to \`f\`'s local \`var y = "6"\`!
- **Visual Basic (VB 6.0 & VB.NET) Essentials (\`ch05-q0129\`, \`ch05-q0130\`, \`ch05-q0131\`)**:
  - **\`TextBox\`** control both accepts user input AND displays output.
  - **\`Label\`** control displays read-only text/outputs; **\`Image\`** control can stretch/resize pictures when \`Stretch = True\`; **\`CommandButton\`** triggers click actions.
  - **Visual Basic 6.0** (1998) was the final classic COM-based version released before Microsoft transitioned to **Visual Basic .NET (VB.NET)**.`,
    keyPoints: [
      'An Applet is a Java program embedded in an HTML document and executed inside a Java-capable browser (ch05-q0126, ch05-q0127).',
      'First method invoked in an Applet lifecycle is `init()`, followed by `start()` -> `paint()` -> `stop()` -> `destroy()` (ch05-q0128).',
      'JDBC Type 4 (Thin / Pure-Java Driver) is the fastest and standard production driver; `PreparedStatement` prevents SQL injection.',
      'TCP networking uses `Socket` (client) and `ServerSocket` (server) in `java.net`.',
      'In browser JavaScript (non-strict), plain function call `f()` binds `this` to `window` (global), while nested `g()` uses lexical scope (ch05-q0125).',
      'In Visual Basic, `TextBox` accepts input AND displays output; `Visual Basic 6.0` was the final release before VB.NET (ch05-q0129, ch05-q0131).',
    ],
    tables: [
      {
        title: 'Java Applet vs Java Application vs Java Servlet',
        headers: ['Feature', 'Java Application', 'Java Applet', 'Java Servlet'],
        rows: [
          ['Execution Side', 'Standalone desktop/server JVM', 'Client-side (Web Browser)', 'Server-side (Web Container e.g. Tomcat)'],
          ['Entry Point', '`public static void main()`', '`init()` -> `start()` -> `paint()`', '`init()` -> `service()` (`doGet`/`doPost`)'],
          ['Security Model', 'Full OS access (by default)', 'Strict Browser Sandbox', 'Server-managed security'],
          ['HTML Embedding', 'None', 'Embedded in HTML page', 'Generates HTML dynamically'],
        ],
      },
      {
        title: 'Four JDBC Driver Types',
        headers: ['Type', 'Name', 'Pure Java?', 'Key Characteristic'],
        rows: [
          ['Type 1', 'JDBC-ODBC Bridge', 'No', 'Translates JDBC to ODBC; deprecated/removed in Java 8'],
          ['Type 2', 'Native-API Driver', 'No', 'Calls DB vendor native client C/C++ libraries'],
          ['Type 3', 'Network Protocol Driver', 'Yes', 'Uses a middleware server to translate calls'],
          ['Type 4', 'Thin / Native-Protocol Driver', 'Yes', 'Direct TCP socket protocol to DB; fastest & industry standard'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Java Applet Lifecycle Skeleton & JavaScript Scope Example (ch05-q0125)',
        language: 'javascript',
        code: `// JavaScript Scope & 'this' Trap (ch05-q0125)
var y = "12";        // global property (window.y in browser)
function f() {
    var y = "6";     // local to f()
    console.log("D1 (this.y):", this.y); // plain call -> 'this' = global -> "12"
    function g() {
        console.log("D2 (y):", y);       // lexical closure -> f's local y -> "6"
    }
    g();
}
f();`,
        output: `D1 (this.y): 12
D2 (y): 6`,
        explanation:
          'In browser non-strict JavaScript, invoking `f()` without an object receiver binds `this` to the global `window` object (`this.y === "12"`), whereas `g()` looks up `y` in its enclosing lexical scope (`f`), yielding `"6"`. (Total dialog/log calls M = 2.)',
      },
    ],
    diagrams: [
      {
        title: 'Java Applet Lifecycle State Transitions',
        caption: '`init()` and `destroy()` run once; `start()`/`stop()` may repeat as the user leaves and revisits the page.',
        ascii: `[Born] --init()--> [Initialized] --start()--> [Running / paint()]
                                                   ^       |
                                         start()   |       | stop()
                                                   |       v
                                                [Idle / Stopped]
                                                        |
                                                   destroy()
                                                        v
                                                     [Dead]`,
      },
    ],
    commonMisconceptions: [
      'Trap: "Applets begin execution at `main()` or `start()`." FALSE! An Applet has NO `main()`, and `init()` is ALWAYS the first lifecycle method called (`ch05-q0128`).',
      'Trap: "`Label` in Visual Basic cannot display output." FALSE (`ch05-q0130`) — `Label` displays read-only output text, whereas `TextBox` both accepts user input and displays output.',
    ],
    examTips: [
      'ch05-q0128: First method called by an Applet = `init()`.',
      'ch05-q0125: Memorize the exact JS output: M = 2 alerts; D1 prints `"12"` (global `this.y`), D2 prints `"6"` (lexical `y`).',
      'ch05-q0131: Final classic Visual Basic version before VB.NET = Visual Basic 6.0.',
    ],
    realWorldApplications: [
      'While browser Applets were deprecated for security reasons, Servlets, JSP, JDBC Type-4 drivers, and Java TCP/HTTP networking remain the backbone of modern enterprise Java web frameworks (Spring MVC, Jakarta EE).',
    ],
    connectionsToOtherTopics: [
      'Completes the Java & OOP stack begun in 05-07 and 05-08, linking directly to Computer Networks (Sockets/HTTP) and DBMS (JDBC/SQL).',
    ],
    pdfQuestionIds: [
      'ch05-q0125', 'ch05-q0126', 'ch05-q0127', 'ch05-q0128', 'ch05-q0129', 'ch05-q0130', 'ch05-q0131',
    ],
  },
];

const learningChecklist = [
  'Distinguish all four OOP pillars (Encapsulation, Abstraction, Inheritance, Polymorphism) and explain why a Class is an Abstract Data Type (ADT).',
  'Differentiate Pure OOP (Smalltalk) from Hybrid OOP (C++, Java) and explain Message Passing and Namespaces.',
  'Apply C++ and Java access specifiers (`private`, `protected`, `public`, package-private) and explain why Encapsulation maximizes cohesion and minimizes coupling.',
  'Compare Compile-Time Polymorphism (Function Overloading, Operator Overloading, Templates) with Run-Time Polymorphism (Method Overriding, `virtual` functions, `vptr`/`vtable`, `final`).',
  'Read and draw UML Structural (Class) and Behavioral (Use Case, Sequence with dashed lifelines, Activity, State) diagrams, and distinguish Association, Aggregation (◇), and Composition (◆).',
  'Apply SOLID design principles, identify core GoF patterns (Singleton, Factory, Observer, Strategy, Adapter), and decide between Abstract Classes and Interfaces.',
  'Trace C++ Public/Protected/Private inheritance tables, Diamond Problem resolution via Virtual Base Classes, Constructor/Destructor call order, Copy Constructors, `this`, `static`, `const`, Templates, and `try-throw-catch`.',
  'Explain JVM/JRE/JDK architecture, Bytecode, `javap`, Garbage Collection, primitive overflow (`byte` shifts), String concatenation, array `.length`, and trace recursive Java code accurately.',
  'Use Java OOP features (`java.lang.Object`, `extends`, `super`, `final`, `abstract`, `interface` public methods), Exceptions, Character/Byte I/O streams, Multithreading, and Collections.',
  'Describe EJB architecture (Home + Remote/Local interfaces + `ejb-jar.xml`, Session/Entity/MDB beans, JNDI, RMI) and Java Internet tech (Applet lifecycle `init()->start()->paint()->stop()->destroy()`, Servlets, JDBC 5 steps & 4 drivers, Sockets).',
];

const importantConceptsToRemember = [
  {
    category: 'Definition',
    title: 'Class as ADT & Object as Instance',
    detail: 'A Class is an Abstract Data Type / blueprint; an Object is its runtime instance communicating via Message Passing.',
  },
  {
    category: 'Rule',
    title: 'Constructors Have NO Return Type',
    detail: 'Constructors have neither `void` nor any return type, are invoked automatically on object creation, and must be `public` for external instantiation.',
  },
  {
    category: 'Rule',
    title: 'Encapsulation Drives Cohesion & Coupling',
    detail: 'Module design maximizes Cohesion and minimizes Coupling primarily through Encapsulation (Data Hiding).',
  },
  {
    category: 'Difference',
    title: 'Compile-Time vs Run-Time Polymorphism',
    detail: 'Compile-time (early binding) uses Overloading & Templates; Run-time (late binding) in C++ requires Inheritance + `virtual` functions + Base pointer/reference (`vtable`).',
  },
  {
    category: 'Rule',
    title: '5 Non-Overloadable C++ Operators',
    detail: 'Scope resolution `::`, dot `.`, pointer-to-member `.*`, ternary `?:`, and `sizeof` CANNOT be overloaded in C++.',
  },
  {
    category: 'Difference',
    title: 'Aggregation (◇) vs Composition (◆)',
    detail: 'Aggregation is a weak "part-whole" relationship where parts survive independently; Composition is strong full-ownership where destroying the whole destroys its parts.',
  },
  {
    category: 'Rule',
    title: 'Private Members in Inheritance',
    detail: 'Base class `private` members ARE inherited into the derived object’s memory, but are NEVER directly accessible in derived classes under any inheritance mode.',
  },
  {
    category: 'Rule',
    title: 'Abstract Class & Pure Virtual Function',
    detail: 'Declaring at least one pure virtual function (`= 0`) makes a C++ class Abstract; an abstract class can NEVER be instantiated with `new`, though pointers/references to it are valid.',
  },
  {
    category: 'Fact',
    title: 'Java Root Class, Bytecode & `javap`',
    detail: '`java.lang.Object` is the parent of all Java classes; `javac` outputs Bytecode (`.class`); `javap` disassembles `.class` files.',
  },
  {
    category: 'Rule',
    title: 'Java `final` & Interface Methods',
    detail: '`final` class cannot be subclassed; `final` method cannot be overridden; implemented interface methods MUST be declared `public`; arrays use `.length` (field), Strings use `.length()` (method).',
  },
  {
    category: 'Fact',
    title: 'Classic EJB Packaging & J2EE Acronyms',
    detail: 'Every classic EJB class has 2 accompanying interfaces (Home + Remote/Local) and 1 XML file (`ejb-jar.xml`). JNDI = Naming/Directory API; RMI = Remote Method Invocation.',
  },
  {
    category: 'Rule',
    title: 'Java Applet Lifecycle Order',
    detail: 'Applets have NO `main()`, are embedded in HTML, and always call `init()` first -> `start()` -> `paint()` -> `stop()` -> `destroy()`.',
  },
];

writeTheoryChapter({
  chapterId: '05',
  overview:
    'Chapter 05 (Object Oriented Techniques, Book Pages 238–258, 131 Original PDF MCQs) builds complete mastery over the Object-Oriented paradigm from conceptual foundations to production C++, UML/SOLID design, Core Java, Enterprise JavaBeans (EJB), and Internet programming. Every topic is anchored directly to the 9 original subchapters and exam traps while teaching concepts intuitively in crisp English definitions and simple Hinglish explanations.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH05_REFERENCES,
});
