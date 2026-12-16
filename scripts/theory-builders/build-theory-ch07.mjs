// Textbook-level Complete Theory Builder for Chapter 07: Database Management System (DBMS)
// Grounded strictly in all 435 original PDF MCQs (public/data/chapters/ch-07.json).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH07_REFS = [
  'Silberschatz, Korth & Sudarshan — Database System Concepts (7th Ed., McGraw-Hill)',
  'Elmasri & Navathe — Fundamentals of Database Systems (7th Ed., Pearson)',
  'NCERT Class 12 Computer Science — Chapters 8 & 9 (Database Concepts & Structured Query Language)',
  'Raghu Ramakrishnan & Johannes Gehrke — Database Management Systems (3rd Ed., McGraw-Hill)',
];

const topics = [
  // =========================================================================
  // SUBCHAPTER 07-01: Database Systems, View of Data Models, Database Languages
  // =========================================================================
  {
    subChapterId: '07-01',
    topicId: 'th-07-01-01',
    title: 'Database Systems, File-Processing Drawbacks, CRUD & Data Dictionary',
    summaryIntro:
      'Understanding why modern organizations moved from flat file-processing systems to Database Management Systems (DBMS), along with core storage concepts like Metadata, Data Dictionary, CRUD operations, and physical storage organization.',
    definitions: [
      {
        term: 'Database',
        englishDefinition:
          'An organized, persistent, and logically coherent collection of interrelated data designed to be efficiently stored, retrieved, managed, and updated by multiple users and applications.',
        hinglishExplanation:
          'Database ek well-organized digital almari (cabinet) hai jahan related data ko structured tarike se rakha jata hai taaki kabhi bhi fast search, update ya report generation ho sake.',
      },
      {
        term: 'Database Management System (DBMS)',
        englishDefinition:
          'A general-purpose software system that acts as an interface between database applications/users and the physical database, enabling definition, creation, querying, updating, security, and concurrency control of data.',
        hinglishExplanation:
          'DBMS woh manager software hai (jaise MySQL, Oracle, PostgreSQL, SQL Server) jo user applications aur actual disk par stored database ke beech bridge ka kaam karta hai. Google ek search engine hai, DBMS nahi.',
      },
      {
        term: 'Metadata & Data Dictionary (System Catalog)',
        englishDefinition:
          'Metadata is "data about data" describing table names, column data types, constraints, indexes, and access privileges. The Data Dictionary (or Data Catalog) is a system database repository that stores all this metadata.',
        hinglishExplanation:
          'Jaise book ke aage Table of Contents aur Index hota hai, waise hi database ke baare mein saari jaankari (kaunsi table hai, kaunsa column INT hai, kaun Primary Key hai) Metadata kehlati hai aur Data Dictionary / Data Catalog mein store hoti hai.',
      },
      {
        term: 'CRUD Operations',
        englishDefinition:
          'The four fundamental persistent storage operations supported by every DBMS: Create (INSERT), Read (SELECT), Update (UPDATE), and Delete (DELETE).',
        hinglishExplanation:
          'Kisi bhi database app mein char basic kaam hote hain: naya record dalna (Create), padhna (Read), badalna (Update), aur hatana (Delete).',
      },
      {
        term: 'Direct Access Storage Device (DASD) & Defragmentation',
        englishDefinition:
          'DASD refers to secondary storage devices (such as HDDs and SSDs) that allow reading or writing any physical block directly via its address without sequential scanning. Defragmentation relocates scattered non-contiguous data blocks into fewer contiguous blocks for faster I/O.',
        hinglishExplanation:
          'Hard disk (DASD) mein seedhe kisi bhi block par jump kar sakte hain, jabki Magnetic Tape sirf sequential access deta hai (backup/archival ke liye best). Jab file ke tukde disk par bikhar jaate hain toh unhe ek saath jodna Defragmentation kehlata hai.',
      },
    ],
    detailedContent: `### 1. From Traditional File-Processing Systems to DBMS

Before DBMS emerged, organizations stored data in separate OS flat files (e.g., an Accounts file, a Library file, and an Examination file in a university). Storing the same student's address in multiple places wastes disk space and causes **data inconsistency** when one copy is updated and another is not.

**Major Drawbacks of Traditional File Systems (frequently tested in exams):**
1. **Data Redundancy & Inconsistency:** Duplicate copies across departments waste storage and quickly become mismatched.
2. **Difficulty in Accessing Data:** Every new ad-hoc report requires writing a brand-new custom application program.
3. **Data Isolation:** Data is scattered in different files and incompatible formats, making cross-file queries painful.
4. **Integrity Problems:** Enforcing rules like \`balance >= 0\` requires hardcoding checks inside every program rather than declaring them once in the schema.
5. **Atomicity Problems:** If a power failure occurs mid-way through a bank transfer (debit done, credit pending), flat files cannot automatically roll back partial updates.
6. **Concurrent-Access Anomalies:** Two clerks withdrawing from the same account simultaneously can overwrite each other's updates without locking.
7. **Security Problems:** Flat files offer coarse file-level permissions rather than table/column/row-level role privileges.

### 2. Core Functions, Utilities & Elements of a DBMS

A DBMS sits between the **database application** and the **database**. Its core elements include data, hardware, software, users, and procedures (note: a **Frontend UI** is an external client layer, not an internal element of a database, and **Analyzing Code** or **Process Organization** are NOT DBMS utilities — Process Organization belongs to an Operating System!).

Modern databases support **multi-user concurrent access** (never single-user access only) and can store structured text/numbers as well as **unstructured binary data** using specialized data types like **RAW** (Oracle), **BLOB** (Binary Large Object), or **OLE Object** (MS Access).

**Database Development Life Cycle (DDLC)** governs end-to-end engineering of a database system: Planning -> Requirement Analysis -> Conceptual/Logical/Physical Design -> Implementation -> Testing -> Operation & Maintenance. To collect input cleanly from end users without exposing raw tables, database applications provide **Forms**.

### 3. File Organizations & Storage Media Basics

- **Sequential File Organization:** Records are maintained in the logical sequence of their primary key values. Great for batch processing, but inserting or updating a record often requires scanning or rewriting a large portion of the file. When data is frequently added/deleted, the **volatility** of the file is **High**.
- **Magnetic Tapes:** Sequential access only, very cheap per GB, store huge volumes, ideal for offline archival backups (NOT suitable for random real-time OLTP lookups).
- **Fixed Database Roles (SQL Server exam favorite):** Roles like \`db_accessadmin\` allow adding or removing database user IDs without granting full \`db_owner\` rights.`,
    keyPoints: [
      'DBMS acts as an interface between the database application and the physical database.',
      'Metadata = data about data; stored inside the Data Dictionary / System Catalog.',
      'CRUD stands for Create, Read, Update, Delete — the four foundational DML lifecycle actions.',
      'Traditional file system flaws: Redundancy, Inconsistency, Isolation, Integrity, Atomicity, Concurrency, and Security.',
      'Unstructured binary data in a column is stored using RAW / BLOB / VARBINARY types.',
      'Single-user access only, Process Organization, and Analysing Code are NOT DBMS features/functions.',
      'DASD = Direct Access Storage Device; DDLC = Database Development Life Cycle.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Traditional File Processing System vs DBMS',
        headers: ['Parameter', 'File Processing System', 'Database Management System (DBMS)'],
        rows: [
          ['Data Redundancy', 'High — duplicate copies across apps', 'Controlled / minimized via normalization'],
          ['Data Consistency', 'Poor — update in one file misses others', 'High — single source of truth + constraints'],
          ['Data Sharing & Concurrency', 'Limited; concurrent writes corrupt files', 'Multi-user concurrent access with locking/ACID'],
          ['Data Independence', 'None (program tied to file format)', 'Both Logical and Physical Data Independence'],
          ['Crash Recovery & Atomicity', 'Manual; partial updates persist', 'Automatic Rollback/Redo via transaction logs'],
          ['Security Granularity', 'OS file-level only', 'Role, view, table, column, and row-level'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'DBMS as an Interface Layer',
        caption: 'The DBMS mediates every request between user applications and physical disk files + System Catalog.',
        ascii: `+-----------------------+   +-----------------------+
|  End-User Forms / UI  |   | Application Programs  |
+-----------+-----------+   +-----------+-----------+
            |                           |
            +-------------+-------------+
                          v
     +-----------------------------------------+
     |   DBMS Engine (Query Proc, Storage,     |
     |   Transaction & Security Manager)       |
     +--------+-----------------------+--------+
              |                       |
              v                       v
   +---------------------+  +--------------------+
   |  Data Dictionary /  |  |  Stored Database   |
   |  System Catalog     |  |  (Tables, Indexes) |
   |  (Metadata)         |  |  on DASD (HDD/SSD) |
   +---------------------+  +--------------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'A Data Dictionary is read-only for normal users and automatically updated by the DBMS whenever DDL statements (CREATE, ALTER, DROP) execute.',
      'Even though DBMS minimizes redundancy, controlled redundancy (denormalization or foreign key repetition) is sometimes retained intentionally to link tables or speed up read-heavy reports.',
    ],
    commonMisconceptions: [
      'Misconception: "Google is a DBMS." Correction: Google is a web search engine; Oracle, MySQL, PostgreSQL, SQL Server, and IBM DB2 are DBMS products.',
      'Misconception: "Data Dictionary stores actual user rows." Correction: Data Dictionary stores ONLY Metadata (definitions/schemas/constraints), never actual business tuples.',
      'Misconception: "Isolation is a key attribute of good information." Correction: Good information attributes are Accuracy, Timeliness, Relevance, and Completeness — Isolation is a drawback of file systems (or an ACID transaction property).',
    ],
    examTips: [
      'If an MCQ asks "Which is NOT a feature/utility of DBMS?", immediately spot options like "Single-user access only", "Process Organization", or "Analysing Code".',
      'Watch for exact textbook wording: "Metadata = data about data", "Data Catalog = system database containing description of data", "RAW = unstructured data type in Oracle".',
      'Remember SQL Server fixed role: db_accessadmin adds/removes user IDs.',
    ],
    realWorldApplications: [
      'Core Banking Systems (CBS) use DBMS transactions so ATM withdrawals and UPI transfers never lose money mid-crash.',
      'IRCTC and airline reservation platforms rely on multi-user DBMS concurrency control to prevent double-booking the same seat.',
    ],
    connectionsToOtherTopics: [
      'File organization and indexing details connect directly to Topic 07-05-01 (B/B+ Trees & Hashing).',
      'Multi-user access and atomicity connect directly to Topic 07-04-02 (ACID Transactions).',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0003', 'ch07-q0004', 'ch07-q0008', 'ch07-q0009', 'ch07-q0012',
      'ch07-q0020', 'ch07-q0021', 'ch07-q0022', 'ch07-q0023', 'ch07-q0024',
      'ch07-q0025', 'ch07-q0026', 'ch07-q0027', 'ch07-q0028', 'ch07-q0029',
      'ch07-q0030', 'ch07-q0031', 'ch07-q0032', 'ch07-q0035', 'ch07-q0039',
      'ch07-q0044', 'ch07-q0046', 'ch07-q0048', 'ch07-q0051', 'ch07-q0052',
      'ch07-q0053', 'ch07-q0054', 'ch07-q0055', 'ch07-q0057', 'ch07-q0063',
      'ch07-q0064', 'ch07-q0069', 'ch07-q0072', 'ch07-q0073', 'ch07-q0076',
    ],
  },

  {
    subChapterId: '07-01',
    topicId: 'th-07-01-02',
    title: 'Data Models, Three-Schema Architecture & Database Languages',
    summaryIntro:
      'A complete tour of conceptual, record-based, and object/deductive data models, the ANSI-SPARC Three-Schema Architecture (External, Conceptual, Internal), Schema vs Instance, and Database Languages (DDL, DML, DCL, TCL).',
    definitions: [
      {
        term: 'Data Model',
        englishDefinition:
          'A collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints, providing the necessary means to achieve data abstraction.',
        hinglishExplanation:
          'Data Model ek blueprint language hai jo batati hai ki data ko kaise organize karenge, tables/objects ke beech kya rishta (relationship) hoga, aur kya rules (constraints) lagenge.',
      },
      {
        term: 'Database Schema vs Database Instance',
        englishDefinition:
          'The Database Schema is the logical structure or blueprint of the database (stored in the Data Dictionary, changes rarely). A Database Instance (or snapshot/state) is the actual collection of data stored in the database at a particular moment in time (changes frequently with inserts/updates/deletes).',
        hinglishExplanation:
          'Schema ko Class ya table ka design samjho (jaise Student table ke columns: RollNo, Name, Marks), jo lagbhag fixed rehta hai. Instance us table ke andar kisi exact time par bhare hue actual rows hain, jo har second badal sakte hain.',
      },
      {
        term: 'Three-Schema Architecture (View of Data)',
        englishDefinition:
          'The ANSI-SPARC framework separating a database into three levels of abstraction: Internal/Physical Level (how data is physically stored), Conceptual/Logical Level (what data is stored and its relationships), and External/View Level (customized user views hiding irrelevant/sensitive fields).',
        hinglishExplanation:
          'Teen layers mein data abstraction: Internal (sabse neeche — disk blocks, B+ tree, pointers), Conceptual (beech mein — saari tables, columns, relationships, storage details se free), aur External (sabse upar — alag-alag users ko unke kaam ka custom view dikhana).',
      },
      {
        term: 'DDL, DML, DCL & TCL',
        englishDefinition:
          'Database sub-languages: DDL (Data Definition Language) defines/modifies schema structure; DML (Data Manipulation Language) queries and modifies tuple data; DCL (Data Control Language) manages permissions; TCL (Transaction Control Language) controls transaction boundaries.',
        hinglishExplanation:
          'DDL = table ka dhancha banana/badalna (CREATE, ALTER, DROP, TRUNCATE). DML = data dekhna aur badalna (SELECT, INSERT, UPDATE, DELETE). DCL = security permissions (GRANT, REVOKE). TCL = save/undo transactions (COMMIT, ROLLBACK, SAVEPOINT).',
      },
    ],
    detailedContent: `### 1. Classification of Data Models

Exams repeatedly distinguish between **Conceptual (Object-based)** models and **Record-based** models:
1. **Conceptual / High-Level Models:**
   - **Entity-Relationship (E-R) Model:** Uses entities, attributes, and relationships. *Critical exam fact:* The **E-R Model is NOT a record-based data model** — it is a conceptual/object-based model!
   - **Object-Oriented Data Model (OODBMS):** Combines OOP concepts (encapsulation, inheritance, polymorphism, complex objects, OIDs) with database persistence. Offers realistic modeling of complex CAD/multimedia data and better code reuse.
2. **Record-Based Logical Models (3 classical types):**
   - **Hierarchical Model (Oldest Database Model):** Organizes data as an inverted **Tree** with **1:N parent-child relationships** (each child has at most one parent). Traditional customer filing cabinets follow this model. A **hashing function** is used to locate the **Root** record quickly. Example: IBM IMS.
   - **Network Model:** Organizes data as a **Directed Graph** allowing **M:N parent-child relationships** (a child/member can have multiple parents/owners). Standardized by CODASYL DBTG. Note: *Both Hierarchical and Network models support parent-child relationships!*
   - **Relational Model (E.F. Codd, 1970):** Organizes data into 2D tables (**Relations**), where rows are **Tuples**, columns are **Attributes**, column data types are **Domains**, number of attributes is **Degree**, and number of tuples is **Cardinality**.
3. **Specialized / Modern Models:**
   - **Deductive Database Model:** Also called the **Inference Model** (uses logic programming / Datalog rules + facts to infer new knowledge).
   - **NoSQL Models:** Document (MongoDB), Key-Value (Redis), Column-Family (Cassandra), Graph (Neo4j) for horizontal scaling and semi-structured data.
   - (Exam Trap): **"Inheritance model"** and **"Sequential DBMS"** are NOT valid standalone database models!

### 2. Three-Schema Architecture (ANSI-SPARC)

- **Internal (Physical) Level:** Lowest level; describes physical storage structures, file organizations, indexes, compression, and access paths.
- **Conceptual (Logical) Level:** Middle level; describes *what* data is stored across the whole organization, entities, data types, relationships, and integrity constraints. It **strictly hides physical storage-dependent details**.
- **External (View) Level:** Highest level; multiple external views tailored for specific user groups. For example, hiding a Manager's salary from regular employees is **External-level data hiding**.

### 3. Database Languages

- **DDL (Data Definition Language):** \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\`, \`RENAME\`. Compiles schema definitions into the **Data Dictionary**.
- **SDL (Storage Definition Language):** Specifies internal schema storage parameters (NOT used to insert/update/delete rows!).
- **VDL (View Definition Language):** Specifies external user views and mappings to the conceptual schema.
- **DML (Data Manipulation Language):** Two types:
  - *Procedural DML* (specifies *what* data is needed AND *how* to get it — e.g., Relational Algebra, PL/SQL cursors).
  - *Declarative / Non-Procedural DML* (specifies ONLY *what* data is needed — e.g., SQL, Tuple/Domain Relational Calculus).
- **DCL & TCL:** \`GRANT\`, \`REVOKE\` (DCL); \`COMMIT\`, \`ROLLBACK\`, \`SAVEPOINT\` (TCL).`,
    keyPoints: [
      'Hierarchical model is the oldest database model; uses a tree structure and hashing to locate the Root.',
      'Both Hierarchical and Network models use parent-child relationships (1:N in Hierarchical; M:N in Network).',
      'Record-based data models are strictly: Hierarchical, Network, and Relational. E-R model is NOT record-based.',
      'Deductive DBMS model is also known as the Inference Model.',
      'Degree = number of attributes (columns); Cardinality = number of tuples (rows); Domain = allowed data type/values of a column.',
      'Conceptual level describes entities, attributes, and constraints, and EXCLUDES storage-dependent details.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Comparison of Classical Data Models',
        headers: ['Data Model', 'Structure', 'Relationship Type', 'Category', 'Example / Key Fact'],
        rows: [
          ['Hierarchical', 'Inverted Tree', '1:N (Single parent per child)', 'Record-based', 'Oldest model (IBM IMS); hash locates Root'],
          ['Network', 'Graph (Sets)', 'M:N (Multiple parents allowed)', 'Record-based', 'CODASYL DBTG; complex pointer navigation'],
          ['Relational', '2D Tables (Relations)', '1:1, 1:N, M:N via Foreign Keys', 'Record-based', 'E.F. Codd; MySQL, Oracle, PostgreSQL'],
          ['E-R Model', 'Entities & Diamonds', 'Conceptual 1:1, 1:N, M:N', 'Conceptual (NOT record-based)', 'Used during database design phase'],
          ['Object-Oriented', 'Classes & Objects', 'Inheritance, Aggregation, OID', 'Object-based', 'Best for CAD, GIS, multimedia objects'],
          ['Deductive', 'Facts + Logic Rules', 'Logical implication', 'Logic-based', 'Also called Inference Model (Datalog)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'ANSI-SPARC Three-Schema Architecture',
        caption: 'Separates user views from conceptual design and physical storage via two mapping layers.',
        ascii: `   +-----------+   +-----------+   +-----------+
   |  View 1   |   |  View 2   |   |  View N   |   <-- External Level (User Views)
   +-----+-----+   +-----+-----+   +-----+-----+
         +---------------+---------------+
                         |  External / Conceptual Mapping
                         |  (Logical Data Independence)
                         v
   +-------------------------------------------+
   |            Conceptual Schema              |   <-- Logical Level (Tables, Keys,
   |   (No physical storage-dependent details) |       Relationships, Constraints)
   +---------------------+---------------------+
                         |  Conceptual / Internal Mapping
                         |  (Physical Data Independence)
                         v
   +-------------------------------------------+
   |             Internal Schema               |   <-- Physical Level (Files, B+ Trees,
   |    (Storage structures, Blocks, Indexes)  |       Hashing, Disk Allocation)
   +---------------------+---------------------+
                         v
                 [ Stored Database ]`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In Relational Algebra and SQL, Union (∪) and Intersection (∩) are both Associative and Commutative, whereas Set Difference (−) is neither.',
      'Storage Definition Language (SDL) defines internal storage details; it is NEVER used for DML row insertion/deletion/updating.',
    ],
    commonMisconceptions: [
      'Misconception: "E-R model is a record-based data model." Correction: E-R model is a conceptual/object-based model. Only Hierarchical, Network, and Relational are record-based.',
      'Misconception: "Only Hierarchical model has parent-child relationships." Correction: BOTH Hierarchical (1 parent) and Network (multiple parents) models have parent-child relationships.',
    ],
    examTips: [
      'Memorize: Oldest model = Hierarchical; Hashing in Hierarchical locates = Root; Deductive model = Inference model.',
      'Degree = Attributes (columns), Cardinality = Tuples (rows), Domain = Data type of column values — this trio appears in almost every PGT exam!',
    ],
    realWorldApplications: [
      'XML and JSON file directories mirror the Hierarchical tree model, while modern banking and ERP systems run on the Relational model.',
    ],
    connectionsToOtherTopics: [
      'Three-Schema Architecture directly enables Physical and Logical Data Independence covered in Topic 07-02-02.',
      'SQL DDL/DML/DCL/TCL commands are explored with executable examples in Topic 07-03-04.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0013', 'ch07-q0016', 'ch07-q0017', 'ch07-q0018', 'ch07-q0034',
      'ch07-q0036', 'ch07-q0038', 'ch07-q0047', 'ch07-q0050', 'ch07-q0056',
      'ch07-q0061', 'ch07-q0062', 'ch07-q0070', 'ch07-q0071', 'ch07-q0074',
      'ch07-q0075', 'ch07-q0010',
    ],
  },

  {
    subChapterId: '07-01',
    topicId: 'th-07-01-03',
    title: 'Data Warehousing, OLAP vs OLTP, Data Mining & Distributed Databases',
    summaryIntro:
      'High-yield enterprise database concepts tested directly in Bihar TRE and UGC-NET PDFs: Data Warehouses, ETL Staging Area, Star Schema, OLAP technologies, KDD/Data Mining algorithms (Apriori, COBWEB, Decision Trees), and Distributed DBMS fragmentation & transparency.',
    definitions: [
      {
        term: 'Data Warehouse (W.H. Inmon Definition)',
        englishDefinition:
          'A subject-oriented, integrated, time-variant, and non-volatile collection of historical data designed to support management decision-making and OLAP analytics.',
        hinglishExplanation:
          'Data Warehouse ek massive historical storehouse hai jo company ke saalon ke data ko subject-wise (Sales, Finance) integrate karke rakhta hai. Isme data read-only (non-volatile) hota hai aur management decisions/analysis (OLAP) ke liye use hota hai.',
      },
      {
        term: 'Staging Area (in ETL)',
        englishDefinition:
          'An intermediate temporary storage area used for data cleaning, transformation, and integration during the Extract, Transform, and Load (ETL) pipeline before loading into a data warehouse.',
        hinglishExplanation:
          'Alag-alag source databases se raw data nikal (Extract) kar warehouse mein bhejne (Load) se pehle jahan uski safai aur formatting (Transform) hoti hai, us beech ke workspace ko Staging Area kehte hain.',
      },
      {
        term: 'OLAP vs OLTP',
        englishDefinition:
          'OLTP (Online Transaction Processing) handles high-volume, short, real-time operational transactions (INSERT/UPDATE/DELETE) on normalized databases. OLAP (Online Analytical Processing) handles complex, read-heavy multidimensional analytical queries on denormalized data warehouses.',
        hinglishExplanation:
          'OLTP rozmarra ke live transactions (ATM withdrawal, ticket booking) fast chalata hai; OLAP pichle 5 saal ke sales trends ka deep analysis karta hai.',
      },
      {
        term: 'Data Mining & KDD',
        englishDefinition:
          'Data Mining is the automated process of analyzing large databases to discover hidden, valid, and useful patterns (association rules, clusters, classifications) as the core step of Knowledge Discovery in Databases (KDD).',
        hinglishExplanation:
          'Bade databases se machine learning algorithms dwara chhupe hue business patterns (jaise "jo log bread kharidte hain woh butter bhi kharidte hain") nikalna Data Mining kehlata hai.',
      },
      {
        term: 'Data Fragmentation & Data Allocation (Distributed DBMS)',
        englishDefinition:
          'Data Fragmentation breaks a global relation into logical units (horizontal, vertical, or hybrid fragments). Data Allocation decides which physical sites in a distributed database store each fragment.',
        hinglishExplanation:
          'Distributed database mein ek badi table ko chhote logical hisson mein todna Fragmentation hai, aur un hisson ko alag-alag shehron ke servers par rakhne ka decision Allocation kehlata hai.',
      },
    ],
    detailedContent: `### 1. Data Warehouse Architecture, Views & Schemas

- **Four Core Properties (Inmon):** Subject-Oriented, Integrated, Time-Variant (historical), Non-Volatile (no frequent overwrites).
- **Four Warehouse Design Views:** The **Top-Down View** allows selection of relevant information necessary for the data warehouse from business goals; Data Source View, Data Warehouse View (fact & dimension tables), and Business Query View.
- **Star Schema:** A multidimensional schema with **one central Fact Table** (holding numeric measures and foreign keys) surrounded by **one denormalized table per Dimension** (Time, Location, Product). (Snowflake schema normalizes dimensions further.)
- **Valid OLAP Technologies:**
  - **ROLAP** (Relational OLAP) — stores data in relational tables.
  - **MOLAP** (Multidimensional OLAP) — stores pre-aggregated data cubes.
  - **HOLAP** (Hybrid OLAP) — combines ROLAP + MOLAP.
  - (Exam Trap): **POLAP** is NOT a valid OLAP technology!

### 2. Data Mining Algorithms Frequently Tested in PDFs

- **Association Rule Mining (Market Basket / Cross-Sales Discovery):** **Apriori Algorithm** discovers frequent itemsets and cross-selling opportunities (e.g., \`{Milk, Bread} -> {Butter}\`).
- **Incremental Conceptual Clustering:** **COBWEB** algorithm builds a classification tree incrementally without needing all data upfront.
- **Classification Rules:** Extracted from **Decision Trees** (ID3, C4.5, CART).
- **Enterprise Systems:** **CRM** (Customer Relationship Management — methodologies/software to manage customer interactions), **MIS** (Management Information System — integrates internal & external databases for management reporting), and **ERP** (Enterprise Resource Planning — automates and integrates core business processes across departments).

### 3. Distributed Database Systems (DDBMS)

- **Advantages:** Local autonomy, improved reliability/availability, faster local queries.
- **Disadvantage:** Higher complexity and risk of **Data Inconsistency** across replicated sites if synchronization fails.
- **Fragmentation Correctness Rules:**
  1. **Completeness Condition:** Every data item in the global relation MUST appear in at least one fragment (no data lost).
  2. **Reconstruction Condition:** Original global relation can be reconstructed via Union (horizontal) or Join (vertical).
  3. **Disjointness Condition:** Non-overlapping data across fragments (except PK in vertical fragmentation).
- **Location Transparency:** Allows users, programmers, and DBAs to treat distributed data as if it resided at one single location without knowing where **Fragments** are physically stored.
- **Semi-Join Strategy:** Reduces network transmission cost in distributed joins by sending **only the joining attribute column** from one site to another, filtering matching rows before transferring full tuples.`,
    keyPoints: [
      'Data Warehouse = Subject-oriented, Integrated, Time-variant, Non-volatile; supports OLAP.',
      'Staging Area is the intermediate processing zone during ETL.',
      'Valid OLAP types: ROLAP, MOLAP, HOLAP (POLAP is invalid).',
      'Star Schema has one central Fact table and one table per Dimension.',
      'Apriori = Association rule mining (cross-sales); COBWEB = Incremental conceptual clustering; Decision Tree = Classification rules.',
      'Distributed DB: Fragmentation splits tables; Allocation places fragments on sites; Completeness ensures zero data loss across fragments.',
    ],
    formulas: [],
    tables: [
      {
        title: 'OLTP vs OLAP Comparison',
        headers: ['Feature', 'OLTP (Operational DB)', 'OLAP (Data Warehouse)'],
        rows: [
          ['Primary Purpose', 'Day-to-day live transactions', 'Historical trend analysis & BI'],
          ['Operations', 'Short, frequent INSERT/UPDATE/DELETE', 'Complex read-heavy aggregations'],
          ['Schema Design', 'Highly normalized (3NF/BCNF)', 'Denormalized (Star / Snowflake schema)'],
          ['Data Nature', 'Current, volatile data', 'Historical, time-variant, non-volatile'],
          ['Response Time', 'Milliseconds', 'Seconds to minutes'],
          ['Users', 'Clerks, customers, front-line apps', 'Executives, analysts, data scientists'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Star Schema & ETL Pipeline',
        caption: 'Source systems pass through an ETL Staging Area into a central Fact Table linked to Dimension Tables.',
        ascii: `[OLTP DBs] ---> [ ETL Staging Area ] --->  +--------------+
  (Clean / Transform)                      |  Dim_Time    |
                                           +------+-------+
                                                  |
                  +---------------+       +-------+--------+       +--------------+
                  | Dim_Customer  +-------+   FACT_SALES   +-------+ Dim_Product  |
                  +---------------+       | (Qty, Revenue) |       +--------------+
                                          +-------+--------+
                                                  |
                                           +------+-------+
                                           | Dim_Location |
                                           +--------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In a Distributed Database, primary keys are duplicated across vertical fragments intentionally so the global relation can be reconstructed via Natural Join.',
    ],
    commonMisconceptions: [
      'Misconception: "Data Warehouses are optimized for frequent OLTP updates." Correction: Data Warehouses are non-volatile and optimized for OLAP read-only analytical queries.',
      'Misconception: "POLAP is a standard OLAP architecture." Correction: Only ROLAP, MOLAP, and HOLAP are standard OLAP technologies.',
    ],
    examTips: [
      'Direct one-liner hits from original PDFs: Staging Area (ETL intermediate storage), Top-Down View (selects relevant DW info), Apriori (association rules), COBWEB (incremental conceptual clustering), Decision Tree (classification rules), POLAP (invalid OLAP).',
      'For Distributed DB MCQs: Fragmentation = breaking into logical units; Allocation = deciding which site stores which unit; Completeness = all global data mapped to at least one fragment.',
    ],
    realWorldApplications: [
      'Amazon and Flipkart use Apriori-style association mining ("Frequently Bought Together") and OLAP warehouses (Snowflake, BigQuery, Redshift) for executive dashboards.',
    ],
    connectionsToOtherTopics: [
      'Three-tier Data Warehouse architecture connects to Topic 07-02-01.',
      'Primary/Clustering indexes and query optimization (also touched in 07-01 PDF Qs) are covered deeply in Topic 07-05-01, while Normal Forms (2NF/3NF/BCNF/4NF/5NF) are mastered in Topic 07-03-06.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0011', 'ch07-q0014', 'ch07-q0015', 'ch07-q0019', 'ch07-q0037',
      'ch07-q0037-p330-2', 'ch07-q0041', 'ch07-q0042', 'ch07-q0043',
      'ch07-q0045', 'ch07-q0058', 'ch07-q0059', 'ch07-q0060', 'ch07-q0065',
      'ch07-q0066', 'ch07-q0067', 'ch07-q0068',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 07-02: DBMS Architecture, Database Users and Data Independence
  // =========================================================================
  {
    subChapterId: '07-02',
    topicId: 'th-07-02-01',
    title: 'DBMS Tier Architectures (1/2/3-Tier), Catalog Hierarchy & Design Lifecycle',
    summaryIntro:
      'Understanding 1-Tier, 2-Tier, and 3-Tier DBMS and Data Warehouse architectures, the SQL Catalog-Schema hierarchy, the 4 sequential phases of Database Design, and PL/SQL function purity levels.',
    definitions: [
      {
        term: '1-Tier, 2-Tier & 3-Tier DBMS Architecture',
        englishDefinition:
          '1-Tier puts UI, application logic, and DBMS on one machine. 2-Tier (Client-Server) connects client applications directly to a database server via ODBC/JDBC. 3-Tier adds a middle Application Server tier between the thin web/mobile client and the database server for security, scalability, and business logic isolation.',
        hinglishExplanation:
          '1-Tier matlab sab kuch ek hi PC par (local MySQL Workbench). 2-Tier matlab Client PC seedha DB Server se baat karta hai (banking desktop software). 3-Tier matlab beech mein Web/Application Server hota hai — user browser seedha DB ko touch nahi kar sakta (IRCTC, Amazon).',
      },
      {
        term: 'Catalog & Schema Hierarchy',
        englishDefinition:
          'In the SQL standard hierarchy, the top level consists of Catalogs, each of which can contain multiple Schemas, and each Schema contains tables, views, domains, and constraints.',
        hinglishExplanation:
          'SQL hierarchy ka top level Catalog hota hai -> har Catalog ke andar kai Schemas hote hain -> har Schema ke andar tables aur views hote hain.',
      },
      {
        term: 'Function Purity Level — WNDS',
        englishDefinition:
          'In Oracle PL/SQL, WNDS (Writes No Database State) is the purity level guaranteeing that a stored function does not modify any database tables (no INSERT/UPDATE/DELETE).',
        hinglishExplanation:
          'Agar koi database function data ko sirf padhta hai aur database mein koi badlav (modify) nahi karta, toh uska purity level WNDS (Writes No Database State) kehlata hai.',
      },
    ],
    detailedContent: `### 1. Tiered Architectures in DBMS & Data Warehouses

- **1-Tier Architecture:** Used by developers and DBAs for local prototyping; zero network latency, zero external exposure.
- **2-Tier Architecture (Client-Server):** Presentation + Business Logic run on the Client; DBMS runs on the Server communicating via APIs (ODBC/JDBC). Suffers scalability bottlenecks when thousands of clients connect simultaneously.
- **3-Tier Architecture:**
  1. **Presentation Tier (Client):** Browser / Mobile App.
  2. **Application / Logic Tier (Middleware):** Handles authentication, validation, connection pooling, and business rules.
  3. **Data Tier (Database Server):** Stores and queries persistent data.
- **Three-Tier Data Warehouse Architecture:**
  - *Bottom Tier:* Warehouse Database Server (RDBMS / Data Marts).
  - *Middle Tier:* OLAP Server (ROLAP or MOLAP engine).
  - *Top Tier:* Front-End Client Tools (Query, Reporting, Analysis, Data Mining).
  - (Exam Trap): **OLE-DB** is a Microsoft data-access API, NOT a tier of a three-tier data warehouse!

### 2. Phases of Database Design (Strict Exam Sequence!)

Designing a clean relational database follows four ordered phases:
1. **Requirement Collection and Analysis (D):** Interview stakeholders to gather data requirements and functional transactions.
2. **Conceptual Design (B):** Build a DBMS-independent high-level **E-R / EER Diagram** (using **Specialization** = top-down dividing higher entity into lower sub-entities, or **Generalization** = bottom-up).
3. **Logical Design (C):** Map the E-R diagram into a target **Relational Schema** (tables, primary/foreign keys) and apply **Normalization** (1NF -> 2NF -> 3NF -> BCNF).
4. **Physical Design (A):** Choose file organizations (sequential, hash), indexes (B+ trees), partitioning, and storage tuning.
(Exam Trap): Top-down, Bottom-up, Inside-out, and Mixed are valid database design approaches — **"Up-down approach"** is NOT a valid database design approach!

### 3. External Level Data Hiding & Storage Details

In the three-level RDBMS architecture:
- **Conceptual Level** contains entity definitions, relationships, and integrity rules, and **does NOT contain storage-dependent details** (those belong strictly to the Internal Level).
- **External Level Data Hiding:** Hiding sensitive fields (such as a Manager's salary from regular employees) via Views operates at the **External Level**.
- **Gossip Architecture (Distributed Replication):** A replica manager maintains core state components including Value, Value Timestamp, Update Log, Replica Timestamp, Executed Operation Table, and Timestamp Table ("All of the above").`,
    keyPoints: [
      '3-Tier Architecture isolates Client (Presentation), Application Server (Business Logic), and DB Server (Data).',
      'Database Design Phase Order: Requirement Collection & Analysis -> Conceptual Design -> Logical Design -> Physical Design.',
      'SQL Top-level hierarchy: Catalogs contain Schemas (which contain tables/views).',
      'WNDS (Writes No Database State) = purity level when a function does not modify the database.',
      'Conceptual level NEVER includes physical storage-dependent details; External level handles user-specific data hiding.',
      'Valid DBMS categories: Relational, Hierarchical, Network, Object-Oriented, NoSQL — "Sequential DBMS" and "Decentralized" (as a classical DBMS type) are exam distractors.',
    ],
    formulas: [],
    tables: [
      {
        title: '1-Tier vs 2-Tier vs 3-Tier DBMS Architecture',
        headers: ['Feature', '1-Tier', '2-Tier (Client-Server)', '3-Tier (Web/Enterprise)'],
        rows: [
          ['Layers', 'Single machine (UI + App + DB)', 'Client (UI+Logic) <-> DB Server', 'Client <-> App Server <-> DB Server'],
          ['Security', 'Local only', 'Moderate (direct DB exposure)', 'High (DB hidden behind App Server)'],
          ['Scalability', 'Single user / developer', 'Limited (tens to hundreds)', 'Massive (millions of web users)'],
          ['Maintenance', 'Simple', 'Client updates needed on every PC', 'Centralized updates on App Server'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: '3-Tier Enterprise DBMS Architecture',
        caption: 'Thin clients never touch the database directly; all traffic passes through the Application Server.',
        ascii: `+------------------+      HTTP/REST      +--------------------+     JDBC/Pool    +-----------------+
|   Client Tier    | <=================> |  Application Tier  | <==============> |    Data Tier    |
| (Browser / App)  |                     | (Auth, API, Logic) |                  | (RDBMS Server)  |
+------------------+                     +--------------------+                  +-----------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Other Oracle PL/SQL purity levels alongside WNDS: RNDS (Reads No Database State), WNPS (Writes No Package State), RNPS (Reads No Package State).',
    ],
    commonMisconceptions: [
      'Misconception: "Logical design comes before Conceptual design." Correction: Conceptual design (E-R diagram) ALWAYS precedes Logical design (Relational schema mapping & normalization).',
      'Misconception: "OLE-DB is one of the 3 tiers in a Data Warehouse." Correction: The 3 tiers are Bottom (Warehouse DB), Middle (OLAP Server), and Top (Front-end client).',
    ],
    examTips: [
      'Memorize sequence D -> B -> C -> A: Requirement Analysis -> Conceptual -> Logical -> Physical.',
      'Remember: Top level = Catalogs, each contains = Schemas.',
      'When asked about hiding Manager salary from employees -> answer is "External level data hiding".',
    ],
    realWorldApplications: [
      'Every modern web application (UPI apps, e-commerce sites, university portals) runs on 3-Tier Architecture so hackers cannot query the database directly from a browser.',
    ],
    connectionsToOtherTopics: [
      'Functional Dependencies and Normalization questions that appear in PDF 07-02 are rigorously derived with worked examples in Topic 07-03-06.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0084', 'ch07-q0085', 'ch07-q0086', 'ch07-q0087', 'ch07-q0088',
      'ch07-q0089', 'ch07-q0090', 'ch07-q0091', 'ch07-q0092', 'ch07-q0093',
      'ch07-q0094', 'ch07-q0097', 'ch07-q0098', 'ch07-q0100', 'ch07-q0101',
      'ch07-q0102', 'ch07-q0109',
    ],
  },

  {
    subChapterId: '07-02',
    topicId: 'th-07-02-02',
    title: 'Database Users, DBA Responsibilities & Logical vs Physical Data Independence',
    summaryIntro:
      'Differentiating all categories of DBMS users (DBA, Naive, Sophisticated, Application Programmers), Centralized vs Distributed/Parallel architectures, and mastering Logical vs Physical Data Independence.',
    definitions: [
      {
        term: 'Logical Data Independence',
        englishDefinition:
          'The capacity to change the Conceptual Schema (e.g., adding/removing columns, splitting a table, changing constraints) without having to change the External Schemas or existing application programs.',
        hinglishExplanation:
          'Agar conceptual table mein naya column add kar dein ya table ko normalize karke 2 parts mein baant dein, aur phir bhi users ke Views aur Applications bina code change kiye chalte rahein — yahi Logical Data Independence hai. Yeh achieve karna zyada mushkil hota hai.',
      },
      {
        term: 'Physical Data Independence',
        englishDefinition:
          'The capacity to change the Internal/Physical Schema (e.g., changing file organization, adding B+ tree indexes, moving files to SSD, changing compression) without having to change the Conceptual Schema or External Views.',
        hinglishExplanation:
          'Disk par data rakhne ka tarika badal do (HDD se SSD, sequential file se hash file, naya index add kar do) aur table ke logical design (Conceptual Schema) par koi asar na pade — yahi Physical Data Independence hai. Yeh achieve karna aasaan hota hai.',
      },
      {
        term: 'Database Administrator (DBA)',
        englishDefinition:
          'The central technical authority responsible for schema definition, storage structure & access-method definition, granting user authorization, routine maintenance, backup/recovery, and performance tuning.',
        hinglishExplanation:
          'DBA poore database ka Chief Security & Operations Officer hota hai — schema design approve karna, kis user ko kya permission deni hai, backup lena, aur slow queries optimize karna DBA ka kaam hai.',
      },
    ],
    detailedContent: `### 1. Categories of Database Users (Korth & Navathe Classification)

1. **Database Administrator (DBA):** Highest privilege; creates schemas, configures physical storage, grants/revokes access, monitors performance, manages backups & crash recovery.
2. **Naive / Parametric End Users:** Unsophisticated users who interact via pre-written **canned transactions** and GUI Forms (e.g., bank tellers, ATM customers, railway ticket booking clerks). They never write SQL!
3. **Application Programmers:** Software engineers who write host-language programs (Java, Python, C++) embedding SQL queries via JDBC/ODBC/ORM.
4. **Sophisticated Users:** Analysts, engineers, and scientists who interact directly with the DBMS by writing ad-hoc SQL queries or using OLAP/data-mining tools without writing full application programs.
5. **Specialized Users:** Write custom non-traditional database applications (CAD, GIS, knowledge-based/expert systems).
6. **Standalone Users:** Maintain personal databases using ready-made GUI packages (e.g., MS Access).

### 2. Logical vs Physical Data Independence (Top Exam Favorite!)

Data Independence is the single biggest architectural benefit of the ANSI-SPARC Three-Schema Architecture:
- **Physical Data Independence** isolates the *Conceptual Schema* from changes in the *Internal Schema*. Example: Switching from a Heap file to a B+ Tree indexed file or upgrading storage hardware requires updating only the Conceptual/Internal mapping.
- **Logical Data Independence** isolates the *External Views* from changes in the *Conceptual Schema*. Example: Adding a \`LinkedIn_URL\` column to \`EMPLOYEE\` or splitting \`EMPLOYEE\` into \`EMP_CORE\` and \`EMP_PAYROLL\` requires updating only the External/Conceptual view definitions.
- **Why is Logical Data Independence harder?** Because application programs heavily depend on the logical structure (names and relationships of attributes) they access, whereas they rarely depend on physical disk layouts.

### 3. Centralized vs Distributed vs Parallel Architectures

- **Centralized DBMS:** Entire DBMS and database reside on a single central server/mainframe; simple to administer but single point of failure.
- **Parallel Database / Parallel Processing:** Multiple CPUs and disks tightly integrated in one physical machine/cluster sharing memory or disks — **Tightly Coupled Architecture**!
- **Distributed Database / Distributed Processing:** Autonomous nodes connected over a network with no shared memory — **Loosely Coupled Architecture**! (Watch out: a famous PDF MCQ reverses these two statements as a trap!)`,
    keyPoints: [
      'Logical Data Independence: change Conceptual schema without changing External schemas/programs (harder to achieve).',
      'Physical Data Independence: change Internal/Physical schema without changing Conceptual schema (easier to achieve).',
      'Naive users run pre-written forms/canned transactions (ATM users, bank clerks); Sophisticated users write direct SQL/OLAP queries.',
      'Granting full access rights to all users directly breaches system integrity.',
      'Parallel processing = Tightly coupled; Distributed system = Loosely coupled.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Logical Data Independence vs Physical Data Independence',
        headers: ['Aspect', 'Logical Data Independence', 'Physical Data Independence'],
        rows: [
          ['Between Which Levels?', 'External Level <-> Conceptual Level', 'Conceptual Level <-> Internal Level'],
          ['What Changes?', 'Conceptual schema (add/drop/split attributes/tables)', 'Internal schema (indexes, hashing, compression, disk)'],
          ['What Stays Unaffected?', 'External views & application programs', 'Conceptual schema & all higher levels'],
          ['Difficulty to Achieve', 'Harder (apps tightly coupled to logical schema)', 'Easier (most DBMS provide it automatically)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Deleting an attribute from the Conceptual schema breaks Logical Data Independence for any External View that specifically projected that deleted attribute.',
    ],
    commonMisconceptions: [
      'Misconception: "Physical Data Independence means changing Conceptual schema without changing External schema." Correction: That is LOGICAL Data Independence! Physical Data Independence is strictly about Internal (physical storage) changes not affecting Conceptual schema.',
      'Misconception: "Parallel systems are loosely coupled and Distributed systems are tightly coupled." Correction: Exact opposite! Parallel = Tightly coupled; Distributed = Loosely coupled.',
    ],
    examTips: [
      'Memorize the exact keyword mapping: "change conceptual without changing external" = Logical Data Independence (directly tested in ch07-q0108!).',
      'Check if a question asks about Degree & Cardinality arithmetic: if initial Degree=4, Cardinality=3 and 3 attributes + 4 tuples are added, new Degree = 4+3 = 7 and new Cardinality = 3+4 = 7!',
    ],
    realWorldApplications: [
      'When an e-commerce DBA adds a B+ tree index or migrates PostgreSQL from magnetic HDDs to NVMe SSDs overnight without touching a single line of backend code, that is Physical Data Independence in action.',
    ],
    connectionsToOtherTopics: [
      'DBA authorization controls connect directly to Topic 07-04-01 (Database Security: DAC/MAC/RBAC).',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0107', 'ch07-q0108', 'ch07-q0096', 'ch07-q0099', 'ch07-q0105',
      'ch07-q0106', 'ch07-q0103', 'ch07-q0104', 'ch07-q0095',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 07-03: ER Modelling, Relational Model, SQL & Relational Design
  // =========================================================================
  {
    subChapterId: '07-03',
    topicId: 'th-07-03-01',
    title: 'ER & EER Modelling, Notation Symbols & ER-to-Relational Mapping',
    summaryIntro:
      'Complete conceptual modelling mastery: Entities, Weak Entity Sets, Attributes, Cardinality, Participation, EER Specialization/Generalization, Connection Traps, and exact rules for converting ER diagrams into the minimum number of relational tables.',
    definitions: [
      {
        term: 'Entity, Entity Type & Entity Set',
        englishDefinition:
          'An Entity is a distinguishable real-world object (e.g., student Rahul). An Entity Type defines a schema/collection of entities sharing the same attributes (e.g., STUDENT). An Entity Set is the current collection of all entities of a given entity type in the database.',
        hinglishExplanation:
          'Entity ek single real-world cheez hai (ek student); Entity Type uski category/blueprint hai (STUDENT); aur Entity Set us category ke saare maujooda students ka group hai.',
      },
      {
        term: 'Weak Entity Set & Discriminator (Partial Key)',
        englishDefinition:
          'An entity set that does not possess sufficient attributes to form its own primary key. It depends for its existence on an Owner (Identifying) Strong Entity Set via an Identifying Relationship (1:N), and uses a Discriminator (Partial Key, dashed underline) to distinguish weak entities belonging to the same owner.',
        hinglishExplanation:
          'Jaise EMPLOYEE ka DEPENDENT (baccha/spouse) — sirf "FirstName" se poore company mein uniquely identify nahi ho sakta jab tak uske parent Employee_ID ke saath na joda jaaye. Double rectangle = Weak Entity, Double diamond = Identifying Relationship, Dashed underline = Discriminator.',
      },
      {
        term: 'Specialization vs Generalization (EER Model)',
        englishDefinition:
          'Specialization is a top-down design process of dividing a higher-level entity set into two or more lower-level sub-entity sets based on distinguishing attributes (e.g., EMPLOYEE -> Developer, Tester). Generalization is the reverse bottom-up process of combining similar lower-level entity sets into a common higher-level superclass (e.g., Car, Truck -> Vehicle).',
        hinglishExplanation:
          'Top-Down tukde karna (Person -> Student, Teacher) = Specialization. Bottom-Up common superclass banana (Savings_Acc, Current_Acc -> Account) = Generalization.',
      },
      {
        term: 'Connection Traps (Fan Trap & Chasm Trap)',
        englishDefinition:
          'Design flaws in an ER model caused by misinterpreting the meaning of certain relationships. A Fan Trap occurs when two 1:N relationships fan out from one entity creating ambiguous paths; a Chasm Trap occurs when a path between entities is broken by optional (partial) participation.',
        hinglishExplanation:
          'ER diagram banate waqt galat relationship linking se jo logical bugs aate hain unhe Connection Traps (Fan Trap aur Chasm Trap) kehte hain.',
      },
    ],
    detailedContent: `### 1. Standard Chen ER Diagram Symbols (Must-Memorize Exam Table!)

Every PGT/GATE exam tests ER diagram shapes directly:
- **Rectangle (Box):** Strong Entity Set.
- **Double-Outlined Rectangle:** Weak Entity Set.
- **Oval (Ellipse):** Simple / Single-Valued Attribute.
- **Double Oval (Double Ellipse):** Multi-Valued Attribute (e.g., \`Phone_Numbers\`, \`Skills\`).
- **Dashed Oval (Dashed Ellipse):** Derived Attribute (e.g., \`Age\` computed from \`DOB\`, not stored physically).
- **Oval connected to sub-ovals:** Composite Attribute (e.g., \`Name\` -> \`First\`, \`Middle\`, \`Last\`). *Note:* An attribute can be BOTH multi-valued AND composite (double oval branching into sub-ovals, e.g., \`Addresses\`!).
- **Underlined Attribute:** Primary Key of Strong Entity. **Dashed-Underlined Attribute:** Discriminator (Partial Key) of Weak Entity.
- **Diamond:** Relationship Set. **Double Diamond:** Identifying Relationship (links Strong Owner to Weak Entity).
- **Single Line:** Partial Participation (some entities may not participate). **Double Line:** Total Participation (every entity MUST participate, e.g., every Weak Entity has total participation in its identifying relationship).

### 2. Degree of Relationship & Cardinality Ratios

- **Degree of a Relationship Type** = number of participating **entity types**:
  - Unary (Recursive) = 1 (e.g., Employee *manages* Employee)
  - Binary = 2 (most common)
  - Ternary = 3 (Supplier–Part–Project)
  - Quaternary = 4 (Textbook standard = 4; note: one older PDF MCQ had a known key quirk printing 5, always verify context carefully!)
- **Cardinality Ratios (for Binary Relationships):**
  - **1:1 (One-to-One):** e.g., One Department has one Manager.
  - **1:N (One-to-Many):** e.g., One Teacher teaches many Classes. Also the standard cardinality of **Strong Entity : Weak Entity** in an identifying relationship!
  - **M:N (Many-to-Many):** e.g., Many Students enroll in many Courses.
- **Converting Weak Entity into Strong Entity:** Simply add suitable identifying attributes (such as a standalone unique ID or the owner's key directly as part of its own key).

### 3. ER-to-Relational Mapping Rules (Minimum Tables Formula!)

1. **Strong Entity Set:** 1 table containing all simple attributes + simple components of composite attributes. (Derived attributes are dropped.)
2. **Multi-Valued Attribute:** Always requires a **separate new table** \`(Owner_PK, MultiValued_Attr)\`.
3. **Weak Entity Set + Identifying Relationship:** Merged into **1 table** containing the Weak Entity's attributes + the Owner's Primary Key as Foreign Key. Primary Key = \`(Owner_PK, Discriminator)\`. (No separate table for the identifying relationship!)
4. **1:1 Relationship:** Merge into either entity's table (if one side has Total Participation, merge into that side to avoid NULLs). If BOTH sides have Total Participation, all 3 (E1, R, E2) can merge into **1 single table**!
5. **1:N (or N:1) Relationship:** Merge the relationship into the **Many (N) side** table by adding the One (1) side's Primary Key as a Foreign Key! Total tables for E1 —(1:N)— E2 = **2 tables**.
6. **M:N Relationship:** ALWAYS requires a **separate relationship table** containing Primary Keys of both participating entities + any descriptive attributes of the relationship. Total tables for E1 —(M:N)— E2 = **3 tables**.`,
    keyPoints: [
      'Boxes = Entities; Double Box = Weak Entity; Ovals = Attributes; Double Oval = Multi-valued; Dashed Oval = Derived; Diamonds = Relationships; Double Line = Total Participation.',
      'Weak Entity depends on an Owner Entity Set via a 1:N Identifying Relationship and uses a Discriminator (partial key).',
      'Specialization = Top-down (superclass to subclasses); Generalization = Bottom-up (subclasses to superclass).',
      'Degree of relationship = number of participating entity types.',
      'ER-to-Relational Minimum Tables: 1:1/1:N relationship merges via Foreign Key (no extra table); M:N relationship & Multi-valued attributes ALWAYS require a separate table.',
    ],
    formulas: [
      {
        name: 'Minimum Tables for Two Entities E1, E2 with Two Relationships R1 (1:N) & R2 (M:N)',
        formula: 'Min Tables = 2 (entities) + 0 (for 1:N merged into N-side) + 1 (for M:N separate table) = 3 tables',
        derivationOrNote:
          'Repeatedly asked verbatim in GATE & Bihar TRE PDFs (ch07-q0192, ch07-q0220, ch07-q0228)! R1 (1:N) merges into the N-side entity table as a Foreign Key, whereas R2 (M:N) MUST become a 3rd table.',
        example: 'Entities M, N with R1 (1:N) and R2 (M:N), simple single-valued attributes -> Minimum tables = 3.',
      },
    ],
    tables: [
      {
        title: 'Complete ER Diagram Notation Cheat Sheet',
        headers: ['ER Concept', 'Chen Symbol', 'Relational Mapping'],
        rows: [
          ['Strong Entity Set', 'Single Rectangle', '1 Table with its Primary Key'],
          ['Weak Entity Set', 'Double Rectangle', '1 Table with (Owner_PK + Discriminator) as PK'],
          ['Simple Attribute', 'Single Oval', 'Single column in table'],
          ['Composite Attribute', 'Oval with sub-ovals', 'Individual columns for leaf sub-attributes only'],
          ['Multi-Valued Attribute', 'Double Oval', 'Separate table (Entity_PK, Attr)'],
          ['Derived Attribute', 'Dashed Oval', 'Not stored; computed via query/view'],
          ['Total Participation', 'Double Line', 'NOT NULL Foreign Key constraint'],
          ['1:1 or 1:N Relationship', 'Diamond (1:1 / 1:N)', 'Foreign Key placed in N-side (or total side)'],
          ['M:N Relationship', 'Diamond (M:N)', 'Mandatory separate Junction Table'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Strong Entity, Weak Entity & Attributes in ER Notation',
        caption: 'EMPLOYEE (strong) owns DEPENDENT (weak) via 1:N Identifying Relationship with Total Participation (===).',
        ascii: `    (Emp_ID)    ((Phone))        ((Age)) <-- dashed = Derived
       _           |               :
    +----------+   |   //========\\   :   +============+
    | EMPLOYEE +---+--<  HAS_DEP  >=====| DEPENDENT  |
    +----------+  (1)  \\========//  (N) +============+
                                           |
                                      (Dep_Name) <-- dashed underline = Discriminator`,
      },
    ],
    workedExamples: [
      {
        title: 'Finding Minimum Tables from an ER Diagram (Classic GATE/TRE Question)',
        problem:
          'Let E1 and E2 be two strong entities with simple single-valued attributes. R1 and R2 are two binary relationships between E1 and E2 where R1 is 1:N (one-to-many) and R2 is M:N (many-to-many). Find the minimum number of relational tables required.',
        steps: [
          'Step 1: Create one table for strong entity E1 (with PK_E1) and one table for strong entity E2 (with PK_E2). Running total = 2 tables.',
          'Step 2: Map R1 (1:N from E1 to E2). Since every E2 relates to at most one E1, add PK_E1 as a Foreign Key inside E2\'s table. Extra tables needed = 0.',
          'Step 3: Map R2 (M:N between E1 and E2). An M:N relationship cannot be folded into either table without violating 1NF (multi-valued cells). So create a separate table R2(PK_E1, PK_E2). Extra tables needed = 1.',
          'Step 4: Sum all tables: 2 + 0 + 1 = 3 tables.',
        ],
        finalAnswer: 'Minimum 3 tables are required.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A Weak Entity Set has its tuples partitioned according to the owner strong entity set it belongs to — claiming they are "not partitioned" is FALSE.',
      'In a relational table, each cell must be atomic (single-valued) — an attribute CANNOT hold multiple values in one row (1NF rule).',
    ],
    commonMisconceptions: [
      'Misconception: "Every diamond in an ER diagram becomes a separate table." Correction: FALSE! 1:1 and 1:N relationships normally merge into an existing entity table via a Foreign Key; only M:N (and ternary/higher) relationships require a separate table.',
      'Misconception: "Derived attributes are stored as physical columns." Correction: Derived attributes (dashed ellipse, like Age from DOB) are omitted during table creation and calculated dynamically.',
    ],
    examTips: [
      'Flash-recall symbols: Double box = Weak Entity, Double oval = Multi-valued, Dashed oval = Derived, Double line = Total participation.',
      'Strong-to-Weak identifying relationship cardinality is ALWAYS 1:N (One-to-Many), and Weak Entity participation is ALWAYS Total (double line).',
    ],
    realWorldApplications: [
      'Database architects use ER diagrams (in tools like MySQL Workbench, Lucidchart, dbdiagram.io) to validate business logic before writing a single CREATE TABLE statement.',
    ],
    connectionsToOtherTopics: [
      'ER-to-Relational mapping produces the tables whose keys and integrity constraints are formalized in Topic 07-03-02.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0120', 'ch07-q0121', 'ch07-q0151', 'ch07-q0168', 'ch07-q0192',
      'ch07-q0204', 'ch07-q0220', 'ch07-q0228', 'ch07-q0231', 'ch07-q0233',
      'ch07-q0235', 'ch07-q0238', 'ch07-q0244', 'ch07-q0249', 'ch07-q0252',
      'ch07-q0253', 'ch07-q0274', 'ch07-q0278', 'ch07-q0279', 'ch07-q0282',
      'ch07-q0309', 'ch07-q0315', 'ch07-q0331', 'ch07-q0334', 'ch07-q0339',
      'ch07-q0346', 'ch07-q0347',
    ],
  },

  {
    subChapterId: '07-03',
    topicId: 'th-07-03-02',
    title: 'Relational Model, Keys Hierarchy & Integrity Constraints',
    summaryIntro:
      'Rigorous mathematical foundation of the Relational Model (Cartesian product of domains), the complete Keys Hierarchy (Superkey, Candidate Key, Primary Key, Alternate Key, Foreign Key, Surrogate Key), and all four Integrity Constraints.',
    definitions: [
      {
        term: 'Relation (Mathematical Definition)',
        englishDefinition:
          'Given attribute domains D1, D2, ..., Dn, a Relation R is a finite subset of their Cartesian product: R ⊆ D1 × D2 × ... × Dn. Each element is an n-tuple (row); each column (attribute) is a vertical subset of the table.',
        hinglishExplanation:
          'Mathematically, ek table (Relation) uske columns ke domains ke Cartesian Product ka subset hoti hai. Har row = Tuple, har column = Attribute (vertical subset).',
      },
      {
        term: 'Superkey vs Candidate Key',
        englishDefinition:
          'A Superkey is any set of one or more attributes that collectively uniquely identifies every tuple in a relation (does NOT require minimality). A Candidate Key is a minimal (irreducible) Superkey — satisfying both Uniqueness and Irreducibility (no proper subset is a superkey).',
        hinglishExplanation:
          'Jo bhi column group har row ko alag pehchan de woh Superkey hai (extra faltu column jod do tab bhi Superkey rahegi). Usme se extra columns hata kar sabse chhota unique set banao — woh Candidate Key hai (Unique + Minimal/Irreducible).',
      },
      {
        term: 'Primary Key & Alternate Key',
        englishDefinition:
          'A Primary Key is the single Candidate Key chosen by the database designer as the principal identifier of tuples (at most ONE per table, strictly NOT NULL and UNIQUE). All remaining Candidate Keys not chosen as Primary Key are called Alternate Keys.',
        hinglishExplanation:
          'Saari Candidate Keys mein se jo EK key aap main ID chunte hain (jaise Admission_No) woh Primary Key hai (ek table mein sirf 1 PK ho sakti hai). Baaki bachi hui Candidate Keys (jaise Aadhaar_No, Email) Alternate Keys kehlati hain.',
      },
      {
        term: 'Foreign Key & Referential Integrity',
        englishDefinition:
          'A Foreign Key is an attribute (or set of attributes) in a referencing (child) relation whose values must either match a Primary Key (or Candidate Key) value in a referenced (parent) relation, or be NULL. Referential Integrity enforces this consistency across tables.',
        hinglishExplanation:
          'Do tables ko aapas mein jodne wali key Foreign Key hai. Child table mein koi aisa Dept_ID nahi dal sakte jo Parent Department table mein exist hi na karta ho (ya phir NULL ho sakta hai). Ek table mein ek se zyada Foreign Keys ho sakti hain!',
      },
      {
        term: 'Entity Integrity & Domain Integrity',
        englishDefinition:
          'Entity Integrity states that no attribute participating in the Primary Key of a base relation may contain a NULL value. Domain Integrity restricts every attribute value to atomic values drawn from its declared data type and CHECK range.',
        hinglishExplanation:
          'Entity Integrity = Primary Key kabhi NULL nahi ho sakti (warna row ki pehchan khatam!). Domain Integrity = har column mein valid type aur range ki value ho (jaise Age = -45 domain violation hai!).',
      },
    ],
    detailedContent: `### 1. Formal vs Informal Relational Terminology

- **Relation** = Table | **Tuple** = Row / Record | **Attribute** = Column (vertical subset of a table)
- **Domain** = Data type / pool of permitted atomic values for a column
- **Degree (Arity)** = Number of attributes (columns) | **Cardinality** = Number of tuples (rows)
- **Cartesian Product (R × S):** If R has degree d_1, cardinality c_1 and S has degree d_2, cardinality c_2, then:
  - Degree(R × S) = d₁ + d₂
  - Cardinality(R × S) = c₁ × c₂
  - (Example from PDF \`ch07-q0140\`): If 3 tables have degrees & cardinalities, cross-product degrees ADD and cardinalities MULTIPLY!

### 2. The Keys Subset Hierarchy (Guaranteed Exam MCQ!)

**Primary Key ⊆ Candidate Key ⊆ Superkey**
- **Number of Primary Keys per table:** Strictly **1** (though it may be composite, consisting of multiple columns).
- **Number of Foreign Keys per table:** **0, 1, or more** (a table can reference multiple parent tables, or even reference *itself* — e.g., \`Employee(Emp_ID, Mgr_ID)\` where \`Mgr_ID\` references \`Emp_ID\`!).
- **Surrogate Key:** A system-generated artificial key (e.g., \`AUTO_INCREMENT\` integer or UUID) used when natural keys are bulky or mutable.
- **Prime vs Non-Prime Attributes:** Any attribute that is part of **at least one Candidate Key** is a **Prime Attribute**; all others are **Non-Prime Attributes**. (Example: If \`AB\` and \`C\` are Candidate Keys of \`R(A,B,C,D)\`, then Prime attributes = \`{A, B, C}\` and Non-Prime = \`{D}\`!)

### 3. Referential Integrity Violations & Cascading Actions

Suppose child relation R_2 has a Foreign Key referencing parent relation R_1's Primary Key:
- **Which operations can violate Referential Integrity?**
  1. **INSERT into Child R_2 ($I_{R2}$):** Inserting a child tuple with an FK value not present in R_1.
  2. **DELETE from Parent R_1 ($D_{R1}$):** Deleting a parent tuple still referenced by rows in R_2. (Also why \`DROP TABLE R1\` fails while R_2 references it!)
  3. **UPDATE on FK of R_2 or PK of R_1.**
  (Notice: Inserting into Parent R_1 or Deleting from Child R_2 NEVER violates referential integrity!)
- **Referential Actions on Parent Delete/Update:**
  - \`ON DELETE RESTRICT / NO ACTION\` (default — rejects deletion)
  - \`ON DELETE CASCADE\` (automatically deletes matching child rows — watch self-referencing tables like \`(Emp_ID, Mgr_ID)\` where deleting a manager cascades down the chain!)
  - \`ON DELETE SET NULL\` (sets child's FK column to \`NULL\`)
- **Assertions (Enterprise Constraints):** Complex multi-table business rules not expressible by column \`CHECK\` constraints are written using SQL Assertions:
  \`CREATE ASSERTION <assertion_name> CHECK (<predicate>);\``,
    keyPoints: [
      'Relation R is a subset of the Cartesian product of its domains: R ⊆ D1 × D2 × ... × Dn.',
      'Key Hierarchy: Primary Key ⊆ Candidate Key ⊆ Superkey. Candidate Key = Uniqueness + Irreducibility (Minimality).',
      'Superkey does NOT require minimality; Alternate Key = Candidate Key other than Primary Key.',
      'Entity Integrity: Primary Key cannot be NULL (NULL cannot be used in PK to allow duplicate tuples).',
      'Referential Integrity: FK in child R2 must match PK in parent R1 or be NULL; violated by INSERT into R2 (IR2) or DELETE from R1 (DR1).',
      'DROP TABLE cannot drop a parent table referenced by a Foreign Key constraint.',
      'NULL values CAN opt a tuple out of Foreign Key enforcement, and NULLs do NOT reduce storage space in fixed-layout tables.',
    ],
    formulas: [
      {
        name: 'Cartesian Product Degree & Cardinality',
        formula: 'Degree(R × S) = Degree(R) + Degree(S)  |  Cardinality(R × S) = Cardinality(R) × Cardinality(S)',
        derivationOrNote: 'Degrees add because columns concatenate; cardinalities multiply because every row of R pairs with every row of S.',
        example: 'If R has 3 tuples and S has 2 tuples, maximum tuples in R ⋈ S (or R × S) = 3 × 2 = 6.',
      },
      {
        name: 'Maximum Superkeys of a Table with n Attributes & 1 Single-Attribute Candidate Key',
        formula: 'Number of Superkeys = 2^(n - 1)',
        derivationOrNote: 'The candidate key attribute must be included (1 choice), while each of the remaining (n - 1) attributes can either be included or excluded (2 choices each).',
        example: 'For R(A, B, C, D) with only candidate key A: 2^(4-1) = 8 superkeys.',
      },
    ],
    tables: [
      {
        title: 'Comparison of All Relational Keys',
        headers: ['Key Type', 'Unique?', 'Minimal?', 'NULL Allowed?', 'Max per Table'],
        rows: [
          ['Superkey', 'Yes', 'Not required', 'Possibly (non-PK)', 'Up to 2^n - 1'],
          ['Candidate Key', 'Yes', 'Yes (Irreducible)', 'Usually No (Unique)', '1 or more'],
          ['Primary Key', 'Yes', 'Yes', 'NEVER (Entity Integrity)', 'Strictly 1'],
          ['Alternate Key', 'Yes', 'Yes', 'At most 1/SQL standard', '0 or more'],
          ['Foreign Key', 'No (duplicates OK)', 'N/A', 'Yes (unless NOT NULL)', '0 or more'],
        ],
      },
      {
        title: 'Four Core Relational Integrity Constraints',
        headers: ['Constraint', 'Rule Enforced', 'Example Violation (from PDF)'],
        rows: [
          ['Domain Integrity', 'Values must match column data type/range', 'Age = -45 in Persons table'],
          ['Entity Integrity', 'Primary Key value can NEVER be NULL', 'Person_ID = NULL in Persons table'],
          ['Referential Integrity', 'FK must match an existing parent PK or be NULL', 'Deleting Dept still referenced by Employee'],
          ['Enterprise / Semantic', 'Custom multi-row/table business rule (Assertion)', 'Total loan exceeds branch limit'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Self-Referencing Foreign Key with ON DELETE CASCADE',
        language: 'sql',
        code: `CREATE TABLE Employee (
  emp_id INT PRIMARY KEY,
  mgr_id INT,
  FOREIGN KEY (mgr_id) REFERENCES Employee(emp_id)
    ON DELETE CASCADE
);
-- Tuples: (20, 40), (25, 40), (30, 35), (35, 20), (40, 45), (45, 25)
-- Deleting (20, 40) cascades to rows with mgr_id = 20 -> deletes (35, 20)
-- Deleting (35, 20) cascades to rows with mgr_id = 35 -> deletes (30, 35)
DELETE FROM Employee WHERE emp_id = 20;`,
        output: `Additional tuples automatically deleted: (35, 20) and (30, 35) only.`,
        explanation:
          'Directly solves classic GATE/PDF MCQ ch07-q0191! Deleting emp_id=20 triggers cascade on mgr_id=20 -> (35,20), which in turn triggers cascade on mgr_id=35 -> (30,35). Since nobody has mgr_id=30, cascade stops.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'Identifying Integrity Violations in a Table Instance (PDF ch07-q0146)',
        problem:
          'Table Persons(person_ID [PK], Name, Age) contains rows: (1000, Rajan, 40), (NULL, Jatin, -45), (1001, Rajesh, 35). Which integrity constraints are violated?',
        steps: [
          'Check Primary Key column person_ID: Row 2 has person_ID = NULL. This directly violates Entity Integrity.',
          'Check Age column domain: Row 2 has Age = -45 (negative age is outside valid domain). This violates Domain Integrity.',
          'There is no Foreign Key referencing another table, so Referential Integrity is not violated.',
        ],
        finalAnswer: 'Entity Integrity and Domain Integrity are violated.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Low cardinality in a column means FEWER unique values (e.g., Gender has low cardinality: M/F/Other), whereas High cardinality means MORE unique values (e.g., Email, SSN). Watch for reversed True/False traps in exams!',
      'A NULL value in a Foreign Key column is legal (unless declared NOT NULL) and means "not assigned to any parent entity".',
    ],
    commonMisconceptions: [
      'Misconception: "Superkey satisfies the minimality condition." Correction: FALSE! Only Candidate Keys (and Primary Keys) satisfy minimality/irreducibility.',
      'Misconception: "A table can have only one Foreign Key." Correction: FALSE! A table can have multiple Foreign Keys referencing different (or even the same) tables.',
      'Misconception: "Primary key is obtained by removing attributes from a candidate key." Correction: FALSE! A candidate key is already minimal — removing any attribute destroys uniqueness!',
    ],
    examTips: [
      'Remember: IR2 (Insert into Child) and DR1 (Delete from Parent) are the two operations that can violate Referential Integrity (ch07-q0332).',
      'Verify Primary Key ⊆ Candidate Key ⊆ Superkey whenever a subset relation MCQ appears.',
      'For SQL Assertion syntax: CREATE ASSERTION <name> CHECK <predicate>.',
    ],
    realWorldApplications: [
      'Foreign Keys with ON DELETE RESTRICT protect financial ledgers from orphan transactions where a customer account is accidentally deleted while invoices remain.',
    ],
    connectionsToOtherTopics: [
      'Candidate keys and prime attributes are the core input for testing 2NF, 3NF, and BCNF in Topic 07-03-06.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0122', 'ch07-q0129', 'ch07-q0132', 'ch07-q0140', 'ch07-q0146',
      'ch07-q0150', 'ch07-q0154', 'ch07-q0160', 'ch07-q0170', 'ch07-q0180',
      'ch07-q0183', 'ch07-q0185', 'ch07-q0187', 'ch07-q0189', 'ch07-q0191',
      'ch07-q0193', 'ch07-q0196', 'ch07-q0209', 'ch07-q0214', 'ch07-q0215',
      'ch07-q0219', 'ch07-q0234', 'ch07-q0236', 'ch07-q0250', 'ch07-q0251',
      'ch07-q0264', 'ch07-q0265', 'ch07-q0266', 'ch07-q0267', 'ch07-q0277',
      'ch07-q0284', 'ch07-q0289', 'ch07-q0291', 'ch07-q0298', 'ch07-q0299',
      'ch07-q0301', 'ch07-q0330', 'ch07-q0332', 'ch07-q0336', 'ch07-q0341',
      'ch07-q0344', 'ch07-q0348', 'ch07-q0355', 'ch07-q0356',
    ],
  },

  {
    subChapterId: '07-03',
    topicId: 'th-07-03-03',
    title: 'Relational Algebra & Relational Calculus (TRC & DRC)',
    summaryIntro:
      'Formal query languages underlying SQL: the 6 fundamental and 4 derived operators of procedural Relational Algebra, Join mechanics, Division, Semi-Join, and declarative Tuple/Domain Relational Calculus.',
    definitions: [
      {
        term: 'Relational Algebra (Procedural)',
        englishDefinition:
          'A formal procedural query language consisting of algebraic operations that take one or two relations as input and produce a new relation as output (closure property).',
        hinglishExplanation:
          'Relational Algebra ek procedural mathematical language hai jo batati hai ki table se data KAISE nikalna hai (row chhatna σ, column chhatna Π, tables jodna ⋈). SQL queries internally Relational Algebra mein hi convert hoti hain.',
      },
      {
        term: 'Relational Calculus (TRC & DRC — Non-Procedural)',
        englishDefinition:
          'A formal declarative (non-procedural) query language based on first-order predicate logic where queries specify WHAT tuples/values to retrieve without specifying HOW to compute them. Exists in Tuple Relational Calculus (TRC: {t | P(t)}) and Domain Relational Calculus (DRC: {<x1,...,xn> | P(x1,...,xn)}).',
        hinglishExplanation:
          'Relational Calculus sirf KYA chahiye batata hai, kaise nikalna hai yeh nahi. TRC mein variables poore row (tuple) ko represent karte hain; DRC mein har variable ek column ki domain value ko represent karta hai.',
      },
      {
        term: 'Natural Join (⋈) & Outer Joins',
        englishDefinition:
          'Natural Join combines two relations by taking their Cartesian product, filtering rows where identically named common attributes are equal, and projecting out duplicate common columns. Outer Joins (Left, Right, Full) preserve unmatched (dangling) tuples by padding missing columns with NULL.',
        hinglishExplanation:
          'Natural Join = Cartesian Product + common column equality filter + duplicate column hatana. Jo rows match nahi hoti woh Natural Join mein gayab ho jati hain; unhe NULL ke saath bachaye rakhne ke liye Outer Join use hota hai.',
      },
    ],
    detailedContent: `### 1. Fundamental (Basic) Operators of Relational Algebra (6 Only!)

Every other Relational Algebra operator can be expressed using these 6 basic operators:
1. **Select (σ_p(R)):** Horizontal subset — chooses tuples satisfying selection predicate p. Example: σ_{Marks>80}(STUDENT).
2. **Project (Π_{A1, A2}(R)):** Vertical subset — selects specified columns and **automatically eliminates duplicate rows** (unlike SQL \`SELECT\`, which keeps duplicates unless \`DISTINCT\` is used!).
3. **Union (R ∪ S):** Combines tuples from R and S (removes duplicates). Requires **Union Compatibility** (same degree & compatible column domains). Commutative & Associative.
4. **Set Difference (R − S):** Tuples in R that are NOT in S. Requires Union Compatibility. Not commutative!
5. **Cartesian Product (R × S):** Pairs every tuple of R with every tuple of S.
6. **Rename (ρ_x(E)):** Renames a relation or its attributes (essential for self-joins).

### 2. Derived (Additional) Operators (NOT Basic!)

- **Intersection (R ∩ S):** Equivalent to R − (R − S). Commutative and Associative. Equivalent to SQL \`SELECT * FROM r1 WHERE (A,B,C) IN (SELECT * FROM r2)\`!
- **Theta Join (R ⋈_θ S) & Equi-Join:** Equivalent to σ_θ(R × S).
- **Natural Join (R ⋈ S):** Projection + Filtered Cartesian Product on common columns. *Exam Fact:* If R and S have NO common attributes, Natural Join degrades into Cartesian Product (R × S)!
- **Outer Joins (⟕ Left, ⟖ Right, ⟗ Full):** Preserves dangling tuples lost in Natural/Inner Join. *Exam Trap:* **Outer Join is NOT a basic operation in Relational Algebra!**
- **Division (R(A,B) ÷ S(B)):** Finds all A values in R associated with **EVERY** B value in S (universal quantification — e.g., "students enrolled in ALL courses of dept 5"). Expressed in basic RA as: Π_A(R) − Π_A((Π_A(R) × S) − R).
- **Semi-Join (R ⋉ S):** Equivalent to Π_{attrs(R)}(R ⋈ S) — returns tuples of R that have a match in S; crucial in Distributed DBMS to cut network traffic!

### 3. Expressive Power & Safety

- Relational Algebra, Safe Tuple Relational Calculus (TRC), and Safe Domain Relational Calculus (DRC) all have **identical expressive power** (Codd's Theorem: *Relationally Complete*).
- **Safe Expression:** Guaranteed to produce a **finite** number of tuples (e.g., {t | ¬(t ∈ Student)} is *unsafe* because infinitely many non-students exist!).`,
    keyPoints: [
      '6 Basic RA Operators: Select (σ), Project (Π), Union (∪), Set Difference (−), Cartesian Product (×), Rename (ρ).',
      'Derived RA Operators: Intersection (∩), Natural/Theta Join (⋈), Division (÷), Outer Joins (NOT basic!).',
      'Select (σ) filters rows horizontally; Project (Π) picks columns vertically and automatically removes duplicates.',
      'Natural Join = Projection + Filtered Cartesian Product on common attributes.',
      'Outer Join preserves tuples that would be lost in Natural Join.',
      'Relational Algebra, Safe TRC, and Safe DRC are equally expressive (Codd\'s Theorem).',
    ],
    formulas: [
      {
        name: 'Tuple Count Bounds for Natural Join R ⋈ S',
        formula: 'Min tuples = 0  |  Max tuples = |R| × |S|',
        variables: '|R| = cardinality of R, |S| = cardinality of S',
        derivationOrNote:
          'Minimum is 0 when no join keys match. Maximum is |R| × |S| when all tuples share the same join key value (or no common attribute exists). If the common attribute is a Primary Key in S and Foreign Key in R, max tuples = |R|.',
        example: 'For |R| = 3 and |S| = 2 (no key constraint specified), max tuples in R ⋈ S = 3 × 2 = 6 (ch07-q0148).',
      },
      {
        name: 'Division Operator in Basic Relational Algebra',
        formula: 'R(A, B) ÷ S(B) = Π_A(R) − Π_A( (Π_A(R) × S) − R )',
        derivationOrNote: 'First finds all disqualified A values missing at least one B from S, then subtracts them from all A values.',
      },
    ],
    tables: [
      {
        title: 'Relational Algebra Operators & SQL Equivalents',
        headers: ['Operator', 'Symbol', 'Type', 'SQL Equivalent'],
        rows: [
          ['Selection', 'σ_cond(R)', 'Basic (Unary)', 'SELECT * FROM R WHERE cond'],
          ['Projection', 'Π_cols(R)', 'Basic (Unary)', 'SELECT DISTINCT cols FROM R'],
          ['Cartesian Product', 'R × S', 'Basic (Binary)', 'SELECT * FROM R CROSS JOIN S'],
          ['Union / Difference', 'R ∪ S / R − S', 'Basic (Binary)', 'UNION / EXCEPT (MINUS)'],
          ['Intersection', 'R ∩ S', 'Derived (Binary)', 'INTERSECT (or WHERE ... IN)'],
          ['Natural Join', 'R ⋈ S', 'Derived (Binary)', 'SELECT * FROM R NATURAL JOIN S'],
          ['Division', 'R ÷ S', 'Derived (Binary)', 'Double NOT EXISTS nested query'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Equivalence of Semi-Join Relational Algebra Expressions (PDF ch07-q0417)',
        problem:
          'Given R(A, B) and S(B, C), check whether (I) Π_{A,B}(R ⋈ S), (II) R ⋈ Π_B(S), and (III) R ∩ (Π_A(R) × Π_B(S)) produce the same result.',
        steps: [
          'Expression (I): R ⋈ S matches R.B = S.B, then Π_{A,B} keeps only R\'s columns (A, B) for matching rows -> exact Semi-Join R ⋉ S.',
          'Expression (II): Π_B(S) extracts distinct B values in S; joining with R keeps exactly those (A, B) tuples of R whose B exists in S -> exact same Semi-Join R ⋉ S!',
          'Expression (III): Π_A(R) × Π_B(S) generates all pairs (a, b) where a ∈ R.A and b ∈ S.B. Intersecting with R retains precisely those tuples (a, b) ∈ R where b ∈ S.B -> exact same Semi-Join R ⋉ S!',
        ],
        finalAnswer: 'All three expressions (I, II, and III) are identical and compute the Semi-Join R ⋉ S.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Relational Algebra operates on pure mathematical Sets (no duplicates), whereas SQL operates on Bags/Multisets (keeps duplicates unless DISTINCT or set operators UNION/INTERSECT are used).',
    ],
    commonMisconceptions: [
      'Misconception: "Outer Join is a basic operation in Relational Algebra." Correction: FALSE! Only σ, Π, ∪, −, ×, ρ are basic.',
      'Misconception: "Natural Join always produces fewer rows than |R| + |S|." Correction: Without key constraints, Natural Join can produce up to |R| × |S| rows.',
    ],
    examTips: [
      'Remember SQL `WHERE (A, B, C) IN (SELECT * FROM r2)` on union-compatible schemas equals Relational Algebra Intersection `r1 ∩ r2` (ch07-q0112).',
      'Watch for "Division" queries in SQL: whenever a question says "enrolled in ALL prerequisite courses", look immediately for the **double NOT EXISTS** pattern!',
    ],
    realWorldApplications: [
      'PostgreSQL, MySQL, and Oracle parse every SQL query into a Relational Algebra expression tree before applying algebraic optimizations.',
    ],
    connectionsToOtherTopics: [
      'Relational Algebra equivalences power Heuristic Query Optimization in Topic 07-05-01.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0112', 'ch07-q0148', 'ch07-q0152', 'ch07-q0179', 'ch07-q0201',
      'ch07-q0232', 'ch07-q0312', 'ch07-q0335', 'ch07-q0350', 'ch07-q0357',
    ],
  },

  {
    subChapterId: '07-03',
    topicId: 'th-07-03-04',
    title: 'SQL Foundations: DDL, DML, DCL, TCL, Data Types, Wildcards & Built-In Functions',
    summaryIntro:
      'Complete command-level SQL mastery covering DDL/DML/DCL/TCL classification, DROP vs TRUNCATE vs DELETE, CHAR vs VARCHAR storage, operators, LIKE wildcards, BETWEEN inclusivity, NULL 3-valued logic, and single-row scalar functions.',
    definitions: [
      {
        term: 'SQL (Structured Query Language)',
        englishDefinition:
          'The ANSI/ISO standard declarative language for creating, querying, updating, and administering relational databases. Every SELECT query returns a virtual Result Table.',
        hinglishExplanation:
          'SQL relational databases se baat karne ki universal language hai. Isme hum sirf batate hain ki kya data chahiye, aur DBMS khud decide karta hai kaise lana hai.',
      },
      {
        term: 'CHAR(n) vs VARCHAR(n)',
        englishDefinition:
          'CHAR(n) is a fixed-length character string padded with trailing spaces to exactly n characters. VARCHAR(n) (or VARCHAR2 in Oracle) is a variable-length string storing only the actual characters entered (up to n).',
        hinglishExplanation:
          'CHAR(20) mein "Sita" rakhne par bhi length 20 hi gina jayega (16 spaces pad ho jaate hain). VARCHAR(20) mein "Ram" rakhne par sirf 3 characters ki jagah lagti hai (PDF ch07-q0218: 3, 20!).',
      },
      {
        term: 'DROP vs TRUNCATE vs DELETE',
        englishDefinition:
          'DROP TABLE (DDL) deletes both all rows AND the table structure/schema permanently. TRUNCATE TABLE (DDL) removes all rows quickly and resets storage while retaining the empty table structure (cannot use WHERE, auto-committed). DELETE FROM (DML) deletes specific or all rows (supports WHERE, logged row-by-row, can be rolled back).',
        hinglishExplanation:
          'DELETE = kamre se kuch ya saara saaman bahar nikalna (kamra baaki hai, undo/ROLLBACK ho sakta hai). TRUNCATE = poora kamra ek jhatke mein khaali karna (DDL, no WHERE). DROP = poora kamra hi tod dena (data + structure sab khatam!).',
      },
    ],
    detailedContent: `### 1. SQL Sub-Languages (Zero-Confusion Exam Classification)

- **DDL (Data Definition Language — Auto-Committed):** \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\`, \`RENAME\`.
  - \`ALTER TABLE TEACHER ADD COLUMN FEES FLOAT;\` adds a column; \`ALTER TABLE\` also modifies or drops columns.
  - \`DROP SCHEMA name RESTRICT;\` drops a schema only if it has no elements; \`CASCADE\` drops all contained objects too.
- **DML (Data Manipulation Language):** \`SELECT\` (sometimes separately called DQL), \`INSERT INTO\`, \`UPDATE ... SET\`, \`DELETE FROM\`.
  - \`INSERT\` can add a single tuple, multiple tuples, or values to specific attributes (NOT new columns — that's \`ALTER\`!).
- **DCL (Data Control Language):** \`GRANT\`, \`REVOKE\`.
- **TCL (Transaction Control Language):** \`COMMIT\`, \`ROLLBACK\`, \`SAVEPOINT\`.
- **MySQL / Oracle Metadata Commands:** \`SHOW TABLES;\` lists all non-temporary tables in a MySQL database; \`DESC MANAGER;\` displays columns, data types, keys, and nullability.

### 2. Operators, Precedence, Wildcards & NULL Semantics

- **Arithmetic Precedence:** \`*\`, \`/\`, and \`%\` all share the **exact same precedence** (evaluated left-to-right), higher than \`+\` and \`-\`.
- **Valid Relational Operators:** \`=\`, \`<>\` (or \`!=\`), \`<\`, \`>\`, \`<=\`, \`>=\`. (Trap: \`=>\` is NOT a valid SQL relational comparison operator!)
- **String Concatenation Operator (ANSI/Oracle SQL):** \`||\` (double pipe). Single-line SQL comment: \`--\`.
- **Pattern Matching (\`LIKE\`):**
  - \`%\` matches **zero, one, or multiple characters** (e.g., \`LIKE '%RPSC%'\` or \`LIKE '%GAR%'\`).
  - \`_\` (underscore) matches **exactly one character** (e.g., second letter 'A' -> \`LIKE '_A%'\`; starts with 'A' and length 5 -> \`LIKE 'A____'\`).
  - (MS Access wildcard): \`?\` matches any single character, \`*\` matches any string.
- **Range & Set Predicates:**
  - \`Price BETWEEN 10 AND 20\` is **inclusive** on BOTH endpoints (10 ≤ Price ≤ 20)!
  - \`city IN ('Jaipur', 'Delhi', 'Agra')\` matches any value in the list.
- **NULL Three-Valued Logic (\`TRUE\`, \`FALSE\`, \`UNKNOWN\`):**
  - Never write \`WHERE Address = NULL\` (always evaluates to UNKNOWN!). Always use \`WHERE Address IS NULL\` or \`IS NOT NULL\`.
  - Arithmetic with NULL yields NULL (\`10 + NULL = NULL\`).
  - Notice classic PDF \`ch07-q0227\`: \`Age > 21\` + \`Age <= 21\` misses rows where \`Age IS NULL\`, so their combined count can be strictly LESS than \`SELECT Name FROM people\`!

### 3. Single-Row Functions Tested Directly in Original PDFs

- **Numeric:**
  - \`ROUND(65.726, -1)\` rounds to the nearest 10 -> **\`70\`**! (Negative precision rounds left of the decimal point.)
  - \`SELECT 6 MOD 20;\` -> **\`6\`** (since 6 = 0 × 20 + 6).
  - \`CEILING(x)\` returns the smallest integer ≥ x.
- **Date/Time:** \`DATEDIFF(enddate, startdate)\` reports difference between two dates; \`GETDATE()\` (SQL Server) returns current system timestamp without timezone offset.
- **SQL Data Types:** \`INT\`, \`FLOAT\` (stores decimals), \`CHAR\`, \`VARCHAR\`, \`DATE\`, \`BLOB\`, \`OLE Object\` (Access). (Trap: \`BASE\` is NOT an SQL data type!)`,
    keyPoints: [
      'DDL = CREATE, ALTER, DROP, TRUNCATE; DML = SELECT, INSERT, UPDATE, DELETE; DCL = GRANT, REVOKE; TCL = COMMIT, ROLLBACK.',
      'TRUNCATE is DDL (not DML!); DELETE is DML (supports WHERE and ROLLBACK); DROP removes structure + data.',
      'CHAR(20) stores fixed length 20 (space-padded); VARCHAR(20) stores actual length (e.g., "Ram" -> 3).',
      'LIKE wildcards: % = 0 or more chars, _ = exactly 1 char. BETWEEN a AND b is INCLUSIVE (a <= x <= b).',
      'Always check NULL using IS NULL / IS NOT NULL — never = NULL.',
      'ROUND(65.726, -1) = 70; 6 MOD 20 = 6; SQL concatenation = ||; SQL comment = --.',
      'SHOW TABLES lists tables in MySQL; DESC table_name displays schema fields and types.',
    ],
    formulas: [],
    tables: [
      {
        title: 'DELETE vs TRUNCATE vs DROP Comparison',
        headers: ['Feature', 'DELETE', 'TRUNCATE', 'DROP'],
        rows: [
          ['Category', 'DML', 'DDL', 'DDL'],
          ['WHERE Clause?', 'Yes (selective rows)', 'No (all rows removed)', 'No (entire table removed)'],
          ['Table Structure', 'Preserved', 'Preserved', 'Permanently Deleted'],
          ['Rollback Possible?', 'Yes (logged per row)', 'No (auto-committed in Oracle/MySQL)', 'No (auto-committed)'],
          ['Speed', 'Slower (row-by-row)', 'Very fast (deallocates pages)', 'Instant metadata drop'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Essential DDL, DML, Wildcards & Scalar Functions',
        language: 'sql',
        code: `-- 1. Add column (DDL)
ALTER TABLE TEACHER ADD COLUMN FEES FLOAT;

-- 2. Increase fees by 10% (DML)
UPDATE STUDENT SET FEES = FEES * 1.1;

-- 3. Second letter is 'A' using single-char wildcard (_)
SELECT * FROM EMPLOYEE WHERE NAME LIKE '_A%';

-- 4. Find customers with missing address (NULL check)
SELECT Name FROM Customers WHERE Address IS NULL;

-- 5. Numeric scalar functions (PDF exact tests)
SELECT ROUND(65.726, -1), 6 MOD 20, CEILING(4.2);`,
        output: `ROUND(65.726, -1) = 70 | 6 MOD 20 = 6 | CEILING(4.2) = 5`,
        explanation:
          'Demonstrates five exact PDF MCQ patterns: ALTER ADD, UPDATE arithmetic, LIKE "_A%", IS NULL check, and negative-scale ROUND + MOD.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'NULL Semantics in Partitioned Queries (PDF ch07-q0227)',
        problem:
          'Query 1: SELECT Name FROM people WHERE Age > 21 (returns 5 rows). Query 2: SELECT Name FROM people WHERE Age <= 21 (returns 4 rows). Query 3: SELECT Name FROM people (returns 10 rows). How is this possible?',
        steps: [
          'In 2-valued logic, every person has Age > 21 or Age <= 21, so 5 + 4 should equal 9.',
          'In SQL 3-valued logic, if 1 person has Age = NULL, BOTH (NULL > 21) and (NULL <= 21) evaluate to UNKNOWN, so that row is excluded from BOTH Query 1 and Query 2.',
          'Query 3 has no WHERE clause, so it returns all 5 + 4 + 1 = 10 rows!',
        ],
        finalAnswer: 'Query 3 can return 10 (or more) rows whenever tuples have Age = NULL.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A ROLLBACK statement undoes ONLY uncommitted DML changes made since the last COMMIT (or to a SAVEPOINT); it does NOT erase already-committed data modifications!',
      'In SQL, CHECK constraints pass when the predicate evaluates to TRUE or UNKNOWN (NULL), whereas WHERE clauses keep rows ONLY when the predicate is TRUE.',
    ],
    commonMisconceptions: [
      'Misconception: "TRUNCATE is a DML command like DELETE." Correction: TRUNCATE is a DDL command!',
      'Misconception: "BETWEEN 10 AND 20 excludes 10 and 20." Correction: BETWEEN is strictly INCLUSIVE on both bounds (>= 10 AND <= 20).',
      'Misconception: "INSERT() is a numeric function in SQL." Correction: INSERT() in MySQL is a STRING function (inserts a substring into a string), not numeric!',
    ],
    examTips: [
      'Watch syntax traps: `=>` is invalid (must be `>=`); `ORDER BY Country ASC, DESC Customer` is invalid (ASC/DESC always comes AFTER the column name!).',
      'Check `CHAR(20)` vs `VARCHAR(20)` carefully: `Ram` in VARCHAR(20) = 3, `Sita` in CHAR(20) = 20.',
    ],
    realWorldApplications: [
      'Enterprise apps use VARCHAR for names/emails to save storage and CHAR(2) for fixed-length codes like country ISO codes ("IN", "US") for faster fixed-offset parsing.',
    ],
    connectionsToOtherTopics: [
      'Next topic (07-03-05) builds directly on SELECT with Joins, GROUP BY, HAVING, Subqueries, and Views.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0114', 'ch07-q0116', 'ch07-q0123', 'ch07-q0124', 'ch07-q0125',
      'ch07-q0126', 'ch07-q0128', 'ch07-q0130', 'ch07-q0131', 'ch07-q0133',
      'ch07-q0134', 'ch07-q0135', 'ch07-q0136', 'ch07-q0137', 'ch07-q0138',
      'ch07-q0147', 'ch07-q0149', 'ch07-q0155', 'ch07-q0157', 'ch07-q0158',
      'ch07-q0161', 'ch07-q0165', 'ch07-q0169', 'ch07-q0171', 'ch07-q0172',
      'ch07-q0176', 'ch07-q0182', 'ch07-q0186', 'ch07-q0188', 'ch07-q0190',
      'ch07-q0200', 'ch07-q0205', 'ch07-q0206', 'ch07-q0208', 'ch07-q0218',
      'ch07-q0224', 'ch07-q0227', 'ch07-q0237', 'ch07-q0240', 'ch07-q0241',
      'ch07-q0245', 'ch07-q0246', 'ch07-q0047-p366-2', 'ch07-q0248',
      'ch07-q0255', 'ch07-q0256', 'ch07-q0257', 'ch07-q0261', 'ch07-q0262',
      'ch07-q0268', 'ch07-q0269', 'ch07-q0271', 'ch07-q0272', 'ch07-q0276',
      'ch07-q0280', 'ch07-q0283', 'ch07-q0285', 'ch07-q0287', 'ch07-q0290',
      'ch07-q0293', 'ch07-q0294', 'ch07-q0295', 'ch07-q0296', 'ch07-q0297',
      'ch07-q0302', 'ch07-q0307', 'ch07-q0308', 'ch07-q0313', 'ch07-q0316',
      'ch07-q0317', 'ch07-q0318', 'ch07-q0320', 'ch07-q0321', 'ch07-q0323',
      'ch07-q0324', 'ch07-q0326', 'ch07-q0329', 'ch07-q0333', 'ch07-q0338',
      'ch07-q0343', 'ch07-q0351', 'ch07-q0352',
    ],
  },

  {
    subChapterId: '07-03',
    topicId: 'th-07-03-05',
    title: 'Advanced SQL: Clauses Order, Aggregates, Joins, Subqueries, Views, Triggers & Cursors',
    summaryIntro:
      'Mastering complex SQL querying: syntactic vs logical clause execution order, Aggregate functions & NULL handling, WHERE vs HAVING, Inner/Outer/Self Joins, Correlated Subqueries (ALL/ANY/EXISTS), WITH CTEs, Views, Triggers, and Cursors.',
    definitions: [
      {
        term: 'GROUP BY & HAVING Clause',
        englishDefinition:
          'GROUP BY partitions rows sharing identical values in specified columns into summary groups. HAVING filters those formed groups using aggregate predicates (analogous to WHERE filtering individual rows before grouping).',
        hinglishExplanation:
          'WHERE grouping se PEHLE individual rows chhatta hai (isme SUM/AVG/COUNT nahi laga sakte). GROUP BY same values ko ek group mein jodta hai, aur HAVING un groups par filter lagata hai (jaise HAVING AVG(Salary) > 50000).',
      },
      {
        term: 'SQL View (Virtual Table)',
        englishDefinition:
          'A named virtual table derived dynamically from one or more base tables via a stored SELECT query. It stores only its query definition (not duplicated data, except Materialized Views) and enforces logical security and data independence.',
        hinglishExplanation:
          'View ek virtual (nakli) table hai jo asal mein ek saved SELECT query hoti hai. Isse user ko sirf allowed columns dikhaye ja sakte hain bina asli table ka access diye.',
      },
      {
        term: 'Trigger & Cursor',
        englishDefinition:
          'A Trigger is a special stored procedural block automatically fired by the DBMS when a specified DML event (BEFORE/AFTER INSERT, UPDATE, DELETE) occurs on a table. A Cursor is a pointer/control structure that traverses rows of a query result set one tuple at a time in procedural SQL.',
        hinglishExplanation:
          'Trigger ek automatic alarm/action hai jo kisi INSERT/UPDATE/DELETE par khud chal padta hai (jaise audit log likhna). Cursor result set ki rows ko ek-ek karke loop mein process karne ka pointer hai.',
      },
    ],
    detailedContent: `### 1. SQL SELECT Clause Order: Syntactic vs Execution Order

**Mandatory Writing (Syntax) Order (repeatedly asked in exams!):**
\`SELECT\` -> \`FROM\` -> \`WHERE\` -> \`GROUP BY\` -> \`HAVING\` -> \`ORDER BY\`
*(Notice: \`ORDER BY col1, col2 DESC\` sorts \`col1\` in default **ASC** and \`col2\` in **DESC**!)*

**Internal Logical Execution Order:**
1. \`FROM\` (and \`JOIN\`s) -> 2. \`WHERE\` (row filter) -> 3. \`GROUP BY\` (bucketing) -> 4. \`HAVING\` (group filter) -> 5. \`SELECT\` (projection & \`DISTINCT\`) -> 6. \`ORDER BY\` (sorting) -> 7. \`LIMIT\`.

### 2. Aggregate Functions & Illegal Queries

The five standard SQL aggregate functions are: **\`COUNT\`, \`SUM\`, \`AVG\`, \`MAX\`, \`MIN\`**. (Traps: \`COMPUTE\`, \`CROSS PRODUCT\`, \`DATE()\`, \`LTRIM()\` are NOT aggregate functions!)
- **\`COUNT(*)\` vs \`COUNT(col)\`:** \`COUNT(*)\` counts **ALL rows including NULLs**; \`COUNT(col)\` (and \`SUM\`, \`AVG\`, \`MAX\`, \`MIN\`) **IGNORES NULL values**!
- **Golden Rule of \`GROUP BY\`:** Any non-aggregated column in the \`SELECT\` list MUST appear in the \`GROUP BY\` clause! Therefore, \`SELECT A, COUNT(*) FROM R;\` (without \`GROUP BY A\`) is **ILLEGAL**!
- **Duplicate Elimination:** Use \`DISTINCT\` (MySQL/ANSI) or \`UNIQUE\` (older SQL/Oracle) in the \`SELECT\` clause.

### 3. Complete SQL Joins Guide

- **Inner Join:** Returns only rows satisfying the join condition.
- **Natural Join:** Automatically joins on all identically named columns and removes duplicate join columns.
- **Self Join:** Joining a table to **itself** using table aliases (e.g., finding an employee's manager from the same \`Employee\` table).
- **Left / Right / Full Outer Join:**
  - *Left Outer Join:* All rows from Left table + matching Right rows (NULL if no match).
  - *Right Outer Join:* All rows from Right table + matching Left rows.
  - *Full Outer Join:* Returns ALL records when there is a match in EITHER left or right table, preserving unmatched rows from both sides!
- **Cross Join (Cartesian Product):** \`SELECT SNAME, GNAME FROM STUDENTS, GAMES;\` without a WHERE join condition produces every possible pair.

### 4. Subqueries (Nested Queries), Correlated Subqueries & CTEs

- **Uncorrelated Subquery:** Inner query executes once and passes values to outer query (e.g., \`WHERE Salary >= ALL (SELECT Salary FROM EMPLOYEE)\` finds employees getting the **maximum salary**!).
- **Correlated Subquery:** Inner query references a column from the outer query and re-executes for EVERY outer row!
  - Classic GATE/PDF query (\`ch07-q0199\`): \`SELECT title FROM book B WHERE (SELECT COUNT(*) FROM book T WHERE T.price > B.price) < 7\` -> finds titles of the **7 most expensive books**!
  - Classic Division query (\`ch07-q0202\`): \`NOT EXISTS (prereq EXCEPT enrolled)\` -> students who enrolled in **ALL** prerequisite courses.
- **\`WITH\` Clause (CTE — Common Table Expression):** Creates a temporary named relation scoped solely to the single query in which it is defined.

### 5. Views & Updatability Rules

- A View is NOT a trigger/stored procedure — it is a virtual table!
- **Updatable View Conditions:** A view is generally updatable ONLY if it is defined on a **single base table**, contains the table's **Primary Key**, and uses **NO** \`DISTINCT\`, \`GROUP BY\`, \`HAVING\`, aggregate functions, or set operations. (Claiming any single-table view is ALWAYS updatable is FALSE!)
- **Python–MySQL Connectivity Note (\`ch07-q0386\`):** DML write commands (\`INSERT\`, \`UPDATE\`, \`DELETE\`) require calling \`conn.commit()\` in Python DB-API so changes persist to disk (not needed for \`SELECT\`).`,
    keyPoints: [
      'Exact SELECT syntax order: SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY (default ASC).',
      'COUNT(*) counts NULLs; COUNT(col), SUM, AVG, MAX, MIN ignore NULLs.',
      'SELECT A, COUNT(*) FROM R; without GROUP BY A is an ILLEGAL SQL query.',
      'Self-join joins a table to itself using table aliases; Full Outer Join preserves unmatched rows from BOTH tables.',
      'WHERE Salary >= ALL (SELECT Salary...) retrieves the maximum salary; WITH clause defines a temporary query-scoped relation.',
      'Views are virtual tables (not triggers); a view with aggregates/GROUP BY/DISTINCT is NOT updatable even from a single table.',
      'In Python-MySQL connectivity, INSERT/UPDATE/DELETE require commit() to save permanently.',
    ],
    formulas: [],
    tables: [
      {
        title: 'WHERE vs HAVING Clause Comparison',
        headers: ['Feature', 'WHERE Clause', 'HAVING Clause'],
        rows: [
          ['Filters What?', 'Individual rows BEFORE grouping', 'Summary groups AFTER GROUP BY'],
          ['Aggregate Functions Allowed?', 'NO (syntax error)', 'YES (COUNT, SUM, AVG, MAX, MIN)'],
          ['Usable in UPDATE/DELETE?', 'Yes', 'No (SELECT only)'],
          ['Execution Timing', 'Step 2 (early row pruning)', 'Step 4 (post-aggregation)'],
        ],
      },
      {
        title: 'SQL Join Types Summary',
        headers: ['Join Type', 'Rows Returned', 'Unmatched Rows?'],
        rows: [
          ['INNER JOIN', 'Only matching pairs satisfying ON condition', 'Dropped'],
          ['LEFT OUTER JOIN', 'All Left rows + matching Right rows', 'Left kept (Right = NULL)'],
          ['RIGHT OUTER JOIN', 'All Right rows + matching Left rows', 'Right kept (Left = NULL)'],
          ['FULL OUTER JOIN', 'All rows from both Left and Right tables', 'Both kept with NULL padding'],
          ['SELF JOIN', 'Table joined with itself via aliases', 'Depends on INNER/OUTER'],
          ['CROSS JOIN', 'Full Cartesian Product (|R| × |S|)', 'N/A (no condition)'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Aggregate NULL Behavior & GROUP BY / HAVING (Verified Output)',
        language: 'sql',
        code: `-- Table COACH(CID, CNAME, GAME, SALARY):
-- (G03, VSHALI, NULL, 60000), (G04, AMAN, Cricket, 70000),
-- (G05, NEHA, Chess, 80000),  (G06, RAJ, Tennis, 70000)

SELECT COUNT(GAME), AVG(SALARY)
FROM COACH;

-- Multi-column ORDER BY (title ASC, name DESC):
SELECT title, name
FROM Employee
ORDER BY title, name DESC;`,
        output: `COUNT(GAME) = 3  |  AVG(SALARY) = 70000
(Note: COUNT(GAME) skipped the NULL row, whereas COUNT(*) would return 4!)`,
        explanation:
          'Directly verifies PDF ch07-q0142 & ch07-q0328: COUNT(column) ignores NULL values, and ORDER BY title, name DESC sorts title ascending (default) and name descending.',
      },
      {
        title: 'Correlated Subquery: Employees Earning Above Their Company Average',
        language: 'sql',
        code: `-- Works(emp_name, company_name, salary)
SELECT emp_name
FROM Works T
WHERE salary > (
  SELECT AVG(salary)
  FROM Works S
  WHERE T.company_name = S.company_name
);`,
        output: `Returns every employee whose salary strictly exceeds the average salary of their own company.`,
        explanation:
          'Classic correlated subquery from PDF ch07-q0211: for each row T, the inner query computes AVG(salary) restricted to rows S with the same company_name.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'Tracing a Correlated Subquery for Top-K Books (PDF ch07-q0199)',
        problem:
          'Given book(title, price) with distinct prices, what does `SELECT B.title FROM book B WHERE (SELECT COUNT(*) FROM book T WHERE T.price > B.price) < 7` return?',
        steps: [
          'For a candidate book B, the inner subquery counts how many books T are strictly more expensive than B.',
          'For the 1st most expensive book, 0 books are more expensive (0 < 7 -> included).',
          'For the 7th most expensive book, 6 books are more expensive (6 < 7 -> included).',
          'For the 8th most expensive book, 7 books are more expensive (7 < 7 is FALSE -> excluded).',
        ],
        finalAnswer: 'Titles of the 7 most expensive books.',
      },
    ],
    exceptionsAndSpecialCases: [
      'For `SELECT DISTINCT A, B FROM R1, R2` to equal `R1`, TWO conditions must hold: `R1` has no duplicate rows AND `R2` is non-empty! (If `R2` is empty, the cross product is empty -> 0 rows! Tested in ch07-q0221.)',
      'In a `Crosstab query` (pivot table), data from tables is summarized across rows and columns.',
    ],
    commonMisconceptions: [
      'Misconception: "COUNT(*) and COUNT(col) always return the same number." Correction: COUNT(*) includes NULL rows; COUNT(col) skips rows where col IS NULL.',
      'Misconception: "ORDER BY title, name DESC sorts BOTH title and name in descending order." Correction: DESC applies ONLY to the immediately preceding column (`name`); `title` defaults to ASC!',
    ],
    examTips: [
      'Memorize: `SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY`. Any option placing WHERE before FROM (e.g., `SELECT * WHERE ... FROM ...`) is immediately a syntax error!',
      'Remember `WITH` = temporary relation for a single query; `View` = virtual table; `Self-join` = possible via table alias.',
    ],
    realWorldApplications: [
      'BI dashboards rely heavily on `GROUP BY`, `HAVING`, `JOIN`, and `WITH` CTEs to summarize millions of sales rows into regional KPI reports.',
    ],
    connectionsToOtherTopics: [
      'SQL joins and predicates are transformed into execution plans by the Query Optimizer in Topic 07-05-01.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0110', 'ch07-q0113', 'ch07-q0115', 'ch07-q0117', 'ch07-q0118',
      'ch07-q0119', 'ch07-q0127', 'ch07-q0139', 'ch07-q0141', 'ch07-q0142',
      'ch07-q0143', 'ch07-q0144', 'ch07-q0145', 'ch07-q0153', 'ch07-q0156',
      'ch07-q0159', 'ch07-q0162', 'ch07-q0163', 'ch07-q0164', 'ch07-q0166',
      'ch07-q0173', 'ch07-q0174', 'ch07-q0177', 'ch07-q0178', 'ch07-q0194',
      'ch07-q0195', 'ch07-q0198', 'ch07-q0199', 'ch07-q0202', 'ch07-q0203',
      'ch07-q0211', 'ch07-q0212', 'ch07-q0213', 'ch07-q0216', 'ch07-q0221',
      'ch07-q0225', 'ch07-q0226', 'ch07-q0229', 'ch07-q0239', 'ch07-q0254',
      'ch07-q0258', 'ch07-q0259', 'ch07-q0260', 'ch07-q0263', 'ch07-q0270',
      'ch07-q0273', 'ch07-q0275', 'ch07-q0281', 'ch07-q0286', 'ch07-q0292',
      'ch07-q0300', 'ch07-q0303', 'ch07-q0304', 'ch07-q0305', 'ch07-q0306',
      'ch07-q0311', 'ch07-q0314', 'ch07-q0319', 'ch07-q0322', 'ch07-q0325',
      'ch07-q0327', 'ch07-q0328', 'ch07-q0337', 'ch07-q0340', 'ch07-q0342',
      'ch07-q0349', 'ch07-q0353', 'ch07-q0354',
    ],
  },

  {
    subChapterId: '07-03',
    topicId: 'th-07-03-06',
    title: 'Functional Dependencies, Armstrong\'s Axioms, Decomposition & Normalization (1NF–5NF)',
    summaryIntro:
      'The single highest-weightage theoretical area in DBMS exams: Functional Dependencies, Armstrong\'s Axioms, Attribute Closure, Candidate Key discovery, Lossless Join & Dependency Preservation, full Normalization ladder (1NF, 2NF, 3NF, BCNF, 4NF, 5NF), and Denormalization.',
    definitions: [
      {
        term: 'Functional Dependency (X → Y)',
        englishDefinition:
          'A constraint between two sets of attributes X (Determinant) and Y (Dependent) in a relation R such that whenever two tuples agree on all attributes of X, they MUST also agree on all attributes of Y.',
        hinglishExplanation:
          'Agar do rows mein RollNo (X) same hai, toh unka Name (Y) bhi pakka same hona chahiye — isse likhte hain RollNo → Name. Left side = Determinant, Right side = Dependent.',
      },
      {
        term: 'Attribute Closure (X⁺) & Canonical Cover',
        englishDefinition:
          'The Attribute Closure X⁺ under a set of FDs F is the set of all attributes functionally determined by X. A Canonical (Minimal) Cover Fc is an equivalent simplified set of FDs with singleton right-hand sides, no extraneous attributes on the LHS, and no redundant FDs.',
        hinglishExplanation:
          'X se shuru karke saare FDs apply karte jao — jitne bhi attributes X se nikal sakein unka poora set X⁺ (Closure) kehlata hai. Agar X⁺ mein table ke saare columns aa jayein, toh X ek Superkey hai!',
      },
      {
        term: 'Normalization & Modification Anomalies',
        englishDefinition:
          'Normalization is the systematic process of decomposing poorly designed relations into smaller well-structured normal forms to eliminate data redundancy and Insertion, Deletion, and Update Anomalies.',
        hinglishExplanation:
          'Badi uljhi hui table mein ek hi data baar-baar repeat hone se Insertion, Deletion aur Update anomalies aati hain. Normalization table ko scientific rules (1NF se 5NF) ke hisaab se tod kar in anomalies ko khatam karta hai. (Yaad rakhna: Normalization joins ko kam karne ke liye NAHI hota — balki joins badh jaate hain!)',
      },
      {
        term: 'Denormalization',
        englishDefinition:
          'The deliberate introduction of controlled redundancy (merging normalized tables back together) to reduce expensive joins and improve read-query performance.',
        hinglishExplanation:
          'Jab bohot zyada joins ki wajah se read queries slow ho jaayein, toh performance badhane ke liye jaan-bujhkar thodi redundancy wapas laane ko Denormalization kehte hain.',
      },
    ],
    detailedContent: `### 1. Armstrong's Axioms & Inference Rules (Sound & Complete)

**Primary Axioms:**
1. **Reflexivity:** If Y ⊆ X, then X → Y (Trivial FD).
2. **Augmentation:** If X → Y, then XZ → YZ.
3. **Transitivity:** If X → Y and Y → Z, then X → Z.

**Derived (Secondary) Rules:**
4. **Union:** If X → Y and X → Z, then X → YZ.
5. **Decomposition:** If X → YZ, then X → Y and X → Z.
6. **Pseudo-Transitivity:** If X → Y and WY → Z, then WX → Z.

(CRITICAL EXAM TRAP — PDF ch07-q0078): **LHS CANNOT be decomposed!** AB → C does **NOT** imply A → C, B → C, or A → B!

### 2. Finding All Candidate Keys (3-Step Algorithm)

Partition attributes of R by where they appear in FDs:
- **Essential (Never on RHS):** MUST be in every Candidate Key! Compute their closure first.
- If Essential⁺ = all attributes of R, then Essential is the **unique Candidate Key**.
- Otherwise, append attributes from the **Middle (both LHS & RHS)** one by one until closure covers all of R, keeping only minimal sets. (Attributes appearing ONLY on RHS never enter a Candidate Key unless trivial.)

### 3. Lossless Join & Dependency Preservation

When decomposing R into R_1 and R_2:
- **Lossless-Join Condition (Binary Test):** Decomposition is lossless if and only if:
  **(R₁ ∩ R₂) → R₁  OR  (R₁ ∩ R₂) → R₂**
  (If R₁ ∩ R₂ = ∅, decomposition is ALWAYS Lossy!)
- **Dependency Preserving:** (F₁ ∪ F₂)⁺ = F⁺ — every original FD can be checked locally within R_1 or R_2 without joining them.

### 4. The Complete Normalization Ladder (1NF → 2NF → 3NF → BCNF → 4NF → 5NF)

Every higher normal form strictly implies all lower ones (5NF ⊂ 4NF ⊂ BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF):
1. **1NF (First Normal Form):** Every attribute domain contains **atomic (scalar) values only** — disallows multivalued attributes and nested relations (relations within relations).
2. **2NF (Second Normal Form):** In 1NF AND **NO Partial Dependency** — no non-prime attribute depends on a *proper subset* of any Candidate Key. (Every non-prime attribute is *fully functionally dependent* on every Candidate Key.)
   - *Shortcut:* If every Candidate Key has only 1 attribute, the relation is **automatically in 2NF**!
3. **3NF (Third Normal Form):** In 2NF AND **NO Transitive Dependency** of a non-prime attribute on a key. Formally, for every non-trivial FD X → A:
   - EITHER **X is a Superkey**, OR **A is a Prime Attribute** (part of some Candidate Key).
   - *Key Facts:* **3NF is considered adequate/satisfactory** for practical RDBMS design. Any relation can ALWAYS be decomposed into **Lossless + Dependency-Preserving 3NF**!
4. **BCNF (Boyce-Codd Normal Form — Strict 3.5NF):** For every non-trivial FD X → A, **X MUST be a Superkey** (removes anomalies from overlapping Candidate Keys!).
   - *Key Facts:* Any binary (2-attribute) relation is **ALWAYS in BCNF**! An all-key relation (no non-trivial FDs) is ALWAYS in BCNF. BCNF decomposition is ALWAYS **Lossless**, but **NOT always Dependency-Preserving**!
5. **4NF (Fourth Normal Form):** In BCNF AND **NO non-trivial Multi-Valued Dependency (MVD X →→ Y)** unless X is a Superkey. A 4NF relation contains independent facts about a **single entity** without combining two independent multivalued attributes.
6. **5NF (Fifth Normal Form / Project-Join Normal Form — PJNF):** In 4NF AND every **Join Dependency (JD)** is implied by the Candidate Keys.`,
    keyPoints: [
      'FD X → Y: X is Determinant, Y is Dependent. LHS cannot be split (AB → C does NOT imply A → C).',
      '1NF = atomic scalar values; 2NF = no partial dependency; 3NF = no transitive dependency (X superkey OR Y prime); BCNF = X is ALWAYS a superkey.',
      '4NF removes Multi-Valued Dependencies (MVD); 5NF (PJNF) removes Join Dependencies (JD).',
      '3NF ALWAYS guarantees both Lossless Join and Dependency Preservation; BCNF guarantees Lossless Join but NOT always Dependency Preservation.',
      'Every binary (2-attribute) relation is ALWAYS in BCNF; every BCNF relation is guaranteed to be in 3NF and 2NF.',
      'Normalization does NOT reduce the number of joins — it eliminates anomalies (Denormalization reduces joins).',
    ],
    formulas: [
      {
        name: 'Binary Lossless-Join Decomposition Test',
        formula: '(R1 ∩ R2)⁺ ⊇ R1   OR   (R1 ∩ R2)⁺ ⊇ R2',
        derivationOrNote: 'The common attributes between R1 and R2 must be a superkey of at least one of the two decomposed tables.',
        example: 'R(M,N,P,Q) with M→N, P→Q split into R1(M,N) and R2(P,Q): R1 ∩ R2 = ∅ -> Dependency Preserving but NOT Lossless! (PDF ch07-q0395).',
      },
      {
        name: 'BCNF vs 3NF Formal Test for Non-Trivial X → A',
        formula: '3NF: (X is Superkey) OR (A is Prime)   |   BCNF: (X is Superkey) ONLY',
        derivationOrNote: 'Notice a prime attribute CAN be transitively dependent on a key in 3NF (so claiming it cannot is FALSE — PDF ch07-q0404!), whereas BCNF forbids even prime RHS if LHS is not a superkey.',
      },
    ],
    tables: [
      {
        title: 'Complete Normalization Ladder (1NF to 5NF)',
        headers: ['Normal Form', 'Eliminates', 'Formal Rule', 'Lossless?', 'Dep. Preserving?'],
        rows: [
          ['1NF', 'Non-atomic / nested relations', 'All domains contain scalar atomic values', 'Yes', 'Yes'],
          ['2NF', 'Partial Dependency', 'No ProperSubset(CK) → Non-Prime', 'Yes', 'Yes'],
          ['3NF', 'Transitive Dependency', 'For X → A: X is Superkey OR A is Prime', 'Always Yes', 'Always Yes'],
          ['BCNF', 'Overlapping CK / non-SK LHS', 'For every non-trivial X → A: X is Superkey', 'Always Yes', 'NOT Always'],
          ['4NF', 'Multi-Valued Dependency (MVD)', 'For non-trivial X →→ Y: X is Superkey', 'Always Yes', 'N/A'],
          ['5NF (PJNF)', 'Join Dependency (JD)', 'Every JD implied by Candidate Keys', 'Always Yes', 'N/A'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Strict Inclusion Hierarchy of Normal Forms',
        caption: 'Every BCNF table is automatically in 3NF, 2NF, and 1NF, but the converse is false.',
        ascii: `+--------------------------------------------------+
| 1NF (Atomic Values)                              |
|  +--------------------------------------------+  |
|  | 2NF (No Partial FD)                        |  |
|  |  +--------------------------------------+  |  |
|  |  | 3NF (No Transitive FD; Adequate)     |  |  |
|  |  |  +--------------------------------+  |  |  |
|  |  |  | BCNF (LHS always Superkey)     |  |  |  |
|  |  |  |  +--------------------------+  |  |  |  |
|  |  |  |  | 4NF (No MVD) -> 5NF (JD) |  |  |  |  |
|  |  |  |  +--------------------------+  |  |  |  |
|  |  |  +--------------------------------+  |  |  |
|  |  +--------------------------------------+  |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Finding Candidate Key & Highest Normal Form (PDF ch07-q0405)',
        problem:
          'Find the Candidate Keys and highest Normal Form of R(A, B, C, D) with F = {AB → C, AB → D, C → A, D → B}.',
        steps: [
          'Step 1 (Candidate Keys): Compute closures: (AB)⁺ = {A,B,C,D}; (BC)⁺ = {B,C,A,D}; (CD)⁺ = {C,D,A,B}; (AD)⁺ = {A,D,B,C}. None of the single attributes {A,B,C,D} reaches all 4. So Candidate Keys = {AB, BC, CD, AD}.',
          'Step 2 (Prime Attributes): Every attribute {A, B, C, D} is part of a Candidate Key -> ALL attributes are Prime! (0 Non-Prime attributes -> automatically in 2NF and 3NF!)',
          'Step 3 (Check BCNF): Look at C → A. Is C a superkey? C⁺ = {C, A} ≠ {A,B,C,D} -> NO! Look at D → B. Is D a superkey? D⁺ = {D, B} ≠ {A,B,C,D} -> NO! Therefore R fails BCNF.',
        ],
        finalAnswer: 'Highest Normal Form is Third Normal Form (3NF), NOT BCNF.',
      },
      {
        title: 'Checking 1NF vs 2NF on Complex FD Set (PDF ch07-q0083 & ch07-q0397)',
        problem:
          'In R(A,B,C,D,E,F,G,H) with atomic fields and F = {CH → G, A → BC, B → CFH, E → A, F → EG}, find the highest Normal Form.',
        steps: [
          'Step 1: Notice D never appears on any RHS, so D is essential. Compute closures of singletons + D: (ED)⁺ = {E,D,A,B,C,F,H,G} = R! Also (AD)⁺ = R, (BD)⁺ = R, (FD)⁺ = R. Thus Candidate Keys are {AD, BD, ED, FD}.',
          'Step 2: Prime attributes = {A, B, D, E, F}. Non-Prime attributes = {C, G, H}.',
          'Step 3: Check 2NF (no partial dependency of Non-Prime on proper subset of a CK). Look at A → BC (so A → C). Here A is a proper subset of Candidate Key AD, and C is a Non-Prime attribute! Partial dependency exists!',
        ],
        finalAnswer: 'R is in 1NF, but NOT in 2NF.',
      },
    ],
    exceptionsAndSpecialCases: [
      'If two tuples in a table instance have the same X value but DIFFERENT Y values, then X → Y does NOT hold on that instance (PDF ch07-q0079, ch07-q0197).',
      'Decomposition R(A,B,C) -> R1(A,B), R2(A,C) is lossless ONLY IF A → B or A → C holds; without FDs it is NOT always lossless! (PDF ch07-q0418).',
    ],
    commonMisconceptions: [
      'Misconception: "Any relation with 2 attributes might fail BCNF." Correction: FALSE! Every binary relation R(A, B) is ALWAYS in BCNF (if A→B, A is a superkey; if neither holds, AB is the key).',
      'Misconception: "Normalization reduces the number of joins." Correction: FALSE! Normalization splits tables so it INCREASES joins; Denormalization reduces joins.',
      'Misconception: "BCNF is always dependency preserving." Correction: FALSE! BCNF is always lossless-join, NOT always dependency-preserving (3NF is both!).',
    ],
    examTips: [
      'For "Find Key" MCQs (like ch07-q0081, ch07-q0406): instantly identify attributes NEVER appearing on the RHS — they MUST be in the answer key!',
      'Remember exact matches: 2NF = Partial FD, 3NF = Transitive FD (adequate for RDBMS), BCNF = Overlapping CKs / not always dependency-preserving, 4NF = MVD, 5NF = Join Dependency.',
    ],
    realWorldApplications: [
      'OLTP production databases (banks, hospitals, e-commerce order engines) are standardized to 3NF/BCNF to prevent billing anomalies, while reporting warehouses selectively denormalize to Star Schemas.',
    ],
    connectionsToOtherTopics: [
      'Many normalization & FD MCQs appear across subchapters 07-01, 07-02, 07-04, and 07-05 — mastering this topic unlocks 35+ original PDF questions across the chapter!',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0181', 'ch07-q0197', 'ch07-q0207', 'ch07-q0210', 'ch07-q0222',
      'ch07-q0243', 'ch07-q0288', 'ch07-q0175', 'ch07-q0310', 'ch07-q0345',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 07-04: Database Security, Transaction Management, Intro to Query
  // =========================================================================
  {
    subChapterId: '07-04',
    topicId: 'th-07-04-01',
    title: 'Database Security, Access Control (DAC/MAC/RBAC), Views & SQL Injection',
    summaryIntro:
      'Protecting database confidentiality, integrity, and availability through Access Control models (DAC, MAC, RBAC), SQL GRANT/REVOKE privileges, Views, Encryption, Auditing, and preventing SQL Injection attacks.',
    definitions: [
      {
        term: 'Data Integrity vs Database Security',
        englishDefinition:
          'Data Integrity refers to the accuracy, correctness, and completeness of data throughout its lifecycle. Database Security protects the database against unauthorized access, malicious modification, or destruction (CIA Triad: Confidentiality, Integrity, Availability).',
        hinglishExplanation:
          'Data Integrity matlab data sahi aur complete hona (galat entry na ho). Database Security matlab unauthorized logo ko data chori karne ya bigadne se rokna.',
      },
      {
        term: 'DAC, MAC & RBAC Access Control',
        englishDefinition:
          'DAC (Discretionary Access Control) grants/revokes privileges per user/object via SQL GRANT/REVOKE. MAC (Mandatory Access Control) enforces system-wide security labels (Top Secret, Secret, Confidential, Unclassified — Bell-LaPadula: No Read Up, No Write Down). RBAC (Role-Based Access Control) assigns permissions to organizational roles (e.g., Doctor, Cashier, db_accessadmin) and maps users to roles.',
        hinglishExplanation:
          'DAC mein owner khud decide karta hai kisko access dena hai (GRANT/REVOKE). MAC mein military-style clearance levels hote hain (Secret banda Top Secret nahi padh sakta). RBAC mein job role ke hisaab se permissions milti hain.',
      },
      {
        term: 'SQL Injection (SQLi)',
        englishDefinition:
          'A critical code-injection vulnerability where untrusted user input is directly concatenated into an SQL query string, allowing attackers to alter query logic (e.g., `\' OR \'1\'=\'1`), bypass authentication, exfiltrate tables, or execute `DROP TABLE`.',
        hinglishExplanation:
          'Jab app user ka input bina clean kiye seedha SQL query mein chipka de, toh hacker login box mein `admin\' --` daal kar bina password login kar sakta hai ya poora data chura sakta hai. Iska pakka ilaaj hai Parameterized Queries (Prepared Statements).',
      },
    ],
    detailedContent: `### 1. Layers of Database Security

1. **Authentication:** Verifying *who* the user is (passwords, MFA, Kerberos, certificates).
2. **Authorization (Access Control):** Verifying *what* an authenticated user is permitted to do (\`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\`, \`REFERENCES\`, \`ALTER\`).
   - Granting full access rights to all users is an immediate **breach of system integrity**!
   - **DAC in SQL:**
     - \`GRANT SELECT, UPDATE(salary) ON Employee TO hr_user WITH GRANT OPTION;\`
     - \`REVOKE SELECT ON Employee FROM hr_user CASCADE;\` (revokes chained grants too).
3. **Views as a Security Mechanism:** Creating a view \`CREATE VIEW Public_Emp AS SELECT emp_id, name, dept FROM Employee;\` hides the \`salary\` column cleanly (**External-level data hiding**).
4. **Encryption:** Encrypts data at rest (TDE — Transparent Data Encryption on disk/backups) and data in transit (TLS/SSL).
5. **Auditing & Statistical Security:** Audit trails log every sensitive query/login for forensics. Statistical databases prevent inference attacks by forbidding aggregate queries over too few tuples.

### 2. SQL Injection & Defenses

- **Vulnerable Code:** \`"SELECT * FROM Users WHERE user='" + input + "' AND pass='" + p + "'"\` -> passing \`' OR 1=1 --\` makes the WHERE clause always TRUE!
- **Primary Defense:** Always use **Parameterized Queries / Prepared Statements** (separates SQL code from bound user data parameters), combined with Principle of Least Privilege (RBAC) and strict input validation.`,
    keyPoints: [
      'Data Integrity = correctness and completeness of data; Security = protecting CIA (Confidentiality, Integrity, Availability).',
      'DAC uses SQL GRANT / REVOKE; MAC uses mandatory security clearance labels (Bell-LaPadula); RBAC maps permissions to job roles.',
      'Views enforce column/row-level confidentiality without duplicating tables.',
      'SQL Injection happens via string concatenation of untrusted inputs; prevented definitively by Parameterized Queries / Prepared Statements.',
      'Never grant full access rights to all users — follow the Principle of Least Privilege.',
    ],
    formulas: [],
    tables: [
      {
        title: 'DAC vs MAC vs RBAC Access Control Models',
        headers: ['Model', 'Access Basis', 'Mechanism', 'Best Fit'],
        rows: [
          ['DAC', 'Resource owner discretion', 'SQL GRANT / REVOKE, ACLs', 'Small/flexible developer databases'],
          ['MAC', 'Fixed sensitivity clearances', 'Bell-LaPadula (No Read Up, No Write Down)', 'Defense, intelligence, government'],
          ['RBAC', 'Organizational job functions', 'CREATE ROLE + GRANT role TO user', 'Enterprise apps, banks, hospitals'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'SQL DCL (RBAC + GRANT/REVOKE) & Safe Parameterized Query',
        language: 'sql',
        code: `-- Create Role & Grant Least-Privilege Access
CREATE ROLE report_viewer;
CREATE VIEW Emp_Public AS SELECT emp_id, emp_name, dept FROM Employee;
GRANT SELECT ON Emp_Public TO report_viewer;
GRANT report_viewer TO intern_rahul;

-- Revoke when intern leaves
REVOKE report_viewer FROM intern_rahul;

-- Parameterized Query (Immune to SQL Injection)
PREPARE login_stmt FROM 'SELECT id FROM Users WHERE email = ? AND pass_hash = ?';`,
        output: `Role created; View access granted cleanly without exposing salary; SQLi neutralized.`,
        explanation:
          'Combines RBAC, View-based data hiding, and Prepared Statements — the gold-standard enterprise security trifecta.',
      },
    ],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In Bell-LaPadula MAC, a Secret user CAN write up to a Top Secret file (*-property allows Append Up to preserve confidentiality) but can NEVER write down to Unclassified!',
    ],
    commonMisconceptions: [
      'Misconception: "Escaping quotes manually is as good as Prepared Statements." Correction: Manual escaping is error-prone across charsets; Prepared Statements separate SQL syntax from data at the protocol level.',
    ],
    examTips: [
      'Remember exact PDF definitions: "Data integrity = correctness and completeness of data" (ch07-q0379); "GRANT/REVOKE = DCL"; "SELECT is NOT a transaction management command" (ch07-q0364).',
    ],
    realWorldApplications: [
      'Healthcare databases (HIPAA) and payment gateways (PCI-DSS) combine RBAC, TLS, TDE encryption, and Prepared Statements to prevent breaches.',
    ],
    connectionsToOtherTopics: [
      'Security controls complement Transaction Concurrency & Integrity in Topic 07-04-02.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: ['ch07-q0359', 'ch07-q0362', 'ch07-q0370', 'ch07-q0374', 'ch07-q0379'],
  },

  {
    subChapterId: '07-04',
    topicId: 'th-07-04-02',
    title: 'Transaction Management, ACID Properties, Transaction States & Schedules',
    summaryIntro:
      'Complete transaction theory: ACID properties and the DBMS subsystems enforcing them, Transaction State Diagram, Concurrency Anomalies (Lost Update, Dirty Read, Unrepeatable Read, Phantom Read), Conflict & View Serializability, and Recoverable/Cascadeless/Strict Schedules.',
    definitions: [
      {
        term: 'Transaction',
        englishDefinition:
          'A single logical unit of database work consisting of one or more read/write operations that must execute either completely or not at all, transforming the database from one consistent state to another.',
        hinglishExplanation:
          'Bank account A se ₹500 katna aur B mein ₹500 judna — yeh dono milkar EK Transaction hain. Ya toh dono kaam poore honge (COMMIT), ya dono cancel honge (ROLLBACK).',
      },
      {
        term: 'ACID Properties',
        englishDefinition:
          'Four foundational guarantees of a database transaction: Atomicity (all-or-nothing), Consistency (preserves DB invariants), Isolation (concurrent execution appears serial), and Durability (committed changes survive crashes).',
        hinglishExplanation:
          'A = Atomicity (ya toh sab ya kuch nahi — Recovery Manager), C = Consistency (total paise transfer se pehle aur baad mein barabar — App/Integrity), I = Isolation (do transactions ek doosre ka adhoora data na dekhein — Concurrency Control), D = Durability (COMMIT ke baad bijli jaane par bhi data safe — Recovery Manager).',
      },
      {
        term: 'Conflict Serializable Schedule',
        englishDefinition:
          'A concurrent schedule that can be transformed into a serial schedule by swapping adjacent non-conflicting operations. Two operations conflict iff they belong to different transactions, access the same data item, and at least one is a WRITE (R-W, W-R, or W-W).',
        hinglishExplanation:
          'Agar concurrent schedule ke Precedence Graph (Serialization Graph) mein KOI CYCLE NAHI hai, toh woh schedule pakka Conflict Serializable (100% safe & consistent) hai!',
      },
      {
        term: 'Strict Schedule',
        englishDefinition:
          'A schedule in which transactions can neither READ nor WRITE a data item X until the last transaction that wrote X has either Committed or Aborted.',
        hinglishExplanation:
          'Sabse safe schedule! Jab tak T1 ne X ko write karke COMMIT ya ABORT nahi kar diya, koi doosra transaction T2 us X ko na padh sakta hai na likh sakta hai. Har Strict schedule Cascadeless aur Recoverable hota hai.',
      },
    ],
    detailedContent: `### 1. ACID Properties & Responsible DBMS Components

- **Atomicity (All-or-Nothing):** Enforced by the **Transaction Recovery Manager**.
- **Consistency (Invariant Preservation):** Enforced by **Application Logic & Integrity Constraints**.
- **Isolation (No Interference):** Enforced by the **Concurrency Control Manager** (Locks / Timestamps).
- **Durability (Permanent after COMMIT):** Enforced by the **Recovery Manager** (Write-Ahead Logs).
- (Exam Trap): **Deadlock-freedom** and **Instance** are **NOT** part of ACID properties! All changes become permanent ONLY after **\`COMMIT\`**!

### 2. Transaction State Transition Lifecycle

1. **Active:** Initial state while executing read/write instructions.
2. **Partially Committed:** Final statement has executed, buffers not yet flushed to disk.
3. **Committed:** All changes permanently persisted (cannot be undone via rollback!).
4. **Failed:** Normal execution can no longer proceed (error, constraint violation, deadlock abort, power crash).
5. **Aborted:** Transaction rolled back and database restored to its pre-transaction state (may restart or terminate).
6. **Terminated:** Transaction has exited the system (reached from Committed or Aborted).

### 3. Four Classic Concurrency Anomalies (Must-Know Conflict Pairs!)

1. **Lost Update Problem (W–W Conflict):** T_1 reads X, T_2 reads X, T_1 writes X, T_2 writes X -> T_1's update is silently overwritten and lost! (Directly tested in PDF ch07-q0382 & ch07-q0385!)
2. **Dirty Read / Temporary Update (W–R Conflict):** T_1 writes X (uncommitted), T_2 reads X, then T_1 aborts -> T_2 read invalid phantom garbage. If T_2 commits before T_1 aborts, the schedule becomes **Irrecoverable**!
3. **Unrepeatable Read (R–W Conflict):** T_1 reads X, T_2 modifies & commits X, T_1 reads X again and gets a different value! (Directly tested in PDF ch07-q0369!)
4. **Phantom Read:** T_1 runs a range query (\`WHERE dept='CS'\`), T_2 **INSERTS or DELETES** a matching tuple and commits, T_1 re-runs the query and sees "phantom" rows appear/vanish! (PDF ch07-q0410!)

### 4. Serializability & Recoverability Hierarchies

- **Serializability:** Serial ⊂ Conflict Serializable ⊂ View Serializable.
  - *View Serializability* checks 3 conditions against a serial schedule: same **Initial Read**, same **Updated Read (W→R)**, and same **Final Write**. Every Conflict Serializable schedule is View Serializable; a View Serializable schedule that is NOT Conflict Serializable MUST contain a **Blind Write** (writing without reading first).
- **Recoverability:** Strict ⊂ Cascadeless (ACA) ⊂ Recoverable.
  - **Recoverable:** If T_j reads a value written by T_i, then T_i must commit BEFORE T_j commits.
  - **Cascadeless (Avoids Cascading Aborts — ACA):** T_j cannot READ X written by T_i until T_i commits/aborts (no Dirty Reads!).
  - **Strict:** T_j can NEITHER READ NOR WRITE X written by T_i until T_i commits/aborts.`,
    keyPoints: [
      'ACID = Atomicity, Consistency, Isolation, Durability (Deadlock-freedom and Instance are NOT ACID properties!).',
      'Changes become permanent ONLY after COMMIT; SELECT is NOT a transaction management command.',
      'Conflict pairs: Lost Update = W-W; Dirty Read = W-R; Unrepeatable Read = R-W; Phantom Read = INSERT/DELETE range change.',
      'Conflict Serializability is tested via Precedence Graph (Acyclic graph <=> Conflict Serializable).',
      'Recoverability hierarchy: Strict ⊂ Cascadeless ⊂ Recoverable. Reading uncommitted data and committing leads to an Irrecoverable schedule.',
      'Locks maintain transactional integrity and consistency; two transactions CAN simultaneously hold Shared (S) locks on the same item!',
    ],
    formulas: [],
    tables: [
      {
        title: 'Concurrency Anomalies Quick Reference',
        headers: ['Anomaly', 'Conflict Type', 'Sequence Pattern', 'SQL Isolation Level Preventing It'],
        rows: [
          ['Dirty Read', 'W – R', 'W1(X), R2(X), Abort1', 'READ COMMITTED'],
          ['Unrepeatable Read', 'R – W', 'R1(X), W2(X), Commit2, R1(X)', 'REPEATABLE READ'],
          ['Lost Update', 'W – W', 'R1(X), R2(X), W1(X), W2(X)', 'REPEATABLE READ / 2PL'],
          ['Phantom Read', 'Range INSERT/DELETE', 'Scan1, INSERT2, Commit2, Scan1', 'SERIALIZABLE'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Transaction State Transition Diagram',
        caption: 'Lifecycle of a DBMS transaction from Active execution to Committed or Aborted termination.',
        ascii: `                 +-------------------+        +-------------+
                 | Partially         +------->|  Committed  |---+
                 | Committed         |        +-------------+   |
                 +---------+---------+                          v
          Final stmt       |                            +---------------+
   +----------+  executes  | Crash / Error              |  Terminated   |
   |  Active  +------------+                            +---------------+
   +----+-----+            |                                    ^
        |                  v                                    |
        | Failure   +-------------+   Rollback    +-----------+ |
        +---------->|   Failed    +-------------->|  Aborted  +-+
                    +-------------+               +-----------+`,
      },
    ],
    workedExamples: [
      {
        title: 'Testing Conflict Serializability via Precedence Graph',
        problem:
          'Check whether schedule S: R1(X), R2(X), W1(X), R3(X), W2(X) is Conflict Serializable.',
        steps: [
          'Identify all conflicting pairs (different transactions, same item X, at least one Write):',
          '1. R2(X) before W1(X) -> draw directed edge T2 -> T1.',
          '2. R1(X) before W2(X) -> draw directed edge T1 -> T2.',
          '3. W1(X) before R3(X) -> T1 -> T3; W1(X) before W2(X) -> T1 -> T2; R3(X) before W2(X) -> T3 -> T2.',
          'Check for cycles: T1 -> T2 -> T1 forms a directed cycle!',
        ],
        finalAnswer: 'NOT Conflict Serializable (cycle T1 ↔ T2 exists in the precedence graph).',
      },
    ],
    exceptionsAndSpecialCases: [
      'A schedule can be Serializable yet NOT Recoverable, and vice versa — Serializability (correctness) and Recoverability (crash/abort safety) are orthogonal properties!',
    ],
    commonMisconceptions: [
      'Misconception: "Read-Write conflict is Dirty Read." Correction: Read-Write (R1 then W2 then R1) is **Unrepeatable Read** (PDF ch07-q0369); Write-Read (W1 uncommitted then R2) is **Dirty Read**!',
      'Misconception: "If T1 holds a Shared lock on R, T2 must wait for a Shared lock on R." Correction: Shared (S) locks are COMPATIBLE — T2 is immediately granted the Shared lock (PDF ch07-q0365)!',
    ],
    examTips: [
      'Direct PDF hits: Strict schedule = neither read nor write uncommitted X (ch07-q0361); R-W conflict = Unrepeatable read (ch07-q0369); T1 & T2 read X then both write X = Lost Update (ch07-q0382); Checkpoint = sync point between DB & log file (ch07-q0372).',
    ],
    realWorldApplications: [
      'UPI, stock trading engines, and PostgreSQL/InnoDB transactions rely on Strict schedules and MVCC to provide ACID guarantees across thousands of concurrent users.',
    ],
    connectionsToOtherTopics: [
      'Protocols that enforce serializability and strictness (2PL, Timestamp Ordering) are detailed in Topic 07-05-02.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0360', 'ch07-q0361', 'ch07-q0363', 'ch07-q0364', 'ch07-q0365',
      'ch07-q0366', 'ch07-q0367', 'ch07-q0369', 'ch07-q0371', 'ch07-q0372',
      'ch07-q0373', 'ch07-q0375', 'ch07-q0380', 'ch07-q0381', 'ch07-q0382',
      'ch07-q0383', 'ch07-q0384',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 07-05: Query Processing & Opt., Concurrency Control, Recovery
  // =========================================================================
  {
    subChapterId: '07-05',
    topicId: 'th-07-05-01',
    title: 'Query Processing, Optimization, Storage Hierarchy, Indexing (B/B+ Trees) & RAID',
    summaryIntro:
      'How a DBMS turns SQL into fast disk I/O: the Query Processing pipeline, Heuristic vs Cost-Based Optimization, Primary/Clustering/Secondary & Dense/Sparse Indexes, B-Tree vs B+ Tree internals, Hashing, Tablespace storage hierarchy, and RAID levels.',
    definitions: [
      {
        term: 'Query Optimizer',
        englishDefinition:
          'The DBMS module that rearranges and reorders relational algebra operations, eliminates redundant work, and selects the lowest-cost physical execution plan (indexes, join algorithms) for a query.',
        hinglishExplanation:
          'Query Optimizer DBMS ka sabse smart GPS hai — ek hi SQL query ko chalane ke 10 raaste ho sakte hain, yeh sabse kam disk-reads aur sabse fast algorithm wala execution plan chunta hai.',
      },
      {
        term: 'Primary, Clustering & Secondary Indexes',
        englishDefinition:
          'A Primary Index is an ordered fixed-length file of (Primary Key, Disk Block Pointer) built on a sequentially ordered key field (sparse — 1 entry per block). A Clustering Index is built on a sequentially ordered non-key field (also used synonymously with primary ordered sequential index). A Secondary Index is built on an unordered field (always dense — 1 entry per record).',
        hinglishExplanation:
          'Primary Index = sorted primary key par block-wise index (kam jagah, fast lookup). Clustering Index = sorted field par grouping index. Secondary Index = unsorted column (jaise Name ya City) par har row ke liye entry (Dense).',
      },
      {
        term: 'B-Tree vs B+ Tree',
        englishDefinition:
          'Both are balanced multi-way search trees optimized for disk blocks. In a B-Tree, data record pointers appear in BOTH internal and leaf nodes. In a B+ Tree, data pointers appear ONLY at the leaf nodes, internal nodes store only routing keys (higher fan-out, shallower tree), and all leaf nodes are linked sequentially for blazing-fast range queries.',
        hinglishExplanation:
          'DBMS mein B+ Tree sabse zyada use hota hai kyunki internal nodes mein sirf keys hoti hain (zyada keys ek disk block mein fit -> tree ki height kam -> kam disk I/O), aur saari leaves ek linked list ki tarah judi hoti hain taaki BETWEEN / range queries rocket speed se chalein!',
      },
    ],
    detailedContent: `### 1. Query Processing Pipeline

1. **Parser & Translator:** Checks SQL syntax/semantics against the Data Dictionary and converts SQL into an initial **Relational Algebra** expression.
2. **Query Optimizer:**
   - **Heuristic (Rule-Based) Optimization:** Applies algebraic equivalence rules — most importantly **Push Selections (σ) and Projections (Π) as far down the query tree as possible** BEFORE executing expensive Joins (⋈) or Cartesian Products (×)! Perform most restrictive selections first.
   - **Cost-Based Optimization:** Estimates total I/O + CPU cost using catalog statistics (tuple count, block count, B+ tree height, distinct values) to choose between Nested-Loop Join, Sort-Merge Join, or Hash Join.
3. **Evaluation Engine:** Executes the chosen physical plan against storage buffers.

### 2. Indexing & B+ Tree Mathematics

- **Dense Index:** One index entry for EVERY search-key value/record (required for Secondary Indexes).
- **Sparse Index:** Index entries for only SOME search values (typically 1 anchor record per disk block); works ONLY on physically sorted files (Primary / Clustering Index).
- **B+ Tree Properties (Order p):**
  - Every internal node has at most p block pointers and p − 1 search keys, and at least ⌈p/2⌉ pointers (except root: min 2).
  - Every leaf node stores key-record pointer pairs + 1 sibling pointer linking all leaves in sorted order.
  - Because every leaf is at the **exact same depth**, search time is always O(log_p N) — typically just 3–4 disk reads for 100 million rows!
- **Hashing:** Static hashing uses h(K) = K mod M for O(1) equality lookups (terrible for range queries); Dynamic Hashing (Extendible & Linear Hashing) grows buckets dynamically without full rehashing.

### 3. Logical Storage Hierarchy & RAID for DBMS

- **Oracle/RDBMS Logical Storage Hierarchy:** \`Database -> Tablespaces -> Segments -> Extents -> Data Blocks\`. *(PDF ch07-q0358: A tablespace is broken down into **Segments**!)*
- **RAID Levels for Databases:**
  - **RAID 0 (Striping):** Fast, ZERO fault tolerance.
  - **RAID 1 (Mirroring):** Full redundant copy on paired disks; high write performance + instant fault tolerance — **ideal for storing write-heavy DBMS Transaction Log Files** (e.g., ticket booking logs — directly tested in PDF ch07-q0420!).
  - **RAID 5 (Striping + Distributed Parity):** Good read performance and space efficiency, slower small random writes due to parity recalculation.`,
    keyPoints: [
      'Query Optimizer rearranges/reorders operations, eliminates redundancy, and picks efficient algorithms.',
      'Top heuristic rule: push Selection (σ) and Projection (Π) down BEFORE Joins.',
      'Primary index = ordered file with (Primary Key, Disk Block Pointer); Secondary index is always Dense.',
      'B+ Tree keeps all data pointers ONLY in linked leaf nodes -> higher fan-out, lower height, fast range scans.',
      'Logical storage hierarchy: Tablespace -> Segments -> Extents -> Data Blocks.',
      'RAID Level 1 (Mirroring) is optimal for write-intensive DBMS transaction log files.',
    ],
    formulas: [
      {
        name: 'B+ Tree Internal Node Order (p)',
        formula: 'p · P_block + (p − 1) · K ≤ Block_Size',
        variables: 'p = order (max block pointers), P_block = block pointer size, K = search key size',
        derivationOrNote: 'Because internal nodes omit record pointers, p is much larger than in a B-Tree, minimizing tree height.',
        example: 'Block=1024B, K=12B, P_block=8B => 8p + 12(p-1) <= 1024 => 20p <= 1036 => p = 51.',
      },
      {
        name: 'B+ Tree Leaf Node Order (p_leaf)',
        formula: 'p_leaf · (K + P_record) + P_block ≤ Block_Size',
        variables: 'P_record = data record pointer size, P_block = next-leaf sibling pointer',
        derivationOrNote: 'One block pointer is reserved to point to the next sequential leaf block.',
      },
    ],
    tables: [
      {
        title: 'B-Tree vs B+ Tree Comparison',
        headers: ['Feature', 'B-Tree', 'B+ Tree'],
        rows: [
          ['Data Pointers Location', 'Both internal and leaf nodes', 'ONLY in leaf nodes'],
          ['Internal Node Fan-out (Order)', 'Lower (record pointers consume space)', 'Higher (keys + block pointers only)'],
          ['Tree Height', 'Slightly taller', 'Shallower (fewer disk I/Os)'],
          ['Range Queries (BETWEEN)', 'Slow (repeated tree traversals)', 'Very fast (sequential leaf linked list)'],
          ['Duplicate Search Keys', 'No key duplication', 'Routing keys repeated in leaves'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'B+ Tree Structure with Sequential Leaf Chain',
        caption: 'Internal nodes route searches; all actual record pointers sit at the bottom linked leaves.',
        ascii: `                 +---------------+
                 |   [ 30 | 60 ] |            <-- Root (Routing keys only)
                 +--+-----+---+--+
         +----------+     |   +----------+
         v                v              v
  +------------+   +------------+   +------------+
  | 10 | 20 |* |-->| 30 | 45 |* |-->| 60 | 80 |* |  <-- Linked Leaves (Data ptrs)
  +------------+   +------------+   +------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In a B-Tree, a search may terminate early at the root/internal node, whereas in a B+ Tree EVERY search travels all the way to a leaf — yet B+ Tree is still faster on average due to smaller height and sequential range scans!',
    ],
    commonMisconceptions: [
      'Misconception: "RAID 5 is best for high-update DBMS transaction logs." Correction: RAID 5 suffers a 4-I/O write penalty for parity updates; RAID 1 (Mirroring) is preferred for write-heavy DBMS log files (PDF ch07-q0420).',
    ],
    examTips: [
      'Remember exact PDF definitions: Tablespace splits into **Segments** (ch07-q0358); RAID **Level 1** for heavy DB update log files (ch07-q0420); **Query Optimizer** rearranges operations & eliminates redundancy (ch07-q0033).',
    ],
    realWorldApplications: [
      'MySQL InnoDB stores every table as a Clustered B+ Tree indexed on the Primary Key, while PostgreSQL defaults to B-Tree/B+ Tree variants for `CREATE INDEX`.',
    ],
    connectionsToOtherTopics: [
      'RAID 1 log storage directly supports Write-Ahead Logging and Crash Recovery in Topic 07-05-03.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: ['ch07-q0417', 'ch07-q0420', 'ch07-q0432', 'ch07-q0402'],
  },

  {
    subChapterId: '07-05',
    topicId: 'th-07-05-02',
    title: 'Concurrency Control Protocols: 2PL, Timestamp Ordering, Thomas Write Rule & Deadlocks',
    summaryIntro:
      'Guaranteeing Conflict Serializability under high concurrency: Lock Compatibility Matrix, Basic/Strict/Rigorous/Conservative Two-Phase Locking (2PL), Basic Timestamp Ordering (Conflict Serializable + Deadlock-Free!), Thomas Write Rule, and Wait-Die vs Wound-Wait Deadlock Prevention.',
    definitions: [
      {
        term: 'Shared Lock (S-Lock) vs Exclusive Lock (X-Lock)',
        englishDefinition:
          'A Shared (S) lock allows a transaction to READ a data item and can be held concurrently by multiple transactions. An Exclusive (X) lock allows BOTH reading and writing and cannot be shared with any other S or X lock.',
        hinglishExplanation:
          'S-Lock (Read Lock) multiple log ek saath le sakte hain (sab sirf padh rahe hain). X-Lock (Write Lock) sirf EK transaction ko milta hai — jab tak woh chhod na de, koi aur na padh sakta hai na likh sakta hai.',
      },
      {
        term: 'Two-Phase Locking (2PL)',
        englishDefinition:
          'A locking protocol requiring every transaction to issue locks in two distinct phases: (1) Growing Phase (may acquire locks, cannot release any) and (2) Shrinking Phase (may release locks, cannot acquire any new locks). Guarantees Conflict Serializability.',
        hinglishExplanation:
          '2PL ka simple rule: Pehle jitne locks chahiye le lo (Growing Phase); ek baar pehla lock chhoda (Shrinking Phase shuru), toh phir koi naya lock nahi maang sakte! Yeh Conflict Serializability pakka karta hai, par Deadlock ho sakta hai.',
      },
      {
        term: 'Timestamp Ordering (TO) Protocol',
        englishDefinition:
          'A lock-free concurrency protocol assigning every transaction a unique monotonic timestamp TS(T) upon arrival and enforcing serialization strictly in timestamp order using R-TS(X) and W-TS(X). Guarantees BOTH Conflict Serializability AND Deadlock-Freedom!',
        hinglishExplanation:
          'Lock lagane ke bajaye har transaction ko aate hi token number (Timestamp) de do. Koi transaction wait nahi karta (galat order mein aaya toh abort/rollback hokar naye timestamp se restart hota hai) — isliye Timestamp Ordering mein Deadlock KABHI nahi hota!',
      },
      {
        term: 'Wait-Die vs Wound-Wait Deadlock Prevention',
        englishDefinition:
          'Timestamp-based deadlock prevention schemes where older transactions have smaller timestamps. Wait-Die is NON-PREEMPTIVE (older waits for younger; younger dies/aborts). Wound-Wait is PREEMPTIVE (older wounds/preempts younger; younger waits for older).',
        hinglishExplanation:
          'Wait-Die = Non-preemptive (Bada/Older intezaar karega, Chhota/Younger khud mar/abort jayega). Wound-Wait = Preemptive (Bada/Older chhote ko ghayal/abort karke lock chheen lega, Chhota/Younger intezaar karega).',
      },
    ],
    detailedContent: `### 1. Lock Compatibility Matrix & Lock Conversion

- **S with S:** **Compatible (TRUE)** — granted immediately!
- **S with X / X with S / X with X:** **Incompatible (FALSE)** — requester must wait.
- *PDF ch07-q0381 Check:* If T_1 holds S(Q) and T_2 holds X(R), then T_2 requesting S(Q) is **GRANTED** (S-S compatible), whereas T_1 requesting S(R) is **DENIED/WAITS** (S-X incompatible)!
- **Lock Upgrading (S → X):** Allowed ONLY in the Growing Phase. **Lock Downgrading (X → S):** Allowed ONLY in the Shrinking Phase.

### 2. Variants of Two-Phase Locking (2PL)

1. **Basic 2PL:** Guarantees Conflict Serializability (equivalent serial order = order of **Lock Points**, where last lock was acquired). Suffers from **Deadlocks**, **Starvation**, and **Cascading Rollbacks**!
2. **Strict 2PL (Industry Standard):** Holds ALL **Exclusive (X) locks** until Commit/Abort. Guarantees **Conflict Serializability + Strictness (Cascadeless & Recoverable)**, still possible deadlocks.
3. **Rigorous 2PL:** Holds **ALL locks (both S and X)** until Commit/Abort. Easy to implement; serial order equals commit order.
4. **Conservative (Static) 2PL:** Transaction must pre-declare and acquire ALL required locks atomically BEFORE starting execution -> **Deadlock-Free**!

### 3. Timestamp Ordering (TO) & Thomas Write Rule

Every data item X maintains two timestamps: \`R-TS(X)\` (largest TS of any transaction that read X) and \`W-TS(X)\` (largest TS of any transaction that wrote X).
- **When T_i issues \`READ(X)\`:**
  - If TS(Tᵢ) < W-TS(X) -> Reject & Rollback T_i (value already overwritten by a younger transaction).
  - Else -> Execute Read and set R-TS(X) = max(R-TS(X), TS(Tᵢ)).
- **When T_i issues \`WRITE(X)\`:**
  - If TS(Tᵢ) < R-TS(X) -> Reject & Rollback T_i (younger transaction already read older value).
  - If TS(Tᵢ) < W-TS(X) -> Reject & Rollback T_i (Basic TO).
  - **Thomas Write Rule Modification:** If TS(Tᵢ) < W-TS(X) (and ≥ R-TS(X)), instead of rolling back, simply **IGNORE the obsolete write**! Produces schedules that are **View Serializable** (even when not Conflict Serializable!).
- (Top Repeated PDF Question — ch07-q0407, ch07-q0421, ch08-q0040!): **Which protocol ensures BOTH Conflict Serializability AND Freedom from Deadlock?** -> **Timestamp Ordering ONLY** (NOT Basic 2PL!).
- (PDF ch07-q0415): Valid timestamp variants include Basic TO, Thomas Write Rule, Multiversion TO — **"Multilevel Timestamp Ordering"** is NOT a standard variant!

### 4. Deadlock Prevention: Wait-Die vs Wound-Wait

Both guarantee deadlock freedom because wait edges always flow strictly in one timestamp direction (making a cycle impossible):
- **Wait-Die (Non-Preemptive):** Older requests lock held by Younger -> **Older WAITS**. Younger requests lock held by Older -> **Younger DIES** (aborts & restarts with its *original* timestamp to prevent starvation!).
- **Wound-Wait (Preemptive):** Older requests lock held by Younger -> **Older WOUNDS Younger** (preempts/aborts Younger). Younger requests lock held by Older -> **Younger WAITS**.`,
    keyPoints: [
      '2PL has Growing Phase (lock requests only) and Shrinking Phase (unlock requests only).',
      'Basic 2PL guarantees Conflict Serializability, but is NOT deadlock-free and NOT cascadeless.',
      'Strict 2PL holds X-locks until commit/abort (Strict & Cascadeless); Rigorous 2PL holds both S and X locks until commit/abort.',
      'Timestamp Ordering guarantees BOTH Conflict Serializability AND Freedom from Deadlock (top repeated MCQ!).',
      'Thomas Write Rule ignores obsolete writes and achieves View Serializability.',
      'Wait-Die is NON-PREEMPTIVE; Wound-Wait is PREEMPTIVE (restarted transactions keep their original timestamp to avoid starvation).',
    ],
    formulas: [],
    tables: [
      {
        title: 'Concurrency Control Protocols Master Comparison',
        headers: ['Protocol', 'Conflict Serializable?', 'Deadlock-Free?', 'Cascadeless?', 'Starvation-Free?'],
        rows: [
          ['Basic 2PL', 'Yes', 'No', 'No', 'No'],
          ['Strict 2PL', 'Yes', 'No', 'Yes (Strict)', 'No'],
          ['Rigorous 2PL', 'Yes', 'No', 'Yes (Strict)', 'No'],
          ['Conservative 2PL', 'Yes', 'Yes', 'No (unless Strict)', 'No'],
          ['Basic Timestamp Ordering', 'Yes', 'Yes', 'No (dirty reads possible)', 'No (cascading aborts)'],
          ['Thomas Write Rule', 'View Serializable', 'Yes', 'No', 'No'],
        ],
      },
      {
        title: 'Wait-Die vs Wound-Wait Deadlock Prevention',
        headers: ['Scenario (Holder vs Requester)', 'Wait-Die (Non-Preemptive)', 'Wound-Wait (Preemptive)'],
        rows: [
          ['Older requests lock held by Younger', 'Older WAITS', 'Older WOUNDS (aborts) Younger'],
          ['Younger requests lock held by Older', 'Younger DIES (aborts)', 'Younger WAITS'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Applying Wait-Die and Wound-Wait on Two Transactions',
        problem:
          'T1 has timestamp TS=10 (Older) and T2 has timestamp TS=25 (Younger). T2 currently holds an X-lock on item A. T1 now requests an X-lock on A. What happens under (a) Wait-Die and (b) Wound-Wait?',
        steps: [
          'Compare timestamps: TS(T1) = 10 < TS(T2) = 25, so T1 is Older and T2 is Younger.',
          '(a) Under Wait-Die (Non-Preemptive): Older never preempts Younger -> T1 WAITS for T2 to release A.',
          '(b) Under Wound-Wait (Preemptive): Older preempts Younger -> T1 WOUNDS (aborts/rolls back) T2, takes the lock on A immediately, and T2 restarts later keeping TS=25.',
        ],
        finalAnswer: '(a) Wait-Die: T1 waits. (b) Wound-Wait: T2 is aborted (wounded) and T1 gets the lock.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Tree-based (Graph) Locking Protocol is Deadlock-Free and guarantees Conflict Serializability without requiring 2PL, though it may lock extra ancestor nodes.',
    ],
    commonMisconceptions: [
      'Misconception: "2PL prevents deadlocks." Correction: FALSE! Basic, Strict, and Rigorous 2PL can ALL deadlock (e.g., T1 holds S(X) & wants X(Y); T2 holds S(Y) & wants X(X)). Only Conservative 2PL and Timestamp Ordering are deadlock-free.',
      'Misconception: "Wait-Die is preemptive." Correction: Wait-Die is **Non-Preemptive**; Wound-Wait is **Preemptive** (PDF ch07-q0419!).',
    ],
    examTips: [
      'Triple-verified exam jackpot: "Conflict serializability AND deadlock freedom" -> **Timestamp Ordering ONLY** (ch07-q0407, ch07-q0421).',
      'Memorize mnemonic: **W**ound-Wait = **W**ar (Preemptive); Wait-**D**ie = **D**efensive/Non-preemptive.',
    ],
    realWorldApplications: [
      'MySQL InnoDB uses Strict 2PL + MVCC with Deadlock Detection (Wait-For Graph); PostgreSQL uses Serializable Snapshot Isolation (SSI).',
    ],
    connectionsToOtherTopics: [
      'Transaction aborts triggered by 2PL/TO/deadlocks rely on Log-Based Undo Recovery in Topic 07-05-03.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0385', 'ch07-q0387', 'ch07-q0391', 'ch07-q0392', 'ch07-q0407',
      'ch07-q0410', 'ch07-q0415', 'ch07-q0419', 'ch07-q0421',
    ],
  },

  {
    subChapterId: '07-05',
    topicId: 'th-07-05-03',
    title: 'Database Recovery Techniques: Log-Based (Deferred/Immediate), Checkpointing, Shadow Paging & ARIES',
    summaryIntro:
      'Guaranteeing Atomicity and Durability across system crashes: Write-Ahead Logging (WAL), Deferred vs Immediate Update, Checkpointing, Shadow Paging, the 3-phase ARIES algorithm, and System Availability (MTBF/MTTR) calculations.',
    definitions: [
      {
        term: 'Write-Ahead Logging (WAL)',
        englishDefinition:
          'The fundamental recovery rule requiring that before any modified database page is flushed to non-volatile disk (or before a COMMIT completes), the corresponding transaction log records MUST first be written to stable log storage.',
        hinglishExplanation:
          'Database disk par koi bhi change likhne se PEHLE uski entry Log File mein pakki kar lo — taaki agar beech mein bijli chali jaaye toh DBMS log padh kar UNDO ya REDO kar sake.',
      },
      {
        term: 'Checkpoint',
        englishDefinition:
          'A point of synchronization between the database and the transaction log file where dirty memory buffers are flushed to disk and a `<CHECKPOINT L>` record (listing active transactions L) is written to the log, bounding how far back crash recovery must scan.',
        hinglishExplanation:
          'Jaise video game mein Checkpoint save hota hai taaki marne par level 1 se shuru na karna pade, waise hi DBMS mein Checkpoint database aur log file ka sync point hai — crash ke baad recovery sirf last checkpoint se aage scan karti hai!',
      },
      {
        term: 'Shadow Paging',
        englishDefinition:
          'A non-log-based recovery scheme maintaining two page tables during a transaction: a Current Page Table (pointing to newly modified shadow copies of pages) and an immutable Shadow Page Table (saved on disk). On COMMIT, the root pointer atomically switches to the Current Page Table; on ABORT, simply discard modified pages.',
        hinglishExplanation:
          'Log file ka alternative hai Shadow Paging! Purane pages ko chhedte hi nahi — changes naye pages par likhte hain. COMMIT hote hi pointer naye pages par switch ho jata hai, aur crash hone par purana Shadow Page Table bilkul safe rehta hai (NO-UNDO, NO-REDO!).',
      },
      {
        term: 'ARIES Recovery Algorithm',
        englishDefinition:
          'Algorithms for Recovery and Isolation Exploiting Semantics — the industrial-strength physiological WAL recovery algorithm using Steal/No-Force buffer management and three crash-recovery passes: Analysis, Redo (repeating history), and Undo (using Compensation Log Records — CLRs).',
        hinglishExplanation:
          'Modern databases (IBM DB2, SQL Server) ARIES use karte hain jisme crash ke baad 3 phases chalte hain: (1) Analysis — kya active tha pata lagao, (2) Redo — crash ke exact moment tak sab replay karo, (3) Undo — uncommitted transactions ko wapas revert karo.',
      },
    ],
    detailedContent: `### 1. Log-Based Recovery: Deferred Update vs Immediate Update

A transaction log records entries like \`<Ti, START>\`, \`<Ti, X, OldVal, NewVal>\`, \`<Ti, COMMIT>\`, and \`<Ti, ABORT>\`.
1. **Deferred Database Modification (NO-UNDO / REDO):**
   - All writes are recorded ONLY in the log until the transaction reaches **Partially Committed**; the actual database on disk is modified ONLY *after* \`<Ti, COMMIT>\` is safely logged.
   - *Crash Recovery:* Uncommitted transactions never touched the disk, so **NO UNDO is needed**! Committed transactions after the last checkpoint are **REDO**ne.
2. **Immediate Database Modification (UNDO / REDO):**
   - Allows uncommitted updates to be flushed to disk *before* commit (Steal policy), provided the WAL log record (with BOTH \`OldVal\` and \`NewVal\`) is flushed first.
   - *Crash Recovery:*
     - Transactions with \`<Ti, START>\` and \`<Ti, COMMIT>\` -> **REDO** (forward order, applying \`NewVal\`).
     - Transactions with \`<Ti, START>\` but NO \`<Ti, COMMIT>\` -> **UNDO** (reverse order, restoring \`OldVal\`).

### 2. Recovery with Checkpoints

Without checkpoints, recovering after a crash would require scanning the entire multi-terabyte log since day one!
With a checkpoint \`<CHECKPOINT L>\`:
- Any transaction that committed *before* the checkpoint is already safely on disk (skip completely!).
- Recovery only inspects transactions in active list L and transactions that started *after* the checkpoint (REDO those that committed; UNDO those still uncommitted).

### 3. Shadow Paging (Alternative to Log-Based Recovery)

- **Pros:** Zero log overhead, instant recovery (NO-UNDO / NO-REDO).
- **Cons:** Data fragmentation (breaks clustering on disk), garbage collection overhead, and very difficult to extend to concurrent multi-user transactions.

### 4. High Availability & Reliability Metrics (MTBF / MTTR)

System availability quantifies the percentage of time a database server stays operational across crashes and reboots (tested directly in PDF \`ch07-q0416\`!):
**Availability = MTBF / (MTBF + MTTR) × 100%**
where **MTBF** = Mean Time Between Failures, and **MTTR** = Mean Time To Repair/Recover.`,
    keyPoints: [
      'Checkpoint is the synchronization point between the database and the transaction log file, limiting recovery work after a crash.',
      'Deferred Update = NO-UNDO / REDO (DB updated only after commit); Immediate Update = UNDO / REDO (requires both OldVal & NewVal in log).',
      'Shadow Paging is the classic non-log-based recovery alternative (NO-UNDO / NO-REDO, but causes disk fragmentation).',
      'ARIES executes 3 crash-recovery phases in strict order: Analysis -> Redo (repeating history) -> Undo (with CLRs).',
      'Availability = MTBF / (MTBF + MTTR) × 100%.',
      'When a transaction completes its execution successfully, it is said to be Committed.',
    ],
    formulas: [
      {
        name: 'Database Server Availability Formula',
        formula: 'Availability = MTBF / (MTBF + MTTR)',
        variables: 'MTBF = Mean Time Between Failures, MTTR = Mean Time To Recover/Reboot (same units!)',
        derivationOrNote: 'Convert both MTBF and MTTR to identical units (e.g., hours) before dividing.',
        example: 'MTBF = 30 days = 720 hrs, MTTR = 12 hrs => Availability = 720 / (720 + 12) = 720 / 732 = 98.36% ≈ 98.3% (PDF ch07-q0416!).',
      },
    ],
    tables: [
      {
        title: 'Comparison of Database Recovery Schemes',
        headers: ['Scheme', 'Buffer Policy', 'Crash Action Needed', 'Key Advantage / Trade-off'],
        rows: [
          ['Deferred Update', 'No-Steal / No-Force', 'NO-UNDO, REDO only', 'Simpler recovery; large RAM buffer needed'],
          ['Immediate Update', 'Steal / No-Force', 'UNDO + REDO', 'High concurrency; needs OldVal & NewVal'],
          ['Shadow Paging', 'No-Steal / Force', 'NO-UNDO, NO-REDO', 'No log needed; fragments disk & poor concurrency'],
          ['ARIES', 'Steal / No-Force', 'Analysis -> Redo -> Undo', 'Industry standard; supports fine-grained locks & CLRs'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Crash Recovery with a Checkpoint',
        caption: 'Only transactions active at or started after the checkpoint need UNDO/REDO.',
        ascii: `Time ------------------------------------------------------>
T1: [====COMMIT]  (Before Checkpoint -> IGNORE)
T2:       [=======|====COMMIT]  (Committed after CP -> REDO)
T3:          [====|=============X  (Uncommitted at crash -> UNDO)
T4:               |   [===COMMIT]  (Committed after CP -> REDO)
T5:               |       [=====X  (Uncommitted at crash -> UNDO)
                  ^             ^
             CHECKPOINT     SYSTEM CRASH`,
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Database Server Availability (PDF ch07-q0416)',
        problem:
          'A database server crashes on average once every 30 days (MTBF = 30 days), and takes 12 hours to reboot and recover (MTTR = 12 hours). Calculate the server availability.',
        steps: [
          'Convert MTBF into hours: 30 days × 24 hours/day = 720 hours.',
          'MTTR = 12 hours.',
          'Apply Availability = MTBF / (MTBF + MTTR) = 720 / (720 + 12) = 720 / 732.',
          'Compute percentage: 0.9836 × 100% = 98.36% (≈ 98.3%).',
        ],
        finalAnswer: 'Server availability is 98.3%.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A transaction that fails during crash recovery itself is handled safely in ARIES because Compensation Log Records (CLRs) are redo-only records preventing infinite undo loops.',
    ],
    commonMisconceptions: [
      'Misconception: "Deferred Update needs UNDO on crash." Correction: FALSE! Deferred Update delays physical DB writes until after COMMIT, so it NEVER needs UNDO (only REDO).',
      'Misconception: "Shadow Paging uses transaction logs." Correction: Shadow Paging is explicitly a NON-log-based alternative recovery technique (PDF ch07-q0431!).',
    ],
    examTips: [
      'Direct PDF hits: Checkpoint limits recovery after volatile storage loss (ch07-q0427); Shadow Paging = alternative to log-based recovery (ch07-q0431); Committed = completed execution (ch07-q0423); Availability = 720/732 = 98.3% (ch07-q0416).',
    ],
    realWorldApplications: [
      'PostgreSQL WAL (`pg_wal`), MySQL InnoDB Redo/Undo logs, and Oracle Redo Logs + Checkpoints ensure zero committed financial transactions are lost even during sudden datacenter power outages.',
    ],
    connectionsToOtherTopics: [
      'Recovery Manager enforces the Atomicity (A) and Durability (D) properties introduced in Topic 07-04-02.',
    ],
    references: CH07_REFS,
    pdfQuestionIds: [
      'ch07-q0386', 'ch07-q0416', 'ch07-q0423', 'ch07-q0427', 'ch07-q0431',
    ],
  },
];

writeTheoryChapter({
  chapterId: '07',
  overview:
    'Database Management System (DBMS) is one of the highest-scoring core chapters in Bihar TRE 4.0 and UPPSC LT Grade Computer Science, comprising 435 original PDF MCQs across 5 subchapters (Book Pages 325–395). This comprehensive textbook module takes you from File Systems, Data Models, Three-Schema Architecture, Data Warehousing/Mining, and Data Independence through ER/EER Modelling, Relational Algebra, Complete SQL, Functional Dependencies & Normalization (1NF–5NF), Database Security, ACID Transactions, Indexing (B/B+ Trees), Concurrency Control (2PL & Timestamp Ordering), and Crash Recovery (WAL, Checkpoints, Shadow Paging, ARIES).',
  topics,
  learningChecklist: [
    'Distinguish DBMS advantages over flat file systems and recall Metadata, Data Dictionary, CRUD, DDLC, DASD, and RAW/BLOB types.',
    'Compare Hierarchical, Network, Relational, E-R (conceptual, NOT record-based), Object-Oriented, and Deductive (Inference) models.',
    'Explain ANSI-SPARC Three-Schema Architecture and differentiate Logical vs Physical Data Independence.',
    'Map any ER/EER diagram (Weak Entities, Multi-Valued/Derived attributes, 1:1, 1:N, M:N) into the minimum number of relational tables.',
    'Apply the Keys Hierarchy (PK ⊆ CK ⊆ Superkey), Prime/Non-Prime attributes, and all 4 Integrity Constraints.',
    'Write and trace SQL queries using exact clause order, NULL 3-valued logic, Joins, GROUP BY, HAVING, Correlated Subqueries, Views, and DDL/DML/DCL/TCL.',
    'Compute Attribute Closure X⁺, find all Candidate Keys, test Lossless Join & Dependency Preservation, and classify any schema from 1NF to 5NF.',
    'Identify ACID properties, concurrency anomalies (Lost Update, Dirty Read, Unrepeatable Read, Phantom), Conflict Serializability cycles, and Strict/Cascadeless schedules.',
    'Contrast Basic/Strict/Rigorous 2PL vs Timestamp Ordering (Conflict Serializable + Deadlock-Free), Thomas Write Rule, and Wait-Die vs Wound-Wait.',
    'Explain B+ Tree indexing, Deferred vs Immediate Log Recovery, Checkpoints, Shadow Paging, ARIES, and calculate MTBF/MTTR availability.',
  ],
  importantConceptsToRemember: [
    {
      category: 'Definition',
      title: 'Logical vs Physical Data Independence',
      detail:
        'Logical = change Conceptual schema without changing External views/programs (harder). Physical = change Internal storage schema without changing Conceptual schema (easier).',
    },
    {
      category: 'Rule',
      title: 'Keys Subset Hierarchy & Integrity',
      detail:
        'Primary Key ⊆ Candidate Key ⊆ Superkey. Entity Integrity forbids NULL in PK; Referential Integrity requires FK to match parent PK or be NULL (violated by INSERT into Child or DELETE from Parent).',
    },
    {
      category: 'Rule',
      title: 'Mandatory SQL Clause Sequence & NULL Logic',
      detail:
        'SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY (default ASC). Use IS NULL (never = NULL); COUNT(*) counts NULLs while COUNT(col) ignores NULLs.',
    },
    {
      category: 'Difference',
      title: 'DELETE vs TRUNCATE vs DROP',
      detail:
        'DELETE (DML, supports WHERE, rollbackable, keeps schema); TRUNCATE (DDL, wipes all rows fast, keeps schema); DROP (DDL, deletes both data and table structure).',
    },
    {
      category: 'Rule',
      title: 'Normalization Quick Decider (1NF–5NF)',
      detail:
        '1NF = atomic values; 2NF = no partial FD; 3NF = no transitive FD (X superkey OR Y prime — always lossless & dep-preserving); BCNF = X always superkey (binary relations always BCNF, not always dep-preserving); 4NF = MVD; 5NF = JD.',
    },
    {
      category: 'Fact',
      title: 'Concurrency Control & Deadlock Jackpot Facts',
      detail:
        'Timestamp Ordering ensures BOTH Conflict Serializability AND Deadlock-Freedom (2PL does not prevent deadlocks). Wait-Die = Non-Preemptive; Wound-Wait = Preemptive.',
    },
    {
      category: 'Formula',
      title: 'Availability, Cartesian Product & Lossless Join',
      detail:
        'Availability = MTBF/(MTBF+MTTR); Degree(R×S)=d1+d2 & Card(R×S)=c1×c2; Binary decomposition R1,R2 is lossless iff (R1∩R2)→R1 or (R1∩R2)→R2.',
    },
    {
      category: 'Fact',
      title: 'Data Warehouse & Mining High-Yield Terms',
      detail:
        'DW = Subject-oriented, Integrated, Time-variant, Non-volatile (OLAP); Staging Area (ETL); Star Schema (1 Fact + Dimension tables); ROLAP/MOLAP/HOLAP (NOT POLAP); Apriori (association), COBWEB (clustering), Decision Tree (classification).',
    },
  ],
  references: CH07_REFS,
});
